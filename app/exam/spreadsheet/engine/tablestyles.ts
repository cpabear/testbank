/**
 * The looks a table can wear: sixty of them, in three weights and seven
 * colours. Each is described by a handful of parts (heading, stripes, lines)
 * and `tableLook` turns the parts into the style of one cell.
 */
import type { Border, CellStyle, Table } from "./workbook";

/** The colour each family is built from; the first is black and its greys. */
const FAMILIES = ["#000000", "#5B9BD5", "#ED7D31", "#A5A5A5", "#FFC000", "#4472C4", "#70AD47"];

function channel(hex: string, at: number): number {
  return parseInt(hex.slice(at, at + 2), 16);
}

/** A colour moved part of the way to another: 0 leaves it, 1 replaces it. */
export function mix(hex: string, toward: string, amount: number): string {
  const part = (at: number) => Math.round(channel(hex, at) + (channel(toward, at) - channel(hex, at)) * amount);
  return `#${[1, 3, 5].map((at) => part(at).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

const tint = (hex: string, amount: number) => mix(hex, "#FFFFFF", amount);
const shade = (hex: string, amount: number) => mix(hex, "#000000", amount);
const line = (color: string, style: Border["style"] = "thin"): Border => ({ style, color });

interface Parts {
  header: CellStyle;
  total: CellStyle;
  body: CellStyle;
  /** The first of each pair of striped rows, and the first of each pair of columns. */
  band: CellStyle;
  first: CellStyle;
  last: CellStyle;
  /** Lines round the table, between its rows, between its columns. */
  outline?: Border;
  rows?: Border;
  cols?: Border;
  /** Lines along the top and bottom only. */
  caps?: Border;
  underHeader?: Border;
  overTotal?: Border;
}

const BOLD: CellStyle = { bold: true };

function light(kind: number, base: string): Parts {
  const dark = base === "#000000" ? base : shade(base, 0.25);
  if (kind === 0) {
    return {
      header: { bold: true, color: dark },
      total: { bold: true, color: dark },
      body: { color: dark },
      band: { fill: tint(base, 0.8) },
      first: BOLD,
      last: BOLD,
      caps: line(base),
      underHeader: line(base),
      overTotal: line(base),
    };
  }
  if (kind === 1) {
    return {
      header: { bold: true, color: "#FFFFFF", fill: base },
      total: BOLD,
      body: {},
      band: {},
      first: BOLD,
      last: BOLD,
      outline: line(base),
      rows: line(base),
      overTotal: line(base, "double"),
    };
  }
  return {
    header: BOLD,
    total: BOLD,
    body: {},
    band: { fill: tint(base, 0.8) },
    first: BOLD,
    last: BOLD,
    outline: line(base),
    rows: line(base),
    cols: line(base),
    underHeader: line(base, "medium"),
    overTotal: line(base, "double"),
  };
}

function medium(kind: number, base: string): Parts {
  const white = line("#FFFFFF");
  if (kind === 0) {
    const soft = tint(base, 0.4);
    return {
      header: { bold: true, color: "#FFFFFF", fill: base },
      total: BOLD,
      body: {},
      band: { fill: tint(base, 0.8) },
      first: BOLD,
      last: BOLD,
      outline: line(soft),
      rows: line(soft),
      overTotal: line(base, "double"),
    };
  }
  if (kind === 1) {
    const strong: CellStyle = { bold: true, color: "#FFFFFF", fill: base };
    return {
      header: strong,
      total: strong,
      body: { fill: tint(base, 0.8) },
      band: { fill: tint(base, 0.6) },
      first: strong,
      last: strong,
      rows: white,
      cols: white,
      underHeader: line("#FFFFFF", "thick"),
      overTotal: line("#FFFFFF", "thick"),
    };
  }
  if (kind === 2) {
    return {
      header: { bold: true, color: "#FFFFFF", fill: base },
      total: BOLD,
      body: {},
      band: { fill: "#D9D9D9" },
      first: { bold: true, color: "#FFFFFF", fill: base },
      last: { bold: true, color: "#FFFFFF", fill: base },
      caps: line("#000000", "medium"),
      underHeader: line("#000000", "medium"),
      overTotal: line("#000000", "double"),
    };
  }
  const edge = tint(base, 0.4);
  return {
    header: { bold: true, fill: tint(base, 0.8) },
    total: { bold: true, fill: tint(base, 0.8) },
    body: { fill: tint(base, 0.8) },
    band: { fill: tint(base, 0.6) },
    first: BOLD,
    last: BOLD,
    outline: line(edge),
    rows: line(edge),
    cols: line(edge),
    overTotal: line(base === "#000000" ? base : shade(base, 0.25), "medium"),
  };
}

function dark(kind: number, family: number): Parts {
  if (kind === 0) {
    const base = FAMILIES[family];
    const body = family === 0 ? "#737373" : base;
    const deep = family === 0 ? "#404040" : shade(base, 0.25);
    const deepest = family === 0 ? "#262626" : shade(base, 0.5);
    return {
      header: { bold: true, color: "#FFFFFF", fill: "#000000" },
      total: { bold: true, color: "#FFFFFF", fill: deepest },
      body: { color: "#FFFFFF", fill: body },
      band: { fill: deep },
      first: { bold: true, fill: deepest },
      last: { bold: true, fill: deepest },
      underHeader: line("#FFFFFF", "medium"),
      overTotal: line("#FFFFFF", "medium"),
    };
  }
  // Four looks that pair one colour's stripes with another colour's heading.
  const pairs = [
    [0, 0],
    [1, 2],
    [3, 4],
    [5, 6],
  ];
  const [stripes, heading] = pairs[family] ?? pairs[0];
  const base = FAMILIES[stripes];
  return {
    header: { bold: true, color: "#FFFFFF", fill: FAMILIES[heading] },
    total: BOLD,
    body: { fill: tint(base, 0.8) },
    band: { fill: tint(base, 0.6) },
    first: BOLD,
    last: BOLD,
    overTotal: line("#000000", "double"),
  };
}

export interface TableStyleGroup {
  title: string;
  names: string[];
}

function names(prefix: string, count: number): string[] {
  return Array.from({ length: count }, (_, index) => `${prefix}${index + 1}`);
}

/** Every look, in the three groups the gallery shows them in. */
export const TABLE_STYLE_GROUPS: TableStyleGroup[] = [
  { title: "Light", names: names("Light", 21) },
  { title: "Medium", names: names("Medium", 28) },
  { title: "Dark", names: names("Dark", 11) },
];

const cache = new Map<string, Parts>();

function partsOf(name: string): Parts {
  const known = cache.get(name);
  if (known) return known;
  const match = /^(Light|Medium|Dark)(\d+)$/.exec(name);
  const index = match ? Number(match[2]) - 1 : 1;
  const kind = Math.floor(index / 7);
  const family = index % 7;
  const weight = match?.[1] ?? "Medium";
  const parts =
    weight === "Light" ? light(kind, FAMILIES[family]) : weight === "Dark" ? dark(kind, family) : medium(kind, FAMILIES[family]);
  cache.set(name, parts);
  return parts;
}

/**
 * What a table gives one of its cells to wear. `stripe` is the row's place
 * among the rows of data that can be seen, so stripes stay even when a filter
 * hides rows; it defaults to the row's place among all of them.
 */
export function tableLook(table: Table, row: number, col: number, stripe?: number): CellStyle {
  const parts = partsOf(table.style);
  const { top, left, bottom, right } = table.range;
  const isHeader = table.header && row === top;
  const isTotal = table.total && row === bottom;
  const bodyTop = top + (table.header ? 1 : 0);
  const look: CellStyle = { ...parts.body };
  if (isHeader) Object.assign(look, parts.header);
  else if (isTotal) Object.assign(look, parts.total);
  else {
    if (table.bandRows && (stripe ?? row - bodyTop) % 2 === 0) Object.assign(look, parts.band);
    if (table.bandCols && (col - left) % 2 === 0) Object.assign(look, parts.band);
    if (table.firstCol && col === left) Object.assign(look, parts.first);
    if (table.lastCol && col === right) Object.assign(look, parts.last);
  }
  if (parts.rows && row > top) look.top = parts.rows;
  if (parts.cols && col > left) look.left = parts.cols;
  if (parts.outline) {
    if (row === top) look.top = parts.outline;
    if (row === bottom) look.bottom = parts.outline;
    if (col === left) look.left = parts.outline;
    if (col === right) look.right = parts.outline;
  }
  if (parts.caps) {
    if (row === top) look.top = parts.caps;
    if (row === bottom) look.bottom = parts.caps;
  }
  if (isHeader && parts.underHeader) look.bottom = parts.underHeader;
  if (isTotal && parts.overTotal) look.top = parts.overTotal;
  return look;
}
