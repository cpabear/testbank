/**
 * Number formats. A format is a code such as "#,##0.00", "0%" or "m/d/yyyy",
 * read here from scratch: up to four sections separated by semicolons (positive,
 * negative, zero, text), digit placeholders, literals, and date and time parts.
 */
import { DAY_NAMES, MONTH_NAMES, isDateSerial, partsOf } from "./dates";
import { CellError, numberText, roundTo } from "./values";
import type { Scalar } from "./values";

export const FORMATS = {
  general: "General",
  number: "0.00",
  currency: "$#,##0.00",
  accounting: '_($* #,##0.00_);_($* (#,##0.00);_($* "-"??_);_(@_)',
  comma: '_(* #,##0.00_);_(* (#,##0.00);_(* "-"??_);_(@_)',
  shortDate: "m/d/yyyy",
  longDate: "dddd, mmmm dd, yyyy",
  time: "h:mm:ss AM/PM",
  percent: "0.00%",
  percentWhole: "0%",
  fraction: "# ?/?",
  scientific: "0.00E+00",
  text: "@",
} as const;

export interface Formatted {
  text: string;
  /** Set when the format names a color, as "[Red]" does. */
  color?: string;
  /**
   * Set when the format pushes its two halves to the edges of the cell, as the
   * accounting formats do with the currency sign. `text` joins the halves.
   */
  spread?: [string, string];
}

// ---- Reading a format code ----------------------------------------------

type Part =
  | { kind: "literal"; text: string }
  | { kind: "digit"; mark: "0" | "#" | "?" }
  | { kind: "point" }
  | { kind: "comma" }
  | { kind: "percent" }
  | { kind: "exponent"; plus: boolean }
  /** `fixed` is a denominator the code spells out, as "# ?/8" does. */
  | { kind: "slash"; fixed?: number }
  | { kind: "fill" }
  | { kind: "text" }
  | { kind: "general" }
  /** `elapsed` counts on past a day's worth, as "[h]" does. */
  | { kind: "date"; unit: string; elapsed?: boolean }
  | { kind: "ampm"; short: boolean };

interface Section {
  parts: Part[];
  color?: string;
  /** A test, such as "[<=9999999]", that picks the section. */
  when?: { op: string; value: number };
  isDate: boolean;
  hasDigits: boolean;
}

const COLORS: Record<string, string> = {
  black: "#000000",
  blue: "#0000ff",
  cyan: "#00a0a0",
  green: "#008000",
  magenta: "#c000c0",
  red: "#ff0000",
  white: "#ffffff",
  yellow: "#b08a00",
};

