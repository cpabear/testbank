/** Outlines: rows and columns grouped into levels that fold away, and the subtotals that make them. */
import { parseKey, rangeOf } from "./address";
import type { Range } from "./address";
import { Calc } from "./evaluate";
import { parseFormula } from "./formula";
import { CellError } from "./values";
import type { Scalar } from "./values";
import { changeLines, getCell, mapSheet, setCellInput, setStyle } from "./workbook";
import type { Group, Sheet, Workbook } from "./workbook";

export type Axis = "row" | "col";
export const MAX_LEVEL = 7;

const listOf = (sheet: Sheet, axis: Axis) => (axis === "row" ? sheet.outline.rows : sheet.outline.cols);
const sizeOf = (sheet: Sheet, axis: Axis) => (axis === "row" ? sheet.rows : sheet.cols);
const withList = (sheet: Sheet, axis: Axis, groups: Group[]): Sheet => ({ ...sheet, outline: { ...sheet.outline, [axis === "row" ? "rows" : "cols"]: groups } });

/** How deep each line sits: 0 outside every group. */
export function levelsOf(groups: Group[], size: number): number[] {
  const levels = new Array<number>(size).fill(0);
  for (const group of groups) for (let at = group.from; at <= Math.min(group.to, size - 1); at += 1) levels[at] += 1;
  return levels;
}

/** The groups a run of levels makes, outermost first; a group that is unchanged stays folded. */
export function groupsOf(levels: number[], old: Group[] = []): Group[] {
  const groups: Group[] = [];
  const deepest = levels.reduce((most, each) => Math.max(most, each), 0);
  const spare = [...old];
  for (let level = 1; level <= deepest; level += 1) {
    let from = -1;
    for (let at = 0; at <= levels.length; at += 1) {
      const inside = at < levels.length && levels[at] >= level;
      if (inside && from < 0) from = at;
      if (!inside && from >= 0) {
        const was = spare.findIndex((each) => each.from === from && each.to === at - 1);
        const folded = was >= 0 && spare.splice(was, 1)[0].folded;
        groups.push(folded ? { from, to: at - 1, folded: true } : { from, to: at - 1 });
        from = -1;
      }
    }
  }
  return groups;
}

/** The level of each group in a list: 1 for the outermost. */
export function groupLevels(groups: Group[]): number[] {
  return groups.map((group, index) => 1 + groups.filter((other, at) => at !== index && other.from <= group.from && other.to >= group.to && (other.from < group.from || other.to > group.to || at < index)).length);
}

export function depthOf(groups: Group[]): number {
  return groupLevels(groups).reduce((most, each) => Math.max(most, each), 0);
}

/** The line that carries a group's fold button: the one just past it, or just before. */
export function summaryLine(group: Group, after: boolean): number {
  return after ? group.to + 1 : group.from - 1;
}

function relevel(sheet: Sheet, axis: Axis, from: number, to: number, step: number): Sheet {
  const old = listOf(sheet, axis);
  const levels = levelsOf(old, sizeOf(sheet, axis));
  for (let at = Math.max(0, from); at <= Math.min(to, levels.length - 1); at += 1) levels[at] = Math.max(0, Math.min(MAX_LEVEL, levels[at] + step));
  return withList(sheet, axis, groupsOf(levels, old));
}

export const groupLines = (sheet: Sheet, axis: Axis, from: number, to: number): Sheet => relevel(sheet, axis, from, to, 1);
export const ungroupLines = (sheet: Sheet, axis: Axis, from: number, to: number): Sheet => relevel(sheet, axis, from, to, -1);

export function clearOutline(sheet: Sheet): Sheet {
  return { ...sheet, outline: { ...sheet.outline, rows: [], cols: [] } };
}

export function foldGroup(sheet: Sheet, axis: Axis, index: number, folded: boolean): Sheet {
  return withList(sheet, axis, listOf(sheet, axis).map((group, at) => (at === index ? { from: group.from, to: group.to, ...(folded ? { folded: true } : {}) } : group)));
}

/** Shows an outline down to a level: deeper groups fold, the rest open. */
export function showLevel(sheet: Sheet, axis: Axis, level: number): Sheet {
  const groups = listOf(sheet, axis);
  const levels = groupLevels(groups);
  return withList(sheet, axis, groups.map((group, at) => (levels[at] >= level ? { from: group.from, to: group.to, folded: true } : { from: group.from, to: group.to })));
}

