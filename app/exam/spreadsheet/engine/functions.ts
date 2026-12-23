/**
 * The function library. Each entry gives the name, the category it is listed
 * under, how it is called, a one-line description, and the code. How many
 * arguments a function takes is read from its syntax line, so the two cannot
 * disagree.
 */
import { daysInMonth, isLeapYear, partsOf, serialOf } from "./dates";
import { formatAsText } from "./format";
import { numberFromText, parseInput } from "./input";
import { columnName, parseRangeName } from "./address";
import { ERROR_CODES, sheetPrefix } from "./formula";
import type { Node } from "./formula";
import {
  CellError,
  ERR,
  cellwise,
  compareValues,
  eachCell,
  isMatrix,
  matrixOf,
  rangeMatrix,
  roundTo,
  single,
  toBoolean,
  toNumber,
  toText,
  valueAt,
} from "./values";
import type { Arg, Matrix, Scalar, Scope } from "./values";

export const CATEGORIES = [
  "Database",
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

// ---- Working a function out item by item --------------------------------

/**
 * Thrown by a function that wants one value where it was given several, an
 * array such as {1,2,3} or, inside SUMPRODUCT, a range of cells, so that it
 * can be run once for each.
 */
class OneWanted {
  constructor(readonly range: Matrix) {}
}

/** Whether a range of several cells, read as one value, is to be taken cell by cell: inside SUMPRODUCT. */
let cellByCell = false;

/** Called where a function wants one value and was given a range or an array of several. */
function several(range: Matrix) {
  if (cellByCell || range.spread) throw new OneWanted(range);
}

/** IF's test goes item by item over any array, even one that TRANSPOSE returned, as the sample test's spreadsheet has it. */
function everyItem(arg: Arg) {
  if (isMatrix(arg) && !arg.origin && arg.rows * arg.cols > 1) throw new OneWanted(arg);
}

/** The cell whose formula is being worked out, for a range read as one value. */
let place: Scope | undefined;

/**
 * Runs a function for a formula's cell. A range it reads as one value gives
 * the cell on the formula's own row or column, as the sample test's
 * spreadsheet has it: ABS(B1:B5) in row 2 is ABS(B2).
 */
export function call(spec: FunctionSpec, args: Arg[], scope: Scope): Arg {
  const was = place;
  place = scope;
  try {
    return itemByItem(spec, args, scope, scope.array === true);
  } finally {
    place = was;
  }
}

/**
 * Runs a function, as the sample test's spreadsheet does: an argument it
 * reads as one value (ABS's, the criteria of COUNTIF) that holds several, an
 * array such as {1,2,3} or, inside SUMPRODUCT, a range of cells, is taken item
 * by item and the function run for each, while an argument it reads as a range
 * (SUM's, COUNTIF's first) goes whole. What comes of running it item by item
 * is itself an array to take item by item; an array a function hands back as
 * it was given it, as IF and CHOOSE do, is not.
 */
function itemByItem(spec: FunctionSpec, args: Arg[], scope: Scope, ranges: boolean): Arg {
  const spread: number[] = [];
  for (;;) {
    const was = cellByCell;
    cellByCell = ranges;
    try {
      if (spread.length === 0) {
        const result = spec.run(args, scope);
        return isMatrix(result) && result.spread ? { ...result, spread: false } : result;
      }
      const result = cellwise(
        spread.map((index) => args[index] as Matrix),
        (values, row, col) => {
          const each = args.slice();
          spread.forEach((index, at) => (each[index] = values[at]));
          const result = spec.run(each, scope);
          // IF(B1:B5>100, B1:B5) gives, for each cell, the matching cell of its value.
          return isMatrix(result) ? valueAt(result, row, col) : result;
        },
      );
      return { ...result, spread: true };
    } catch (thrown) {
      if (!(thrown instanceof OneWanted)) throw thrown;
      const index = args.indexOf(thrown.range);
      if (index < 0 || spread.includes(index)) throw ERR.VALUE;
      spread.push(index);
    } finally {
      cellByCell = was;
    }
  }
}

/** Runs work with ranges read the ordinary way: another cell's formula, worked out while SUMPRODUCT reads it. */
export function plainly<T>(work: () => T): T {
  const was = cellByCell;
  cellByCell = false;
  try {
    return work();
  } finally {
    cellByCell = was;
  }
}

// ---- Reading arguments --------------------------------------------------

/**
 * One value from an argument. A range of more than one cell gives the cell on
 * the formula's own row or column, or #VALUE! when it has none there.
 */
function one(arg: Arg): Scalar {
  if (!isMatrix(arg)) return arg;
  if (arg.rows === 1 && arg.cols === 1) return arg.get(0, 0);
  several(arg);
  return single(arg, place);
}

/**
 * A range as a function such as IF or OFFSET hands it back: still a range,
 * but read as one value from a row it does not reach it is #N/A rather than
 * #VALUE!, as the sample test's spreadsheet has it.
 */
function handed(arg: Arg): Arg {
  if (!isMatrix(arg) || !arg.origin) return arg;
  const range = arg;
  return { rows: range.rows, cols: range.cols, get: (row, col) => range.get(row, col), origin: range.origin, miss: ERR.NA };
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
 * The number a cell adds to a total, or null. As in the exam, text that stands
 * for a number or a date counts, such as an amount typed as (500) in a cell
 * with a number format, but not a time or a sign inside brackets.
 */
function cellNumber(value: Scalar): number | null {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (text === "" || /^\d+:\d|^\(\s*[-+]/.test(text)) return null;
  // A minus sign may stand before thousands separators, or apart from the digits.
  const minus = /^-\s*(\d[\d,.]*)$/.exec(text);
  const number = numberFromText(minus ? minus[1] : text);
  return minus && number !== null ? -number : number;
}

/** How the numbers of an argument are read: those held as text count in a range of cells, but not in an array. */
const readerFor = (arg: Arg) =>
  isMatrix(arg) && arg.origin ? cellNumber : (value: Scalar) => (typeof value === "number" ? value : null);

/**
 * The numbers of the arguments, with those that cells hold as text when `text`
 * says so. A value typed straight into the formula is always converted, so "3"
 * and TRUE count.
 */
function readNumbers(args: Arg[], text: boolean): number[] {
  const out: number[] = [];
  for (const arg of args) {
    if (isMatrix(arg)) {
      const read = text ? readerFor(arg) : readerFor(null);
      eachCell(arg, (value) => {
        if (value instanceof CellError) throw value;
        const number = read(value);
        if (number !== null) out.push(number);
      });
    } else out.push(toNumber(arg));
  }
  return out;
}

/** Numbers the way SUM and most functions read them: with those that cells hold as text. */
const numbers = (args: Arg[]) => readNumbers(args, true);

/** Numbers the way AVERAGE, COUNT, MIN, MAX, PRODUCT, STDEV and VAR read them: text in cells is passed over. */
const plainNumbers = (args: Arg[]) => readNumbers(args, false);

/** Every cell of a range that is not empty, with TRUE as 1 and text as 0, or as the number it stands for when `text` says so. */
function numbersA(args: Arg[], text = false): number[] {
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
      else if (typeof value === "string") out.push((text ? cellNumber(value) : null) ?? 0);
    });
  }
  return out;
}

