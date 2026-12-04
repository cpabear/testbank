/**
 * What the ribbon and the menus do with filters and tables.
 */
import { columnName, parseRangeName, rangeContains } from "../engine/address";
import type { Range } from "../engine/address";
import { Calc } from "../engine/evaluate";
import {
  addTable,
  clearCriteria,
  convertTable,
  filterBlock,
  filterFor,
  freeTableName,
  nextTableId,
  patchTable,
  refilter,
  resizeTable,
  setCriterion,
  setTableHeader,
  setTableTotal,
  sortFilter,
  tableAt,
  tableHeading,
  tableNameProblem,
  toggleFilter,
  totalFormula,
} from "../engine/filters";
import type { FilterOwner, Reader } from "../engine/filters";
import { activeCell, activeSheet, commit, selectedRange } from "../engine/session";
import type { Session } from "../engine/session";
import { currentRegion, mapSheet, setCellInput, setCellValue } from "../engine/workbook";
import type { Criterion, Sheet, Table, Workbook } from "../engine/workbook";
import type { SheetApi } from "./api";
import { dataRange } from "./commands";
import type { Command } from "./commands";
import { shownText } from "./display";

/** Reads a sheet the way a filter needs to: values, and the text on show. */
export function readerOf(workbook: Workbook, sheetIndex: number, calc: Calc = new Calc(workbook)): Reader {
  const sheet = workbook.sheets[sheetIndex];
  return {
    value: (row, col) => calc.value(sheetIndex, row, col),
    text: (row, col) => shownText(sheet, sheetIndex, calc, row, col),
  };
}

const reader = (session: Session) => readerOf(session.workbook, session.active);

/** Changes the sheet in view with a reader of the workbook as it stands. */
function edit(session: Session, work: (sheet: Sheet, read: Reader) => Sheet): Session {
  const read = reader(session);
  return commit(session, mapSheet(session.workbook, session.active, (sheet) => work(sheet, read)));
}

/** Filters again once cells have moved, since which rows pass may have changed. */
function settled(session: Session): Session {
  const read = reader(session);
  return { ...session, workbook: mapSheet(session.workbook, session.active, (sheet) => refilter(sheet, read)) };
}

/**
 * Does something that may be refused. A refusal comes back as the reason,
 * which is shown, and nothing changes.
 */
export function attempt(api: SheetApi, work: (session: Session) => Session | string): boolean {
  const result = work(api.session);
  if (typeof result === "string") {
    api.tell(result);
    return false;
  }
  api.run((session) => {
    const again = work(session);
    return typeof again === "string" ? session : again;
  });
  return true;
}

// ---- Filters ------------------------------------------------------------

export function activeTable(session: Session): Table | undefined {
  const at = activeCell(session);
  return tableAt(activeSheet(session), at.row, at.col);
}

/** Whether the Filter button shows as pressed. */
export function filterIsOn(session: Session): boolean {
  const table = activeTable(session);
  return table ? table.header && table.filterButton : activeSheet(session).filter !== null;
}

/** Whether there is anything for Clear Filter to clear. */
export function filterIsSet(session: Session): boolean {
  const at = activeCell(session);
  const block = filterFor(activeSheet(session), at.row, at.col);
  return block !== null && Object.keys(block.criteria).length > 0;
}

/** Filter: puts drop-down buttons over the data, or takes them away again. */
export const filterCommand: Command = (session) => {
  const table = activeTable(session);
  return edit(session, (sheet, read) => {
    if (table) {
      const off = table.filterButton;
      return refilter(patchTable(sheet, table.id, { filterButton: !off, criteria: off ? {} : table.criteria }), read);
    }
    return toggleFilter(sheet, sheet.filter ? sheet.filter.range : dataRange(session), read);
  });
};

export const clearFilterCommand: Command = (session) => {
  const at = activeCell(session);
  const block = filterFor(activeSheet(session), at.row, at.col);
  return block ? edit(session, (sheet, read) => clearCriteria(sheet, block.owner, read)) : session;
};

/** Reapply: asks every filter its questions again, now that cells have changed. */
export const reapplyCommand: Command = (session) => edit(session, refilter);

/** Filter from the right-click menu: keeps only rows that match the cell. */
export const filterByCell: Command = (session) => {
  const at = activeCell(session);
  return edit(session, (sheet, read) => {
    const table = tableAt(sheet, at.row, at.col);
    let next = sheet;
    if (!table && !next.filter) next = toggleFilter(next, currentRegion(next, at), read);
    const owner: FilterOwner = table ? table.id : "sheet";
    const block = filterBlock(next, owner);
    if (!block || !rangeContains(block.rows, at.row, at.col)) return next;
    return setCriterion(next, owner, at.col, { kind: "values", keep: [read.text(at.row, at.col)] }, read);
  });
};

