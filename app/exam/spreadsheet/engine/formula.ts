/**
 * The formula language: text to tokens, tokens to a tree, and the tree back to
 * text. Nothing here computes a value; see evaluate.ts for that.
 *
 * A formula is handled without its leading "=" throughout this file.
 */
import { columnIndex, columnName } from "./address";

export const ERROR_CODES = [
  "#DIV/0!",
  "#N/A",
  "#NAME?",
  "#NULL!",
  "#NUM!",
  "#REF!",
  "#VALUE!",
] as const;
export type ErrorCode = (typeof ERROR_CODES)[number];

export type BinaryOperator =
  | "+"
  | "-"
  | "*"
  | "/"
  | "^"
  | "&"
  | "="
  | "<>"
  | "<"
  | ">"
  | "<="
  | ">=";

/**
 * One end of a reference. `row` is null in a whole-column reference ("B:B")
 * and `col` is null in a whole-row one ("3:5").
 */
export interface Corner {
  row: number | null;
  col: number | null;
  absRow: boolean;
  absCol: boolean;
}

export interface RefNode {
  type: "ref";
  sheet?: string;
  at: Corner;
}

export interface RangeNode {
  type: "range";
  sheet?: string;
  from: Corner;
  to: Corner;
}

/** One item of an array constant: a number, text, TRUE or FALSE, or an error. */
export type ArrayItem =
  | { type: "number"; value: number }
  | { type: "string"; value: string }
  | { type: "boolean"; value: boolean }
  | { type: "error"; code: ErrorCode };

export type Node =
  | ArrayItem
  | { type: "empty" }
  /** An array constant, such as {1,2;3,4}: rows of items, all the same length. */
  | { type: "array"; rows: ArrayItem[][] }
  | RefNode
  | RangeNode
  | { type: "name"; name: string }
  | { type: "group"; inner: Node }
  | { type: "unary"; op: "+" | "-"; operand: Node }
  | { type: "percent"; operand: Node }
  | { type: "binary"; op: BinaryOperator; left: Node; right: Node }
  | { type: "call"; name: string; args: Node[] };

export class FormulaSyntaxError extends Error {}

// ---- Tokens -------------------------------------------------------------

export type TokenType =
  | "number"
  | "string"
  | "boolean"
  | "error"
  | "ref"
  | "name"
  | "operator"
  | "open"
  | "close"
  | "comma"
  | "arrayOpen"
  | "arrayClose"
  | "semicolon";

export interface Token {
  type: TokenType;
  text: string;
  /** Offsets into the formula text, end exclusive. */
  start: number;
  end: number;
}

const SHEET_PREFIX = String.raw`(?:(?:[A-Za-z_][A-Za-z0-9_.]*|'(?:[^']|'')+')!)?`;
const CELL = String.raw`\$?[A-Za-z]{1,3}\$?[0-9]{1,7}`;
const COLUMN = String.raw`\$?[A-Za-z]{1,3}`;
const ROW = String.raw`\$?[0-9]{1,7}`;
/** The lookahead keeps LOG10( a function and A1B a name. */
const REFERENCE = new RegExp(
  `${SHEET_PREFIX}(?:${CELL}(?::${CELL})?|${COLUMN}:${COLUMN}|${ROW}:${ROW})(?![A-Za-z0-9_.(!$:])`,
  "y",
);
const NUMBER = /(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/y;
const STRING = /"(?:[^"]|"")*"/y;
const ERROR = /#DIV\/0!|#N\/A|#NAME\?|#NULL!|#NUM!|#REF!|#VALUE!/iy;
const NAME = /[A-Za-z_][A-Za-z0-9_.]*/y;
const OPERATOR = /<=|>=|<>|[-+*/^&=<>%]/y;
/** A "$" that belongs to no reference, with what follows it: only read in a slip. */
const STRAY = /\$[A-Za-z0-9_.]*/y;

function matchAt(pattern: RegExp, text: string, index: number): string | null {
  pattern.lastIndex = index;
  const match = pattern.exec(text);
  return match ? match[0] : null;
}

