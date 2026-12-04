/**
 * The workbook: sheets of cells, and everything that can be done to them.
 * Nothing here changes a workbook in place. Every operation returns a new one
 * and leaves the old one as it was, which is what makes undo a matter of
 * keeping the old one.
 */
import { cellKey, parseKey, rangeCols, rangeContains, rangeRows, rangesIntersect } from "./address";
import type { CellRef, Range } from "./address";
import { DAY_NAMES, MONTH_NAMES } from "./dates";
import { editText, isDateFormat, isGeneral, isPercentFormat, isTextFormat } from "./format";
import {
  formulaText,
  parseFormula,
  relocateFormula,
  renameSheetInFormula,
  restructureFormula,
  shiftFormula,
} from "./formula";
import type { BlockMove, Node, StructureEdit } from "./formula";
import { parseInput } from "./input";
import { CellError } from "./values";
import type { Scalar } from "./values";

export const DEFAULT_ROWS = 200;
export const DEFAULT_COLS = 20;
export const DEFAULT_COL_WIDTH = 62;
export const DEFAULT_ROW_HEIGHT = 20;
export const DEFAULT_FONT = "Calibri";
export const DEFAULT_FONT_SIZE = 11;

export type BorderStyle = "thin" | "medium" | "thick" | "double";

export interface Border {
  style: BorderStyle;
  color: string;
}

export interface CellStyle {
  bold?: boolean;
  italic?: boolean;
  underline?: "single" | "double";
  font?: string;
  /** In points. */
  size?: number;
  color?: string;
  fill?: string;
  align?: "left" | "center" | "right";
  valign?: "top" | "middle" | "bottom";
  indent?: number;
  wrap?: boolean;
  /** A number format code; see format.ts. */
  format?: string;
  top?: Border;
  right?: Border;
  bottom?: Border;
  left?: Border;
}

/** A cell holds a typed value or a formula (without its "="), never both. */
export interface Cell {
  value?: number | string | boolean;
  formula?: string;
  style?: CellStyle;
}

export interface Sheet {
  id: number;
  name: string;
  rows: number;
  cols: number;
  cells: Record<string, Cell>;
  colWidths: Record<number, number>;
  rowHeights: Record<number, number>;
  hiddenRows: Record<number, true>;
  hiddenCols: Record<number, true>;
  defaultWidth: number;
  defaultHeight: number;
  merges: Range[];
  frozenRows: number;
  frozenCols: number;
}

export interface Workbook {
  sheets: Sheet[];
  nextId: number;
}

type Axis = "row" | "col";

// ---- Making and reading -------------------------------------------------

export function newSheet(id: number, name: string): Sheet {
  return {
    id,
    name,
    rows: DEFAULT_ROWS,
    cols: DEFAULT_COLS,
    cells: {},
    colWidths: {},
    rowHeights: {},
    hiddenRows: {},
    hiddenCols: {},
    defaultWidth: DEFAULT_COL_WIDTH,
    defaultHeight: DEFAULT_ROW_HEIGHT,
    merges: [],
    frozenRows: 0,
    frozenCols: 0,
  };
}

export function newWorkbook(): Workbook {
  return { sheets: [newSheet(1, "Sheet1")], nextId: 2 };
}

export function getCell(sheet: Sheet, row: number, col: number): Cell | undefined {
  return sheet.cells[cellKey(row, col)];
}

const NO_STYLE: CellStyle = {};

export function styleAt(sheet: Sheet, row: number, col: number): CellStyle {
  return sheet.cells[cellKey(row, col)]?.style ?? NO_STYLE;
}

export function colWidth(sheet: Sheet, col: number): number {
  if (sheet.hiddenCols[col]) return 0;
  return sheet.colWidths[col] ?? sheet.defaultWidth;
}

export function rowHeight(sheet: Sheet, row: number): number {
  if (sheet.hiddenRows[row]) return 0;
  return sheet.rowHeights[row] ?? sheet.defaultHeight;
}

/** What the editor shows for a cell: its formula, or its value as typed. */
export function inputText(cell: Cell | undefined): string {
  if (!cell) return "";
  if (cell.formula !== undefined) return `=${cell.formula}`;
  if (typeof cell.value === "string" && !isTextFormat(cell.style?.format)) {
    // Text that would read as something else is kept as text by an apostrophe.
    const reread = parseInput(cell.value).value;
    return reread === cell.value ? cell.value : `'${cell.value}`;
  }
  return editText(cell.value, cell.style?.format);
}

function isBlank(cell: Cell | undefined): boolean {
  return !cell || (cell.value === undefined && cell.formula === undefined);
}

function tidy(cell: Cell): Cell | undefined {
  const style = cell.style && Object.keys(cell.style).length > 0 ? cell.style : undefined;
  if (cell.value === undefined && cell.formula === undefined && !style) return undefined;
  const out: Cell = {};
  if (cell.formula !== undefined) out.formula = cell.formula;
  else if (cell.value !== undefined) out.value = cell.value;
  if (style) out.style = style;
  return out;
}

function put(cells: Record<string, Cell>, row: number, col: number, cell: Cell | undefined) {
  const kept = cell && tidy(cell);
  if (kept) cells[cellKey(row, col)] = kept;
  else delete cells[cellKey(row, col)];
}

function inSheet(sheet: Sheet, row: number, col: number): boolean {
  return row >= 0 && col >= 0 && row < sheet.rows && col < sheet.cols;
}

export function clampRange(sheet: Sheet, range: Range): Range {
  return {
    top: Math.max(0, Math.min(range.top, sheet.rows - 1)),
    left: Math.max(0, Math.min(range.left, sheet.cols - 1)),
    bottom: Math.max(0, Math.min(range.bottom, sheet.rows - 1)),
    right: Math.max(0, Math.min(range.right, sheet.cols - 1)),
  };
}

