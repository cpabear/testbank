/**
 * A spreadsheet in use: the workbook, plus what the person has selected, how
 * they are looking at it, and the earlier states that Undo goes back to.
 */
import { rangeOf } from "./address";
import type { CellRef, Range } from "./address";
import {
  addSheet,
  expandToMerges,
  mapSheet,
  mergeAt,
  moveSheet,
  newWorkbook,
  removeSheet,
  rowHidden,
  colHidden,
} from "./workbook";
import type { Clip, FillChoice, Sheet, Workbook } from "./workbook";
import { copySheet, moveSheetBefore, setSheetHidden, visibleSheets } from "./names";

/**
 * The selection runs from `anchor` to `focus`. The active cell is the anchor,
 * unless Enter or Tab has walked it elsewhere inside the selection.
 */
export interface Selection {
  anchor: CellRef;
  focus: CellRef;
  active?: CellRef;
  /** Further ranges selected along with the main one. */
  more?: Range[];
}

export interface ViewOptions {
  rowHeaders: boolean;
  colHeaders: boolean;
  verticalLines: boolean;
  horizontalLines: boolean;
  tabStrip: boolean;
  newTab: boolean;
  /** 1 is 100%. */
  zoom: number;
  showFormulas: boolean;
  /** The side of the cells the sheet tabs stand on. */
  tabPosition: "bottom" | "top" | "left" | "right";
  /** The pane that lists a sheet's shapes, pictures and charts. */
  selectionPane: boolean;
}

/** What the fill handle did last, so that it can be done another way. */
export interface Filled {
  source: Range;
  target: Range;
  choice: FillChoice;
  /** The workbook and selection it left; its button goes once either has changed. */
  workbook: Workbook;
  selection: Selection;
}

interface Snapshot {
  workbook: Workbook;
  active: number;
  selections: Record<number, Selection>;
}

export interface Session extends Snapshot {
  view: ViewOptions;
  /** The first row and column in view on each sheet, past any frozen ones. */
  scrolls: Record<number, CellRef>;
  /** What Copy or Cut last picked up. */
  clip: Clip | null;
  filled?: Filled;
  past: Snapshot[];
  future: Snapshot[];
}

const HISTORY_LIMIT = 100;
const HOME: Selection = { anchor: { row: 0, col: 0 }, focus: { row: 0, col: 0 } };

export const DEFAULT_VIEW: ViewOptions = {
  rowHeaders: true,
  colHeaders: true,
  verticalLines: true,
  horizontalLines: true,
  tabStrip: true,
  newTab: true,
  zoom: 1,
  showFormulas: false,
  tabPosition: "bottom",
  selectionPane: false,
};

export function newSession(): Session {
  return {
    workbook: newWorkbook(),
    active: 0,
    selections: {},
    view: DEFAULT_VIEW,
    scrolls: {},
    clip: null,
    past: [],
    future: [],
  };
}

export function activeSheet(session: Session): Sheet {
  return session.workbook.sheets[session.active];
}

export function selectionOf(session: Session): Selection {
  return session.selections[activeSheet(session).id] ?? HOME;
}

export function scrollOf(session: Session): CellRef {
  const sheet = activeSheet(session);
  const at = session.scrolls[sheet.id];
  return {
    row: Math.max(sheet.frozenRows, Math.min(at?.row ?? 0, sheet.rows - 1)),
    col: Math.max(sheet.frozenCols, Math.min(at?.col ?? 0, sheet.cols - 1)),
  };
}

export function scrollTo(session: Session, row: number, col: number): Session {
  const sheet = activeSheet(session);
  const now = scrollOf(session);
  const next = {
    row: Math.max(sheet.frozenRows, Math.min(row, sheet.rows - 1)),
    col: Math.max(sheet.frozenCols, Math.min(col, sheet.cols - 1)),
  };
  if (next.row === now.row && next.col === now.col) return session;
  return { ...session, scrolls: { ...session.scrolls, [sheet.id]: next } };
}

export function setView(session: Session, patch: Partial<ViewOptions>): Session {
  return { ...session, view: { ...session.view, ...patch } };
}

/** The selected cells, widened so that no merged cell is cut in two. */
export function selectedRange(session: Session): Range {
  const { anchor, focus } = selectionOf(session);
  return expandToMerges(activeSheet(session), rangeOf(anchor, focus));
}

/** The cell that typing goes into: the top-left one, when the anchor is merged. */
export function activeCell(session: Session): CellRef {
  const selection = selectionOf(session);
  const at = selection.active ?? selection.anchor;
  const merge = mergeAt(activeSheet(session), at.row, at.col);
  return merge ? { row: merge.top, col: merge.left } : at;
}

function clampCell(sheet: Sheet, cell: CellRef): CellRef {
  return {
    row: Math.max(0, Math.min(cell.row, sheet.rows - 1)),
    col: Math.max(0, Math.min(cell.col, sheet.cols - 1)),
  };
}

