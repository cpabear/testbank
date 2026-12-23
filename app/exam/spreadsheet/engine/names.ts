/**
 * Defined names, and the smaller things a sheet tab's menu does: copying a
 * sheet, hiding it, tagging it. Pure functions over the workbook.
 */
import { cellKey, columnName, parseCellName, rangeOf, type Range } from "./address";
import { freeTableName, nextTableId } from "./filters";
import { parseFormula, sheetPrefix, type Node } from "./formula";
import { getCell, mapSheet, type Cell, type DefinedName, type Run, type Sheet, type Workbook } from "./workbook";

// ---- Defined names --------------------------------------------------------

const sameName = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Why a name cannot be defined, or null when it can. `replacing` is the entry being edited. */
export function nameProblem(workbook: Workbook, draft: DefinedName, replacing?: DefinedName): string | null {
  const name = draft.name.trim();
  if (name === "") return "You must enter a name.";
  if (name.length > 255) return "A name can be at most 255 characters long.";
  if (!/^[A-Za-z_\\][A-Za-z0-9_.?\\]*$/.test(name)) return "The name that you entered is not valid. A name starts with a letter or an underscore and has no spaces.";
  if (parseCellName(name) || /^[rc]$/i.test(name) || /^r\d*c\d*$/i.test(name) || /^(true|false)$/i.test(name)) return "The name that you entered is not valid. It reads as a cell reference or a value.";
  if (workbook.names.some((each) => each !== replacing && sameName(each.name, name) && each.scope === draft.scope)) return "The name that you entered already exists. Enter a unique name.";
  const formula = draft.formula.trim().replace(/^=/, "");
  if (formula === "") return "You must enter what the name refers to.";
  try {
    parseFormula(formula);
  } catch {
    return "The reference that you entered is not valid.";
  }
  return null;
}

/** Adds a name, or changes the one given. The draft must have passed `nameProblem`. */
export function saveName(workbook: Workbook, draft: DefinedName, replacing?: DefinedName): Workbook {
  const entry: DefinedName = { name: draft.name.trim(), formula: draft.formula.trim().replace(/^=/, "") };
  if (draft.scope !== undefined) entry.scope = draft.scope;
  if (draft.comment?.trim()) entry.comment = draft.comment.trim();
  const names = replacing ? workbook.names.map((each) => (each === replacing ? entry : each)) : [...workbook.names, entry];
  return { ...workbook, names };
}

/** The entry a name stands for on a sheet: one kept to that sheet comes before one for the whole workbook. */
export function findName(workbook: Workbook, sheet: number, name: string): DefinedName | undefined {
  const id = workbook.sheets[sheet]?.id;
  const found = workbook.names.filter((each) => sameName(each.name, name) && (each.scope === undefined || each.scope === id));
  return found.find((each) => each.scope !== undefined) ?? found[0];
}

/** The cells a name stands for, or null when it is a value, a calculation, or cells that are gone. */
export function namedCells(workbook: Workbook, sheet: number, entry: DefinedName): { sheet: number; range: Range } | null {
  const cells = cellsAt(workbook, sheet, entry.formula);
  if (!cells) return null;
  const home = workbook.sheets[cells.sheet];
  return cells.range.bottom < home.rows && cells.range.right < home.cols ? cells : null;
}

/** The name given to exactly these cells, if there is one. */
export function nameOfCells(workbook: Workbook, sheet: number, range: Range): string | undefined {
  return workbook.names.find((each) => {
    const cells = namedCells(workbook, sheet, each);
    return (
      cells?.sheet === sheet &&
      cells.range.top === range.top &&
      cells.range.left === range.left &&
      cells.range.bottom === range.bottom &&
      cells.range.right === range.right
    );
  })?.name;
}

/**
 * The cells that a reference such as B2, B:C, 2:3 or Sheet2!A1:B4 points at, as
 * seen from a sheet. They may lie past the edge of theirs. Null for anything else.
 */
export function cellsAt(workbook: Workbook, sheet: number, reference: string): { sheet: number; range: Range } | null {
  let node: Node;
  try {
    node = parseFormula(reference);
  } catch {
    return null;
  }
  if (node.type !== "ref" && node.type !== "range") return null;
  const prefix = node.sheet;
  const at = prefix === undefined ? sheet : workbook.sheets.findIndex((each) => sameName(each.name, prefix));
  const home = workbook.sheets[at];
  if (!home) return null;
  // A whole column has no rows of its own, and a whole row no columns.
  const [from, to] = node.type === "ref" ? [node.at, node.at] : [node.from, node.to];
  return { sheet: at, range: rangeOf({ row: from.row ?? 0, col: from.col ?? 0 }, { row: to.row ?? home.rows - 1, col: to.col ?? home.cols - 1 }) };
}

export function deleteName(workbook: Workbook, entry: DefinedName): Workbook {
  return { ...workbook, names: workbook.names.filter((each) => each !== entry) };
}

/** "Workbook", or the name of the sheet a name is kept to. */
export function scopeLabel(workbook: Workbook, entry: DefinedName): string {
  return entry.scope === undefined ? "Workbook" : (workbook.sheets.find((sheet) => sheet.id === entry.scope)?.name ?? "Workbook");
}