export function mapSheet(workbook: Workbook, index: number, change: (sheet: Sheet) => Sheet): Workbook {
  const sheet = workbook.sheets[index];
  const changed = change(sheet);
  if (changed === sheet) return workbook;
  return { ...workbook, sheets: workbook.sheets.map((other, at) => (at === index ? changed : other)) };
}

function eachInRange(range: Range, visit: (row: number, col: number) => void) {
  for (let row = range.top; row <= range.bottom; row += 1) {
    for (let col = range.left; col <= range.right; col += 1) visit(row, col);
  }
}

/** The smallest range that holds every cell with something in it. */
export function usedRange(sheet: Sheet): Range | null {
  let used: Range | null = null;
  for (const key of Object.keys(sheet.cells)) {
    if (isBlank(sheet.cells[key])) continue;
    const { row, col } = parseKey(key);
    used = used
      ? {
          top: Math.min(used.top, row),
          left: Math.min(used.left, col),
          bottom: Math.max(used.bottom, row),
          right: Math.max(used.right, col),
        }
      : { top: row, left: col, bottom: row, right: col };
  }
  return used;
}

/** The block of filled cells around a cell, bounded by empty rows and columns. */
export function currentRegion(sheet: Sheet, at: CellRef): Range {
  const filled = (row: number, col: number) => inSheet(sheet, row, col) && !isBlank(getCell(sheet, row, col));
  const region: Range = { top: at.row, left: at.col, bottom: at.row, right: at.col };
  const rowHas = (row: number) => {
    for (let col = region.left - 1; col <= region.right + 1; col += 1) if (filled(row, col)) return true;
    return false;
  };
  const colHas = (col: number) => {
    for (let row = region.top - 1; row <= region.bottom + 1; row += 1) if (filled(row, col)) return true;
    return false;
  };
  for (let grew = true; grew; ) {
    grew = false;
    if (region.top > 0 && rowHas(region.top - 1)) (region.top -= 1), (grew = true);
    if (region.bottom < sheet.rows - 1 && rowHas(region.bottom + 1)) (region.bottom += 1), (grew = true);
    if (region.left > 0 && colHas(region.left - 1)) (region.left -= 1), (grew = true);
    if (region.right < sheet.cols - 1 && colHas(region.right + 1)) (region.right += 1), (grew = true);
  }
  return region;
}

// ---- Typing into a cell -------------------------------------------------

/**
 * A typed formula (without its "=") in its settled spelling, or null when it
 * cannot be read. Parentheses left open at the end are closed.
 */
export function normalizeFormula(text: string): string | null {
  for (let closing = 0; closing <= 8; closing += 1) {
    try {
      return formulaText(parseFormula(text + ")".repeat(closing)));
    } catch {
      // Try again with one more parenthesis.
    }
  }
  return null;
}

const DATE_RESULTS: Record<string, string> = {
  TODAY: "m/d/yyyy",
  DATE: "m/d/yyyy",
  EDATE: "m/d/yyyy",
  EOMONTH: "m/d/yyyy",
  DATEVALUE: "m/d/yyyy",
  WORKDAY: "m/d/yyyy",
  NOW: "m/d/yyyy h:mm",
  TIME: "h:mm AM/PM",
  TIMEVALUE: "h:mm AM/PM",
};

function impliedFormat(formula: string): string | undefined {
  let tree: Node;
  try {
    tree = parseFormula(formula);
  } catch {
    return undefined;
  }
  return tree.type === "call" ? DATE_RESULTS[tree.name] : undefined;
}

/** Puts what was typed into a cell, working out what kind of entry it is. */
export function setCellInput(sheet: Sheet, row: number, col: number, text: string): Sheet {
  if (!inSheet(sheet, row, col)) return sheet;
  const old = getCell(sheet, row, col);
  let style = old?.style;
  const adopt = (format: string | undefined) => {
    if (format && isGeneral(style?.format)) style = { ...style, format };
  };
  let next: Cell;
  if (isTextFormat(style?.format)) {
    next = { value: text === "" ? undefined : text };
  } else if (text.startsWith("=") && text.length > 1) {
    const formula = normalizeFormula(text.slice(1));
    if (formula === null) next = { value: text };
    else {
      adopt(impliedFormat(formula));
      next = { formula };
    }
  } else {
    const parsed = parseInput(text);
    let value = parsed.value ?? undefined;
    // A plain number typed into a percentage cell is that many percent.
    if (typeof value === "number" && !parsed.format && isPercentFormat(style?.format)) value /= 100;
    adopt(parsed.format);
    next = { value };
  }
  const cells = { ...sheet.cells };
  put(cells, row, col, { ...next, style });
  return { ...sheet, cells };
}

/** Sets a value directly, with no reading of what it might mean. */
export function setCellValue(sheet: Sheet, row: number, col: number, value: Cell["value"]): Sheet {
  const cells = { ...sheet.cells };
  put(cells, row, col, { value, style: getCell(sheet, row, col)?.style });
  return { ...sheet, cells };
}

// ---- Formatting ---------------------------------------------------------

export function updateStyles(
  sheet: Sheet,
  range: Range,
  change: (style: CellStyle, row: number, col: number) => CellStyle,
): Sheet {
  const cells = { ...sheet.cells };
  eachInRange(clampRange(sheet, range), (row, col) => {
    const cell = cells[cellKey(row, col)];
    const style = change(cell?.style ?? NO_STYLE, row, col);
    const kept: CellStyle = {};
    for (const [key, value] of Object.entries(style)) {
      if (value !== undefined && value !== false && value !== 0) Object.assign(kept, { [key]: value });
    }
    put(cells, row, col, { ...cell, style: kept });
  });
  return { ...sheet, cells };
}

