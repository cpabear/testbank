/**
 * What the ribbon, the menus and the keyboard do to a spreadsheet: each takes
 * the session as it is and returns the session as it should be.
 */
import { cellName, isSingleCell, parseRangeName, rangeCols, rangeContains, rangeName, rangeRows, rangesIntersect } from "../engine/address";
import type { CellRef, Range } from "../engine/address";
import { Calc } from "../engine/evaluate";
import { refilter, tableBody } from "../engine/filters";
import { FORMATS, changeDecimals, isGeneral } from "../engine/format";
import { absoluteRef, cellsAt, findName, nameProblem, namedCells, saveName } from "../engine/names";
import {
  activeCell,
  activeSheet,
  change,
  commit,
  select,
  selectRange,
  selectedRange,
  selectedRanges,
  selectionOf,
  showSheet,
  undo,
} from "../engine/session";
import type { Session } from "../engine/session";
import {
  applyBorders,
  changeLines,
  clampRange,
  clearRange,
  colWidth,
  copyRange,
  currentRegion,
  fillRange,
  fillSeries,
  fillWithin,
  getCell,
  patchCell,
  hasHeaderRow,
  holdsRange,
  mapSheet,
  mergeAt,
  mergeRange,
  pasteClip,
  removeDuplicates,
  setCellInput,
  setHidden,
  setLineSizes,
  setStyle,
  shiftCells,
  sortRange,
  splitsMerge,
  styleAt,
  unmergeRange,
  updateStyles,
  usedRange,
} from "../engine/workbook";
import type { BorderKind, Cell, CellStyle, Clip, FillChoice, Note, Protection, SeriesOptions, Sheet, SortKey, Workbook } from "../engine/workbook";
import { needing } from "../engine/protection";
import { DEFAULT_FONT_SIZE, DEFAULT_ROW_HEIGHT } from "../engine/workbook";
import type { SheetApi } from "./api";
import { CELL_PADDING, shownText, shownWidth } from "./display";
import { FONT_SIZES, fontOf, fontPixels, wrappedLines } from "./measure";

export type Command = (session: Session) => Session;

/** The style the ribbon reports: that of the active cell. */
export function activeStyle(session: Session): CellStyle {
  const at = activeCell(session);
  return styleAt(activeSheet(session), at.row, at.col);
}

/** Changes the sheet once for every selected range. */
export function overSelection(session: Session, edit: (sheet: Sheet, range: Range) => Sheet): Session {
  return change(session, (sheet) => selectedRanges(session).reduce(edit, sheet));
}

/** Marks the sheet in view as the outcome of a command that one permission covers. */
function permitted(workbook: Workbook, index: number, permission: keyof Protection): Workbook {
  needing(workbook.sheets[index], permission);
  return workbook;
}

export const patchStyle =
  (patch: CellStyle): Command =>
  (session) =>
    overSelection(session, (sheet, range) => setStyle(sheet, range, patch));

export const toggleStyle =
  (key: "bold" | "italic" | "wrap"): Command =>
  (session) =>
    patchStyle({ [key]: !activeStyle(session)[key] })(session);

export const toggleUnderline =
  (kind: "single" | "double"): Command =>
  (session) =>
    patchStyle({ underline: activeStyle(session).underline === kind ? undefined : kind })(session);

/** Steps the font size up or down the list of sizes on offer. */
export const stepFontSize =
  (direction: 1 | -1): Command =>
  (session) => {
    const size = activeStyle(session).size ?? DEFAULT_FONT_SIZE;
    const next =
      direction > 0
        ? FONT_SIZES.find((each) => each > size) ?? size
        : [...FONT_SIZES].reverse().find((each) => each < size) ?? size;
    return next === size ? session : patchStyle({ size: next })(session);
  };