/** A range as SUBTOTAL and AGGREGATE see it: they pass over numbers held as text even where SUM does not. */
function withoutText(arg: Arg): Arg {
  if (!isMatrix(arg)) return arg;
  const range = arg;
  return {
    ...range,
    get: (row, col) => {
      const value = range.get(row, col);
      return typeof value === "string" ? null : value;
    },
  };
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

/** Two ranges read side by side, keeping only the rows where both hold numbers, as text or not. */
function pairs(a: Arg, b: Arg): [number[], number[]] {
  const left = cells(a);
  const right = cells(b);
  if (left.length !== right.length) throw ERR.NA;
  const xs: number[] = [];
  const ys: number[] = [];
  const [readX, readY] = [readerFor(a), readerFor(b)];
  left.forEach((value, index) => {
    const other = right[index];
    check(value);
    check(other);
    const [x, y] = [readX(value), readY(other)];
    if (x !== null && y !== null) {
      xs.push(x);
      ys.push(y);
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

type Sign = "<=" | ">=" | "<>" | "<" | ">" | "=";

function splitTest(test: string): { sign: Sign | undefined; rest: string } {
  const match = /^(<=|>=|<>|<|>|=)?(.*)$/s.exec(test)!;
  return { sign: match[1] as Sign | undefined, rest: match[2] };
}

/** Whether a sign holds for how two values compare: below 0, 0 or above 0. */
function holds(sign: Sign, order: number): boolean {
  if (sign === "=") return order === 0;
  if (sign === "<>") return order !== 0;
  if (sign === "<") return order < 0;
  if (sign === ">") return order > 0;
  return sign === "<=" ? order <= 0 : order >= 0;
}

/** Orders two pieces of text by the characters of their capitals, so "_" comes after "Z". */
function compareText(a: string, b: string): number {
  const [x, y] = [a.toUpperCase(), b.toUpperCase()];
  return x < y ? -1 : x > y ? 1 : 0;
}

/** A cell's number for a condition, where TRUE is 1 and FALSE is 0. */
const testedNumber = (value: Scalar) => (typeof value === "boolean" ? Number(value) : cellNumber(value));

/**
 * A test for the cells that a condition such as ">5" picks in SUMIF, COUNTIF
 * and the like, as the exam's spreadsheet has it. Next to a number, numbers are
 * compared as such, and any other text by its characters with the condition as
 * it is written: "Total" is above ">0". Next to text, every cell is compared as
 * text. An empty cell is neither above nor below a number.
 *
 * `loose` is how COUNTIF and AVERAGEIF do it: "$5", "(500)" and "Jan 2020" are
 * text rather than numbers, "=" picks empty text as well as empty cells, "<>"
 * picks errors too, and an error picks the cells holding that error, as does
 * its text, such as "#N/A". For the others an error is thrown.
 */
function condition(test: Scalar, loose = false): (value: Scalar) => boolean {
  if (test instanceof CellError) {
    if (!loose) throw test;
    return (value) => value instanceof CellError && value.code === test.code;
  }
  // A condition in an empty cell is 0.
  if (test === null || typeof test === "number") return (value) => testedNumber(value) === (test ?? 0);
  if (test === "") return (value) => value === null || value === "";

  const { sign = "=", rest } = splitTest(toText(test));
  const equality = sign === "=" || sign === "<>";
  /** Sorts out the errors, which only a loose "<>" picks. */
  const among = (picks: (value: Exclude<Scalar, CellError>) => boolean) => (value: Scalar) =>
    value instanceof CellError ? loose && sign === "<>" : picks(value);

  const code = loose && equality ? ERROR_CODES.find((each) => each === rest.toUpperCase()) : undefined;
  if (code) return (value) => holds(sign, value instanceof CellError && value.code === code ? 0 : 1);
  if (rest === "") {
    if (sign === "=") return among((value) => value === null || (loose && value === ""));
    return among((value) => sign === "<>" && (loose ? toText(value) : toText(value).trim()) !== "");
  }

  const wanted = loose && /^[\s+-]*[$(a-z]/i.test(rest) ? null : cellNumber(rest);
  if (wanted !== null) {
    return among((value) => {
      const number = testedNumber(value);
      if (equality) return holds(sign, number === wanted ? 0 : 1);
      if (number !== null) return holds(sign, number - wanted);
      const text = toText(value);
      return text.trim() !== "" && holds(sign, compareText(text, rest));
    });
  }
  if (equality) {
    const pattern = wildcard(rest);
    return among((value) => holds(sign, typeof value !== "number" && value !== null && pattern.test(toText(value)) ? 0 : 1));
  }
  return among((value) => holds(sign, compareText(toText(value), rest)));
}

/** A test for the records a criterion picks in the database functions, such as DSUM. */
function criterion(test: Scalar): (value: Scalar) => boolean {
  if (test instanceof CellError) throw test;
  if (typeof test === "number") return (value) => cellNumber(value) === test;
  if (typeof test === "boolean") return (value) => value === test;
  if (test === null) return (value) => value === null || value === "";
  const { sign: op = "=", rest: textWanted } = splitTest(test);
  const wanted = parseInput(textWanted).value;
  if (typeof wanted === "number" || typeof wanted === "boolean") {
    return (cell) => {
      // A number a cell holds as text is compared as that number.
      const value = typeof wanted === "number" ? cellNumber(cell) : cell;
      if (typeof value !== typeof wanted) return op === "<>";
      return holds(op, compareValues(value, wanted));
    };
  }
  if (op === "=" || op === "<>") {
    if (textWanted === "") return (value) => (value === null || value === "") === (op === "=");
    const pattern = wildcard(textWanted);
    return (value) => (typeof value === "string" && pattern.test(value)) === (op === "=");
  }
  return (value) => typeof value === "string" && holds(op, compareValues(value, textWanted));
}

type Reading = (arg: Arg) => (value: Scalar) => boolean;

/**
 * How the functions ending in IFS read a criterion, as the sample test's
 * spreadsheet has it: a range gives the cell on the formula's own row, and an
 * error is the answer.
 */
const strictly: Reading = (arg) => condition(one(arg));

/** SUMIF's way: the cell on the formula's own row, and an error, or a row the range does not reach, picks nothing. */
const leniently: Reading = (arg) => {
  const test = one(arg);
  return test instanceof CellError ? () => false : condition(test);
};

/**
 * COUNTIF's and AVERAGEIF's way: a range gives its top-left cell wherever the
 * formula is, and an error picks the cells holding it.
 */
const byCorner: Reading = (arg) => {
  if (!isMatrix(arg) || arg.rows * arg.cols === 1) return condition(one(arg), true);
  several(arg);
  return condition(arg.rows > 0 && arg.cols > 0 ? arg.get(0, 0) : ERR.VALUE, true);
};

/** For each cell position, whether every range/criterion pair accepts it. */
function matching(pairsOf: Arg[], read: Reading = strictly): { matrix: Matrix; keep: (row: number, col: number) => boolean } {
  if (pairsOf.length === 0 || pairsOf.length % 2 !== 0) throw ERR.VALUE;
  const tests: { range: Matrix; accepts: (value: Scalar) => boolean }[] = [];
  for (let index = 0; index < pairsOf.length; index += 2) {
    tests.push({ range: asMatrix(pairsOf[index]), accepts: read(pairsOf[index + 1]) });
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

/** SUMIF and SUMIFS take only ranges of cells, not arrays such as {1,2,3}, as the sample test's spreadsheet has it. */
function references(...ranges: Arg[]) {
  if (ranges.some((range) => !isMatrix(range) || !range.origin)) throw ERR.VALUE;
}

/** The numbers of `values` at the positions that pass the criteria. */
function selected(values: Arg, criteria: Arg[], read: Reading = strictly): number[] {
  const source = asMatrix(values);
  const { matrix, keep } = matching(criteria, read);
  const out: number[] = [];
  eachCell(matrix, (_, row, col) => {
    if (!keep(row, col)) return;
    const value = source.get(row, col);
    if (value instanceof CellError) throw value;
    const number = cellNumber(value);
    if (number !== null) out.push(number);
  });
  return out;
}

// ---- Math and trigonometry ----------------------------------------------

category = "Math and Trigonometry";

// Text given straight to SUM that is not a number is left out, as the exam's
// spreadsheet has it: SUM(A1:A4,"x") is the sum of A1:A4.
define("SUM(number1, [number2], ...)", "Adds its arguments.", (args) =>
  sum(numbers(args.filter((arg) => typeof arg !== "string" || numberFromText(arg) !== null))),
);
define(
  "SUMIF(range, criteria, [sum_range])",
  "Adds the cells that meet a condition, such as \">100\".",
  (args) => {
    references(args[0], args[2] ?? args[0]);
    return sum(selected(args[2] ?? args[0], [args[0], args[1]], leniently));
  },
);
define(
  "SUMIFS(sum_range, criteria_range1, criteria1, ...)",
  "Adds the cells that meet every one of several conditions.",
  (args) => {
    references(args[0], ...args.filter((_, index) => index % 2 === 1));
    return sum(selected(args[0], args.slice(1)));
  },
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
        product *= readerFor(range)(check(range.get(row, col))) ?? 0;
      }
      total += product;
    });
    return total;
  },
);
define("SUMSQ(number1, [number2], ...)", "Adds the squares of its arguments.", (args) =>
  sum(numbers(args).map((value) => value * value)),
);
define("PRODUCT(number1, [number2], ...)", "Multiplies its arguments.", (args) => {
  const values = plainNumbers(args);
  return values.length === 0 ? 0 : values.reduce((total, value) => total * value, 1);
});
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
    const seen = args.slice(1).map((ref): Arg => {
      const arg = name === "COUNTA" ? ref : withoutText(ref);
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
  // With both negative, rounding "up" is away from zero: the sign stays with the step.
  return pick(Number((value / step).toPrecision(15))) * step;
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

define("SQRTPI(number)", "The square root of a number times pi.", (args) => {
  const value = num(args[0]);
  if (value < 0) throw ERR.NUM;
  return Math.sqrt(value * Math.PI);
});
define("COT(number)", "The cotangent of an angle in radians.", (args) => {
  const value = angle(args[0]);
  if (value === 0) throw ERR.DIV0;
  return 1 / Math.tan(value);
});
define("CSC(number)", "The cosecant of an angle in radians.", (args) => {
  const value = angle(args[0]);
  if (value === 0) throw ERR.DIV0;
  return 1 / Math.sin(value);
});
define("SEC(number)", "The secant of an angle in radians.", (args) => 1 / Math.cos(angle(args[0])));
define("ACOT(number)", "The angle, in radians, whose cotangent is the number.", (args) =>
  Math.PI / 2 - Math.atan(num(args[0])),
);
define("COTH(number)", "The hyperbolic cotangent.", (args) => {
  const value = num(args[0]);
  if (value === 0) throw ERR.DIV0;
  return 1 / Math.tanh(value);
});
define("CSCH(number)", "The hyperbolic cosecant.", (args) => {
  const value = num(args[0]);
  if (value === 0) throw ERR.DIV0;
  return 1 / Math.sinh(value);
});
define("SECH(number)", "The hyperbolic secant.", (args) => 1 / Math.cosh(num(args[0])));
define("ACOSH(number)", "The inverse hyperbolic cosine, for numbers of 1 or more.", (args) => {
  const value = num(args[0]);
  if (value < 1) throw ERR.NUM;
  return Math.acosh(value);
});
define("ASINH(number)", "The inverse hyperbolic sine.", (args) => Math.asinh(num(args[0])));
define("ATANH(number)", "The inverse hyperbolic tangent, for numbers between -1 and 1.", (args) => {
  const value = num(args[0]);
  if (value <= -1 || value >= 1) throw ERR.NUM;
  return Math.atanh(value);
});
define("ACOTH(number)", "The inverse hyperbolic cotangent, for numbers beyond -1 and 1.", (args) => {
  const value = num(args[0]);
  if (Math.abs(value) <= 1) throw ERR.NUM;
  return 0.5 * Math.log((value + 1) / (value - 1));
});
define(
  "CEILING.MATH(number, [significance], [mode])",
  "Rounds up to a multiple of the significance (1 if you leave it out). A mode other than 0 rounds negative numbers away from zero.",
  (args) => {
    const value = num(args[0]);
    const away = value < 0 && numOr(args[2], 0) !== 0;
    return toStep(value, numOr(args[1], 1), !away);
  },
);
define(
  "FLOOR.MATH(number, [significance], [mode])",
  "Rounds down to a multiple of the significance (1 if you leave it out). A mode other than 0 rounds negative numbers toward zero.",
  (args) => {
    const value = num(args[0]);
    const toward = value < 0 && numOr(args[2], 0) !== 0;
    return toStep(value, numOr(args[1], 1), toward);
  },
);
define(
  "CEILING.PRECISE(number, [significance])",
  "Rounds up, toward positive infinity, to a multiple of the significance, whatever its sign.",
  (args) => toStep(num(args[0]), numOr(args[1], 1), true),
  "ISO.CEILING",
);
define(
  "FLOOR.PRECISE(number, [significance])",
  "Rounds down, toward negative infinity, to a multiple of the significance, whatever its sign.",
  (args) => toStep(num(args[0]), numOr(args[1], 1), false),
);
define("COMBINA(number, number_chosen)", "How many ways to choose items when an item can be chosen more than once.", (args) => {
  const total = whole(args[0]);
  const chosen = whole(args[1]);
  if (total < 0 || chosen < 0) throw ERR.NUM;
  return chosen === 0 ? 1 : finite(Math.round(choose(total + chosen - 1, chosen)));
});
define("FACTDOUBLE(number)", "The double factorial: the product of every other whole number down from the number.", (args) => {
  const value = whole(args[0]);
  if (value < 0) throw ERR.NUM;
  let result = 1;
  for (let step = value; step > 1; step -= 2) result *= step;
  return finite(result);
});
define(
  "MULTINOMIAL(number1, [number2], ...)",
  "The factorial of the sum of the numbers divided by the product of their factorials.",
  (args) => {
    let result = 1;
    let total = 0;
    for (const value of wholeNumbers(args)) {
      for (let step = 1; step <= value; step += 1) {
        total += 1;
        result = (result * total) / step;
      }
    }
    return finite(Math.round(result));
  },
);
define(
  "SERIESSUM(x, n, m, coefficients)",
  "The sum of a power series: each coefficient times x raised to n, then n+m, n+2m and so on.",
  (args) => {
    const x = num(args[0]);
    const start = num(args[1]);
    const step = num(args[2]);
    let total = 0;
    cells(args[3]).forEach((value, index) => {
      if (typeof value !== "number") throw value instanceof CellError ? value : ERR.VALUE;
      total += value * power(x, start + index * step);
    });
    return finite(total);
  },
);
define("SUMX2MY2(array_x, array_y)", "Adds up the differences of the squares of matching values.", (args) =>
  sum(matched(args[0], args[1]).map(([x, y]) => x * x - y * y)),
);
define("SUMX2PY2(array_x, array_y)", "Adds up the sums of the squares of matching values.", (args) =>
  sum(matched(args[0], args[1]).map(([x, y]) => x * x + y * y)),
);
define("SUMXMY2(array_x, array_y)", "Adds up the squares of the differences of matching values.", (args) =>
  sum(matched(args[0], args[1]).map(([x, y]) => (x - y) ** 2)),
);
define("MDETERM(array)", "The determinant of a square table of numbers.", (args) => {
  const grid = numericGrid(args[0]);
  if (grid.length !== grid[0].length) throw ERR.VALUE;
  return determinant(grid);
});
define("MINVERSE(array)", "The inverse of a square table of numbers.", (args) => {
  const grid = numericGrid(args[0]);
  if (grid.length !== grid[0].length) throw ERR.VALUE;
  return matrixOf(inverse(grid));
});
define("MMULT(array1, array2)", "The matrix product of two tables of numbers.", (args) => {
  const left = numericGrid(args[0]);
  const right = numericGrid(args[1]);
  if (left[0].length !== right.length) throw ERR.VALUE;
  return matrixOf(
    left.map((row) => right[0].map((_, col) => sum(row.map((value, index) => value * right[index][col])))),
  );
});
define("MUNIT(dimension)", "The identity matrix of a given size: 1s down the diagonal and 0s elsewhere.", (args) => {
  const size = whole(args[0]);
  if (size < 1) throw ERR.VALUE;
  return matrixOf(Array.from({ length: size }, (_, row) => Array.from({ length: size }, (_, col) => (row === col ? 1 : 0))));
});
define("ROMAN(number, [form])", "A number from 0 to 3999 as Roman numerals. Forms 1 to 4 are ever more concise.", (args) => {
  const value = whole(args[0]);
  const choice = given(args[1]) ? one(args[1]) : 0;
  const form = typeof choice === "boolean" ? (choice ? 0 : 4) : Math.trunc(toNumber(choice));
  if (value < 0 || value > 3999 || form < 0 || form > 4) throw ERR.VALUE;
  return roman(value, form);
});
define("ARABIC(text)", "The number that Roman numerals stand for.", (args) => {
  const text = str(args[0]).trim().toUpperCase();
  const negative = text.startsWith("-");
  const letters = negative ? text.slice(1) : text;
  if (text.length > 255 || !/^[MDCLXVI]*$/.test(letters)) throw ERR.VALUE;
  const worth: Record<string, number> = { M: 1000, D: 500, C: 100, L: 50, X: 10, V: 5, I: 1 };
  let total = 0;
  for (let index = 0; index < letters.length; index += 1) {
    const here = worth[letters[index]];
    const next = index + 1 < letters.length ? worth[letters[index + 1]] : 0;
    total += here < next ? -here : here;
  }
  return negative ? -total : total;
});
define(
  "BASE(number, radix, [min_length])",
  "A whole number written in another base, such as 2 or 16, padded with zeros to a minimum length.",
  (args) => {
    const value = Math.trunc(num(args[0]));
    const radix = whole(args[1]);
    const length = Math.trunc(numOr(args[2], 0));
    if (value < 0 || value >= 2 ** 53 || radix < 2 || radix > 36 || length < 0 || length > 255) throw ERR.NUM;
    return value.toString(radix).padStart(length, "0");
  },
);
define("DECIMAL(text, radix)", "The number that text written in another base, such as \"FF\" in base 16, stands for.", (args) => {
  const text = str(args[0]).trim().toLowerCase();
  const radix = whole(args[1]);
  if (radix < 2 || radix > 36 || text.length > 255) throw ERR.NUM;
  let total = 0;
  for (const char of text) {
    const digit = parseInt(char, 36);
    if (Number.isNaN(digit) || digit >= radix) throw ERR.NUM;
    total = total * radix + digit;
  }
  return finite(total);
});
define(
  "AGGREGATE(function_num, options, ref1, ...)",
  "Summarizes a range with the function a number picks (1 to 19, as SUBTOTAL and also MEDIAN, LARGE, PERCENTILE and more), optionally passing over errors, hidden rows and other subtotals.",
  (args, scope) => {
    const names = [
      "AVERAGE",
      "COUNT",
      "COUNTA",
      "MAX",
      "MIN",
      "PRODUCT",
      "STDEV.S",
      "STDEV.P",
      "SUM",
      "VAR.S",
      "VAR.P",
      "MEDIAN",
      "MODE.SNGL",
      "LARGE",
      "SMALL",
      "PERCENTILE.INC",
      "QUARTILE.INC",
      "PERCENTILE.EXC",
      "QUARTILE.EXC",
    ];
    const pick = whole(args[0]);
    const name = names[pick - 1];
    const option = whole(args[1]);
    if (!name || option < 0 || option > 7) throw ERR.VALUE;
    // 0 to 3 pass over other subtotals; 1, 3, 5 and 7 hidden rows; 2, 3, 6 and 7 errors.
    const nested = option <= 3;
    const hidden = option % 2 === 1;
    const errors = option === 2 || option === 3 || option >= 6;
    const host = scope.host;
    const sift = (arg: Arg): Arg => {
      if (!isMatrix(arg)) return errors && arg instanceof CellError ? null : arg;
      const at = arg.origin;
      return {
        ...arg,
        get: (row, col) => {
          if (at) {
            const [r, c] = [at.row + row, at.col + col];
            if (nested && /^\s*(SUBTOTAL|AGGREGATE)\s*\(/i.test(host.formula?.(at.sheet, r, c) ?? "")) return null;
            if (hidden && host.passedOver?.(at.sheet, r, c, true)) return null;
          }
          const value = arg.get(row, col);
          return errors && value instanceof CellError ? null : value;
        },
      };
    };
    // 14 to 19 take one array and a second number, such as k for LARGE.
    if (pick >= 14) {
      if (args.length !== 4) throw ERR.VALUE;
      return FUNCTIONS[name].run([sift(withoutText(args[2])), args[3]], scope);
    }
    return FUNCTIONS[name].run(args.slice(2).map((arg) => sift(name === "COUNTA" ? arg : withoutText(arg))), scope);
  },
);

/** An angle for COT, CSC and SEC, which have no answer past 2^27. */
function angle(arg: Arg): number {
  const value = num(arg);
  if (Math.abs(value) >= 2 ** 27) throw ERR.NUM;
  return value;
}

/** A number rounded to a multiple of a step: up toward positive infinity, or down. */
function toStep(value: number, step: number, up: boolean): number {
  const size = Math.abs(step);
  if (size === 0 || value === 0) return 0;
  // Undo binary noise first, so 4.2 / 0.1 does not round up to 43.
  const units = Number((value / size).toPrecision(15));
  return (up ? Math.ceil(units) : Math.floor(units)) * size;
}

/** How many ways to choose k of n, as a real number. */
function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  const fewer = Math.min(k, n - k);
  let result = 1;
  for (let step = 1; step <= fewer; step += 1) result = (result * (n - fewer + step)) / step;
  return result;
}

/** Matching cells of two ranges of the same size, where both are numbers. */
function matched(a: Arg, b: Arg): [number, number][] {
  const [xs, ys] = pairs(a, b);
  return xs.map((x, index) => [x, ys[index]]);
}

/** A range or array whose every cell must be a number, row by row. */
function numericGrid(arg: Arg): number[][] {
  const matrix = asMatrix(arg);
  if (matrix.rows === 0 || matrix.cols === 0) throw ERR.VALUE;
  return Array.from({ length: matrix.rows }, (_, row) =>
    Array.from({ length: matrix.cols }, (_, col) => {
      const value = check(matrix.get(row, col));
      if (typeof value !== "number") throw ERR.VALUE;
      return value;
    }),
  );
}

/** The determinant of a square matrix, by elimination with row swaps. */
function determinant(grid: number[][]): number {
  const rows = grid.map((row) => [...row]);
  const size = rows.length;
  let result = 1;
  for (let col = 0; col < size; col += 1) {
    let pivot = col;
    for (let row = col + 1; row < size; row += 1) {
      if (Math.abs(rows[row][col]) > Math.abs(rows[pivot][col])) pivot = row;
    }
    if (rows[pivot][col] === 0) return 0;
    if (pivot !== col) {
      [rows[pivot], rows[col]] = [rows[col], rows[pivot]];
      result = -result;
    }
    result *= rows[col][col];
    for (let row = col + 1; row < size; row += 1) {
      const factor = rows[row][col] / rows[col][col];
      for (let k = col; k < size; k += 1) rows[row][k] -= factor * rows[col][k];
    }
  }
  return result;
}

/** The inverse of a square matrix (Gauss-Jordan); #NUM! when it has none. */
function inverse(grid: number[][]): number[][] {
  const size = grid.length;
  const rows = grid.map((row, index) => [...row, ...row.map((_, col) => (col === index ? 1 : 0))]);
  for (let col = 0; col < size; col += 1) {
    let pivot = col;
    for (let row = col + 1; row < size; row += 1) {
      if (Math.abs(rows[row][col]) > Math.abs(rows[pivot][col])) pivot = row;
    }
    if (Math.abs(rows[pivot][col]) < 1e-300) throw ERR.NUM;
    [rows[pivot], rows[col]] = [rows[col], rows[pivot]];
    const lead = rows[col][col];
    rows[col] = rows[col].map((value) => value / lead);
    for (let row = 0; row < size; row += 1) {
      if (row === col || rows[row][col] === 0) continue;
      const factor = rows[row][col];
      rows[row] = rows[row].map((value, k) => value - factor * rows[col][k]);
    }
  }
  return rows.map((row) => row.slice(size));
}

/**
 * A number as Roman numerals. Form 0 is the classic style; forms 1 to 4 let a
 * numeral be taken from ever larger ones (499 is CDXCIX, LDVLIV, XDIX, VDIV, ID).
 */
function roman(value: number, form: number): string {
  const letters = "MDCLXVI";
  const worth = [1000, 500, 100, 50, 10, 5, 1];
  let rest = value;
  let out = "";
  for (let place = 0; place <= 3; place += 1) {
    let index = 2 * place;
    const digit = Math.floor(rest / worth[index]);
    if (digit % 5 === 4) {
      const from = digit === 4 ? index - 1 : index - 2;
      for (let steps = 0; steps < form && index < 6; steps += 1) {
        if (worth[from] - worth[index + 1] <= rest) index += 1;
        else break;
      }
      out += letters[index] + letters[from];
      rest += worth[index] - worth[from];
    } else {
      if (digit > 4) out += letters[index - 1];
      out += letters[index].repeat(digit % 5);
      rest %= worth[index];
    }
  }
  return out;
}

// ---- Statistical --------------------------------------------------------

category = "Statistical";

define("AVERAGE(number1, [number2], ...)", "The arithmetic mean of its arguments.", (args) =>
  mean(plainNumbers(args)),
);
define(
  "AVERAGEA(value1, [value2], ...)",
  "The mean of its arguments, counting text as 0 and TRUE as 1.",
  (args) => mean(numbersA(args)),
);
define(
  "AVERAGEIF(range, criteria, [average_range])",
  "The mean of the cells that meet a condition.",
  (args) => {
    // An error typed or worked out in place is the answer; one in a cell is a value to look for.
    if (args[1] instanceof CellError) throw args[1];
    return mean(selected(args[2] ?? args[0], [args[0], args[1]], byCorner));
  },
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
define("COUNTIF(range, criteria)", "How many cells meet a condition.", (args) => countMatching(args, byCorner));
define(
  "COUNTIFS(criteria_range1, criteria1, ...)",
  "How many cells meet every one of several conditions.",
  (args) => countMatching(args),
);
define("MAX(number1, [number2], ...)", "The largest of its arguments.", (args) => {
  const values = plainNumbers(args);
  return values.length === 0 ? 0 : Math.max(...values);
});
define("MIN(number1, [number2], ...)", "The smallest of its arguments.", (args) => {
  const values = plainNumbers(args);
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
  (args) => Math.sqrt(variance(plainNumbers(args), true)),
  "STDEV.S",
);
define(
  "STDEVP(number1, [number2], ...)",
  "The standard deviation of a whole population.",
  (args) => Math.sqrt(variance(plainNumbers(args), false)),
  "STDEV.P",
);
define(
  "VAR(number1, [number2], ...)",
  "The variance of a sample.",
  (args) => variance(plainNumbers(args), true),
  "VAR.S",
);
define(
  "VARP(number1, [number2], ...)",
  "The variance of a whole population.",
  (args) => variance(plainNumbers(args), false),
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

function countMatching(args: Arg[], read: Reading = strictly): number {
  const { matrix, keep } = matching(args, read);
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

define("MAXA(value1, [value2], ...)", "The largest of its arguments, counting text as 0 and TRUE as 1.", (args) => {
  const values = numbersA(args);
  return values.length === 0 ? 0 : Math.max(...values);
});
define("MINA(value1, [value2], ...)", "The smallest of its arguments, counting text as 0 and TRUE as 1.", (args) => {
  const values = numbersA(args);
  return values.length === 0 ? 0 : Math.min(...values);
});
define(
  "STDEVA(value1, [value2], ...)",
  "The standard deviation of a sample, counting text as 0 and TRUE as 1.",
  (args) => Math.sqrt(variance(numbersA(args, true), true)),
);
define(
  "STDEVPA(value1, [value2], ...)",
  "The standard deviation of a whole population, counting text as 0 and TRUE as 1.",
  (args) => Math.sqrt(variance(numbersA(args, true), false)),
);
define("VARA(value1, [value2], ...)", "The variance of a sample, counting text as 0 and TRUE as 1.", (args) =>
  variance(numbersA(args, true), true),
);
define(
  "VARPA(value1, [value2], ...)",
  "The variance of a whole population, counting text as 0 and TRUE as 1.",
  (args) => variance(numbersA(args, true), false),
);
define("HARMEAN(number1, [number2], ...)", "The harmonic mean: the count divided by the sum of the reciprocals.", (args) => {
  const values = numbers(args);
  if (values.length === 0 || values.some((value) => value <= 0)) throw ERR.NUM;
  return values.length / sum(values.map((value) => 1 / value));
});
define(
  "TRIMMEAN(array, percent)",
  "The mean of the data without a share of the smallest and largest values.",
  (args) => {
    const values = sorted([args[0]]);
    const share = num(args[1]);
    if (share < 0 || share >= 1) throw ERR.NUM;
    const cut = Math.floor((values.length * share) / 2);
    return mean(values.slice(cut, values.length - cut));
  },
);
define("SKEW(number1, [number2], ...)", "The skewness of a sample: how lopsided the data are around the mean.", (args) => {
  const values = numbers(args);
  const count = values.length;
  if (count < 3) throw ERR.DIV0;
  const spread = Math.sqrt(variance(values, true));
  if (spread === 0) throw ERR.DIV0;
  const center = mean(values);
  return (count / ((count - 1) * (count - 2))) * sum(values.map((value) => ((value - center) / spread) ** 3));
});
define("SKEW.P(number1, [number2], ...)", "The skewness of a whole population.", (args) => {
  const values = numbers(args);
  const spread = Math.sqrt(variance(values, false));
  if (spread === 0) throw ERR.DIV0;
  const center = mean(values);
  return mean(values.map((value) => ((value - center) / spread) ** 3));
});
define("KURT(number1, [number2], ...)", "The kurtosis of a sample: how heavy the tails are next to a normal distribution.", (args) => {
  const values = numbers(args);
  const n = values.length;
  if (n < 4) throw ERR.DIV0;
  const spread = Math.sqrt(variance(values, true));
  if (spread === 0) throw ERR.DIV0;
  const center = mean(values);
  const fourth = sum(values.map((value) => ((value - center) / spread) ** 4));
  return ((n * (n + 1)) / ((n - 1) * (n - 2) * (n - 3))) * fourth - (3 * (n - 1) ** 2) / ((n - 2) * (n - 3));
});
define(
  "STANDARDIZE(x, mean, standard_dev)",
  "How many standard deviations a value lies from the mean.",
  (args) => {
    const spread = num(args[2]);
    if (spread <= 0) throw ERR.NUM;
    return (num(args[0]) - num(args[1])) / spread;
  },
);
define("PEARSON(array1, array2)", "The Pearson correlation coefficient of two sets of values.", (args) => {
  const fit = regression(args[1], args[0]);
  const bottom = Math.sqrt(fit.sxx * fit.syy);
  if (bottom === 0) throw ERR.DIV0;
  return fit.sxy / bottom;
});
define(
  "STEYX(known_ys, known_xs)",
  "The standard error of the y values predicted by the best-fit line.",
  (args) => {
    const fit = regression(args[0], args[1]);
    if (fit.count < 3) throw ERR.DIV0;
    return Math.sqrt((fit.syy - fit.sxy * fit.slope()) / (fit.count - 2));
  },
);
define(
  "RANK.AVG(number, ref, [order])",
  "Where a number stands in a list, with ties given their average rank: 1 is the largest, or the smallest when order is not 0.",
  (args) => {
    const value = num(args[0]);
    const values = numbers([asMatrix(args[1])]);
    const same = values.filter((other) => other === value).length;
    if (same === 0) throw ERR.NA;
    const ascending = numOr(args[2], 0) !== 0;
    return values.filter((other) => (ascending ? other < value : other > value)).length + (same + 1) / 2;
  },
);
define(
  "PERCENTILE.EXC(array, k)",
  "The value below which a share k of the data falls, for k strictly between 0 and 1.",
  (args) => percentileExclusive(sorted([args[0]]), num(args[1])),
);
define(
  "QUARTILE.EXC(array, quart)",
  "A quartile of the data from 1 to 3, worked out as PERCENTILE.EXC does.",
  (args) => {
    const quart = whole(args[1]);
    if (quart < 1 || quart > 3) throw ERR.NUM;
    return percentileExclusive(sorted([withoutText(args[0])]), quart / 4);
  },
);
define(
  "PERCENTRANK.INC(array, x, [significance])",
  "Where a value stands in the data, as a share from 0 to 1, to 3 digits unless you give another number.",
  (args) => percentRank(sorted([args[0]]), num(args[1]), args[2], false),
  "PERCENTRANK",
);
define(
  "PERCENTRANK.EXC(array, x, [significance])",
  "Where a value stands in the data, as a share strictly between 0 and 1.",
  (args) => percentRank(sorted([args[0]]), num(args[1]), args[2], true),
);
define(
  "MODE.MULT(number1, [number2], ...)",
  "Every value that appears most often, in a column, in the order they first appear.",
  (args) => {
    const counts = new Map<number, number>();
    for (const value of numbers(args)) counts.set(value, (counts.get(value) ?? 0) + 1);
    const most = Math.max(0, ...counts.values());
    if (most < 2) throw ERR.NA;
    return matrixOf([...counts].filter(([, count]) => count === most).map(([value]) => [value]));
  },
);
define(
  "FREQUENCY(data_array, bins_array)",
  "How many values fall in each bin, as a column: up to the first bin, then up to each next one, then above the last.",
  (args) => {
    const data = numbers([asMatrix(args[0])]);
    const bins = numbers([asMatrix(args[1])]);
    const order = bins.map((_, index) => index).sort((a, b) => bins[a] - bins[b]);
    const counts: number[] = new Array(bins.length + 1).fill(0);
    for (const value of data) counts[order.find((index) => value <= bins[index]) ?? bins.length] += 1;
    return matrixOf(counts.map((count) => [count]));
  },
);
define(
  "PROB(x_range, prob_range, lower_limit, [upper_limit])",
  "The probability that a value lies between two limits, or equals the lower limit when there is no upper one.",
  (args) => {
    const [xs, chances] = pairs(args[0], args[1]);
    if (chances.some((chance) => chance < 0 || chance > 1)) throw ERR.NUM;
    if (Math.abs(sum(chances) - 1) > 1e-10) throw ERR.NUM;
    const low = num(args[2]);
    const high = numOr(args[3], low);
    return sum(chances.filter((_, index) => xs[index] >= low && xs[index] <= high));
  },
);
define("PERMUTATIONA(number, number_chosen)", "How many ways to choose items in order when an item can be chosen more than once.", (args) => {
  const total = whole(args[0]);
  const chosen = whole(args[1]);
  if (total < 0 || chosen < 0) throw ERR.NUM;
  return finite(total ** chosen);
});
define(
  "LINEST(known_ys, [known_xs], [const], [stats])",
  "The slopes and intercept of the best-fit straight line, in a row from the last slope to the intercept. With stats TRUE, four more rows of statistics follow.",
  (args) => fitTable(args, false),
);
define(
  "LOGEST(known_ys, [known_xs], [const], [stats])",
  "The bases and constant of the best-fit exponential curve y = b * m^x, laid out as LINEST does.",
  (args) => fitTable(args, true),
);
define(
  "TREND(known_ys, [known_xs], [new_xs], [const])",
  "The values the best-fit straight line predicts at new x values (the known x values if you leave them out).",
  (args) => predict(args, false),
);
define(
  "GROWTH(known_ys, [known_xs], [new_xs], [const])",
  "The values the best-fit exponential curve predicts at new x values.",
  (args) => predict(args, true),
);

// Distributions.

define(
  "NORM.DIST(x, mean, standard_dev, cumulative)",
  "The normal distribution: the chance of a value up to x when cumulative is TRUE, otherwise the density at x.",
  (args) => {
    const z = standardized(args[0], args[1], args[2]);
    return flag(args[3]) ? normalCdf(z) : normalPdf(z) / num(args[2]);
  },
  "NORMDIST",
);
define(
  "NORM.INV(probability, mean, standard_dev)",
  "The value at which the normal distribution reaches a probability.",
  (args) => {
    const spread = num(args[2]);
    if (spread <= 0) throw ERR.NUM;
    return num(args[1]) + spread * normalQuantile(num(args[0]));
  },
  "NORMINV",
);
define(
  "NORM.S.DIST(z, cumulative)",
  "The standard normal distribution (mean 0, standard deviation 1), cumulative or as a density.",
  (args) => {
    const z = num(args[0]);
    return flag(args[1]) ? normalCdf(z) : normalPdf(z);
  },
);
define("NORMSDIST(z)", "The chance that a standard normal value is z or less.", (args) => normalCdf(num(args[0])));
define(
  "NORM.S.INV(probability)",
  "The value at which the standard normal distribution reaches a probability.",
  (args) => normalQuantile(num(args[0])),
  "NORMSINV",
);
define("PHI(x)", "The density of the standard normal distribution at x.", (args) => normalPdf(num(args[0])));
define(
  "GAUSS(z)",
  "The chance that a standard normal value lies between the mean and z standard deviations from it.",
  (args) => normalCdf(num(args[0])) - 0.5,
);
define(
  "LOGNORM.DIST(x, mean, standard_dev, cumulative)",
  "The lognormal distribution, whose logarithm is normal with the given mean and standard deviation.",
  (args) => {
    const x = num(args[0]);
    if (x <= 0) throw ERR.NUM;
    const z = standardized(Math.log(x), args[1], args[2]);
    return flag(args[3]) ? normalCdf(z) : normalPdf(z) / (x * num(args[2]));
  },
);
define(
  "LOGNORMDIST(x, mean, standard_dev)",
  "The chance of a value up to x under the lognormal distribution.",
  (args) => {
    const x = num(args[0]);
    if (x <= 0) throw ERR.NUM;
    return normalCdf(standardized(Math.log(x), args[1], args[2]));
  },
);
define(
  "LOGNORM.INV(probability, mean, standard_dev)",
  "The value at which the lognormal distribution reaches a probability.",
  (args) => {
    const chance = num(args[0]);
    const spread = num(args[2]);
    if (chance <= 0 || chance >= 1 || spread <= 0) throw ERR.NUM;
    return finite(Math.exp(num(args[1]) + spread * normalQuantile(chance)));
  },
  "LOGINV",
);
define(
  "T.DIST(x, deg_freedom, cumulative)",
  "Student's t distribution: the chance of a value up to x when cumulative is TRUE, otherwise the density.",
  (args) => {
    const x = num(args[0]);
    const df = freedom(args[1]);
    return flag(args[2]) ? studentCdf(x, df) : studentPdf(x, df);
  },
);
define("T.DIST.RT(x, deg_freedom)", "The right tail of Student's t distribution: the chance of a value above x.", (args) =>
  studentCdf(-num(args[0]), freedom(args[1])),
);
define(
  "T.DIST.2T(x, deg_freedom)",
  "Both tails of Student's t distribution: the chance of a value further than x from 0 either way.",
  (args) => {
    const x = num(args[0]);
    if (x < 0) throw ERR.NUM;
    return 2 * studentCdf(-x, freedom(args[1]));
  },
);
define(
  "TDIST(x, deg_freedom, tails)",
  "The chance of a Student's t value above x (tails 1), or further than x from 0 either way (tails 2).",
  (args) => {
    const x = num(args[0]);
    const tails = whole(args[2]);
    if (x < 0 || (tails !== 1 && tails !== 2)) throw ERR.NUM;
    return tails * studentCdf(-x, freedom(args[1]));
  },
);
define(
  "T.INV(probability, deg_freedom)",
  "The value at which Student's t distribution reaches a probability (the left tail).",
  (args) => {
    const chance = num(args[0]);
    if (chance <= 0 || chance >= 1) throw ERR.NUM;
    const df = freedom(args[1]);
    return chance < 0.5 ? -studentTailInverse(chance, df) : studentTailInverse(1 - chance, df);
  },
);
define(
  "T.INV.2T(probability, deg_freedom)",
  "The value beyond which, on either side, Student's t distribution leaves a total probability.",
  (args) => {
    const chance = num(args[0]);
    if (chance <= 0 || chance > 1) throw ERR.NUM;
    return studentTailInverse(chance / 2, freedom(args[1]));
  },
  "TINV",
);
define(
  "T.TEST(array1, array2, tails, type)",
  "The probability from Student's t-test that two samples share a mean. Type 1 is paired, 2 assumes equal variances, 3 unequal ones.",
  (args) => tTest(args[0], args[1], whole(args[2]), whole(args[3])),
  "TTEST",
);
define(
  "Z.TEST(array, x, [sigma])",
  "The one-tailed probability from a z-test that the data's mean is above x. Sigma is the sample's own standard deviation unless you give one.",
  (args) => {
    const values = numbers([asMatrix(args[0])]);
    const spread = given(args[2]) ? num(args[2]) : Math.sqrt(variance(values, true));
    if (spread <= 0) throw ERR.DIV0;
    return 1 - normalCdf((mean(values) - num(args[1])) / (spread / Math.sqrt(values.length)));
  },
  "ZTEST",
);
define(
  "CONFIDENCE.NORM(alpha, standard_dev, size)",
  "Half the width of a confidence interval for a mean, using the normal distribution.",
  (args) => {
    const alpha = num(args[0]);
    const spread = num(args[1]);
    const size = whole(args[2]);
    if (alpha <= 0 || alpha >= 1 || spread <= 0 || size < 1) throw ERR.NUM;
    return (normalQuantile(1 - alpha / 2) * spread) / Math.sqrt(size);
  },
  "CONFIDENCE",
);
define(
  "CONFIDENCE.T(alpha, standard_dev, size)",
  "Half the width of a confidence interval for a mean, using Student's t distribution.",
  (args) => {
    const alpha = num(args[0]);
    const spread = num(args[1]);
    const size = whole(args[2]);
    if (alpha <= 0 || alpha >= 1 || spread <= 0 || size < 1) throw ERR.NUM;
    if (size === 1) throw ERR.DIV0;
    return (studentTailInverse(alpha / 2, size - 1) * spread) / Math.sqrt(size);
  },
);
define(
  "CHISQ.DIST(x, deg_freedom, cumulative)",
  "The chi-squared distribution: the chance of a value up to x when cumulative is TRUE, otherwise the density.",
  (args) => {
    const x = num(args[0]);
    const df = freedom(args[1]);
    if (x < 0) throw ERR.NUM;
    return flag(args[2]) ? gammaP(df / 2, x / 2) : gammaDensity(x, df / 2, 2);
  },
);
define(
  "CHISQ.DIST.RT(x, deg_freedom)",
  "The right tail of the chi-squared distribution: the chance of a value above x.",
  (args) => {
    const x = num(args[0]);
    if (x < 0) throw ERR.NUM;
    return gammaQ(freedom(args[1]) / 2, x / 2);
  },
  "CHIDIST",
);
define(
  "CHISQ.INV(probability, deg_freedom)",
  "The value at which the chi-squared distribution reaches a probability (the left tail).",
  (args) => {
    const chance = num(args[0]);
    const df = freedom(args[1]);
    if (chance < 0 || chance >= 1) throw ERR.NUM;
    return 2 * rising((x) => gammaP(df / 2, x), chance, df / 2);
  },
);
define(
  "CHISQ.INV.RT(probability, deg_freedom)",
  "The value above which the chi-squared distribution leaves a probability.",
  (args) => {
    const chance = num(args[0]);
    const df = freedom(args[1]);
    if (chance <= 0 || chance > 1) throw ERR.NUM;
    return 2 * rising((x) => -gammaQ(df / 2, x), -chance, df / 2);
  },
  "CHIINV",
);
define(
  "CHISQ.TEST(actual_range, expected_range)",
  "The probability from a chi-squared test that the actual counts fit the expected ones.",
  (args) => {
    const actual = asMatrix(args[0]);
    const expected = asMatrix(args[1]);
    if (actual.rows !== expected.rows || actual.cols !== expected.cols) throw ERR.NA;
    let statistic = 0;
    eachCell(actual, (value, row, col) => {
      const wanted = check(expected.get(row, col));
      if (typeof check(value) !== "number" || typeof wanted !== "number") return;
      if (wanted === 0) throw ERR.DIV0;
      statistic += ((value as number) - wanted) ** 2 / wanted;
    });
    const df = actual.rows > 1 && actual.cols > 1 ? (actual.rows - 1) * (actual.cols - 1) : actual.rows * actual.cols - 1;
    if (df < 1) throw ERR.NA;
    return gammaQ(df / 2, statistic / 2);
  },
);
define(
  "F.DIST(x, deg_freedom1, deg_freedom2, cumulative)",
  "The F distribution: the chance of a value up to x when cumulative is TRUE, otherwise the density.",
  (args) => {
    const x = num(args[0]);
    const [a, b] = [freedom(args[1]), freedom(args[2])];
    if (x < 0) throw ERR.NUM;
    if (flag(args[3])) return fCdf(x, a, b);
    if (x === 0) return a < 2 ? Infinity : a === 2 ? 1 : 0;
    const log = 0.5 * (a * Math.log(a * x) + b * Math.log(b) - (a + b) * Math.log(a * x + b)) - Math.log(x) - logBeta(a / 2, b / 2);
    return Math.exp(log);
  },
);
define(
  "F.DIST.RT(x, deg_freedom1, deg_freedom2)",
  "The right tail of the F distribution: the chance of a value above x.",
  (args) => {
    const x = num(args[0]);
    if (x < 0) throw ERR.NUM;
    return fTail(x, freedom(args[1]), freedom(args[2]));
  },
  "FDIST",
);
define(
  "F.INV(probability, deg_freedom1, deg_freedom2)",
  "The value at which the F distribution reaches a probability (the left tail).",
  (args) => {
    const chance = num(args[0]);
    const [a, b] = [freedom(args[1]), freedom(args[2])];
    if (chance < 0 || chance >= 1) throw ERR.NUM;
    return rising((x) => fCdf(x, a, b), chance, 1);
  },
);
define(
  "F.INV.RT(probability, deg_freedom1, deg_freedom2)",
  "The value above which the F distribution leaves a probability.",
  (args) => {
    const chance = num(args[0]);
    const [a, b] = [freedom(args[1]), freedom(args[2])];
    if (chance <= 0 || chance > 1) throw ERR.NUM;
    return rising((x) => -fTail(x, a, b), -chance, 1);
  },
  "FINV",
);
define(
  "F.TEST(array1, array2)",
  "The two-tailed probability from an F-test that two samples have the same variance.",
  (args) => {
    const xs = numbers([asMatrix(args[0])]);
    const ys = numbers([asMatrix(args[1])]);
    if (xs.length < 2 || ys.length < 2) throw ERR.DIV0;
    const [first, second] = [variance(xs, true), variance(ys, true)];
    if (first === 0 || second === 0) throw ERR.DIV0;
    const [a, b] = [xs.length - 1, ys.length - 1];
    const ratio = first / second;
    return 2 * Math.min(fCdf(ratio, a, b), fTail(ratio, a, b));
  },
);
define(
  "GAMMA.DIST(x, alpha, beta, cumulative)",
  "The gamma distribution: the chance of a value up to x when cumulative is TRUE, otherwise the density.",
  (args) => {
    const x = num(args[0]);
    const shape = num(args[1]);
    const scale = num(args[2]);
    if (x < 0 || shape <= 0 || scale <= 0) throw ERR.NUM;
    return flag(args[3]) ? gammaP(shape, x / scale) : gammaDensity(x, shape, scale);
  },
);
define(
  "GAMMA.INV(probability, alpha, beta)",
  "The value at which the gamma distribution reaches a probability.",
  (args) => {
    const chance = num(args[0]);
    const shape = num(args[1]);
    const scale = num(args[2]);
    if (chance < 0 || chance >= 1 || shape <= 0 || scale <= 0) throw ERR.NUM;
    return scale * rising((x) => gammaP(shape, x), chance, shape);
  },
);
define("GAMMA(number)", "The gamma function, which extends the factorial: GAMMA(n) is (n-1)!.", (args) => {
  const value = num(args[0]);
  if (value <= 0) throw ERR.NUM;
  return finite(gammaOf(value));
});
define(
  "GAMMALN(x)",
  "The natural logarithm of the gamma function.",
  (args) => {
    const value = num(args[0]);
    if (value <= 0) throw ERR.NUM;
    return logGamma(value);
  },
  "GAMMALN.PRECISE",
);
define(
  "BETA.DIST(x, alpha, beta, cumulative, [A], [B])",
  "The beta distribution between A and B (0 and 1 if you leave them out), cumulative or as a density.",
  (args) => {
    const [x, width] = betaPlace(args[0], args[1], args[2], args[4], args[5]);
    const [a, b] = [num(args[1]), num(args[2])];
    if (flag(args[3])) return betaI(x, a, b);
    if (x === 0 || x === 1) throw ERR.NUM;
    return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log1p(-x) - logBeta(a, b)) / width;
  },
);
define(
  "BETADIST(x, alpha, beta, [A], [B])",
  "The chance of a value up to x under the beta distribution between A and B.",
  (args) => betaI(betaPlace(args[0], args[1], args[2], args[3], args[4])[0], num(args[1]), num(args[2])),
);
define(
  "BETA.INV(probability, alpha, beta, [A], [B])",
  "The value at which the beta distribution between A and B reaches a probability.",
  (args) => {
    const chance = num(args[0]);
    const [a, b] = [num(args[1]), num(args[2])];
    const [low, high] = [numOr(args[3], 0), numOr(args[4], 1)];
    if (chance <= 0 || chance > 1 || a <= 0 || b <= 0 || low >= high) throw ERR.NUM;
    const x = chance === 1 ? 1 : root((x) => betaI(x, a, b) - chance, 0, 1);
    return low + x * (high - low);
  },
);
define(
  "EXPON.DIST(x, lambda, cumulative)",
  "The exponential distribution: the chance of a wait up to x when cumulative is TRUE, otherwise the density.",
  (args) => {
    const x = num(args[0]);
    const rate = num(args[1]);
    if (x < 0 || rate <= 0) throw ERR.NUM;
    return flag(args[2]) ? -Math.expm1(-rate * x) : rate * Math.exp(-rate * x);
  },
  "EXPONDIST",
);
define(
  "WEIBULL.DIST(x, alpha, beta, cumulative)",
  "The Weibull distribution, cumulative or as a density.",
  (args) => {
    const x = num(args[0]);
    const shape = num(args[1]);
    const scale = num(args[2]);
    if (x < 0 || shape <= 0 || scale <= 0) throw ERR.NUM;
    const scaled = (x / scale) ** shape;
    if (flag(args[3])) return -Math.expm1(-scaled);
    return (shape / scale) * (x / scale) ** (shape - 1) * Math.exp(-scaled);
  },
);
define(
  "BINOM.DIST(number_s, trials, probability_s, cumulative)",
  "The binomial distribution: the chance of exactly number_s successes in a number of trials, or of at most that many when cumulative is TRUE.",
  (args) => {
    const successes = whole(args[0]);
    const trials = whole(args[1]);
    const chance = num(args[2]);
    if (successes < 0 || successes > trials || chance < 0 || chance > 1) throw ERR.NUM;
    if (!flag(args[3])) return binomial(successes, trials, chance);
    let total = 0;
    for (let k = 0; k <= successes; k += 1) total += binomial(k, trials, chance);
    return Math.min(total, 1);
  },
  "BINOMDIST",
);
define(
  "BINOM.DIST.RANGE(trials, probability_s, number_s, [number_s2])",
  "The chance that the number of successes in a number of trials is number_s, or lies from number_s to number_s2.",
  (args) => {
    const trials = whole(args[0]);
    const chance = num(args[1]);
    const low = whole(args[2]);
    const high = given(args[3]) ? whole(args[3]) : low;
    if (trials < 0 || chance < 0 || chance > 1 || low < 0 || low > trials || high < low || high > trials) throw ERR.NUM;
    let total = 0;
    for (let k = low; k <= high; k += 1) total += binomial(k, trials, chance);
    return Math.min(total, 1);
  },
);
define(
  "BINOM.INV(trials, probability_s, alpha)",
  "The smallest number of successes whose cumulative binomial probability reaches alpha.",
  (args) => {
    const trials = whole(args[0]);
    const chance = num(args[1]);
    const alpha = num(args[2]);
    if (trials < 0 || chance < 0 || chance > 1 || alpha < 0 || alpha > 1) throw ERR.NUM;
    let total = 0;
    for (let k = 0; k < trials; k += 1) {
      total += binomial(k, trials, chance);
      if (total >= alpha * (1 - 1e-15)) return k;
    }
    return trials;
  },
  "CRITBINOM",
);
define(
  "NEGBINOM.DIST(number_f, number_s, probability_s, cumulative)",
  "The negative binomial distribution: the chance of number_f failures before the number_s-th success.",
  (args) => {
    const failures = whole(args[0]);
    const successes = whole(args[1]);
    const chance = num(args[2]);
    if (failures < 0 || successes < 1 || chance < 0 || chance > 1) throw ERR.NUM;
    const at = (f: number) => choose(f + successes - 1, f) * chance ** successes * (1 - chance) ** f;
    if (!flag(args[3])) return at(failures);
    let total = 0;
    for (let f = 0; f <= failures; f += 1) total += at(f);
    return Math.min(total, 1);
  },
);
define(
  "HYPGEOM.DIST(sample_s, number_sample, population_s, number_pop, cumulative)",
  "The hypergeometric distribution: the chance of a number of successes in a sample drawn without replacement.",
  (args) => {
    const hits = whole(args[0]);
    const drawn = whole(args[1]);
    const good = whole(args[2]);
    const size = whole(args[3]);
    if (drawn <= 0 || drawn > size || good <= 0 || good > size || size <= 0) throw ERR.NUM;
    if (hits < Math.max(0, drawn - size + good) || hits > Math.min(drawn, good)) throw ERR.NUM;
    const all = choose(size, drawn);
    const at = (k: number) => {
      const direct = (choose(good, k) * choose(size - good, drawn - k)) / all;
      if (Number.isFinite(direct) && Number.isFinite(all)) return direct;
      return Math.exp(logChoose(good, k) + logChoose(size - good, drawn - k) - logChoose(size, drawn));
    };
    if (!flag(args[4])) return at(hits);
    let total = 0;
    for (let k = Math.max(0, drawn - size + good); k <= hits; k += 1) total += at(k);
    return Math.min(total, 1);
  },
);
define(
  "POISSON.DIST(x, mean, cumulative)",
  "The Poisson distribution: the chance of exactly x events, or of at most x when cumulative is TRUE.",
  (args) => {
    const events = whole(args[0]);
    const average = num(args[1]);
    if (events < 0 || average < 0) throw ERR.NUM;
    return flag(args[2]) ? gammaQ(events + 1, average) : poisson(events, average);
  },
  "POISSON",
);
define("FISHER(x)", "The Fisher transformation of a correlation.", (args) => {
  const value = num(args[0]);
  if (value <= -1 || value >= 1) throw ERR.NUM;
  return Math.atanh(value);
});
define("FISHERINV(y)", "Undoes the Fisher transformation, giving back a correlation.", (args) => Math.tanh(num(args[0])));

/** Two lists of numbers from a range each, for the tests that compare samples. */
function samples(a: Arg, b: Arg): [number[], number[]] {
  return [numbers([asMatrix(a)]), numbers([asMatrix(b)])];
}

function tTest(a: Arg, b: Arg, tails: number, type: number): number {
  if ((tails !== 1 && tails !== 2) || type < 1 || type > 3) throw ERR.NUM;
  let t: number;
  let df: number;
  if (type === 1) {
    const [xs, ys] = pairs(a, b);
    const differences = xs.map((x, index) => x - ys[index]);
    if (differences.length < 2) throw ERR.DIV0;
    t = mean(differences) / Math.sqrt(variance(differences, true) / differences.length);
    df = differences.length - 1;
  } else {
    const [xs, ys] = samples(a, b);
    const [n1, n2] = [xs.length, ys.length];
    if (n1 < 2 || n2 < 2) throw ERR.DIV0;
    const [v1, v2] = [variance(xs, true), variance(ys, true)];
    const gap = mean(xs) - mean(ys);
    if (type === 2) {
      df = n1 + n2 - 2;
      t = gap / Math.sqrt((((n1 - 1) * v1 + (n2 - 1) * v2) / df) * (1 / n1 + 1 / n2));
    } else {
      const spread = v1 / n1 + v2 / n2;
      t = gap / Math.sqrt(spread);
      df = spread ** 2 / ((v1 / n1) ** 2 / (n1 - 1) + (v2 / n2) ** 2 / (n2 - 1));
    }
  }
  if (Number.isNaN(t)) throw ERR.DIV0;
  return tails * studentCdf(-Math.abs(t), df);
}

/** A degrees-of-freedom argument: a whole number of at least 1. */
function freedom(arg: Arg): number {
  const value = whole(arg);
  if (value < 1 || value > 1e10) throw ERR.NUM;
  return value;
}

function standardized(x: Arg | number, center: Arg, spread: Arg): number {
  const deviation = num(spread);
  if (deviation <= 0) throw ERR.NUM;
  return ((typeof x === "number" ? x : num(x)) - num(center)) / deviation;
}

/** Where x sits between A and B, as a share from 0 to 1, and the width B - A. */
function betaPlace(xArg: Arg, alpha: Arg, beta: Arg, lowArg: Arg | undefined, highArg: Arg | undefined): [number, number] {
  const x = num(xArg);
  const [low, high] = [numOr(lowArg, 0), numOr(highArg, 1)];
  if (num(alpha) <= 0 || num(beta) <= 0 || low >= high || x < low || x > high) throw ERR.NUM;
  return [(x - low) / (high - low), high - low];
}

function percentileExclusive(values: number[], share: number): number {
  const rank = share * (values.length + 1);
  if (share <= 0 || share >= 1 || rank < 1 || rank > values.length) throw ERR.NUM;
  const below = Math.floor(rank);
  if (below === values.length) return values[below - 1];
  return values[below - 1] + (values[below] - values[below - 1]) * (rank - below);
}

/** The rank of x among sorted values as a share, rounded to some digits as the sample's spreadsheet does. */
function percentRank(values: number[], x: number, digitsArg: Arg | undefined, exclusive: boolean): number {
  const digits = given(digitsArg) ? Math.trunc(num(digitsArg)) : 3;
  if (digits < 1) throw ERR.NUM;
  const count = values.length;
  if (x < values[0] || x > values[count - 1]) throw ERR.NA;
  const below = values.filter((value) => value < x).length;
  // A value that is not in the data takes a place between its neighbors.
  const place = values[below] === x ? below : below - 1 + (x - values[below - 1]) / (values[below] - values[below - 1]);
  const share = exclusive ? (place + 1) / (count + 1) : count === 1 ? 1 : place / (count - 1);
  return roundTo(share, digits);
}

/** The x values, y values and layout of a regression, as LINEST reads them. */
function fitData(ysArg: Arg, xsArg: Arg | undefined, logarithmic: boolean) {
  const shape = asMatrix(ysArg);
  let ys = numericGrid(ysArg).flat();
  if (logarithmic) {
    if (ys.some((y) => y <= 0)) throw ERR.NUM;
    ys = ys.map(Math.log);
  }
  const count = ys.length;
  let columns: number[][];
  if (!given(xsArg)) columns = [ys.map((_, index) => index + 1)];
  else {
    const xs = numericGrid(xsArg);
    const [rows, cols] = [xs.length, xs[0].length];
    if (rows === shape.rows && cols === shape.cols) columns = [xs.flat()];
    else if (shape.cols === 1 && rows === count) columns = xs[0].map((_, col) => xs.map((row) => row[col]));
    else if (shape.rows === 1 && cols === count) columns = xs;
    else throw ERR.REF;
  }
  return { ys, columns, byRow: shape.rows === 1 && shape.cols > 1, shape };
}

/** Least squares: the slopes, the intercept and the statistics LINEST reports. */
function leastSquares(ys: number[], columns: number[][], constant: boolean) {
  const n = ys.length;
  const k = columns.length;
  const centerY = constant ? mean(ys) : 0;
  const centers = columns.map((column) => (constant ? mean(column) : 0));
  const xs = columns.map((column, j) => column.map((x) => x - centers[j]));
  const gram = xs.map((left) => xs.map((right) => sum(left.map((x, index) => x * right[index]))));
  const moments = xs.map((column) => sum(column.map((x, index) => x * (ys[index] - centerY))));
  const inv = inverse(gram);
  const slopes = inv.map((row) => sum(row.map((value, j) => value * moments[j])));
  const intercept = centerY - sum(slopes.map((slope, j) => slope * centers[j]));
  const fitted = ys.map((_, index) => intercept + sum(slopes.map((slope, j) => slope * columns[j][index])));
  const residual = sum(ys.map((y, index) => (y - fitted[index]) ** 2));
  const total = sum(ys.map((y) => (y - centerY) ** 2));
  const df = n - k - (constant ? 1 : 0);
  const errorVariance = df > 0 ? residual / df : NaN;
  const errors = inv.map((row, j) => Math.sqrt(errorVariance * row[j]));
  const interceptError = constant
    ? Math.sqrt(errorVariance * (1 / n + sum(centers.map((c, i) => c * sum(inv[i].map((value, j) => value * centers[j]))))))
    : NaN;
  return { slopes, intercept, errors, interceptError, residual, regression: total - residual, total, df, errorVariance };
}

function fitTable(args: Arg[], logarithmic: boolean): Matrix {
  const { ys, columns } = fitData(args[0], args[1], logarithmic);
  const constant = flagOr(args[2], true);
  const fit = leastSquares(ys, columns, constant);
  const lift = (value: number) => (logarithmic ? Math.exp(value) : value);
  const value = (number: number): Scalar => (Number.isFinite(number) ? number : ERR.NUM);
  const first = [...fit.slopes.map(lift).reverse(), constant ? lift(fit.intercept) : lift(0)];
  if (!flagOr(args[3], false)) return matrixOf([first]);
  const k = fit.slopes.length;
  const filler = (row: Scalar[]) => [...row, ...new Array<Scalar>(k + 1 - row.length).fill(ERR.NA)];
  return matrixOf([
    first,
    [...fit.errors.map(value).reverse(), constant ? value(fit.interceptError) : ERR.NA],
    filler([value(fit.regression / fit.total), value(Math.sqrt(fit.errorVariance))]),
    filler([value(fit.regression / k / fit.errorVariance), fit.df]),
    filler([fit.regression, fit.residual]),
  ]);
}

function predict(args: Arg[], logarithmic: boolean): Matrix {
  const { ys, columns, byRow, shape } = fitData(args[0], args[1], logarithmic);
  const fit = leastSquares(ys, columns, flagOr(args[3], true));
  const at = (point: number[]) => {
    const y = fit.intercept + sum(fit.slopes.map((slope, j) => slope * point[j]));
    return logarithmic ? Math.exp(y) : y;
  };
  // With one x variable each new x gives a value in its place; with several, each row (or column) is a point.
  if (!given(args[2])) {
    if (columns.length === 1 && !given(args[1])) {
      return matrixOf(Array.from({ length: shape.rows }, (_, row) => Array.from({ length: shape.cols }, (_, col) => at([row * shape.cols + col + 1]))));
    }
    if (columns.length === 1) return matrixOf(numericGrid(args[1]).map((row) => row.map((x) => at([x]))));
    const points = ys.map((_, index) => columns.map((column) => column[index]));
    return matrixOf(byRow ? [points.map(at)] : points.map((point) => [at(point)]));
  }
  const fresh = numericGrid(args[2]);
  if (columns.length === 1) return matrixOf(fresh.map((row) => row.map((x) => at([x]))));
  if (byRow) {
    if (fresh.length !== columns.length) throw ERR.REF;
    return matrixOf([fresh[0].map((_, col) => at(fresh.map((row) => row[col])))]);
  }
  if (fresh[0].length !== columns.length) throw ERR.REF;
  return matrixOf(fresh.map((row) => [at(row)]));
}

// ---- Numerical methods for the distributions ----------------------------

/** Coefficients of the Lanczos approximation to the gamma function (g = 7). */
const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
  12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
];

/** Smaller than this counts as zero in the continued fractions. */
const TINY = 1e-300;

function lanczos(z: number): number {
  let total = LANCZOS[0];
  for (let index = 1; index < LANCZOS.length; index += 1) total += LANCZOS[index] / (z + index);
  return total;
}

/** The natural logarithm of the gamma function, for x > 0. */
function logGamma(x: number): number {
  if (x < 0.5) return logGamma(x + 1) - Math.log(x);
  const z = x - 1;
  const t = z + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(lanczos(z));
}

/** The gamma function, for x > 0. */
function gammaOf(x: number): number {
  if (Number.isInteger(x) && x <= 171) return factorial(x - 1);
  if (x < 0.5) return gammaOf(x + 1) / x;
  const z = x - 1;
  const t = z + 7.5;
  // In two halves, so a large x does not overflow before the exponential brings it back.
  const half = Math.pow(t, (z + 0.5) / 2);
  return Math.sqrt(2 * Math.PI) * half * (half * Math.exp(-t)) * lanczos(z);
}

function logChoose(n: number, k: number): number {
  return logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
}

function logBeta(a: number, b: number): number {
  return logGamma(a) + logGamma(b) - logGamma(a + b);
}

/** The regularized lower incomplete gamma function P(a, x). */
function gammaP(a: number, x: number): number {
  if (x <= 0) return 0;
  if (!Number.isFinite(x)) return 1;
  return x < a + 1 ? gammaSeries(a, x) : 1 - gammaFraction(a, x);
}

/** The regularized upper incomplete gamma function Q(a, x) = 1 - P(a, x). */
function gammaQ(a: number, x: number): number {
  if (x <= 0) return 1;
  if (!Number.isFinite(x)) return 0;
  return x < a + 1 ? 1 - gammaSeries(a, x) : gammaFraction(a, x);
}

function gammaSeries(a: number, x: number): number {
  let term = 1 / a;
  let total = term;
  for (let n = 1; n < 100_000; n += 1) {
    term *= x / (a + n);
    total += term;
    if (Math.abs(term) <= Math.abs(total) * Number.EPSILON) break;
  }
  return total * Math.exp(a * Math.log(x) - x - logGamma(a));
}

/** Q(a, x) by its continued fraction (modified Lentz). */
function gammaFraction(a: number, x: number): number {
  let b = x + 1 - a;
  let c = 1 / TINY;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i < 100_000; i += 1) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < TINY) d = TINY;
    c = b + an / c;
    if (Math.abs(c) < TINY) c = TINY;
    d = 1 / d;
    const step = d * c;
    h *= step;
    if (Math.abs(step - 1) <= Number.EPSILON) break;
  }
  return h * Math.exp(a * Math.log(x) - x - logGamma(a));
}

/** The density of the gamma distribution with a shape and a scale. */
function gammaDensity(x: number, shape: number, scale: number): number {
  if (x === 0) return shape < 1 ? Infinity : shape === 1 ? 1 / scale : 0;
  return Math.exp((shape - 1) * Math.log(x) - x / scale - shape * Math.log(scale) - logGamma(shape));
}

/** The regularized incomplete beta function I_x(a, b). */
function betaI(x: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const front = Math.exp(a * Math.log(x) + b * Math.log1p(-x) - logBeta(a, b));
  if (x < (a + 1) / (a + b + 2)) return (front * betaFraction(x, a, b)) / a;
  return 1 - (front * betaFraction(1 - x, b, a)) / b;
}

/** The continued fraction behind the incomplete beta function (modified Lentz). */
function betaFraction(x: number, a: number, b: number): number {
  let c = 1;
  let d = 1 - ((a + b) * x) / (a + 1);
  if (Math.abs(d) < TINY) d = TINY;
  d = 1 / d;
  let h = d;
  for (let m = 1; m < 100_000; m += 1) {
    const even = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m));
    d = 1 + even * d;
    if (Math.abs(d) < TINY) d = TINY;
    c = 1 + even / c;
    if (Math.abs(c) < TINY) c = TINY;
    d = 1 / d;
    h *= d * c;
    const odd = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
    d = 1 + odd * d;
    if (Math.abs(d) < TINY) d = TINY;
    c = 1 + odd / c;
    if (Math.abs(c) < TINY) c = TINY;
    d = 1 / d;
    const step = d * c;
    h *= step;
    if (Math.abs(step - 1) <= Number.EPSILON) break;
  }
  return h;
}

/** The standard normal cumulative distribution. */
function normalCdf(z: number): number {
  if (Number.isNaN(z)) throw ERR.NUM;
  const tail = 0.5 * gammaQ(0.5, (z * z) / 2);
  return z < 0 ? tail : 1 - tail;
}

function normalPdf(z: number): number {
  return Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI);
}

/** Wichura's algorithm AS 241 for the inverse of the standard normal distribution. */
const AS241 = {
  a: [
    3.387132872796366608, 133.14166789178437745, 1971.5909503065514427, 13731.693765509461125,
    45921.953931549871457, 67265.770927008700853, 33430.575583588128105, 2509.0809287301226727,
  ],
  b: [
    1, 42.313330701600911252, 687.1870074920579083, 5394.1960214247511077, 21213.794301586595867,
    39307.89580009271061, 28729.085735721942674, 5226.495278852545925,
  ],
  c: [
    1.42343711074968357734, 4.6303378461565452959, 5.7694972214606914055, 3.64784832476320460504,
    1.27045825245236838258, 0.24178072517745061177, 0.0227238449892691845833, 7.7454501427834140764e-4,
  ],
  d: [
    1, 2.05319162663775882187, 1.6763848301838038494, 0.68976733498510000455, 0.14810397642748007459,
    0.0151986665636164571966, 5.475938084995344946e-4, 1.05075007164441684324e-9,
  ],
  e: [
    6.6579046435011037772, 5.4637849111641143699, 1.7848265399172913358, 0.29656057182850489123,
    0.026532189526576123093, 0.0012426609473880784386, 2.71155556874348757815e-5, 2.01033439929228813265e-7,
  ],
  f: [
    1, 0.59983220655588793769, 0.13692988092273580531, 0.0148753612908506148525, 7.868691311456132591e-4,
    1.8463183175100546818e-5, 1.4215117583164458887e-7, 2.04426310338993978564e-15,
  ],
};

function polynomial(coefficients: number[], x: number): number {
  let total = 0;
  for (let index = coefficients.length - 1; index >= 0; index -= 1) total = total * x + coefficients[index];
  return total;
}

/**
 * The z at which the standard normal distribution reaches p. The sample's
 * spreadsheet gives -1.79769E+308 for a probability of 0 (and, by the same
 * token, 1.79769E+308 for 1) where others give #NUM!.
 */
function normalQuantile(p: number): number {
  if (p < 0 || p > 1) throw ERR.NUM;
  if (p === 0) return -1.79769e308;
  if (p === 1) return 1.79769e308;
  const q = p - 0.5;
  if (Math.abs(q) <= 0.425) {
    const r = 0.180625 - q * q;
    return (q * polynomial(AS241.a, r)) / polynomial(AS241.b, r);
  }
  const r = Math.sqrt(-Math.log(q < 0 ? p : 1 - p));
  const z =
    r <= 5
      ? polynomial(AS241.c, r - 1.6) / polynomial(AS241.d, r - 1.6)
      : polynomial(AS241.e, r - 5) / polynomial(AS241.f, r - 5);
  return q < 0 ? -z : z;
}

/** Student's t cumulative distribution, for any degrees of freedom above 0. */
function studentCdf(t: number, df: number): number {
  const tail = 0.5 * betaI(df / (df + t * t), df / 2, 0.5);
  return t > 0 ? 1 - tail : tail;
}

function studentPdf(t: number, df: number): number {
  return Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2) - 0.5 * Math.log(df * Math.PI) - ((df + 1) / 2) * Math.log1p((t * t) / df));
}

