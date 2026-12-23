/**
 * The workbook: sheets of cells, and everything that can be done to them.
 * Nothing here changes a workbook in place. Every operation returns a new one
 * and leaves the old one as it was, which is what makes undo a matter of
 * keeping the old one.
 */
import { cellKey, parseKey, rangeCols, rangeContains, rangeRows, rangesIntersect } from "./address";
import type { CellRef, Range } from "./address";
import { DAY_NAMES, MONTH_NAMES, partsOf, serialOf } from "./dates";
import { editText, isDateFormat, isGeneral, isPercentFormat, isTextFormat } from "./format";
import {
  formulaText,
  parseFormula,
  relocateFormula,
  renameSheetInFormula,
  restructureFormula,
  shiftFormula,
  slipError,
} from "./formula";
import type { BlockMove, Node, StructureEdit } from "./formula";
import { parseInPercentCell, parseInput, signedFormula } from "./input";
import { CellError } from "./values";
import type { Scalar } from "./values";

export const DEFAULT_ROWS = 200;
export const DEFAULT_COLS = 20;
export const DEFAULT_COL_WIDTH = 62;
export const DEFAULT_ROW_HEIGHT = 20;
export const DEFAULT_FONT = "Calibri";
export const DEFAULT_FONT_SIZE = 11;

export type BorderStyle = "thin" | "medium" | "thick" | "double" | "dashed" | "dotted";

/** A fill drawn in two colors: the pattern's own over the cell's fill. */
export type PatternKind =
  | "gray75"
  | "gray50"
  | "gray25"
  | "gray12"
  | "horizontal"
  | "vertical"
  | "down"
  | "up"
  | "grid";

/** Where a cell's caption sits: top or bottom; left, center or right. */
export type LabelPlace = "tl" | "tc" | "tr" | "bl" | "bc" | "br";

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
  /**
   * The format came from how a value was typed ("1,000", "$5"). It shows the
   * same, but the ribbon still calls the cell General, as the exam's does.
   */
  typedFormat?: boolean;
  top?: Border;
  right?: Border;
  bottom?: Border;
  left?: Border;
  /** Lines from corner to corner: rising to the right, and falling. */
  diagonalUp?: Border;
  diagonalDown?: Border;
  strike?: boolean;
  /** Degrees the text is turned counter-clockwise, from -90 to 90. */
  rotation?: number;
  /** Letters standing one above the next instead of side by side. */
  stacked?: boolean;
  /** Text made smaller until it fits its cell. */
  shrink?: boolean;
  /** Every cell is locked unless this says not; it matters on a protected sheet. */
  unlocked?: boolean;
  /** Room kept clear inside the cell: top, right, bottom, left. */
  padding?: [number, number, number, number];
  /** A small caption printed along the cell's top or bottom edge. */
  label?: string;
  labelAt?: LabelPlace;
  /** "auto" shows the caption in an empty cell too, as a prompt. */
  labelShow?: "auto" | "visible" | "hidden";
  labelBold?: boolean;
  labelItalic?: boolean;
  labelColor?: string;
  pattern?: { kind: PatternKind; color: string };
  /** A fill that shades from the cell's fill color into another. */
  gradient?: { to: string; direction: "horizontal" | "vertical" | "down" | "up" };
  /** Text too long for the cell ends in three dots instead of being cut off. */
  ellipsis?: boolean;
}

/** A comment pinned to a cell. */
export interface Note {
  text: string;
  /** Kept on show, rather than only while the pointer is over its cell. */
  pinned?: boolean;
  fill?: string;
  color?: string;
}

/** A stretch of a cell's text with a look of its own. */
export interface Run {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strike?: boolean;
  color?: string;
  font?: string;
  size?: number;
  script?: "super" | "sub";
}

/** A cell holds a typed value or a formula (without its "="), never both. */
export interface Cell {
  value?: number | string | boolean;
  formula?: string;
  style?: CellStyle;
  note?: Note;
  /** How the text value is dressed, stretch by stretch. */
  runs?: Run[];
}

// ---- Filters and tables -------------------------------------------------

export type TestOp =
  | "="
  | "<>"
  | ">"
  | ">="
  | "<"
  | "<="
  | "begins"
  | "notBegins"
  | "ends"
  | "notEnds"
  | "contains"
  | "excludes";

export interface Test {
  op: TestOp;
  value: string;
}

/** What a filter lets through in one column. */
export type Criterion =
  | { kind: "values"; keep: string[] }
  | { kind: "custom"; first: Test; second?: Test; either: boolean }
  | { kind: "top"; count: number; bottom: boolean; percent: boolean }
  | { kind: "average"; above: boolean };

/**
 * A filter over a block of rows. Its drop-down buttons sit in the row above
 * the block, or in the column headings when the block starts at the top.
 */
export interface AutoFilter {
  range: Range;
  criteria: Record<number, Criterion>;
}

export interface Table {
  id: number;
  name: string;
  /** Everything the table covers, heading and total rows included. */
  range: Range;
  /** "Light1" to "Light21", "Medium1" to "Medium28", "Dark1" to "Dark11", or "". */
  style: string;
  header: boolean;
  total: boolean;
  bandRows: boolean;
  bandCols: boolean;
  firstCol: boolean;
  lastCol: boolean;
  filterButton: boolean;
  resizeHandle: boolean;
  autoExpand: boolean;
  /** Total cells offer a list of functions to choose from. */
  totalList: boolean;
  criteria: Record<number, Criterion>;
}

// ---- Conditional formats ------------------------------------------------

export type Comparison = "between" | "notBetween" | "=" | "<>" | ">" | "<" | ">=" | "<=";

