/**
 * What a cell wears once everything that dresses it has had its say: the look
 * of the table it sits in, under its own formatting.
 */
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
}

const memory = new WeakMap<Sheet, Looks>();

/** The looks of a sheet's cells; worked out as they are asked for. */
export function looksOf(sheet: Sheet): Looks {
  const known = memory.get(sheet);
  if (known) return known;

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

  const plain = sheet.tables.length === 0;
  const styles = new Map<number, CellStyle>();
  const style = (row: number, col: number): CellStyle => {
    const own = getCell(sheet, row, col)?.style ?? NO_STYLE;
    if (plain) return own;
    const key = row * 16384 + col;
    let made = styles.get(key);
    if (!made) {
      const table = tableOf(row, col);
      made = table ? { ...tableLook(table, row, col, stripes.get(table)!.get(row)), ...own } : own;
      styles.set(key, made);
    }
    return made;
  };

  const looks: Looks = {
    dressed: (row, col) => !plain && tableOf(row, col) !== undefined,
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
  memory.set(sheet, looks);
  return looks;
}
