/**
 * The number formats the Format Cells dialog offers, and how to tell which of
 * its categories a format code belongs to.
 */
import { FORMATS } from "../engine/format";

export const NUMBER_CATEGORIES = [
  "General",
  "Number",
  "Currency",
  "Accounting",
  "Date",
  "Time",
  "Percentage",
  "Fraction",
  "Scientific",
  "Text",
  "Special",
  "Custom",
] as const;
export type NumberCategory = (typeof NUMBER_CATEGORIES)[number];

export const ABOUT: Record<NumberCategory, string> = {
  General: "General cells have no particular number format.",
  Number: "Number shows ordinary numbers. Currency and Accounting are meant for amounts of money.",
  Currency: "Currency shows amounts of money. Accounting lines up the currency signs and decimal points in a column.",
  Accounting: "Accounting lines up the currency signs and the decimal points in a column.",
  Date: "Date shows a date-and-time serial number as a date.",
  Time: "Time shows a date-and-time serial number as a time of day.",
  Percentage: "Percentage multiplies the cell's value by 100 and shows it with a percent sign.",
  Fraction: "Fraction shows the part after the decimal point as a fraction.",
  Scientific: "Scientific shows a number as a figure times a power of ten.",
  Text: "Text cells show exactly what is typed, even when it is a number.",
  Special: "Special formats suit lists and databases: postal codes, phone numbers and the like.",
  Custom: "Type a format code, or start from one of the codes in the list.",
};

/** 3/14/2001 1:30 PM, the moment the date and time lists are spelled with. */
export const SAMPLE_SERIAL = 36964.5625;

export const DATE_CODES = [
  "m/d/yyyy",
  "dddd, mmmm d, yyyy",
  "m/d",
  "m/d/yy",
  "mm/dd/yy",
  "d-mmm",
  "d-mmm-yy",
  "mmm-yy",
  "mmmm-yy",
  "mmmm d, yyyy",
  "m/d/yy h:mm AM/PM",
  "m/d/yy h:mm",
  "mmmmm",
  "mmmmm-yy",
  "d-mmm-yyyy",
];

export const TIME_CODES = ["h:mm:ss AM/PM", "h:mm", "h:mm AM/PM", "h:mm:ss", "mm:ss.0", "[h]:mm:ss"];

export const FRACTIONS: { label: string; code: string }[] = [
  { label: "Up to one digit (1/4)", code: "# ?/?" },
  { label: "Up to two digits (21/25)", code: "# ??/??" },
  { label: "Up to three digits (312/943)", code: "# ???/???" },
  { label: "As halves (1/2)", code: "# ?/2" },
  { label: "As quarters (2/4)", code: "# ?/4" },
  { label: "As eighths (4/8)", code: "# ?/8" },
  { label: "As sixteenths (8/16)", code: "# ??/16" },
  { label: "As tenths (3/10)", code: "# ?/10" },
  { label: "As hundredths (30/100)", code: "# ??/100" },
];

export const SPECIALS: { label: string; code: string }[] = [
  { label: "Zip Code", code: "00000" },
  { label: "Zip Code + 4", code: "00000-0000" },
  { label: "Phone Number", code: "[<=9999999]###-####;(###) ###-####" },
  { label: "Social Security Number", code: "000-00-0000" },
];

export const SYMBOLS: { label: string; sign: string }[] = [
  { label: "None", sign: "" },
  { label: "$ English (United States)", sign: "$" },
  { label: "€ Euro", sign: "€" },
  { label: "£ English (United Kingdom)", sign: "£" },
  { label: "¥ Japanese", sign: "¥" },
];

export const CUSTOM_CODES = [
  "General",
  "0",
  "0.00",
  "#,##0",
  "#,##0.00",
  "#,##0_);(#,##0)",
  "#,##0_);[Red](#,##0)",
  "#,##0.00_);(#,##0.00)",
  "#,##0.00_);[Red](#,##0.00)",
  "$#,##0_);($#,##0)",
  "$#,##0.00_);[Red]($#,##0.00)",
  "0%",
  "0.00%",
  "0.00E+00",
  "# ?/?",
  "# ??/??",
  ...DATE_CODES.slice(0, 2),
  "d-mmm-yy",
  "h:mm AM/PM",
  "h:mm:ss",
  "[h]:mm:ss",
  FORMATS.accounting,
  "@",
];

const body = (decimals: number, grouped: boolean) => `${grouped ? "#,##0" : "0"}${decimals > 0 ? `.${"0".repeat(decimals)}` : ""}`;

/** A number or currency format; `negative` picks one of the four ways to show a loss. */
export function numberCode(decimals: number, grouped: boolean, negative: number, sign = ""): string {
  const digits = sign + body(decimals, grouped);
  return [digits, `${digits};[Red]${digits}`, `${digits}_);(${digits})`, `${digits}_);[Red](${digits})`][negative] ?? digits;
}

export function accountingCode(decimals: number, sign: string): string {
  const digits = body(decimals, true);
  return `_(${sign}* ${digits}_);_(${sign}* (${digits});_(${sign}* "-"??_);_(@_)`;
}

export const percentCode = (decimals: number) => `${body(decimals, false)}%`;
export const scientificCode = (decimals: number) => `${body(decimals, false)}E+00`;

export function decimalsOf(code: string | undefined): number {
  const match = /\.(0+)/.exec((code ?? "").split(";")[0]);
  return match ? match[1].length : 0;
}

export function negativeOf(code: string | undefined): number {
  const text = code ?? "";
  if (text.includes("[Red](")) return 3;
  if (/\);\(/.test(text) || /_\);\S*\(/.test(text)) return 2;
  return text.includes("[Red]") ? 1 : 0;
}

export function signOf(code: string | undefined): string {
  return SYMBOLS.find((each) => each.sign !== "" && (code ?? "").includes(each.sign))?.sign ?? "";
}

export function categoryOf(code: string | undefined): NumberCategory {
  if (code === undefined || /^general$/i.test(code)) return "General";
  if (code === "@") return "Text";
  if (DATE_CODES.includes(code)) return "Date";
  if (TIME_CODES.includes(code)) return "Time";
  if (SPECIALS.some((each) => each.code === code)) return "Special";
  if (FRACTIONS.some((each) => each.code === code)) return "Fraction";
  if (code.startsWith("_(")) return "Accounting";
  const first = code.split(";")[0];
  if (/^(#,##)?0(\.0+)?%$/.test(first)) return "Percentage";
  if (/^0(\.0+)?E\+00$/.test(first)) return "Scientific";
  if (/^[$€£¥](#,##)?0(\.0+)?(_\))?$/.test(first)) return "Currency";
  if (/^(#,##)?0(\.0+)?(_\))?$/.test(first)) return "Number";
  return "Custom";
}
