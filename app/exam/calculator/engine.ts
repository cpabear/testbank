/**
 * The exam calculator, as a pure state machine.
 *
 * Every rule here was measured against the reference calculator rather than
 * assumed, because it is not a pocket calculator and a practice tool that
 * behaves differently teaches the wrong habits. The ones worth knowing:
 *
 * - It evaluates left to right with no operator precedence: 2 + 3 × 4 = 20.
 * - Results are rounded to 12 significant digits at every step, so
 *   1 ÷ 3 × 3 = 0.999999999999, and anything of 13 or more integer digits is
 *   an "Overflow Error".
 * - Pressing a second operator before typing a number does NOT replace the
 *   first one. 8 × - 2 = is 16. It only prints the running total again.
 * - "%" turns the number on the display into that percentage of the running
 *   total, whatever the pending operator: 200 + 10 % shows 20, then = gives 220.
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

export interface CalcState {
  /** What the display shows: a formatted number, or an error message. */
  display: string;
  /** The digits being typed, unformatted ("-12.50"); null between entries. */
  entry: string | null;
  /** The number the display stands for. */
  value: number;
  /** With an operator pending: whether its right-hand number has been supplied. */
  hasOperand: boolean;
  /** The running total, once an operator has been pressed. */
  acc: number | null;
  op: Operator | null;
  /** The last completed operation, so "=" pressed again repeats it. */
  repeat: { op: Operator; operand: number } | null;
  memory: number;
  tape: string[];
  error: string | null;
}

export const initialCalcState: CalcState = {
  display: "0",
  entry: null,
  value: 0,
  hasOperand: false,
  acc: null,
  op: null,
  repeat: null,
  memory: 0,
  tape: [],
  error: null,
};

/** How each operator is printed on the tape. Multiplication is a letter x there. */
const TAPE_SYMBOL: Record<Operator, string> = { "+": "+", "-": "-", "×": "x", "÷": "÷" };

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumSignificantDigits: MAX_DIGITS,
});

export function formatNumber(n: number): string {
  return numberFormat.format(n === 0 ? 0 : n);
}

/** Formats digits as they are typed, keeping what Number() would drop ("1.50", "0."). */
export function formatEntry(entry: string): string {
  const negative = entry.startsWith("-");
  const body = negative ? entry.slice(1) : entry;
  const [integer, fraction] = body.split(".");
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (negative ? "-" : "") + grouped + (body.includes(".") ? "." + (fraction ?? "") : "");
}

type Outcome = { value: number } | { error: string };

function settle(raw: number): Outcome {
  if (!Number.isFinite(raw)) return { error: "Overflow Error" };
  const value = Number(raw.toPrecision(MAX_DIGITS));
  if (Math.abs(value) >= 10 ** MAX_DIGITS) return { error: "Overflow Error" };
  return { value: value === 0 ? 0 : value };
}

function apply(a: number, op: Operator, b: number): Outcome {
  switch (op) {
    case "+":
      return settle(a + b);
    case "-":
      return settle(a - b);
    case "×":
      return settle(a * b);
    case "÷":
      return b === 0 ? { error: "Divide By Zero Error" } : settle(a / b);
  }
}

/** Everything but the memory and the tape, which survive both "C" and an error. */
function reset(s: CalcState): CalcState {
  return { ...initialCalcState, memory: s.memory, tape: s.tape };
}

function fail(s: CalcState, tape: string[], message: string): CalcState {
  return { ...reset(s), tape: [...tape, message], error: message, display: message };
}

function show(s: CalcState, value: number, rest: Partial<CalcState>): CalcState {
  return { ...s, entry: null, value, display: formatNumber(value), ...rest };
}