export type RuleTest =
  | { kind: "value"; op: Comparison; a: string; b?: string }
  | { kind: "text"; op: "contains" | "excludes" | "begins" | "ends"; text: string }
  | { kind: "date"; when: DateSpan }
  | { kind: "blank"; blank: boolean }
  | { kind: "error"; error: boolean }
  | { kind: "rank"; count: number; bottom: boolean; percent: boolean }
  | { kind: "average"; how: "above" | "below" | "aboveEqual" | "belowEqual" | "above1" | "below1" | "above2" | "below2" | "above3" | "below3" }
  | { kind: "repeat"; unique: boolean }
  | { kind: "formula"; formula: string };

export type DateSpan =
  | "yesterday"
  | "today"
  | "tomorrow"
  | "last7"
  | "lastWeek"
  | "thisWeek"
  | "nextWeek"
  | "lastMonth"
  | "thisMonth"
  | "nextMonth";

export interface ScalePoint {
  type: "min" | "max" | "number" | "percent" | "percentile" | "formula";
  value?: string;
  color: string;
}

export type IconSetName =
  | "arrows3"
  | "arrows3Gray"
  | "triangles3"
  | "arrows4"
  | "arrows4Gray"
  | "arrows5"
  | "arrows5Gray"
  | "lights3"
  | "lights3Rimmed"
  | "signs3"
  | "lights4"
  | "redToBlack4"
  | "symbols3Circled"
  | "symbols3"
  | "flags3"
  | "stars3"
  | "ratings4"
  | "quarters5"
  | "ratings5"
  | "boxes5";

export type Rule = {
  id: number;
  ranges: Range[];
  stop?: boolean;
} & (
  | { kind: "highlight"; test: RuleTest; format: CellStyle }
  | { kind: "scale"; points: ScalePoint[] }
  | { kind: "bar"; color: string; gradient: boolean; min: ScalePoint; max: ScalePoint; barOnly?: boolean }
  | { kind: "icons"; set: IconSetName; reverse?: boolean; iconOnly?: boolean }
  | { kind: "state"; state: CellState; scope: "row" | "col" | "cell"; format: CellStyle }
);

/** What a cell can be in at the moment: under the pointer, active, selected, or locked on a protected sheet. */
export type CellState = "hover" | "active" | "selected" | "readonly";

// ---- Data validation ----------------------------------------------------

export type ValidationKind = "any" | "whole" | "decimal" | "list" | "date" | "time" | "length" | "custom";

export interface Validation {
  ranges: Range[];
  kind: ValidationKind;
  op: Comparison;
  /** A number, a date, a formula, or for a list its entries or a range. */
  a: string;
  b: string;
  ignoreBlank: boolean;
  dropdown: boolean;
  showInput: boolean;
  inputTitle: string;
  inputMessage: string;
  showError: boolean;
  errorStyle: "stop" | "warning" | "information";
  errorTitle: string;
  errorMessage: string;
  highlight: "circle" | "dogear" | "icon";
  highlightColor: string;
}

// ---- Outline ------------------------------------------------------------

/** A run of rows or columns that can be folded away together. */
export interface Group {
  from: number;
  to: number;
  folded?: boolean;
}

export interface Outline {
  rows: Group[];
  cols: Group[];
  /** The fold button sits below (or right of) the lines it folds. */
  below: boolean;
  right: boolean;
  showRows: boolean;
  showCols: boolean;
}

// ---- Protection ---------------------------------------------------------

/** What a protected sheet still allows. */
export interface Protection {
  selectLocked: boolean;
  selectUnlocked: boolean;
  formatCells: boolean;
  sort: boolean;
  filter: boolean;
  resizeRows: boolean;
  resizeCols: boolean;
  editObjects: boolean;
  dragInsertRows: boolean;
  dragInsertCols: boolean;
  insertRows: boolean;
  insertCols: boolean;
  deleteRows: boolean;
  deleteCols: boolean;
  formatRows: boolean;
  formatCols: boolean;
}

/** A name that stands for a formula, most often a reference. */
export interface DefinedName {
  name: string;
  /** Without its "=". */
  formula: string;
  /** The id of the sheet it is limited to; none means the whole workbook. */
  scope?: number;
  comment?: string;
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
  filter: AutoFilter | null;
  /** Rows a filter has put out of sight. */
  filteredRows: Record<number, true>;
  tables: Table[];
  rules: Rule[];
  validations: Validation[];
  /** Entries that break their validation rule are ringed. */
  circled: boolean;
  outline: Outline;
  protection: Protection | null;
  tabColor?: string;
  hidden?: boolean;
}

export interface Workbook {
  sheets: Sheet[];
  nextId: number;
  names: DefinedName[];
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
    filter: null,
    filteredRows: {},
    tables: [],
    rules: [],
    validations: [],
    circled: false,
    outline: { rows: [], cols: [], below: true, right: true, showRows: true, showCols: true },
    protection: null,
  };
}

export function newWorkbook(): Workbook {
  return { sheets: [newSheet(1, "Sheet1")], nextId: 2, names: [] };
}

export function getCell(sheet: Sheet, row: number, col: number): Cell | undefined {
  return sheet.cells[cellKey(row, col)];
}

const NO_STYLE: CellStyle = {};

export function styleAt(sheet: Sheet, row: number, col: number): CellStyle {
  return sheet.cells[cellKey(row, col)]?.style ?? NO_STYLE;
}

function folded(groups: Group[], at: number): boolean {
  for (const group of groups) if (group.folded && at >= group.from && at <= group.to) return true;
  return false;
}

/** Out of sight: hidden by hand, filtered out, or folded into its group. */
export function rowHidden(sheet: Sheet, row: number): boolean {
  return !!sheet.hiddenRows[row] || !!sheet.filteredRows[row] || folded(sheet.outline.rows, row);
}

export function colHidden(sheet: Sheet, col: number): boolean {
  return !!sheet.hiddenCols[col] || folded(sheet.outline.cols, col);
}

export function colWidth(sheet: Sheet, col: number): number {
  if (colHidden(sheet, col)) return 0;
  return sheet.colWidths[col] ?? sheet.defaultWidth;
}

export function rowHeight(sheet: Sheet, row: number): number {
  if (rowHidden(sheet, row)) return 0;
  return sheet.rowHeights[row] ?? sheet.defaultHeight;
}

