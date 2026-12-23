/**
 * What a cell can hold once it is calculated, and how one kind of value is
 * read as another (text as a number, a number as text, and so on).
 */
import type { ErrorCode } from "./formula";
import { numberFromText } from "./input";

/**
 * An error is a value like any other: a cell can hold one, and a formula that
 * reads it usually returns it. Inside functions it is also thrown, which is
 * how it travels out past whatever was being computed.
 */
export class CellError {
  constructor(readonly code: ErrorCode) {}
  toString(): string {
    return this.code;
  }
}

export const ERR = {
  DIV0: new CellError("#DIV/0!"),
  NA: new CellError("#N/A"),
  NAME: new CellError("#NAME?"),
  NULL: new CellError("#NULL!"),
  NUM: new CellError("#NUM!"),
  REF: new CellError("#REF!"),
  VALUE: new CellError("#VALUE!"),
} as const;

/** `null` is an empty cell. */
export type Scalar = number | string | boolean | CellError | null;

/** A rectangle of values: a range of cells, or a result that is a table. */
export interface Matrix {
  rows: number;
  cols: number;
  get(row: number, col: number): Scalar;
  /** Where the top-left corner sits, when the matrix is a range of cells. */
  origin?: { sheet: number; row: number; col: number };
  /**
   * What a single row or column of cells comes to, read as one value from a
   * row or column it does not reach: #VALUE! unless given here. A range that
   * IF, CHOOSE, OFFSET, INDIRECT or XLOOKUP hands back gives #N/A, as the
   * sample test's spreadsheet has it.
   */
  miss?: CellError;
  /**
   * Set on an array typed into a formula, such as {1,2,3}, and on one worked
   * out from it by an operator or a function: a function that wants one value
   * runs once for each of its items, as the sample test's spreadsheet does, so
   * SUM(ABS({-1,-2})) is 3. Any other array, such as what TRANSPOSE returns,
   * gives its top-left value instead.
   */
  spread?: boolean;
}

export type Arg = Scalar | Matrix;

export function isError(value: unknown): value is CellError {
  return value instanceof CellError;
}

export function isMatrix(value: Arg): value is Matrix {
  return typeof value === "object" && value !== null && !(value instanceof CellError);
}

/** What the evaluator needs to know about the workbook it is reading. */
export interface Host {
  value(sheet: number, row: number, col: number): Scalar;
  /** The index of the sheet with this name, or -1. */
  sheetIndex(name: string): number;
  size(sheet: number): { rows: number; cols: number };
  /** The current moment as a serial date. */
  now(): number;
  /** The formula a defined name stands for (without its "="), as seen from a sheet. */
  named?(name: string, sheet: number): string | undefined;
  /** Whether SUBTOTAL passes over a cell: another subtotal, a filtered row, or (when asked) a hidden one. */
  passedOver?(sheet: number, row: number, col: number, hidden: boolean): boolean;
  /** The formula in a cell (without its "="), when the cell holds one. */
  formula?(sheet: number, row: number, col: number): string | undefined;
  /** How many sheets the workbook has. */
  sheetCount?(): number;
}

/** The cell a formula is being worked out for. */
export interface Scope {
  host: Host;
  sheet: number;
  row: number;
  col: number;
  /** How many defined names deep the formula is, to stop one that leads back to itself. */
  depth?: number;
  /** The names a LET formula has given values to, by upper-case name. */
  locals?: ReadonlyMap<string, Arg>;
  /**
   * Set inside SUMPRODUCT's arguments, where a range is worked out cell by
   * cell rather than cut down to the cell on the formula's own row.
   */
  array?: boolean;
  /** Where VLOOKUP, HLOOKUP and INDEX note the cell they picked, when asked to. */
  found?: { at?: Matrix["origin"] };
}

export function rangeMatrix(
  host: Host,
  sheet: number,
  top: number,
  left: number,
  bottom: number,
  right: number,
): Matrix {
  return {
    rows: bottom - top + 1,
    cols: right - left + 1,
    get: (row, col) => host.value(sheet, top + row, left + col),
    origin: { sheet, row: top, col: left },
  };
}

/**
 * One value from an argument, where one value is wanted. A single column of
 * cells gives its cell on the formula's own row, and a single row its cell in
 * the formula's own column, on whichever sheet the range is; a range that does
 * not reach that row or column, or that is more than one row and column, is
 * not one value. A computed table, such as an array constant or what TRANSPOSE
 * returns, gives its top-left value. This is how the sample test's
 * spreadsheet reads them.
 */
export function single(arg: Arg, at: { row: number; col: number } | undefined): Scalar {
  if (!isMatrix(arg)) return arg;
  if (arg.rows === 1 && arg.cols === 1) return arg.get(0, 0);
  const corner = arg.origin;
  if (!corner) return arg.rows > 0 && arg.cols > 0 ? arg.get(0, 0) : ERR.VALUE;
  if (arg.rows > 1 && arg.cols > 1) return ERR.VALUE;
  if (at) {
    const row = at.row - corner.row;
    const col = at.col - corner.col;
    if (arg.cols === 1 && row >= 0 && row < arg.rows) return arg.get(row, 0);
    if (arg.rows === 1 && col >= 0 && col < arg.cols) return arg.get(0, col);
  }
  return arg.miss ?? ERR.VALUE;
}