export function setStyle(sheet: Sheet, range: Range, patch: CellStyle): Sheet {
  return updateStyles(sheet, range, (style) => ({ ...style, ...patch }));
}

export type BorderKind =
  | "bottom"
  | "top"
  | "left"
  | "right"
  | "none"
  | "all"
  | "outside"
  | "thickBox"
  | "bottomDouble"
  | "thickBottom"
  | "topBottom"
  | "topThickBottom"
  | "topDoubleBottom";

type Side = "top" | "right" | "bottom" | "left";
const OPPOSITE: Record<Side, Side> = { top: "bottom", bottom: "top", left: "right", right: "left" };
const STEP: Record<Side, [number, number]> = { top: [-1, 0], bottom: [1, 0], left: [0, -1], right: [0, 1] };

/** The border drawn on one side of a cell, whichever of the two cells owns it. */
export function borderAt(sheet: Sheet, row: number, col: number, side: Side): Border | undefined {
  const own = getCell(sheet, row, col)?.style?.[side];
  if (own) return own;
  const [rowStep, colStep] = STEP[side];
  return getCell(sheet, row + rowStep, col + colStep)?.style?.[OPPOSITE[side]];
}

export function applyBorders(sheet: Sheet, target: Range, kind: BorderKind, color = "#000000"): Sheet {
  const range = clampRange(sheet, target);
  const cells = { ...sheet.cells };
  const line = (style: BorderStyle): Border => ({ style, color });
  const setSide = (row: number, col: number, side: Side, border: Border | undefined) => {
    const cell = cells[cellKey(row, col)];
    const style = { ...cell?.style };
    if (border) style[side] = border;
    else delete style[side];
    put(cells, row, col, { ...cell, style });
    // The neighbor's matching edge gives way, so the newer line is the one drawn.
    const [rowStep, colStep] = STEP[side];
    const beside = cells[cellKey(row + rowStep, col + colStep)];
    if (beside?.style?.[OPPOSITE[side]]) {
      const besideStyle = { ...beside.style };
      delete besideStyle[OPPOSITE[side]];
      put(cells, row + rowStep, col + colStep, { ...beside, style: besideStyle });
    }
  };
  const edge = (side: Side, border: Border | undefined) => {
    eachInRange(range, (row, col) => {
      const onEdge =
        (side === "top" && row === range.top) ||
        (side === "bottom" && row === range.bottom) ||
        (side === "left" && col === range.left) ||
        (side === "right" && col === range.right);
      if (onEdge) setSide(row, col, side, border);
    });
  };
  const box = (border: Border) => (["top", "right", "bottom", "left"] as Side[]).forEach((side) => edge(side, border));
  switch (kind) {
    case "none":
      eachInRange(range, (row, col) =>
        (["top", "right", "bottom", "left"] as Side[]).forEach((side) => setSide(row, col, side, undefined)),
      );
      break;
    case "all":
      eachInRange(range, (row, col) =>
        (["top", "right", "bottom", "left"] as Side[]).forEach((side) => setSide(row, col, side, line("thin"))),
      );
      break;
    case "outside":
      box(line("thin"));
      break;
    case "thickBox":
      box(line("thick"));
      break;
    case "bottomDouble":
      edge("bottom", line("double"));
      break;
    case "thickBottom":
      edge("bottom", line("thick"));
      break;
    case "topBottom":
      edge("top", line("thin"));
      edge("bottom", line("thin"));
      break;
    case "topThickBottom":
      edge("top", line("thin"));
      edge("bottom", line("thick"));
      break;
    case "topDoubleBottom":
      edge("top", line("thin"));
      edge("bottom", line("double"));
      break;
    default:
      edge(kind, line("thin"));
  }
  return { ...sheet, cells };
}

export function clearRange(sheet: Sheet, target: Range, what: "all" | "format" | "content"): Sheet {
  const range = clampRange(sheet, target);
  const cells = { ...sheet.cells };
  eachInRange(range, (row, col) => {
    const cell = cells[cellKey(row, col)];
    if (!cell) return;
    if (what === "all") delete cells[cellKey(row, col)];
    else if (what === "content") put(cells, row, col, { style: cell.style });
    else put(cells, row, col, { value: cell.value, formula: cell.formula });
  });
  const merges =
    what === "content" ? sheet.merges : sheet.merges.filter((merge) => !rangesIntersect(merge, range));
  return { ...sheet, cells, merges };
}

// ---- Merged cells -------------------------------------------------------

export function mergeAt(sheet: Sheet, row: number, col: number): Range | undefined {
  return sheet.merges.find((merge) => rangeContains(merge, row, col));
}

/** Grows a range until it cuts through no merged cell. */
export function expandToMerges(sheet: Sheet, range: Range): Range {
  let out = range;
  for (let grew = true; grew; ) {
    grew = false;
    for (const merge of sheet.merges) {
      if (!rangesIntersect(merge, out)) continue;
      const wider = {
        top: Math.min(out.top, merge.top),
        left: Math.min(out.left, merge.left),
        bottom: Math.max(out.bottom, merge.bottom),
        right: Math.max(out.right, merge.right),
      };
      if (wider.top !== out.top || wider.left !== out.left || wider.bottom !== out.bottom || wider.right !== out.right) {
        out = wider;
        grew = true;
      }
    }
  }
  return out;
}

export function unmergeRange(sheet: Sheet, range: Range): Sheet {
  const merges = sheet.merges.filter((merge) => !rangesIntersect(merge, range));
  return merges.length === sheet.merges.length ? sheet : { ...sheet, merges };
}