/** What the editor shows for a cell: its formula, or its value as typed. */
export function inputText(cell: Cell | undefined): string {
  if (!cell) return "";
  if (cell.formula !== undefined) return `=${cell.formula}`;
  if (typeof cell.value === "string" && !isTextFormat(cell.style?.format)) {
    // Text that would read as something else is kept as text by an apostrophe,
    // unless the cell's format already does so.
    if (hasOwnFormat(cell.style) && BRACKETED.test(cell.value)) return cell.value;
    const reread = parseInput(cell.value).value;
    return reread === cell.value && !signedFormula(cell.value) ? cell.value : `'${cell.value}`;
  }
  return editText(cell.value, cell.style?.format);
}

function isBlank(cell: Cell | undefined): boolean {
  return !cell || (cell.value === undefined && cell.formula === undefined);
}

function tidy(cell: Cell): Cell | undefined {
  const style = cell.style && Object.keys(cell.style).length > 0 ? cell.style : undefined;
  const out: Cell = {};
  if (cell.formula !== undefined) out.formula = cell.formula;
  else if (cell.value !== undefined) out.value = cell.value;
  if (style) out.style = style;
  if (cell.note) out.note = cell.note;
  // Dressed text is only as good as the text it dresses.
  if (cell.runs && typeof out.value === "string" && cell.runs.map((run) => run.text).join("") === out.value) {
    out.runs = cell.runs;
  }
  return Object.keys(out).length === 0 ? undefined : out;
}