/** Shows or hides the detail around some lines. Null when no group has anything to do with them. */
export function setDetail(sheet: Sheet, axis: Axis, from: number, to: number, show: boolean): Sheet | null {
  const groups = listOf(sheet, axis);
  const after = axis === "row" ? sheet.outline.below : sheet.outline.right;
  const levels = groupLevels(groups);
  const near = groups.map((group, at) => {
    const summary = summaryLine(group, after);
    return (!!group.folded === show && ((group.from <= to && group.to >= from) || (summary >= from && summary <= to)) ? at : -1);
  }).filter((at) => at >= 0);
  if (near.length === 0) return null;
  // Hiding takes the innermost groups; showing opens everything that was shut there.
  const deepest = near.reduce((most, at) => Math.max(most, levels[at]), 0);
  const chosen = new Set(show ? near : near.filter((at) => levels[at] === deepest));
  return withList(sheet, axis, groups.map((group, at) => (chosen.has(at) ? { from: group.from, to: group.to, ...(show ? {} : { folded: true }) } : group)));
}

interface Found {
  type: string;
  [key: string]: unknown;
}

function rangesIn(node: unknown, out: { top: number; bottom: number; left: number; right: number }[]): void {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) return node.forEach((each) => rangesIn(each, out));
  const found = node as Found;
  if (found.type === "range" && found.sheet === undefined) {
    const from = found.from as { row: number | null; col: number | null };
    const to = found.to as { row: number | null; col: number | null };
    if (from.row !== null && to.row !== null && from.col !== null && to.col !== null) {
      out.push({ top: Math.min(from.row, to.row), bottom: Math.max(from.row, to.row), left: Math.min(from.col, to.col), right: Math.max(from.col, to.col) });
    }
    return;
  }
  for (const value of Object.values(found)) rangesIn(value, out);
}

/** Builds an outline from the sheet's formulas: lines a formula adds up are grouped under it. Null when it finds none. */
export function autoOutline(sheet: Sheet): Sheet | null {
  const rows = new Set<string>();
  const cols = new Set<string>();
  let above = 0;
  let below = 0;
  let left = 0;
  let right = 0;
  for (const [key, cell] of Object.entries(sheet.cells)) {
    if (cell.formula === undefined) continue;
    const at = parseKey(key);
    const ranges: Range[] = [];
    try {
      rangesIn(parseFormula(cell.formula), ranges);
    } catch {
      continue;
    }
    for (const range of ranges) {
      if (range.left <= at.col && range.right >= at.col && range.bottom > range.top - 1 && (range.bottom === at.row - 1 || range.top === at.row + 1)) {
        rows.add(`${range.top}:${range.bottom}`);
        if (range.bottom === at.row - 1) below += 1;
        else above += 1;
      }
      if (range.top <= at.row && range.bottom >= at.row && (range.right === at.col - 1 || range.left === at.col + 1)) {
        cols.add(`${range.left}:${range.right}`);
        if (range.right === at.col - 1) right += 1;
        else left += 1;
      }
    }
  }
  if (rows.size === 0 && cols.size === 0) return null;
  const build = (found: Set<string>, size: number) => {
    const levels = new Array<number>(size).fill(0);
    for (const each of found) {
      const [from, to] = each.split(":").map(Number);
      for (let at = from; at <= Math.min(to, size - 1); at += 1) levels[at] = Math.min(MAX_LEVEL, levels[at] + 1);
    }
    return groupsOf(levels);
  };
  return { ...sheet, outline: { ...sheet.outline, rows: build(rows, sheet.rows), cols: build(cols, sheet.cols), below: below >= above, right: right >= left } };
}

// ---- Subtotals ----------------------------------------------------------

export const SUBTOTAL_FUNCTIONS: { label: string; code: number; word: string }[] = [
  { label: "Sum", code: 9, word: "Total" },
  { label: "Count", code: 3, word: "Count" },
  { label: "Average", code: 1, word: "Average" },
  { label: "Max", code: 4, word: "Max" },
  { label: "Min", code: 5, word: "Min" },
  { label: "Product", code: 6, word: "Product" },
  { label: "Count Numbers", code: 2, word: "Count" },
  { label: "StdDev", code: 7, word: "StdDev" },
  { label: "StdDevp", code: 8, word: "StdDevp" },
  { label: "Var", code: 10, word: "Var" },
  { label: "Varp", code: 11, word: "Varp" },
];

