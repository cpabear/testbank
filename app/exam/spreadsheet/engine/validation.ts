/** Data validation: what a cell is allowed to hold, and which cells break their rule. */
import { parseRangeName, rangeContains } from "./address";
import type { CellRef, Range } from "./address";
import { shiftFormula } from "./formula";
import { parseInput } from "./input";
import { subtractRange } from "./rules";
import { CellError } from "./values";
import type { Scalar } from "./values";
import type { Comparison, Sheet, Validation } from "./workbook";

export interface ValidationReader {
  value(row: number, col: number): Scalar;
  /** Works out a formula (without its "=") as though it stood in the given cell. */
  compute(formula: string, row: number, col: number): Scalar;
}

export type ValidationDraft = Omit<Validation, "ranges">;

export const DEFAULT_VALIDATION: ValidationDraft = {
  kind: "any",
  op: "between",
  a: "",
  b: "",
  ignoreBlank: true,
  dropdown: true,
  showInput: true,
  inputTitle: "",
  inputMessage: "",
  showError: true,
  errorStyle: "stop",
  errorTitle: "",
  errorMessage: "",
  highlight: "circle",
  highlightColor: "#ff0000",
};

export const DEFAULT_ERROR = "The value you entered is not valid.\nA user has restricted values that can be entered into this cell.";

export function validationAt(sheet: Sheet, row: number, col: number): Validation | undefined {
  return sheet.validations.find((rule) => rule.ranges.some((range) => rangeContains(range, row, col)));
}

const textOf = (value: Scalar): string => (value === null ? "" : typeof value === "boolean" ? String(value).toUpperCase() : value instanceof CellError ? value.code : String(value));

/** The entries a list rule offers: typed out with commas between them, or read from a range. */
export function listItems(rule: Validation | ValidationDraft, read: ValidationReader): string[] {
  const source = rule.a.trim();
  const range = source.startsWith("=") ? parseRangeName(source.slice(1).replace(/\$/g, "").toUpperCase()) : null;
  if (!range) return source.split(",").map((each) => each.trim()).filter((each) => each !== "");
  const items: string[] = [];
  for (let row = range.top; row <= range.bottom; row += 1) {
    for (let col = range.left; col <= range.right; col += 1) {
      const text = textOf(read.value(row, col));
      if (text !== "") items.push(text);
    }
  }
  return items;
}

function operand(text: string, read: ValidationReader, row: number, col: number): number | null {
  const typed = text.trim();
  const value = typed.startsWith("=") ? read.compute(typed.slice(1), row, col) : parseInput(typed).value;
  return typeof value === "number" ? value : null;
}

function inOrder(value: number, op: Comparison, a: number | null, b: number | null): boolean {
  if (a === null) return false;
  switch (op) {
    case "=":
      return value === a;
    case "<>":
      return value !== a;
    case ">":
      return value > a;
    case "<":
      return value < a;
    case ">=":
      return value >= a;
    case "<=":
      return value <= a;
    default: {
      if (b === null) return false;
      const inside = value >= Math.min(a, b) && value <= Math.max(a, b);
      return op === "between" ? inside : !inside;
    }
  }
}

/** Whether a value may stand in a cell under its rule. */
export function entryAllowed(rule: Validation, value: Scalar, read: ValidationReader, row: number, col: number): boolean {
  if (rule.kind === "any") return true;
  if (value === null || value === "") return rule.ignoreBlank;
  if (value instanceof CellError) return false;
  const compare = (found: number) => inOrder(found, rule.op, operand(rule.a, read, row, col), operand(rule.b, read, row, col));
  switch (rule.kind) {
    case "list": {
      const wanted = textOf(value).toLowerCase();
      return listItems(rule, read).some((item) => item.toLowerCase() === wanted || (typeof value === "number" && parseInput(item).value === value));
    }
    case "custom": {
      // Written for the rule's first cell, the formula moves with each cell after it.
      const home = rule.ranges[0];
      try {
        const result = read.compute(shiftFormula(rule.a.trim().replace(/^=/, ""), row - home.top, col - home.left, { rows: 1_048_576, cols: 16_384 }), row, col);
        return result === true || (typeof result === "number" && result !== 0);
      } catch {
        return false;
      }
    }
    case "length":
      return compare(textOf(value).length);
    case "whole":
      return typeof value === "number" && Number.isInteger(value) && compare(value);
    default:
      return typeof value === "number" && compare(value);
  }
}

/** Puts a rule on some ranges in place of whatever rules were there; with no rule, just clears them. */
export function setValidation(sheet: Sheet, ranges: Range[], rule: ValidationDraft | null): Sheet {
  const kept = sheet.validations
    .map((each) => ({ ...each, ranges: ranges.reduce((left, cut) => left.flatMap((range) => subtractRange(range, cut)), each.ranges) }))
    .filter((each) => each.ranges.length > 0);
  const worth = rule && (rule.kind !== "any" || rule.inputTitle !== "" || rule.inputMessage !== "");
  return { ...sheet, validations: worth ? [{ ...rule, ranges }, ...kept] : kept };
}

/** The cells whose values break their rule. */
export function invalidCells(sheet: Sheet, read: ValidationReader): (CellRef & { rule: Validation })[] {
  const found: (CellRef & { rule: Validation })[] = [];
  const seen = new Set<number>();
  for (const rule of sheet.validations) {
    for (const range of rule.ranges) {
      for (let row = range.top; row <= Math.min(range.bottom, sheet.rows - 1); row += 1) {
        for (let col = range.left; col <= Math.min(range.right, sheet.cols - 1); col += 1) {
          const key = row * 16384 + col;
          if (seen.has(key)) continue;
          seen.add(key);
          if (!entryAllowed(rule, read.value(row, col), read, row, col)) found.push({ row, col, rule });
        }
      }
    }
  }
  return found;
}