/**
 * Merges a range into one cell ("cells"), does that and centers it ("center"),
 * or merges each of its rows separately ("across"). The top-left value is the
 * one that survives.
 */
export function mergeRange(sheet: Sheet, target: Range, mode: "center" | "across" | "cells"): Sheet {
  const range = clampRange(sheet, target);
  const blocks: Range[] = [];
  if (mode === "across") {
    for (let row = range.top; row <= range.bottom; row += 1) blocks.push({ ...range, top: row, bottom: row });
  } else blocks.push(range);
  let next = unmergeRange(sheet, range);
  const cells = { ...next.cells };
  const merges = [...next.merges];
  for (const block of blocks) {
    if (rangeRows(block) === 1 && rangeCols(block) === 1) continue;
    // Keep the first filled cell, reading across then down, as the survivor.
    let kept: Cell | undefined;
    eachInRange(block, (row, col) => {
      const cell = cells[cellKey(row, col)];
      if (!kept && !isBlank(cell)) kept = cell;
    });
    const anchor = cells[cellKey(block.top, block.left)];
    eachInRange(block, (row, col) => {
      const cell = cells[cellKey(row, col)];
      if (cell) put(cells, row, col, { style: cell.style });
    });
    const keptCell = kept as Cell | undefined;
    const style: CellStyle = { ...anchor?.style, ...(mode === "center" ? { align: "center" as const } : {}) };
    put(cells, block.top, block.left, { value: keptCell?.value, formula: keptCell?.formula, style });
    merges.push(block);
  }
  next = { ...next, cells, merges };
  return next;
}

// ---- Rows, columns and sheets -------------------------------------------

function moveKeys<T>(record: Record<number, T>, index: number, count: number): Record<number, T> {
  const out: Record<number, T> = {};
  for (const [key, value] of Object.entries(record)) {
    const at = Number(key);
    if (at < index) out[at] = value;
    else if (count > 0) out[at + count] = value;
    else if (at >= index - count) out[at + count] = value;
  }
  return out;
}

function moveRange(range: Range, axis: Axis, index: number, count: number): Range | null {
  const [low, high] = axis === "row" ? [range.top, range.bottom] : [range.left, range.right];
  let newLow = low;
  let newHigh = high;
  if (count > 0) {
    if (low >= index) newLow += count;
    if (high >= index) newHigh += count;
  } else {
    const end = index - count;
    const land = (at: number, edge: number) => (at < index ? at : at >= end ? at + count : edge);
    newLow = land(low, index);
    newHigh = land(high, index - 1);
    if (newHigh < newLow) return null;
  }
  return axis === "row" ? { ...range, top: newLow, bottom: newHigh } : { ...range, left: newLow, right: newHigh };
}

/** Rewrites every formula in the workbook; `change` gets the sheet it is on. */
function rewriteFormulas(workbook: Workbook, change: (formula: string, sheet: Sheet) => string): Workbook {
  let touched = false;
  const sheets = workbook.sheets.map((sheet) => {
    let cells: Record<string, Cell> | null = null;
    for (const key of Object.keys(sheet.cells)) {
      const cell = sheet.cells[key];
      if (cell.formula === undefined) continue;
      const formula = change(cell.formula, sheet);
      if (formula === cell.formula) continue;
      cells ??= { ...sheet.cells };
      cells[key] = { ...cell, formula };
    }
    if (!cells) return sheet;
    touched = true;
    return { ...sheet, cells };
  });
  return touched ? { ...workbook, sheets } : workbook;
}

/** Whether a reference written on `home` with this sheet name points at `target`. */
function pointsAt(target: Sheet, home: Sheet) {
  return (name: string | undefined) =>
    name === undefined ? home.id === target.id : name.toLowerCase() === target.name.toLowerCase();
}

/** Inserts (count > 0) or deletes (count < 0) whole rows or columns at an index. */
export function changeLines(workbook: Workbook, sheetIndex: number, axis: Axis, index: number, count: number): Workbook {
  const sheet = workbook.sheets[sheetIndex];
  const length = axis === "row" ? sheet.rows : sheet.cols;
  if (count < 0) count = -Math.min(-count, length - index, length - 1);
  if (count === 0 || index < 0 || index > length) return workbook;

  const cells: Record<string, Cell> = {};
  for (const key of Object.keys(sheet.cells)) {
    const at = parseKey(key);
    const position = at[axis];
    if (position >= index) {
      if (count < 0 && position < index - count) continue;
      at[axis] = position + count;
    }
    cells[cellKey(at.row, at.col)] = sheet.cells[key];
  }
  const sizes = axis === "row" ? "rowHeights" : "colWidths";
  const hidden = axis === "row" ? "hiddenRows" : "hiddenCols";
  const frozen = axis === "row" ? "frozenRows" : "frozenCols";
  const changed: Sheet = {
    ...sheet,
    cells,
    [axis === "row" ? "rows" : "cols"]: length + count,
    [sizes]: moveKeys(sheet[sizes], index, count),
    [hidden]: moveKeys(sheet[hidden], index, count),
    [frozen]: Math.min(sheet[frozen], length + count - 1),
    merges: sheet.merges
      .map((merge) => moveRange(merge, axis, index, count))
      .filter((merge): merge is Range => merge !== null && (rangeRows(merge) > 1 || rangeCols(merge) > 1)),
  };
  const edit: StructureEdit = { axis, index, count };
  const size = { rows: changed.rows, cols: changed.cols };
  const moved = mapSheet(workbook, sheetIndex, () => changed);
  return rewriteFormulas(moved, (formula, home) =>
    restructureFormula(formula, edit, pointsAt(changed, home), size),
  );
}

