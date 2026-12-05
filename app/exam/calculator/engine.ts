/**
 * The exam calculator, as a pure state machine.
 *
 * Every rule here was measured against the reference calculator rather than
 * assumed, because it is not a pocket calculator and a practice tool that
 * behaves differently teaches the wrong habits. The ones worth knowing:
 *
 * - It evaluates left to right with no operator precedence: 2 + 3 × 4 = 20.
 * - Results are rounded to 12 decimal places and then 12 significant digits,
 *   so 1 ÷ 3 × 3 = 0.999999999999, and anything of 13 or more integer digits
 *   is an "Overflow Error".
 * - Pressing a second operator before typing a number does NOT replace the
 *   first one: 8 × - 2 = is 16. It only prints the left-hand number again.
 *   Once an operator has worked out the one before it, the next one does
 *   replace it: 2 + 3 × - 1 = is 4.
 * - "=" again repeats the last operation on whatever is displayed, so a number
 *   typed after "=" becomes its left-hand side: 2 + 3 = 4 = is 7.
 * - "%" turns the number on the display into that percentage of the left-hand
 *   number, whatever the pending operator: 200 + 10 % shows 20, then = gives 220.
 * - "√", "1/x", "±" and "MR" change the display without completing a pending
 *   operation: 4 + √ - 1 = is 5.
 * - Backspace edits a result too (42 becomes 4). The keyboard's Delete key
 *   zeroes the display but keeps the pending operation.
 * - The tape is an adding-machine roll: the first number alone, then each
 *   later number followed by the operator that consumed it, a rule, and the
 *   result followed by "=".
 * - A number can be pasted in (Ctrl+V). Commas are ignored; anything else that
 *   is not a plain number is a "Paste Error", and one too long to show is an
 *   "Overflow Error".
 */

export type Operator = "+" | "-" | "×" | "÷";

export type CalcKey =
  | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"
  | "."
  | Operator
  | "=" | "%" | "√" | "1/x" | "±"
  | "⌫" | "CE" | "C"
  /** The keyboard's Delete key, which has no button. */
  | "DEL"
  | "MC" | "MR" | "MS" | "M+" | "M-"
  | "CLEAR TAPE";

/** A key press, or text pasted from the clipboard. */
export type CalcAction = CalcKey | { paste: string };

/** The tape line printed under an operation, before its result: a row of hyphens. */
export const TAPE_RULE = "--------------------------------";

/** What can follow the number on a tape line. Longer suffixes come first: "M+" before "+". */
const TAPE_SUFFIXES = ["1/x", "MC", "MR", "MS", "M+", "M-", "+", "-", "x", "÷", "=", "√"];

/**
 * Splits a tape line into its number and the operation printed after it, so the
 * two can be set apart: "7.5%x" is ["7.5%", "x"], "31/x" is ["3", "1/x"]. A line
 * that is only a number, a rule or a message comes back whole.
 */
export function splitTapeLine(line: string): [value: string, operation: string] {
  if (line === TAPE_RULE) return [line, ""];
  for (const suffix of TAPE_SUFFIXES) {
    const value = line.slice(0, -suffix.length);
    if (line.endsWith(suffix) && /\d%?$/.test(value)) return [value, suffix];
  }
  return [line, ""];
}

export const MAX_DIGITS = 12;

/** Where a calculation stands, which decides what the next operator or "=" does. */
export type Phase =
  /** Nothing has been done since the calculator was cleared. */
  | "clear"
  /** An operator has been chosen and is waiting for its right-hand number. */
  | "inProgress"
  /** The right-hand number has been started: the next operator works it out first. */
  | "operationRequested"
  /** An operator has just worked out the one before it. */
  | "operationExecuted"
  /** "=" has just been pressed. */
  | "equalsExecuted";

export interface CalcState {
  /** What the display shows: a number as the calculator formats it, or an error message. */
  display: string;
  /** Whether the next digit replaces the display, rather than going on the end of it. */
  replace: boolean;
  phase: Phase;
  /** The operator waiting to be worked out. It stays after "=", so "=" can repeat it. */
  op: Operator | null;
  /** The left-hand number, as it was displayed. */
  left: string | null;
  /** The right-hand number of the last "=", which "=" uses again if pressed next. */
  right: string | null;
  /** The memory, as it is displayed. */
  memory: string;
  tape: string[];
  error: string | null;
}

