/**
 * Go To Special: picking out the cells of a sheet that share some trait, such
 * as holding a formula, a comment, or nothing at all.
 */
import { isSingleCell, parseKey, rangeContains, rangesIntersect } from "./address";
import type { CellRef, Range } from "./address";
import { referencesIn, shiftFormula } from "./formula";
import type { Corner } from "./formula";
import { CellError } from "./values";
import type { Scalar } from "./values";
import { colHidden, currentRegion, getCell, rowHidden, usedRange } from "./workbook";
import type { Sheet } from "./workbook";

export type SpecialKind =
  | "notes"
  | "constants"
  | "formulas"
  | "blanks"
  | "region"
  | "array"
  | "objects"
  | "rowDifferences"
  | "colDifferences"
  | "precedents"
  | "dependents"
  | "lastCell"
  | "visible"
  | "formats"
  | "validation";

export interface SpecialOptions {
  kind: SpecialKind;
  /** The kinds of result that Constants and Formulas keep. */
  numbers: boolean;
  text: boolean;
  logicals: boolean;
  errors: boolean;
  /** Precedents and dependents: every level, rather than the first only. */
  allLevels: boolean;
  /** Data validation: only cells under the active cell's own rule. */
  same: boolean;
}

/** The fewest rectangles that cover a set of cells, row by row and then joined downwards. */
export function gather(cells: CellRef[]): Range[] {
  const sorted = [...cells].sort((a, b) => a.row - b.row || a.col - b.col);
  const runs: Range[] = [];
  for (const cell of sorted) {
    const last = runs[runs.length - 1];
    if (last && last.top === cell.row && last.right >= cell.col - 1) last.right = Math.max(last.right, cell.col);
    else runs.push({ top: cell.row, bottom: cell.row, left: cell.col, right: cell.col });
  }
  const joined: Range[] = [];
  for (const run of runs) {
    const above = joined.find((each) => each.bottom === run.top - 1 && each.left === run.left && each.right === run.right);
    if (above) above.bottom = run.bottom;
    else joined.push(run);
  }
  return joined;
}

function cellsIn(ranges: Range[]): CellRef[] {
  const cells: CellRef[] = [];
  for (const range of ranges) {
    for (let row = range.top; row <= range.bottom; row += 1) {
      for (let col = range.left; col <= range.right; col += 1) cells.push({ row, col });
    }
  }
  return cells;
}

function clip(range: Range, to: Range): Range | null {
  const cut = { top: Math.max(range.top, to.top), left: Math.max(range.left, to.left), bottom: Math.min(range.bottom, to.bottom), right: Math.min(range.right, to.right) };
  return cut.top <= cut.bottom && cut.left <= cut.right ? cut : null;
}

/** The ranges on this sheet that a formula reads. */
function readsOf(sheet: Sheet, formula: string): Range[] {
  const ranges: Range[] = [];
  const edge = (a: Corner, b: Corner): Range => ({
    top: Math.min(a.row ?? 0, b.row ?? 0),
    bottom: Math.max(a.row ?? sheet.rows - 1, b.row ?? sheet.rows - 1),
    left: Math.min(a.col ?? 0, b.col ?? 0),
    right: Math.max(a.col ?? sheet.cols - 1, b.col ?? sheet.cols - 1),
  });
  let found: ReturnType<typeof referencesIn>;
  try {
    found = referencesIn(formula);
  } catch {
    return ranges;
  }
  for (const { node } of found) {
    if (node.sheet !== undefined && node.sheet.toLowerCase() !== sheet.name.toLowerCase()) continue;
    ranges.push(node.type === "ref" ? edge(node.at, node.at) : edge(node.from, node.to));
  }
  return ranges;
}

/** How a cell reads once carried to another place, so that copies of one formula compare equal. */
function signature(sheet: Sheet, row: number, col: number, toRow: number, toCol: number): string {
  const cell = getCell(sheet, row, col);
  if (!cell) return "";
  if (cell.formula !== undefined) return `=${shiftFormula(cell.formula, toRow - row, toCol - col, sheet)}`;
  return cell.value === undefined ? "" : `${typeof cell.value}:${cell.value}`;
}

/**
 * The cells that Go To Special picks. With one cell selected the whole used
 * part of the sheet is searched, otherwise the selection.
 */