/** Moves a block of cells within a sheet, taking the references to it along. */
function moveBlock(workbook: Workbook, sheetIndex: number, block: Range, rows: number, cols: number): Workbook {
  const sheet = workbook.sheets[sheetIndex];
  const cells = { ...sheet.cells };
  const lifted: [number, number, Cell][] = [];
  eachInRange(block, (row, col) => {
    const cell = cells[cellKey(row, col)];
    if (!cell) return;
    lifted.push([row, col, cell]);
    delete cells[cellKey(row, col)];
  });
  for (const [row, col, cell] of lifted) {
    if (inSheet(sheet, row + rows, col + cols)) cells[cellKey(row + rows, col + cols)] = cell;
  }
  const changed = { ...sheet, cells };
  const move: BlockMove = { ...block, rows, cols };
  const size = { rows: sheet.rows, cols: sheet.cols };
  return rewriteFormulas(
    mapSheet(workbook, sheetIndex, () => changed),
    (formula, home) => relocateFormula(formula, move, pointsAt(changed, home), size),
  );
}

/**
 * Makes room for new cells by pushing a range's cells right or down, or closes
 * a range up by pulling the cells beyond it left or up.
 */
export function shiftCells(
  workbook: Workbook,
  sheetIndex: number,
  target: Range,
  direction: "right" | "down" | "left" | "up",
): Workbook {
  const sheet = workbook.sheets[sheetIndex];
  const range = clampRange(sheet, target);
  const wide = rangeCols(range);
  const tall = rangeRows(range);
  const cleared = () => mapSheet(workbook, sheetIndex, (s) => clearRange(s, range, "all"));
  switch (direction) {
    case "right":
      return moveBlock(workbook, sheetIndex, { ...range, right: sheet.cols - 1 }, 0, wide);
    case "down":
      return moveBlock(workbook, sheetIndex, { ...range, bottom: sheet.rows - 1 }, tall, 0);
    case "left":
      if (range.right === sheet.cols - 1) return cleared();
      return moveBlock(cleared(), sheetIndex, { ...range, left: range.right + 1, right: sheet.cols - 1 }, 0, -wide);
    case "up":
      if (range.bottom === sheet.rows - 1) return cleared();
      return moveBlock(cleared(), sheetIndex, { ...range, top: range.bottom + 1, bottom: sheet.rows - 1 }, -tall, 0);
  }
}

export function setLineSizes(sheet: Sheet, axis: Axis, from: number, to: number, size: number | undefined): Sheet {
  const key = axis === "row" ? "rowHeights" : "colWidths";
  const sizes = { ...sheet[key] };
  for (let at = from; at <= to; at += 1) {
    if (size === undefined) delete sizes[at];
    else sizes[at] = Math.max(0, Math.round(size));
  }
  return { ...sheet, [key]: sizes };
}

export function setHidden(sheet: Sheet, axis: Axis, from: number, to: number, hide: boolean): Sheet {
  const key = axis === "row" ? "hiddenRows" : "hiddenCols";
  const hidden = { ...sheet[key] };
  for (let at = from; at <= to; at += 1) {
    if (hide) hidden[at] = true;
    else delete hidden[at];
  }
  return { ...sheet, [key]: hidden };
}

function freeName(workbook: Workbook): string {
  for (let number = workbook.sheets.length + 1; ; number += 1) {
    const name = `Sheet${number}`;
    if (!workbook.sheets.some((sheet) => sheet.name.toLowerCase() === name.toLowerCase())) return name;
  }
}

export function addSheet(workbook: Workbook, at = workbook.sheets.length): Workbook {
  const sheet = newSheet(workbook.nextId, freeName(workbook));
  const sheets = [...workbook.sheets];
  sheets.splice(at, 0, sheet);
  return { sheets, nextId: workbook.nextId + 1 };
}

export function removeSheet(workbook: Workbook, index: number): Workbook {
  if (workbook.sheets.length <= 1) return workbook;
  return { ...workbook, sheets: workbook.sheets.filter((_, at) => at !== index) };
}

/** Why a sheet name cannot be used, or null when it can. */
export function sheetNameProblem(workbook: Workbook, index: number, name: string): string | null {
  const wanted = name.trim();
  if (wanted === "") return "A sheet needs a name.";
  if (wanted.length > 31) return "A sheet name can be at most 31 characters long.";
  if (/[\\/?*[\]:]/.test(wanted)) return "A sheet name cannot contain \\ / ? * [ ] or :";
  const taken = workbook.sheets.some(
    (sheet, at) => at !== index && sheet.name.toLowerCase() === wanted.toLowerCase(),
  );
  return taken ? "Another sheet already has that name." : null;
}

export function renameSheet(workbook: Workbook, index: number, name: string): Workbook {
  const wanted = name.trim();
  const old = workbook.sheets[index].name;
  if (wanted === old || sheetNameProblem(workbook, index, wanted)) return workbook;
  const renamed = mapSheet(workbook, index, (sheet) => ({ ...sheet, name: wanted }));
  return rewriteFormulas(renamed, (formula) => renameSheetInFormula(formula, old, wanted));
}

export function moveSheet(workbook: Workbook, from: number, to: number): Workbook {
  if (from === to || to < 0 || to >= workbook.sheets.length) return workbook;
  const sheets = [...workbook.sheets];
  const [sheet] = sheets.splice(from, 1);
  sheets.splice(to, 0, sheet);
  return { ...workbook, sheets };
}

// ---- Sorting ------------------------------------------------------------

export interface SortKey {
  col: number;
  descending: boolean;
}

function sortRank(value: Scalar): number {
  if (value === null || value === "") return 4;
  if (typeof value === "number") return 0;
  if (typeof value === "string") return 1;
  return typeof value === "boolean" ? 2 : 3;
}