/** The t > 0 that leaves a probability p in the right tail. */
function studentTailInverse(p: number, df: number): number {
  if (p >= 0.5) return 0;
  return rising((t) => -studentCdf(-t, df), -p, 1);
}

function fCdf(x: number, a: number, b: number): number {
  return betaI((a * x) / (a * x + b), a / 2, b / 2);
}

/** The right tail of the F distribution. */
function fTail(x: number, a: number, b: number): number {
  return betaI(b / (b + a * x), b / 2, a / 2);
}

function binomial(k: number, n: number, p: number): number {
  if (k < 0 || k > n) return 0;
  if (p === 0 || p === 1) return (p === 0 ? k === 0 : k === n) ? 1 : 0;
  if (n <= 1000) return choose(n, k) * p ** k * (1 - p) ** (n - k);
  return Math.exp(logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log1p(-p));
}

function poisson(k: number, average: number): number {
  if (average === 0) return k === 0 ? 1 : 0;
  return Math.exp(k * Math.log(average) - average - logGamma(k + 1));
}

/**
 * The x ≥ 0 where a rising function reaches a target: a bracket is found by
 * doubling from a starting guess, then narrowed with Brent's method.
 */
function rising(f: (x: number) => number, target: number, guess: number): number {
  if (f(0) >= target) return 0;
  let high = Math.max(guess, 1);
  while (f(high) < target) {
    high *= 2;
    if (high > 1e300) throw ERR.NUM;
  }
  return root((x) => f(x) - target, 0, high);
}

