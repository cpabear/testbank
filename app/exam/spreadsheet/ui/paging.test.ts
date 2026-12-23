import { describe, expect, it } from "vitest";

import { newWorkbook, setHidden } from "../engine/workbook";
import { pageFrom } from "./paging";

// Every result here was read off the exam's own spreadsheet, in a window that shows 18 rows and most of a 19th.
describe("Page Up and Page Down", () => {
  const sheet = newWorkbook().sheets[0];
  const offsets = Array.from({ length: sheet.rows + 1 }, (_, row) => row * 20);
  const page = (key: "down" | "up", now: number, active: number, extend = false, focus = active) => {
    const to = pageFrom(sheet, offsets, 378, now, { active: { row: active, col: 2 }, focus: { row: focus, col: 2 } }, key === "down", extend);
    return to && [to.cell.row, to.top];
  };

  it("moves the view, and the cell as far", () => {
    expect(page("down", 0, 2)).toEqual([20, 18]);
    expect(page("down", 18, 20)).toEqual([38, 36]);
    expect(page("up", 36, 38)).toEqual([20, 17]);
    expect(page("up", 18, 23)).toEqual([5, 0]);
    expect(page("up", 15, 15)).toEqual([0, 0]);
  });

  it("does nothing where the sheet scrolls no further", () => {
    expect(page("up", 0, 9)).toBeNull();
    expect(page("down", 182, 195)).toBeNull();
    expect(page("down", 163, 182)?.[0]).toBe(199);
  });

  it("brings along a cell that was out of sight above the view", () => {
    expect(page("down", 100, 5)).toEqual([118, 118]);
    expect(page("up", 100, 60)).toEqual([81, 81]);
    expect(page("down", 20, 150)).toEqual([168, 38]);
  });

  it("selects with Shift, up to the top of the view or down as far as it shows", () => {
    expect(page("down", 0, 2, true)).toEqual([20, 18]);
    expect(page("down", 42, 60, true)).toEqual([77, 60]);
    expect(page("down", 30, 60, true)).toEqual([65, 48]);
    expect(page("down", 182, 195, true)).toEqual([199, 182]);
    expect(page("down", 0, 3, true, 1)).toEqual([21, 18]);
    expect(page("down", 20, 150, true)).toEqual([150, 38]);
    expect(page("up", 0, 9, true)).toEqual([0, 0]);
    expect(page("up", 42, 60, true)).toEqual([23, 23]);
    expect(page("up", 100, 60, true)).toEqual([60, 81]);
  });

  it("lands on a row that shows", () => {
    const start = { active: { row: 2, col: 2 }, focus: { row: 2, col: 2 } };
    expect(pageFrom(setHidden(sheet, "row", 20, 20, true), offsets, 378, 0, start, true, false)?.cell.row).toBe(19);
  });
});
