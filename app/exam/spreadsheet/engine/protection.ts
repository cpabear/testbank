/**
 * Sheet protection: what a protected sheet refuses. A change is judged by
 * comparing the sheet before and after it, so every command is covered
 * without each having to ask first.
 */
import { parseKey } from "./address";
import type { CellRef } from "./address";
import { getCell } from "./workbook";
import type { Cell, Protection, Sheet } from "./workbook";

export const PROTECTION_CHOICES: { key: keyof Protection; label: string }[] = [
  { key: "selectLocked", label: "Select locked cells" },
  { key: "selectUnlocked", label: "Select unlocked cells" },
  { key: "formatCells", label: "Format cells" },
  { key: "sort", label: "Sort" },
  { key: "filter", label: "Use autoFilter" },
  { key: "resizeRows", label: "Resize rows" },
  { key: "resizeCols", label: "Resize columns" },
  { key: "editObjects", label: "Edit objects" },
  { key: "dragInsertRows", label: "Drag insert rows" },
  { key: "dragInsertCols", label: "Drag insert columns" },
  { key: "insertRows", label: "Insert rows" },
  { key: "insertCols", label: "Insert columns" },
  { key: "deleteRows", label: "Delete rows" },
  { key: "deleteCols", label: "Delete columns" },
  { key: "formatRows", label: "Format rows" },
  { key: "formatCols", label: "Format columns" },
];

export const DEFAULT_PROTECTION: Protection = {
  selectLocked: true,
  selectUnlocked: true,
  formatCells: false,
  sort: false,
  filter: false,
  resizeRows: false,
  resizeCols: false,
  editObjects: false,
  dragInsertRows: false,
  dragInsertCols: false,
  insertRows: false,
  insertCols: false,
  deleteRows: false,
  deleteCols: false,
  formatRows: false,
  formatCols: false,
};

export function isLocked(sheet: Sheet, row: number, col: number): boolean {
  return getCell(sheet, row, col)?.style?.unlocked !== true;
}

/** Whether a protected sheet lets this cell be selected. */
export function canSelect(sheet: Sheet, cell: CellRef): boolean {
  if (!sheet.protection) return true;
  return isLocked(sheet, cell.row, cell.col) ? sheet.protection.selectLocked : sheet.protection.selectUnlocked;
}

const needs = new WeakMap<Sheet, keyof Protection>();

/**
 * Marks a sheet as the outcome of a command that one permission covers whole
 * (inserting rows, sorting), so that it is judged by that permission alone.
 */
export function needing(sheet: Sheet, permission: keyof Protection): Sheet {
  needs.set(sheet, permission);
  return sheet;
}

export const LOCKED = "The cell or cells you are trying to change are protected and therefore read-only.";
const REFUSED = "The sheet is protected, and this command is not among the things its protection allows.";

const content = (cell: Cell | undefined) => JSON.stringify([cell?.value, cell?.formula, cell?.runs, cell?.control, cell?.tag]);
const sameJson = (a: unknown, b: unknown) => a === b || JSON.stringify(a) === JSON.stringify(b);

/** Why a protected sheet refuses to become `after`, or null when it does not mind. */
export function protectionProblem(before: Sheet, after: Sheet): string | null {
  const allowed = before.protection;
  // Taking the protection off, or changing what it allows, is always open.
  if (!allowed || before === after || !sameJson(allowed, after.protection)) return null;
  const marked = needs.get(after);
  if (marked) return allowed[marked] ? null : REFUSED;

  if (before.cells !== after.cells) {
    const keys = new Set([...Object.keys(before.cells), ...Object.keys(after.cells)]);
    for (const key of keys) {
      const was = before.cells[key];
      const now = after.cells[key];
      if (was === now) continue;
      const { row, col } = parseKey(key);
      if (content(was) !== content(now) && isLocked(before, row, col)) return LOCKED;
      if (!sameJson(was?.style, now?.style) && !allowed.formatCells) return REFUSED;
      if (!sameJson(was?.note, now?.note) && !allowed.editObjects) return REFUSED;
    }
  }
  if (!sameJson(before.merges, after.merges) && !allowed.formatCells) return REFUSED;
  if ((before.colWidths !== after.colWidths || before.defaultWidth !== after.defaultWidth) && !allowed.resizeCols && !allowed.formatCols) return REFUSED;
  if ((before.rowHeights !== after.rowHeights || before.defaultHeight !== after.defaultHeight) && !allowed.resizeRows && !allowed.formatRows) return REFUSED;
  if (!sameJson(before.hiddenCols, after.hiddenCols) && !allowed.formatCols) return REFUSED;
  if (!sameJson(before.hiddenRows, after.hiddenRows) && !allowed.formatRows) return REFUSED;
  if ((!sameJson(before.filter, after.filter) || !sameJson(before.filteredRows, after.filteredRows)) && !allowed.filter) return REFUSED;
  if (!sameJson(before.tables, after.tables) && !allowed.editObjects && !allowed.filter) return REFUSED;
  const fixed: (keyof Sheet)[] = ["rules", "validations", "outline", "rowHeadings", "colHeadings"];
  if (fixed.some((key) => !sameJson(before[key], after[key])) && !allowed.editObjects) return REFUSED;
  return null;
}
