import type { NumberFormat } from "./types";

const DEFAULT_FORMAT: NumberFormat = { style: "number" };

/** Half rounds away from zero, as a candidate would round by hand. */
function round(value: number, decimals: number): number {
  const scale = 10 ** decimals;
  const rounded = Math.round(Math.abs(value) * scale + 1e-9) / scale;
  return value < 0 && rounded !== 0 ? -rounded : rounded;
}

/** The most digits a numeric cell keeps, as in the exam: "1234567890" is 123,456,789. */
export const MAX_ENTRY_DIGITS = 9;

/** Cuts a number down to its first `max` digits, as the exam does with the number's text. */
function trimDigits(value: number, max: number): number {
  const text = String(value);
  if (text.length <= max) return value;
  let kept = "";
  let counted = 0;
  for (const char of text) {
    if (counted === max) break;
    kept += char;
    if (char !== "." && char !== "-") counted += 1;
  }
  return parseFloat(kept);
}

/**
 * Reads what was typed into a numeric cell the way the exam does: a pair of
 * parentheses makes it negative, everything but digits, "-" and "." is
 * dropped, and the number at the start of what is left is read ("$1,250" is
 * 1250, "1e5" is 15, "12-5" is 12). Text with no number in it is 0; only an
 * empty entry is no answer (null). At most nine digits are kept, and the
 * number is rounded to the cell's decimals.
 */
export function parseEntry(text: string, format: NumberFormat = DEFAULT_FORMAT): number | null {
  if (text.trim() === "") return null;
  let entry = text;
  const open = entry.indexOf("(");
  const close = entry.indexOf(")");
  if (open > -1 && close > open) entry = "-" + entry.replace(/[()]/g, "");
  const value = parseFloat(entry.replace(/[^0-9.-]/g, ""));
  if (Number.isNaN(value)) return 0;
  return round(trimDigits(value, MAX_ENTRY_DIGITS), format.decimals ?? 0);
}

/** A number as an accepted response shows it: grouped, negatives in parentheses. */
export function formatNumber(value: number, format: NumberFormat = DEFAULT_FORMAT): string {
  const decimals = format.decimals ?? 0;
  const rounded = round(value, decimals);
  const digits = Math.abs(rounded).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const amount = format.style === "currency" ? `$${digits}` : digits;
  return rounded < 0 ? `(${amount})` : amount;
}

/** The stored form of an accepted number. */
export function storeNumber(value: number): string {
  return String(value);
}
