/**
 * Working out what a formula comes to. `evaluate` walks a parsed formula;
 * `Calc` does that for the cells of a workbook, each one at most once.
 */
import { isDateFormat, isGeneral } from "./format";
import { bare, parseFormula, slipError } from "./formula";
import type { BinaryOperator, Corner, Node } from "./formula";
import { FUNCTIONS, call, plainly } from "./functions";
import { serialOfLocal } from "./dates";
import { cellKey } from "./address";
import { findName } from "./names";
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
  single,
  toNumber,
  toText,
} from "./values";
import type { Arg, Host, Matrix, Scalar, Scope } from "./values";
import { rowHidden } from "./workbook";
import type { Workbook } from "./workbook";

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
 * Applies an operator. An array, such as {1,2}*2, is worked out item by item.
 * Inside SUMPRODUCT so is a range, so (A1:A5="East")*B1:B5 is a column of five
 * values; anywhere else a range is cut down to one value first.
 */
function operation(parts: Arg[], scope: Scope, work: (values: Scalar[]) => Scalar): Arg {
  const itemized = (part: Arg): part is Matrix =>
    isMatrix(part) && part.rows * part.cols > 1 && (scope.array === true || !part.origin);
  if (parts.some(itemized)) {
    const result = cellwise(
      parts.map((part) => (itemized(part) ? part : matrixOf([[single(part, scope)]]))),
      work,
    );
    return parts.some((part) => isMatrix(part) && part.spread) ? { ...result, spread: true } : result;
  }
  return work(parts.map((part) => single(part, scope)));
}

const negated = ([value]: Scalar[]) => -toNumber(value);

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
    case "array":
      return {
        ...matrixOf(node.rows.map((row) => row.map((item) => (item.type === "error" ? new CellError(item.code) : item.value)))),
        spread: true,
      };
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
      // A plus sign changes nothing: =+A1 is whatever A1 is, a word included.
      if (node.op === "+") return walk(node.operand, scope);
      return operation([walk(node.operand, scope)], scope, negated);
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
      return held(call(spec, args, scope));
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
    // A cell holds a formula that cannot be read only when an entry began
    // with a sign, as "-1,234" does.
    return slipError(formula) === "#VALUE!" ? ERR.VALUE : ERR.NAME;
  }
  const value = single(evaluate(tree, scope), scope);
  // A formula that points at an empty cell shows 0.
  return settle(value === null ? 0 : value);
}

/**
 * How many times a formula that leads back to itself is worked out, and how
 * small a change ends it sooner. Both are settings of the exam's spreadsheet.
 */
const ROUNDS = 1000;
const LEAST_CHANGE = 0.01;

/** The functions whose result is a date. DATEVALUE, TIMEVALUE and WORKDAY give plain numbers, as in the exam. */
const GIVE_DATE = new Set(["TODAY", "NOW", "DATE", "TIME", "EDATE", "EOMONTH"]);
/** Functions that can return one of their cells as it is, and those that pick a cell out of a table. */
const HAND_ON = new Set(["IFS", "CHOOSE", "SWITCH", "XLOOKUP", "OFFSET", "INDIRECT"]);
const PICK = new Set(["VLOOKUP", "HLOOKUP", "INDEX"]);

/** The part of a formula that its value comes from: past brackets and plus signs, and the branch that IF or IFERROR takes. */
function deciding(node: Node, scope: Scope): Node {
  const tree = bare(node);
  if (tree.type !== "call" || !["IF", "IFERROR", "IFNA"].includes(tree.name)) return tree;
  const [first, second, third] = tree.args;
  const test: Node = tree.name === "IF" ? first : { type: "call", name: tree.name === "IFNA" ? "ISNA" : "ISERROR", args: [first] };
  const met = plainly(() => single(evaluate({ type: "call", name: "IF", args: [test, YES, NO] }, scope), scope)) === true;
  const taken = tree.name === "IF" ? (met ? second : third) : met ? second : first;
  return taken ? deciding(taken, scope) : tree;
}

const YES: Node = { type: "boolean", value: true };
const NO: Node = { type: "boolean", value: false };

/** A formula cell being worked out, or waiting for the rest of its loop. */
interface OpenCell {
  key: string;
  sheet: number;
  row: number;
  col: number;
  formula: string;
  /** Its place in the chain of open cells. */
  index: number;
  /** What it reads as for now. */
  value: Scalar;
}

/** Whether another round left a cell as good as it was. Before the first round it counts as 0. */
function steady(before: Scalar, after: Scalar): boolean {
  before ??= 0;
  if (typeof before === "number" && typeof after === "number") return Math.abs(after - before) < LEAST_CHANGE;
  if (before instanceof CellError && after instanceof CellError) return before.code === after.code;
  return before === after;
}

/**
 * The calculated values of a workbook. A cell is worked out the first time it
 * is asked for and remembered; a workbook never changes, so neither does the
 * answer.
 *
 * Formulas that lead back to themselves are worked out over and over, as in
 * the exam: a total that takes in its own cell comes out 1,000 times too big.
 * The cells of such a loop start out empty and take turns in the order they
 * lie on the sheet, so the answer does not depend on which is asked for first.
 */
