/**
 * The function library. Each entry gives the name, the category it is listed
 * under, how it is called, a one-line description, and the code. How many
 * arguments a function takes is read from its syntax line, so the two cannot
 * disagree.
 */
import { daysInMonth, isLeapYear, partsOf, serialOf } from "./dates";
import { formatAsText } from "./format";
import { parseInput } from "./input";
import { parseRangeName } from "./address";
import {
  CellError,
  ERR,
  compareValues,
  eachCell,
  isMatrix,
  matrixOf,
  rangeMatrix,
  roundTo,
  toBoolean,
  toNumber,
  toText,
} from "./values";
import type { Arg, Matrix, Scalar, Scope } from "./values";

export const CATEGORIES = [
  "Date and Time",
  "Financial",
  "Information",
  "Logical",
  "Lookup and Reference",
  "Math and Trigonometry",
  "Statistical",
  "Text",
] as const;
export type Category = (typeof CATEGORIES)[number];

export interface FunctionSpec {
  name: string;
  category: Category;
  syntax: string;
  about: string;
  min: number;
  max: number;
  run: (args: Arg[], scope: Scope) => Arg;
}

export const FUNCTIONS: Record<string, FunctionSpec> = {};

type Run = FunctionSpec["run"];

function arity(syntax: string): [number, number] {
  const inside = syntax.slice(syntax.indexOf("(") + 1, syntax.lastIndexOf(")")).trim();
  if (inside === "") return [0, 0];
  const names = inside.split(",").map((name) => name.trim());
  const open = names.includes("...");
  const fixed = names.filter((name) => name !== "...");
  const required = fixed.filter((name) => !name.startsWith("[")).length;
  return [required, open ? Infinity : fixed.length];
}

let category: Category = "Math and Trigonometry";

function define(syntax: string, about: string, run: Run, ...aliases: string[]) {
  const name = syntax.slice(0, syntax.indexOf("("));
  const [min, max] = arity(syntax);
  FUNCTIONS[name] = { name, category, syntax, about, min, max, run };
  for (const alias of aliases) {
    FUNCTIONS[alias] = { ...FUNCTIONS[name], name: alias, syntax: alias + syntax.slice(name.length) };
  }
}

// ---- Reading arguments --------------------------------------------------

/** One value from an argument. A range of more than one cell is not one value. */
function one(arg: Arg): Scalar {
  if (!isMatrix(arg)) return arg;
  if (arg.rows === 1 && arg.cols === 1) return arg.get(0, 0);
  throw ERR.VALUE;
}

function check(value: Scalar): Scalar {
  if (value instanceof CellError) throw value;
  return value;
}

const num = (arg: Arg): number => toNumber(one(arg));
const whole = (arg: Arg): number => Math.trunc(num(arg));
const str = (arg: Arg): string => toText(one(arg));
const flag = (arg: Arg): boolean => toBoolean(one(arg));
const given = (arg: Arg | undefined): arg is Arg => arg !== undefined && arg !== null;
const numOr = (arg: Arg | undefined, fallback: number) => (given(arg) ? num(arg) : fallback);
const flagOr = (arg: Arg | undefined, fallback: boolean) => (given(arg) ? flag(arg) : fallback);

function finite(value: number): number {
  if (!Number.isFinite(value)) throw ERR.NUM;
  return value;
}

function asMatrix(arg: Arg): Matrix {
  return isMatrix(arg) ? arg : matrixOf([[arg]]);
}

function cells(arg: Arg): Scalar[] {
  if (!isMatrix(arg)) return [arg];
  const out: Scalar[] = [];
  eachCell(arg, (value) => out.push(value));
  return out;
}

/**
 * Numbers the way SUM reads them: inside a range only real numbers count, while
 * a value typed straight into the formula is converted (so "3" and TRUE count).
 */
function numbers(args: Arg[]): number[] {
  const out: number[] = [];
  for (const arg of args) {
    if (isMatrix(arg)) {
      eachCell(arg, (value) => {
        if (value instanceof CellError) throw value;
        if (typeof value === "number") out.push(value);
      });
    } else out.push(toNumber(arg));
  }
  return out;
}

/** Like `numbers`, but text and TRUE/FALSE in a range count too (as 0, 1 and 0). */
function numbersA(args: Arg[]): number[] {
  const out: number[] = [];
  for (const arg of args) {
    if (!isMatrix(arg)) {
      out.push(toNumber(arg));
      continue;
    }
    eachCell(arg, (value) => {
      if (value instanceof CellError) throw value;
      if (typeof value === "number") out.push(value);
      else if (typeof value === "boolean") out.push(value ? 1 : 0);
      else if (typeof value === "string") out.push(0);
    });
  }
  return out;
}

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

function mean(values: number[]): number {
  if (values.length === 0) throw ERR.DIV0;
  return sum(values) / values.length;
}

function variance(values: number[], sample: boolean): number {
  const count = values.length - (sample ? 1 : 0);
  if (count <= 0) throw ERR.DIV0;
  const center = mean(values);
  return sum(values.map((value) => (value - center) ** 2)) / count;
}

/** Two ranges read side by side, keeping only the rows where both are numbers. */
function pairs(a: Arg, b: Arg): [number[], number[]] {
  const left = cells(a);
  const right = cells(b);
  if (left.length !== right.length) throw ERR.NA;
  const xs: number[] = [];
  const ys: number[] = [];
  left.forEach((value, index) => {
    const other = right[index];
    check(value);
    check(other);
    if (typeof value === "number" && typeof other === "number") {
      xs.push(value);
      ys.push(other);
    }
  });
  return [xs, ys];
}

// ---- Criteria, as in SUMIF(range, ">5") ---------------------------------

function wildcard(pattern: string): RegExp {
  const source = pattern
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/~\*/g, "\u0001")
    .replace(/~\?/g, "\u0002")
    .replace(/\*/g, ".*")
    .replace(/\?/g, ".")
    .replace(/\u0001/g, "\\*")
    .replace(/\u0002/g, "\\?");
  return new RegExp(`^${source}$`, "is");
}

function criterion(test: Scalar): (value: Scalar) => boolean {
  if (test instanceof CellError) throw test;
  if (typeof test === "number") return (value) => value === test;
  if (typeof test === "boolean") return (value) => value === test;
  if (test === null) return (value) => value === null || value === "";
  const match = /^(<=|>=|<>|<|>|=)?(.*)$/s.exec(test)!;
  const op = match[1] ?? "=";
  const wanted = parseInput(match[2]).value;
  if (typeof wanted === "number" || typeof wanted === "boolean") {
    return (value) => {
      if (typeof value !== typeof wanted) return op === "<>";
      const order = compareValues(value, wanted);
      if (op === "=") return order === 0;
      if (op === "<>") return order !== 0;
      if (op === "<") return order < 0;
      if (op === ">") return order > 0;
      return op === "<=" ? order <= 0 : order >= 0;
    };
  }
  const textWanted = match[2];
  if (op === "=" || op === "<>") {
    if (textWanted === "") return (value) => (value === null || value === "") === (op === "=");
    const pattern = wildcard(textWanted);
    return (value) => (typeof value === "string" && pattern.test(value)) === (op === "=");
  }
  return (value) => {
    if (typeof value !== "string") return false;
    const order = compareValues(value, textWanted);
    if (op === "<") return order < 0;
    if (op === ">") return order > 0;
    return op === "<=" ? order <= 0 : order >= 0;
  };
}

/** For each cell position, whether every range/criterion pair accepts it. */
function matching(pairsOf: Arg[]): { matrix: Matrix; keep: (row: number, col: number) => boolean } {
  if (pairsOf.length === 0 || pairsOf.length % 2 !== 0) throw ERR.VALUE;
  const tests: { range: Matrix; accepts: (value: Scalar) => boolean }[] = [];
  for (let index = 0; index < pairsOf.length; index += 2) {
    tests.push({ range: asMatrix(pairsOf[index]), accepts: criterion(one(pairsOf[index + 1])) });
  }
  const first = tests[0].range;
  for (const test of tests) {
    if (test.range.rows !== first.rows || test.range.cols !== first.cols) throw ERR.VALUE;
  }
  return {
    matrix: first,
    keep: (row, col) => tests.every((test) => test.accepts(test.range.get(row, col))),
  };
}

/** The numbers of `values` at the positions that pass the criteria. */
function selected(values: Arg, criteria: Arg[]): number[] {
  const source = asMatrix(values);
  const { matrix, keep } = matching(criteria);
  const out: number[] = [];
  eachCell(matrix, (_, row, col) => {
    if (!keep(row, col)) return;
    const value = source.get(row, col);
    if (value instanceof CellError) throw value;
    if (typeof value === "number") out.push(value);
  });
  return out;
}

// ---- Math and trigonometry ----------------------------------------------

category = "Math and Trigonometry";