/** The Orientation menu's ways of turning text. */
export const orient =
  (how: "counter" | "clockwise" | "vertical" | "up" | "down"): Command =>
  (session) => {
    const now = activeStyle(session);
    const turns = { counter: 45, clockwise: -45, up: 90, down: -90, vertical: 0 };
    // Choosing the way the text is already turned puts it back straight.
    if (how === "vertical") return patchStyle({ stacked: !now.stacked, rotation: undefined })(session);
    return patchStyle({ rotation: now.rotation === turns[how] ? undefined : turns[how], stacked: undefined })(session);
  };

export const setAlign =
  (align: NonNullable<CellStyle["align"]>): Command =>
  (session) =>
    patchStyle({ align: activeStyle(session).align === align ? undefined : align })(session);

export const setValign =
  (valign: NonNullable<CellStyle["valign"]>): Command =>
  (session) =>
    patchStyle({ valign })(session);

export const stepIndent =
  (direction: 1 | -1): Command =>
  (session) =>
    overSelection(session, (sheet, range) =>
      updateStyles(sheet, range, (style) => {
        const indent = Math.max(0, Math.min(15, (style.indent ?? 0) + direction));
        // Indented text sits against the left edge unless told otherwise.
        const align = indent > 0 && style.align !== "right" ? "left" : style.align;
        return { ...style, indent, align };
      }),
    );

export const borders =
  (kind: BorderKind): Command =>
  (session) =>
    overSelection(session, (sheet, range) => applyBorders(sheet, range, kind));

export const setFormat =
  (format: string | undefined): Command =>
  (session) =>
    patchStyle({ format: isGeneral(format) ? undefined : format })(session);

export const stepDecimals =
  (direction: 1 | -1, calc: Calc): Command =>
  (session) => {
    const at = activeCell(session);
    const value = calc.value(session.active, at.row, at.col);
    const sample = typeof value === "number" ? value : 0;
    return overSelection(session, (sheet, range) =>
      updateStyles(sheet, range, (style) => ({
        ...style,
        format: changeDecimals(style.format, direction, sample),
      })),
    );
  };

export const clear =
  (what: "all" | "format" | "content" | "comments"): Command =>
  (session) =>
    overSelection(session, (sheet, range) => clearRange(sheet, range, what));

/** Changes the active cell alone, such as its comment. */
export const patchActive =
  (patch: Partial<Cell>): Command =>
  (session) => {
    const at = activeCell(session);
    return change(session, (sheet) => patchCell(sheet, at.row, at.col, patch));
  };

export const setNote = (note: Note | undefined): Command => patchActive({ note });

/** Locks or unlocks the selected cells; it matters once the sheet is protected. */
export const setLocked =
  (locked: boolean): Command =>
  (session) =>
    overSelection(session, (sheet, range) => updateStyles(sheet, range, (style) => ({ ...style, unlocked: locked ? undefined : true })));

/** Whether the selection is, or holds, a merged cell. */
export function isMerged(session: Session): boolean {
  const range = selectedRange(session);
  return activeSheet(session).merges.some(
    (merge) => merge.top >= range.top && merge.bottom <= range.bottom && merge.left >= range.left && merge.right <= range.right,
  );
}

export const merge =
  (mode: "center" | "across" | "cells" | "unmerge" | "toggle"): Command =>
  (session) => {
    const range = selectedRange(session);
    const undo = mode === "unmerge" || (mode === "toggle" && isMerged(session));
    // Whole rows and columns can take in part of a merged cell. Nothing is merged then, as in the exam.
    if (!undo && (isSingleCell(range) || splitsMerge(activeSheet(session), range))) return session;
    const next = change(session, (sheet) =>
      undo ? unmergeRange(sheet, range) : mergeRange(sheet, range, mode === "toggle" ? "center" : mode),
    );
    return select(next, { row: range.top, col: range.left }, { row: range.bottom, col: range.right });
  };

// ---- Rows, columns and cells --------------------------------------------

function wholeRows(session: Session): boolean {
  const range = selectedRange(session);
  return range.left === 0 && range.right === activeSheet(session).cols - 1;
}

function wholeCols(session: Session): boolean {
  const range = selectedRange(session);
  return range.top === 0 && range.bottom === activeSheet(session).rows - 1;
}

