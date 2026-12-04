/**
 * Filters and tables. A filter hides the rows of a block that fail what has
 * been asked of their columns; a table is a block with a heading row, a look,
 * and a filter of its own.
 *
 * A filter is worked out when it is set and when Reapply asks, not every time
 * a cell changes: the rows it hid stay hidden until then.
 */
import { cellKey, rangeCols, rangeContains, rangeRows, rangesIntersect } from "./address";
import type { Range } from "./address";
import { parseInput } from "./input";
import { tableLook } from "./tablestyles";
import type { Scalar } from "./values";
import { clampRange, getCell, patchCell, setCellInput, setCellValue, sortOrder, sortRange, updateStyles } from "./workbook";
import type { Criterion, Sheet, Table, Test, Workbook } from "./workbook";

/** How the filter reads a cell: its calculated value, and the text it shows. */
export interface Reader {
  value: (row: number, col: number) => Scalar;
  text: (row: number, col: number) => string;
}

/** Whose filter it is: the sheet's own, or the table with this id. */
export type FilterOwner = "sheet" | number;

export interface FilterBlock {
  owner: FilterOwner;
  /** The rows the filter chooses among. */
  rows: Range;
  /** The row the drop-down buttons sit in; -1 puts them in the column headings. */
  buttons: number;
  criteria: Record<number, Criterion>;
}

// ---- Tables: where they are ---------------------------------------------

export function tableAt(sheet: Sheet, row: number, col: number): Table | undefined {
  return sheet.tables.find((table) => rangeContains(table.range, row, col));
}

/** A table's rows of data, between its heading and its total. May be empty. */
export function tableBody(table: Table): Range {
  return {
    ...table.range,
    top: table.range.top + (table.header ? 1 : 0),
    bottom: table.range.bottom - (table.total ? 1 : 0),
  };
}

// ---- Filtering ----------------------------------------------------------

export function filterBlock(sheet: Sheet, owner: FilterOwner): FilterBlock | null {
  if (owner === "sheet") {
    const filter = sheet.filter;
    return filter ? { owner, rows: filter.range, buttons: filter.range.top - 1, criteria: filter.criteria } : null;
  }
  const table = sheet.tables.find((each) => each.id === owner);
  if (!table) return null;
  return { owner, rows: tableBody(table), buttons: table.header && table.filterButton ? table.range.top : -2, criteria: table.criteria };
}

/** Every filter on the sheet. */
export function filterBlocks(sheet: Sheet): FilterBlock[] {
  const owners: FilterOwner[] = [...(sheet.filter ? (["sheet"] as const) : []), ...sheet.tables.map((table) => table.id)];
  return owners.map((owner) => filterBlock(sheet, owner)).filter((block): block is FilterBlock => block !== null);
}

/** The filter whose button sits at a cell (`row` -1 for a column heading). */
export function filterButtonAt(sheet: Sheet, row: number, col: number): FilterBlock | undefined {
  return filterBlocks(sheet).find(
    (block) => block.buttons === row && col >= block.rows.left && col <= block.rows.right,
  );
}

/** The filter that a command run from this cell works on. */
export function filterFor(sheet: Sheet, row: number, col: number): FilterBlock | null {
  const table = tableAt(sheet, row, col);
  return filterBlock(sheet, table ? table.id : "sheet");
}

function wildcard(pattern: string): RegExp {
  const source = pattern
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*")
    .replace(/\?/g, ".");
  return new RegExp(`^${source}$`, "i");
}

function testPasses(test: Test, value: Scalar, text: string): boolean {
  const typed = test.value;
  const read = parseInput(typed).value;
  const number = typeof read === "number" ? read : null;
  const lower = text.toLowerCase();
  const wanted = typed.toLowerCase();
  const order = (): number | null => {
    if (number !== null) return typeof value === "number" ? value - number : null;
    if (typeof value !== "string") return null;
    return lower.localeCompare(wanted, "en", { sensitivity: "accent" });
  };
  switch (test.op) {
    case "=":
    case "<>": {
      const same = number !== null && typeof value === "number" ? value === number : wildcard(typed).test(text);
      return test.op === "=" ? same : !same;
    }
    case ">":
    case ">=":
    case "<":
    case "<=": {
      const by = order();
      if (by === null) return false;
      return test.op === ">" ? by > 0 : test.op === ">=" ? by >= 0 : test.op === "<" ? by < 0 : by <= 0;
    }
    case "begins":
      return lower.startsWith(wanted);
    case "notBegins":
      return !lower.startsWith(wanted);
    case "ends":
      return lower.endsWith(wanted);
    case "notEnds":
      return !lower.endsWith(wanted);
    case "contains":
      return wildcard(`*${typed}*`).test(text);
    case "excludes":
      return !wildcard(`*${typed}*`).test(text);
  }
}

