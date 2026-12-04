/**
 * What a cell wears once everything that dresses it has had its say: the look
 * of the table it sits in, under its own formatting, under what the
 * conditional formats add.
 */
import { rangeContains } from "../engine/address";
import type { RuleLook } from "../engine/rules";
import { tableBody } from "../engine/filters";
import { tableLook } from "../engine/tablestyles";
import { getCell, rowHidden } from "../engine/workbook";
import type { Border, CellStyle, Sheet, Table } from "../engine/workbook";

type Side = "top" | "right" | "bottom" | "left";
const OPPOSITE: Record<Side, Side> = { top: "bottom", bottom: "top", left: "right", right: "left" };
const STEP: Record<Side, [number, number]> = { top: [-1, 0], bottom: [1, 0], left: [0, -1], right: [0, 1] };
const NO_STYLE: CellStyle = {};

export interface Looks {
  /** Whether a cell is dressed even when it holds nothing of its own. */
  dressed(row: number, col: number): boolean;
  style(row: number, col: number): CellStyle;
  /** The border drawn on one side of a cell, whichever of the two cells owns it. */
  border(row: number, col: number, side: Side): Border | undefined;
  /** The data bar or icon a rule draws in the cell, if any. */
  extra(row: number, col: number): RuleLook | undefined;
}

/** The conditional formats of a sheet, made when first needed. */
export interface Dressing {
  /** What the looks may be remembered against; null when they change from one drawing to the next. */
  keep: object | null;
  make: () => (row: number, col: number) => RuleLook | undefined;
}

const memory = new WeakMap<object, WeakMap<Sheet, Looks>>();
const NO_KEY = {};

/** The looks of a sheet's cells; worked out as they are asked for. */
export function looksOf(sheet: Sheet, dressing?: Dressing): Looks {
  const key = dressing ? dressing.keep : NO_KEY;
  let shelf = key ? memory.get(key) : undefined;
  if (key && !shelf) memory.set(key, (shelf = new WeakMap()));
  const known = shelf?.get(sheet);
  if (known) return known;
  const ruled = dressing?.make();
  const ruleRanges = dressing ? sheet.rules.flatMap((rule) => rule.ranges) : [];
  const inRules = (row: number, col: number) => ruleRanges.some((range) => rangeContains(range, row, col));

  // Stripes count only the rows that can be seen, so a filter keeps them even.
  const stripes = new Map<Table, Map<number, number>>();
  for (const table of sheet.tables) {
    const body = tableBody(table);
    const places = new Map<number, number>();
    let place = 0;
    for (let row = body.top; row <= body.bottom; row += 1) if (!rowHidden(sheet, row)) places.set(row, place++);
    stripes.set(table, places);
  }
  const tableOf = (row: number, col: number) =>
    sheet.tables.find(
      (table) => row >= table.range.top && row <= table.range.bottom && col >= table.range.left && col <= table.range.right,
    );

  const plain = sheet.tables.length === 0 && !ruled;
  const styles = new Map<number, CellStyle>();
  const style = (row: number, col: number): CellStyle => {
    const own = getCell(sheet, row, col)?.style ?? NO_STYLE;
    if (plain) return own;
    const key = row * 16384 + col;
    let made = styles.get(key);
    if (!made) {
      const table = tableOf(row, col);
      made = table ? { ...tableLook(table, row, col, stripes.get(table)!.get(row)), ...own } : own;
      const added = ruled?.(row, col)?.style;
      // A rule's fill covers whatever pattern or gradient the cell had.
      if (added) made = { ...made, ...(added.fill ? { pattern: undefined, gradient: undefined } : null), ...added };
      styles.set(key, made);
    }
    return made;
  };

  const looks: Looks = {
    dressed: (row, col) => !plain && (tableOf(row, col) !== undefined || inRules(row, col)),
    extra: (row, col) => (ruled && inRules(row, col) ? ruled(row, col) : undefined),
    style,
    border: (row, col, side) => {
      const own = style(row, col)[side];
      if (own) return own;
      const [rowStep, colStep] = STEP[side];
      const nextRow = row + rowStep;
      const nextCol = col + colStep;
      if (nextRow < 0 || nextCol < 0 || nextRow >= sheet.rows || nextCol >= sheet.cols) return undefined;
      return style(nextRow, nextCol)[OPPOSITE[side]];
    },
  };
  shelf?.set(sheet, looks);
  return looks;
}