/** How a range is written in a name: with its sheet, every part held. */
export function absoluteRef(sheet: Sheet, range: Range, single: boolean): string {
  const corner = (row: number, col: number) => `$${columnName(col)}$${row + 1}`;
  const from = corner(range.top, range.left);
  return sheetPrefix(sheet.name) + (single ? from : `${from}:${corner(range.bottom, range.right)}`);
}

// ---- Sheets ---------------------------------------------------------------

export function visibleSheets(workbook: Workbook): number[] {
  return workbook.sheets.flatMap((sheet, index) => (sheet.hidden ? [] : [index]));
}

function copyName(workbook: Workbook, name: string): string {
  for (let number = 2; ; number += 1) {
    const mark = ` (${number})`;
    const wanted = name.slice(0, 31 - mark.length) + mark;
    if (!workbook.sheets.some((sheet) => sameName(sheet.name, wanted))) return wanted;
  }
}

/** Puts a copy of a sheet before the sheet at `before` (the count of sheets puts it last). */
export function copySheet(workbook: Workbook, index: number, before: number): Workbook {
  const source = workbook.sheets[index];
  if (!source) return workbook;
  const id = workbook.nextId;
  // A table's name is the workbook's, so the copy's tables are named afresh.
  let naming = workbook;
  let tableId = nextTableId(workbook);
  const tables = source.tables.map((table) => {
    const made = { ...table, id: tableId, name: freeTableName(naming) };
    tableId += 1;
    naming = { ...naming, sheets: [...naming.sheets, { ...source, tables: [made] }] };
    return made;
  });
  const copy: Sheet = { ...source, id, name: copyName(workbook, source.name), tables, hidden: undefined };
  const sheets = [...workbook.sheets];
  sheets.splice(Math.max(0, Math.min(before, sheets.length)), 0, copy);
  const names = workbook.names.flatMap((each) => (each.scope === source.id ? [each, { ...each, scope: id }] : [each]));
  return { ...workbook, sheets, names, nextId: id + 1 };
}

/** Moves a sheet to stand before the sheet now at `before` (the count of sheets moves it last). */
export function moveSheetBefore(workbook: Workbook, index: number, before: number): Workbook {
  if (!workbook.sheets[index] || before === index || before === index + 1) return workbook;
  const sheets = [...workbook.sheets];
  const [sheet] = sheets.splice(index, 1);
  sheets.splice(before > index ? before - 1 : before, 0, sheet);
  return { ...workbook, sheets };
}

/** Hides a sheet or shows it again. The last sheet in view cannot be hidden. */
export function setSheetHidden(workbook: Workbook, index: number, hidden: boolean): Workbook {
  const sheet = workbook.sheets[index];
  if (!sheet || !!sheet.hidden === hidden) return workbook;
  if (hidden && visibleSheets(workbook).length < 2) return workbook;
  return mapSheet(workbook, index, (each) => ({ ...each, hidden: hidden || undefined }));
}

// ---- Tags and rich text ---------------------------------------------------

/** A cell without the fields that hold nothing, or undefined when none is left. */
function trimmed(cell: Cell): Cell | undefined {
  const kept = Object.fromEntries(Object.entries(cell).filter(([, value]) => value !== undefined)) as Cell;
  return Object.keys(kept).length > 0 ? kept : undefined;
}

function put(cells: Record<string, Cell>, key: string, cell: Cell): void {
  const kept = trimmed(cell);
  if (kept) cells[key] = kept;
  else Reflect.deleteProperty(cells, key);
}

const lookOf = (run: Run) =>
  JSON.stringify(
    Object.entries(run)
      .filter(([key, value]) => key !== "text" && value !== undefined && value !== false)
      .sort(([a], [b]) => (a < b ? -1 : 1)),
  );

/** Joins neighbours that look alike and drops empty runs. */
export function tidyRuns(runs: Run[]): Run[] {
  const out: Run[] = [];
  for (const run of runs) {
    if (run.text === "") continue;
    const last = out[out.length - 1];
    if (last && lookOf(last) === lookOf(run)) out[out.length - 1] = { ...last, text: last.text + run.text };
    else out.push({ ...run });
  }
  return out;
}

/** Sets a cell to text written in runs. Runs with no look of their own leave plain text. */
export function setRuns(sheet: Sheet, row: number, col: number, runs: Run[]): Sheet {
  const tidy = tidyRuns(runs);
  const text = tidy.map((run) => run.text).join("");
  const cells = { ...sheet.cells };
  const styled = text !== "" && tidy.some((run) => lookOf(run) !== "[]");
  put(cells, cellKey(row, col), { ...getCell(sheet, row, col), value: text === "" ? undefined : text, formula: undefined, runs: styled ? tidy : undefined });
  return { ...sheet, cells };
}

/** The runs a cell starts from: its own, or the text it shows as one. */
export function runsOf(sheet: Sheet, row: number, col: number, shown: string): Run[] {
  const cell = getCell(sheet, row, col);
  if (cell?.runs && cell.runs.map((run) => run.text).join("") === cell.value) return cell.runs;
  return shown === "" ? [] : [{ text: shown }];
}