/** A test of one column, made ready by reading the column once. */
function prepare(criterion: Criterion, rows: Range, col: number, read: Reader): (row: number) => boolean {
  switch (criterion.kind) {
    case "values": {
      const keep = new Set(criterion.keep);
      return (row) => keep.has(read.text(row, col));
    }
    case "custom":
      return (row) => {
        const value = read.value(row, col);
        const text = read.text(row, col);
        const first = testPasses(criterion.first, value, text);
        if (!criterion.second) return first;
        const second = testPasses(criterion.second, value, text);
        return criterion.either ? first || second : first && second;
      };
    case "top": {
      const numbers: number[] = [];
      for (let row = rows.top; row <= rows.bottom; row += 1) {
        const value = read.value(row, col);
        if (typeof value === "number") numbers.push(value);
      }
      numbers.sort((a, b) => (criterion.bottom ? a - b : b - a));
      const wanted = criterion.percent ? Math.max(1, Math.floor((numbers.length * criterion.count) / 100)) : criterion.count;
      const edge = numbers[Math.min(wanted, numbers.length) - 1];
      return (row) => {
        const value = read.value(row, col);
        if (typeof value !== "number" || edge === undefined) return false;
        return criterion.bottom ? value <= edge : value >= edge;
      };
    }
    case "average": {
      let sum = 0;
      let count = 0;
      for (let row = rows.top; row <= rows.bottom; row += 1) {
        const value = read.value(row, col);
        if (typeof value === "number") (sum += value), (count += 1);
      }
      const mean = count > 0 ? sum / count : 0;
      return (row) => {
        const value = read.value(row, col);
        return typeof value === "number" && (criterion.above ? value > mean : value < mean);
      };
    }
  }
}

/** Works every filter out afresh and hides the rows that fail. */
export function refilter(sheet: Sheet, read: Reader): Sheet {
  const hidden: Record<number, true> = {};
  for (const block of filterBlocks(sheet)) {
    for (const [key, criterion] of Object.entries(block.criteria)) {
      const col = Number(key);
      if (col < block.rows.left || col > block.rows.right) continue;
      const passes = prepare(criterion, block.rows, col, read);
      for (let row = block.rows.top; row <= block.rows.bottom; row += 1) if (!passes(row)) hidden[row] = true;
    }
  }
  const same =
    Object.keys(hidden).length === Object.keys(sheet.filteredRows).length &&
    Object.keys(hidden).every((row) => sheet.filteredRows[Number(row)]);
  return same ? sheet : { ...sheet, filteredRows: hidden };
}

function withCriteria(sheet: Sheet, owner: FilterOwner, criteria: Record<number, Criterion>): Sheet {
  if (owner === "sheet") return sheet.filter ? { ...sheet, filter: { ...sheet.filter, criteria } } : sheet;
  return { ...sheet, tables: sheet.tables.map((table) => (table.id === owner ? { ...table, criteria } : table)) };
}

/** Sets what one column lets through, or with null lets everything through. */
export function setCriterion(sheet: Sheet, owner: FilterOwner, col: number, criterion: Criterion | null, read: Reader): Sheet {
  const block = filterBlock(sheet, owner);
  if (!block) return sheet;
  const criteria = { ...block.criteria };
  if (criterion) criteria[col] = criterion;
  else delete criteria[col];
  return refilter(withCriteria(sheet, owner, criteria), read);
}