/** What the selection is made of, for menus that depend on it. */
export function selectionKind(session: Session): "rows" | "cols" | "cells" | "sheet" {
  const rows = wholeRows(session);
  const cols = wholeCols(session);
  return rows && cols ? "sheet" : rows ? "rows" : cols ? "cols" : "cells";
}

export const insertLines =
  (axis: "row" | "col"): Command =>
  (session) => {
    const range = selectedRange(session);
    const [index, count] = axis === "row" ? [range.top, rangeRows(range)] : [range.left, rangeCols(range)];
    return commit(session, permitted(changeLines(session.workbook, session.active, axis, index, count), session.active, axis === "row" ? "insertRows" : "insertCols"));
  };

export const deleteLines =
  (axis: "row" | "col"): Command =>
  (session) => {
    const range = selectedRange(session);
    const [index, count] = axis === "row" ? [range.top, rangeRows(range)] : [range.left, rangeCols(range)];
    const sheet = activeSheet(session);
    // A sheet keeps at least one row and one column.
    if (count >= (axis === "row" ? sheet.rows : sheet.cols)) return session;
    return commit(session, permitted(changeLines(session.workbook, session.active, axis, index, -count), session.active, axis === "row" ? "deleteRows" : "deleteCols"));
  };

export const shift =
  (direction: "right" | "down" | "left" | "up"): Command =>
  (session) =>
    commit(session, shiftCells(session.workbook, session.active, selectedRange(session), direction));

export const hide =
  (axis: "row" | "col", hidden: boolean): Command =>
  (session) => {
    const range = selectedRange(session);
    const [from, to] = axis === "row" ? [range.top, range.bottom] : [range.left, range.right];
    return change(session, (sheet) => setHidden(sheet, axis, from, to, hidden));
  };

export const sizeLines =
  (axis: "row" | "col", size: number): Command =>
  (session) => {
    const range = selectedRange(session);
    const [from, to] = axis === "row" ? [range.top, range.bottom] : [range.left, range.right];
    return change(session, (sheet) => setLineSizes(setHidden(sheet, axis, from, to, false), axis, from, to, size));
  };

export const defaultSize =
  (axis: "row" | "col", size: number): Command =>
  (session) =>
    change(session, (sheet) =>
      axis === "row" ? { ...sheet, defaultHeight: Math.round(size) } : { ...sheet, defaultWidth: Math.round(size) },
    );

/** The width a column needs to show everything in it, before zoom. */
function fittedWidth(sheet: Sheet, sheetIndex: number, calc: Calc, col: number): number | undefined {
  let widest = 0;
  for (let row = 0; row < sheet.rows; row += 1) {
    if (getCell(sheet, row, col)) widest = Math.max(widest, shownWidth(sheet, sheetIndex, calc, row, col, 1));
  }
  return widest === 0 ? undefined : Math.ceil(widest);
}

/** The height a row needs for its tallest text, before zoom. */
function fittedHeight(sheet: Sheet, row: number): number | undefined {
  let tallest = 0;
  for (let col = 0; col < sheet.cols; col += 1) {
    const cell = getCell(sheet, row, col);
    if (!cell || mergeAt(sheet, row, col)) continue;
    const style = cell.style ?? {};
    const line = Math.round(fontPixels(style, 1) * 1.2);
    let lines = 1;
    if (typeof cell.value === "string") {
      const room = colWidth(sheet, col) - 1 - 2 * CELL_PADDING;
      lines = style.wrap ? wrappedLines(cell.value, fontOf(style, 1), room) : cell.value.split("\n").length;
    }
    tallest = Math.max(tallest, lines * line + 2);
  }
  return tallest === 0 ? undefined : Math.max(tallest, DEFAULT_ROW_HEIGHT);
}