export function specialCells(
  sheet: Sheet,
  selection: Range,
  active: CellRef,
  options: SpecialOptions,
  valueAt: (row: number, col: number) => Scalar,
): Range[] {
  const used = usedRange(sheet);
  const one = isSingleCell(selection);
  const area = used ? (one ? used : clip(selection, used)) : null;
  const kept = (value: Scalar) =>
    typeof value === "number" ? options.numbers : typeof value === "string" ? options.text : typeof value === "boolean" ? options.logicals : value instanceof CellError ? options.errors : false;
  const pick = (test: (row: number, col: number) => boolean): Range[] => (area ? gather(cellsIn([area]).filter((cell) => test(cell.row, cell.col))) : []);
  const inAny = (ranges: Range[], row: number, col: number) => ranges.some((range) => rangeContains(range, row, col));

  switch (options.kind) {
    case "notes":
      return pick((row, col) => !!getCell(sheet, row, col)?.note);
    case "constants":
      return pick((row, col) => {
        const cell = getCell(sheet, row, col);
        return !!cell && cell.formula === undefined && cell.value !== undefined && kept(cell.value);
      });
    case "formulas":
      return pick((row, col) => getCell(sheet, row, col)?.formula !== undefined && kept(valueAt(row, col)));
    case "blanks":
      return pick((row, col) => {
        const cell = getCell(sheet, row, col);
        return !cell || (cell.value === undefined && cell.formula === undefined);
      });
    case "region":
      return [currentRegion(sheet, active)];
    case "array":
    case "objects":
      return [];
    case "rowDifferences":
    case "colDifferences": {
      if (one || !area) return [];
      const byRow = options.kind === "rowDifferences";
      return gather(
        cellsIn([area]).filter(({ row, col }) => {
          const [homeRow, homeCol] = byRow ? [row, active.col] : [active.row, col];
          return signature(sheet, row, col, homeRow, homeCol) !== signature(sheet, homeRow, homeCol, homeRow, homeCol);
        }),
      );
    }
    case "precedents": {
      const found: Range[] = [];
      const seen = new Set<string>();
      let from = cellsIn([selection.bottom - selection.top > 999 && used ? clip(selection, used) ?? selection : selection]);
      for (let level = 0; from.length > 0 && (level === 0 || options.allLevels); level += 1) {
        const next: CellRef[] = [];
        for (const cell of from) {
          const formula = getCell(sheet, cell.row, cell.col)?.formula;
          if (formula === undefined) continue;
          for (const range of readsOf(sheet, formula)) {
            const key = `${range.top}:${range.left}:${range.bottom}:${range.right}`;
            if (seen.has(key)) continue;
            seen.add(key);
            found.push(range);
            const within = used ? clip(range, used) : null;
            if (within) next.push(...cellsIn([within]));
          }
        }
        from = next;
      }
      return found;
    }
    case "dependents": {
      const formulas = Object.entries(sheet.cells)
        .filter(([, cell]) => cell.formula !== undefined)
        .map(([key, cell]) => ({ ...parseKey(key), reads: readsOf(sheet, cell.formula!) }));
      const found: CellRef[] = [];
      const seen = new Set<string>();
      let targets: Range[] = [selection];
      for (let level = 0; targets.length > 0 && (level === 0 || options.allLevels); level += 1) {
        const fresh = formulas.filter((each) => !seen.has(`${each.row}:${each.col}`) && each.reads.some((read) => targets.some((target) => rangesIntersect(read, target))));
        for (const each of fresh) seen.add(`${each.row}:${each.col}`);
        found.push(...fresh);
        targets = gather(fresh);
      }
      return gather(found);
    }
    case "lastCell":
      return used ? [{ top: used.bottom, bottom: used.bottom, left: used.right, right: used.right }] : [{ top: 0, left: 0, bottom: 0, right: 0 }];
    case "visible": {
      const rows: number[] = [];
      const cols: number[] = [];
      for (let row = selection.top; row <= selection.bottom; row += 1) if (!rowHidden(sheet, row)) rows.push(row);
      for (let col = selection.left; col <= selection.right; col += 1) if (!colHidden(sheet, col)) cols.push(col);
      const runs = (lines: number[]) => {
        const out: [number, number][] = [];
        for (const line of lines) {
          const last = out[out.length - 1];
          if (last && last[1] === line - 1) last[1] = line;
          else out.push([line, line]);
        }
        return out;
      };
      return runs(rows).flatMap(([top, bottom]) => runs(cols).map(([left, right]) => ({ top, bottom, left, right })));
    }
    case "formats": {
      const ranges = sheet.rules.flatMap((rule) => rule.ranges);
      return one ? ranges : ranges.map((range) => clip(range, selection)).filter((range): range is Range => range !== null);
    }
    case "validation": {
      const rules = options.same ? sheet.validations.filter((rule) => inAny(rule.ranges, active.row, active.col)) : sheet.validations;
      const ranges = rules.flatMap((rule) => rule.ranges);
      return one || options.same ? ranges : ranges.map((range) => clip(range, selection)).filter((range): range is Range => range !== null);
    }
  }
}