export const criterionCommand =
  (owner: FilterOwner, col: number, criterion: Criterion | null): Command =>
  (session) =>
    edit(session, (sheet, read) => setCriterion(sheet, owner, col, criterion, read));

export const sortFilterCommand =
  (owner: FilterOwner, col: number, descending: boolean): Command =>
  (session) =>
    settled(edit(session, (sheet, read) => sortFilter(sheet, owner, col, descending, read)));

/** What a filtered column is called in menus and dialogs. */
export function filterColumnName(session: Session, owner: FilterOwner, col: number): string {
  const sheet = activeSheet(session);
  const table = owner === "sheet" ? undefined : sheet.tables.find((each) => each.id === owner);
  return table ? tableHeading(sheet, table, col, reader(session)) : columnName(col);
}

// ---- Tables -------------------------------------------------------------

/** A typed range such as $A$1:$C$5, with or without the signs. */
export function readRange(text: string): Range | null {
  const bare = text.trim().replace(/^=/, "").replace(/^[^!]*!/, "").replace(/\$/g, "");
  return parseRangeName(bare.toUpperCase());
}

/** A range the way dialogs write it: $A$1:$C$5. */
export function absoluteName(range: Range): string {
  const corner = (row: number, col: number) => `$${columnName(col)}$${row + 1}`;
  const first = corner(range.top, range.left);
  return range.top === range.bottom && range.left === range.right ? first : `${first}:${corner(range.bottom, range.right)}`;
}

/** The range a new table is offered: the selection, or the data around it. */
export function tableRangeFor(session: Session): Range {
  return dataRange(session);
}

/** Makes a table, or says why not. */
export const makeTable =
  (range: Range, style?: string) =>
  (session: Session): Session | string => {
    const { workbook } = session;
    const made = addTable(activeSheet(session), range, nextTableId(workbook), freeTableName(workbook), style);
    if (!made) return "A table cannot overlap another table or a merged cell.";
    return commit(session, mapSheet(workbook, session.active, () => made));
  };

/** Picking a look: restyles the table under the selection, or makes one. */
export const styleTable =
  (style: string) =>
  (session: Session): Session | string => {
    const table = activeTable(session);
    if (table) return edit(session, (sheet) => patchTable(sheet, table.id, { style }));
    return makeTable(tableRangeFor(session), style)(session);
  };

export const tableOption =
  (id: number, patch: Partial<Table>): Command =>
  (session) =>
    edit(session, (sheet, read) => refilter(patchTable(sheet, id, patch), read));

export const tableTotal =
  (id: number, on: boolean) =>
  (session: Session): Session | string => {
    const read = reader(session);
    const made = setTableTotal(activeSheet(session), id, on, read);
    if (!made) return "There is no room for a total row: the row under the table is in use.";
    return commit(session, mapSheet(session.workbook, session.active, () => made));
  };

export const tableHeader =
  (id: number, on: boolean) =>
  (session: Session): Session | string => {
    const made = setTableHeader(activeSheet(session), id, on);
    if (!made) return "There is no room for a header row: the row above the table is in use.";
    return settled(commit(session, mapSheet(session.workbook, session.active, () => made)));
  };

export const renameTable =
  (id: number, name: string) =>
  (session: Session): Session | string => {
    const problem = tableNameProblem(session.workbook, id, name);
    if (problem) return problem;
    return edit(session, (sheet) => patchTable(sheet, id, { name }));
  };

export const tableResize =
  (id: number, range: Range) =>
  (session: Session): Session | string => {
    const made = resizeTable(activeSheet(session), id, range);
    if (!made) {
      return "The table's headings have to stay in the row they are in, and the new range has to overlap the old one without running into another table.";
    }
    return settled(commit(session, mapSheet(session.workbook, session.active, () => made)));
  };

export const tableToRange =
  (id: number): Command =>
  (session) =>
    edit(session, (sheet, read) => convertTable(sheet, id, read));

/** Puts one of the total functions into a cell of a table's total row. */
export const tableTotalCell =
  (id: number, col: number, code: number | null): Command =>
  (session) =>
    edit(session, (sheet) => {
      const table = sheet.tables.find((each) => each.id === id);
      if (!table || !table.total) return sheet;
      const row = table.range.bottom;
      return code === null ? setCellValue(sheet, row, col, undefined) : setCellInput(sheet, row, col, totalFormula(table, col, code));
    });

/** The cells a command should treat as the selection's table, if it has one. */
export function selectionTable(session: Session): Table | undefined {
  const range = selectedRange(session);
  return tableAt(activeSheet(session), range.top, range.left);
}
