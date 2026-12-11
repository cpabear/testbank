/**
 * Working out what a formula comes to. `evaluate` walks a parsed formula;
 * `Calc` does that for the cells of a workbook, each one at most once.
 */
import { parseFormula } from "./formula";
import type { BinaryOperator, Corner, Node } from "./formula";
import { FUNCTIONS, plainly, runCellByCell } from "./functions";
import { serialOfLocal } from "./dates";
import { cellKey } from "./address";
import {
  CellError,
  ERR,
  cellwise,
  compareValues,
  fifteen,
  isMatrix,
  matrixOf,
  rangeMatrix,
  settle,
  toNumber,
  toText,
} from "./values";
import type { Arg, Host, Scalar, Scope } from "./values";
import { rowHidden } from "./workbook";
import type { Workbook } from "./workbook";

/**
 * One value from a result. A range gives the cell on the formula's own row or
 * column, when it is a single column or row; any other range is not one value.
 * A computed table, such as an array constant or what TRANSPOSE returns, gives
 * its top-left value, as the sample test's spreadsheet shows it.
 */
function single(arg: Arg, scope: Scope): Scalar {
  if (!isMatrix(arg)) return arg;
  if (arg.rows === 1 && arg.cols === 1) return arg.get(0, 0);
  const at = arg.origin;
  if (!at) return arg.rows > 0 && arg.cols > 0 ? arg.get(0, 0) : ERR.VALUE;
  if (at.sheet === scope.sheet) {
    const row = scope.row - at.row;
    const col = scope.col - at.col;
    if (arg.cols === 1 && row >= 0 && row < arg.rows) return arg.get(row, 0);
    if (arg.rows === 1 && col >= 0 && col < arg.cols) return arg.get(0, col);
  }
  return ERR.VALUE;
}

function operate(op: BinaryOperator, left: Scalar, right: Scalar): Scalar {
  if (left instanceof CellError) return left;
  if (right instanceof CellError) return right;
  switch (op) {
    case "+":
      return toNumber(left) + toNumber(right);
    case "-":
      return toNumber(left) - toNumber(right);
    case "*":
      return toNumber(left) * toNumber(right);
    case "/": {
      const top = toNumber(left);
      const bottom = toNumber(right);
      return bottom === 0 ? ERR.DIV0 : top / bottom;
    }
    case "^": {
      const base = toNumber(left);
      const exponent = toNumber(right);
      if (base === 0 && exponent < 0) return ERR.DIV0;
      const result = Math.pow(base, exponent);
      return Number.isFinite(result) ? result : ERR.NUM;
    }
    case "&":
      return toText(left) + toText(right);
    case "=":
      return compareValues(left, right) === 0;
    case "<>":
      return compareValues(left, right) !== 0;
    case "<":
      return compareValues(left, right) < 0;
    case ">":
      return compareValues(left, right) > 0;
    case "<=":
      return compareValues(left, right) <= 0;
    case ">=":
      return compareValues(left, right) >= 0;
  }
}

function sheetOf(name: string | undefined, scope: Scope): number {
  if (name === undefined) return scope.sheet;
  const index = scope.host.sheetIndex(name);
  if (index < 0) throw ERR.REF;
  return index;
}

function span(from: Corner, to: Corner, axis: "row" | "col", limit: number): [number, number] {
  const a = from[axis];
  const b = to[axis];
  if (a === null || b === null) return [0, limit - 1];
  const low = Math.min(a, b);
  const high = Math.max(a, b);
  if (low >= limit) throw ERR.REF;
  return [low, Math.min(high, limit - 1)];
}

/** Every step of a calculation is kept to 15 significant digits, as the sample test's spreadsheet does. */
function held<T extends Arg>(value: T): T {
  return (typeof value === "number" ? fifteen(value) : value) as T;
}

/**
 * Applies an operator. Inside SUMPRODUCT a range is worked out cell by cell,
 * so (A1:A5="East")*B1:B5 is a column of five values; anywhere else a range
 * is cut down to one value first.
 */
function operation(parts: Arg[], scope: Scope, work: (values: Scalar[]) => Scalar): Arg {
  if (scope.array && parts.some((part) => isMatrix(part) && part.rows * part.cols > 1)) {
    return cellwise(
      parts.map((part) => (isMatrix(part) ? part : matrixOf([[part]]))),
      work,
    );
  }
  return work(parts.map((part) => single(part, scope)));
}

const negated = (op: "+" | "-") => (values: Scalar[]) => {
  const value = toNumber(values[0]);
  return op === "-" ? -value : value;
};

/** Works out a formula. Errors come back as values; nothing is thrown. */
export function evaluate(node: Node, scope: Scope): Arg {
  try {
    return walk(node, scope);
  } catch (error) {
    if (error instanceof CellError) return error;
    throw error;
  }
}