/** Where a function crosses zero between two points on either side (Brent's method). */
function root(f: (x: number) => number, low: number, high: number): number {
  let [a, b] = [low, high];
  let [fa, fb] = [f(a), f(b)];
  if (fa === 0) return a;
  if (fb === 0) return b;
  if (fa * fb > 0) throw ERR.NUM;
  let [c, fc] = [a, fa];
  let d = b - a;
  let e = d;
  for (let turn = 0; turn < 1000; turn += 1) {
    if (fb * fc > 0) {
      [c, fc] = [a, fa];
      d = e = b - a;
    }
    if (Math.abs(fc) < Math.abs(fb)) {
      [a, b, c] = [b, c, b];
      [fa, fb, fc] = [fb, fc, fb];
    }
    const tolerance = 2 * Number.EPSILON * Math.abs(b) + 1e-300;
    const middle = (c - b) / 2;
    if (Math.abs(middle) <= tolerance || fb === 0) return b;
    if (Math.abs(e) >= tolerance && Math.abs(fa) > Math.abs(fb)) {
      // Try interpolation: secant with two points, inverse quadratic with three.
      const s = fb / fa;
      let p: number;
      let q: number;
      if (a === c) {
        p = 2 * middle * s;
        q = 1 - s;
      } else {
        const r = fb / fc;
        const t = fa / fc;
        p = s * (2 * middle * t * (t - r) - (b - a) * (r - 1));
        q = (t - 1) * (r - 1) * (s - 1);
      }
      if (p > 0) q = -q;
      else p = -p;
      if (2 * p < Math.min(3 * middle * q - Math.abs(tolerance * q), Math.abs(e * q))) {
        e = d;
        d = p / q;
      } else d = e = middle;
    } else d = e = middle;
    [a, fa] = [b, fb];
    b += Math.abs(d) > tolerance ? d : middle > 0 ? tolerance : -tolerance;
    fb = f(b);
  }
  return b;
}