function typeCharacter(s: CalcState, key: string): CalcState {
  let next = s;
  let entry = s.entry;
  if (entry === null) {
    entry = "";
    // A number typed with nothing pending starts a new calculation.
    if (s.op === null) next = { ...s, acc: null, repeat: null };
  }
  if (key === ".") {
    if (!entry.includes(".")) entry = entry === "" ? "0." : entry + ".";
  } else if (entry.replace(/\D/g, "").length < MAX_DIGITS) {
    if (entry === "0") entry = key;
    else if (entry === "-0") entry = "-" + key;
    else entry += key;
  }
  if (entry === "") entry = "0";
  return {
    ...next,
    entry,
    value: Number(entry),
    display: formatEntry(entry),
    hasOperand: true,
  };
}

function pressOperator(s: CalcState, op: Operator): CalcState {
  if (s.op === null || s.acc === null) {
    return show(s, s.value, {
      acc: s.value,
      op,
      hasOperand: false,
      repeat: null,
      tape: [...s.tape, formatNumber(s.value)],
    });
  }
  // A second operator in a row prints the total again and changes nothing.
  if (!s.hasOperand) return { ...s, tape: [...s.tape, formatNumber(s.acc)] };

  const tape = [...s.tape, formatNumber(s.value) + TAPE_SYMBOL[s.op]];
  const result = apply(s.acc, s.op, s.value);
  if ("error" in result) return fail(s, [...tape, TAPE_RULE], result.error);
  return show(s, result.value, { acc: result.value, op, hasOperand: false, tape });
}

function pressEquals(s: CalcState): CalcState {
  let left: number;
  let op: Operator;
  let operand: number;
  if (s.op !== null && s.acc !== null) {
    left = s.acc;
    op = s.op;
    // "5 + =" uses the total as its own right-hand side.
    operand = s.hasOperand ? s.value : s.acc;
  } else if (s.repeat) {
    left = s.value;
    op = s.repeat.op;
    operand = s.repeat.operand;
  } else {
    return show(s, s.value, {});
  }
  const tape = [...s.tape, formatNumber(operand) + TAPE_SYMBOL[op], TAPE_RULE];
  const result = apply(left, op, operand);
  if ("error" in result) return fail(s, tape, result.error);
  return show(s, result.value, {
    acc: null,
    op: null,
    hasOperand: false,
    repeat: { op, operand },
    tape: [...tape, formatNumber(result.value) + "="],
  });
}

function pressPercent(s: CalcState): CalcState {
  if (s.op === null || s.acc === null) {
    // With nothing to take a percentage of, the answer is zero.
    return show(s, 0, { tape: [...s.tape, formatNumber(s.value) + "%", "0="] });
  }
  const operand = s.hasOperand ? s.value : s.acc;
  const tape = [...s.tape, formatNumber(operand) + "%" + TAPE_SYMBOL[s.op]];
  const result = settle((s.acc * operand) / 100);
  if ("error" in result) return fail(s, tape, result.error);
  return show(s, result.value, {
    hasOperand: true,
    tape: [...tape, formatNumber(result.value) + "="],
  });
}

function pressUnary(s: CalcState, key: "√" | "1/x"): CalcState {
  const x = s.value;
  const tape = [...s.tape, formatNumber(x) + key, TAPE_RULE];
  let result: Outcome;
  if (key === "√") result = x < 0 ? { error: "Invalid Input Error" } : settle(Math.sqrt(x));
  else result = x === 0 ? { error: "Divide By Zero Error" } : settle(1 / x);
  if ("error" in result) return fail(s, tape, result.error);
  return show(s, result.value, {
    hasOperand: true,
    repeat: s.op === null ? null : s.repeat,
    tape: [...tape, formatNumber(result.value) + "="],
  });
}

function pressNegate(s: CalcState): CalcState {
  if (s.value === 0) return s;
  if (s.entry !== null) {
    const entry = s.entry.startsWith("-") ? s.entry.slice(1) : "-" + s.entry;
    return { ...s, entry, value: Number(entry), display: formatEntry(entry) };
  }
  return show(s, -s.value, { hasOperand: s.op !== null ? true : s.hasOperand });
}