export const initialCalcState: CalcState = {
  display: "0",
  replace: true,
  phase: "clear",
  op: null,
  left: null,
  right: null,
  memory: "0",
  tape: [],
  error: null,
};

/** How each operator is printed on the tape. Multiplication is a letter x there. */
const TAPE_SYMBOL: Record<Operator, string> = { "+": "+", "-": "-", "×": "x", "÷": "÷" };

const OVERFLOW = "Overflow Error";
const DIVIDE_BY_ZERO = "Divide By Zero Error";
const INVALID_INPUT = "Invalid Input Error";
const PASTE_ERROR = "Paste Error";

/** A calculation that cannot be shown; its message replaces the display. */
class CalcError extends Error {}

function messageOf(error: unknown): string {
  if (error instanceof CalcError) return error.message;
  throw error;
}

const withoutCommas = (text: string) => text.replace(/,/g, "");
const toNumber = (text: string) => parseFloat(withoutCommas(text));
const isNumeric = (text: string | null): text is string =>
  text !== null && !Number.isNaN(parseFloat(text)) && Number.isFinite(Number(withoutCommas(text)));
const digitCount = (text: string) => text.replace(/[.,-]/g, "").length;

/** Puts commas between the thousands of the whole part: "-1234.50" is "-1,234.50". */
function groupThousands(text: string): string {
  const [whole, fraction] = withoutCommas(text).split(".");
  let grouped = whole;
  while (/(\d+)(\d{3})/.test(grouped)) grouped = grouped.replace(/(\d+)(\d{3})/, "$1,$2");
  return grouped + (fraction === undefined ? "" : "." + fraction);
}

/**
 * Turns a number, typed or worked out, into what the display shows. One longer
 * than 12 characters is rounded to 12 significant digits (a whole number is
 * kept whole), and one that still needs more digits than the display has, or
 * an exponent, is an "Overflow Error". Typing "1.50" shows "1.50", as typed.
 */
function formatResult(text: string): string {
  if (text === "") return "0";
  if (text === ".") return "0.";
  let result = text;
  const bare = withoutCommas(text);
  if (isNumeric(bare) && bare.length > MAX_DIGITS && bare !== "0." && !bare.endsWith(".")) {
    const n = parseFloat(bare);
    result = String(Number.isInteger(n) ? n : Number(n.toPrecision(MAX_DIGITS)));
  }
  if (result.startsWith(".")) result = "0" + result;
  result = groupThousands(result);
  if (/e/.test(result)) throw new CalcError(OVERFLOW);
  // A leading "0." does not count against a number between -1 and 1.
  const value = Number(withoutCommas(result));
  const allowed = value > -1 && value < 1 ? MAX_DIGITS + 1 : MAX_DIGITS;
  if (digitCount(result) > allowed) throw new CalcError(OVERFLOW);
  return result;
}

/** Works out an operation, to 12 decimal places before formatResult rounds it again. */
function calculate(op: Operator, left: string, right: string): string {
  const a = toNumber(left);
  const b = toNumber(right);
  let result: number;
  switch (op) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "×":
      result = a * b;
      break;
    case "÷":
      if (b === 0) throw new CalcError(DIVIDE_BY_ZERO);
      result = a / b;
      break;
  }
  return formatResult(result.toFixed(12));
}

/** Everything but the memory and the tape, which survive both "C" and an error. */
function clear(s: CalcState): CalcState {
  return { ...initialCalcState, memory: s.memory, tape: s.tape };
}

function fail(s: CalcState, tape: string[], message: string): CalcState {
  return { ...clear(s), tape, display: message, error: message };
}

function typeCharacter(s: CalcState, key: string): CalcState {
  if (s.error) s = clear(s);
  // A second decimal point in the same number is ignored.
  if (key === "." && !s.replace && s.display.includes(".")) return s;
  let display: string;
  try {
    if (s.replace) display = formatResult(key);
    else if (digitCount(s.display) >= MAX_DIGITS) display = s.display;
    else if (s.display === "0") display = key === "0" ? "0" : formatResult(key);
    else display = formatResult(s.display + key);
  } catch (error) {
    return fail(s, s.tape, messageOf(error));
  }
  const phase = s.op !== null && s.phase !== "equalsExecuted" ? "operationRequested" : s.phase;
  return { ...s, display, replace: false, phase };
}