export class Calc implements Host {
  private readonly done = new Map<string, Scalar>();
  /** The open cells: each was needed by one before it, and none is done yet. */
  private readonly chain: OpenCell[] = [];
  private readonly open = new Map<string, OpenCell>();
  /** How far back in the chain the formula being worked out has read. */
  private reach = Infinity;
  private readonly moment = serialOfLocal(new Date());

  constructor(readonly workbook: Workbook) {}

  value(sheet: number, row: number, col: number): Scalar {
    const cell = this.workbook.sheets[sheet]?.cells[cellKey(row, col)];
    if (!cell) return null;
    if (cell.formula === undefined) return cell.value ?? null;
    const key = `${sheet}:${row}:${col}`;
    const known = this.done.get(key);
    if (known !== undefined) return known;
    const open = this.open.get(key);
    if (!open) return this.solve({ key, sheet, row, col, formula: cell.formula, index: this.chain.length, value: null });
    this.reach = Math.min(this.reach, open.index);
    return open.value;
  }

  /**
   * The number format a cell's value shows in: its own or, for a formula in
   * General that gives a date or only hands on one from another cell, a date's.
   * The exam's spreadsheet marks the value itself as a date, so =TODAY() and
   * =A1 show one, as do IF and VLOOKUP when they return it, while =A1+1 is a
   * plain number. A time by itself falls on the day the exam counts from.
   */
  format(sheet: number, row: number, col: number): string | undefined {
    const cell = this.workbook.sheets[sheet]?.cells[cellKey(row, col)];
    const own = cell?.style?.format;
    if (cell?.formula === undefined || !isGeneral(own)) return own;
    const value = this.value(sheet, row, col);
    if (typeof value !== "number" || !this.dated(sheet, row, col, new Set())) return own;
    return (value < 1 ? '"12/30/1899"' : "m/d/yyyy") + (Number.isInteger(value) ? "" : " h:mm:ss");
  }

  /** Whether a cell holds a date: one that was entered, or that its formula gives or hands on. */
  private dated(sheet: number, row: number, col: number, seen: Set<string>): boolean {
    const cell = this.workbook.sheets[sheet]?.cells[cellKey(row, col)];
    if (!cell) return false;
    if (cell.formula === undefined) return typeof cell.value === "number" && isDateFormat(cell.style?.format);
    const key = `${sheet}:${row}:${col}`;
    if (seen.has(key)) return false;
    seen.add(key);
    const found: Scope["found"] = {};
    const scope: Scope = { host: this, sheet, row, col, found };
    let tree: Node;
    try {
      tree = deciding(parseFormula(cell.formula), scope);
    } catch {
      return false;
    }
    if (tree.type === "call" && GIVE_DATE.has(tree.name)) return true;
    if (tree.type === "call" ? !HAND_ON.has(tree.name) && !PICK.has(tree.name) : !["ref", "range", "name"].includes(tree.type)) return false;
    const result = plainly(() => evaluate(tree, scope));
    const at = tree.type === "call" && PICK.has(tree.name) ? found.at : isMatrix(result) && result.rows * result.cols === 1 ? result.origin : undefined;
    return at !== undefined && this.dated(at.sheet, at.row, at.col, seen);
  }

  /** Works out a cell not seen before, and with it the loop that it closes, if any. */
  private solve(cell: OpenCell): Scalar {
    const outer = this.reach;
    this.reach = Infinity;
    this.chain.push(cell);
    this.open.set(cell.key, cell);
    cell.value = this.work(cell);
    if (this.reach === cell.index) this.repeat(cell.index);
    if (this.reach < cell.index) {
      // It leads to a cell further back that is still open, and waits for that one.
      this.reach = Math.min(this.reach, outer);
      return cell.value;
    }
    for (const each of this.chain.slice(cell.index)) this.done.set(each.key, each.value);
    this.shut(cell.index);
    this.reach = outer;
    return cell.value;
  }

  /** Works out the open cells from `first` on, which form a loop, round after round. */
  private repeat(first: number): void {
    let size: number;
    do {
      size = this.chain.length;
      const loop = this.chain.slice(first).sort((a, b) => a.sheet - b.sheet || a.row - b.row || a.col - b.col);
      for (const cell of loop) cell.value = null;
      let moving = true;
      for (let round = 0; round < ROUNDS && moving && this.chain.length === size && this.reach >= first; round += 1) {
        moving = false;
        for (const cell of loop) {
          const value = this.work(cell);
          if (!steady(cell.value, value)) moving = true;
          cell.value = value;
        }
      }
      // An IF may lead to more cells of the loop on the way: then it starts over with them.
    } while (this.chain.length > size && this.reach >= first);
  }

  private work({ formula, sheet, row, col }: OpenCell): Scalar {
    const size = this.chain.length;
    try {
      return evaluateFormula(formula, { host: this, sheet, row, col });
    } catch (error) {
      if (error instanceof CellError) return error;
      // Running out of stack on a very long chain of cells, for one.
      this.shut(size);
      return ERR.VALUE;
    }
  }

  /** Takes the cells from `first` on off the chain. */
  private shut(first: number): void {
    for (const cell of this.chain.splice(first)) this.open.delete(cell.key);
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
    return findName(this.workbook, sheet, name)?.formula;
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