function walk(node: Node, scope: Scope): Arg {
  switch (node.type) {
    case "number":
    case "string":
    case "boolean":
      return node.value;
    case "error":
      return new CellError(node.code);
    case "empty":
      return null;
    case "name": {
      const bound = scope.locals?.get(node.name.toUpperCase());
      if (bound !== undefined) return bound;
      const formula = scope.host.named?.(node.name, scope.sheet);
      if (formula === undefined || (scope.depth ?? 0) > 20) throw ERR.NAME;
      let tree: Node;
      try {
        tree = parseFormula(formula);
      } catch {
        throw ERR.NAME;
      }
      return walk(tree, { ...scope, locals: undefined, depth: (scope.depth ?? 0) + 1 });
    }
    case "group":
      return walk(node.inner, scope);
    case "ref": {
      const sheet = sheetOf(node.sheet, scope);
      const size = scope.host.size(sheet);
      const row = node.at.row!;
      const col = node.at.col!;
      if (row >= size.rows || col >= size.cols) throw ERR.REF;
      return rangeMatrix(scope.host, sheet, row, col, row, col);
    }
    case "range": {
      const sheet = sheetOf(node.sheet, scope);
      const size = scope.host.size(sheet);
      const [top, bottom] = span(node.from, node.to, "row", size.rows);
      const [left, right] = span(node.from, node.to, "col", size.cols);
      return rangeMatrix(scope.host, sheet, top, left, bottom, right);
    }
    case "unary":
      return operation([walk(node.operand, scope)], scope, negated(node.op));
    case "percent":
      return operation([walk(node.operand, scope)], scope, ([value]) => toNumber(value) / 100);
    case "binary":
      return operation([evaluate(node.left, scope), evaluate(node.right, scope)], scope, ([left, right]) =>
        held(operate(node.op, left, right)),
      );
    case "call": {
      const spec = FUNCTIONS[node.name];
      if (!spec) throw ERR.NAME;
      if (node.args.length < spec.min || node.args.length > spec.max) throw ERR.VALUE;
      if (node.name === "LET") return bind(node.args, scope);
      // SUMPRODUCT works its arguments out cell by cell, as the sample test's spreadsheet does.
      const inner = node.name === "SUMPRODUCT" ? { ...scope, array: true } : scope;
      // An argument that fails is handed over as an error, for IFERROR to see.
      const args = node.args.map((arg) => evaluate(arg, inner));
      return held(scope.array ? runCellByCell(spec, args, scope) : spec.run(args, scope));
    }
  }
}

/**
 * LET(name1, value1, ..., calculation): each name stands for its value in the
 * arguments after it. A range is cut down to one value first, the way a cell
 * reads it, as the sample test's spreadsheet does.
 */
function bind(args: Node[], scope: Scope): Arg {
  if (args.length % 2 === 0) throw ERR.VALUE;
  const locals = new Map(scope.locals);
  const inner: Scope = { ...scope, locals };
  for (let index = 0; index + 1 < args.length; index += 2) {
    const name = args[index];
    if (name.type !== "name") throw ERR.VALUE;
    locals.set(name.name.toUpperCase(), single(evaluate(args[index + 1], inner), inner));
  }
  return walk(args[args.length - 1], inner);
}

/** The value a formula leaves in its cell. */
export function evaluateFormula(formula: string, scope: Scope): Scalar {
  return plainly(() => settled(formula, scope));
}

function settled(formula: string, scope: Scope): Scalar {
  let tree: Node;
  try {
    tree = parseFormula(formula);
  } catch {
    return ERR.NAME;
  }
  const value = single(evaluate(tree, scope), scope);
  // A formula that points at an empty cell shows 0.
  return settle(value === null ? 0 : value);
}

/**
 * The calculated values of a workbook. A cell is worked out the first time it
 * is asked for and remembered; a workbook never changes, so neither does the
 * answer. A formula that leads back to itself reads as 0 where the loop closes.
 */
export class Calc implements Host {
  private readonly done = new Map<string, Scalar>();
  private readonly underway = new Set<string>();
  private readonly moment = serialOfLocal(new Date());

  constructor(readonly workbook: Workbook) {}

  value(sheet: number, row: number, col: number): Scalar {
    const cell = this.workbook.sheets[sheet]?.cells[cellKey(row, col)];
    if (!cell) return null;
    if (cell.formula === undefined) return cell.value ?? null;
    const key = `${sheet}:${row}:${col}`;
    const known = this.done.get(key);
    if (known !== undefined) return known;
    if (this.underway.has(key)) return 0;
    this.underway.add(key);
    let result: Scalar;
    try {
      result = evaluateFormula(cell.formula, { host: this, sheet, row, col });
    } catch (error) {
      // Running out of stack on a very long chain of cells, for one.
      result = error instanceof CellError ? error : ERR.VALUE;
    }
    this.underway.delete(key);
    this.done.set(key, result);
    return result;
  }

  /** Works out a formula as though it stood in a cell, without it being there. */
  compute(sheet: number, row: number, col: number, formula: string): Scalar {
    try {
      return evaluateFormula(formula, { host: this, sheet, row, col });
    } catch (error) {
      return error instanceof CellError ? error : ERR.VALUE;
    }
  }

  sheetIndex(name: string): number {
    const wanted = name.toLowerCase();
    return this.workbook.sheets.findIndex((sheet) => sheet.name.toLowerCase() === wanted);
  }

  size(sheet: number): { rows: number; cols: number } {
    const { rows, cols } = this.workbook.sheets[sheet];
    return { rows, cols };
  }

  now(): number {
    return this.moment;
  }

  named(name: string, sheet: number): string | undefined {
    const wanted = name.toLowerCase();
    const id = this.workbook.sheets[sheet]?.id;
    const found = this.workbook.names.filter((each) => each.name.toLowerCase() === wanted && (each.scope === undefined || each.scope === id));
    // A name kept to the sheet comes before one for the whole workbook.
    return (found.find((each) => each.scope !== undefined) ?? found[0])?.formula;
  }

  formula(sheet: number, row: number, col: number): string | undefined {
    return this.workbook.sheets[sheet]?.cells[cellKey(row, col)]?.formula;
  }

  sheetCount(): number {
    return this.workbook.sheets.length;
  }

  passedOver(sheet: number, row: number, col: number, hidden: boolean): boolean {
    const home = this.workbook.sheets[sheet];
    if (!home) return false;
    if (home.filteredRows[row] || (hidden && rowHidden(home, row))) return true;
    return /^\s*SUBTOTAL\s*\(/i.test(home.cells[cellKey(row, col)]?.formula ?? "");
  }
}