export const autofit =
  (axis: "row" | "col", calc: Calc, only?: number): Command =>
  (session) => {
    const range = selectedRange(session);
    let [from, to] = axis === "row" ? [range.top, range.bottom] : [range.left, range.right];
    // A double click on one header fits that line, or all the selected ones.
    if (only !== undefined) {
      const whole = axis === "row" ? wholeRows(session) : wholeCols(session);
      if (!whole || only < from || only > to) from = to = only;
    }
    return change(session, (sheet) => {
      let next = sheet;
      for (let at = from; at <= to; at += 1) {
        const size = axis === "col" ? fittedWidth(sheet, session.active, calc, at) : fittedHeight(sheet, at);
        next = setLineSizes(next, axis, at, at, size);
      }
      return next;
    });
  };

// ---- Data ---------------------------------------------------------------

/** Whether a range is a single cell, counting one merged cell as single. */
export function isOneCell(sheet: Sheet, range: Range): boolean {
  if (isSingleCell(range)) return true;
  const over = mergeAt(sheet, range.top, range.left);
  return !!over && over.bottom === range.bottom && over.right === range.right && over.top === range.top && over.left === range.left;
}

/** The cells a filter, a table or a tidy-up works on: the selection, or the data around it. */
export function dataRange(session: Session): Range {
  const range = selectedRange(session);
  const sheet = activeSheet(session);
  if (isOneCell(sheet, range)) return currentRegion(sheet, activeCell(session));
  const used = usedRange(sheet);
  if (!used) return range;
  // Whole rows or columns mean the filled part of them.
  return {
    top: Math.max(range.top, used.top),
    left: Math.max(range.left, used.left),
    bottom: Math.max(Math.min(range.bottom, used.bottom), Math.max(range.top, used.top)),
    right: Math.max(Math.min(range.right, used.right), Math.max(range.left, used.left)),
  };
}

/**
 * What a sort works on: the rows it moves and the column it goes by at first.
 * As in the exam it takes just the selection, a heading row included, but any
 * part of a table means all of the table's rows. Null when there is nothing to
 * sort: one cell outside a table, several ranges, or cells both in a table and
 * outside it. Custom Sort never takes one cell, and takes the first of several
 * ranges.
 */
export function sortArea(session: Session, custom = false): { rows: Range; col: number } | null {
  const sheet = activeSheet(session);
  const [main, ...more] = selectedRanges(session);
  if (more.length > 0 && !custom) return null;
  const range = more[0] ?? main;
  const table = sheet.tables.find((each) => rangesIntersect(each.range, range));
  if (isOneCell(sheet, range) && (custom || !table)) return null;
  if (table) {
    const inside = rangeContains(table.range, range.top, range.left) && rangeContains(table.range, range.bottom, range.right);
    return inside ? { rows: tableBody(table), col: range.left } : null;
  }
  const bottom = Math.min(range.bottom, usedRange(sheet)?.bottom ?? range.top);
  return { rows: { ...range, bottom: Math.max(range.top, bottom) }, col: range.left };
}

export const sort =
  (calc: Calc, by: SortKey[] | "ascending" | "descending"): Command =>
  (session) => {
    const custom = typeof by !== "string";
    const area = sortArea(session, custom);
    if (!area || area.rows.top > area.rows.bottom) return session;
    const keys = custom ? by : [{ col: area.col, descending: by === "descending" }];
    const valueAt = (row: number, col: number) => calc.value(session.active, row, col);
    return change(session, (sheet) => needing(sortRange(sheet, area.rows, keys, valueAt), "sort"));
  };

/** Opens Custom Sort, or says what it needs first. */
export function openSort(api: SheetApi): void {
  if (sortArea(api.session, true)) api.open("sort");
  else api.tell("Select the cells you want to sort, more than one, and then choose Custom Sort.");
}

/** Removes repeated rows, and reports how many went. */
export function dropDuplicates(session: Session, calc: Calc): { session: Session; removed: number; kept: number } {
  const range = dataRange(session);
  const valueAt = (row: number, col: number) => calc.value(session.active, row, col);
  const body = hasHeaderRow(range, valueAt) ? { ...range, top: range.top + 1 } : range;
  let removed = 0;
  const next = change(session, (sheet) => {
    const result = removeDuplicates(sheet, body, valueAt);
    removed = result.removed;
    return result.sheet;
  });
  return { session: next, removed, kept: rangeRows(body) - removed };
}