export interface SubtotalOptions {
  /** The column whose changes start a new group. */
  by: number;
  /** The number SUBTOTAL knows the function by. */
  code: number;
  /** The columns that get a subtotal. */
  into: number[];
  replace: boolean;
  below: boolean;
}

const isSubtotal = (sheet: Sheet, row: number, range: Range) => {
  for (let col = range.left; col <= range.right; col += 1) if (/^\s*SUBTOTAL\s*\(/i.test(getCell(sheet, row, col)?.formula ?? "")) return true;
  return false;
};

/** Takes the subtotal rows out of a list, and the row outline with them. */
export function removeSubtotals(workbook: Workbook, index: number, range: Range): { workbook: Workbook; range: Range } {
  let next = workbook;
  let bottom = range.bottom;
  for (let row = range.bottom; row > range.top; row -= 1) {
    if (!isSubtotal(next.sheets[index], row, range)) continue;
    next = changeLines(next, index, "row", row, -1);
    bottom -= 1;
  }
  next = mapSheet(next, index, (sheet) => ({ ...sheet, outline: { ...sheet.outline, rows: [] } }));
  return { workbook: next, range: { ...range, bottom } };
}

const columnLetters = (col: number): string => (col >= 26 ? columnLetters(Math.floor(col / 26) - 1) : "") + String.fromCharCode(65 + (col % 26));

/**
 * Adds a subtotal row at each change in one column of a list whose first row
 * holds its headings, a grand total after them, and an outline over the lot.
 */
export function addSubtotals(workbook: Workbook, index: number, list: Range, options: SubtotalOptions): { workbook: Workbook; range: Range } {
  let { workbook: next, range } = options.replace ? removeSubtotals(workbook, index, list) : { workbook, range: list };
  if (range.bottom <= range.top) return { workbook: next, range };
  const calc = new Calc(next);
  const label = (value: Scalar) => (value === null ? "" : value instanceof CellError ? value.code : String(value));
  const runs: { from: number; to: number; name: string }[] = [];
  for (let row = range.top + 1; row <= range.bottom; row += 1) {
    const name = label(calc.value(index, row, options.by));
    const last = runs[runs.length - 1];
    if (last && last.name.toLowerCase() === name.toLowerCase()) last.to = row;
    else runs.push({ from: row, to: row, name });
  }
  const word = SUBTOTAL_FUNCTIONS.find((each) => each.code === options.code)?.word ?? "Total";
  const count = runs.length;
  // Make room from the bottom up, so that the rows above keep their numbers while it is done.
  for (let at = count - 1; at >= 0; at -= 1) next = changeLines(next, index, "row", options.below ? runs[at].to + 1 : runs[at].from, 1);
  const grand = options.below ? range.bottom + count + 1 : range.top + 1;
  next = changeLines(next, index, "row", grand, 1);

  const lead = options.below ? 0 : 1;
  const placed = runs.map((run, at) => {
    const from = run.from + at + lead + (options.below ? 0 : 1);
    const to = run.to + at + lead + (options.below ? 0 : 1);
    return { from, to, total: options.below ? to + 1 : from - 1, name: run.name };
  });
  const first = placed[0].from - (options.below ? 0 : 1);
  const last = options.below ? placed[count - 1].total : placed[count - 1].to;
  const write = (sheet: Sheet, row: number, text: string, from: number, to: number): Sheet => {
    let out = setStyle(setCellInput(sheet, row, options.by, text), rangeOf({ row, col: options.by }), { bold: true });
    for (const col of options.into) out = setCellInput(out, row, col, `=SUBTOTAL(${options.code},${columnLetters(col)}${from + 1}:${columnLetters(col)}${to + 1})`);
    return out;
  };
  next = mapSheet(next, index, (sheet) => {
    let out = sheet;
    for (const run of placed) out = write(out, run.total, `${run.name} ${word}`, run.from, run.to);
    out = write(out, grand, `Grand ${word}`, first, last);
    const levels = new Array<number>(out.rows).fill(0);
    for (let row = first; row <= last; row += 1) levels[row] = 1;
    for (const run of placed) for (let row = run.from; row <= run.to; row += 1) levels[row] = 2;
    return { ...out, outline: { ...out.outline, rows: groupsOf(levels), below: options.below } };
  });
  return { workbook: next, range: { ...range, bottom: range.bottom + count + 1 } };
}
