/**
 * Reading a cell entry while it is still being typed: which cells its formula
 * points at, whether a click should add a reference, which function the caret
 * is inside.
 */
import type { Range } from "../engine/address";
import { referencesIn, tokenizeLoosely } from "../engine/formula";
import type { Corner, SheetSize, Token } from "../engine/formula";
import { FUNCTIONS, FUNCTION_NAMES } from "../engine/functions";

/** One color for each different reference in a formula, in turn, as in the exam. */
export const REFERENCE_COLORS = [
  "#0000ff",
  "#008000",
  "#9900cc",
  "#800000",
  "#00cc33",
  "#cc6600",
  "#cc0099",
];

export interface FormulaRef {
  /** Where the reference sits in the entry, "=" included. */
  start: number;
  end: number;
  color: string;
  /** The sheet it names, when it names one. */
  sheet?: string;
  range: Range;
}

function span(a: Corner, b: Corner, size: SheetSize): Range {
  const rows = [a.row ?? 0, b.row ?? size.rows - 1, a.row ?? size.rows - 1, b.row ?? 0];
  const cols = [a.col ?? 0, b.col ?? size.cols - 1, a.col ?? size.cols - 1, b.col ?? 0];
  const whole = { rows: a.row === null || b.row === null, cols: a.col === null || b.col === null };
  return {
    top: whole.rows ? 0 : Math.min(rows[0], rows[1]),
    bottom: whole.rows ? size.rows - 1 : Math.max(rows[0], rows[1]),
    left: whole.cols ? 0 : Math.min(cols[0], cols[1]),
    right: whole.cols ? size.cols - 1 : Math.max(cols[0], cols[1]),
  };
}

/** The references in an entry, if it is a formula, each with its color. */
export function formulaRefs(text: string, size: SheetSize): FormulaRef[] {
  if (!text.startsWith("=")) return [];
  const colors = new Map<string, string>();
  return referencesIn(text.slice(1)).map(({ token, node }) => {
    const key = token.text.replace(/\$/g, "").toUpperCase();
    let color = colors.get(key);
    if (!color) {
      color = REFERENCE_COLORS[colors.size % REFERENCE_COLORS.length];
      colors.set(key, color);
    }
    const range = node.type === "ref" ? span(node.at, node.at, size) : span(node.from, node.to, size);
    return { start: token.start + 1, end: token.end + 1, color, sheet: node.sheet, range };
  });
}

/**
 * Whether a click on the sheet should put a reference into the entry: it is a
 * formula, and the caret sits where a reference can go.
 */