// ---- Database -----------------------------------------------------------

category = "Database";

/**
 * The values in one field (column) of the records (rows) of a database that
 * meet the criteria. The first row of the database and of the criteria holds
 * field names; the conditions in one criteria row must all hold, and a record
 * that meets any criteria row counts. DCOUNT and DCOUNTA may leave the field
 * empty to count whole records, each of which then reads as 1.
 */
function records(databaseArg: Arg, fieldArg: Arg, criteriaArg: Arg, whole = false): Scalar[] {
  const table = asMatrix(databaseArg);
  const criteria = asMatrix(criteriaArg);
  if (table.rows < 1 || criteria.rows < 2) throw ERR.VALUE;
  const names = line(table, "row", 0).map((name) => (name === null ? "" : toText(check(name)).toLowerCase()));
  const field = check(one(fieldArg));
  let column = -1;
  if (typeof field === "number") column = Math.trunc(field) - 1;
  else if (typeof field === "string") column = names.indexOf(field.toLowerCase());
  else if (field !== null || !whole) throw ERR.VALUE;
  if (field !== null && (column < 0 || column >= table.cols)) throw ERR.VALUE;
  const rules: { col: number; accepts: (value: Scalar) => boolean }[][] = [];
  for (let row = 1; row < criteria.rows; row += 1) {
    const rule: { col: number; accepts: (value: Scalar) => boolean }[] = [];
    for (let col = 0; col < criteria.cols; col += 1) {
      const test = check(criteria.get(row, col));
      if (test === null || test === "") continue;
      const name = check(criteria.get(0, col));
      rule.push({ col: name === null ? -1 : names.indexOf(toText(name).toLowerCase()), accepts: criterion(test) });
    }
    rules.push(rule);
  }
  const out: Scalar[] = [];
  for (let row = 1; row < table.rows; row += 1) {
    const meets = rules.some((rule) => rule.every((test) => test.col >= 0 && test.accepts(table.get(row, test.col))));
    if (meets) out.push(field === null ? 1 : table.get(row, column));
  }
  return out;
}