function readSection(code: string): Section {
  const parts: Part[] = [];
  let color: string | undefined;
  let when: Section["when"];
  let index = 0;
  const literal = (text: string) => {
    const last = parts[parts.length - 1];
    if (last?.kind === "literal") last.text += text;
    else parts.push({ kind: "literal", text });
  };
  while (index < code.length) {
    const char = code[index];
    const rest = code.slice(index);
    let match: RegExpExecArray | null;
    if (char === '"') {
      const end = code.indexOf('"', index + 1);
      literal(code.slice(index + 1, end < 0 ? code.length : end));
      index = end < 0 ? code.length : end + 1;
    } else if (char === "\\") {
      literal(code[index + 1] ?? "");
      index += 2;
    } else if (char === "_") {
      literal(" ");
      index += 2;
    } else if (char === "*") {
      parts.push({ kind: "fill" });
      index += 2;
    } else if (char === "[") {
      const end = code.indexOf("]", index);
      const name = code.slice(index + 1, end < 0 ? code.length : end).toLowerCase();
      const test = /^(<=|>=|<>|<|>|=)\s*(-?\d+(?:\.\d+)?)$/.exec(name);
      if (COLORS[name]) color = COLORS[name];
      else if (/^(h+|m+|s+)$/.test(name)) parts.push({ kind: "date", unit: name, elapsed: true });
      else if (test) when = { op: test[1], value: Number(test[2]) };
      index = end < 0 ? code.length : end + 1;
    } else if ((match = /^General/i.exec(rest))) {
      parts.push({ kind: "general" });
      index += match[0].length;
    } else if ((match = /^(AM\/PM|A\/P)/i.exec(rest))) {
      parts.push({ kind: "ampm", short: match[0].length === 3 });
      index += match[0].length;
    } else if ((match = /^E([+-])(?=[0#?])/i.exec(rest))) {
      parts.push({ kind: "exponent", plus: match[1] === "+" });
      index += 2;
    } else if ((match = /^(y+|m+|d+|h+|s+)/i.exec(rest))) {
      parts.push({ kind: "date", unit: match[0].toLowerCase() });
      index += match[0].length;
    } else if (char === "0" || char === "#" || char === "?") {
      parts.push({ kind: "digit", mark: char });
      index += 1;
    } else if (char === ".") {
      parts.push({ kind: "point" });
      index += 1;
    } else if (char === ",") {
      parts.push({ kind: "comma" });
      index += 1;
    } else if (char === "%") {
      parts.push({ kind: "percent" });
      index += 1;
    } else if (char === "/") {
      const fixed = /^\/([1-9]\d*)/.exec(rest);
      parts.push(fixed ? { kind: "slash", fixed: Number(fixed[1]) } : { kind: "slash" });
      index += fixed ? fixed[0].length : 1;
    } else if (char === "@") {
      parts.push({ kind: "text" });
      index += 1;
    } else {
      literal(char);
      index += 1;
    }
  }
  const isDate = parts.some((part) => part.kind === "date" || part.kind === "ampm");
  const hasDigits = parts.some((part) => part.kind === "digit");
  return { parts, color, when, isDate, hasDigits };
}

function splitSections(code: string): string[] {
  const sections: string[] = [];
  let current = "";
  let quoted = false;
  for (let index = 0; index < code.length; index += 1) {
    const char = code[index];
    if (char === '"') quoted = !quoted;
    if (char === "\\" && !quoted) {
      current += char + (code[index + 1] ?? "");
      index += 1;
    } else if (char === ";" && !quoted) {
      sections.push(current);
      current = "";
    } else current += char;
  }
  sections.push(current);
  return sections;
}

const read = new Map<string, Section[]>();

function sectionsOf(code: string): Section[] {
  let sections = read.get(code);
  if (!sections) {
    sections = splitSections(code).map(readSection);
    if (read.size > 500) read.clear();
    read.set(code, sections);
  }
  return sections;
}

export function isGeneral(code: string | undefined): boolean {
  return code === undefined || code === "" || /^general$/i.test(code);
}

export function isDateFormat(code: string | undefined): boolean {
  return !isGeneral(code) && sectionsOf(code!)[0].isDate;
}

export function isPercentFormat(code: string | undefined): boolean {
  return !isGeneral(code) && sectionsOf(code!)[0].parts.some((part) => part.kind === "percent");
}

export function isTextFormat(code: string | undefined): boolean {
  return code === "@";
}

// ---- General ------------------------------------------------------------

function trimZeros(text: string): string {
  return text.includes(".") ? text.replace(/\.?0+$/, "") : text;
}

function scientific(size: number, decimals: number, plus = true, exponentDigits = 2): string {
  let exponent = size === 0 ? 0 : Math.floor(Math.log10(size));
  let mantissa = size === 0 ? 0 : roundTo(size / 10 ** exponent, decimals);
  if (mantissa >= 10) {
    mantissa = roundTo(mantissa / 10, decimals);
    exponent += 1;
  } else if (mantissa !== 0 && mantissa < 1) {
    mantissa = roundTo(mantissa * 10, decimals);
    exponent -= 1;
  }
  const sign = exponent < 0 ? "-" : plus ? "+" : "";
  return `${mantissa.toFixed(decimals)}E${sign}${String(Math.abs(exponent)).padStart(exponentDigits, "0")}`;
}

/**
 * A number in the General format: as many digits as fit, switching to
 * scientific notation when that keeps more of the number. `fits` says whether
 * a piece of text fits the cell; without it, eleven characters is the limit.
 * Returns null when nothing fits.
 */
export function formatGeneral(value: number, fits?: (text: string) => boolean): string | null {
  if (value === 0) return "0";
  const sign = value < 0 ? "-" : "";
  const size = Math.abs(value);
  const ok = (text: string) => !fits || fits(sign + text);

  const shortest = (): string | null => {
    for (let decimals = 5; decimals >= 0; decimals -= 1) {
      const [mantissa, exponent] = scientific(size, decimals).split("E");
      const text = `${trimZeros(mantissa)}E${exponent}`;
      if (ok(text)) return text;
    }
    return null;
  };
  const withSign = (text: string | null) => (text === null ? null : sign + text);

  if (size >= 1e11 || size < 1e-9) return withSign(shortest());

  const wholeDigits = size < 1 ? 1 : String(Math.floor(size)).length;
  let plain: string | null = null;
  for (let decimals = Math.max(0, 10 - wholeDigits); decimals >= 0; decimals -= 1) {
    const text = trimZeros(roundTo(size, decimals).toFixed(decimals));
    if (ok(text)) {
      plain = text;
      break;
    }
  }
  if (plain === null) return withSign(shortest());
  if (size >= 1) return sign + plain;

  // A small number: 0.000012 keeps two digits where 1.23E-05 keeps three.
  const exact = Number(plain) === Number(size.toPrecision(10));
  if (exact) return sign + plain;
  const kept = plain.replace(/^0\.0*/, "").length;
  const compact = shortest();
  const compactKept = compact ? compact.split("E")[0].replace(".", "").length : 0;
  return sign + (compact && compactKept > kept ? compact : plain);
}

// ---- Numbers ------------------------------------------------------------

function group(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function isDigit(part: Part | undefined): part is { kind: "digit"; mark: "0" | "#" | "?" } {
  return part?.kind === "digit";
}

/** Lays digits into placeholders from the right; the leftmost takes the rest. */
function fillWhole(parts: Part[], digits: string, grouped: boolean): string {
  const marks = parts.filter(isDigit).length;
  let remaining = digits;
  let seen = 0;
  let placed = 0;
  let out = "";
  const put = (text: string) => {
    for (let index = text.length - 1; index >= 0; index -= 1) {
      if (grouped && placed > 0 && placed % 3 === 0) out = "," + out;
      out = text[index] + out;
      placed += 1;
    }
  };
  for (let index = parts.length - 1; index >= 0; index -= 1) {
    const part = parts[index];
    if (part.kind === "literal") out = part.text + out;
    if (!isDigit(part)) continue;
    seen += 1;
    if (seen === marks) {
      if (remaining !== "") put(remaining);
      else if (part.mark === "0") put("0");
      else if (part.mark === "?") out = " " + out;
      remaining = "";
    } else if (remaining !== "") {
      put(remaining[remaining.length - 1]);
      remaining = remaining.slice(0, -1);
    } else if (part.mark === "0") put("0");
    else if (part.mark === "?") out = " " + out;
  }
  return out;
}

function fillDecimals(parts: Part[], digits: string): string {
  let out = "";
  let position = 0;
  // Trailing zeros that only "#" asks for are dropped; "?" keeps their width.
  const lastNeeded = digits.replace(/0+$/, "").length;
  for (const part of parts) {
    if (part.kind === "literal") out += part.text;
    if (!isDigit(part)) continue;
    const digit = digits[position] ?? "0";
    if (position < lastNeeded || part.mark === "0") out += digit;
    else if (part.mark === "?") out += " ";
    position += 1;
  }
  return out;
}

function bestFraction(value: number, maxDenominator: number): [number, number] {
  let best: [number, number] = [0, 1];
  let error = Infinity;
  for (let denominator = 1; denominator <= maxDenominator; denominator += 1) {
    const numerator = Math.round(value * denominator);
    const miss = Math.abs(value - numerator / denominator);
    if (miss < error - 1e-12) {
      best = [numerator, denominator];
      error = miss;
    }
  }
  return best;
}

function formatFraction(parts: Part[], size: number, grouped: boolean): string {
  const slash = parts.findIndex((part) => part.kind === "slash");
  let bottomEnd = slash + 1;
  while (isDigit(parts[bottomEnd])) bottomEnd += 1;
  let topStart = slash;
  while (isDigit(parts[topStart - 1])) topStart -= 1;
  const bottomMarks = bottomEnd - slash - 1;
  const topMarks = slash - topStart;
  const head = parts.slice(0, topStart);
  const mixed = head.some(isDigit);

  const whole = mixed ? Math.floor(size) : 0;
  const fixed = (parts[slash] as { fixed?: number }).fixed;
  let [top, bottom] = fixed
    ? [Math.round((size - whole) * fixed), fixed]
    : bestFraction(size - whole, 10 ** Math.max(1, bottomMarks) - 1);
  let carried = whole;
  if (mixed && top === bottom) {
    carried += 1;
    top = 0;
    bottom = 1;
  }
  const blank = top === 0 && mixed;
  const topText = blank ? "" : String(top);
  const bottomText = blank ? "" : String(bottom);
  // With no whole part, the whole number and the space after it are left out:
  // 0.5 in "# ?/?" is "1/2", not " 1/2".
  let headText = literals(head);
  if (mixed) {
    headText =
      carried === 0 && !blank
        ? literals(head.slice(0, head.findIndex(isDigit)))
        : fillWhole(head, String(carried), grouped);
  }
  const tail = literals(parts.slice(bottomEnd));
  return (
    headText +
    topText.padStart(topMarks, " ") +
    (blank ? " " : "/") +
    bottomText.padEnd(bottomMarks, " ") +
    tail
  );
}

function literals(parts: Part[]): string {
  return parts
    .map((part) => (part.kind === "literal" ? part.text : part.kind === "percent" ? "%" : ""))
    .join("");
}

/** `parts` is the stretch of the section to write out: all of it, or one half. */
function formatNumberParts(section: Section, parts: Part[], value: number, signed: boolean): string {
  let size = Math.abs(value);
  size *= 100 ** section.parts.filter((part) => part.kind === "percent").length;

  const pointAt = parts.findIndex((part) => part.kind === "point");
  const exponentAt = parts.findIndex((part) => part.kind === "exponent");
  const lastDigit = parts.reduce((last, part, index) => (isDigit(part) ? index : last), -1);
  const firstDigit = parts.findIndex(isDigit);

  // A comma between digits groups thousands; commas after the last digit scale.
  let grouped = false;
  parts.forEach((part, index) => {
    if (part.kind !== "comma") return;
    const numberEnd = exponentAt >= 0 ? exponentAt : lastDigit;
    if (index > firstDigit && index < numberEnd && (pointAt < 0 || index < pointAt)) grouped = true;
    else if (index > lastDigit) size /= 1000;
  });

  const sign = signed && value < 0 ? "-" : "";
  // Percent signs are written where they stand; commas have done their work.
  const visible = parts
    .filter((part) => part.kind !== "comma")
    .map((part): Part => (part.kind === "percent" ? { kind: "literal", text: "%" } : part));

  if (visible.some((part) => part.kind === "slash")) return sign + formatFraction(visible, size, grouped);

  const exponent = visible.findIndex((part) => part.kind === "exponent");
  if (exponent >= 0) {
    const before = visible.slice(0, exponent);
    const after = visible.slice(exponent + 1);
    const point = before.findIndex((part) => part.kind === "point");
    const decimals = point < 0 ? 0 : before.slice(point + 1).filter(isDigit).length;
    const plus = (visible[exponent] as { plus: boolean }).plus;
    const [mantissa, power] = scientific(size, decimals, plus, after.filter(isDigit).length).split("E");
    const lead = before.slice(0, before.findIndex(isDigit));
    const trail = after.slice(after.reduce((last, part, index) => (isDigit(part) ? index : last), -1) + 1);
    return `${sign}${literals(lead)}${mantissa}E${power}${literals(trail)}`;
  }

  const point = visible.findIndex((part) => part.kind === "point");
  const wholeParts = point < 0 ? visible : visible.slice(0, point);
  const decimalParts = point < 0 ? [] : visible.slice(point + 1);
  const decimals = decimalParts.filter(isDigit).length;
  const [wholeDigits, decimalDigits = ""] = roundTo(size, decimals).toFixed(decimals).split(".");
  let whole = fillWhole(wholeParts, wholeDigits === "0" ? "" : wholeDigits, grouped);
  // ".00" has nowhere to put whole digits, so they go in front of the point.
  if (!wholeParts.some(isDigit) && wholeDigits !== "0") whole += wholeDigits;
  if (point < 0) return sign + whole;
  return `${sign}${whole}.${fillDecimals(decimalParts, decimalDigits)}`;
}

// ---- Dates --------------------------------------------------------------

function formatDateSection(section: Section, serial: number): string | null {
  if (!isDateSerial(serial)) return null;
  const date = partsOf(serial);
  const twelveHour = section.parts.some((part) => part.kind === "ampm");
  const { parts } = section;
  let out = "";
  parts.forEach((part, index) => {
    if (part.kind === "literal") out += part.text;
    else if (part.kind === "point") out += ".";
    else if (part.kind === "comma") out += ",";
    else if (part.kind === "slash") out += "/";
    else if (part.kind === "digit") out += part.mark === "0" ? "0" : "";
    else if (part.kind === "ampm") {
      const half = date.hour < 12 ? "AM" : "PM";
      out += part.short ? half[0] : half;
    } else if (part.kind === "date") {
      const unit = part.unit;
      const pad = (value: number) => String(value).padStart(Math.min(unit.length, 2), "0");
      if (unit[0] === "y") out += unit.length <= 2 ? pad(date.year % 100) : String(date.year);
      else if (unit[0] === "d") {
        if (unit.length <= 2) out += pad(date.day);
        else out += unit.length === 3 ? DAY_NAMES[date.weekday].slice(0, 3) : DAY_NAMES[date.weekday];
      } else if (part.elapsed) {
        // The whole of the serial, counted in this unit.
        const per = unit[0] === "h" ? 24 : unit[0] === "m" ? 1440 : 86400;
        out += pad(Math.floor(serial * per + 1e-7));
      } else if (unit[0] === "h") out += pad(twelveHour ? date.hour % 12 || 12 : date.hour);
      else if (unit[0] === "s") out += pad(date.second);
      else {
        // "m" is minutes when it follows hours or leads into seconds.
        const near = (step: number) => {
          for (let at = index + step; at >= 0 && at < parts.length; at += step) {
            const other = parts[at];
            if (other.kind === "date") return other.unit[0];
            if (other.kind === "ampm") return "";
          }
          return "";
        };
        if (unit.length <= 2 && (near(-1) === "h" || near(1) === "s")) out += pad(date.minute);
        else if (unit.length <= 2) out += pad(date.month);
        else if (unit.length === 3) out += MONTH_NAMES[date.month - 1].slice(0, 3);
        else if (unit.length === 5) out += MONTH_NAMES[date.month - 1][0];
        else out += MONTH_NAMES[date.month - 1];
      }
    }
  });
  return out;
}

// ---- Putting it together ------------------------------------------------

function spreadOf(section: Section, body: (parts: Part[]) => string): Formatted {
  const at = section.parts.findIndex((part) => part.kind === "fill");
  if (at < 0) return { text: body(section.parts), color: section.color };
  const before = body(section.parts.slice(0, at));
  const after = body(section.parts.slice(at + 1));
  return { text: before + after, spread: [before, after], color: section.color };
}

function formatNumber(value: number, code: string): Formatted | null {
  const sections = sectionsOf(code);
  let section = sections[0];
  let signed = true;
  if (sections.some((each) => each.when)) {
    // Sections with tests are tried in turn; the first without one catches the rest.
    const passes = ({ op, value: limit }: { op: string; value: number }) =>
      op === "<=" ? value <= limit : op === ">=" ? value >= limit : op === "<" ? value < limit : op === ">" ? value > limit : op === "=" ? value === limit : value !== limit;
    section = sections.find((each) => (each.when ? passes(each.when) : true)) ?? sections[0];
  } else if (sections.length >= 2 && value < 0) {
    section = sections[1];
    signed = false;
  } else if (sections.length >= 3 && value === 0) section = sections[2];

  if (section.isDate) {
    const text = formatDateSection(section, value);
    return text === null ? null : { text, color: section.color };
  }
  if (section.parts.some((part) => part.kind === "general")) {
    const general = formatGeneral(signed ? value : Math.abs(value)) ?? "";
    return spreadOf(section, (parts) =>
      parts
        .map((part) => (part.kind === "general" ? general : part.kind === "literal" ? part.text : ""))
        .join(""),
    );
  }
  // The sign is written once, at the start of whichever half comes first.
  let signPending = signed && value < 0;
  return spreadOf(section, (parts) => {
    const takeSign = signPending;
    signPending = false;
    if (!parts.some(isDigit)) return (takeSign ? "-" : "") + literals(parts);
    return formatNumberParts(section, parts, value, takeSign);
  });
}

function formatText(value: string, code: string): Formatted {
  const sections = sectionsOf(code);
  const section =
    sections.length >= 4
      ? sections[3]
      : sections.find((candidate) => candidate.parts.some((part) => part.kind === "text"));
  if (!section) return { text: value };
  return spreadOf(section, (parts) =>
    parts
      .map((part) => (part.kind === "text" ? value : part.kind === "literal" ? part.text : ""))
      .join(""),
  );
}

/**
 * A value as its cell shows it. Returns null for a number that cannot be
 * shown at all (a negative date, or a General number too wide for `fits`).
 */
export function formatValue(
  value: Scalar,
  code?: string,
  fits?: (text: string) => boolean,
): Formatted | null {
  if (value === null) return { text: "" };
  if (value instanceof CellError) return { text: value.code };
  if (typeof value === "boolean") return { text: value ? "TRUE" : "FALSE" };
  if (typeof value === "string") return isGeneral(code) ? { text: value } : formatText(value, code!);
  if (isGeneral(code)) {
    const text = formatGeneral(value, fits);
    return text === null ? null : { text };
  }
  if (isTextFormat(code)) return { text: numberText(value) };
  return formatNumber(value, code!);
}

/** The value as TEXT() and similar functions spell it. */
export function formatAsText(value: Scalar, code: string): string {
  return formatValue(value, code)?.text ?? "";
}

// ---- Changing a format --------------------------------------------------

/** The same format with one more (or one fewer) decimal place. */
export function changeDecimals(code: string | undefined, delta: 1 | -1, sample = 0): string {
  if (isGeneral(code)) {
    const shown = (formatGeneral(sample) ?? "0").split("E")[0];
    const now = (shown.split(".")[1] ?? "").length;
    const wanted = Math.max(0, Math.min(15, now + delta));
    return wanted === 0 ? "0" : `0.${"0".repeat(wanted)}`;
  }
  if (isDateFormat(code) || isTextFormat(code)) return code!;
  return splitSections(code!)
    .map((section) => {
      if (!/[0#]/.test(section.replace(/"[^"]*"/g, ""))) return section;
      const decimals = /\.([0#?]+)/.exec(section);
      if (decimals) {
        if (delta > 0) {
          if (decimals[1].length >= 15) return section;
          return section.replace(/\.([0#?]+)/, ".$10");
        }
        const fewer = decimals[1].slice(0, -1);
        return section.replace(/\.([0#?]+)/, fewer === "" ? "" : `.${fewer}`);
      }
      if (delta < 0) return section;
      // Add the point after the last digit placeholder outside any quotes.
      let last = -1;
      let quoted = false;
      for (let index = 0; index < section.length; index += 1) {
        if (section[index] === '"') quoted = !quoted;
        else if (!quoted && /[0#?]/.test(section[index]) && section[index - 1] !== "E") {
          if (!/E[+-][0#?]*$/.test(section.slice(0, index))) last = index;
        }
      }
      return last < 0 ? section : `${section.slice(0, last + 1)}.0${section.slice(last + 1)}`;
    })
    .join(";");
}

/** What the cell editor shows for a stored value. */
export function editText(value: number | string | boolean | undefined, code?: string): string {
  if (value === undefined) return "";
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
  if (typeof value === "string") return value;
  if (isDateFormat(code) && isDateSerial(value)) {
    const whole = Math.floor(value);
    const clock = value - whole;
    if (whole === 0 && clock > 0) return formatAsText(value, "h:mm:ss AM/PM");
    const day = formatAsText(whole, "m/d/yyyy");
    // A date with a time is read back only on a 24-hour clock.
    return clock > 1e-9 ? `${day} ${formatAsText(clock, "h:mm:ss")}` : day;
  }
  if (isPercentFormat(code)) return `${numberText(roundTo(value * 100, 12))}%`;
  return numberText(value);
}
