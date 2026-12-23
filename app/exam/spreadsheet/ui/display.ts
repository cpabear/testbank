/**
 * What a cell shows: its calculated value run through its number format and
 * fitted to the room it has.
 */
import type { Calc } from "../engine/evaluate";
import { formatValue, isGeneral } from "../engine/format";
import { CellError, fifteen } from "../engine/values";
import type { Scalar } from "../engine/values";
import { getCell, isCovered, mergeAt } from "../engine/workbook";
import type { CellStyle, Sheet } from "../engine/workbook";
import { fontOf, textWidth } from "./measure";

export interface Shown {
  text: string;
  align: "left" | "center" | "right";
  kind: "number" | "text" | "other";
  color?: string;
  /** Two halves pushed to the cell's edges, as accounting formats ask for. */
  spread?: [string, string];
}

/** Space kept clear on each side of a cell's text, before zoom. */
export const CELL_PADDING = 1.5;

const NO_STYLE: CellStyle = {};
const memory = new WeakMap<Calc, Map<string, Shown | null>>();

/** Forgets what cells show; text measures differently once a font has loaded. */
export function forgetShown(calc: Calc) {
  memory.delete(calc);
}

function natural(value: Scalar): Shown["align"] {
  if (typeof value === "number") return "right";
  return typeof value === "string" ? "left" : "center";
}

/**
 * What the cell at a position shows, given the width (in pixels) it has for
 * text. Returns null for a cell that shows nothing.
 */
export function shownAt(
  sheet: Sheet,
  sheetIndex: number,
  calc: Calc,
  row: number,
  col: number,
  width: number,
  zoom: number,
  showFormulas: boolean,
  /** The style the cell ends up with, when something besides itself dresses it. */
  dressed?: CellStyle,
): Shown | null {
  const cell = getCell(sheet, row, col);
  if (!cell || (cell.value === undefined && cell.formula === undefined)) return null;
  let known = memory.get(calc);
  if (!known) memory.set(calc, (known = new Map()));
  const key = `${sheetIndex}:${row}:${col}:${width}:${zoom}:${showFormulas ? 1 : 0}`;
  const cached = known.get(key);
  if (cached !== undefined) return cached;

  const style = dressed ?? cell.style ?? NO_STYLE;
  let shown: Shown | null;
  if (showFormulas && cell.formula !== undefined) {
    shown = { text: `=${cell.formula}`, align: style.align ?? "left", kind: "text" };
  } else {
    const value = calc.value(sheetIndex, row, col);
    const font = fontOf(style, zoom);
    const room = width - 2 * CELL_PADDING * zoom;
    const fits = (text: string) => textWidth(text, font) <= room;
    const format = isGeneral(style.format) ? calc.format(sheetIndex, row, col) : style.format;
    const formatted = formatValue(value, format, fits);
    const align = style.align ?? natural(value);
    if (typeof value === "number") {
      const tooWide =
        formatted === null || (!isGeneral(format) && !fits(formatted.text) && !style.wrap);
      if (tooWide) {
        // The fill runs a little closer to the edges than text does: eight
        // marks in a default 62-pixel column, as in the exam.
        const hashes = Math.max(1, Math.floor((width - CELL_PADDING * zoom) / textWidth("#", font)));
        shown = { text: "#".repeat(hashes), align, kind: "number" };
      } else {
        shown = { ...formatted!, align, kind: "number" };
        if (formatted!.spread && style.align) delete shown.spread;
      }
    } else if (formatted === null || formatted.text === "") {
      shown = null;
    } else {
      const kind = typeof value === "string" ? "text" : "other";
      shown = { text: formatted.text, align, kind, color: formatted.color };
      if (value instanceof CellError) shown.kind = "other";
    }
  }
  known.set(key, shown);
  return shown;
}

/** The plain text a cell shows, for copying and for searching by value. */
export function shownText(sheet: Sheet, sheetIndex: number, calc: Calc, row: number, col: number): string {
  const cell = getCell(sheet, row, col);
  if (!cell || (cell.value === undefined && cell.formula === undefined)) return "";
  const value = calc.value(sheetIndex, row, col);
  return formatValue(value, calc.format(sheetIndex, row, col))?.text.trim() ?? "";
}

/**
 * The text a copied cell puts on the clipboard: what it shows, except that a
 * number in General keeps up to fifteen significant digits (333.333333333333),
 * as the exam copies it. What a merged cell covers is left blank, so that a
 * hidden number does not end up in an answer.
 */
export function copiedText(sheet: Sheet, sheetIndex: number, calc: Calc, row: number, col: number): string {
  if (isCovered(sheet, row, col)) return "";
  const cell = getCell(sheet, row, col);
  const value = cell ? calc.value(sheetIndex, row, col) : null;
  if (typeof value === "number" && isGeneral(calc.format(sheetIndex, row, col))) {
    const exact = String(fifteen(value));
    // Very large and very small numbers keep the shown form, as 1.23E+20.
    if (!/e/i.test(exact)) return exact;
  }
  return shownText(sheet, sheetIndex, calc, row, col);
}

/** How wide a cell's text is, for sizing a column to its contents. */
export function shownWidth(sheet: Sheet, sheetIndex: number, calc: Calc, row: number, col: number, zoom: number): number {
  const cell = getCell(sheet, row, col);
  if (!cell || mergeAt(sheet, row, col)) return 0;
  const value = calc.value(sheetIndex, row, col);
  const text = formatValue(value, calc.format(sheetIndex, row, col))?.text ?? "";
  if (text === "") return 0;
  const indent = (cell.style?.indent ?? 0) * 8 * zoom;
  return textWidth(text, fontOf(cell.style ?? NO_STYLE, zoom)) + 2 * CELL_PADDING * zoom + indent + 3;
}