/** Shows every row of a filter again, leaving its buttons where they are. */
export function clearCriteria(sheet: Sheet, owner: FilterOwner, read: Reader): Sheet {
  return refilter(withCriteria(sheet, owner, {}), read);
}

/** Puts the sheet's filter on a block of rows, or takes it off. */
export function toggleFilter(sheet: Sheet, range: Range, read: Reader): Sheet {
  if (sheet.filter) return refilter({ ...sheet, filter: null }, read);
  return { ...sheet, filter: { range: clampRange(sheet, range), criteria: {} } };
}

export interface ColumnValue {
  /** What the cells show; "" stands for the empty ones. */
  text: string;
  kept: boolean;
}

/**
 * The different things a filtered column holds, for the list of boxes to tick:
 * numbers first, smallest first, then text, then the blanks. Rows that another
 * column has already filtered out do not count.
 */
export function columnValues(sheet: Sheet, owner: FilterOwner, col: number, read: Reader): ColumnValue[] {
  const block = filterBlock(sheet, owner);
  if (!block) return [];
  const others = Object.entries(block.criteria)
    .filter(([key]) => Number(key) !== col)
    .map(([key, criterion]) => prepare(criterion, block.rows, Number(key), read));
  const own = block.criteria[col] ? prepare(block.criteria[col], block.rows, col, read) : null;
  const found = new Map<string, { value: Scalar; kept: boolean }>();
  for (let row = block.rows.top; row <= block.rows.bottom; row += 1) {
    if (others.some((passes) => !passes(row))) continue;
    const text = read.text(row, col);
    const kept = own ? own(row) : true;
    const known = found.get(text);
    if (known) known.kept ||= kept;
    else found.set(text, { value: text === "" ? null : read.value(row, col), kept });
  }
  return [...found.entries()]
    .sort((a, b) => sortOrder(a[1].value, b[1].value, false))
    .map(([text, entry]) => ({ text, kept: entry.kept }));
}

/** Whether a filtered column holds mostly numbers, text or dates. */
export function columnKind(sheet: Sheet, owner: FilterOwner, col: number, read: Reader): "number" | "text" {
  const block = filterBlock(sheet, owner);
  if (!block) return "text";
  let numbers = 0;
  let texts = 0;
  for (let row = block.rows.top; row <= block.rows.bottom; row += 1) {
    const value = read.value(row, col);
    if (typeof value === "number") numbers += 1;
    else if (typeof value === "string" && value !== "") texts += 1;
  }
  return numbers >= texts && numbers > 0 ? "number" : "text";
}

/** Sorts the rows of a filter by one of its columns. */
export function sortFilter(sheet: Sheet, owner: FilterOwner, col: number, descending: boolean, read: Reader): Sheet {
  const block = filterBlock(sheet, owner);
  if (!block || block.rows.bottom < block.rows.top) return sheet;
  return sortRange(sheet, block.rows, [{ col, descending }], read.value);
}

// ---- Tables: making and changing ----------------------------------------

export function freeTableName(workbook: Workbook): string {
  const taken = new Set(workbook.sheets.flatMap((sheet) => sheet.tables.map((table) => table.name.toLowerCase())));
  for (let number = 1; ; number += 1) if (!taken.has(`table${number}`)) return `Table${number}`;
}

export function nextTableId(workbook: Workbook): number {
  return 1 + Math.max(0, ...workbook.sheets.flatMap((sheet) => sheet.tables.map((table) => table.id)));
}

/** Why a table name cannot be used, or null when it can. */
export function tableNameProblem(workbook: Workbook, id: number, name: string): string | null {
  if (!/^[A-Za-z_\\][A-Za-z0-9_.\\]*$/.test(name)) {
    return "A table name starts with a letter or an underscore and has no spaces.";
  }
  const taken = workbook.sheets.some((sheet) =>
    sheet.tables.some((table) => table.id !== id && table.name.toLowerCase() === name.toLowerCase()),
  );
  return taken ? "Another table already has that name." : null;
}