export function matrixOf(rows: Scalar[][]): Matrix {
  return {
    rows: rows.length,
    cols: rows[0]?.length ?? 0,
    get: (row, col) => rows[row]?.[col] ?? null,
  };
}

export function eachCell(matrix: Matrix, visit: (value: Scalar, row: number, col: number) => void) {
  for (let row = 0; row < matrix.rows; row += 1) {
    for (let col = 0; col < matrix.cols; col += 1) visit(matrix.get(row, col), row, col);
  }
}

/**
 * The value of an array at a position of a larger one laid over it: a single
 * row or column repeats to fill the other's size, and a position the array
 * does not reach is #N/A.
 */
export function valueAt(matrix: Matrix, row: number, col: number): Scalar {
  const down = matrix.rows === 1 ? 0 : row;
  const across = matrix.cols === 1 ? 0 : col;
  return down < matrix.rows && across < matrix.cols ? matrix.get(down, across) : ERR.NA;
}

/**
 * Works out a value at each position of some arrays laid over each other, as
 * SUMPRODUCT's arguments are: the result is as large as the largest of them.
 * An error at one position is that position's value.
 */
export function cellwise(arrays: Matrix[], work: (values: Scalar[], row: number, col: number) => Scalar): Matrix {
  const rows = Math.max(...arrays.map((matrix) => matrix.rows));
  const cols = Math.max(...arrays.map((matrix) => matrix.cols));
  const out: Scalar[][] = [];
  for (let row = 0; row < rows; row += 1) {
    const line: Scalar[] = [];
    for (let col = 0; col < cols; col += 1) {
      try {
        line.push(work(arrays.map((matrix) => valueAt(matrix, row, col)), row, col));
      } catch (error) {
        if (!(error instanceof CellError)) throw error;
        line.push(error);
      }
    }
    out.push(line);
  }
  return matrixOf(out);
}

// ---- Reading one kind of value as another -------------------------------

/** The value as a number. Throws the error it finds, or #VALUE! for other text. */
export function toNumber(value: Scalar): number {
  if (typeof value === "number") return value;
  if (value === null) return 0;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (value instanceof CellError) throw value;
  const number = numberFromText(value);
  if (number === null) throw ERR.VALUE;
  return number;
}

/** A number written out in full, the way it joins onto text. */
export function numberText(value: number): string {
  if (!Number.isFinite(value)) return "#NUM!";
  const text = String(Number(value.toPrecision(15)));
  const exponent = /^(-?[\d.]+)e([+-])(\d+)$/.exec(text);
  if (!exponent) return text;
  return `${exponent[1]}E${exponent[2]}${exponent[3].padStart(2, "0")}`;
}

export function toText(value: Scalar): string {
  if (typeof value === "string") return value;
  if (value === null) return "";
  if (typeof value === "number") return numberText(value);
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
  throw value;
}

export function toBoolean(value: Scalar): boolean {
  if (typeof value === "boolean") return value;
  if (value === null) return false;
  if (typeof value === "number") return value !== 0;
  if (value instanceof CellError) throw value;
  if (/^true$/i.test(value)) return true;
  if (/^false$/i.test(value)) return false;
  throw ERR.VALUE;
}

function rank(value: number | string | boolean): number {
  return typeof value === "number" ? 0 : typeof value === "string" ? 1 : 2;
}

function standIn(other: Scalar): number | string | boolean {
  return typeof other === "string" ? "" : typeof other === "boolean" ? false : 0;
}

/**
 * Orders two values the way sorting and "<" do: numbers before text before
 * TRUE/FALSE, text without regard to case. An empty cell takes on the kind of
 * whatever it is compared with.
 */
export function compareValues(a: Scalar, b: Scalar): number {
  if (a instanceof CellError) throw a;
  if (b instanceof CellError) throw b;
  const left = a ?? standIn(b);
  const right = b ?? standIn(a);
  const byKind = rank(left) - rank(right);
  if (byKind !== 0) return byKind;
  if (typeof left === "string") {
    const x = left.toLowerCase();
    const y = (right as string).toLowerCase();
    return x < y ? -1 : x > y ? 1 : 0;
  }
  return Number(left) - Number(right);
}

/** Rounds half away from zero, without the surprises of binary fractions. */
export function roundTo(value: number, digits: number): number {
  if (!Number.isFinite(value)) return value;
  const sign = value < 0 ? -1 : 1;
  const size = Math.abs(value);
  const nudge = 1 + Number.EPSILON;
  if (digits >= 0) {
    const factor = 10 ** digits;
    const rounded = Math.round(size * factor * nudge) / factor;
    return Number.isFinite(rounded) ? sign * rounded : value;
  }
  const factor = 10 ** -digits;
  return sign * Math.round((size / factor) * nudge) * factor;
}

/**
 * A number held to 15 significant digits, as the sample test's spreadsheet
 * keeps every result: 0.1+0.2-0.3 comes to 0, and 1E+15+1 to 1E+15.
 */
export function fifteen(value: number): number {
  if (value === 0 || !Number.isFinite(value)) return value;
  return Number(value.toPrecision(15));
}

/** Tidies a result for a cell: 15 significant digits, no negative zero, and no infinities. */
export function settle(value: Scalar): Scalar {
  if (typeof value !== "number") return value;
  if (!Number.isFinite(value)) return ERR.NUM;
  return value === 0 ? 0 : fifteen(value);
}