export const fill =
  (direction: "down" | "right" | "up" | "left"): Command =>
  (session) => {
    const range = selectedRange(session);
    const sheet = activeSheet(session);
    // One cell (or one line of them) takes from the cell before it.
    let from = range;
    if (direction === "down" && range.top === range.bottom && range.top > 0) from = { ...range, top: range.top - 1 };
    if (direction === "right" && range.left === range.right && range.left > 0) from = { ...range, left: range.left - 1 };
    if (direction === "up" && range.top === range.bottom && range.bottom < sheet.rows - 1) from = { ...range, bottom: range.bottom + 1 };
    if (direction === "left" && range.left === range.right && range.right < sheet.cols - 1) from = { ...range, right: range.right + 1 };
    return change(session, (current) => fillWithin(current, from, direction));
  };

/**
 * What the fill handle does unless told otherwise: as in the exam, one cell is
 * always copied, and several always go on as a series. Ctrl swaps the two.
 */
export function usualFill(source: Range, swap = false): FillChoice {
  return isSingleCell(source) === swap ? "series" : "copy";
}

/** Fills `target` from `source`, which it contains, and selects it. */
export const dragFill =
  (source: Range, target: Range, choice: FillChoice): Command =>
  (session) => {
    const series = (choice === "content" ? usualFill(source) : choice) === "series";
    const part = choice === "format" || choice === "content" ? choice : "all";
    const next = selectRange(change(session, (sheet) => fillRange(sheet, source, target, series, part)), target);
    return { ...next, filled: { source, target, choice, workbook: next.workbook, selection: selectionOf(next) } };
  };

/** Does the last drag of the fill handle over again in another way, as one step for Undo. */
export const refill =
  (choice: FillChoice): Command =>
  (session) =>
    session.filled ? dragFill(session.filled.source, session.filled.target, choice)(undo(session)) : session;

/** The last drag of the fill handle, while nothing has been done since. */
export function lastFill(session: Session) {
  const { filled } = session;
  return filled && filled.workbook === session.workbook && filled.selection === selectionOf(session) ? filled : null;
}

/** Fill > Series, over the selection. */
export const series =
  (calc: Calc, options: SeriesOptions): Command =>
  (session) => {
    const valueAt = (row: number, col: number) => calc.value(session.active, row, col);
    return change(session, (sheet) => fillSeries(sheet, selectedRange(session), options, valueAt));
  };

// ---- Dragging cells by the selection's border ----------------------------

/** Whether cells dropped at `to` would take or cover only part of a merged cell. */
export function cutsMerge(sheet: Sheet, source: Range, to: Range, copy: boolean): boolean {
  if (splitsMerge(sheet, source)) return true;
  return sheet.merges.some((merge) => rangesIntersect(merge, to) && !holdsRange(to, merge) && (copy || !holdsRange(source, merge)));
}

/** Whether a paste that lands on `to` would take or cover only part of a merged cell. */
export function pasteCutsMerge(session: Session, clip: Clip | null, to: Range): boolean {
  const sheet = activeSheet(session);
  if (clip?.partial) return true;
  // One cell can be copied onto a merged cell, but not moved there.
  if (isSingleCell(to) && !clip?.cut) return false;
  return clip?.cut && clip.sheetId === sheet.id ? cutsMerge(sheet, clip.range, to, false) : splitsMerge(sheet, to);
}

/** Moves cells, or a copy of them, to another place on the sheet, as a cut or a copy and a paste would. */
export function moveCells(source: Range, to: Range, copy: boolean): Command {
  return (session) => {
    const pasted = pasteClip(session.workbook, session.active, to, copyRange(activeSheet(session), source, !copy));
    let { workbook } = pasted;
    const sheet = workbook.sheets[session.active];
    if (sheet.tables.some((table, index) => table !== activeSheet(session).tables[index] && Object.keys(table.criteria).length > 0)) {
      // A filtered table hides rows where it is now, not where it was.
      const calc = new Calc(workbook);
      const read = {
        value: (row: number, col: number) => calc.value(session.active, row, col),
        text: (row: number, col: number) => shownText(sheet, session.active, calc, row, col),
      };
      workbook = mapSheet(workbook, session.active, (each) => refilter(each, read));
    }
    return selectRange(commit(session, workbook, session.clip?.cut === false), pasted.range);
  };
}