/** Gives every heading cell a name; an empty one becomes Column1, Column2… */
function nameHeadings(sheet: Sheet, range: Range): Sheet {
  let next = sheet;
  const used = new Set<string>();
  for (let col = range.left; col <= range.right; col += 1) {
    const cell = getCell(next, range.top, col);
    const blank = !cell || (cell.value === undefined && cell.formula === undefined);
    let name = blank ? "" : String(cell.value ?? "");
    if (blank) {
      for (let number = col - range.left + 1; ; number += 1) {
        name = `Column${number}`;
        if (!used.has(name.toLowerCase())) break;
      }
      next = setCellValue(next, range.top, col, name);
    }
    used.add(name.toLowerCase());
  }
  return next;
}

/**
 * Makes a table of a range, its first row the headings. Returns null when the
 * range runs into another table or cuts through a merged cell.
 */
export function addTable(sheet: Sheet, target: Range, id: number, name: string, style = "Medium2"): Sheet | null {
  const range = clampRange(sheet, target);
  if (sheet.tables.some((table) => rangesIntersect(table.range, range))) return null;
  if (sheet.merges.some((merge) => rangesIntersect(merge, range))) return null;
  // A table of one row is all headings; give it a row of data to grow from.
  const grown = rangeRows(range) === 1 && range.bottom < sheet.rows - 1 ? { ...range, bottom: range.bottom + 1 } : range;
  const table: Table = {
    id,
    name,
    range: grown,
    style,
    header: true,
    total: false,
    bandRows: true,
    bandCols: false,
    firstCol: false,
    lastCol: false,
    filterButton: true,
    resizeHandle: true,
    autoExpand: true,
    totalList: false,
    criteria: {},
  };
  const named = nameHeadings(sheet, grown);
  // The sheet's own filter gives way to the table's when they would share cells.
  const filter = named.filter && rangesIntersect(named.filter.range, grown) ? null : named.filter;
  return { ...named, filter, tables: [...named.tables, table] };
}

export function patchTable(sheet: Sheet, id: number, patch: Partial<Table>): Sheet {
  return { ...sheet, tables: sheet.tables.map((table) => (table.id === id ? { ...table, ...patch } : table)) };
}

function rowIsEmpty(sheet: Sheet, row: number, left: number, right: number): boolean {
  for (let col = left; col <= right; col += 1) {
    const cell = getCell(sheet, row, col);
    if (cell && (cell.value !== undefined || cell.formula !== undefined)) return false;
  }
  return true;
}

/** The functions a total cell offers, by the number SUBTOTAL knows them by. */
export const TOTAL_FUNCTIONS: { label: string; code: number | null }[] = [
  { label: "None", code: null },
  { label: "Average", code: 101 },
  { label: "Count", code: 103 },
  { label: "Count Numbers", code: 102 },
  { label: "Max", code: 104 },
  { label: "Min", code: 105 },
  { label: "Sum", code: 109 },
  { label: "StdDev", code: 107 },
  { label: "Var", code: 110 },
];

function columnLetters(col: number): string {
  let name = "";
  for (let n = col + 1; n > 0; n = Math.floor((n - 1) / 26)) name = String.fromCharCode(65 + ((n - 1) % 26)) + name;
  return name;
}

/** The formula a total cell holds for one of the functions above. */
export function totalFormula(table: Table, col: number, code: number): string {
  const body = tableBody(table);
  const letters = columnLetters(col);
  return `=SUBTOTAL(${code},${letters}${body.top + 1}:${letters}${body.bottom + 1})`;
}

/**
 * Shows or hides a table's total row. Showing it needs an empty row under the
 * table; without one, null comes back.
 */
export function setTableTotal(sheet: Sheet, id: number, on: boolean, read: Reader): Sheet | null {
  const table = sheet.tables.find((each) => each.id === id);
  if (!table || table.total === on) return sheet;
  const { left, right, bottom } = table.range;
  if (!on) {
    let next = sheet;
    for (let col = left; col <= right; col += 1) next = setCellValue(next, bottom, col, undefined);
    return patchTable(next, id, { total: false, range: { ...table.range, bottom: bottom - 1 } });
  }
  if (bottom >= sheet.rows - 1 || !rowIsEmpty(sheet, bottom + 1, left, right)) return null;
  if (sheet.tables.some((other) => other.id !== id && rangeContains(other.range, bottom + 1, left))) return null;
  let next = setCellValue(sheet, bottom + 1, left, "Total");
  // The last column is totalled when it holds numbers, counted when it does not.
  if (right > left) {
    let numbers = false;
    const body = tableBody(table);
    for (let row = body.top; row <= body.bottom; row += 1) if (typeof read.value(row, right) === "number") numbers = true;
    next = setCellInput(next, bottom + 1, right, totalFormula(table, right, numbers ? 109 : 103));
  }
  return patchTable(next, id, { total: true, range: { ...table.range, bottom: bottom + 1 } });
}