define("SUM(number1, [number2], ...)", "Adds its arguments.", (args) => sum(numbers(args)));
define(
  "SUMIF(range, criteria, [sum_range])",
  "Adds the cells that meet a condition, such as \">100\".",
  (args) => sum(selected(args[2] ?? args[0], [args[0], args[1]])),
);
define(
  "SUMIFS(sum_range, criteria_range1, criteria1, ...)",
  "Adds the cells that meet every one of several conditions.",
  (args) => sum(selected(args[0], args.slice(1))),
);
define(
  "SUMPRODUCT(array1, [array2], ...)",
  "Multiplies matching cells of the ranges, then adds the products.",
  (args) => {
    const ranges = args.map(asMatrix);
    const first = ranges[0];
    let total = 0;
    for (const range of ranges) {
      if (range.rows !== first.rows || range.cols !== first.cols) throw ERR.VALUE;
    }
    eachCell(first, (_, row, col) => {
      let product = 1;
      for (const range of ranges) {
        const value = check(range.get(row, col));
        product *= typeof value === "number" ? value : 0;
      }
      total += product;
    });
    return total;
  },
);
define("SUMSQ(number1, [number2], ...)", "Adds the squares of its arguments.", (args) =>
  sum(numbers(args).map((value) => value * value)),
);
define("PRODUCT(number1, [number2], ...)", "Multiplies its arguments.", (args) =>
  numbers(args).reduce((total, value) => total * value, 1),
);
define("QUOTIENT(numerator, denominator)", "The whole-number part of a division.", (args) => {
  const bottom = num(args[1]);
  if (bottom === 0) throw ERR.DIV0;
  return Math.trunc(num(args[0]) / bottom);
});
define("MOD(number, divisor)", "The remainder after division; it takes the divisor's sign.", (args) => {
  const value = num(args[0]);
  const divisor = num(args[1]);
  if (divisor === 0) throw ERR.DIV0;
  const rest = value - divisor * Math.floor(value / divisor);
  return Math.abs(rest) < 1e-12 ? 0 : rest;
});
define("ABS(number)", "A number without its sign.", (args) => Math.abs(num(args[0])));
define("SIGN(number)", "1 for a positive number, -1 for a negative one, 0 for zero.", (args) =>
  Math.sign(num(args[0])),
);
define("SQRT(number)", "The positive square root.", (args) => {
  const value = num(args[0]);
  if (value < 0) throw ERR.NUM;
  return Math.sqrt(value);
});
define("POWER(number, power)", "A number raised to a power.", (args) => power(num(args[0]), num(args[1])));
define("EXP(number)", "e raised to a power.", (args) => finite(Math.exp(num(args[0]))));
define("LN(number)", "The natural logarithm.", (args) => logOf(num(args[0])));
define("LOG(number, [base])", "The logarithm to a base you choose; base 10 if you leave it out.", (args) => {
  const base = numOr(args[1], 10);
  if (base <= 0) throw ERR.NUM;
  if (base === 1) throw ERR.DIV0;
  return logOf(num(args[0])) / Math.log(base);
});
define("LOG10(number)", "The base-10 logarithm.", (args) => {
  const value = num(args[0]);
  if (value <= 0) throw ERR.NUM;
  return Math.log10(value);
});
define("PI()", "The value of pi.", () => Math.PI);
define("ROUND(number, num_digits)", "Rounds to a number of decimal places.", (args) =>
  roundTo(num(args[0]), whole(args[1])),
);
define("ROUNDUP(number, num_digits)", "Rounds away from zero.", (args) =>
  roundToward(num(args[0]), whole(args[1]), Math.ceil),
);
define("ROUNDDOWN(number, num_digits)", "Rounds toward zero.", (args) =>
  roundToward(num(args[0]), whole(args[1]), Math.floor),
);
define("MROUND(number, multiple)", "Rounds to the nearest multiple.", (args) => {
  const value = num(args[0]);
  const multiple = num(args[1]);
  if (multiple === 0) return 0;
  if (value * multiple < 0) throw ERR.NUM;
  return roundTo(value / multiple, 0) * multiple;
});
define("CEILING(number, significance)", "Rounds up to a multiple of the significance.", (args) =>
  toMultiple(num(args[0]), num(args[1]), Math.ceil),
);
define("FLOOR(number, significance)", "Rounds down to a multiple of the significance.", (args) =>
  toMultiple(num(args[0]), num(args[1]), Math.floor),
);
define("INT(number)", "Rounds down to the whole number below.", (args) => Math.floor(num(args[0])));
define("TRUNC(number, [num_digits])", "Cuts a number off at a number of decimal places.", (args) =>
  roundToward(num(args[0]), Math.trunc(numOr(args[1], 0)), Math.floor),
);
define("EVEN(number)", "Rounds away from zero to an even whole number.", (args) => {
  const value = num(args[0]);
  return Math.sign(value) * Math.ceil(Math.abs(value) / 2 - 1e-12) * 2;
});
define("ODD(number)", "Rounds away from zero to an odd whole number.", (args) => {
  const value = num(args[0]);
  const up = Math.ceil(Math.abs(value) - 1e-12);
  return (value < 0 ? -1 : 1) * (up % 2 === 1 ? up : up + 1);
});
define("FACT(number)", "The factorial of a number.", (args) => factorial(whole(args[0])));
define("COMBIN(number, number_chosen)", "How many ways to choose items when order does not matter.", (args) => {
  const total = whole(args[0]);
  const chosen = whole(args[1]);
  if (total < 0 || chosen < 0 || chosen > total) throw ERR.NUM;
  let result = 1;
  for (let step = 1; step <= chosen; step += 1) result = (result * (total - chosen + step)) / step;
  return Math.round(result);
});
define("PERMUT(number, number_chosen)", "How many ways to choose items when order matters.", (args) => {
  const total = whole(args[0]);
  const chosen = whole(args[1]);
  if (total < 0 || chosen < 0 || chosen > total) throw ERR.NUM;
  let result = 1;
  for (let step = 0; step < chosen; step += 1) result *= total - step;
  return result;
});
define("GCD(number1, [number2], ...)", "The greatest common divisor.", (args) =>
  wholeNumbers(args).reduce(gcd, 0),
);
define("LCM(number1, [number2], ...)", "The least common multiple.", (args) =>
  wholeNumbers(args).reduce((a, b) => (a === 0 || b === 0 ? 0 : (a / gcd(a, b)) * b), 1),
);
define("RAND()", "A random number from 0 up to 1.", () => Math.random());
define("RANDBETWEEN(bottom, top)", "A random whole number between two numbers.", (args) => {
  const bottom = Math.ceil(num(args[0]));
  const top = Math.floor(num(args[1]));
  if (bottom > top) throw ERR.NUM;
  return bottom + Math.floor(Math.random() * (top - bottom + 1));
});
define("SIN(number)", "The sine of an angle in radians.", (args) => Math.sin(num(args[0])));
define("COS(number)", "The cosine of an angle in radians.", (args) => Math.cos(num(args[0])));
define("TAN(number)", "The tangent of an angle in radians.", (args) => Math.tan(num(args[0])));
define("ASIN(number)", "The angle, in radians, whose sine is the number.", (args) =>
  inUnit(num(args[0]), Math.asin),
);
define("ACOS(number)", "The angle, in radians, whose cosine is the number.", (args) =>
  inUnit(num(args[0]), Math.acos),
);
define("ATAN(number)", "The angle, in radians, whose tangent is the number.", (args) =>
  Math.atan(num(args[0])),
);
define("ATAN2(x_num, y_num)", "The angle, in radians, of the point (x, y).", (args) => {
  const x = num(args[0]);
  const y = num(args[1]);
  if (x === 0 && y === 0) throw ERR.DIV0;
  return Math.atan2(y, x);
});
define("SINH(number)", "The hyperbolic sine.", (args) => finite(Math.sinh(num(args[0]))));
define("COSH(number)", "The hyperbolic cosine.", (args) => finite(Math.cosh(num(args[0]))));
define("TANH(number)", "The hyperbolic tangent.", (args) => Math.tanh(num(args[0])));
define("DEGREES(angle)", "Turns radians into degrees.", (args) => (num(args[0]) * 180) / Math.PI);
define("RADIANS(angle)", "Turns degrees into radians.", (args) => (num(args[0]) * Math.PI) / 180);
define(
  "SUBTOTAL(function_num, ref1, ...)",
  "Summarizes a range with the function a number picks: 1 average, 2 count, 3 count of entries, 4 max, 5 min, 6 product, 7 and 8 standard deviation, 9 sum, 10 and 11 variance.",
  (args, scope) => {
    const names = [
      "AVERAGE",
      "COUNT",
      "COUNTA",
      "MAX",
      "MIN",
      "PRODUCT",
      "STDEV",
      "STDEVP",
      "SUM",
      "VAR",
      "VARP",
    ];
    const pick = whole(args[0]);
    const name = names[(pick > 100 ? pick - 100 : pick) - 1];
    if (!name) throw ERR.VALUE;
    // Other subtotals and filtered rows are left out, and with 101 to 111 rows hidden by hand as well.
    const seen = args.slice(1).map((arg): Arg => {
      const origin = isMatrix(arg) ? arg.origin : undefined;
      const skip = scope.host.passedOver;
      if (!isMatrix(arg) || !origin || !skip) return arg;
      return { ...arg, get: (row, col) => (skip.call(scope.host, origin.sheet, origin.row + row, origin.col + col, pick > 100) ? null : arg.get(row, col)) };
    });
    return FUNCTIONS[name].run(seen, scope);
  },
);

