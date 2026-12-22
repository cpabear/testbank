/**
 * Reading what a person types into a cell: "50%" is a number shown as a
 * percentage, "1/2/2024" is a date, "(500)" is negative, and so on.
 *
 * The rules follow the exam's spreadsheet, which reads less than desktop
 * spreadsheets do: "1/2" and "1 1/2" stay text, "Jan 2" is a date with no
 * format of its own, and "12:30 PM" is shown on a 24-hour clock.
 */
import { daysInMonth, monthNumber, serialOf } from "./dates";

export interface ParsedInput {
  value: number | string | boolean | null;
  /** The number format the entry implies, when it implies one. */
  format?: string;
}

const PLAIN = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
const GROUPED = /^\d{1,3}(?:,\d{3})+(?:\.\d*)?$/;

/** The exam's currency formats: bracketed negatives, in black. */
export const CURRENCY_WHOLE = "$#,##0;($#,##0)";
export const CURRENCY_CENTS = "$#,##0.00;($#,##0.00)";

interface Digits {
  value: number;
  decimals: number;
  grouped: boolean;
  scientific: boolean;
}

/** An unsigned number, with or without thousands separators. */
function digits(text: string): Digits | null {
  const grouped = GROUPED.test(text);
  if (!grouped && !PLAIN.test(text)) return null;
  const value = Number(text.replace(/,/g, ""));
  if (!Number.isFinite(value)) return null;
  const scientific = /e/i.test(text);
  const decimals = scientific ? 0 : (text.split(".")[1] ?? "").length;
  return { value, decimals, grouped, scientific };
}

/** A number with an optional sign. */
function signed(text: string): Digits | null {
  const sign = text[0] === "-" ? -1 : 1;
  const rest = text[0] === "-" || text[0] === "+" ? text.slice(1) : text;
  const read = digits(rest);
  return read && { ...read, value: sign * read.value };
}

/**
 * What a cell with a percent format of its own makes of an entry before the
 * usual rules, or null when they apply. As in the exam, "1/2" is one half with
 * or without a % after it, going by the whole number that starts each side of
 * the slash (so "2 1/2" is 2 over 2), and an amount in brackets stays text.
 */
export function parseInPercentCell(text: string): number | string | null {
  const entry = text.trim();
  if (/^\(.*\)$/.test(entry)) return text;
  const sides = entry.split("/");
  if (sides.length < 2 || !/^\d/.test(entry)) return null;
  const value = parseInt(sides[0], 10) / parseInt(sides[1], 10);
  return Number.isFinite(value) ? value : null;
}