// ---- AutoSum ------------------------------------------------------------

function isNumberAt(sheet: Sheet, calc: Calc, sheetIndex: number, row: number, col: number): boolean {
  if (row < 0 || col < 0 || !getCell(sheet, row, col)) return false;
  return typeof calc.value(sheetIndex, row, col) === "number";
}

/**
 * The cells to add up for a total in one cell, as the exam's spreadsheet picks
 * them: from the nearest run of numbers above, or to the left, up to the cell
 * itself. Whatever lies between the two, such as an empty cell or a word, is
 * taken along, while the run stops at the first cell that is not a number. A
 * number right above comes first, then one right beside, then any above.
 */
function runBefore(session: Session, calc: Calc, at: CellRef): Range | null {
  const sheet = activeSheet(session);
  const above = (steps: number) => isNumberAt(sheet, calc, session.active, at.row - steps, at.col);
  const beside = (steps: number) => isNumberAt(sheet, calc, session.active, at.row, at.col - steps);
  /** How many cells back the run starts, out of so many, or 0 when there are no numbers. */
  const reach = (number: (steps: number) => boolean, cells: number) => {
    let steps = 1;
    while (steps <= cells && !number(steps)) steps += 1;
    if (steps > cells) return 0;
    while (number(steps + 1)) steps += 1;
    return steps;
  };
  const up = !above(1) && beside(1) ? 0 : reach(above, at.row);
  if (up > 0) return { top: at.row - up, bottom: at.row - 1, left: at.col, right: at.col };
  const back = reach(beside, at.col);
  return back > 0 ? { top: at.row, bottom: at.row, left: at.col - back, right: at.col - 1 } : null;
}

/**
 * Writes the totals of a range, as the exam's spreadsheet places them: in its
 * last row or its last column, or both, where those are empty; otherwise in the
 * row below, or beside a single row. A range that reaches the end of the sheet,
 * or takes in whole rows, gets none.
 */
function writeTotals(sheet: Sheet, range: Range, name: string, blank: (row: number, col: number) => boolean): Sheet {
  const { top, left } = range;
  let { bottom, right } = range;
  if (bottom === sheet.rows - 1 || (left === 0 && right === sheet.cols - 1)) return sheet;
  const lines = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index);
  let below = bottom > top && lines(left, right).every((col) => blank(bottom, col));
  let beside = right > left && lines(top, bottom).every((row) => blank(row, right));
  if (!below && !beside) {
    if (top === bottom) [beside, right] = [true, right + 1];
    else [below, bottom] = [true, bottom + 1];
  }
  if (right >= sheet.cols) return sheet;

  let out = sheet;
  const total = (row: number, col: number, of: Range) => (out = setCellInput(out, row, col, `=${name}(${rangeName(of)})`));
  if (below) for (const col of lines(left, beside ? right - 1 : right)) total(bottom, col, { top, bottom: bottom - 1, left: col, right: col });
  // The corner adds up the row of totals.
  if (beside) for (const row of lines(top, bottom)) total(row, right, { top: row, bottom: row, left, right: right - 1 });
  return out;
}

/**
 * What the Sum button does. Each selected range gets its totals written
 * straight in, with `totals`. Where the cursor is in a selection of one cell,
 * `entry` is a formula to start typing there, with the cells it guessed selected.
 */