function power(base: number, exponent: number): number {
  if (base === 0 && exponent < 0) throw ERR.DIV0;
  const result = Math.pow(base, exponent);
  if (Number.isNaN(result) || !Number.isFinite(result)) throw ERR.NUM;
  return result;
}

function logOf(value: number): number {
  if (value <= 0) throw ERR.NUM;
  return Math.log(value);
}

function roundToward(value: number, digits: number, pick: (value: number) => number): number {
  const factor = 10 ** Math.abs(digits);
  const size = Math.abs(value);
  const scaled = digits >= 0 ? size * factor : size / factor;
  // Undo binary noise first, so 1.1 * 10 does not round up to 12.
  const stepped = pick(Number(scaled.toPrecision(15)));
  return Math.sign(value) * (digits >= 0 ? stepped / factor : stepped * factor);
}

function toMultiple(value: number, step: number, pick: (value: number) => number): number {
  if (step === 0) return 0;
  if (value > 0 && step < 0) throw ERR.NUM;
  const size = Math.abs(step);
  return pick(Number((value / size).toPrecision(15))) * size;
}

function factorial(value: number): number {
  if (value < 0) throw ERR.NUM;
  let result = 1;
  for (let step = 2; step <= value; step += 1) result *= step;
  return finite(result);
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function wholeNumbers(args: Arg[]): number[] {
  return numbers(args).map((value) => {
    if (value < 0) throw ERR.NUM;
    return Math.trunc(value);
  });
}

function inUnit(value: number, apply: (value: number) => number): number {
  if (value < -1 || value > 1) throw ERR.NUM;
  return apply(value);
}

// ---- Statistical --------------------------------------------------------

category = "Statistical";

define("AVERAGE(number1, [number2], ...)", "The arithmetic mean of its arguments.", (args) =>
  mean(numbers(args)),
);
define(
  "AVERAGEA(value1, [value2], ...)",
  "The mean of its arguments, counting text as 0 and TRUE as 1.",
  (args) => mean(numbersA(args)),
);
define(
  "AVERAGEIF(range, criteria, [average_range])",
  "The mean of the cells that meet a condition.",
  (args) => mean(selected(args[2] ?? args[0], [args[0], args[1]])),
);
define(
  "AVERAGEIFS(average_range, criteria_range1, criteria1, ...)",
  "The mean of the cells that meet every one of several conditions.",
  (args) => mean(selected(args[0], args.slice(1))),
);
define("COUNT(value1, [value2], ...)", "How many of its arguments are numbers.", (args) => {
  let count = 0;
  for (const arg of args) {
    if (isMatrix(arg)) eachCell(arg, (value) => (count += typeof value === "number" ? 1 : 0));
    else if (typeof arg === "number" || typeof arg === "boolean") count += 1;
    else if (typeof arg === "string" && parseInput(arg).value !== arg) count += 1;
  }
  return count;
});
define("COUNTA(value1, [value2], ...)", "How many of its arguments are not empty.", (args) => {
  let count = 0;
  for (const arg of args) {
    if (isMatrix(arg)) eachCell(arg, (value) => (count += value === null ? 0 : 1));
    else if (arg !== null) count += 1;
  }
  return count;
});
define("COUNTBLANK(range)", "How many cells in a range are empty.", (args) => {
  let count = 0;
  eachCell(asMatrix(args[0]), (value) => (count += value === null || value === "" ? 1 : 0));
  return count;
});
define("COUNTIF(range, criteria)", "How many cells meet a condition.", (args) => countMatching(args));
define(
  "COUNTIFS(criteria_range1, criteria1, ...)",
  "How many cells meet every one of several conditions.",
  (args) => countMatching(args),
);
define("MAX(number1, [number2], ...)", "The largest of its arguments.", (args) => {
  const values = numbers(args);
  return values.length === 0 ? 0 : Math.max(...values);
});
define("MIN(number1, [number2], ...)", "The smallest of its arguments.", (args) => {
  const values = numbers(args);
  return values.length === 0 ? 0 : Math.min(...values);
});
define(
  "MAXIFS(max_range, criteria_range1, criteria1, ...)",
  "The largest of the cells that meet every condition.",
  (args) => {
    const values = selected(args[0], args.slice(1));
    return values.length === 0 ? 0 : Math.max(...values);
  },
);
define(
  "MINIFS(min_range, criteria_range1, criteria1, ...)",
  "The smallest of the cells that meet every condition.",
  (args) => {
    const values = selected(args[0], args.slice(1));
    return values.length === 0 ? 0 : Math.min(...values);
  },
);
define("MEDIAN(number1, [number2], ...)", "The middle value of its arguments.", (args) => {
  const values = sorted(args);
  const middle = values.length >> 1;
  return values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2;
});
define(
  "MODE(number1, [number2], ...)",
  "The value that appears most often.",
  (args) => {
    const counts = new Map<number, number>();
    let best: number | null = null;
    for (const value of numbers(args)) {
      const count = (counts.get(value) ?? 0) + 1;
      counts.set(value, count);
      if (count > 1 && (best === null || count > counts.get(best)!)) best = value;
    }
    if (best === null) throw ERR.NA;
    return best;
  },
  "MODE.SNGL",
);
define(
  "STDEV(number1, [number2], ...)",
  "The standard deviation of a sample.",
  (args) => Math.sqrt(variance(numbers(args), true)),
  "STDEV.S",
);
define(
  "STDEVP(number1, [number2], ...)",
  "The standard deviation of a whole population.",
  (args) => Math.sqrt(variance(numbers(args), false)),
  "STDEV.P",
);
define(
  "VAR(number1, [number2], ...)",
  "The variance of a sample.",
  (args) => variance(numbers(args), true),
  "VAR.S",
);
define(
  "VARP(number1, [number2], ...)",
  "The variance of a whole population.",
  (args) => variance(numbers(args), false),
  "VAR.P",
);
define("LARGE(array, k)", "The k-th largest value in a range.", (args) => {
  const values = sorted([args[0]]);
  const k = whole(args[1]);
  if (k < 1 || k > values.length) throw ERR.NUM;
  return values[values.length - k];
});
define("SMALL(array, k)", "The k-th smallest value in a range.", (args) => {
  const values = sorted([args[0]]);
  const k = whole(args[1]);
  if (k < 1 || k > values.length) throw ERR.NUM;
  return values[k - 1];
});
define(
  "RANK(number, ref, [order])",
  "Where a number stands in a list: 1 is the largest, or the smallest when order is not 0.",
  (args) => {
    const value = num(args[0]);
    const values = numbers([asMatrix(args[1])]);
    if (!values.includes(value)) throw ERR.NA;
    const ascending = numOr(args[2], 0) !== 0;
    return 1 + values.filter((other) => (ascending ? other < value : other > value)).length;
  },
  "RANK.EQ",
);
define(
  "PERCENTILE(array, k)",
  "The value below which a share k (from 0 to 1) of the data falls.",
  (args) => percentile(sorted([args[0]]), num(args[1])),
  "PERCENTILE.INC",
);
define(
  "QUARTILE(array, quart)",
  "A quartile of the data: 0 minimum, 1 first quartile, 2 median, 3 third quartile, 4 maximum.",
  (args) => {
    const quart = whole(args[1]);
    if (quart < 0 || quart > 4) throw ERR.NUM;
    return percentile(sorted([args[0]]), quart / 4);
  },
  "QUARTILE.INC",
);
define("GEOMEAN(number1, [number2], ...)", "The geometric mean of positive numbers.", (args) => {
  const values = numbers(args);
  if (values.length === 0 || values.some((value) => value <= 0)) throw ERR.NUM;
  return Math.exp(mean(values.map(Math.log)));
});
define("AVEDEV(number1, [number2], ...)", "The average distance of the values from their mean.", (args) => {
  const values = numbers(args);
  const center = mean(values);
  return mean(values.map((value) => Math.abs(value - center)));
});
define("DEVSQ(number1, [number2], ...)", "The sum of squared distances from the mean.", (args) => {
  const values = numbers(args);
  const center = mean(values);
  return sum(values.map((value) => (value - center) ** 2));
});
define("CORREL(array1, array2)", "The correlation between two sets of values.", (args) => {
  const fit = regression(args[1], args[0]);
  const bottom = Math.sqrt(fit.sxx * fit.syy);
  if (bottom === 0) throw ERR.DIV0;
  return fit.sxy / bottom;
});
define(
  "COVAR(array1, array2)",
  "The covariance of two sets of values, treated as a population.",
  (args) => {
    const fit = regression(args[1], args[0]);
    return fit.sxy / fit.count;
  },
  "COVARIANCE.P",
);
define("COVARIANCE.S(array1, array2)", "The covariance of two sets of values, treated as a sample.", (args) => {
  const fit = regression(args[1], args[0]);
  if (fit.count < 2) throw ERR.DIV0;
  return fit.sxy / (fit.count - 1);
});
define("SLOPE(known_ys, known_xs)", "The slope of the best-fit line through the points.", (args) =>
  regression(args[0], args[1]).slope(),
);
define("INTERCEPT(known_ys, known_xs)", "Where the best-fit line through the points crosses the y axis.", (args) => {
  const fit = regression(args[0], args[1]);
  return fit.meanY - fit.slope() * fit.meanX;
});
define("RSQ(known_ys, known_xs)", "How much of the variation the best-fit line explains (R squared).", (args) => {
  const fit = regression(args[0], args[1]);
  const bottom = fit.sxx * fit.syy;
  if (bottom === 0) throw ERR.DIV0;
  return (fit.sxy * fit.sxy) / bottom;
});
define(
  "FORECAST(x, known_ys, known_xs)",
  "The value the best-fit line predicts at x.",
  (args) => {
    const fit = regression(args[1], args[2]);
    return fit.meanY + fit.slope() * (num(args[0]) - fit.meanX);
  },
  "FORECAST.LINEAR",
);

function countMatching(args: Arg[]): number {
  const { matrix, keep } = matching(args);
  let count = 0;
  eachCell(matrix, (_, row, col) => (count += keep(row, col) ? 1 : 0));
  return count;
}

function sorted(args: Arg[]): number[] {
  const values = numbers(args).sort((a, b) => a - b);
  if (values.length === 0) throw ERR.NUM;
  return values;
}

function percentile(values: number[], share: number): number {
  if (share < 0 || share > 1) throw ERR.NUM;
  const position = share * (values.length - 1);
  const below = Math.floor(position);
  const above = Math.min(below + 1, values.length - 1);
  return values[below] + (values[above] - values[below]) * (position - below);
}

function regression(ysArg: Arg, xsArg: Arg) {
  const [ys, xs] = pairs(ysArg, xsArg);
  if (xs.length === 0) throw ERR.DIV0;
  const meanX = mean(xs);
  const meanY = mean(ys);
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  xs.forEach((x, index) => {
    sxx += (x - meanX) ** 2;
    syy += (ys[index] - meanY) ** 2;
    sxy += (x - meanX) * (ys[index] - meanY);
  });
  return {
    count: xs.length,
    meanX,
    meanY,
    sxx,
    syy,
    sxy,
    slope: () => {
      if (sxx === 0) throw ERR.DIV0;
      return sxy / sxx;
    },
  };
}

// ---- Logical ------------------------------------------------------------

category = "Logical";

define(
  "IF(logical_test, [value_if_true], [value_if_false])",
  "One value when a test is true, another when it is false.",
  (args) => {
    if (flag(args[0])) return args.length > 1 ? args[1] ?? 0 : true;
    return args.length > 2 ? args[2] ?? 0 : false;
  },
);
define(
  "IFS(logical_test1, value_if_true1, ...)",
  "The value that goes with the first test that is true.",
  (args) => {
    for (let index = 0; index + 1 < args.length; index += 2) {
      if (flag(args[index])) return args[index + 1];
    }
    throw ERR.NA;
  },
);
define("IFERROR(value, value_if_error)", "A fallback to use when a formula gives an error.", (args) => {
  const value = isMatrix(args[0]) && args[0].rows * args[0].cols === 1 ? args[0].get(0, 0) : args[0];
  return value instanceof CellError ? args[1] : args[0];
});
define("IFNA(value, value_if_na)", "A fallback to use when a formula gives #N/A.", (args) => {
  const value = isMatrix(args[0]) && args[0].rows * args[0].cols === 1 ? args[0].get(0, 0) : args[0];
  return value instanceof CellError && value.code === "#N/A" ? args[1] : args[0];
});
define("AND(logical1, [logical2], ...)", "TRUE when every argument is true.", (args) =>
  logicals(args).every(Boolean),
);
define("OR(logical1, [logical2], ...)", "TRUE when any argument is true.", (args) =>
  logicals(args).some(Boolean),
);
define("XOR(logical1, [logical2], ...)", "TRUE when an odd number of arguments are true.", (args) =>
  logicals(args).filter(Boolean).length % 2 === 1,
);
define("NOT(logical)", "Turns TRUE into FALSE and FALSE into TRUE.", (args) => !flag(args[0]));
define(
  "SWITCH(expression, value1, result1, ...)",
  "Compares one value against a list and returns the matching result; a last unpaired argument is the default.",
  (args) => {
    const subject = check(one(args[0]));
    const rest = args.slice(1);
    for (let index = 0; index + 1 < rest.length; index += 2) {
      if (compareValues(subject, check(one(rest[index]))) === 0) return rest[index + 1];
    }
    if (rest.length % 2 === 1) return rest[rest.length - 1];
    throw ERR.NA;
  },
);
define("TRUE()", "The logical value TRUE.", () => true);
define("FALSE()", "The logical value FALSE.", () => false);

function logicals(args: Arg[]): boolean[] {
  const out: boolean[] = [];
  for (const arg of args) {
    if (isMatrix(arg)) {
      eachCell(arg, (value) => {
        if (value instanceof CellError) throw value;
        if (typeof value === "boolean") out.push(value);
        else if (typeof value === "number") out.push(value !== 0);
      });
    } else out.push(toBoolean(arg));
  }
  if (out.length === 0) throw ERR.VALUE;
  return out;
}

// ---- Text ---------------------------------------------------------------

category = "Text";

define(
  "CONCATENATE(text1, [text2], ...)",
  "Joins pieces of text into one.",
  (args) => args.map(str).join(""),
);
define("CONCAT(text1, [text2], ...)", "Joins text, including every cell of a range.", (args) =>
  args.flatMap((arg) => cells(arg).map(toText)).join(""),
);
define(
  "TEXTJOIN(delimiter, ignore_empty, text1, ...)",
  "Joins text with a separator between the pieces.",
  (args) => {
    const skip = flag(args[1]);
    const pieces = args.slice(2).flatMap((arg) => cells(arg).map(toText));
    return (skip ? pieces.filter((piece) => piece !== "") : pieces).join(str(args[0]));
  },
);
define("LEFT(text, [num_chars])", "The first characters of some text.", (args) =>
  str(args[0]).slice(0, count(args[1], 1)),
);
define("RIGHT(text, [num_chars])", "The last characters of some text.", (args) => {
  const text = str(args[0]);
  const length = count(args[1], 1);
  return length === 0 ? "" : text.slice(-length);
});
define("MID(text, start_num, num_chars)", "Characters from the middle of some text.", (args) => {
  const start = whole(args[1]);
  if (start < 1) throw ERR.VALUE;
  return str(args[0]).slice(start - 1, start - 1 + count(args[2], 0));
});
define("LEN(text)", "How many characters some text has.", (args) => str(args[0]).length);
define("LOWER(text)", "Text in lower case.", (args) => str(args[0]).toLowerCase());
define("UPPER(text)", "Text in upper case.", (args) => str(args[0]).toUpperCase());
define("PROPER(text)", "Text with the first letter of each word capitalized.", (args) =>
  str(args[0])
    .toLowerCase()
    .replace(/(^|[^a-z])([a-z])/g, (_, before: string, letter: string) => before + letter.toUpperCase()),
);
define("TRIM(text)", "Text without extra spaces: none at the ends, one between words.", (args) =>
  str(args[0]).replace(/ +/g, " ").replace(/^ | $/g, ""),
);
define("TEXT(value, format_text)", "A number written out in a format you give, such as \"0.00\".", (args) =>
  formatAsText(check(one(args[0])), str(args[1])),
);
define("VALUE(text)", "The number that a piece of text stands for.", (args) => num(args[0]));
define(
  "FIND(find_text, within_text, [start_num])",
  "Where one piece of text starts inside another. Capital letters matter.",
  (args) => locate(str(args[0]), str(args[1]), numOr(args[2], 1), true),
);
define(
  "SEARCH(find_text, within_text, [start_num])",
  "Where one piece of text starts inside another. Capital letters do not matter, and * and ? are wildcards.",
  (args) => locate(str(args[0]), str(args[1]), numOr(args[2], 1), false),
);
define(
  "SUBSTITUTE(text, old_text, new_text, [instance_num])",
  "Swaps one piece of text for another, every time it appears or only the time you pick.",
  (args) => {
    const text = str(args[0]);
    const from = str(args[1]);
    const to = str(args[2]);
    if (from === "") return text;
    if (!given(args[3])) return text.split(from).join(to);
    const wanted = whole(args[3]);
    if (wanted < 1) throw ERR.VALUE;
    let at = -1;
    for (let seen = 0; seen < wanted; seen += 1) {
      at = text.indexOf(from, at + 1);
      if (at < 0) return text;
    }
    return text.slice(0, at) + to + text.slice(at + from.length);
  },
);
define(
  "REPLACE(old_text, start_num, num_chars, new_text)",
  "Swaps characters at a position for other text.",
  (args) => {
    const text = str(args[0]);
    const start = whole(args[1]);
    const length = whole(args[2]);
    if (start < 1 || length < 0) throw ERR.VALUE;
    return text.slice(0, start - 1) + str(args[3]) + text.slice(start - 1 + length);
  },
);
define("REPT(text, number_times)", "Text repeated a number of times.", (args) => {
  const times = whole(args[1]);
  if (times < 0) throw ERR.VALUE;
  const text = str(args[0]);
  if (text.length * times > 32_767) throw ERR.VALUE;
  return text.repeat(times);
});
define("EXACT(text1, text2)", "TRUE when two pieces of text match exactly, capitals included.", (args) =>
  str(args[0]) === str(args[1]),
);
define(
  "FIXED(number, [decimals], [no_commas])",
  "A number as text with a fixed number of decimals.",
  (args) => {
    const decimals = Math.max(0, Math.min(15, Math.trunc(numOr(args[1], 2))));
    const body = flagOr(args[2], false) ? "0" : "#,##0";
    return formatAsText(num(args[0]), decimals > 0 ? `${body}.${"0".repeat(decimals)}` : body);
  },
);
define("DOLLAR(number, [decimals])", "A number as text in a currency format.", (args) => {
  const decimals = Math.max(0, Math.min(15, Math.trunc(numOr(args[1], 2))));
  const body = decimals > 0 ? `$#,##0.${"0".repeat(decimals)}` : "$#,##0";
  return formatAsText(num(args[0]), `${body};(${body})`);
});
define("CHAR(number)", "The character with a given code.", (args) => {
  const code = whole(args[0]);
  if (code < 1 || code > 255) throw ERR.VALUE;
  return String.fromCharCode(code);
});
define("CODE(text)", "The code of the first character of some text.", (args) => {
  const text = str(args[0]);
  if (text === "") throw ERR.VALUE;
  return text.charCodeAt(0);
});
define("T(value)", "The value if it is text, and empty text otherwise.", (args) => {
  const value = check(one(args[0]));
  return typeof value === "string" ? value : "";
});

function count(arg: Arg | undefined, fallback: number): number {
  const value = given(arg) ? whole(arg) : fallback;
  if (value < 0) throw ERR.VALUE;
  return value;
}

function locate(needle: string, haystack: string, start: number, exact: boolean): number {
  const from = Math.trunc(start);
  if (from < 1 || from > haystack.length + 1) throw ERR.VALUE;
  if (exact) {
    const at = haystack.indexOf(needle, from - 1);
    if (at < 0) throw ERR.VALUE;
    return at + 1;
  }
  const pattern = new RegExp(wildcard(needle).source.slice(1, -1), "is");
  const found = pattern.exec(haystack.slice(from - 1));
  if (!found) throw ERR.VALUE;
  return found.index + from;
}

// ---- Date and time ------------------------------------------------------

category = "Date and Time";

/** A date argument as a whole serial day. */
function day(arg: Arg): number {
  const serial = num(arg);
  if (serial < 0) throw ERR.NUM;
  return Math.floor(serial);
}

define("DATE(year, month, day)", "The date made of a year, a month and a day.", (args) => {
  let year = whole(args[0]);
  if (year < 0 || year > 9999) throw ERR.NUM;
  if (year < 1900) year += 1900;
  const serial = serialOf(year, whole(args[1]), whole(args[2]));
  if (serial < 0) throw ERR.NUM;
  return serial;
});
define("YEAR(serial_number)", "The year of a date.", (args) => partsOf(day(args[0])).year);
define("MONTH(serial_number)", "The month of a date, 1 to 12.", (args) => partsOf(day(args[0])).month);
define("DAY(serial_number)", "The day of the month of a date, 1 to 31.", (args) => partsOf(day(args[0])).day);
define("HOUR(serial_number)", "The hour of a time, 0 to 23.", (args) => partsOf(num(args[0])).hour);
define("MINUTE(serial_number)", "The minute of a time, 0 to 59.", (args) => partsOf(num(args[0])).minute);
define("SECOND(serial_number)", "The second of a time, 0 to 59.", (args) => partsOf(num(args[0])).second);
define("TIME(hour, minute, second)", "The time made of hours, minutes and seconds.", (args) => {
  const seconds = whole(args[0]) * 3600 + whole(args[1]) * 60 + whole(args[2]);
  if (seconds < 0) throw ERR.NUM;
  return (seconds % 86_400) / 86_400;
});
define("TODAY()", "Today's date.", (_, scope) => Math.floor(scope.host.now()));
define("NOW()", "The current date and time.", (_, scope) => scope.host.now());
define("DATEVALUE(date_text)", "The date that a piece of text stands for.", (args) => {
  const parsed = parseInput(str(args[0])).value;
  if (typeof parsed !== "number") throw ERR.VALUE;
  return Math.floor(parsed);
});
define("TIMEVALUE(time_text)", "The time that a piece of text stands for.", (args) => {
  const parsed = parseInput(str(args[0])).value;
  if (typeof parsed !== "number") throw ERR.VALUE;
  return parsed - Math.floor(parsed);
});
define(
  "WEEKDAY(serial_number, [return_type])",
  "The day of the week as a number: 1 is Sunday, or Monday when the type is 2.",
  (args) => {
    const weekday = partsOf(day(args[0])).weekday;
    const type = Math.trunc(numOr(args[1], 1));
    if (type === 1) return weekday + 1;
    if (type === 2) return ((weekday + 6) % 7) + 1;
    if (type === 3) return (weekday + 6) % 7;
    throw ERR.NUM;
  },
);
define(
  "WEEKNUM(serial_number, [return_type])",
  "The week of the year a date falls in. Weeks start on Sunday, or on Monday when the type is 2.",
  (args) => {
    const serial = day(args[0]);
    const type = Math.trunc(numOr(args[1], 1));
    if (type !== 1 && type !== 2) throw ERR.NUM;
    const first = serialOf(partsOf(serial).year, 1, 1);
    const offset = (partsOf(first).weekday + (type === 2 ? 6 : 0)) % 7;
    return Math.floor((serial - first + offset) / 7) + 1;
  },
);
define("EDATE(start_date, months)", "The date a number of months before or after another.", (args) =>
  addMonths(day(args[0]), whole(args[1]), false),
);
define(
  "EOMONTH(start_date, months)",
  "The last day of the month a number of months before or after a date.",
  (args) => addMonths(day(args[0]), whole(args[1]), true),
);
define("DAYS(end_date, start_date)", "The number of days between two dates.", (args) => day(args[0]) - day(args[1]));
define(
  "DAYS360(start_date, end_date, [method])",
  "The number of days between two dates in a year of twelve 30-day months.",
  (args) => days360(day(args[0]), day(args[1]), flagOr(args[2], false)),
);
define(
  "DATEDIF(start_date, end_date, unit)",
  "The time between two dates in whole years (\"Y\"), months (\"M\") or days (\"D\"); \"YM\", \"MD\" and \"YD\" leave out the larger units.",
  (args) => {
    const start = day(args[0]);
    const end = day(args[1]);
    if (start > end) throw ERR.NUM;
    const a = partsOf(start);
    const b = partsOf(end);
    const months = (b.year - a.year) * 12 + b.month - a.month - (b.day < a.day ? 1 : 0);
    switch (str(args[2]).toUpperCase()) {
      case "Y":
        return Math.floor(months / 12);
      case "M":
        return months;
      case "D":
        return end - start;
      case "YM":
        return months % 12;
      case "MD":
        return end - addMonths(start, months, false);
      case "YD":
        return end - addMonths(start, Math.floor(months / 12) * 12, false);
      default:
        throw ERR.NUM;
    }
  },
);
define(
  "YEARFRAC(start_date, end_date, [basis])",
  "The part of a year between two dates. Basis 0 counts 30-day months, 1 actual days, 2 actual days over 360, 3 actual days over 365.",
  (args) => {
    let start = day(args[0]);
    let end = day(args[1]);
    if (start > end) [start, end] = [end, start];
    const basis = Math.trunc(numOr(args[2], 0));
    if (basis === 0) return days360(start, end, false) / 360;
    if (basis === 4) return days360(start, end, true) / 360;
    if (basis === 2) return (end - start) / 360;
    if (basis === 3) return (end - start) / 365;
    if (basis !== 1) throw ERR.NUM;
    const a = partsOf(start);
    const b = partsOf(end);
    if (a.year === b.year) return (end - start) / (isLeapYear(a.year) ? 366 : 365);
    let total = 0;
    for (let year = a.year; year <= b.year; year += 1) total += isLeapYear(year) ? 366 : 365;
    return (end - start) / (total / (b.year - a.year + 1));
  },
);
define(
  "NETWORKDAYS(start_date, end_date, [holidays])",
  "The number of working days between two dates, counting both, without weekends or the holidays you list.",
  (args) => {
    const start = day(args[0]);
    const end = day(args[1]);
    const off = holidays(args[2]);
    const step = start <= end ? 1 : -1;
    let total = 0;
    for (let at = start; at !== end + step; at += step) if (isWorkday(at, off)) total += step;
    return total;
  },
);
define(
  "WORKDAY(start_date, days, [holidays])",
  "The date a number of working days before or after another.",
  (args) => {
    let at = day(args[0]);
    let left = whole(args[1]);
    const off = holidays(args[2]);
    const step = left < 0 ? -1 : 1;
    while (left !== 0) {
      at += step;
      if (isWorkday(at, off)) left -= step;
    }
    return at;
  },
);

function addMonths(serial: number, months: number, toEnd: boolean): number {
  const date = partsOf(serial);
  const index = date.year * 12 + (date.month - 1) + months;
  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;
  const last = daysInMonth(year, month);
  const result = serialOf(year, month, toEnd ? last : Math.min(date.day, last));
  if (result < 0) throw ERR.NUM;
  return result;
}

function days360(start: number, end: number, european: boolean): number {
  const a = partsOf(start);
  const b = partsOf(end);
  let dayA = a.day;
  let dayB = b.day;
  if (european) {
    dayA = Math.min(dayA, 30);
    dayB = Math.min(dayB, 30);
  } else {
    const lastOfFebruary = (date: typeof a) => date.month === 2 && date.day === daysInMonth(date.year, 2);
    if (lastOfFebruary(a)) dayA = 30;
    if (dayB === 31 && dayA >= 30) dayB = 30;
    if (dayA === 31) dayA = 30;
  }
  return (b.year - a.year) * 360 + (b.month - a.month) * 30 + (dayB - dayA);
}

function holidays(arg: Arg | undefined): Set<number> {
  const off = new Set<number>();
  if (!given(arg)) return off;
  for (const value of cells(arg)) {
    if (value !== null) off.add(Math.floor(toNumber(value)));
  }
  return off;
}

function isWorkday(serial: number, off: Set<number>): boolean {
  const weekday = partsOf(serial).weekday;
  return weekday !== 0 && weekday !== 6 && !off.has(serial);
}

// ---- Lookup and reference -----------------------------------------------

category = "Lookup and Reference";

define(
  "VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])",
  "Finds a value in the first column of a table and returns what is in another column of that row. Pass FALSE as the last argument for an exact match.",
  (args) => {
    const table = asMatrix(args[1]);
    const column = whole(args[2]);
    if (column < 1) throw ERR.VALUE;
    if (column > table.cols) throw ERR.REF;
    const row = position(check(one(args[0])), line(table, "col", 0), flagOr(args[3], true) ? 1 : 0);
    return table.get(row, column - 1);
  },
);
define(
  "HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup])",
  "Finds a value in the first row of a table and returns what is in another row of that column.",
  (args) => {
    const table = asMatrix(args[1]);
    const row = whole(args[2]);
    if (row < 1) throw ERR.VALUE;
    if (row > table.rows) throw ERR.REF;
    const col = position(check(one(args[0])), line(table, "row", 0), flagOr(args[3], true) ? 1 : 0);
    return table.get(row - 1, col);
  },
);
define(
  "LOOKUP(lookup_value, lookup_vector, [result_vector])",
  "Finds a value in a sorted row or column and returns the value at the same position in another.",
  (args) => {
    const source = asMatrix(args[1]);
    const along = source.cols > source.rows ? "row" : "col";
    const at = position(check(one(args[0])), line(source, along, 0), 1);
    if (!given(args[2])) {
      return along === "row" ? source.get(source.rows - 1, at) : source.get(at, source.cols - 1);
    }
    const result = asMatrix(args[2]);
    return result.cols > result.rows ? result.get(0, at) : result.get(at, 0);
  },
);
define(
  "XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode])",
  "Finds a value in one row or column and returns the value at the same position in another. Match mode 0 is exact, -1 falls back to the next smaller value, 1 to the next larger.",
  (args) => {
    const source = asMatrix(args[1]);
    const result = asMatrix(args[2]);
    const along = source.cols > source.rows ? "row" : "col";
    const values = line(source, along, 0);
    const wanted = check(one(args[0]));
    const mode = Math.trunc(numOr(args[4], 0));
    let at = values.findIndex((value) => sameKind(value, wanted) && compareValues(value, wanted) === 0);
    if (at < 0 && mode !== 0) {
      let best: Scalar = null;
      values.forEach((value, index) => {
        if (!sameKind(value, wanted)) return;
        const order = compareValues(value, wanted);
        if (mode < 0 ? order > 0 : order < 0) return;
        if (best === null || (mode < 0 ? compareValues(value, best) > 0 : compareValues(value, best) < 0)) {
          best = value;
          at = index;
        }
      });
    }
    if (at < 0) {
      if (given(args[3])) return args[3];
      throw ERR.NA;
    }
    return along === "row" ? result.get(0, at) : result.get(at, 0);
  },
);
define(
  "INDEX(array, row_num, [column_num])",
  "The value at a row and column of a range.",
  (args) => {
    const table = asMatrix(args[0]);
    let row = Math.trunc(numOr(args[1], 0));
    let col = Math.trunc(numOr(args[2], 0));
    // One number picks along a single row or column.
    if (!given(args[2]) && table.rows === 1 && table.cols > 1) [row, col] = [1, row];
    if (row < 0 || col < 0) throw ERR.VALUE;
    if (row > table.rows || col > table.cols) throw ERR.REF;
    if (row === 0 && table.rows === 1) row = 1;
    if (col === 0 && table.cols === 1) col = 1;
    if (row > 0 && col > 0) return table.get(row - 1, col - 1);
    return slice(table, row === 0 ? 0 : row - 1, col === 0 ? 0 : col - 1, row === 0 ? table.rows : 1, col === 0 ? table.cols : 1);
  },
);
define(
  "MATCH(lookup_value, lookup_array, [match_type])",
  "The position of a value in a row or column. Match type 0 is exact; 1 (the default) and -1 expect sorted data.",
  (args) => {
    const source = asMatrix(args[1]);
    if (source.rows > 1 && source.cols > 1) throw ERR.NA;
    const values = line(source, source.cols > 1 ? "row" : "col", 0);
    return position(check(one(args[0])), values, Math.sign(numOr(args[2], 1))) + 1;
  },
);
define("CHOOSE(index_num, value1, [value2], ...)", "Picks one of its values by number.", (args) => {
  const pick = whole(args[0]);
  if (pick < 1 || pick >= args.length) throw ERR.VALUE;
  return args[pick];
});
define("ROW([reference])", "The row number of a cell.", (args, scope) =>
  given(args[0]) ? origin(args[0]).row + 1 : scope.row + 1,
);
define("COLUMN([reference])", "The column number of a cell.", (args, scope) =>
  given(args[0]) ? origin(args[0]).col + 1 : scope.col + 1,
);
define("ROWS(array)", "How many rows a range has.", (args) => asMatrix(args[0]).rows);
define("COLUMNS(array)", "How many columns a range has.", (args) => asMatrix(args[0]).cols);
define(
  "OFFSET(reference, rows, cols, [height], [width])",
  "A range a number of rows and columns away from a starting cell.",
  (args, scope) => {
    const start = origin(args[0]);
    const source = asMatrix(args[0]);
    const top = start.row + whole(args[1]);
    const left = start.col + whole(args[2]);
    const height = given(args[3]) ? whole(args[3]) : source.rows;
    const width = given(args[4]) ? whole(args[4]) : source.cols;
    const size = scope.host.size(start.sheet);
    if (height < 1 || width < 1) throw ERR.REF;
    if (top < 0 || left < 0 || top + height > size.rows || left + width > size.cols) throw ERR.REF;
    return rangeMatrix(scope.host, start.sheet, top, left, top + height - 1, left + width - 1);
  },
);
define("INDIRECT(ref_text)", "The cell or range that a piece of text names, such as \"B2\".", (args, scope) => {
  const text = str(args[0]);
  const bang = text.lastIndexOf("!");
  const name = bang < 0 ? "" : text.slice(0, bang).replace(/^'|'$/g, "");
  const sheet = bang < 0 ? scope.sheet : scope.host.sheetIndex(name);
  const range = parseRangeName(text.slice(bang + 1));
  if (sheet < 0 || !range) throw ERR.REF;
  const size = scope.host.size(sheet);
  if (range.bottom >= size.rows || range.right >= size.cols) throw ERR.REF;
  return rangeMatrix(scope.host, sheet, range.top, range.left, range.bottom, range.right);
});

function origin(arg: Arg): { sheet: number; row: number; col: number } {
  if (!isMatrix(arg) || !arg.origin) throw ERR.VALUE;
  return arg.origin;
}

function slice(matrix: Matrix, top: number, left: number, rows: number, cols: number): Matrix {
  return {
    rows,
    cols,
    get: (row, col) => matrix.get(top + row, left + col),
    origin: matrix.origin && {
      sheet: matrix.origin.sheet,
      row: matrix.origin.row + top,
      col: matrix.origin.col + left,
    },
  };
}

function line(matrix: Matrix, along: "row" | "col", index: number): Scalar[] {
  const out: Scalar[] = [];
  const length = along === "row" ? matrix.cols : matrix.rows;
  for (let at = 0; at < length; at += 1) {
    out.push(along === "row" ? matrix.get(index, at) : matrix.get(at, index));
  }
  return out;
}

function sameKind(a: Scalar, b: Scalar): boolean {
  return a !== null && !(a instanceof CellError) && typeof a === typeof b;
}

/**
 * Where `wanted` sits in a list. Mode 0 wants an exact match (text may use
 * wildcards); 1 takes the last value that is not larger, from a list sorted
 * upward; -1 takes the last value that is not smaller, from one sorted downward.
 */
function position(wanted: Scalar, values: Scalar[], mode: number): number {
  if (mode === 0) {
    const pattern = typeof wanted === "string" && /[*?]/.test(wanted) ? wildcard(wanted) : null;
    const at = values.findIndex((value) =>
      pattern
        ? typeof value === "string" && pattern.test(value)
        : sameKind(value, wanted) && compareValues(value, wanted) === 0,
    );
    if (at < 0) throw ERR.NA;
    return at;
  }
  let found = -1;
  for (let index = 0; index < values.length; index += 1) {
    const value = values[index];
    if (!sameKind(value, wanted)) continue;
    const order = compareValues(value, wanted);
    if (mode > 0 ? order <= 0 : order >= 0) found = index;
    else break;
  }
  if (found < 0) throw ERR.NA;
  return found;
}

// ---- Financial ----------------------------------------------------------

category = "Financial";

function futureValue(rate: number, periods: number, payment: number, present: number, due: number) {
  if (rate === 0) return -(present + payment * periods);
  const growth = (1 + rate) ** periods;
  return -(present * growth + (payment * (1 + rate * due) * (growth - 1)) / rate);
}

function payment(rate: number, periods: number, present: number, future: number, due: number) {
  if (periods === 0) throw ERR.NUM;
  if (rate === 0) return -(present + future) / periods;
  const growth = (1 + rate) ** periods;
  return (-rate * (present * growth + future)) / ((1 + rate * due) * (growth - 1));
}

function interestPart(
  rate: number,
  period: number,
  periods: number,
  present: number,
  future: number,
  due: number,
): number {
  if (period < 1 || period > periods) throw ERR.NUM;
  const each = payment(rate, periods, present, future, due);
  if (due === 1 && period === 1) return 0;
  const balance = futureValue(rate, period - 1, each, present, due);
  return due === 1 ? (balance * rate) / (1 + rate) : balance * rate;
}

/** Newton's method, falling back to halving an interval when it wanders off. */
function solve(f: (x: number) => number, guess: number, low = -0.999999, high = 1e6): number {
  let x = guess;
  for (let turn = 0; turn < 60; turn += 1) {
    const y = f(x);
    if (Math.abs(y) < 1e-10) return x;
    const step = Math.max(1e-7, Math.abs(x) * 1e-7);
    const slope = (f(x + step) - y) / step;
    if (!Number.isFinite(slope) || slope === 0) break;
    const next = x - y / slope;
    if (!Number.isFinite(next) || next <= low) break;
    if (Math.abs(next - x) < 1e-12) return next;
    x = next;
  }
  // Look for a sign change, then halve it down.
  let a = low;
  let fa = f(a);
  for (let b = -0.99; b <= high; b = b < 1 ? b + 0.01 : b * 1.5) {
    const fb = f(b);
    if (Number.isFinite(fa) && Number.isFinite(fb) && fa * fb <= 0) {
      for (let turn = 0; turn < 200; turn += 1) {
        const middle = (a + b) / 2;
        const fm = f(middle);
        if (Math.abs(fm) < 1e-12 || b - a < 1e-13) return middle;
        if (fa * fm <= 0) b = middle;
        else {
          a = middle;
          fa = fm;
        }
      }
      return (a + b) / 2;
    }
    a = b;
    fa = fb;
  }
  throw ERR.NUM;
}

const due = (arg: Arg | undefined) => (numOr(arg, 0) !== 0 ? 1 : 0);

define(
  "PV(rate, nper, pmt, [fv], [type])",
  "The present value of a series of equal payments, a future amount, or both. Money paid out is negative. Type 1 means payments at the start of each period.",
  (args) => {
    const rate = num(args[0]);
    const periods = num(args[1]);
    const each = num(args[2]);
    const future = numOr(args[3], 0);
    if (rate === 0) return -(future + each * periods);
    const growth = (1 + rate) ** periods;
    return finite(-(future + (each * (1 + rate * due(args[4])) * (growth - 1)) / rate) / growth);
  },
);
define(
  "FV(rate, nper, pmt, [pv], [type])",
  "The future value of a series of equal payments, a present amount, or both.",
  (args) =>
    finite(futureValue(num(args[0]), num(args[1]), num(args[2]), numOr(args[3], 0), due(args[4]))),
);
define(
  "PMT(rate, nper, pv, [fv], [type])",
  "The equal payment that pays off a loan, or builds up a future amount, at a fixed rate.",
  (args) => finite(payment(num(args[0]), num(args[1]), num(args[2]), numOr(args[3], 0), due(args[4]))),
);
define(
  "NPER(rate, pmt, pv, [fv], [type])",
  "How many periods it takes equal payments to pay off a loan or reach a future amount.",
  (args) => {
    const rate = num(args[0]);
    const each = num(args[1]);
    const present = num(args[2]);
    const future = numOr(args[3], 0);
    if (rate === 0) {
      if (each === 0) throw ERR.NUM;
      return -(present + future) / each;
    }
    const z = (each * (1 + rate * due(args[4]))) / rate;
    const result = Math.log((z - future) / (z + present)) / Math.log(1 + rate);
    if (Number.isNaN(result)) throw ERR.NUM;
    return finite(result);
  },
);
define(
  "RATE(nper, pmt, pv, [fv], [type], [guess])",
  "The interest rate per period of a loan or an investment with equal payments.",
  (args) => {
    const periods = num(args[0]);
    const each = num(args[1]);
    const present = num(args[2]);
    const future = numOr(args[3], 0);
    const when = due(args[4]);
    return solve((rate) => futureValue(rate, periods, each, present, when) - future, numOr(args[5], 0.1));
  },
);
define(
  "IPMT(rate, per, nper, pv, [fv], [type])",
  "The interest part of one payment on a loan.",
  (args) =>
    finite(interestPart(num(args[0]), num(args[1]), num(args[2]), num(args[3]), numOr(args[4], 0), due(args[5]))),
);
define(
  "PPMT(rate, per, nper, pv, [fv], [type])",
  "The principal part of one payment on a loan.",
  (args) => {
    const rate = num(args[0]);
    const periods = num(args[2]);
    const present = num(args[3]);
    const future = numOr(args[4], 0);
    const when = due(args[5]);
    const each = payment(rate, periods, present, future, when);
    return finite(each - interestPart(rate, num(args[1]), periods, present, future, when));
  },
);
define(
  "CUMIPMT(rate, nper, pv, start_period, end_period, type)",
  "The total interest paid on a loan between two periods.",
  (args) => cumulative(args, true),
);
define(
  "CUMPRINC(rate, nper, pv, start_period, end_period, type)",
  "The total principal paid on a loan between two periods.",
  (args) => cumulative(args, false),
);
define(
  "NPV(rate, value1, [value2], ...)",
  "The net present value of cash flows that arrive at the end of each period. Add the amount paid today outside the function.",
  (args) => {
    const rate = num(args[0]);
    if (rate === -1) throw ERR.DIV0;
    return finite(presentValue(rate, numbers(args.slice(1))) / (1 + rate));
  },
);
define(
  "IRR(values, [guess])",
  "The rate of return at which a series of cash flows, one per period, has a net present value of zero.",
  (args) => {
    const flows = numbers([asMatrix(args[0])]);
    if (!flows.some((flow) => flow > 0) || !flows.some((flow) => flow < 0)) throw ERR.NUM;
    return solve((rate) => presentValue(rate, flows), numOr(args[1], 0.1));
  },
);
define(
  "MIRR(values, finance_rate, reinvest_rate)",
  "The rate of return when money paid out is financed at one rate and money received is reinvested at another.",
  (args) => {
    const flows = numbers([asMatrix(args[0])]);
    const finance = num(args[1]);
    const reinvest = num(args[2]);
    const count = flows.length;
    const paid = presentValue(finance, flows.map((flow) => Math.min(flow, 0)));
    const received = presentValue(reinvest, flows.map((flow) => Math.max(flow, 0)));
    if (paid === 0 || received === 0 || count < 2) throw ERR.DIV0;
    return finite(((-received * (1 + reinvest) ** (count - 1)) / paid) ** (1 / (count - 1)) - 1);
  },
);
define(
  "XNPV(rate, values, dates)",
  "The net present value of cash flows that arrive on the dates you give.",
  (args) => {
    const [flows, dates] = dated(args[1], args[2]);
    return finite(datedValue(num(args[0]), flows, dates));
  },
);
define(
  "XIRR(values, dates, [guess])",
  "The yearly rate of return of cash flows that arrive on the dates you give.",
  (args) => {
    const [flows, dates] = dated(args[0], args[1]);
    if (!flows.some((flow) => flow > 0) || !flows.some((flow) => flow < 0)) throw ERR.NUM;
    return solve((rate) => datedValue(rate, flows, dates), numOr(args[2], 0.1));
  },
);
define("SLN(cost, salvage, life)", "Straight-line depreciation for one period.", (args) => {
  const life = num(args[2]);
  if (life === 0) throw ERR.DIV0;
  return (num(args[0]) - num(args[1])) / life;
});
define("SYD(cost, salvage, life, per)", "Sum-of-the-years'-digits depreciation for one period.", (args) => {
  const life = num(args[2]);
  const period = num(args[3]);
  if (life <= 0 || period < 1 || period > life) throw ERR.NUM;
  return ((num(args[0]) - num(args[1])) * (life - period + 1) * 2) / (life * (life + 1));
});
define(
  "DDB(cost, salvage, life, period, [factor])",
  "Double-declining-balance depreciation for one period. The factor is 2 unless you give another.",
  (args) => {
    const cost = num(args[0]);
    const salvage = num(args[1]);
    const life = num(args[2]);
    const period = num(args[3]);
    const factor = numOr(args[4], 2);
    if (cost < 0 || salvage < 0 || life <= 0 || period < 1 || period > life || factor <= 0) throw ERR.NUM;
    let book = cost;
    let charge = 0;
    for (let step = 1; step <= Math.ceil(period); step += 1) {
      charge = Math.max(0, Math.min((book * factor) / life, book - salvage));
      book -= charge;
    }
    return charge;
  },
);
define(
  "DB(cost, salvage, life, period, [month])",
  "Fixed-declining-balance depreciation for one period. Month is how many months the first year has.",
  (args) => {
    const cost = num(args[0]);
    const salvage = num(args[1]);
    const life = num(args[2]);
    const period = whole(args[3]);
    const months = numOr(args[4], 12);
    if (cost < 0 || salvage < 0 || life <= 0 || period < 1 || months < 1 || months > 12) throw ERR.NUM;
    if (period > life + (months < 12 ? 1 : 0)) throw ERR.NUM;
    if (cost === 0) return 0;
    const rate = roundTo(1 - (salvage / cost) ** (1 / life), 3);
    let total = 0;
    let charge = (cost * rate * months) / 12;
    for (let step = 2; step <= period; step += 1) {
      total += charge;
      charge = (cost - total) * rate;
      if (step === Math.floor(life) + 1) charge = (charge * (12 - months)) / 12;
    }
    return charge;
  },
);
define(
  "EFFECT(nominal_rate, npery)",
  "The effective yearly rate of a nominal rate compounded several times a year.",
  (args) => {
    const rate = num(args[0]);
    const times = whole(args[1]);
    if (rate <= 0 || times < 1) throw ERR.NUM;
    return (1 + rate / times) ** times - 1;
  },
);
define(
  "NOMINAL(effect_rate, npery)",
  "The nominal yearly rate behind an effective rate compounded several times a year.",
  (args) => {
    const rate = num(args[0]);
    const times = whole(args[1]);
    if (rate <= 0 || times < 1) throw ERR.NUM;
    return times * ((1 + rate) ** (1 / times) - 1);
  },
);

/** The value, one period before the first flow, of flows one period apart. */
function presentValue(rate: number, flows: number[]): number {
  let total = 0;
  flows.forEach((flow, index) => (total += flow / (1 + rate) ** index));
  return total;
}

function dated(valuesArg: Arg, datesArg: Arg): [number[], number[]] {
  const flows = numbers([asMatrix(valuesArg)]);
  const dates = numbers([asMatrix(datesArg)]).map(Math.floor);
  if (flows.length !== dates.length || flows.length === 0) throw ERR.NUM;
  if (dates.some((date) => date < dates[0])) throw ERR.NUM;
  return [flows, dates];
}

function datedValue(rate: number, flows: number[], dates: number[]): number {
  if (rate <= -1) throw ERR.NUM;
  let total = 0;
  flows.forEach((flow, index) => (total += flow / (1 + rate) ** ((dates[index] - dates[0]) / 365)));
  return total;
}

function cumulative(args: Arg[], interest: boolean): number {
  const rate = num(args[0]);
  const periods = num(args[1]);
  const present = num(args[2]);
  const start = whole(args[3]);
  const end = whole(args[4]);
  const when = due(args[5]);
  if (rate <= 0 || periods <= 0 || present <= 0 || start < 1 || end < start || end > periods) throw ERR.NUM;
  const each = payment(rate, periods, present, 0, when);
  let total = 0;
  for (let period = start; period <= end; period += 1) {
    const part = interestPart(rate, period, periods, present, 0, when);
    total += interest ? part : each - part;
  }
  return total;
}

// ---- Information --------------------------------------------------------

category = "Information";

/** The argument as one value, with any error kept as a value rather than thrown. */
function peek(arg: Arg): Scalar {
  if (!isMatrix(arg)) return arg;
  return arg.rows * arg.cols === 1 ? arg.get(0, 0) : ERR.VALUE;
}

define("ISBLANK(value)", "TRUE when a cell is empty.", (args) => peek(args[0]) === null);
define("ISERROR(value)", "TRUE when a value is any error.", (args) => peek(args[0]) instanceof CellError);
define("ISERR(value)", "TRUE when a value is an error other than #N/A.", (args) => {
  const value = peek(args[0]);
  return value instanceof CellError && value.code !== "#N/A";
});
define("ISNA(value)", "TRUE when a value is the #N/A error.", (args) => {
  const value = peek(args[0]);
  return value instanceof CellError && value.code === "#N/A";
});
define("ISNUMBER(value)", "TRUE when a value is a number.", (args) => typeof peek(args[0]) === "number");
define("ISTEXT(value)", "TRUE when a value is text.", (args) => typeof peek(args[0]) === "string");
define("ISNONTEXT(value)", "TRUE when a value is anything but text.", (args) => typeof peek(args[0]) !== "string");
define("ISLOGICAL(value)", "TRUE when a value is TRUE or FALSE.", (args) => typeof peek(args[0]) === "boolean");
define("ISEVEN(number)", "TRUE when a number is even.", (args) => Math.trunc(num(args[0])) % 2 === 0);
define("ISODD(number)", "TRUE when a number is odd.", (args) => Math.abs(Math.trunc(num(args[0])) % 2) === 1);
define("NA()", "The #N/A error, which marks a value as not available.", () => ERR.NA);
define("N(value)", "A value as a number: TRUE is 1, and text is 0.", (args) => {
  const value = check(one(args[0]));
  if (typeof value === "number") return value;
  return value === true ? 1 : 0;
});
define(
  "TYPE(value)",
  "A number for the kind of value: 1 number, 2 text, 4 logical, 16 error.",
  (args) => {
    const value = peek(args[0]);
    if (value instanceof CellError) return 16;
    if (typeof value === "string") return 2;
    return typeof value === "boolean" ? 4 : 1;
  },
);
define(
  "ERROR.TYPE(error_val)",
  "A number for the kind of error: 1 #NULL!, 2 #DIV/0!, 3 #VALUE!, 4 #REF!, 5 #NAME?, 6 #NUM!, 7 #N/A.",
  (args) => {
    const value = peek(args[0]);
    if (!(value instanceof CellError)) throw ERR.NA;
    return ["#NULL!", "#DIV/0!", "#VALUE!", "#REF!", "#NAME?", "#NUM!", "#N/A"].indexOf(value.code) + 1;
  },
);

/** The names of the functions, in alphabetical order. */
export const FUNCTION_NAMES = Object.keys(FUNCTIONS).sort();