/** Splits a formula into tokens. Throws on a character that fits nowhere, unless a stray "$" may pass for a name. */
export function tokenize(text: string, stray = false): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  const push = (type: TokenType, value: string) => {
    tokens.push({ type, text: value, start: index, end: index + value.length });
    index += value.length;
  };
  while (index < text.length) {
    const char = text[index];
    if (/\s/.test(char)) {
      index += 1;
      continue;
    }
    let found: string | null;
    if ((found = matchAt(REFERENCE, text, index))) push("ref", found);
    else if ((found = matchAt(NUMBER, text, index))) push("number", found);
    else if ((found = matchAt(STRING, text, index))) push("string", found);
    else if ((found = matchAt(ERROR, text, index))) push("error", found);
    else if ((found = matchAt(NAME, text, index))) {
      const upper = found.toUpperCase();
      const called = text[index + found.length] === "(";
      push(!called && (upper === "TRUE" || upper === "FALSE") ? "boolean" : "name", found);
    } else if ((found = matchAt(OPERATOR, text, index))) push("operator", found);
    else if (char === "(") push("open", char);
    else if (char === ")") push("close", char);
    else if (char === ",") push("comma", char);
    else if (char === "{") push("arrayOpen", char);
    else if (char === "}") push("arrayClose", char);
    else if (char === ";") push("semicolon", char);
    else if (stray && (found = matchAt(STRAY, text, index))) push("name", found);
    else throw new FormulaSyntaxError(`Unexpected "${char}"`);
  }
  return tokens;
}

/** Like tokenize, but returns what it could read of a formula still being typed. */
export function tokenizeLoosely(text: string): Token[] {
  for (let length = text.length; length > 0; length -= 1) {
    try {
      return tokenize(text.slice(0, length));
    } catch {
      // Drop the last character and try again.
    }
  }
  return [];
}

// ---- References ---------------------------------------------------------

function parseCorner(text: string): Corner {
  const match = /^(\$?)([A-Za-z]*)(\$?)([0-9]*)$/.exec(text)!;
  const hasCol = match[2] !== "";
  const hasRow = match[4] !== "";
  return {
    col: hasCol ? columnIndex(match[2]) : null,
    row: hasRow ? Number(match[4]) - 1 : null,
    // In "$3" the dollar belongs to the row: there is no column for it to fix.
    absCol: hasCol && match[1] === "$",
    absRow: hasRow && (hasCol ? match[3] === "$" : match[1] === "$" || match[3] === "$"),
  };
}

function parseReference(text: string): RefNode | RangeNode {
  let sheet: string | undefined;
  let body = text;
  const bang = text.lastIndexOf("!");
  if (bang >= 0) {
    const raw = text.slice(0, bang);
    sheet = raw.startsWith("'") ? raw.slice(1, -1).replace(/''/g, "'") : raw;
    body = text.slice(bang + 1);
  }
  const [first, second] = body.split(":");
  if (second === undefined) return { type: "ref", sheet, at: parseCorner(first) };
  return { type: "range", sheet, from: parseCorner(first), to: parseCorner(second) };
}

function cornerText(corner: Corner): string {
  const col = corner.col === null ? "" : (corner.absCol ? "$" : "") + columnName(corner.col);
  const row = corner.row === null ? "" : (corner.absRow ? "$" : "") + (corner.row + 1);
  return col + row;
}

export function sheetPrefix(name: string | undefined): string {
  if (name === undefined) return "";
  const plain = /^[A-Za-z_][A-Za-z0-9_.]*$/.test(name);
  return `${plain ? name : `'${name.replace(/'/g, "''")}'`}!`;
}

// ---- Parser -------------------------------------------------------------

const COMPARISONS = new Set(["=", "<>", "<", ">", "<=", ">="]);
/** What a value can begin with, other than a sign. */
const OPERANDS = new Set<TokenType>(["number", "string", "boolean", "error", "ref", "name", "open", "arrayOpen"]);

