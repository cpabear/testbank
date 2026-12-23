/** How far the sheet scrolls, and where Page Up and Page Down lead. */
import type { CellRef } from "../engine/address";
import { nearestVisible } from "../engine/session";
import type { KeyStart } from "../engine/session";
import type { Sheet } from "../engine/workbook";

/** The last row or column that shows, at least in part, in `room` pixels. */
export function lastVisible(offsets: number[], first: number, room: number): number {
  let last = first;
  while (last + 1 < offsets.length - 1 && offsets[last + 1] - offsets[first] < room) last += 1;
  return last;
}

/** The last line that shows whole, if the first in view is `first`. */
function lastWhole(offsets: number[], first: number, room: number): number {
  let last = first;
  while (last + 2 < offsets.length && offsets[last + 2] - offsets[first] <= room) last += 1;
  return last;
}

/** The furthest a sheet scrolls: the first line from which the rest all fits. */
export function lastScroll(offsets: number[], frozen: number, room: number): number {
  const end = offsets.length - 1;
  const stop = offsets[end];
  let first = end - 1;
  while (first > frozen && stop - offsets[first - 1] <= room) first -= 1;
  return Math.max(first, frozen);
}

/**
 * Where Page Up or Page Down leads when `now` is the first row in view, and
 * the first row in view after it; null when the sheet scrolls no further.
 * `offsets` says how far down each row starts, and `room` how tall the view is.
 */
export function pageFrom(
  sheet: Sheet,
  offsets: number[],
  room: number,
  now: number,
  { active, focus }: KeyStart,
  down: boolean,
  extend: boolean,
): { cell: CellRef; top: number } | null {
  const rows = Math.max(1, lastVisible(offsets, now, room) - now);
  let top = now;
  // Down, the last row in view becomes the first; up, the first is the next one below the view.
  if (down) top = Math.max(now, Math.min(now + rows, lastScroll(offsets, sheet.frozenRows, room)));
  else while (top > sheet.frozenRows && offsets[now] - offsets[top] < room) top -= 1;
  if (top === now && !extend) return null;
  // The cell goes as far as the view, and comes along if it was out of sight.
  const first = down && top !== now ? now + rows : top;
  let row: number;
  if (!extend) row = Math.max(active.row + (down ? rows : -rows), first);
  else if (down) row = Math.max(focus.row, first, Math.min(Math.max(active.row, focus.row) + rows, lastWhole(offsets, top, room)));
  else row = Math.min(focus.row, first);
  row = nearestVisible(sheet, "row", Math.max(0, Math.min(sheet.rows - 1, row)), down ? -1 : 1);
  return { cell: { row, col: (extend ? focus : active).col }, top };
}