function parseNumber(text: string): ParsedInput | null {
  // A bracketed amount is negative: "(500)", "($500)", "(5%)". It takes no
  // format, except that thousands separators are kept: "(1,234)" and
  // "($1,234)" show as -1,234.
  const bracketed = /^\((.+)\)$/.exec(text);
  if (bracketed) {
    const inside = bracketed[1].trim();
    const inner = parseNumber(inside);
    if (!inner || typeof inner.value !== "number" || /^\(/.test(inside)) return null;
    const value = -Math.abs(inner.value);
    const grouped = /^\$?\s*\d{1,3}(?:,\d{3})+(?:\.\d*)?$/.exec(inside);
    if (!grouped) return { value };
    return { value, format: /\.\d/.test(inside) ? "#,##0.00" : "#,##0" };
  }

  if (text.startsWith("$")) {
    const read = signed(text.slice(1).trim());
    if (!read) return null;
    return { value: read.value, format: read.decimals > 0 ? CURRENCY_CENTS : CURRENCY_WHOLE };
  }

  if (text.endsWith("%")) {
    const read = signed(text.slice(0, -1).trim());
    // As without the %, a sign before thousands separators makes a formula.
    if (!read || (read.grouped && /^[+-]/.test(text))) return null;
    return { value: read.value / 100, format: read.decimals > 0 ? "0.00%" : "0%" };
  }

  // A sign is only taken before plain digits; "-1,000" is read as a formula.
  const read = /^[+-]/.test(text) ? signed(text) : digits(text);
  if (!read || (read.grouped && /^[+-]/.test(text))) return null;
  let format: string | undefined;
  if (read.grouped) format = read.decimals > 0 ? "#,##0.00" : "#,##0";
  else if (read.scientific) format = "0.00E+00";
  return format ? { value: read.value, format } : { value: read.value };
}

function fullYear(text: string): number {
  const year = Number(text);
  if (text.length > 2) return year;
  return year < 30 ? 2000 + year : 1900 + year;
}

function dateSerial(year: number, month: number, day: number): number | null {
  if (year < 1900 || year > 9999 || month < 1 || month > 12) return null;
  if (day < 1 || day > daysInMonth(year, month)) return null;
  return serialOf(year, month, day);
}

/** A three-letter month name: "Jan", "sep". */
function shortMonth(text: string): number {
  return text.length === 3 ? monthNumber(text) : 0;
}

function parseDate(text: string, thisYear: number): ParsedInput | null {
  // Month, day and year: 3/15/2026, 1-2-26.
  let match = /^(\d{1,2})([/-])(\d{1,2})\2(\d{2}|\d{4})$/.exec(text);
  if (match) {
    const serial = dateSerial(fullYear(match[4]), Number(match[1]), Number(match[3]));
    return serial === null ? null : { value: serial, format: "m/d/yyyy" };
  }
  // Day, short month and two-digit year: 15-Mar-26 is 3/15/2026. With all
  // four digits of the year, "15-Mar-2026" stays text, as in the exam.
  match = /^(\d{1,2})-([A-Za-z]{3})-(\d{2})$/.exec(text);
  if (match && shortMonth(match[2])) {
    const serial = dateSerial(fullYear(match[3]), shortMonth(match[2]), Number(match[1]));
    return serial === null ? null : { value: serial, format: "m/d/yyyy" };
  }
  // Year first: 2026/1/2, 2026-01-02.
  match = /^(\d{4})([/-])(\d{1,2})\2(\d{1,2})$/.exec(text);
  if (match) {
    const serial = dateSerial(Number(match[1]), Number(match[3]), Number(match[4]));
    return serial === null ? null : { value: serial, format: "m/d/yyyy" };
  }
  // "Jan 2026" is the first of that month; "Jan 2" is a day this year, left
  // unformatted; a number that cannot be a day is a year: "Feb 30" is 1930.
  match = /^([A-Za-z]{3}) (\d{1,4})$/.exec(text);
  if (match && shortMonth(match[1])) {
    const month = shortMonth(match[1]);
    const number = match[2];
    if (number.length <= 2) {
      const day = dateSerial(thisYear, month, Number(number));
      if (day !== null) return { value: day };
    }
    if (number.length === 3) return null;
    const first = dateSerial(fullYear(number), month, 1);
    return first === null ? null : { value: first, format: "mmm yyyy" };
  }
  return null;
}

function parseTime(text: string): ParsedInput | null {
  const match = /^(\d{1,4}):(\d{1,2})(?::(\d{1,2}))?(?:\s*([AaPp])\.?[Mm]\.?)?$/.exec(text);
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const second = Number(match[3] ?? 0);
  const half = match[4]?.toLowerCase();
  if (minute > 59 || second > 59) return null;
  if (half) {
    if (hour > 12) return null;
    hour = (hour % 12) + (half === "p" ? 12 : 0);
  }
  // Hours past a day carry into days: "25:00" is a day and an hour.
  const value = (hour * 3600 + minute * 60 + second) / 86_400;
  if (match[3] === undefined) return { value, format: "h:mm" };
  return { value, format: half ? "h:mm:ss AM/PM" : "h:mm:ss" };
}

/** What a typed entry means. Formulas are not handled here. */
export function parseInput(text: string, thisYear = new Date().getFullYear()): ParsedInput {
  if (text === "") return { value: null };
  if (text.startsWith("'")) return { value: text.length > 1 ? text.slice(1) : null };
  const entry = text.trim();
  if (entry === "") return { value: text };
  if (/^true$/i.test(entry)) return { value: true };
  if (/^false$/i.test(entry)) return { value: false };

  const number = parseNumber(entry);
  if (number) return number;
  const date = parseDate(entry, thisYear);
  if (date) return date;
  const time = parseTime(entry);
  if (time) return time;

  // A date and a 24-hour time: "3/15/26 12:30".
  const space = entry.indexOf(" ");
  if (space > 0) {
    const day = parseDate(entry.slice(0, space), thisYear);
    const rest = entry.slice(space + 1).trim();
    const clock = day?.format === "m/d/yyyy" && !/[AaPp]/.test(rest) ? parseTime(rest) : null;
    if (day && clock) {
      return {
        value: (day.value as number) + (clock.value as number),
        format: `m/d/yyyy ${clock.format}`,
      };
    }
  }
  return { value: text };
}

/**
 * Whether a typed entry is taken as a formula though it has no "=": the exam
 * reads a leading sign that is not part of a plain number that way, so "-A1"
 * is a reference, "-abc" a name and "-1,234" an error.
 */
export function signedFormula(text: string): boolean {
  return /^[+-]./.test(text) && typeof parseInput(text).value !== "number";
}

/** The number a piece of text stands for, or null when it is just text. */
export function numberFromText(text: string): number | null {
  const parsed = parseInput(text.trim());
  return typeof parsed.value === "number" ? parsed.value : null;
}