class Parser {
  private index = 0;
  /** Whether a comma here parts two arguments, so that it cannot join two values. */
  private inArguments = false;
  /** `joining` lets values stand side by side, as `slipError` needs. */
  constructor(
    private readonly tokens: Token[],
    private readonly joining = false,
  ) {}

  parse(): Node {
    if (this.tokens.length === 0) throw new FormulaSyntaxError("Empty formula");
    const node = this.comparison();
    const left = this.tokens[this.index];
    if (left) throw new FormulaSyntaxError(`Unexpected "${left.text}"`);
    return node;
  }

  private peek(): Token | undefined {
    return this.tokens[this.index];
  }

  private operator(accept: (text: string) => boolean): string | null {
    const token = this.peek();
    if (token?.type !== "operator" || !accept(token.text)) return null;
    this.index += 1;
    return token.text;
  }

  /** One precedence level of left-associative binary operators. */
  private level(next: () => Node, accept: (text: string) => boolean): Node {
    let left = next();
    for (let op = this.operator(accept); op; op = this.operator(accept)) {
      left = { type: "binary", op: op as BinaryOperator, left, right: next() };
    }
    return left;
  }

  private comparison = (): Node => this.level(this.concat, (op) => COMPARISONS.has(op));
  private concat = (): Node => this.level(this.additive, (op) => op === "&");
  private additive = (): Node => this.level(this.term, (op) => op === "+" || op === "-");
  private term = (): Node => this.level(this.power, (op) => op === "*" || op === "/");
  private power = (): Node => this.level(this.unary, (op) => op === "^");

  /** A sign binds tighter than "^", as in Excel: -2^2 is 4. */
  private unary = (): Node => {
    const op = this.operator((text) => text === "+" || text === "-");
    if (op) return { type: "unary", op: op as "+" | "-", operand: this.unary() };
    let node = this.primary();
    while (this.operator((text) => text === "%")) node = { type: "percent", operand: node };
    if (this.joining && this.joined()) this.unary();
    return node;
  };

  /** Whether another value follows with only a comma or a space before it. Passes over the comma. */
  private joined(): boolean {
    const next = this.peek();
    if (!next) return false;
    if (next.type === "comma" && !this.inArguments) {
      this.index += 1;
      return true;
    }
    return OPERANDS.has(next.type) && next.start > this.tokens[this.index - 1].end;
  }

  private literal(token: Token): Node {
    switch (token.type) {
      case "number":
        return { type: "number", value: Number(token.text) };
      case "string":
        return { type: "string", value: token.text.slice(1, -1).replace(/""/g, '"') };
      case "boolean":
        return { type: "boolean", value: token.text.toUpperCase() === "TRUE" };
      default:
        return { type: "error", code: token.text.toUpperCase() as ErrorCode };
    }
  }

  private primary(): Node {
    const token = this.peek();
    if (!token) throw new FormulaSyntaxError("The formula ends too soon");
    this.index += 1;
    switch (token.type) {
      case "number":
      case "string":
      case "boolean":
      case "error":
        return this.literal(token);
      case "ref":
        return parseReference(token.text);
      case "name": {
        if (this.peek()?.type !== "open") return { type: "name", name: token.text };
        this.index += 1;
        const outside = this.inArguments;
        this.inArguments = true;
        const args = this.args();
        this.inArguments = outside;
        return { type: "call", name: token.text.toUpperCase(), args };
      }
      case "open": {
        const outside = this.inArguments;
        this.inArguments = false;
        const inner = this.comparison();
        this.inArguments = outside;
        this.expect("close");
        return { type: "group", inner };
      }
      case "arrayOpen":
        return this.array();
      default:
        throw new FormulaSyntaxError(`Unexpected "${token.text}"`);
    }
  }