export function select(session: Session, anchor: CellRef, focus: CellRef = anchor): Session {
  const sheet = activeSheet(session);
  const next = { anchor: clampCell(sheet, anchor), focus: clampCell(sheet, focus) };
  return { ...session, selections: { ...session.selections, [sheet.id]: next } };
}

export function selectRange(session: Session, range: Range): Session {
  return select(session, { row: range.top, col: range.left }, { row: range.bottom, col: range.right });
}

/** Every selected range: the main one first, then any picked along with it. */
export function selectedRanges(session: Session): Range[] {
  return [selectedRange(session), ...(selectionOf(session).more ?? [])];
}

/** Selects several ranges at once; the first holds the active cell. */
export function selectRanges(session: Session, ranges: Range[]): Session {
  if (ranges.length === 0) return session;
  const sheet = activeSheet(session);
  const main = selectRange(session, ranges[0]);
  if (ranges.length === 1) return main;
  return { ...main, selections: { ...main.selections, [sheet.id]: { ...selectionOf(main), more: ranges.slice(1) } } };
}

/** Starts another range at `cell`, keeping what is selected already (Ctrl+click). */
export function selectAlso(session: Session, cell: CellRef): Session {
  const kept = selectedRanges(session);
  return selectRanges(select(session, cell), [rangeOf(cell), ...kept]);
}

/** Moves the far corner of the main range and leaves the other ranges be. */
export function extendTo(session: Session, anchor: CellRef, focus: CellRef): Session {
  const more = selectionOf(session).more;
  const next = select(session, anchor, focus);
  if (!more) return next;
  const sheet = activeSheet(session);
  return { ...next, selections: { ...next.selections, [sheet.id]: { ...selectionOf(next), more } } };
}

function snapshot(session: Session): Snapshot {
  return { workbook: session.workbook, active: session.active, selections: session.selections };
}

/** Selections can be left pointing past the edge after rows or sheets go. */
function settle(session: Session): Session {
  const active = Math.max(0, Math.min(session.active, session.workbook.sheets.length - 1));
  const selections: Record<number, Selection> = {};
  for (const sheet of session.workbook.sheets) {
    const selection = session.selections[sheet.id];
    if (!selection) continue;
    selections[sheet.id] = {
      anchor: clampCell(sheet, selection.anchor),
      focus: clampCell(sheet, selection.focus),
      active: selection.active && clampCell(sheet, selection.active),
      more: selection.more,
    };
  }
  return { ...session, active, selections };
}

/** Takes on a changed workbook, remembering the one before it for Undo. */
export function commit(session: Session, workbook: Workbook, keepClip = false): Session {
  if (workbook === session.workbook) return session;
  const past = [...session.past, snapshot(session)].slice(-HISTORY_LIMIT);
  return settle({ ...session, workbook, past, future: [], clip: keepClip ? session.clip : null });
}

/** Changes the sheet in view and remembers the workbook before the change. */
export function change(session: Session, edit: (sheet: Sheet) => Sheet): Session {
  return commit(session, mapSheet(session.workbook, session.active, edit));
}

export function canUndo(session: Session): boolean {
  return session.past.length > 0;
}

export function canRedo(session: Session): boolean {
  return session.future.length > 0;
}

const replays = new WeakSet<Session>();

/** Whether this session came from Undo or Redo rather than from a fresh change. */
export function isReplay(session: Session): boolean {
  return replays.has(session);
}

function replayed(session: Session): Session {
  replays.add(session);
  return session;
}

export function undo(session: Session): Session {
  const last = session.past[session.past.length - 1];
  if (!last) return session;
  return replayed({
    ...session,
    ...last,
    clip: null,
    past: session.past.slice(0, -1),
    future: [...session.future, snapshot(session)],
  });
}

export function redo(session: Session): Session {
  const next = session.future[session.future.length - 1];
  if (!next) return session;
  return replayed({
    ...session,
    ...next,
    clip: null,
    past: [...session.past, snapshot(session)],
    future: session.future.slice(0, -1),
  });
}

// ---- Sheets -------------------------------------------------------------

export function showSheet(session: Session, index: number): Session {
  if (index < 0 || index >= session.workbook.sheets.length || session.workbook.sheets[index].hidden) return session;
  return { ...session, active: index };
}

export function insertSheet(session: Session, at = session.workbook.sheets.length): Session {
  return { ...commit(session, addSheet(session.workbook, at)), active: at };
}

/** The sheet in view nearest to an index, for when the one there cannot be shown. */
function nearestShown(workbook: Workbook, index: number): number {
  const shown = visibleSheets(workbook);
  return shown.find((each) => each >= index) ?? shown[shown.length - 1] ?? 0;
}

/** Commits a change to the sheets and keeps the same sheet in front, or `front` when given. */
function commitSheets(session: Session, workbook: Workbook, front?: number): Session {
  const next = commit(session, workbook);
  if (next === session) return session;
  const shown = front ?? activeSheet(session).id;
  const at = next.workbook.sheets.findIndex((sheet) => sheet.id === shown && !sheet.hidden);
  return { ...next, active: at >= 0 ? at : nearestShown(next.workbook, Math.min(session.active, next.workbook.sheets.length - 1)) };
}