function pressBackspace(s: CalcState): CalcState {
  if (s.entry === null) return s;
  let entry = s.entry.slice(0, -1);
  if (entry === "" || entry === "-") entry = "0";
  return { ...s, entry, value: Number(entry), display: formatEntry(entry) };
}

function storeInMemory(s: CalcState, memory: number, label: string): CalcState | null {
  const result = settle(memory);
  if ("error" in result) return null;
  return {
    ...s,
    entry: null,
    display: formatNumber(s.value),
    memory: result.value,
    tape: [...s.tape, formatNumber(s.value) + label],
  };
}

/** A pasted number: optional sign, digits with at most one point, and maybe an exponent. */
const PASTED_NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;

function pasteNumber(s: CalcState, text: string): CalcState {
  if (s.error) return s;
  const raw = text.trim().replace(/,/g, "");
  if (!PASTED_NUMBER.test(raw)) return fail(s, s.tape, "Paste Error");

  let entry = raw.replace(/^\+/, "").replace(/^(-?)\./, (_, sign: string) => `${sign}0.`);
  // Too long to show as pasted: integers stay whole, fractions are rounded.
  if (entry.replace("-", "").length > MAX_DIGITS && !entry.endsWith(".")) {
    const n = Number(entry);
    entry = Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(MAX_DIGITS)));
  }
  // The display never shows an exponent: 1e5 pasted, or 1e-7 after rounding.
  if (/e/i.test(entry)) return fail(s, s.tape, "Overflow Error");
  const value = Number(entry);
  // A leading "0." does not count against a number between -1 and 1.
  const allowed = Math.abs(value) < 1 ? MAX_DIGITS + 1 : MAX_DIGITS;
  if (entry.replace(/[.-]/g, "").length > allowed) return fail(s, s.tape, "Overflow Error");

  return {
    ...s,
    // Mid-number, further digits go on the end of what was pasted; otherwise
    // the next digit starts a new number, as after a result.
    entry: s.entry === null ? null : entry,
    value: value === 0 ? 0 : value,
    display: formatEntry(entry),
    hasOperand: true,
  };
}

export function press(s: CalcState, action: CalcAction): CalcState {
  if (typeof action === "object") return pasteNumber(s, action.paste);
  const key = action;
  switch (key) {
    case "CLEAR TAPE":
      return { ...s, tape: [] };
    case "C":
      return { ...reset(s), tape: [...s.tape, "Clear"] };
    case "CE":
      return s.error ? reset(s) : show(s, 0, { hasOperand: false });
    case "MC":
      return { ...s, memory: 0, tape: [...s.tape, "0MC"] };
    case "MR": {
      const base = s.error ? reset(s) : s;
      return show(base, base.memory, {
        hasOperand: true,
        tape: [...base.tape, formatNumber(base.memory) + "MR"],
      });
    }
  }

  if (key === "." || (key.length === 1 && key >= "0" && key <= "9")) {
    return typeCharacter(s.error ? reset(s) : s, key);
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
    case "⌫":
      return pressBackspace(s);
    case "MS":
      return storeInMemory(s, s.value, "MS") ?? s;
    case "M+":
      return storeInMemory(s, s.memory + s.value, "M+") ?? s;
    case "M-":
      return storeInMemory(s, s.memory - s.value, "M-") ?? s;
    default:
      return s;
  }
}

/** The calculator key a keyboard key stands for, if any. */
export function keyFromKeyboard(key: string): CalcKey | null {
  if (key.length === 1 && key >= "0" && key <= "9") return key as CalcKey;
  switch (key) {
    case ".":
    case ",":
      return ".";
    case "+":
      return "+";
    case "-":
      return "-";
    case "*":
    case "x":
    case "X":
      return "×";
    case "/":
      return "÷";
    case "=":
    case "Enter":
      return "=";
    case "%":
      return "%";
    case "Backspace":
      return "⌫";
    case "Delete":
      return "CE";
    default:
      return null;
  }
}
