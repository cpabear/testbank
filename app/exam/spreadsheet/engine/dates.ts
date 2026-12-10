/**
 * Dates are stored the way spreadsheets store them: a count of days, with the
 * time of day as the fraction. Day 1 is 31 December 1899, so every date from
 * March 1900 onward has the serial number other spreadsheets give it.
 */

const DAY_MS = 86_400_000;
/** The serial number of 1 January 1970. */
const UNIX_EPOCH = 25_569;
/** One past the last day of the year 9999. */
export const MAX_SERIAL = 2_958_466;

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export interface DateParts {
  year: number;
  /** 1 to 12. */
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  /** 0 is Sunday. */
  weekday: number;
}

/** The serial of a calendar day. Months and days out of range roll over. */
export function serialOf(year: number, month: number, day: number): number {
  // The month is settled on its first day, in year 2000 so that years below
  // 100 are not read as 19xx; the days are counted on from there, so that
  // February 31 of 2026 is March 3 and day 0 of March is the end of February.
  const date = new Date(Date.UTC(2000, month - 1, 1));
  date.setUTCFullYear(date.getUTCFullYear() - 2000 + year);
  return date.getTime() / DAY_MS + UNIX_EPOCH + day - 1;
}

export function partsOf(serial: number): DateParts {
  // Whole seconds, so 0.999999 of a day does not read as 23:59:60.
  const seconds = Math.round(serial * 86_400);
  const days = Math.floor(seconds / 86_400);
  const rest = seconds - days * 86_400;
  const date = new Date((days - UNIX_EPOCH) * DAY_MS);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    hour: Math.floor(rest / 3600),
    minute: Math.floor((rest % 3600) / 60),
    second: rest % 60,
    weekday: date.getUTCDay(),
  };
}

export function isDateSerial(serial: number): boolean {
  return serial >= 0 && serial < MAX_SERIAL;
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function isLeapYear(year: number): boolean {
  return daysInMonth(year, 2) === 29;
}

/** The serial of a moment on the reader's own clock. */
export function serialOfLocal(date: Date): number {
  const day = serialOf(date.getFullYear(), date.getMonth() + 1, date.getDate());
  const seconds = date.getHours() * 3600 + date.getMinutes() * 60 + date.getSeconds();
  return day + seconds / 86_400;
}

/** 1 to 12 for "jan", "January" and the like; 0 for anything else. */
export function monthNumber(name: string): number {
  const wanted = name.toLowerCase();
  if (wanted.length < 3) return 0;
  return MONTH_NAMES.findIndex((month) => month.toLowerCase().startsWith(wanted)) + 1;
}