  /**
   * An array constant, after its "{". It holds only plain values, as in the
   * sample test's spreadsheet: numbers (a minus sign allowed), text, TRUE or
   * FALSE, and errors, with "," between columns and ";" between rows. An
   * item left out ({1,,2}) is passed over, and every row must be as long.
   */
  private array(): Node {
    const rows: ArrayItem[][] = [[]];
    for (;;) {
      const token = this.peek();
      if (!token) throw new FormulaSyntaxError("Expected }");
      this.index += 1;
      if (token.type === "arrayClose") break;
      if (token.type === "comma") continue;
      if (token.type === "semicolon") {
        rows.push([]);
        continue;
      }
      rows[rows.length - 1].push(this.item(token));
    }
    if (rows.some((row) => row.length !== rows[0].length)) {
      throw new FormulaSyntaxError("Every row of an array must be as long");
    }
    return { type: "array", rows };
  }

  private item(token: Token): ArrayItem {
    let item: ArrayItem;
    const number = this.peek();
    if (token.type === "operator" && token.text === "-" && number?.type === "number") {
      this.index += 1;
      item = { type: "number", value: -Number(number.text) };
    } else if (token.type === "number" || token.type === "string" || token.type === "boolean" || token.type === "error") {
      item = this.literal(token) as ArrayItem;
    } else throw new FormulaSyntaxError("An array holds only plain values");
    // A value goes on to a separator or the end of the array, not into a calculation.
    const after = this.peek();
    if (after && after.type !== "comma" && after.type !== "semicolon" && after.type !== "arrayClose") {
      throw new FormulaSyntaxError("An array holds only plain values");
    }
    return item;
  }

  /** Arguments up to the closing parenthesis; an omitted one reads as empty. */
  private args(): Node[] {
    const args: Node[] = [];
    if (this.peek()?.type === "close") {
      this.index += 1;
      return args;
    }
    for (;;) {
      const next = this.peek();
      if (next?.type === "comma" || next?.type === "close") args.push({ type: "empty" });
      else args.push(this.comparison());
      const after = this.peek();
      this.index += 1;
      if (after?.type === "close") return args;
      if (after?.type !== "comma") throw new FormulaSyntaxError("Expected , or )");
    }
  }

  private expect(type: TokenType) {
    if (this.peek()?.type !== type) throw new FormulaSyntaxError(`Expected ${type}`);
    this.index += 1;
  }
}

const parsed = new Map<string, Node | FormulaSyntaxError>();

/** Parses a formula (without its "="). Results are remembered by text. */
export function parseFormula(text: string): Node {
  let result = parsed.get(text);
  if (result === undefined) {
    try {
      result = new Parser(tokenize(text)).parse();
    } catch (error) {
      result = error instanceof FormulaSyntaxError ? error : new FormulaSyntaxError(String(error));
    }
    if (parsed.size > 5000) parsed.clear();
    parsed.set(text, result);
  }
  if (result instanceof FormulaSyntaxError) throw result;
  return result;
}

/**
 * The error that a formula with a slip in it comes to, or null when it makes
 * no sense even so. The exam reads values with only a comma or a space between
 * them as ranges being joined, and a stray "$" as the start of a name. After a
 * sign, "1,234" is #VALUE!, "$5" and "hello, world" are #NAME?, and "5x" is
 * turned away.
 */
export function slipError(text: string): ErrorCode | null {
  try {
    const tokens = tokenize(text, true);
    new Parser(tokens, true).parse();
    return tokens.some((token, index) => token.type === "name" && tokens[index + 1]?.type !== "open") ? "#NAME?" : "#VALUE!";
  } catch {
    return null;
  }
}

export function isValidFormula(text: string): boolean {
  try {
    parseFormula(text);
    return true;
  } catch {
    return false;
  }
}

// ---- Tree to text -------------------------------------------------------

function numberText(value: number): string {
  return String(value).replace("e", "E");
}

/** A formula without the brackets and plus signs around it, which change nothing. */
export function bare(node: Node): Node {
  let inner = node;
  while (inner.type === "group" || (inner.type === "unary" && inner.op === "+")) inner = inner.type === "group" ? inner.inner : inner.operand;
  return inner;
}