/** What stays with a cell when something new is typed into it. */
function keepsakes(cell: Cell | undefined): Cell {
  return cell ? { note: cell.note } : {};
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
 * cannot be read. Parentheses left open at the end are closed, and so is an
 * array constant, as the sample test's spreadsheet does: =SUM({1,2 reads as
 * =SUM({1,2}).
 */
export function normalizeFormula(text: string): string | null {
  for (let closing = 0; closing <= 8; closing += 1) {
    for (const brace of ["", "}"]) {
      try {
        return formulaText(parseFormula(text + brace + ")".repeat(closing)));
      } catch {
        // Try again with one more bracket.
      }
    }
  }
  return null;
}

/** Whether a cell has a number format that was given to it, rather than one that came from typing. */
const hasOwnFormat = (style: CellStyle | undefined) => !isGeneral(style?.format) && !style?.typedFormat;

const BRACKETED = /^\s*\(.*\)\s*$/;

/**
 * Puts an entry into a cell, working out what kind of entry it is. As in the
 * exam, an amount `typed` in brackets, such as (500), stays text in a cell with
 * a number format of its own; pasted there, or typed anywhere else, it is -500.
 */
export function setCellInput(sheet: Sheet, row: number, col: number, text: string, typed = false): Sheet {
  if (!inSheet(sheet, row, col)) return sheet;
  const old = getCell(sheet, row, col);
  let style = old?.style;
  const adopt = (format: string | undefined) => {
    if (format) style = { ...style, format, typedFormat: true };
  };
  let next: Cell;
  if (isTextFormat(style?.format)) {
    next = { value: text === "" ? undefined : text };
  } else if (typed && hasOwnFormat(style) && BRACKETED.test(text)) {
    next = { value: text };
  } else if (text.startsWith("=") && text.length > 1) {
    const formula = normalizeFormula(text.slice(1));
    if (formula === null) next = { value: text };
    else next = { formula };
  } else if (signedFormula(text) && normalizeFormula(text) !== null) {
    // A leading sign makes a formula of what follows: "-A1", "+B2*2".
    next = { formula: normalizeFormula(text) as string };
  } else if (signedFormula(text) && (text.startsWith("-") || (typed && slipError(text) !== null))) {
    // It does so with a slip in it too, as in the exam: "+1,234" comes to
    // #VALUE! and "-$1,234" to #NAME?. A pasted "+ Depreciation expense" stays
    // a label.
    next = { formula: text };
  } else {
    // An entry counts as written: only its own % makes it a percentage, even in
    // a percent cell, where typing over the cell adds one (see typePercent).
    const own = hasOwnFormat(style) && isPercentFormat(style?.format) ? parseInPercentCell(text) : null;
    if (own !== null) next = { value: own };
    else {
      const parsed = parseInput(text);
      // A format that came from typing gives way to that of the next entry.
      if (isGeneral(style?.format) || style?.typedFormat) adopt(parsed.format);
      next = { value: parsed.value ?? undefined };
    }
  }
  const cells = { ...sheet.cells };
  put(cells, row, col, { ...keepsakes(old), ...next, style });
  return { ...sheet, cells };
}

/** Sets a value directly, with no reading of what it might mean. */
export function setCellValue(sheet: Sheet, row: number, col: number, value: Cell["value"]): Sheet {
  const cells = { ...sheet.cells };
  const old = getCell(sheet, row, col);
  put(cells, row, col, { ...keepsakes(old), value, style: old?.style });
  return { ...sheet, cells };
}

/** Changes what a cell carries besides its value, such as its note. */
export function patchCell(sheet: Sheet, row: number, col: number, patch: Partial<Cell>): Sheet {
  if (!inSheet(sheet, row, col)) return sheet;
  const cells = { ...sheet.cells };
  put(cells, row, col, { ...cells[cellKey(row, col)], ...patch });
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
    const before = cell?.style ?? NO_STYLE;
    let style = change(before, row, col);
    // A format set on purpose is no longer the one typing gave the cell.
    if (style.typedFormat && style.format !== before.format) style = { ...style, typedFormat: undefined };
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

/** Sets one side of one cell in a map of cells that is being changed. */
function sideSetter(cells: Record<string, Cell>) {
  return (row: number, col: number, side: Side, border: Border | undefined) => {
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
}

export type EdgeName = "top" | "bottom" | "left" | "right" | "across" | "upright" | "diagonalUp" | "diagonalDown";

/**
 * Sets, or with null removes, chosen lines of a range: its four outer edges,
 * the lines across and upright between its cells, and its cells' diagonals.
 */
export function setEdges(sheet: Sheet, target: Range, edges: Partial<Record<EdgeName, Border | null>>): Sheet {
  const range = clampRange(sheet, target);
  const cells = { ...sheet.cells };
  const setSide = sideSetter(cells);
  eachInRange(range, (row, col) => {
    const put1 = (side: Side, border: Border | null | undefined) => {
      if (border !== undefined) setSide(row, col, side, border ?? undefined);
    };
    put1("top", row === range.top ? edges.top : edges.across);
    put1("left", col === range.left ? edges.left : edges.upright);
    if (row === range.bottom) put1("bottom", edges.bottom);
    if (col === range.right) put1("right", edges.right);
    for (const side of ["diagonalUp", "diagonalDown"] as const) {
      const border = edges[side];
      if (border === undefined) continue;
      const cell = cells[cellKey(row, col)];
      const style = { ...cell?.style };
      if (border) style[side] = border;
      else delete style[side];
      put(cells, row, col, { ...cell, style });
    }
  });
  return { ...sheet, cells };
}

export function applyBorders(sheet: Sheet, target: Range, kind: BorderKind, color = "#000000"): Sheet {
  const range = clampRange(sheet, target);
  const cells = { ...sheet.cells };
  const line = (style: BorderStyle): Border => ({ style, color });
  const setSide = sideSetter(cells);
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

export function clearRange(sheet: Sheet, target: Range, what: "all" | "format" | "content" | "comments"): Sheet {
  const range = clampRange(sheet, target);
  const cells = { ...sheet.cells };
  eachInRange(range, (row, col) => {
    const cell = cells[cellKey(row, col)];
    if (!cell) return;
    if (what === "all") delete cells[cellKey(row, col)];
    else if (what === "content") put(cells, row, col, { ...cell, value: undefined, formula: undefined, runs: undefined });
    else if (what === "comments") put(cells, row, col, { ...cell, note: undefined });
    else put(cells, row, col, { ...cell, style: undefined, runs: undefined });
  });
  const merges =
    what === "content" || what === "comments"
      ? sheet.merges
      : sheet.merges.filter((merge) => !rangesIntersect(merge, range));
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

/** Whether a cell lies under a merged cell, which shows only what its top-left cell holds. */
export function isCovered(sheet: Sheet, row: number, col: number): boolean {
  const merge = mergeAt(sheet, row, col);
  return !!merge && (merge.top !== row || merge.left !== col);
}

/**
 * Merges a range into one cell ("cells"), does that and centers it ("center"),
 * or merges each of its rows separately ("across"). The merged cell shows what
 * its top-left cell holds. As in the exam, the cells it covers keep their
 * values: formulas still count them, and they show again when it is unmerged.
 */
export function mergeRange(sheet: Sheet, target: Range, mode: "center" | "across" | "cells"): Sheet {
  const range = clampRange(sheet, target);
  const blocks: Range[] = [];
  if (mode === "across") {
    for (let row = range.top; row <= range.bottom; row += 1) blocks.push({ ...range, top: row, bottom: row });
  } else blocks.push(range);
  const apart = unmergeRange(sheet, range);
  const cells = { ...apart.cells };
  const merges = [...apart.merges];
  for (const block of blocks) {
    if (rangeRows(block) === 1 && rangeCols(block) === 1) continue;
    if (mode === "center") {
      const corner = cells[cellKey(block.top, block.left)];
      put(cells, block.top, block.left, { ...corner, style: { ...corner?.style, align: "center" } });
    }
    merges.push(block);
  }
  return { ...apart, cells, merges };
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
  // A name is read from the sheet it is kept to; one for the whole workbook from no sheet at all.
  const nowhere = { id: -1, name: "" } as Sheet;
  const names = workbook.names.map((entry) => {
    const formula = change(entry.formula, workbook.sheets.find((sheet) => sheet.id === entry.scope) ?? nowhere);
    if (formula === entry.formula) return entry;
    touched = true;
    return { ...entry, formula };
  });
  return touched ? { ...workbook, sheets, names } : workbook;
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
  const carried = (range: Range) => moveRange(range, axis, index, count);
  const movedAll = (ranges: Range[]) => ranges.map(carried).filter((range): range is Range => range !== null);
  const groups = (list: Group[]): Group[] =>
    list.flatMap((group) => {
      const span = moveRange({ top: group.from, bottom: group.to, left: group.from, right: group.to }, "row", index, count);
      return span ? [{ ...group, from: span.top, to: span.bottom }] : [];
    });
  const filterRange = sheet.filter && carried(sheet.filter.range);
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
    filteredRows: axis === "row" ? moveKeys(sheet.filteredRows, index, count) : sheet.filteredRows,
    filter: sheet.filter && filterRange ? { ...sheet.filter, range: filterRange, criteria: axis === "col" ? moveKeys(sheet.filter.criteria, index, count) : sheet.filter.criteria } : null,
    tables: sheet.tables.flatMap((table) => {
      const range = carried(table.range);
      if (!range) return [];
      // A table that loses its heading row loses the headings with it.
      const header = table.header && !(axis === "row" && count < 0 && table.range.top >= index && table.range.top < index - count);
      const criteria = axis === "col" ? moveKeys(table.criteria, index, count) : table.criteria;
      return [{ ...table, range, header, criteria }];
    }),
    rules: sheet.rules.flatMap((rule) => {
      const ranges = movedAll(rule.ranges);
      return ranges.length > 0 ? [{ ...rule, ranges }] : [];
    }),
    validations: sheet.validations.flatMap((rule) => {
      const ranges = movedAll(rule.ranges);
      return ranges.length > 0 ? [{ ...rule, ranges }] : [];
    }),
    outline: {
      ...sheet.outline,
      rows: axis === "row" ? groups(sheet.outline.rows) : sheet.outline.rows,
      cols: axis === "col" ? groups(sheet.outline.cols) : sheet.outline.cols,
    },
  };
  const edit: StructureEdit = { axis, index, count };
  const size = { rows: changed.rows, cols: changed.cols };
  const moved = mapSheet(workbook, sheetIndex, () => changed);
  return rewriteFormulas(moved, (formula, home) =>
    restructureFormula(formula, edit, pointsAt(changed, home), size),
  );
}

/**
 * Makes room for new cells by pushing a range's cells right or down, or closes
 * a range up by pulling the cells beyond it left or up. References that lie
 * within the rows or columns that move are rewritten as they are for a whole
 * row or column: ranges stretch and shrink, and a deleted cell's becomes #REF!.
 */
export function shiftCells(
  workbook: Workbook,
  sheetIndex: number,
  target: Range,
  direction: "right" | "down" | "left" | "up",
): Workbook {
  const sheet = workbook.sheets[sheetIndex];
  const range = clampRange(sheet, target);
  const down = direction === "down" || direction === "up";
  const removing = direction === "left" || direction === "up";
  const length = down ? rangeRows(range) : rangeCols(range);
  const edit: StructureEdit = {
    axis: down ? "row" : "col",
    index: down ? range.top : range.left,
    count: removing ? -length : length,
  };
  const strip: Range = down ? { ...range, top: 0, bottom: sheet.rows - 1 } : { ...range, left: 0, right: sheet.cols - 1 };

  /** The cells that move, or go. */
  const moving: Range = { ...strip, top: range.top, left: range.left };

  const cells = { ...sheet.cells };
  const moved: [number, number, Cell][] = [];
  eachInRange(moving, (row, col) => {
    const cell = cells[cellKey(row, col)];
    if (!cell) return;
    delete cells[cellKey(row, col)];
    if (removing && rangeContains(range, row, col)) return;
    moved.push(down ? [row + edit.count, col, cell] : [row, col + edit.count, cell]);
  });
  for (const [row, col, cell] of moved) {
    if (inSheet(sheet, row, col)) cells[cellKey(row, col)] = cell;
  }
  // A merged cell goes along with its first cell, the one that shows. Any that
  // would land on one that stays comes apart.
  const left = removing ? sheet.merges.filter((merge) => !rangesIntersect(merge, range)) : sheet.merges;
  const goes = (merge: Range) => rangeContains(moving, merge.top, merge.left);
  const stay = left.filter((merge) => !goes(merge));
  const landed = left
    .filter(goes)
    .map((merge) => shiftRange(merge, down ? edit.count : 0, down ? 0 : edit.count))
    .filter((merge) => inSheet(sheet, merge.bottom, merge.right) && !stay.some((each) => rangesIntersect(each, merge)));
  const merges = [...stay, ...landed];
  const changed = { ...sheet, cells, merges };
  const size = { rows: sheet.rows, cols: sheet.cols };
  return rewriteFormulas(
    mapSheet(workbook, sheetIndex, () => changed),
    (formula, home) => restructureFormula(formula, edit, pointsAt(changed, home), size, strip),
  );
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
  return { ...workbook, sheets, nextId: workbook.nextId + 1 };
}

export function removeSheet(workbook: Workbook, index: number): Workbook {
  const gone = workbook.sheets[index];
  // The last sheet in view stays.
  if (!gone || workbook.sheets.filter((sheet, at) => at !== index && !sheet.hidden).length === 0) return workbook;
  return { ...workbook, sheets: workbook.sheets.filter((_, at) => at !== index), names: workbook.names.filter((entry) => entry.scope !== gone.id) };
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
  if (value === null || value === "") return 3;
  if (typeof value === "number") return 0;
  return typeof value === "boolean" ? 2 : 1;
}

const sortText = (value: Scalar) => (value instanceof CellError ? value.code : String(value).toLowerCase());

/**
 * Orders two values for sorting as the exam does: numbers, then text, then
 * FALSE and TRUE. Text goes character by character, capitals or not, and an
 * error counts as the text it shows. Empty cells go last whichever way it runs.
 */
export function sortOrder(a: Scalar, b: Scalar, descending: boolean): number {
  const rankA = sortRank(a);
  const rankB = sortRank(b);
  if (rankA === 3 || rankB === 3) return rankA - rankB;
  let order = rankA - rankB;
  if (order === 0) {
    if (rankA === 1) {
      const textA = sortText(a);
      const textB = sortText(b);
      order = textA < textB ? -1 : textA > textB ? 1 : 0;
    } else order = Number(a) - Number(b);
  }
  return descending ? -order : order;
}

/**
 * Sorts the rows of a range by one or more of its columns. Formulas move with
 * their rows and are adjusted as if copied. `valueAt` gives a cell's calculated
 * value. Hidden rows stay where they are, and a range that touches merged cells
 * is left alone.
 */
export function sortRange(
  sheet: Sheet,
  target: Range,
  keys: SortKey[],
  valueAt: (row: number, col: number) => Scalar,
): Sheet {
  const range = clampRange(sheet, target);
  if (sheet.merges.some((merge) => rangesIntersect(merge, range))) return sheet;
  const rows: number[] = [];
  for (let row = range.top; row <= range.bottom; row += 1) if (!rowHidden(sheet, row)) rows.push(row);
  const read = new Map<string, Scalar>();
  const value = (row: number, col: number) => {
    const key = cellKey(row, col);
    if (!read.has(key)) read.set(key, valueAt(row, col));
    return read.get(key)!;
  };
  const order = [...rows].sort((a, b) => {
    for (const key of keys) {
      const by = sortOrder(value(a, key.col), value(b, key.col), key.descending);
      if (by !== 0) return by;
    }
    return a - b;
  });
  if (order.every((row, index) => row === rows[index])) return sheet;
  const cells = { ...sheet.cells };
  const size = { rows: sheet.rows, cols: sheet.cols };
  order.forEach((from, index) => {
    const to = rows[index];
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

const LISTS = [MONTH_NAMES.map((name) => name.slice(0, 3)), MONTH_NAMES, DAY_NAMES.map((name) => name.slice(0, 3)), DAY_NAMES];

/** What a series holds `step` places after the last of the cells it counts on from. */
type Series = (step: number) => Cell["value"];

/** The step between neighbors, when it is the same all the way along. */
function evenStep(numbers: number[]): number | null {
  const step = numbers[1] - numbers[0];
  return numbers.every((value, index) => index === 0 || value - numbers[index - 1] === step) ? step : null;
}

/**
 * Dates that are the same day of each month, or the last day of each, count on
 * by months. A day past the end of a month runs into the next, as in the exam.
 */
function monthSeries(dates: number[]): Series | null {
  if (!dates.every(Number.isInteger)) return null;
  const parts = dates.map(partsOf);
  const step = evenStep(parts.map(({ year, month }) => year * 12 + month));
  if (!step) return null;
  const { year, month, day } = parts[parts.length - 1];
  if (dates.every((date) => partsOf(date + 1).day === 1)) return (count) => serialOf(year, month + step * count + 1, 0);
  if (parts.every((each) => each.day === day)) return (count) => serialOf(year, month + step * count, day);
  return null;
}

function numberSeries(numbers: number[], dates: boolean, way: number): Series {
  const count = numbers.length;
  if (count === 1) return (step) => Number((numbers[0] + way * step).toPrecision(15));
  const months = dates ? monthSeries(numbers) : null;
  if (months) return months;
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

/** Months, weekdays, and text with a number at one end; null for any other text, which repeats. */
function textSeries(texts: string[], way: number): Series | null {
  const count = texts.length;
  for (const list of LISTS) {
    const places = texts.map((text) => list.findIndex((name) => name.toLowerCase() === text.toLowerCase()));
    if (places.some((place) => place < 0)) continue;
    const turn = (place: number) => ((place % list.length) + list.length) % list.length;
    const stride = count > 1 ? places[1] - places[0] : way;
    if (places.some((place, index) => index > 0 && turn(place - places[index - 1] - stride) !== 0)) return null;
    return (step) => list[turn(places[count - 1] + stride * step)];
  }

  // "Item 1", "Item 2", or "1 unit", "2 units": the number at the end counts, or failing that the one at the start.
  const parts = texts.map((text) => {
    const last = /^(.*?)(\d+)$/.exec(text);
    if (last) return { before: last[1], digits: last[2], after: "" };
    const first = /^(\d+)(.*)$/.exec(text);
    return first && { before: "", digits: first[1], after: first[2] };
  });
  const model = parts[count - 1];
  if (!model || parts.some((part) => part?.before !== model.before || part.after !== model.after)) return null;
  const numbers = parts.map((part) => Number(part!.digits));
  const stride = count > 1 ? evenStep(numbers) : way;
  if (stride === null) return null;
  const width = model.digits.startsWith("0") ? model.digits.length : 0;
  // Counting down past zero, the exam drops the sign.
  return (step) => model.before + String(Math.abs(numbers[count - 1] + stride * step)).padStart(width, "0") + model.after;
}

/**
 * What each cell of a line counts on to when the line is filled as a series.
 * As in the exam, every run of like cells is a series of its own, blanks
 * within it passed over, so 5, x goes on 6, x, 7, x. A run of one counts by
 * ones. Null for a cell that only repeats: a formula, TRUE, other text.
 * `way` is -1 when filling up or to the left.
 */
function lineSeries(line: (Cell | undefined)[], way: number): (Series | null)[] {
  const kindOf = (cell: Cell) => {
    if (cell.formula !== undefined || typeof cell.value === "boolean") return "fixed";
    if (typeof cell.value === "string") return "text";
    return isDateFormat(cell.style?.format) ? "date" : "number";
  };
  const runs: { kind: string; at: number[] }[] = [];
  line.forEach((cell, index) => {
    if (!cell || (cell.formula === undefined && cell.value === undefined)) return;
    const kind = kindOf(cell);
    const last = runs[runs.length - 1];
    if (last?.kind === kind) last.at.push(index);
    else runs.push({ kind, at: [index] });
  });
  const result: (Series | null)[] = line.map(() => null);
  for (const { kind, at } of runs) {
    if (kind === "fixed") continue;
    const values = at.map((index) => line[index]!.value);
    const next = kind === "text" ? textSeries(values as string[], way) : numberSeries(values as number[], kind === "date", way);
    if (!next) continue;
    at.forEach((index, place) => {
      // The whole line comes round again every `line.length` cells, and each time the run moves on by its own length.
      result[index] = (round) => next(round * at.length + place + 1);
    });
  }
  return result;
}

/** What the fill handle can do: the last two bring only the look of the cells, or only what is in them. */
export type FillChoice = "copy" | "series" | "format" | "content";

/**
 * Fills `target` from `source`, which it contains: the source cells repeat
 * outward, formulas adjusting as they go. With `series`, runs that look like a
 * series (1, 2, 3; Jan, Feb; Item 1) continue instead of repeating.
 */
export function fillRange(sheet: Sheet, source: Range, target: Range, series: boolean, part: "all" | "format" | "content" = "all"): Sheet {
  const into = clampRange(sheet, target);
  const cells = { ...sheet.cells };
  const size = { rows: sheet.rows, cols: sheet.cols };
  const vertical = into.top < source.top || into.bottom > source.bottom;
  const backward = vertical ? into.top < source.top : into.left < source.left;
  const way = backward ? -1 : 1;
  const length = vertical ? rangeRows(source) : rangeCols(source);
  const [lineFrom, lineTo] = vertical ? [source.left, source.right] : [source.top, source.bottom];
  const room = (vertical ? rangeRows(into) : rangeCols(into)) - length;

  for (let line = lineFrom; line <= lineTo; line += 1) {
    // The source cells of this row or column, nearest the new cells last.
    const at = (index: number): CellRef => {
      const along = backward ? length - 1 - index : index;
      return vertical ? { row: source.top + along, col: line } : { row: line, col: source.left + along };
    };
    const models: (Cell | undefined)[] = [];
    for (let index = 0; index < length; index += 1) models.push(sheet.cells[cellKey(at(index).row, at(index).col)]);
    const next = series ? lineSeries(models, way) : [];
    for (let step = 0; step < room; step += 1) {
      const index = step % length;
      const round = Math.floor(step / length);
      const from = at(index);
      const shift = way * length * (round + 1);
      const row = vertical ? from.row + shift : line;
      const col = vertical ? line : from.col + shift;
      const model = models[index];
      let cell = model;
      if (next[index]) cell = { value: next[index](round), style: model?.style };
      else if (model?.formula !== undefined) {
        cell = { ...model, formula: shiftFormula(model.formula, row - from.row, col - from.col, size) };
      }
      const old = sheet.cells[cellKey(row, col)];
      if (part === "format") cell = { ...old, style: model?.style };
      if (part === "content" && cell) cell = { ...cell, style: contentStyle(cell, old?.style) };
      put(cells, row, col, cell ?? (part === "content" ? { style: old?.style } : undefined));
    }
  }
  return { ...sheet, cells, merges: part === "content" ? sheet.merges : filledMerges(sheet, source, into, vertical, way * length) };
}

/** The look a filled cell keeps when only contents are filled: its own, and a date still reads as a date. */
function contentStyle(cell: Cell, own: CellStyle | undefined): CellStyle | undefined {
  const format = cell.style?.format;
  return isDateFormat(format) && isGeneral(own?.format) ? { ...own, format } : own;
}

/** Merged cells after a fill: those in the way go, and the source's repeat with its cells. */
function filledMerges(sheet: Sheet, source: Range, into: Range, vertical: boolean, shift: number): Range[] {
  const merges = sheet.merges.filter((merge) => !rangesIntersect(merge, into) || rangesIntersect(merge, source));
  for (const merge of merges.slice()) {
    if (!rangeContains(source, merge.top, merge.left) || !rangeContains(source, merge.bottom, merge.right)) continue;
    for (let by = shift; ; by += shift) {
      const copy = vertical
        ? { ...merge, top: merge.top + by, bottom: merge.bottom + by }
        : { ...merge, left: merge.left + by, right: merge.right + by };
      if (!rangeContains(into, copy.top, copy.left) || !rangeContains(into, copy.bottom, copy.right)) break;
      merges.push(copy);
    }
  }
  return merges;
}

/**
 * How far down a double-click on the fill handle fills: as far as the data
 * beside the source runs, or the data under it if every column has some.
 * Null when there is nothing to go by.
 */
export function fillDownTarget(sheet: Sheet, source: Range): Range | null {
  const filled = (row: number, col: number) => {
    const cell = getCell(sheet, row, col);
    return cell !== undefined && (cell.formula !== undefined || cell.value !== undefined);
  };
  /** The last row of the unbroken data that starts just under the source. */
  const runEnd = (col: number) => {
    let row = source.bottom;
    while (col >= 0 && col < sheet.cols && row + 1 < sheet.rows && filled(row + 1, col)) row += 1;
    return row;
  };
  const own: number[] = [];
  for (let col = source.left; col <= source.right; col += 1) own.push(runEnd(col));
  let bottom = Math.min(...own);
  if (bottom === source.bottom && Math.max(...own) === source.bottom) {
    const beside = Math.max(runEnd(source.left - 1), runEnd(source.right + 1));
    const free = (row: number) => own.every((_, index) => !filled(row, source.left + index));
    while (bottom < beside && free(bottom + 1)) bottom += 1;
  }
  return bottom > source.bottom ? { ...source, bottom } : null;
}

/**
 * Dragging the fill handle back over the selection: the cells it clears and
 * those left selected. Null when the drag is as far one way as the other.
 */
export function fillBackTarget(source: Range, to: CellRef): { cleared: Range; left: Range } | null {
  const rows = source.bottom - to.row;
  const cols = source.right - to.col;
  if (!rangeContains(source, to.row, to.col) || rows === cols) return null;
  const cleared = rows > cols ? { ...source, top: to.row } : { ...source, left: to.col };
  if (cleared.top === source.top && cleared.left === source.left) return { cleared, left: source };
  return { cleared, left: rows > cols ? { ...source, bottom: to.row - 1 } : { ...source, right: to.col - 1 } };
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

export interface SeriesOptions {
  /** Each row of the range is a series, running right; otherwise each column, running down. */
  rows: boolean;
  type: "linear" | "growth" | "date" | "auto";
  unit: "day" | "weekday" | "month" | "year";
  step: number;
  stop?: number;
}

/** A date `count` weekdays after (or before) another, Saturdays and Sundays skipped. */
function addWeekdays(serial: number, count: number): number {
  let day = Math.floor(serial);
  const fraction = serial - day;
  const way = count < 0 ? -1 : 1;
  for (let left = Math.abs(Math.trunc(count)); left > 0; ) {
    day += way;
    const weekday = partsOf(day).weekday;
    if (weekday !== 0 && weekday !== 6) left -= 1;
  }
  return day + fraction;
}

/**
 * Fill > Series: each row or column of the range counts on from its first cell,
 * whose value `valueAt` gives, a formula's included. As in the sample test's
 * spreadsheet, the cells after it are replaced, a line that starts with text or
 * nothing is left alone, a single cell is left alone too, and a series stops
 * before the first value past the stop value. Months and years count on from
 * the first date, a day past the end of a month running into the next.
 */
export function fillSeries(sheet: Sheet, target: Range, options: SeriesOptions, valueAt: (row: number, col: number) => Scalar): Sheet {
  const range = clampRange(sheet, target);
  if (range.top === range.bottom && range.left === range.right) return sheet;
  const length = options.rows ? rangeCols(range) : rangeRows(range);
  const [lineFrom, lineTo] = options.rows ? [range.top, range.bottom] : [range.left, range.right];
  if (options.type === "auto") {
    // Like dragging the fill handle from the cells the first line starts with.
    let filled = 1;
    while (filled < length) {
      const row = options.rows ? range.top : range.top + filled;
      const col = options.rows ? range.left + filled : range.left;
      if (!sheet.cells[cellKey(row, col)]) break;
      filled += 1;
    }
    if (filled >= length) return sheet;
    const source = options.rows
      ? { ...range, right: range.left + filled - 1 }
      : { ...range, bottom: range.top + filled - 1 };
    return fillRange(sheet, source, range, true);
  }
  const cells = { ...sheet.cells };
  for (let line = lineFrom; line <= lineTo; line += 1) {
    const first: CellRef = options.rows ? { row: line, col: range.left } : { row: range.top, col: line };
    const start = valueAt(first.row, first.col);
    if (typeof start !== "number") continue;
    const style = sheet.cells[cellKey(first.row, first.col)]?.style;
    const { year, month, day } = partsOf(start);
    const time = start - Math.floor(start);
    let value = start;
    for (let step = 1; step < length; step += 1) {
      if (options.type === "linear") value = start + options.step * step;
      else if (options.type === "growth") value = start * options.step ** step;
      else if (options.unit === "day") value = start + options.step * step;
      else if (options.unit === "weekday") value = addWeekdays(value, options.step);
      else {
        const months = options.step * step * (options.unit === "year" ? 12 : 1);
        value = serialOf(year, month + months, day) + time;
      }
      value = Number(value.toPrecision(15));
      if (options.stop !== undefined && (options.stop >= start ? value > options.stop : value < options.stop)) break;
      const row = options.rows ? line : range.top + step;
      const col = options.rows ? range.left + step : line;
      put(cells, row, col, { value, style });
    }
  }
  return { ...sheet, cells };
}

// ---- Copy and paste -----------------------------------------------------

export interface Clip {
  /** The id of the sheet the cells came from. */
  sheetId: number;
  range: Range;
  cells: (Cell | undefined)[][];
  /** The merged cells among them. */
  merges: Range[];
  /** Whether a merged cell sticks out of the range, which can then not be pasted. */
  partial?: boolean;
  cut: boolean;
}

/** A range as it lies `rows` further down and `cols` further right. */
const shiftRange = (range: Range, rows: number, cols: number): Range => ({
  top: range.top + rows,
  bottom: range.bottom + rows,
  left: range.left + cols,
  right: range.right + cols,
});

export const holdsRange = (outer: Range, inner: Range) =>
  rangeContains(outer, inner.top, inner.left) && rangeContains(outer, inner.bottom, inner.right);

const sameRange = (a: Range, b: Range) => holdsRange(a, b) && holdsRange(b, a);

/** Whether a range takes in some of a merged cell but not all of it. */
export function splitsMerge(sheet: Sheet, range: Range): boolean {
  return sheet.merges.some((merge) => rangesIntersect(merge, range) && !holdsRange(range, merge));
}

export function copyRange(sheet: Sheet, target: Range, cut = false): Clip {
  const range = clampRange(sheet, target);
  const cells: (Cell | undefined)[][] = [];
  for (let row = range.top; row <= range.bottom; row += 1) {
    const line: (Cell | undefined)[] = [];
    for (let col = range.left; col <= range.right; col += 1) line.push(sheet.cells[cellKey(row, col)]);
    cells.push(line);
  }
  const merges = sheet.merges.filter((merge) => holdsRange(range, merge));
  return { sheetId: sheet.id, range, cells, merges, partial: splitsMerge(sheet, range), cut };
}

/**
 * Pastes copied cells at a range. A target that is a whole multiple of the
 * copied block is filled with repeats of it. Copied formulas adjust to their
 * new place; cut ones keep pointing where they did, and references to the cells
 * that moved follow them, as does a table that was cut whole. Merged cells
 * stay merged. Returns the range that was filled.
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
  // A merged cell counts as one: a paste starts there and does not fill it, and
  // one cell pasted onto it changes what shows there, as typing does.
  const onto = sheet.merges.find((merge) => sameRange(merge, target));
  const tile = !clip.cut && !onto && rangeRows(target) % rows === 0 && rangeCols(target) % cols === 0;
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
  const merges = sheet.merges.filter((merge) => (merge === onto && rows * cols === 1) || !rangesIntersect(merge, range));
  for (let row = range.top; row <= range.bottom; row += rows) {
    for (let col = range.left; col <= range.right; col += cols) {
      merges.push(...clip.merges.map((merge) => shiftRange(merge, row - clip.range.top, col - clip.range.left)).filter((merge) => holdsRange(range, merge)));
    }
  }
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
    if (sourceIndex !== sheetIndex) return { ...source, cells: left, merges: source.merges.filter((merge) => !holdsRange(clip.range, merge)) };
    const tables = source.tables.map((table) =>
      holdsRange(clip.range, table.range)
        ? { ...table, range: shiftRange(table.range, range.top - clip.range.top, range.left - clip.range.left), criteria: moveKeys(table.criteria, 0, range.left - clip.range.left) }
        : table,
    );
    // The merged cells left behind come apart; those that landed are already in place.
    const landed = clip.merges.map((merge) => shiftRange(merge, range.top - clip.range.top, range.left - clip.range.left));
    const stays = (merge: Range) => !holdsRange(clip.range, merge) || landed.some((each) => sameRange(each, merge));
    return { ...source, cells: left, tables, merges: source.merges.filter(stays) };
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
    return relocateFormula(formula, move, pointsAt(source, home), size, named, sourceIndex === sheetIndex);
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

/**
 * The cells whose text contains the query, reading across then down. Those
 * under a merged cell are left out, as there is nothing to see or go to there.
 */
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
    .filter(({ row, col }) => !isBlank(getCell(sheet, row, col)) && !isCovered(sheet, row, col) && matches(textAt(row, col)))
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