export function canPoint(text: string, selection: [number, number], pointEnd: number | null): boolean {
  if (!text.startsWith("=")) return false;
  const [start, end] = selection;
  if (start !== end) return false;
  if (pointEnd !== null && start === pointEnd) return true;
  const after = text[start];
  if (after !== undefined && /[A-Za-z0-9_$.!"']/.test(after)) return false;
  const before = text.slice(0, start).trimEnd();
  return /[=+\-*/^&(,<>:]$/.test(before);
}

function tokensBefore(text: string, caret: number): Token[] {
  return text.startsWith("=") ? tokenizeLoosely(text.slice(1, caret)) : [];
}

/** The function whose brackets the caret is inside, and which argument it is on. */
export function callAt(text: string, caret: number): { name: string; arg: number } | null {
  const tokens = tokensBefore(text, caret);
  const open: { name: string | null; arg: number }[] = [];
  tokens.forEach((token, index) => {
    if (token.type === "open") {
      const before = tokens[index - 1];
      const called = before && before.type === "name" && before.end === token.start;
      open.push({ name: called ? before.text.toUpperCase() : null, arg: 0 });
    } else if (token.type === "arrayOpen") open.push({ name: null, arg: 0 });
    else if (token.type === "close" || token.type === "arrayClose") open.pop();
    else if (token.type === "comma" && open.length > 0) open[open.length - 1].arg += 1;
  });
  for (let index = open.length - 1; index >= 0; index -= 1) {
    const call = open[index];
    if (call.name !== null) return FUNCTIONS[call.name] ? { name: call.name, arg: call.arg } : null;
  }
  return null;
}

/** A function's syntax line split around the argument being typed. */
export function syntaxParts(name: string, arg: number): { before: string; current: string; after: string } {
  const syntax = FUNCTIONS[name].syntax;
  const open = syntax.indexOf("(");
  const inside = syntax.slice(open + 1, syntax.lastIndexOf(")"));
  const args = inside === "" ? [] : inside.split(", ");
  if (args.length === 0) return { before: syntax, current: "", after: "" };
  const at = Math.min(arg, args.length - 1);
  return {
    before: `${syntax.slice(0, open + 1)}${args.slice(0, at).map((each) => `${each}, `).join("")}`,
    current: args[at],
    after: `${args.slice(at + 1).map((each) => `, ${each}`).join("")})`,
  };
}

/** The function names that could finish the word the caret is at the end of. */
export function completionAt(
  text: string,
  selection: [number, number],
): { start: number; end: number; names: string[] } | null {
  const [caret, end] = selection;
  if (caret !== end || !text.startsWith("=")) return null;
  if (/[A-Za-z0-9_.(]/.test(text[caret] ?? "")) return null;
  const tokens = tokensBefore(text, caret);
  const last = tokens[tokens.length - 1];
  if (!last || last.end + 1 !== caret) return null;
  // A column letter or two may be the start of a name as well: "=SU", "=A".
  if (last.type !== "name" && !(last.type === "ref" && /^[A-Za-z]+$/.test(last.text))) return null;
  const typed = last.text.toUpperCase();
  const names = FUNCTION_NAMES.filter((name) => name.startsWith(typed));
  if (names.length === 0) return null;
  return { start: last.start + 1, end: last.end + 1, names };
}

const CYCLE = ["", "$$", "$r", "$c"];

function fixCorner(corner: string, kind: string): string {
  const match = /^\$?([A-Za-z]*)\$?([0-9]*)$/.exec(corner);
  if (!match) return corner;
  const [, col, row] = match;
  const colMark = col && (kind === "$$" || kind === "$c") ? "$" : "";
  const rowMark = row && (kind === "$$" || kind === "$r") ? "$" : "";
  return `${colMark}${col}${rowMark}${row}`;
}

function kindOf(corner: string): string {
  const match = /^(\$?)([A-Za-z]*)(\$?)([0-9]*)$/.exec(corner);
  if (!match) return "";
  const col = match[2] !== "" && match[1] === "$";
  const row = match[4] !== "" && (match[2] === "" ? match[1] === "$" || match[3] === "$" : match[3] === "$");
  return col && row ? "$$" : row ? "$r" : col ? "$c" : "";
}

/**
 * Steps the reference under the caret through A1, $A$1, A$1 and $A1, as F4
 * does. Returns null when the caret is not on a reference.
 */
export function cycleAbsolute(
  text: string,
  caret: number,
): { text: string; selection: [number, number] } | null {
  if (!text.startsWith("=")) return null;
  const hit = referencesIn(text.slice(1)).find(
    ({ token }) => caret >= token.start + 1 && caret <= token.end + 1,
  );
  if (!hit) return null;
  const whole = hit.token.text;
  const bang = whole.lastIndexOf("!");
  const prefix = whole.slice(0, bang + 1);
  const corners = whole.slice(bang + 1).split(":");
  const next = CYCLE[(CYCLE.indexOf(kindOf(corners[0])) + 1) % CYCLE.length];
  const changed = prefix + corners.map((corner) => fixCorner(corner, next)).join(":");
  const start = hit.token.start + 1;
  return {
    text: text.slice(0, start) + changed + text.slice(hit.token.end + 1),
    selection: [start + changed.length, start + changed.length],
  };
}