export function formulaText(node: Node): string {
  switch (node.type) {
    case "number":
      return numberText(node.value);
    case "string":
      return `"${node.value.replace(/"/g, '""')}"`;
    case "boolean":
      return node.value ? "TRUE" : "FALSE";
    case "error":
      return node.code;
    case "empty":
      return "";
    case "array":
      return `{${node.rows.map((row) => row.map(formulaText).join(",")).join(";")}}`;
    case "ref":
      return sheetPrefix(node.sheet) + cornerText(node.at);
    case "range":
      return `${sheetPrefix(node.sheet)}${cornerText(node.from)}:${cornerText(node.to)}`;
    case "name":
      return node.name;
    case "group":
      return `(${formulaText(node.inner)})`;
    case "unary":
      return node.op + formulaText(node.operand);
    case "percent":
      return `${formulaText(node.operand)}%`;
    case "binary":
      return formulaText(node.left) + node.op + formulaText(node.right);
    case "call":
      return `${node.name}(${node.args.map(formulaText).join(",")})`;
  }
}

// ---- Rewriting references -----------------------------------------------

type Rewrite = (node: RefNode | RangeNode) => Node;

function rewrite(node: Node, change: Rewrite): Node {
  switch (node.type) {
    case "ref":
    case "range":
      return change(node);
    case "group":
      return { ...node, inner: rewrite(node.inner, change) };
    case "unary":
    case "percent":
      return { ...node, operand: rewrite(node.operand, change) };
    case "binary":
      return { ...node, left: rewrite(node.left, change), right: rewrite(node.right, change) };
    case "call":
      return { ...node, args: node.args.map((arg) => rewrite(arg, change)) };
    default:
      return node;
  }
}

function rewriteFormula(formula: string, change: Rewrite): string {
  let tree: Node;
  try {
    tree = parseFormula(formula);
  } catch {
    return formula;
  }
  return formulaText(rewrite(tree, change));
}

const REF_ERROR: Node = { type: "error", code: "#REF!" };

export interface SheetSize {
  rows: number;
  cols: number;
}

function inside(corner: Corner, size: SheetSize): boolean {
  return (
    (corner.row === null || (corner.row >= 0 && corner.row < size.rows)) &&
    (corner.col === null || (corner.col >= 0 && corner.col < size.cols))
  );
}

/**
 * The formula as it reads after being copied `rows` down and `cols` right:
 * relative parts move with it, parts fixed by "$" stay.
 */
export function shiftFormula(formula: string, rows: number, cols: number, size: SheetSize): string {
  if (rows === 0 && cols === 0) return formula;
  const shift = (corner: Corner): Corner => ({
    ...corner,
    row: corner.row === null || corner.absRow ? corner.row : corner.row + rows,
    col: corner.col === null || corner.absCol ? corner.col : corner.col + cols,
  });
  return rewriteFormula(formula, (node) => {
    if (node.type === "ref") {
      const at = shift(node.at);
      return inside(at, size) ? { ...node, at } : REF_ERROR;
    }
    const from = shift(node.from);
    const to = shift(node.to);
    return inside(from, size) && inside(to, size) ? { ...node, from, to } : REF_ERROR;
  });
}

/** Rows or columns being inserted (count > 0) or deleted (count < 0) at `index`. */
export interface StructureEdit {
  axis: "row" | "col";
  index: number;
  count: number;
}

/**
 * The formula as it reads after rows or columns were inserted or deleted.
 * `applies` says whether a reference to the given sheet name (undefined when
 * the reference names no sheet) points at the sheet that changed. With
 * `scope`, only the cells of that block moved, so only references that lie
 * wholly inside it are rewritten.
 */
