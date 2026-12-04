/** Text to Columns: one column of text split across several. */
import type { CellRef, Range } from "./address";
import { getCell, setCellInput, setCellValue } from "./workbook";
import type { Sheet } from "./workbook";

export interface SplitOptions {
  mode: "delimited" | "fixed";
  tab: boolean;
  semicolon: boolean;
  comma: boolean;
  space: boolean;
  /** One more character to split at. */
  other: string;
  /** A run of delimiters counts as one. */
  consecutive: boolean;
  qualifier: '"' | "'" | "";
  /** For fixed widths: the character positions a new column starts at. */
  breaks: number[];
}

export const DEFAULT_SPLIT: SplitOptions = { mode: "delimited", tab: true, semicolon: false, comma: false, space: false, other: "", consecutive: false, qualifier: '"', breaks: [] };

export type ColumnFormat = "general" | "text" | "date" | "skip";

export function splitText(text: string, options: SplitOptions): string[] {
  if (options.mode === "fixed") {
    const cuts = [...new Set(options.breaks)].filter((at) => at > 0 && at < text.length).sort((a, b) => a - b);
    return [0, ...cuts].map((from, index) => text.slice(from, cuts[index] ?? text.length).trim());
  }
  const marks = new Set<string>();
  if (options.tab) marks.add("\t");
  if (options.semicolon) marks.add(";");
  if (options.comma) marks.add(",");
  if (options.space) marks.add(" ");
  if (options.other) marks.add(options.other[0]);
  if (marks.size === 0) return [text];
  const parts: string[] = [];
  let part = "";
  let quoted = false;
  let split = false;
  for (let at = 0; at < text.length; at += 1) {
    const char = text[at];
    if (options.qualifier && char === options.qualifier) {
      // A doubled qualifier inside quotes stands for itself.
      if (quoted && text[at + 1] === char) {
        part += char;
        at += 1;
      } else quoted = !quoted;
      split = false;
    } else if (!quoted && marks.has(char)) {
      if (!(options.consecutive && split)) parts.push(part);
      part = "";
      split = true;
    } else {
      part += char;
      split = false;
    }
  }
  parts.push(part);
  return parts;
}

/** The text a cell hands to Text to Columns. */
export function sourceText(sheet: Sheet, row: number, col: number): string {
  const value = getCell(sheet, row, col)?.value;
  return value === undefined ? "" : typeof value === "boolean" ? String(value).toUpperCase() : String(value);
}

/** Splits the first column of `source`, writing the pieces from `to` rightwards. */
export function textToColumns(sheet: Sheet, source: Range, options: SplitOptions, formats: ColumnFormat[], to: CellRef): Sheet {
  let out = sheet;
  for (let row = source.top; row <= source.bottom; row += 1) {
    const text = sourceText(sheet, row, source.left);
    if (text === "") continue;
    const target = to.row + (row - source.top);
    let col = to.col;
    splitText(text, options).forEach((piece, index) => {
      const format = formats[index] ?? "general";
      if (format === "skip" || col >= out.cols || target >= out.rows) return;
      out = format === "text" ? setCellValue(out, target, col, piece === "" ? undefined : piece) : setCellInput(out, target, col, piece);
      col += 1;
    });
  }
  return out;
}