/** Orders two values for sorting. Empty cells go last whichever way it runs. */
export function sortOrder(a: Scalar, b: Scalar, descending: boolean): number {
  const rankA = sortRank(a);
  const rankB = sortRank(b);
  if (rankA === 4 || rankB === 4) return rankA - rankB;
  let order = rankA - rankB;
  if (order === 0) {
    if (typeof a === "number") order = a - (b as number);
    else if (typeof a === "string") {
      order = a.localeCompare(b as string, "en", { sensitivity: "accent", numeric: false });
    } else if (typeof a === "boolean") order = Number(a) - Number(b);
    else order = (a as CellError).code.localeCompare((b as CellError).code);
  }
  return descending ? -order : order;
}

/**
 * Sorts the rows of a range by one or more of its columns. Formulas move with
 * their rows and are adjusted as if copied. `valueAt` gives a cell's calculated
 * value. A range that cuts through merged cells is left alone.
 */
export function sortRange(
  sheet: Sheet,
  target: Range,
  keys: SortKey[],
  valueAt: (row: number, col: number) => Scalar,
): Sheet {
  const range = clampRange(sheet, target);
  if (sheet.merges.some((merge) => rangesIntersect(merge, range))) return sheet;
  const order: number[] = [];
  for (let row = range.top; row <= range.bottom; row += 1) order.push(row);
  const read = new Map<string, Scalar>();
  const value = (row: number, col: number) => {
    const key = cellKey(row, col);
    if (!read.has(key)) read.set(key, valueAt(row, col));
    return read.get(key)!;
  };
  order.sort((a, b) => {
    for (const key of keys) {
      const by = sortOrder(value(a, key.col), value(b, key.col), key.descending);
      if (by !== 0) return by;
    }
    return a - b;
  });
  if (order.every((row, index) => row === range.top + index)) return sheet;
  const cells = { ...sheet.cells };
  const size = { rows: sheet.rows, cols: sheet.cols };
  order.forEach((from, index) => {
    const to = range.top + index;
    for (let col = range.left; col <= range.right; col += 1) {
      const cell = sheet.cells[cellKey(from, col)];
      if (cell?.formula !== undefined && from !== to) {
        put(cells, to, col, { ...cell, formula: shiftFormula(cell.formula, to - from, 0, size) });
      } else put(cells, to, col, cell);
    }
  });
  return { ...sheet, cells };
}

/**
 * Whether the top row of a range looks like headings: text sitting above a
 * column that holds something other than text.
 */
export function hasHeaderRow(range: Range, valueAt: (row: number, col: number) => Scalar): boolean {
  if (range.bottom === range.top) return false;
  let textOnTop = 0;
  let differs = false;
  for (let col = range.left; col <= range.right; col += 1) {
    const top = valueAt(range.top, col);
    if (typeof top !== "string") {
      if (top !== null) return false;
      continue;
    }
    textOnTop += 1;
    for (let row = range.top + 1; row <= range.bottom; row += 1) {
      const below = valueAt(row, col);
      if (below !== null && typeof below !== "string") differs = true;
    }
  }
  return textOnTop > 0 && differs;
}

/**
 * Deletes the rows of a range that repeat an earlier row, closing the gaps.
 * Formulas in the range read afterwards as if those cells had been deleted:
 * a total under the data still totals the data that is left.
 */
export function removeDuplicates(
  sheet: Sheet,
  target: Range,
  valueAt: (row: number, col: number) => Scalar,
): { sheet: Sheet; removed: number } {
  const range = clampRange(sheet, target);
  const seen = new Set<string>();
  const keep: number[] = [];
  for (let row = range.top; row <= range.bottom; row += 1) {
    const parts: string[] = [];
    for (let col = range.left; col <= range.right; col += 1) {
      const value = valueAt(row, col);
      const text = value instanceof CellError ? value.code : typeof value === "string" ? value.toLowerCase() : value;
      parts.push(`${typeof value}:${String(text)}`);
    }
    const key = parts.join("\u0001");
    if (seen.has(key)) continue;
    seen.add(key);
    keep.push(row);
  }
  const removed = rangeRows(range) - keep.length;
  if (removed === 0) return { sheet, removed };
  const cells = { ...sheet.cells };
  const size = { rows: sheet.rows, cols: sheet.cols };
  const kept = new Set(keep);
  const dropped: number[] = [];
  for (let row = range.bottom; row >= range.top; row -= 1) if (!kept.has(row)) dropped.push(row);
  const here = (name: string | undefined) => name === undefined || name.toLowerCase() === sheet.name.toLowerCase();
  const closeUp = (formula: string) =>
    dropped.reduce(
      (text, row) => restructureFormula(text, { axis: "row", index: row, count: -1 }, here, size, range),
      formula,
    );
  for (let index = 0; index < rangeRows(range); index += 1) {
    const to = range.top + index;
    const from = keep[index];
    for (let col = range.left; col <= range.right; col += 1) {
      const cell = from === undefined ? undefined : sheet.cells[cellKey(from, col)];
      put(cells, to, col, cell?.formula === undefined ? cell : { ...cell, formula: closeUp(cell.formula) });
    }
  }
  return { sheet: { ...sheet, cells }, removed };
}

// ---- Filling ------------------------------------------------------------

const LISTS = [MONTH_NAMES, MONTH_NAMES.map((name) => name.slice(0, 3)), DAY_NAMES, DAY_NAMES.map((name) => name.slice(0, 3))];

function matchCase(model: string, word: string): string {
  if (model === model.toUpperCase() && model.length > 1) return word.toUpperCase();
  if (model === model.toLowerCase()) return word.toLowerCase();
  return word;
}