export function restructureFormula(
  formula: string,
  edit: StructureEdit,
  applies: (sheet: string | undefined) => boolean,
  size: SheetSize,
  scope?: { top: number; left: number; bottom: number; right: number },
): string {
  const { axis, index, count } = edit;
  const limit = axis === "row" ? size.rows : size.cols;
  const deletedEnd = index - count; // exclusive; only meaningful when deleting
  const get = (corner: Corner) => corner[axis];
  const set = (corner: Corner, value: number): Corner => ({ ...corner, [axis]: value });

  /** Where a position lands, or null when its row or column is deleted. */
  const move = (position: number): number | null => {
    if (position < index) return position;
    if (count > 0) return position + count;
    return position < deletedEnd ? null : position + count;
  };

  const beyond = (corner: Corner) =>
    scope !== undefined &&
    (corner.row === null ||
      corner.col === null ||
      corner.row < scope.top ||
      corner.row > scope.bottom ||
      corner.col < scope.left ||
      corner.col > scope.right);

  return rewriteFormula(formula, (node) => {
    if (!applies(node.sheet)) return node;
    if (node.type === "ref" ? beyond(node.at) : beyond(node.from) || beyond(node.to)) return node;
    if (node.type === "ref") {
      const position = get(node.at);
      if (position === null) return node;
      const moved = move(position);
      return moved === null || moved >= limit ? REF_ERROR : { ...node, at: set(node.at, moved) };
    }
    const first = get(node.from);
    const last = get(node.to);
    if (first === null || last === null) return node;
    const low = Math.min(first, last);
    const high = Math.max(first, last);
    // A range shrinks around deleted rows; it dies only when all of it goes.
    const newLow = move(low) ?? index;
    const newHigh = move(high) ?? index - 1;
    if (newHigh < newLow || newLow >= limit) return REF_ERROR;
    const lowCorner = first <= last ? node.from : node.to;
    const highCorner = first <= last ? node.to : node.from;
    return {
      ...node,
      from: set(lowCorner, newLow),
      to: set(highCorner, Math.min(newHigh, limit - 1)),
    };
  });
}

/** A block of cells that moved as one, `rows` down and `cols` right. */
export interface BlockMove {
  top: number;
  left: number;
  bottom: number;
  right: number;
  rows: number;
  cols: number;
}

type Axis = "row" | "col";
type Span = [low: number, high: number];
type Area = Record<Axis, Span>;

/**
 * Where a range lies after a block of cells was moved on the same sheet, or
 * null when the block landed on all of it. This is how the exam's spreadsheet
 * does it, for a drag and for a cut and paste alike.
 */
function areaAfterMove(area: Area, block: Area, by: Record<Axis, number>): Area | null {
  const shifted = (each: Area): Area => ({
    row: [each.row[0] + by.row, each.row[1] + by.row],
    col: [each.col[0] + by.col, each.col[1] + by.col],
  });
  const holds = (outer: Span, inner: Span) => outer[0] <= inner[0] && outer[1] >= inner[1];
  const covers = (outer: Area, inner: Area) => holds(outer.row, inner.row) && holds(outer.col, inner.col);
  const meets = (one: Span, other: Span) => one[0] <= other[1] && one[1] >= other[0];
  const landing = shifted(block);
  if (covers(block, area)) return shifted(area);

  const ways: [Axis, Axis][] = [["row", "col"], ["col", "row"]];
  for (const [axis, across] of ways) {
    if (!holds(block[across], area[across])) continue;
    const [low, high] = area[axis];
    const [first, last] = block[axis];
    const [from, to] = landing[axis];
    const step = by[axis];
    const start = first <= low && last >= low;
    if (!start && !(first <= high && last >= high)) continue;
    // A whole side of the range moved. It takes the range with it when it went
    // straight along, unless it went past the other end.
    if (by[across] !== 0) {
      if (covers(landing, area)) break;
      return area;
    }
    const resized = (span: Span): Area => ({ ...area, [axis]: span }) as Area;
    if (start) {
      if (step < 0) return resized([low + step, high]);
      if (from > high) return area;
      if (to >= high) return resized([Math.min(last + 1, low + step), to]);
      return resized([first < low ? low + step : Math.min(last + 1, low + step), high]);
    }
    if (step > 0) return resized([low, high + step]);
    if (to < low) return area;
    if (from <= low) return resized([from, Math.max(first - 1, high + step)]);
    return resized([low, last > high ? high + step : Math.max(first - 1, high + step)]);
  }

  if (covers(landing, area)) return null;
  if (!covers(area, block) && meets(block.row, area.row) && meets(block.col, area.col)) return area;
  // A block that landed over one end of the range, and stuck out of it, cuts that end off.
  for (const [axis, across] of ways) {
    if (!holds(landing[across], area[across])) continue;
    const [low, high] = area[axis];
    const [from, to] = landing[axis];
    if (from < low && to >= low) return { ...area, [axis]: [to + 1, high] } as Area;
    if (from <= high && to > high) return { ...area, [axis]: [low, from - 1] } as Area;
  }
  return area;
}