function pressOperator(s: CalcState, op: Operator): CalcState {
  const next: CalcState = { ...s, replace: true };
  // Until a number has been started, a second operator does not replace the
  // first; it does after "=", and after an operator has just worked one out.
  if (next.op === null || (next.phase !== "inProgress" && next.phase !== "operationRequested")) {
    next.op = op;
  }
  if (!isNumeric(next.left)) next.left = next.display;

  if (next.phase !== "operationRequested") {
    // An operator after "=" starts a new calculation from the result.
    if (next.phase === "equalsExecuted") {
      next.phase = "operationRequested";
      next.left = next.display;
    }
    if (next.phase !== "operationExecuted") next.tape = [...next.tape, next.left];
    if (next.phase === "clear") next.phase = "inProgress";
    return next;
  }

  // The right-hand number has been started: work out the operation before this one.
  const pending = next.op!;
  let result: string;
  try {
    result = calculate(pending, next.left, next.display);
  } catch (error) {
    return fail(next, next.tape, messageOf(error));
  }
  return {
    ...next,
    display: result,
    left: result,
    op,
    phase: "operationExecuted",
    tape: [...next.tape, next.display + TAPE_SYMBOL[pending]],
  };
}

function pressEquals(s: CalcState): CalcState {
  const next: CalcState = { ...s, replace: true };
  if (next.op === null) return next;
  // "=" again repeats the last operation on whatever is displayed.
  const repeat = next.phase === "equalsExecuted";
  const left = repeat ? next.display : (next.left ?? "0");
  const right = repeat && isNumeric(next.right) ? next.right : next.display;
  const tape = [...next.tape, right + TAPE_SYMBOL[next.op], TAPE_RULE];
  let result: string;
  try {
    result = calculate(next.op, left, right);
  } catch (error) {
    const message = messageOf(error);
    return fail(next, [...tape, message], message);
  }
  return {
    ...next,
    display: result,
    left: result,
    right,
    phase: "equalsExecuted",
    tape: [...tape, result + "="],
  };
}

/** "%" makes the display that percentage of the left-hand number, or of zero if there is none. */
function pressPercent(s: CalcState): CalcState {
  const next: CalcState = { ...s, replace: true };
  const tape = [...next.tape, next.display + "%" + (next.op ? TAPE_SYMBOL[next.op] : "")];
  const base = isNumeric(next.left) ? toNumber(next.left) : 0;
  let result: string;
  try {
    result = formatResult(String(base * (toNumber(next.display) / 100)));
  } catch (error) {
    const message = messageOf(error);
    return fail(next, [...tape, message], message);
  }
  return { ...next, display: result, tape: [...tape, result + "="] };
}

/** "√" and "1/x" work on the display alone and leave any pending operation pending. */
function pressUnary(s: CalcState, key: "√" | "1/x"): CalcState {
  const x = toNumber(s.display);
  const tape = [...s.tape, s.display + key, TAPE_RULE];
  const next: CalcState = { ...s, replace: true, tape };
  let result: string;
  try {
    if (key === "√" && x < 0) throw new CalcError(INVALID_INPUT);
    if (key === "1/x" && x === 0) throw new CalcError(DIVIDE_BY_ZERO);
    result = formatResult((key === "√" ? Math.sqrt(x) : 1 / x).toFixed(12));
  } catch (error) {
    const message = messageOf(error);
    return fail(next, [...tape, message], message);
  }
  return { ...next, display: result, tape: [...tape, result + "="] };
}

function pressNegate(s: CalcState): CalcState {
  const x = toNumber(s.display);
  const display = formatResult(x > 0 ? "-" + s.display : x < 0 ? String(-x) : "0");
  // After "=", the negated result is what "=" works on next.
  return { ...s, display, left: s.phase === "equalsExecuted" ? display : s.left };
}

/** "⌫" takes the last digit off whatever is displayed, a result included. */
function pressBackspace(s: CalcState): CalcState {
  if (s.error) return clear(s);
  const shortened = parseFloat(String(toNumber(s.display)).slice(0, -1));
  return { ...s, display: formatResult(Number.isNaN(shortened) ? "0" : String(shortened)) };
}