/** What comes `step` places after the last of a run of cells, as a series. */
function seriesMaker(source: (Cell | undefined)[]): ((step: number) => Cell["value"]) | null {
  if (source.some((cell) => !cell || cell.formula !== undefined || cell.value === undefined)) return null;
  const values = source.map((cell) => cell!.value!);
  const count = values.length;

  if (values.every((value) => typeof value === "number")) {
    const numbers = values as number[];
    if (count === 1) {
      // One number repeats, except a date, which counts on by days.
      if (!isDateFormat(source[0]!.style?.format)) return null;
      return (step) => numbers[0] + step;
    }
    // A straight line through the values: for an even run, the usual series.
    const meanX = (count - 1) / 2;
    const meanY = numbers.reduce((total, value) => total + value, 0) / count;
    let top = 0;
    let bottom = 0;
    numbers.forEach((value, index) => {
      top += (index - meanX) * (value - meanY);
      bottom += (index - meanX) ** 2;
    });
    const slope = top / bottom;
    const start = meanY - slope * meanX;
    return (step) => Number((start + slope * (count - 1 + step)).toPrecision(15));
  }

  if (!values.every((value) => typeof value === "string")) return null;
  const texts = values as string[];

  for (const list of LISTS) {
    const places = texts.map((text) => list.findIndex((name) => name.toLowerCase() === text.toLowerCase()));
    if (places.some((place) => place < 0)) continue;
    const stride = count > 1 ? places[1] - places[0] : 1;
    if (places.some((place, index) => index > 0 && (place - places[index - 1] - stride) % list.length !== 0)) continue;
    const last = places[count - 1];
    return (step) => {
      const place = (((last + stride * step) % list.length) + list.length) % list.length;
      return matchCase(texts[count - 1], list[place]);
    };
  }

  // "Item 1", "Item 2": text that ends in a number counts on.
  const parts = texts.map((text) => /^(.*?)(\d+)$/.exec(text));
  if (parts.some((part) => !part)) return null;
  const prefix = parts[0]![1];
  if (parts.some((part) => part![1] !== prefix)) return null;
  const numbers = parts.map((part) => Number(part![2]));
  const stride = count > 1 ? numbers[1] - numbers[0] : 1;
  if (numbers.some((value, index) => index > 0 && value - numbers[index - 1] !== stride)) return null;
  const width = parts[count - 1]![2].startsWith("0") ? parts[count - 1]![2].length : 0;
  return (step) => {
    const value = numbers[count - 1] + stride * step;
    return value < 0 ? texts[count - 1] : prefix + String(value).padStart(width, "0");
  };
}

/**
 * Fills `target` from `source`, which it contains: the source cells repeat
 * outward, formulas adjusting as they go. With `series`, runs that look like a
 * series (1, 2, 3; Jan, Feb; Item 1) continue instead of repeating.
 */
export function fillRange(sheet: Sheet, source: Range, target: Range, series: boolean): Sheet {
  const into = clampRange(sheet, target);
  const cells = { ...sheet.cells };
  const size = { rows: sheet.rows, cols: sheet.cols };
  const vertical = into.top < source.top || into.bottom > source.bottom;
  const backward = vertical ? into.top < source.top : into.left < source.left;
  const length = vertical ? rangeRows(source) : rangeCols(source);
  const [lineFrom, lineTo] = vertical ? [source.left, source.right] : [source.top, source.bottom];

  for (let line = lineFrom; line <= lineTo; line += 1) {
    // The source cells of this row or column, nearest the new cells last.
    const at = (index: number): CellRef => {
      const along = backward ? length - 1 - index : index;
      return vertical ? { row: source.top + along, col: line } : { row: line, col: source.left + along };
    };
    const run: (Cell | undefined)[] = [];
    for (let index = 0; index < length; index += 1) run.push(sheet.cells[cellKey(at(index).row, at(index).col)]);
    const next = series ? seriesMaker(run) : null;
    const room = vertical
      ? backward
        ? source.top - into.top
        : into.bottom - source.bottom
      : backward
        ? source.left - into.left
        : into.right - source.right;
    for (let step = 1; step <= room; step += 1) {
      const row = vertical ? (backward ? source.top - step : source.bottom + step) : line;
      const col = vertical ? line : backward ? source.left - step : source.right + step;
      const from = at((step - 1) % length);
      const model = sheet.cells[cellKey(from.row, from.col)];
      if (next) put(cells, row, col, { value: next(step), style: model?.style });
      else if (model?.formula !== undefined) {
        put(cells, row, col, {
          ...model,
          formula: shiftFormula(model.formula, row - from.row, col - from.col, size),
        });
      } else put(cells, row, col, model);
    }
  }
  return { ...sheet, cells, merges: sheet.merges.filter((merge) => !rangesIntersect(merge, into) || rangesIntersect(merge, source)) };
}

/** Copies the leading row or column of a range through the rest of it. */
export function fillWithin(sheet: Sheet, range: Range, direction: "down" | "right" | "up" | "left"): Sheet {
  const source: Range =
    direction === "down"
      ? { ...range, bottom: range.top }
      : direction === "up"
        ? { ...range, top: range.bottom }
        : direction === "right"
          ? { ...range, right: range.left }
          : { ...range, left: range.right };
  return fillRange(sheet, source, range, false);
}

// ---- Copy and paste -----------------------------------------------------

export interface Clip {
  /** The id of the sheet the cells came from. */
  sheetId: number;
  range: Range;
  cells: (Cell | undefined)[][];
  cut: boolean;
}

