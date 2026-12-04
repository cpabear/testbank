/**
 * Measuring text, which a spreadsheet does constantly: to fit a number to its
 * column, to let long text run over the empty cells beside it, to size a
 * column to its contents.
 */
import { DEFAULT_FONT, DEFAULT_FONT_SIZE } from "../engine/workbook";
import type { CSSProperties } from "react";

import type { CellStyle, Run } from "../engine/workbook";

/** What each font name falls back to on a machine that does not have it. */
const STACKS: Record<string, string> = {
  Arial: "Arial, Helvetica, sans-serif",
  Calibri: "Calibri, Carlito, 'Segoe UI', Arial, sans-serif",
  Cambria: "Cambria, Caladea, Georgia, 'Times New Roman', serif",
  "Courier New": "'Courier New', Courier, monospace",
  Georgia: "Georgia, 'Times New Roman', serif",
  Tahoma: "Tahoma, Verdana, sans-serif",
  "Times New Roman": "'Times New Roman', Times, serif",
  "Trebuchet MS": "'Trebuchet MS', Tahoma, sans-serif",
  Verdana: "Verdana, Tahoma, sans-serif",
};

export const FONT_NAMES = Object.keys(STACKS);
export const FONT_SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48, 72];

export function fontStack(name: string | undefined): string {
  return STACKS[name ?? DEFAULT_FONT] ?? `'${name}', ${STACKS[DEFAULT_FONT]}`;
}

/** A cell's font size in CSS pixels at a zoom level. */
export function fontPixels(style: CellStyle, zoom: number): number {
  return ((style.size ?? DEFAULT_FONT_SIZE) * 4 * zoom) / 3;
}

/** How one run of a cell's text departs from the rest of it. */
export function runCss(run: Run, zoom: number): CSSProperties {
  const lines = [run.underline && "underline", run.strike && "line-through"].filter(Boolean).join(" ");
  const scale = run.script ? 0.7 : 1;
  return {
    fontWeight: run.bold ? 700 : undefined,
    fontStyle: run.italic ? "italic" : undefined,
    textDecorationLine: lines || undefined,
    color: run.color,
    fontFamily: run.font ? fontStack(run.font) : undefined,
    fontSize: run.size ? `${(((run.size * 4 * zoom) / 3) * scale).toFixed(2)}px` : run.script ? "0.7em" : undefined,
    verticalAlign: run.script,
  };
}

/** The CSS `font` shorthand for a cell. */
export function fontOf(style: CellStyle, zoom: number): string {
  const slant = style.italic ? "italic " : "";
  const weight = style.bold ? "bold " : "";
  return `${slant}${weight}${fontPixels(style, zoom).toFixed(2)}px ${fontStack(style.font)}`;
}

/** The height of one line of a cell's text, in CSS pixels. */
export function lineOf(style: CellStyle, zoom: number): number {
  return Math.round(fontPixels(style, zoom) * 1.2);
}

/** `fontOf` with the line height folded in, for an element's `font`. */
export function fontCss(style: CellStyle, zoom: number): string {
  const slant = style.italic ? "italic " : "";
  const weight = style.bold ? "bold " : "";
  return `${slant}${weight}${fontPixels(style, zoom).toFixed(2)}px/${lineOf(style, zoom)}px ${fontStack(style.font)}`;
}

let context: CanvasRenderingContext2D | null | undefined;
const widths = new Map<string, number>();
let currentFont = "";

function canvas(): CanvasRenderingContext2D | null {
  if (context === undefined) {
    context = typeof document === "undefined" ? null : document.createElement("canvas").getContext("2d");
  }
  return context;
}

export function textWidth(text: string, font: string): number {
  if (text === "") return 0;
  const key = `${font}\n${text}`;
  const known = widths.get(key);
  if (known !== undefined) return known;
  const draw = canvas();
  let width: number;
  if (!draw) {
    // No canvas (on the server): a rough guess from the font size.
    width = text.length * (parseFloat(/([\d.]+)px/.exec(font)?.[1] ?? "14") * 0.5);
  } else {
    if (currentFont !== font) {
      draw.font = font;
      currentFont = font;
    }
    width = draw.measureText(text).width;
  }
  if (widths.size > 20_000) widths.clear();
  widths.set(key, width);
  return width;
}

/** Forgets every measurement; fonts that finish loading change the answers. */
export function forgetWidths() {
  widths.clear();
  currentFont = "";
}

/** How many lines a piece of text takes when wrapped to a width. */
export function wrappedLines(text: string, font: string, width: number): number {
  let lines = 0;
  for (const paragraph of text.split("\n")) {
    let used = 0;
    lines += 1;
    for (const word of paragraph.split(/(\s+)/)) {
      const wide = textWidth(word, font);
      if (used > 0 && used + wide > width && word.trim() !== "") {
        lines += 1;
        used = 0;
      }
      if (wide > width) {
        // A word wider than the cell breaks wherever it has to.
        lines += Math.ceil(wide / width) - 1;
        used = wide % width;
      } else used += wide;
    }
  }
  return lines;
}
