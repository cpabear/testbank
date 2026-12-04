/**
 * Cell addresses. Rows and columns are zero-based inside the engine and written
 * in A1 notation ("B3", "A1:C10") wherever a person reads or types them.
 */

export interface CellRef {
  row: number;
  col: number;
}

/** A rectangle of cells; every edge is inclusive. */
export interface Range {
  top: number;
  left: number;
  bottom: number;
  right: number;
}

/** 0 → "A", 25 → "Z", 26 → "AA". */
export function columnName(col: number): string {
  let name = "";
  for (let n = col + 1; n > 0; n = Math.floor((n - 1) / 26)) {
    name = String.fromCharCode(65 + ((n - 1) % 26)) + name;
  }
  return name;
}

/** "A" → 0, "AA" → 26. Returns -1 for anything that is not letters. */
export function columnIndex(name: string): number {
  if (!/^[A-Za-z]+$/.test(name)) return -1;
  let index = 0;
  for (const letter of name.toUpperCase()) index = index * 26 + (letter.charCodeAt(0) - 64);
  return index - 1;
}

export function cellName(row: number, col: number): string {
  return columnName(col) + (row + 1);
}

/** Reads "B3", "$b$3" and the like. */
export function parseCellName(text: string): CellRef | null {
  const match = /^\$?([A-Za-z]{1,3})\$?(\d{1,7})$/.exec(text.trim());
  if (!match) return null;
  const row = Number(match[2]) - 1;
  return row < 0 ? null : { row, col: columnIndex(match[1]) };
}

export function rangeOf(a: CellRef, b: CellRef = a): Range {
  return {
    top: Math.min(a.row, b.row),
    left: Math.min(a.col, b.col),
    bottom: Math.max(a.row, b.row),
    right: Math.max(a.col, b.col),
  };
}

export function rangeName(range: Range): string {
  const first = cellName(range.top, range.left);
  if (range.top === range.bottom && range.left === range.right) return first;
  return `${first}:${cellName(range.bottom, range.right)}`;
}

/** Reads "B3" or "B3:D9", in either corner order. */
export function parseRangeName(text: string): Range | null {
  const [first, second, extra] = text.split(":");
  if (extra !== undefined) return null;
  const a = parseCellName(first);
  const b = second === undefined ? a : parseCellName(second);
  return a && b ? rangeOf(a, b) : null;
}

export function rangeContains(range: Range, row: number, col: number): boolean {
  return row >= range.top && row <= range.bottom && col >= range.left && col <= range.right;
}

export function rangesIntersect(a: Range, b: Range): boolean {
  return a.top <= b.bottom && b.top <= a.bottom && a.left <= b.right && b.left <= a.right;
}

export function unionRange(a: Range, b: Range): Range {
  return {
    top: Math.min(a.top, b.top),
    left: Math.min(a.left, b.left),
    bottom: Math.max(a.bottom, b.bottom),
    right: Math.max(a.right, b.right),
  };
}

export function rangeRows(range: Range): number {
  return range.bottom - range.top + 1;
}

export function rangeCols(range: Range): number {
  return range.right - range.left + 1;
}

export function isSingleCell(range: Range): boolean {
  return range.top === range.bottom && range.left === range.right;
}

/** The key a sheet files a cell under. */
export function cellKey(row: number, col: number): string {
  return `${row}:${col}`;
}

export function parseKey(key: string): CellRef {
  const colon = key.indexOf(":");
  return { row: Number(key.slice(0, colon)), col: Number(key.slice(colon + 1)) };
}
