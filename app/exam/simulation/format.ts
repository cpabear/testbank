import type { NumberFormat } from "./types";

const DEFAULT_FORMAT: NumberFormat = { style: "number" };

/** Half rounds away from zero, as a candidate would round by hand. */
function round(value: number, decimals: number): number {
  const scale = 10 ** decimals;
  const rounded = Math.round(Math.abs(value) * scale + 1e-9) / scale;
  return value < 0 && rounded !== 0 ? -rounded : rounded;
}

/**
 * Reads what was typed into a numeric cell. Anything that is not part of a
 * number is ignored, so "$1,250" and "1250 dollars" are both 1250. A leading
 * minus sign or a pair of parentheses makes the number negative. Returns null
 * when there is no digit to read.
 */
export function parseEntry(text: string, format: NumberFormat = DEFAULT_FORMAT): number | null {
  const trimmed = text.trim();
  const negative = /^[^0-9.]*-/.test(trimmed) || /^\(.*\)$/.test(trimmed);
  let digits = "";
  let point = false;
  for (const char of trimmed) {
    if (char >= "0" && char <= "9") digits += char;
    else if (char === "." && !point) {
      digits += ".";
      point = true;
    }
  }
  if (!/[0-9]/.test(digits)) return null;
  const value = Number(digits);
  if (!Number.isFinite(value)) return null;
  return round(negative ? -value : value, format.decimals ?? 0);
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