export function autoSum(session: Session, calc: Calc, name: string): { totals?: Command; entry?: { text: string; select: [number, number] } } {
  const several = (within: Session) => selectedRanges(within).filter((range) => !isOneCell(activeSheet(within), range));
  const totals: Command = (current) => {
    const now = current.workbook === session.workbook ? calc : new Calc(current.workbook);
    const blank = (row: number, col: number) => [null, ""].includes(now.value(current.active, row, col) as null);
    return change(current, (sheet) => several(current).reduce((out, range) => writeTotals(out, range, name, blank), sheet));
  };
  const found = several(session).length > 0 ? { totals } : {};
  if (!isOneCell(activeSheet(session), selectedRange(session))) return found;
  const guess = runBefore(session, calc, activeCell(session));
  const inside = guess ? rangeName(guess) : "";
  const start = name.length + 2;
  return { ...found, entry: { text: `=${name}(${inside})`, select: [start, start + inside.length] } };
}

// ---- Getting about ------------------------------------------------------

/**
 * What typing in the name box does. Cells, whole rows and whole columns are
 * gone to, as near as the sheet reaches; so are the cells of a name already
 * defined. Any other name is given to the selected cells. "TAX2024" is none:
 * as in the exam it reads as a cell, and leads to the last one of the sheet.
 */
export function fromNameBox(session: Session, typed: string): { problem?: string; command?: Command } {
  const sheet = activeSheet(session);
  const place = cellsAt(session.workbook, session.active, typed);
  if (place) return { command: (s) => selectRange(showSheet(s, place.sheet), clampRange(s.workbook.sheets[place.sheet], place.range)) };
  const known = findName(session.workbook, session.active, typed);
  if (known) {
    const cells = namedCells(session.workbook, session.active, known);
    return cells ? { command: (s) => selectRange(showSheet(s, cells.sheet), cells.range) } : { problem: `${known.name} does not stand for cells on a sheet, so there is nowhere to go.` };
  }
  const selected = selectedRange(session);
  const draft = { name: typed, formula: absoluteRef(sheet, selected, isOneCell(sheet, selected)) };
  const problem = nameProblem(session.workbook, draft);
  return problem ? { problem } : { command: (s) => commit(s, saveName(s.workbook, draft)) };
}

/** What the name box shows for a selection while it is being dragged out. */
export function sizeLabel(range: Range): string {
  return `${rangeRows(range)}R x ${rangeCols(range)}C`;
}

export function activeName(session: Session): string {
  const at = activeCell(session);
  return cellName(at.row, at.col);
}

/** Named number formats, as the ribbon lists them. */
export const NUMBER_FORMATS: { label: string; code: string | undefined }[] = [
  { label: "General", code: undefined },
  { label: "Number", code: FORMATS.number },
  { label: "Currency", code: FORMATS.currency },
  { label: "Accounting", code: FORMATS.accounting },
  { label: "Short Date", code: FORMATS.shortDate },
  { label: "Long Date", code: FORMATS.longDate },
  { label: "Time", code: FORMATS.time },
  { label: "Percentage", code: FORMATS.percent },
  { label: "Fraction", code: FORMATS.fraction },
  { label: "Scientific", code: FORMATS.scientific },
  { label: "Text", code: FORMATS.text },
];

const NUMBER_LIKE = /^((?:#,##)?0(?:\.0+)?)(?:_\);(?:\[Red\])?\(\1\)|;\[Red\]\1)?$/;

/**
 * The name the ribbon shows for a format code, sorted the way the exam's
 * ribbon sorts them: any plain number format is "Number", and a format that
 * came from typing ("1,000") still reads "General".
 */
export function formatLabel(code: string | undefined, typed = false): string {
  if (typed || isGeneral(code)) return "General";
  const named = NUMBER_FORMATS.find((each) => each.code === code)?.label;
  if (named) return named;
  if (code === FORMATS.comma) return "Accounting";
  if (NUMBER_LIKE.test(code!)) return "Number";
  if (/^0(\.0+)?%$/.test(code!)) return "Percentage";
  if (/^# \?+\/\?+$/.test(code!)) return "Fraction";
  if (/^0(\.0+)?E\+00$/.test(code!)) return "Scientific";
  return "Custom";
}