export function copyRange(sheet: Sheet, target: Range, cut = false): Clip {
  const range = clampRange(sheet, target);
  const cells: (Cell | undefined)[][] = [];
  for (let row = range.top; row <= range.bottom; row += 1) {
    const line: (Cell | undefined)[] = [];
    for (let col = range.left; col <= range.right; col += 1) line.push(sheet.cells[cellKey(row, col)]);
    cells.push(line);
  }
  return { sheetId: sheet.id, range, cells, cut };
}

/**
 * Pastes copied cells at a range. A target that is a whole multiple of the
 * copied block is filled with repeats of it. Copied formulas adjust to their
 * new place; cut ones keep pointing where they did, and references to the cells
 * that moved follow them. Returns the range that was filled.
 */
export function pasteClip(
  workbook: Workbook,
  sheetIndex: number,
  target: Range,
  clip: Clip,
): { workbook: Workbook; range: Range } {
  const sheet = workbook.sheets[sheetIndex];
  const rows = clip.cells.length;
  const cols = clip.cells[0]?.length ?? 0;
  if (rows === 0 || cols === 0) return { workbook, range: target };
  const tile = !clip.cut && rangeRows(target) % rows === 0 && rangeCols(target) % cols === 0;
  const range = clampRange(sheet, {
    top: target.top,
    left: target.left,
    bottom: target.top + (tile ? rangeRows(target) : rows) - 1,
    right: target.left + (tile ? rangeCols(target) : cols) - 1,
  });
  const size = { rows: sheet.rows, cols: sheet.cols };
  const cells = { ...sheet.cells };
  eachInRange(range, (row, col) => {
    const fromRow = (row - range.top) % rows;
    const fromCol = (col - range.left) % cols;
    const cell = clip.cells[fromRow][fromCol];
    if (cell?.formula !== undefined && !clip.cut) {
      const down = row - (clip.range.top + fromRow);
      const right = col - (clip.range.left + fromCol);
      put(cells, row, col, { ...cell, formula: shiftFormula(cell.formula, down, right, size) });
    } else put(cells, row, col, cell);
  });
  const merges = sheet.merges.filter((merge) => !rangesIntersect(merge, range));
  let next = mapSheet(workbook, sheetIndex, () => ({ ...sheet, cells, merges }));
  if (!clip.cut) return { workbook: next, range };

  // Empty the cells that were cut, except where the paste has just landed.
  const sourceIndex = next.sheets.findIndex((other) => other.id === clip.sheetId);
  if (sourceIndex < 0) return { workbook: next, range };
  next = mapSheet(next, sourceIndex, (source) => {
    const left = { ...source.cells };
    eachInRange(clip.range, (row, col) => {
      if (sourceIndex === sheetIndex && rangeContains(range, row, col)) return;
      delete left[cellKey(row, col)];
    });
    return { ...source, cells: left };
  });
  const source = next.sheets[sourceIndex];
  const landed = next.sheets[sheetIndex];
  const move: BlockMove = {
    ...clip.range,
    rows: range.top - clip.range.top,
    cols: range.left - clip.range.left,
  };
  const crossed = sourceIndex === sheetIndex ? undefined : landed.name;
  next = rewriteFormulas(next, (formula, home) => {
    // A cross-sheet move names the new sheet, unless the formula lives there.
    const named = crossed !== undefined && home.id !== landed.id ? crossed : undefined;
    const moved = relocateFormula(formula, move, pointsAt(source, home), size, named);
    return moved;
  });
  return { workbook: next, range };
}

/** Pastes plain text: lines are rows, tabs separate the cells. */
export function pasteText(sheet: Sheet, at: CellRef, text: string): { sheet: Sheet; range: Range } {
  const lines = text.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n");
  let next = sheet;
  let right = at.col;
  lines.forEach((line, rowOffset) => {
    line.split("\t").forEach((entry, colOffset) => {
      next = setCellInput(next, at.row + rowOffset, at.col + colOffset, entry);
      right = Math.max(right, at.col + colOffset);
    });
  });
  const range = clampRange(sheet, { top: at.row, left: at.col, bottom: at.row + lines.length - 1, right });
  return { sheet: next, range };
}

// ---- Find and replace ---------------------------------------------------

export interface FindOptions {
  matchCase: boolean;
  /** The whole cell must match, not just part of it. */
  wholeCell: boolean;
}

function finder(query: string, options: FindOptions): (text: string) => boolean {
  const wanted = options.matchCase ? query : query.toLowerCase();
  return (text) => {
    const subject = options.matchCase ? text : text.toLowerCase();
    return options.wholeCell ? subject === wanted : subject.includes(wanted);
  };
}

/** The cells whose text contains the query, reading across then down. */
export function findCells(
  sheet: Sheet,
  query: string,
  options: FindOptions,
  textAt: (row: number, col: number) => string,
): CellRef[] {
  if (query === "") return [];
  const matches = finder(query, options);
  return Object.keys(sheet.cells)
    .map(parseKey)
    .filter(({ row, col }) => !isBlank(getCell(sheet, row, col)) && matches(textAt(row, col)))
    .sort((a, b) => a.row - b.row || a.col - b.col);
}

/** Replaces the query inside what is typed in each of the given cells. */
export function replaceInCells(
  sheet: Sheet,
  refs: CellRef[],
  query: string,
  replacement: string,
  options: FindOptions,
): { sheet: Sheet; changed: number } {
  if (query === "") return { sheet, changed: 0 };
  const pattern = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), options.matchCase ? "g" : "gi");
  let next = sheet;
  let changed = 0;
  for (const { row, col } of refs) {
    const before = inputText(getCell(next, row, col));
    const after = options.wholeCell ? replacement : before.replace(pattern, () => replacement);
    if (after === before) continue;
    next = setCellInput(next, row, col, after);
    changed += 1;
  }
  return { sheet: next, changed };
}