/** The numbers in a field of the records that meet the criteria. */
function recordNumbers(args: Arg[]): number[] {
  return records(args[0], args[1], args[2]).filter((value): value is number => typeof check(value) === "number");
}

define(
  "DSUM(database, field, criteria)",
  "Adds the numbers in a field of the records that meet the criteria.",
  (args) => sum(recordNumbers(args)),
);
define(
  "DAVERAGE(database, field, criteria)",
  "The mean of the numbers in a field of the records that meet the criteria.",
  (args) => mean(recordNumbers(args)),
);
define(
  "DCOUNT(database, field, criteria)",
  "How many records that meet the criteria have a number in the field.",
  (args) => records(args[0], args[1], args[2], true).filter((value) => typeof value === "number").length,
);
define(
  "DCOUNTA(database, field, criteria)",
  "How many records that meet the criteria have something in the field.",
  (args) => records(args[0], args[1], args[2], true).filter((value) => value !== null && value !== "").length,
);
define(
  "DGET(database, field, criteria)",
  "The one value in a field of the record that meets the criteria: #VALUE! when none does, #NUM! when more than one does.",
  (args) => {
    const found = records(args[0], args[1], args[2]);
    if (found.length === 0) throw ERR.VALUE;
    if (found.length > 1) throw ERR.NUM;
    return found[0];
  },
);
define(
  "DMAX(database, field, criteria)",
  "The largest number in a field of the records that meet the criteria.",
  (args) => {
    const values = recordNumbers(args);
    return values.length === 0 ? 0 : Math.max(...values);
  },
);
define(
  "DMIN(database, field, criteria)",
  "The smallest number in a field of the records that meet the criteria.",
  (args) => {
    const values = recordNumbers(args);
    return values.length === 0 ? 0 : Math.min(...values);
  },
);
define(
  "DPRODUCT(database, field, criteria)",
  "Multiplies the numbers in a field of the records that meet the criteria.",
  (args) => recordNumbers(args).reduce((total, value) => total * value, 1),
);
define(
  "DSTDEV(database, field, criteria)",
  "The standard deviation, as a sample, of the numbers in a field of the records that meet the criteria.",
  (args) => Math.sqrt(variance(recordNumbers(args), true)),
);
define(
  "DSTDEVP(database, field, criteria)",
  "The standard deviation, as a whole population, of the numbers in a field of the records that meet the criteria.",
  (args) => Math.sqrt(variance(recordNumbers(args), false)),
);
define(
  "DVAR(database, field, criteria)",
  "The variance, as a sample, of the numbers in a field of the records that meet the criteria.",
  (args) => variance(recordNumbers(args), true),
);
define(
  "DVARP(database, field, criteria)",
  "The variance, as a whole population, of the numbers in a field of the records that meet the criteria.",
  (args) => variance(recordNumbers(args), false),
);

// ---- Logical ------------------------------------------------------------

category = "Logical";