function changeMemory(s: CalcState, op: "+" | "-", label: "M+" | "M-"): CalcState {
  // With nothing in memory or on the display there is nothing to do, or to print.
  if (s.display === "0" && s.memory === "0") return s;
  const next: CalcState = { ...s, replace: true, tape: [...s.tape, s.display + label] };
  try {
    return { ...next, memory: calculate(op, s.memory, s.display) };
  } catch (error) {
    return fail(next, next.tape, messageOf(error));
  }
}

/** A pasted number: optional sign, digits with at most one point, and maybe an exponent. */
const PASTED_NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;

/**
 * A pasted number replaces the display and changes nothing else: mid-number,
 * further digits go on the end of it; otherwise the next digit replaces it.
 */
function pasteNumber(s: CalcState, text: string): CalcState {
  if (s.error) return s;
  const raw = text.trim().replace(/,/g, "");
  if (!PASTED_NUMBER.test(raw)) return fail(s, [...s.tape, PASTE_ERROR], PASTE_ERROR);

  let entry = raw.replace(/^\+/, "").replace(/^(-?)\./, (_, sign: string) => `${sign}0.`);
  // Too long to show as pasted: integers stay whole, fractions are rounded.
  if (entry.replace("-", "").length > MAX_DIGITS && !entry.endsWith(".")) {
    const n = Number(entry);
    entry = Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(MAX_DIGITS)));
  }
  // The display never shows an exponent: 1e5 pasted, or 1e-7 after rounding.
  if (/e/i.test(entry)) return fail(s, [...s.tape, OVERFLOW], OVERFLOW);
  const value = Number(entry);
  // A leading "0." does not count against a number between -1 and 1.
  const allowed = Math.abs(value) < 1 ? MAX_DIGITS + 1 : MAX_DIGITS;
  if (entry.replace(/[.-]/g, "").length > allowed) return fail(s, [...s.tape, OVERFLOW], OVERFLOW);

  return { ...s, display: groupThousands(entry) };
}

export function press(s: CalcState, action: CalcAction): CalcState {
  if (typeof action === "object") return pasteNumber(s, action.paste);
  const key = action;
  switch (key) {
    case "CLEAR TAPE":
      return { ...s, tape: [] };
    case "C":
      return { ...clear(s), tape: [...s.tape, "Clear"] };
    case "CE":
      return s.error ? clear(s) : { ...s, display: "0", replace: true };
    case "⌫":
      return pressBackspace(s);
  }

  if (key === "." || (key.length === 1 && key >= "0" && key <= "9")) {
    return typeCharacter(s, key);
  }

  // Everything else needs a number on the display, and an error is not one.
  if (s.error) return s;

  switch (key) {
    case "+":
    case "-":
    case "×":
    case "÷":
      return pressOperator(s, key);
    case "=":
      return pressEquals(s);
    case "%":
      return pressPercent(s);
    case "√":
    case "1/x":
      return pressUnary(s, key);
    case "±":
      return pressNegate(s);
    case "DEL":
      // Zeroes the display, keeping the pending operation and its left-hand number.
      return { ...s, display: "0", replace: true, phase: "inProgress" };
    case "MS":
      return { ...s, replace: true, memory: s.display, tape: [...s.tape, s.display + "MS"] };
    case "MR":
      return {
        ...s,
        replace: true,
        display: formatResult(s.memory),
        tape: [...s.tape, s.memory + "MR"],
      };
    case "MC":
      return { ...s, memory: "0", tape: [...s.tape, "0MC"] };
    case "M+":
      return changeMemory(s, "+", "M+");
    case "M-":
      return changeMemory(s, "-", "M-");
    default:
      return s;
  }
}

/**
 * The calculator key a keyboard key stands for, if any. `code` is the physical
 * key, so the keypad's decimal key is a point even where it types a comma.
 */
export function keyFromKeyboard(key: string, code = ""): CalcKey | null {
  if (code === "NumpadDecimal") return ".";
  if (key.length === 1 && key >= "0" && key <= "9") return key as CalcKey;
  switch (key) {
    case ".":
      return ".";
    case "+":
      return "+";
    // The keys that also type "-" and "/", shifted.
    case "-":
    case "_":
      return "-";
    case "*":
      return "×";
    case "/":
    case "?":
      return "÷";
    case "=":
    case "Enter":
      return "=";
    case "%":
      return "%";
    case "Backspace":
      return "⌫";
    case "Delete":
      return "DEL";
    default:
      return null;
  }
}
