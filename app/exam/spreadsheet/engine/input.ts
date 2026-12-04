/**
 * Reading what a person types into a cell: "50%" is a number shown as a
 * percentage, "1/2/2024" is a date, "(500)" is negative, and so on.
 */
import { daysInMonth, monthNumber, serialOf } from "./dates";

export interface ParsedInput {
  value: number | string | boolean | null;
  /** The number format the entry implies, when it implies one. */
  format?: string;
}

const PLAIN = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
const GROUPED = /^\d{1,3}(?:,\d{3})+(?:\.\d*)?$/;

function parseNumber(text: string): ParsedInput | null {
  let rest = text;
  let negative = false;
  let currency = false;
  let percent = false;

  const bracketed = /^\((.+)\)$/.exec(rest);
  if (bracketed) {
    negative = true;
    rest = bracketed[1].trim();
  }
  for (let turn = 0; turn < 2; turn += 1) {
    if (rest.startsWith("-")) {
      if (negative) return null;
      negative = true;
      rest = rest.slice(1).trim();
    } else if (rest.startsWith("+") && turn === 0) {
      rest = rest.slice(1).trim();
    }
    if (rest.startsWith("$") && !currency) {
      currency = true;
      rest = rest.slice(1).trim();
    } else break;
  }
  if (rest.endsWith("%")) {
    percent = true;
    rest = rest.slice(0, -1).trim();
  }
  if (currency && percent) return null;

  const grouped = GROUPED.test(rest);
  if (!grouped && !PLAIN.test(rest)) return null;
  let value = Number(rest.replace(/,/g, ""));
  if (!Number.isFinite(value)) return null;
  const scientific = /e/i.test(rest);
  const decimals = scientific ? 0 : (rest.split(".")[1] ?? "").length;
  if (percent) value /= 100;
  if (negative) value = -value;

  let format: string | undefined;
  if (currency) format = decimals > 0 ? "$#,##0.00" : "$#,##0";
  else if (percent) format = decimals > 0 ? "0.00%" : "0%";
  else if (grouped) format = decimals > 0 ? "#,##0.00" : "#,##0";
  else if (scientific) format = "0.00E+00";
  return { value, format };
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

function parseDate(text: string, thisYear: number): ParsedInput | null {
  let match = /^(\d{1,2})[/-](\d{1,2})[/-](\d{2}|\d{4})$/.exec(text);
  if (match) {
    const serial = dateSerial(fullYear(match[3]), Number(match[1]), Number(match[2]));
    return serial === null ? null : { value: serial, format: "m/d/yyyy" };
  }
  match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text);
  if (match) {
    const serial = dateSerial(Number(match[1]), Number(match[2]), Number(match[3]));
    return serial === null ? null : { value: serial, format: "m/d/yyyy" };
  }
  match = /^(\d{1,2})\/(\d{1,2})$/.exec(text);
  if (match) {
    const serial = dateSerial(thisYear, Number(match[1]), Number(match[2]));
    return serial === null ? null : { value: serial, format: "d-mmm" };
  }
  match = /^([A-Za-z]{3,9})\.? (\d{1,2}),? (\d{4})$/.exec(text);
  if (match && monthNumber(match[1])) {
    const serial = dateSerial(Number(match[3]), monthNumber(match[1]), Number(match[2]));
    return serial === null ? null : { value: serial, format: "d-mmm-yy" };
  }
  match = /^(\d{1,2})[- ]([A-Za-z]{3,9})[- ](\d{2}|\d{4})$/.exec(text);
  if (match && monthNumber(match[2])) {
    const serial = dateSerial(fullYear(match[3]), monthNumber(match[2]), Number(match[1]));
    return serial === null ? null : { value: serial, format: "d-mmm-yy" };
  }
  return null;
}

function parseTime(text: string): ParsedInput | null {
  const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*([AaPp])\.?[Mm]?\.?)?$/.exec(text);
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const second = Number(match[3] ?? 0);
  const half = match[4]?.toLowerCase();
  if (minute > 59 || second > 59) return null;
  if (half) {
    if (hour < 1 || hour > 12) return null;
    hour = (hour % 12) + (half === "p" ? 12 : 0);
  } else if (hour > 23) return null;
  const clock = match[3] === undefined ? "h:mm" : "h:mm:ss";
  return {
    value: (hour * 3600 + minute * 60 + second) / 86_400,
    format: half ? `${clock} AM/PM` : clock,
  };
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

  const mixed = /^(\d+) (\d+)\/(\d+)$/.exec(entry);
  if (mixed && Number(mixed[3]) !== 0) {
    const value = Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
    return { value, format: mixed[3].length > 1 ? "# ??/??" : "# ?/?" };
  }

  const date = parseDate(entry, thisYear);
  if (date) return date;
  const time = parseTime(entry);
  if (time) return time;

  const space = entry.indexOf(" ");
  if (space > 0) {
    const day = parseDate(entry.slice(0, space), thisYear);
    const clock = day && parseTime(entry.slice(space + 1).trim());
    if (day && clock) {
      return {
        value: (day.value as number) + (clock.value as number),
        format: `m/d/yyyy ${clock.format}`,
      };
    }
  }
  return { value: text };
}

/** The number a piece of text stands for, or null when it is just text. */
export function numberFromText(text: string): number | null {
  const parsed = parseInput(text.trim());
  return typeof parsed.value === "number" ? parsed.value : null;
}