/**
 * Shows or hides a table's heading row. Hiding empties it and leaves it out of
 * the table; showing needs the row above the table to be empty again.
 */
export function setTableHeader(sheet: Sheet, id: number, on: boolean): Sheet | null {
  const table = sheet.tables.find((each) => each.id === id);
  if (!table || table.header === on) return sheet;
  const { left, right, top } = table.range;
  if (!on) {
    if (rangeRows(tableBody(table)) < 1) return null;
    let next = sheet;
    for (let col = left; col <= right; col += 1) next = setCellValue(next, top, col, undefined);
    return patchTable(next, id, { header: false, criteria: {}, range: { ...table.range, top: top + 1 } });
  }
  if (top === 0 || !rowIsEmpty(sheet, top - 1, left, right)) return null;
  const range = { ...table.range, top: top - 1 };
  return patchTable(nameHeadings(sheet, range), id, { header: true, range });
}

/**
 * Gives a table a new range. Its headings stay where they are, so the new
 * range has to start on the same row and overlap the old one.
 */
export function resizeTable(sheet: Sheet, id: number, target: Range): Sheet | null {
  const table = sheet.tables.find((each) => each.id === id);
  if (!table) return sheet;
  const range = clampRange(sheet, target);
  if (range.top !== table.range.top || !rangesIntersect(range, table.range)) return null;
  if (rangeRows(range) < (table.header ? 2 : 1) + (table.total ? 1 : 0)) return null;
  if (sheet.tables.some((other) => other.id !== id && rangesIntersect(other.range, range))) return null;
  const resized = patchTable(sheet, id, { range });
  return table.header ? nameHeadings(resized, range) : resized;
}

/** Turns a table back into plain cells that keep the look it had. */
export function convertTable(sheet: Sheet, id: number, read: Reader): Sheet {
  const table = sheet.tables.find((each) => each.id === id);
  if (!table) return sheet;
  const dressed = updateStyles(sheet, table.range, (style, row, col) => ({ ...tableLook(table, row, col), ...style }));
  return refilter({ ...dressed, tables: dressed.tables.filter((each) => each.id !== id) }, read);
}

/**
 * Grows a table to take in a cell just typed into, when the cell touches the
 * table's bottom or right edge and the table grows by itself.
 */
export function expandTables(sheet: Sheet, row: number, col: number): Sheet {
  if (tableAt(sheet, row, col)) return sheet;
  for (const table of sheet.tables) {
    if (!table.autoExpand) continue;
    const { top, left, bottom, right } = table.range;
    let range: Range | null = null;
    if (!table.total && row === bottom + 1 && col >= left && col <= right) range = { ...table.range, bottom: row };
    else if (col === right + 1 && row >= top && row <= bottom) range = { ...table.range, right: col };
    if (!range) continue;
    if (sheet.tables.some((other) => other.id !== table.id && rangesIntersect(other.range, range!))) continue;
    const grown = patchTable(sheet, table.id, { range });
    return table.header ? nameHeadings(grown, range) : grown;
  }
  return sheet;
}

/** A note of what a table's heading cells say, for menus and dialogs. */
export function tableHeading(sheet: Sheet, table: Table, col: number, read: Reader): string {
  if (!table.header) return `Column${col - table.range.left + 1}`;
  return read.text(table.range.top, col) || `Column${col - table.range.left + 1}`;
}

/** Whether nothing stands in the way of a table (or anything else) here. */
export function isClearOfTables(sheet: Sheet, range: Range): boolean {
  return !sheet.tables.some((table) => rangesIntersect(table.range, range));
}

export { cellKey, patchCell, rangeCols };