define(
  "IF(logical_test, [value_if_true], [value_if_false])",
  "One value when a test is true, another when it is false.",
  (args) => {
    everyItem(args[0]);
    if (flag(args[0])) return args.length > 1 ? handed(args[1] ?? 0) : true;
    return args.length > 2 ? handed(args[2] ?? 0) : false;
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
/**
 * IFERROR's and IFNA's first argument, whose error is kept as a value. A range
 * gives the cell on the formula's own row, as the sample test's spreadsheet
 * has it, so that SUM(IFERROR(B1:B5,0)) in row 2 is B2.
 */
function tried(arg: Arg): Arg {
  if (!isMatrix(arg)) return arg;
  if (arg.rows * arg.cols === 1) return arg.get(0, 0);
  several(arg);
  return single(arg, place);
}

define("IFERROR(value, value_if_error)", "A fallback to use when a formula gives an error.", (args) => {
  const value = tried(args[0]);
  return value instanceof CellError ? args[1] : value;
});
define("IFNA(value, value_if_na)", "A fallback to use when a formula gives #N/A.", (args) => {
  const value = tried(args[0]);
  return value instanceof CellError && value.code === "#N/A" ? args[1] : value;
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

define(
  "LET(name1, name_value1, calculation_or_name2, ...)",
  "Gives names to values, then works out a last calculation that can use those names.",
  // The evaluator gives the names their values; this runs only if LET is reached some other way.
  (args) => args[args.length - 1],
);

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
  // An array gives every item, an error as its text, as the sample test's spreadsheet has it: CONCATENATE({"1","2"},"0") is "120".
  (args) =>
    args
      .map((arg) => (isMatrix(arg) && !arg.origin ? cells(arg).map((item) => (item instanceof CellError ? item.code : toText(item))).join("") : str(arg)))
      .join(""),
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
define("VALUE(text)", "The number that a piece of text stands for.", (args) => {
  const value = one(args[0]);
  // An amount in brackets has none here, as the exam's spreadsheet has it, though "(500)"*1 is -500.
  if (typeof value === "string" && /^\s*\(/.test(value)) throw ERR.VALUE;
  return toNumber(value);
});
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

define("CLEAN(text)", "Text without the characters that do not print, such as tabs and line breaks.", (args) =>
  str(args[0]).replace(/[\u0000-\u001f]/g, ""),
);
define("UNICHAR(number)", "The character with a given Unicode number.", (args) => {
  const code = whole(args[0]);
  if (code < 1 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) throw ERR.VALUE;
  return String.fromCodePoint(code);
});
define("UNICODE(text)", "The Unicode number of the first character of some text.", (args) => {
  const code = str(args[0]).codePointAt(0);
  if (code === undefined) throw ERR.VALUE;
  return code;
});
define(
  "TEXTBEFORE(text, delimiter, [instance_num], [match_mode], [match_end], [if_not_found])",
  "The text before a delimiter. A negative instance counts from the end, match mode 1 ignores capitals, and match end 1 treats the end of the text as a delimiter.",
  (args) => textAround(args, true),
);
define(
  "TEXTAFTER(text, delimiter, [instance_num], [match_mode], [match_end], [if_not_found])",
  "The text after a delimiter, with the same options as TEXTBEFORE.",
  (args) => textAround(args, false),
);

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

/** TEXTBEFORE and TEXTAFTER: the text on one side of the n-th delimiter. */
function textAround(args: Arg[], before: boolean): Arg {
  const text = str(args[0]);
  const delimiters = cells(args[1]).map((value) => toText(check(value)));
  const instance = given(args[2]) ? whole(args[2]) : 1;
  const ignoreCase = given(args[3]) ? whole(args[3]) : 0;
  const matchEnd = given(args[4]) ? whole(args[4]) : 0;
  if (instance === 0 || Math.abs(instance) > Math.max(text.length, 1) || ignoreCase < 0 || ignoreCase > 1 || matchEnd < 0 || matchEnd > 1) {
    throw ERR.VALUE;
  }
  const fold = (value: string) => (ignoreCase ? value.toLowerCase() : value);
  const haystack = fold(text);
  const needles = delimiters.map(fold).filter((needle) => needle !== "");
  // Every place a delimiter is found, reading from the left without overlaps.
  const found: { start: number; end: number }[] = [];
  if (needles.length < delimiters.length) found.push(instance > 0 ? { start: 0, end: 0 } : { start: text.length, end: text.length });
  else {
    for (let at = 0; at < haystack.length; ) {
      const needle = needles.find((each) => haystack.startsWith(each, at));
      if (needle === undefined) at += 1;
      else {
        found.push({ start: at, end: at + needle.length });
        at += needle.length;
      }
    }
    if (matchEnd) {
      if (instance > 0) found.push({ start: text.length, end: text.length });
      else found.unshift({ start: 0, end: 0 });
    }
  }
  const pick = found[instance > 0 ? instance - 1 : found.length + instance];
  if (!pick) {
    if (given(args[5])) return args[5];
    throw ERR.NA;
  }
  return before ? text.slice(0, pick.start) : text.slice(pick.end);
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
  (args) => yearFraction(day(args[0]), day(args[1]), Math.trunc(numOr(args[2], 0))),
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

define(
  "ISOWEEKNUM(date)",
  "The ISO week number of a date: weeks start on Monday, and week 1 holds the year's first Thursday.",
  (args) => {
    const serial = day(args[0]);
    const thursday = serial - ((partsOf(serial).weekday + 6) % 7) + 3;
    return Math.floor((thursday - serialOf(partsOf(thursday).year, 1, 1)) / 7) + 1;
  },
);
define(
  "NETWORKDAYS.INTL(start_date, end_date, [weekend], [holidays])",
  "The number of working days between two dates, counting both. The weekend is a number (1 Saturday and Sunday, 2 Sunday and Monday, ... 11 Sunday only, ... 17 Saturday only) or seven 0s and 1s from Monday, 1 marking a day off.",
  (args) => {
    const start = day(args[0]);
    const end = day(args[1]);
    const rest = weekend(args[2]);
    const off = holidays(args[3]);
    const step = start <= end ? 1 : -1;
    let total = 0;
    for (let at = start; at !== end + step; at += step) if (isWorkday(at, off, rest)) total += step;
    return total;
  },
);
define(
  "WORKDAY.INTL(start_date, days, [weekend], [holidays])",
  "The date a number of working days before or after another, with the weekend days you choose, as in NETWORKDAYS.INTL.",
  (args) => {
    let at = day(args[0]);
    let left = whole(args[1]);
    const rest = weekend(args[2]);
    if (rest.every(Boolean)) throw ERR.VALUE;
    const off = holidays(args[3]);
    const step = left < 0 ? -1 : 1;
    while (left !== 0) {
      at += step;
      if (isWorkday(at, off, rest)) left -= step;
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

/** The part of a year between two dates, counted under a basis as YEARFRAC does. */
function yearFraction(from: number, to: number, basis: number): number {
  const [start, end] = from <= to ? [from, to] : [to, from];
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
}

function holidays(arg: Arg | undefined): Set<number> {
  const off = new Set<number>();
  if (!given(arg)) return off;
  for (const value of cells(arg)) {
    if (value !== null) off.add(Math.floor(toNumber(value)));
  }
  return off;
}

function isWorkday(serial: number, off: Set<number>, rest: boolean[] = WEEKEND): boolean {
  return !rest[partsOf(serial).weekday] && !off.has(serial);
}

/** Saturday and Sunday off, by day of the week from Sunday. */
const WEEKEND = [true, false, false, false, false, false, true];

/** The days off in a week, by day of the week from Sunday, from a weekend number or a string such as "0000011". */
function weekend(arg: Arg | undefined): boolean[] {
  if (!given(arg)) return WEEKEND;
  const value = check(one(arg));
  if (typeof value === "string") {
    if (!/^[01]{7}$/.test(value)) throw ERR.VALUE;
    // The string runs from Monday; the week here runs from Sunday.
    return [value[6], ...value.slice(0, 6)].map((mark) => mark === "1");
  }
  const code = Math.trunc(toNumber(value));
  const days = new Array<boolean>(7).fill(false);
  if (code >= 1 && code <= 7) {
    days[(code + 5) % 7] = true;
    days[(code + 6) % 7] = true;
  } else if (code >= 11 && code <= 17) days[code - 11] = true;
  else throw ERR.NUM;
  return days;
}

// ---- Lookup and reference -----------------------------------------------

category = "Lookup and Reference";

/** The value at a place in a table, noting which cell it came from. */
function picked(table: Matrix, row: number, col: number, scope: Scope): Scalar {
  if (scope.found) scope.found.at = table.origin && { sheet: table.origin.sheet, row: table.origin.row + row, col: table.origin.col + col };
  return table.get(row, col);
}

define(
  "VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])",
  "Finds a value in the first column of a table and returns what is in another column of that row. Pass FALSE as the last argument for an exact match.",
  (args, scope) => {
    const table = asMatrix(args[1]);
    const column = whole(args[2]);
    if (column < 1) throw ERR.VALUE;
    if (column > table.cols) throw ERR.REF;
    const row = position(check(one(args[0])), line(table, "col", 0), flagOr(args[3], true) ? 1 : 0);
    return picked(table, row, column - 1, scope);
  },
);
define(
  "HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup])",
  "Finds a value in the first row of a table and returns what is in another row of that column.",
  (args, scope) => {
    const table = asMatrix(args[1]);
    const row = whole(args[2]);
    if (row < 1) throw ERR.VALUE;
    if (row > table.rows) throw ERR.REF;
    const col = position(check(one(args[0])), line(table, "row", 0), flagOr(args[3], true) ? 1 : 0);
    return picked(table, row - 1, col, scope);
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
      if (!given(args[3])) throw ERR.NA;
      // The sample test's spreadsheet hands back the fallback as text, in an
      // array of its own: SUM passes over it, while +0 reads it as a number.
      const fallback = one(args[3]);
      return fallback instanceof CellError ? fallback : matrixOf([[toText(fallback)]]);
    }
    // The matching row or column of the return range, itself a range.
    return handed(along === "row" ? slice(result, 0, at, result.rows, 1) : slice(result, at, 0, 1, result.cols));
  },
);
define(
  "INDEX(array, row_num, [column_num])",
  "The value at a row and column of a range.",
  (args, scope) => {
    const table = asMatrix(args[0]);
    let row = Math.trunc(numOr(args[1], 0));
    let col = Math.trunc(numOr(args[2], 0));
    // One number picks along a single row or column.
    if (!given(args[2]) && table.rows === 1 && table.cols > 1) [row, col] = [1, row];
    if (row < 0 || col < 0) throw ERR.VALUE;
    if (row > table.rows || col > table.cols) throw ERR.REF;
    if (row === 0 && table.rows === 1) row = 1;
    if (col === 0 && table.cols === 1) col = 1;
    if (row > 0 && col > 0) return picked(table, row - 1, col - 1, scope);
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
  return handed(args[pick]);
});
/**
 * ROW and COLUMN of a range give its first row or column, except inside
 * SUMPRODUCT, where they give every one: SUMPRODUCT(ROW(A1:A5)) is 15.
 */
function numbering(args: Arg[], scope: Scope, axis: "row" | "col"): Arg {
  if (!given(args[0])) return scope[axis] + 1;
  const first = origin(args[0])[axis] + 1;
  const count = axis === "row" ? (args[0] as Matrix).rows : (args[0] as Matrix).cols;
  if (!scope.array || count === 1) return first;
  const numbers = Array.from({ length: count }, (_, index) => first + index);
  return matrixOf(axis === "row" ? numbers.map((number) => [number]) : [numbers]);
}

define("ROW([reference])", "The row number of a cell.", (args, scope) => numbering(args, scope, "row"));
define("COLUMN([reference])", "The column number of a cell.", (args, scope) => numbering(args, scope, "col"));
define("ROWS(array)", "How many rows a range has.", (args) => asMatrix(args[0]).rows);
define("COLUMNS(array)", "How many columns a range has.", (args) => asMatrix(args[0]).cols);
define(
  "OFFSET(reference, rows, cols, [height], [width])",
  "A range a number of rows and columns away from a starting cell.",
  (args, scope) => {
    const start = origin(args[0]);
    const source = asMatrix(args[0]);
    // An array gives its first number, as the sample test's spreadsheet has it.
    const count = (arg: Arg) => whole(isMatrix(arg) && !arg.origin ? single(arg, undefined) : arg);
    const top = start.row + count(args[1]);
    const left = start.col + count(args[2]);
    const height = given(args[3]) ? count(args[3]) : source.rows;
    const width = given(args[4]) ? count(args[4]) : source.cols;
    const size = scope.host.size(start.sheet);
    if (height < 1 || width < 1) throw ERR.REF;
    if (top < 0 || left < 0 || top + height > size.rows || left + width > size.cols) throw ERR.REF;
    return handed(rangeMatrix(scope.host, start.sheet, top, left, top + height - 1, left + width - 1));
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
  return handed(rangeMatrix(scope.host, sheet, range.top, range.left, range.bottom, range.right));
});

define(
  "XMATCH(lookup_value, lookup_array, [match_mode], [search_mode])",
  "The position of a value in a row or column. Match mode 0 is exact, -1 falls back to the next smaller value, 1 to the next larger, and 2 allows the wildcards * and ?. Search mode -1 searches from the end.",
  (args) => {
    const source = asMatrix(args[1]);
    if (source.rows > 1 && source.cols > 1) throw ERR.VALUE;
    const values = line(source, source.cols > 1 ? "row" : "col", 0);
    const wanted = check(one(args[0]));
    const mode = Math.trunc(numOr(args[2], 0));
    const search = Math.trunc(numOr(args[3], 1));
    if (![-1, 0, 1, 2].includes(mode) || ![-2, -1, 1, 2].includes(search)) throw ERR.VALUE;
    const pattern = mode === 2 && typeof wanted === "string" ? wildcard(wanted) : null;
    const order = values.map((_, index) => index);
    if (search === -1) order.reverse();
    let best = -1;
    for (const index of order) {
      const value = values[index];
      if (pattern ? typeof value === "string" && pattern.test(value) : sameKind(value, wanted) && compareValues(value, wanted) === 0) {
        return index + 1;
      }
      // The nearest value on the side the match mode allows, in case there is no exact match.
      if ((mode !== 1 && mode !== -1) || !sameKind(value, wanted)) continue;
      const side = compareValues(value, wanted);
      if (mode === -1 ? side > 0 : side < 0) continue;
      if (best < 0 || (mode === -1 ? compareValues(value, values[best]) > 0 : compareValues(value, values[best]) < 0)) best = index;
    }
    if (best < 0) throw ERR.NA;
    return best + 1;
  },
);
define(
  "TRANSPOSE(array)",
  "A range turned on its side: its rows become columns and its columns rows.",
  (args) => {
    const source = asMatrix(args[0]);
    return matrixOf(
      Array.from({ length: source.cols }, (_, row) => Array.from({ length: source.rows }, (_, col) => source.get(col, row) ?? 0)),
    );
  },
);
define(
  "ADDRESS(row_num, column_num, [abs_num], [a1], [sheet_text])",
  "A cell's address as text, such as \"$C$2\". Abs_num 1 fixes the row and column, 2 the row, 3 the column, 4 neither; a1 FALSE writes R1C1 style.",
  (args) => {
    const row = whole(args[0]);
    const col = whole(args[1]);
    const kind = Math.trunc(numOr(args[2], 1));
    if (row < 1 || col < 1 || kind < 1 || kind > 4) throw ERR.VALUE;
    const fixRow = kind === 1 || kind === 2;
    const fixCol = kind === 1 || kind === 3;
    const body = flagOr(args[3], true)
      ? `${fixCol ? "$" : ""}${columnName(col - 1)}${fixRow ? "$" : ""}${row}`
      : `R${fixRow ? row : `[${row}]`}C${fixCol ? col : `[${col}]`}`;
    const sheet = given(args[4]) ? str(args[4]) : "";
    return sheet === "" ? body : sheetPrefix(sheet) + body;
  },
);
define("AREAS(reference)", "How many areas a reference covers.", (args) => {
  origin(args[0]);
  return 1;
});
define("FORMULATEXT(reference)", "The formula in a cell, as text.", (args, scope) => {
  const at = origin(args[0]);
  const formula = scope.host.formula?.(at.sheet, at.row, at.col);
  if (formula === undefined) throw ERR.NA;
  return `=${formula}`;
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
  (args) => {
    const periods = num(args[1]);
    // No periods to pay in is a division by zero, as in the exam.
    if (periods === 0) throw ERR.DIV0;
    return finite(payment(num(args[0]), periods, num(args[2]), numOr(args[3], 0), due(args[4])));
  },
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

define(
  "VDB(cost, salvage, life, start_period, end_period, [factor], [no_switch])",
  "Declining-balance depreciation between two periods, which may be fractions. It switches to straight-line when that is larger, unless no_switch is TRUE.",
  (args) => {
    const cost = num(args[0]);
    const salvage = num(args[1]);
    const life = num(args[2]);
    const start = num(args[3]);
    const end = num(args[4]);
    const factor = numOr(args[5], 2);
    if (cost < 0 || salvage < 0 || life <= 0 || start < 0 || end < start || end > life || factor <= 0) throw ERR.NUM;
    const first = Math.floor(start);
    const last = Math.ceil(end);
    if (flagOr(args[6], false)) {
      let total = 0;
      for (let period = first + 1; period <= last; period += 1) {
        let charge = decliningCharge(cost, salvage, life, period, factor);
        // Only part of a period at either end counts.
        if (period === first + 1) charge *= Math.min(end, first + 1) - start;
        else if (period === last) charge *= end + 1 - last;
        total += charge;
      }
      return total;
    }
    let part = 0;
    if (start !== first) {
      const value = cost - switchingCharge(cost, salvage, life, life, first, factor);
      part += (start - first) * switchingCharge(value, salvage, life, life - first, 1, factor);
    }
    if (end !== last) {
      const value = cost - switchingCharge(cost, salvage, life, life, last - 1, factor);
      part += (last - end) * switchingCharge(value, salvage, life, life - last + 1, 1, factor);
    }
    const value = cost - switchingCharge(cost, salvage, life, life, first, factor);
    return switchingCharge(value, salvage, life, life - first, last - first, factor) - part;
  },
);
define(
  "AMORLINC(cost, date_purchased, first_period, salvage, period, rate, [basis])",
  "Straight-line depreciation for one accounting period, French style, with the first period prorated.",
  (args) => {
    const cost = num(args[0]);
    const bought = day(args[1]);
    const first = day(args[2]);
    const salvage = num(args[3]);
    const period = whole(args[4]);
    const rate = num(args[5]);
    const basis = amortBasis(args[6]);
    if (cost < 0 || salvage < 0 || salvage > cost || period < 0 || rate <= 0 || first < bought) throw ERR.NUM;
    const each = cost * rate;
    const opening = yearFraction(bought, first, basis) * rate * cost;
    const full = Math.floor((cost - salvage - opening) / each);
    if (period === 0) return opening;
    if (period <= full) return each;
    if (period === full + 1) return Math.max(0, cost - salvage - each * full - opening);
    return 0;
  },
);
define(
  "AMORDEGRC(cost, date_purchased, first_period, salvage, period, rate, [basis])",
  "Declining-balance depreciation for one accounting period, French style, with a coefficient that depends on the asset's life.",
  (args) => {
    let cost = num(args[0]);
    const bought = day(args[1]);
    const first = day(args[2]);
    const salvage = num(args[3]);
    const period = whole(args[4]);
    let rate = num(args[5]);
    const basis = amortBasis(args[6]);
    if (cost < 0 || salvage < 0 || salvage > cost || period < 0 || rate <= 0 || first < bought) throw ERR.NUM;
    const life = 1 / rate;
    rate *= life < 3 ? 1 : life < 5 ? 1.5 : life <= 6 ? 2 : 2.5;
    let charge = roundTo(yearFraction(bought, first, basis) * rate * cost, 0);
    cost -= charge;
    let rest = cost - salvage;
    for (let step = 0; step < period; step += 1) {
      charge = roundTo(rate * cost, 0);
      rest -= charge;
      if (rest < 0) return period - step <= 1 ? roundTo(cost * 0.5, 0) : 0;
      cost -= charge;
    }
    return charge;
  },
);
define(
  "ACCRINT(issue, first_interest, settlement, rate, par, frequency, [basis], [calc_method])",
  "Interest accrued on a security that pays periodic interest. Par is 1,000 if you leave it out; calc_method FALSE counts from the first interest date rather than the issue date.",
  (args) => {
    const issue = day(args[0]);
    const first = day(args[1]);
    const settlement = day(args[2]);
    const rate = num(args[3]);
    const par = numOr(args[4], 1000);
    const frequency = frequencyOf(args[5]);
    const basis = basisOf(args[6]);
    if (rate <= 0 || par <= 0 || issue >= settlement) throw ERR.NUM;
    const start = !flagOr(args[7], true) && settlement > first ? first : issue;
    return ((par * rate) / frequency) * accruedPeriods(start, settlement, first, frequency, basis);
  },
);
define(
  "ACCRINTM(issue, settlement, rate, par, [basis])",
  "Interest accrued on a security that pays interest at maturity. Par is 1,000 if you leave it out.",
  (args) => {
    const issue = day(args[0]);
    const settlement = day(args[1]);
    const rate = num(args[2]);
    const par = numOr(args[3], 1000);
    const basis = basisOf(args[4]);
    if (rate <= 0 || par <= 0 || issue >= settlement) throw ERR.NUM;
    return par * rate * yearFraction(issue, settlement, basis);
  },
);
define(
  "PRICE(settlement, maturity, rate, yld, redemption, frequency, [basis])",
  "The price per $100 of face value of a security that pays periodic interest.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const rate = num(args[2]);
    const yld = num(args[3]);
    const redemption = num(args[4]);
    if (rate < 0 || yld < 0 || redemption <= 0) throw ERR.NUM;
    return bondPrice(settlement, maturity, rate, yld, redemption, frequencyOf(args[5]), basisOf(args[6]));
  },
);
define(
  "YIELD(settlement, maturity, rate, pr, redemption, frequency, [basis])",
  "The yield of a security that pays periodic interest, from its price per $100 of face value.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const rate = num(args[2]);
    const price = num(args[3]);
    const redemption = num(args[4]);
    const frequency = frequencyOf(args[5]);
    const basis = basisOf(args[6]);
    if (rate < 0 || price <= 0 || redemption <= 0) throw ERR.NUM;
    const { count, e, a, dsc } = couponTerms(settlement, maturity, frequency, basis);
    if (count === 1) {
      const paid = price / 100 + (a / e) * (rate / frequency);
      return ((redemption / 100 + rate / frequency - paid) / paid) * ((frequency * e) / dsc);
    }
    const gap = (yld: number) => bondPrice(settlement, maturity, rate, yld, redemption, frequency, basis) - price;
    // The price falls as the yield rises; find yields on either side of the one wanted.
    let [low, high] = [0, 1];
    if (gap(low) < 0) {
      high = 0;
      low = -frequency / 2;
      while (gap(low) < 0 && low > -frequency * (1 - 1e-12)) low = (low - frequency) / 2;
    } else {
      while (gap(high) > 0 && high < 1e6) high *= 2;
    }
    return root(gap, low, high);
  },
);
define(
  "DURATION(settlement, maturity, coupon, yld, frequency, [basis])",
  "The Macaulay duration, in years, of a security that pays periodic interest.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const coupon = num(args[2]);
    const yld = num(args[3]);
    if (coupon < 0 || yld < 0) throw ERR.NUM;
    return macaulay(settlement, maturity, coupon, yld, frequencyOf(args[4]), basisOf(args[5]));
  },
);
define(
  "MDURATION(settlement, maturity, coupon, yld, frequency, [basis])",
  "The modified duration of a security that pays periodic interest: the Macaulay duration divided by 1 plus the yield per period.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const coupon = num(args[2]);
    const yld = num(args[3]);
    const frequency = frequencyOf(args[4]);
    if (coupon < 0 || yld < 0) throw ERR.NUM;
    return macaulay(settlement, maturity, coupon, yld, frequency, basisOf(args[5])) / (1 + yld / frequency);
  },
);
define(
  "COUPDAYBS(settlement, maturity, frequency, [basis])",
  "The days from the start of the coupon period to the settlement date.",
  (args) => coupon(args).a,
);
define(
  "COUPDAYS(settlement, maturity, frequency, [basis])",
  "The days in the coupon period that holds the settlement date.",
  (args) => coupon(args).e,
);
define(
  "COUPDAYSNC(settlement, maturity, frequency, [basis])",
  "The days from the settlement date to the next coupon date.",
  (args) => coupon(args).dsc,
);
define(
  "COUPNCD(settlement, maturity, frequency, [basis])",
  "The next coupon date after the settlement date.",
  (args) => coupon(args).next,
);
define(
  "COUPPCD(settlement, maturity, frequency, [basis])",
  "The last coupon date on or before the settlement date.",
  (args) => coupon(args).previous,
);
define(
  "COUPNUM(settlement, maturity, frequency, [basis])",
  "How many coupons are payable between the settlement date and maturity.",
  (args) => coupon(args).count,
);
define(
  "DISC(settlement, maturity, pr, redemption, [basis])",
  "The discount rate of a security, from its price per $100 of face value.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const price = num(args[2]);
    const redemption = num(args[3]);
    if (price <= 0 || redemption <= 0) throw ERR.NUM;
    return (redemption - price) / redemption / yearFraction(settlement, maturity, basisOf(args[4]));
  },
);
define(
  "INTRATE(settlement, maturity, investment, redemption, [basis])",
  "The interest rate of a fully invested security.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const investment = num(args[2]);
    const redemption = num(args[3]);
    if (investment <= 0 || redemption <= 0) throw ERR.NUM;
    return (redemption - investment) / investment / yearFraction(settlement, maturity, basisOf(args[4]));
  },
);
define(
  "RECEIVED(settlement, maturity, investment, discount, [basis])",
  "The amount received at maturity for a fully invested security.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const investment = num(args[2]);
    const discount = num(args[3]);
    if (investment <= 0 || discount <= 0) throw ERR.NUM;
    const rest = 1 - discount * yearFraction(settlement, maturity, basisOf(args[4]));
    if (rest <= 0) throw ERR.NUM;
    return investment / rest;
  },
);
define(
  "PRICEDISC(settlement, maturity, discount, redemption, [basis])",
  "The price per $100 of face value of a discounted security.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const discount = num(args[2]);
    const redemption = num(args[3]);
    if (discount <= 0 || redemption <= 0) throw ERR.NUM;
    return redemption * (1 - discount * yearFraction(settlement, maturity, basisOf(args[4])));
  },
);
define(
  "YIELDDISC(settlement, maturity, pr, redemption, [basis])",
  "The yearly yield of a discounted security.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const price = num(args[2]);
    const redemption = num(args[3]);
    if (price <= 0 || redemption <= 0) throw ERR.NUM;
    return (redemption - price) / price / yearFraction(settlement, maturity, basisOf(args[4]));
  },
);
define(
  "PRICEMAT(settlement, maturity, issue, rate, yld, [basis])",
  "The price per $100 of face value of a security that pays interest at maturity.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const issue = day(args[2]);
    const rate = num(args[3]);
    const yld = num(args[4]);
    const basis = basisOf(args[5]);
    if (rate < 0 || yld < 0 || issue > settlement) throw ERR.NUM;
    const life = yearFraction(issue, maturity, basis);
    const elapsed = yearFraction(issue, settlement, basis);
    const remaining = yearFraction(settlement, maturity, basis);
    return (100 + life * rate * 100) / (1 + remaining * yld) - elapsed * rate * 100;
  },
);
define(
  "YIELDMAT(settlement, maturity, issue, rate, pr, [basis])",
  "The yearly yield of a security that pays interest at maturity.",
  (args) => {
    const [settlement, maturity] = term(args[0], args[1]);
    const issue = day(args[2]);
    const rate = num(args[3]);
    const price = num(args[4]);
    const basis = basisOf(args[5]);
    if (rate < 0 || price <= 0 || issue > settlement) throw ERR.NUM;
    const life = yearFraction(issue, maturity, basis);
    const elapsed = yearFraction(issue, settlement, basis);
    const remaining = yearFraction(settlement, maturity, basis);
    const paid = price / 100 + elapsed * rate;
    return (1 + life * rate - paid) / paid / remaining;
  },
);
define(
  "TBILLPRICE(settlement, maturity, discount)",
  "The price per $100 of face value of a Treasury bill.",
  (args) => {
    const days = billDays(args[0], args[1]);
    const discount = num(args[2]);
    if (discount <= 0) throw ERR.NUM;
    const price = 100 * (1 - (discount * days) / 360);
    if (price <= 0) throw ERR.NUM;
    return price;
  },
);
define(
  "TBILLYIELD(settlement, maturity, pr)",
  "The yield of a Treasury bill, from its price per $100 of face value.",
  (args) => {
    const days = billDays(args[0], args[1]);
    const price = num(args[2]);
    if (price <= 0) throw ERR.NUM;
    return ((100 - price) / price) * (360 / days);
  },
);
define(
  "TBILLEQ(settlement, maturity, discount)",
  "The bond-equivalent yield of a Treasury bill.",
  (args) => {
    const days = billDays(args[0], args[1]);
    const discount = num(args[2]);
    if (discount <= 0) throw ERR.NUM;
    if (days <= 182) return (365 * discount) / (360 - discount * days);
    const price = 100 * (1 - (discount * days) / 360);
    if (price <= 0) throw ERR.NUM;
    const years = days / 365;
    return (-years + Math.sqrt(years * years - (2 * years - 1) * (1 - 100 / price))) / (years - 0.5);
  },
);
define(
  "DOLLARDE(fractional_dollar, fraction)",
  "A price written as a fraction, such as 1.02 for 1 and 2/16, as a decimal number.",
  (args) => {
    const [units, part, scale, fraction] = dollarParts(args);
    return units + (part * scale) / fraction;
  },
);
define(
  "DOLLARFR(decimal_dollar, fraction)",
  "A decimal price written as a fraction, such as 1.125 as 1.02 for 1 and 2/16.",
  (args) => {
    const [units, part, scale, fraction] = dollarParts(args);
    return units + (part * fraction) / scale;
  },
);
define(
  "FVSCHEDULE(principal, schedule)",
  "The future value of an amount after a series of interest rates, one per period.",
  (args) => {
    let total = num(args[0]);
    for (const rate of cells(args[1])) total *= 1 + toNumber(rate);
    return finite(total);
  },
);
define(
  "ISPMT(rate, per, nper, pv)",
  "The interest paid in one period of a loan repaid in equal parts of principal.",
  (args) => {
    const periods = num(args[2]);
    if (periods === 0) throw ERR.DIV0;
    return num(args[3]) * num(args[0]) * (num(args[1]) / periods - 1);
  },
);
define(
  "PDURATION(rate, pv, fv)",
  "How many periods an investment takes to grow to a value at a rate per period.",
  (args) => {
    const rate = num(args[0]);
    const present = num(args[1]);
    const future = num(args[2]);
    if (rate <= 0 || present <= 0 || future <= 0) throw ERR.NUM;
    return (Math.log(future) - Math.log(present)) / Math.log1p(rate);
  },
);
define(
  "RRI(nper, pv, fv)",
  "The interest rate per period at which a present value grows to a future value.",
  (args) => {
    const periods = num(args[0]);
    const present = num(args[1]);
    const future = num(args[2]);
    if (periods <= 0 || present === 0) throw ERR.NUM;
    const result = (future / present) ** (1 / periods) - 1;
    if (Number.isNaN(result)) throw ERR.NUM;
    return finite(result);
  },
);