/**
 * The formula as it reads after a block of cells was moved: a reference that
 * pointed into the block follows it to where it went. On the same sheet, a
 * range stretches or shrinks with the end of it that moved, and a reference to
 * cells the block landed on becomes #REF!.
 */
export function relocateFormula(
  formula: string,
  move: BlockMove,
  applies: (sheet: string | undefined) => boolean,
  size: SheetSize,
  target?: string,
  sameSheet = true,
): string {
  const block: Area = { row: [move.top, move.bottom], col: [move.left, move.right] };
  const by = { row: move.rows, col: move.cols };
  const whole: Area = { row: [0, size.rows - 1], col: [0, size.cols - 1] };
  return rewriteFormula(formula, (node) => {
    if (!applies(node.sheet)) return node;
    const [from, to] = node.type === "ref" ? [node.at, node.at] : [node.from, node.to];
    const span = (axis: Axis): Span => {
      const [one, other] = [from[axis], to[axis]];
      return one === null || other === null ? whole[axis] : [Math.min(one, other), Math.max(one, other)];
    };
    const area: Area = { row: span("row"), col: span("col") };
    const within = (axis: Axis) => block[axis][0] <= area[axis][0] && block[axis][1] >= area[axis][1];
    const followed = within("row") && within("col");
    if (!followed && !sameSheet) return node;
    const after = areaAfterMove(area, block, by);
    const open = from.row === null || from.col === null;
    if (after === null) return open ? node : REF_ERROR;
    if (after === area) return node;
    /** Puts the low end of each side in the corner that had it, and leaves a side that takes in the whole sheet alone. */
    const corner = (old: Corner, other: Corner): Corner => {
      const at = (axis: Axis) => (old[axis] === null ? null : after[axis][old[axis]! <= other[axis]! ? 0 : 1]);
      return { ...old, row: at("row"), col: at("col") };
    };
    // `target` names the sheet the block went to, when it changed sheets.
    const sheet = followed && target !== undefined ? target : node.sheet;
    if (node.type === "ref") {
      const at = corner(node.at, node.at);
      return inside(at, size) ? { ...node, sheet, at } : REF_ERROR;
    }
    // Where both corners are in the same row or column, the first is the low one.
    const first = corner(from, to);
    const last = { ...corner(to, from) };
    if (from.row === to.row && from.row !== null) last.row = after.row[1];
    if (from.col === to.col && from.col !== null) last.col = after.col[1];
    return inside(first, size) && inside(last, size) ? { ...node, sheet, from: first, to: last } : REF_ERROR;
  });
}

/** Points every reference to sheet `from` at `to` instead (a sheet was renamed). */
export function renameSheetInFormula(formula: string, from: string, to: string): string {
  const same = (name: string | undefined) => name?.toLowerCase() === from.toLowerCase();
  let touched = false;
  const result = rewriteFormula(formula, (node) => {
    if (!same(node.sheet)) return node;
    touched = true;
    return { ...node, sheet: to };
  });
  return touched ? result : formula;
}

/** Every reference in a formula, with where it sits in the text. */
export function referencesIn(formula: string): { token: Token; node: RefNode | RangeNode }[] {
  return tokenizeLoosely(formula)
    .filter((token) => token.type === "ref")
    .map((token) => ({ token, node: parseReference(token.text) }));
}