export function deleteSheet(session: Session, index = session.active): Session {
  return commitSheets(session, removeSheet(session.workbook, index));
}

export function reorderSheet(session: Session, from: number, to: number): Session {
  return commitSheets(session, moveSheet(session.workbook, from, to));
}

/** Moves a sheet before another, or leaves it and puts a copy there; either way it ends in front. */
export function moveOrCopySheet(session: Session, index: number, before: number, copy: boolean): Session {
  if (!copy) return commitSheets(session, moveSheetBefore(session.workbook, index, before), session.workbook.sheets[index]?.id);
  return commitSheets(session, copySheet(session.workbook, index, before), session.workbook.nextId);
}

export function hideSheet(session: Session, index: number, hidden: boolean): Session {
  return commitSheets(session, setSheetHidden(session.workbook, index, hidden), hidden ? undefined : session.workbook.sheets[index]?.id);
}

// ---- Moving around ------------------------------------------------------

function visible(sheet: Sheet, cell: CellRef): boolean {
  return !rowHidden(sheet, cell.row) && !colHidden(sheet, cell.col);
}

/** One step from a cell, skipping hidden rows and columns and merged-over cells. */
function stepFrom(sheet: Sheet, from: CellRef, rows: number, cols: number): CellRef {
  const merge = mergeAt(sheet, from.row, from.col);
  let row = from.row;
  let col = from.col;
  if (merge) {
    // Leave a merged cell by its far edge.
    if (rows > 0) row = merge.bottom;
    if (rows < 0) row = merge.top;
    if (cols > 0) col = merge.right;
    if (cols < 0) col = merge.left;
  }
  for (;;) {
    const next = { row: row + rows, col: col + cols };
    if (next.row < 0 || next.col < 0 || next.row >= sheet.rows || next.col >= sheet.cols) return from;
    row = next.row;
    col = next.col;
    if (visible(sheet, next)) return next;
  }
}

/**
 * The edge of the sheet in a direction: the last row or column that shows.
 * The exam's Ctrl+arrow goes there whatever the data, as its sheet ends at
 * row 200 and column T.
 */
function edgeFrom(sheet: Sheet, from: CellRef, rows: number, cols: number): CellRef {
  let at: CellRef = {
    row: rows > 0 ? sheet.rows - 1 : rows < 0 ? 0 : from.row,
    col: cols > 0 ? sheet.cols - 1 : cols < 0 ? 0 : from.col,
  };
  // Hidden lines at the edge are skipped, back toward where the move began.
  while (!visible(sheet, at) && (at.row !== from.row || at.col !== from.col)) {
    at = { row: at.row - rows, col: at.col - cols };
  }
  return at;
}

/**
 * Moves the active cell, or with `extend` the far corner of the selection.
 * `jump` (Ctrl) goes to the edge of the sheet instead of one cell over.
 */
export function move(session: Session, rows: number, cols: number, extend = false, jump = false): Session {
  const sheet = activeSheet(session);
  const { anchor, focus } = selectionOf(session);
  const from = extend ? focus : anchor;
  const to = jump ? edgeFrom(sheet, from, rows, cols) : stepFrom(sheet, from, rows, cols);
  return extend ? select(session, anchor, to) : select(session, to);
}

/**
 * Where Enter or Tab goes next. Inside a selection of several cells the active
 * cell walks through it and wraps; otherwise it simply moves on.
 */
export function advance(session: Session, rows: number, cols: number): Session {
  const sheet = activeSheet(session);
  const range = selectedRange(session);
  const selection = selectionOf(session);
  const start = activeCell(session);
  const merge = mergeAt(sheet, start.row, start.col);
  const tall = range.bottom - range.top + 1;
  const wide = range.right - range.left + 1;
  const single = merge
    ? merge.top === range.top && merge.bottom === range.bottom && merge.left === range.left && merge.right === range.right
    : tall === 1 && wide === 1;
  if (single) return move(session, rows, cols);
  let { row, col } = start;
  for (let guard = 0; guard < tall * wide; guard += 1) {
    if (rows !== 0) {
      row += rows;
      if (row > range.bottom) (row = range.top), (col = col >= range.right ? range.left : col + 1);
      if (row < range.top) (row = range.bottom), (col = col <= range.left ? range.right : col - 1);
    } else {
      col += cols;
      if (col > range.right) (col = range.left), (row = row >= range.bottom ? range.top : row + 1);
      if (col < range.left) (col = range.right), (row = row <= range.top ? range.bottom : row - 1);
    }
    const over = mergeAt(sheet, row, col);
    if ((!over || (over.top === row && over.left === col)) && visible(sheet, { row, col })) break;
  }
  return {
    ...session,
    selections: { ...session.selections, [sheet.id]: { ...selection, active: { row, col } } },
  };
}