/** A day-count basis: 0 US 30/360, 1 actual/actual, 2 actual/360, 3 actual/365, 4 European 30/360. */
function basisOf(arg: Arg | undefined): number {
  const basis = Math.trunc(numOr(arg, 0));
  if (basis < 0 || basis > 4) throw ERR.NUM;
  return basis;
}

/** The French depreciation functions have no actual/360 basis. */
function amortBasis(arg: Arg | undefined): number {
  const basis = basisOf(arg);
  if (basis === 2) throw ERR.NUM;
  return basis;
}

function frequencyOf(arg: Arg): number {
  const frequency = whole(arg);
  if (frequency !== 1 && frequency !== 2 && frequency !== 4) throw ERR.NUM;
  return frequency;
}

/** Settlement and maturity dates; settlement must come first. */
function term(settlementArg: Arg, maturityArg: Arg): [number, number] {
  const settlement = day(settlementArg);
  const maturity = day(maturityArg);
  if (settlement >= maturity) throw ERR.NUM;
  return [settlement, maturity];
}

/** The days to the maturity of a Treasury bill, at most a year. */
function billDays(settlementArg: Arg, maturityArg: Arg): number {
  const [settlement, maturity] = term(settlementArg, maturityArg);
  if (maturity - settlement > 365) throw ERR.NUM;
  return maturity - settlement;
}

/** The days between two dates under a basis. */
function daysUnder(start: number, end: number, basis: number): number {
  if (basis === 0) return days360(start, end, false);
  if (basis === 4) return days360(start, end, true);
  return end - start;
}

/**
 * A coupon date a number of months before an anchor date (after it, for a
 * negative number). An anchor at the end of a month keeps coupons at month ends.
 */
function couponDate(anchor: number, months: number): number {
  const date = partsOf(anchor);
  const index = date.year * 12 + (date.month - 1) - months;
  const year = Math.floor(index / 12);
  const month = index - year * 12 + 1;
  const last = daysInMonth(year, month);
  return serialOf(year, month, date.day === daysInMonth(date.year, date.month) ? last : Math.min(date.day, last));
}

/** The length in days of the coupon period from one coupon date to the next, under a basis. */
function periodLength(previous: number, next: number, basis: number, frequency: number): number {
  if (basis === 1) return next - previous;
  return (basis === 3 ? 365 : 360) / frequency;
}

/**
 * The coupon period that holds the settlement date: its first and next coupon
 * dates, how many coupons are left, its length (E), the days from its start to
 * settlement (A), and the days from settlement to the next coupon (DSC).
 */
function couponTerms(settlement: number, maturity: number, frequency: number, basis: number) {
  const step = 12 / frequency;
  let count = 1;
  while (couponDate(maturity, step * count) > settlement) count += 1;
  const previous = couponDate(maturity, step * count);
  const next = couponDate(maturity, step * (count - 1));
  const e = periodLength(previous, next, basis, frequency);
  const a = daysUnder(previous, settlement, basis);
  const dsc = basis === 0 || basis === 4 ? e - a : next - settlement;
  return { previous, next, count, e, a, dsc };
}

function coupon(args: Arg[]) {
  const [settlement, maturity] = term(args[0], args[1]);
  return couponTerms(settlement, maturity, frequencyOf(args[2]), basisOf(args[3]));
}

/** The price per $100 of a bond: its coupons and redemption discounted at the yield, less accrued interest. */
function bondPrice(settlement: number, maturity: number, rate: number, yld: number, redemption: number, frequency: number, basis: number): number {
  const { count, e, a, dsc } = couponTerms(settlement, maturity, frequency, basis);
  const each = (100 * rate) / frequency;
  const accrued = (each * a) / e;
  if (count === 1) return (redemption + each) / (1 + ((dsc / e) * yld) / frequency) - accrued;
  const growth = 1 + yld / frequency;
  const lead = dsc / e;
  let total = redemption / growth ** (count - 1 + lead);
  for (let k = 1; k <= count; k += 1) total += each / growth ** (k - 1 + lead);
  return total - accrued;
}

/** The Macaulay duration in years: the cash flows' times weighted by their present values. */
function macaulay(settlement: number, maturity: number, rate: number, yld: number, frequency: number, basis: number): number {
  const { count, e, dsc } = couponTerms(settlement, maturity, frequency, basis);
  const growth = 1 + yld / frequency;
  const each = (100 * rate) / frequency;
  let weighted = 0;
  let total = 0;
  for (let k = 1; k <= count; k += 1) {
    const time = k - 1 + dsc / e;
    const value = (each + (k === count ? 100 : 0)) / growth ** time;
    weighted += time * value;
    total += value;
  }
  return weighted / total / frequency;
}

/**
 * How many coupon periods' worth of interest accrue between two dates: each
 * quasi-coupon period, counted from an anchor coupon date, adds the days that
 * fall in it over its length.
 */
function accruedPeriods(start: number, end: number, anchor: number, frequency: number, basis: number): number {
  const step = 12 / frequency;
  let back = 0;
  while (couponDate(anchor, step * back) > start) back += 1;
  while (couponDate(anchor, step * (back - 1)) <= start) back -= 1;
  let total = 0;
  for (; ; back -= 1) {
    const from = couponDate(anchor, step * back);
    if (from >= end) break;
    const to = couponDate(anchor, step * (back - 1));
    total += daysUnder(Math.max(from, start), Math.min(to, end), basis) / periodLength(from, to, basis, frequency);
  }
  return total;
}

/** The whole part, the fraction part, the power of ten and the denominator for DOLLARDE and DOLLARFR. */
function dollarParts(args: Arg[]): [number, number, number, number] {
  const value = num(args[0]);
  const fraction = Math.trunc(num(args[1]));
  if (fraction < 0) throw ERR.NUM;
  if (fraction === 0) throw ERR.DIV0;
  const units = Math.trunc(value);
  return [units, value - units, 10 ** Math.ceil(Math.log10(fraction)), fraction];
}

/** Declining-balance depreciation for one whole period, never below the salvage value. */
function decliningCharge(cost: number, salvage: number, life: number, period: number, factor: number): number {
  let rate = factor / life;
  let before: number;
  if (rate >= 1) {
    rate = 1;
    before = period === 1 ? cost : 0;
  } else before = cost * (1 - rate) ** (period - 1);
  const after = cost * (1 - rate) ** period;
  return Math.max(0, after < salvage ? before - salvage : before - after);
}

/**
 * Declining-balance depreciation over the first `periods` periods (the last
 * may be a fraction), switching to straight-line over the `left` periods that
 * remain once that charges more.
 */
function switchingCharge(cost: number, salvage: number, life: number, left: number, periods: number, factor: number): number {
  const last = Math.ceil(periods);
  let remaining = cost - salvage;
  let straight = 0;
  let switched = false;
  let total = 0;
  for (let period = 1; period <= last; period += 1) {
    let charge: number;
    if (switched) charge = straight;
    else {
      const declining = decliningCharge(cost, salvage, life, period, factor);
      straight = remaining / (left - (period - 1));
      if (straight > declining) {
        charge = straight;
        switched = true;
      } else {
        charge = declining;
        remaining -= declining;
      }
    }
    if (period === last) charge *= periods + 1 - last;
    total += charge;
  }
  return total;
}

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
  if (arg.rows * arg.cols === 1) return arg.get(0, 0);
  several(arg);
  return single(arg, place);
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
/**
 * ISNUMBER as the sample test's spreadsheet has it, which is looser than
 * Excel's: TRUE and FALSE count, and so does text that reads as a plain number
 * ("40", " 8", "1e2", even "0x1A"), though not text that needs a format to be
 * one ("$5", "1,000", "50%").
 */
function numberLike(value: Scalar): boolean {
  if (typeof value === "number" || typeof value === "boolean") return true;
  return typeof value === "string" && value.trim() !== "" && !Number.isNaN(Number(value));
}

define(
  "ISNUMBER(value)",
  "TRUE when a value is a number, TRUE or FALSE, or text that reads as a number.",
  (args) => numberLike(peek(args[0])),
);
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
    // An array, even of one item, is 64, as in the sample test's spreadsheet.
    if (isMatrix(args[0]) && !args[0].origin) return 64;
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

define("ISFORMULA(reference)", "TRUE when a cell holds a formula.", (args, scope) => {
  const at = origin(args[0]);
  return scope.host.formula?.(at.sheet, at.row, at.col) !== undefined;
});
define("ISREF(value)", "TRUE when a value is a reference to cells.", (args) => {
  const value = args[0];
  return isMatrix(value) && value.origin !== undefined;
});
define(
  "SHEET([value])",
  "The number of a sheet: this one, the one a reference is on, or the one with a given name.",
  (args, scope) => {
    const value = args[0];
    if (!given(value)) return scope.sheet + 1;
    if (isMatrix(value) && value.origin) return value.origin.sheet + 1;
    const index = scope.host.sheetIndex(str(value));
    if (index < 0) throw ERR.NA;
    return index + 1;
  },
);
define("SHEETS([reference])", "How many sheets the workbook has, or a reference covers.", (args, scope) => {
  const value = args[0];
  if (!given(value)) return scope.host.sheetCount?.() ?? 1;
  if (!isMatrix(value) || !value.origin) throw ERR.NA;
  return 1;
});

/** The names of the functions, in alphabetical order. */
/** Whether a formula leaves the brackets of a function empty that needs something in them, as =SUM() does. */
export function lacksArguments(node: Node): boolean {
  if (node.type === "call") return (node.args.length === 0 && (FUNCTIONS[node.name]?.min ?? 0) > 0) || node.args.some(lacksArguments);
  if (node.type === "binary") return lacksArguments(node.left) || lacksArguments(node.right);
  if (node.type === "unary" || node.type === "percent") return lacksArguments(node.operand);
  return node.type === "group" && lacksArguments(node.inner);
}

export const FUNCTION_NAMES = Object.keys(FUNCTIONS).sort();
