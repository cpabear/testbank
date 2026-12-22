import { describe, expect, it } from "vitest";

import { Calc } from "../engine/evaluate";
import { addTable } from "../engine/filters";
import { activeSheet, change, newSession, select, selectRange, selectRanges, selectedRange, undo } from "../engine/session";
import type { Session } from "../engine/session";
import { getCell, setCellInput, setHidden, setStyle } from "../engine/workbook";
import type { SortKey } from "../engine/workbook";
import { dragFill, lastFill, refill, sort, sortArea, usualFill } from "./commands";

describe("the fill handle", () => {
  it("copies one cell with the fill handle and continues several, unless told otherwise", () => {
    const start = (entries: [row: number, text: string][]): Session =>
      change(newSession(), (sheet) => entries.reduce((now, [row, text]) => setCellInput(now, row, 0, text), sheet));
    const column = (session: Session, count = 5) => Array.from({ length: count }, (_, row) => getCell(activeSheet(session), row, 0)?.value);
    const one = { top: 0, left: 0, bottom: 0, right: 0 };
    const to = { ...one, bottom: 3 };
    expect(usualFill(one)).toBe("copy");
    expect(usualFill(one, true)).toBe("series");
    expect(usualFill({ ...one, right: 1 })).toBe("series");
    expect(usualFill({ ...one, right: 1 }, true)).toBe("copy");

    const styled = change(start([[0, "Jan"], [2, "old"]]), (s) => setStyle(s, one, { fill: "#ffff00" }));
    const copied = dragFill(one, to, "copy")(styled);
    expect(column(copied)).toEqual(["Jan", "Jan", "Jan", "Jan", undefined]);
    expect(selectedRange(copied)).toEqual(to);
    expect(lastFill(copied)?.choice).toBe("copy");
    // Each other way starts again from what was there, and stays one step for Undo.
    const series = refill("series")(copied);
    expect(column(series)).toEqual(["Jan", "Feb", "Mar", "Apr", undefined]);
    const look = refill("format")(series);
    expect(column(look)).toEqual(["Jan", undefined, "old", undefined, undefined]);
    expect(getCell(activeSheet(look), 2, 0)?.style?.fill).toBe("#ffff00");
    const plain = refill("content")(look);
    expect(column(plain)).toEqual(["Jan", "Jan", "Jan", "Jan", undefined]);
    expect(getCell(activeSheet(plain), 2, 0)?.style?.fill).toBeUndefined();
    expect(undo(plain).workbook).toBe(styled.workbook);
    // The choice is there until something else is done.
    expect(lastFill(select(plain, { row: 0, col: 0 }))).toBeNull();
    expect(lastFill(change(plain, (s) => setCellInput(s, 9, 0, "x")))).toBeNull();
    // Without its formatting, a date still reads as a date.
    const date = dragFill(one, to, "content")(start([[0, "1/31/2026"]]));
    expect(getCell(activeSheet(date), 1, 0)?.style?.format).toBe(getCell(activeSheet(date), 0, 0)?.style?.format);
  });
});

// Every result here was read off the exam's own spreadsheet.
describe("sorting", () => {
  const book = (rows: string[][]) =>
    change(newSession(), (sheet) =>
      rows.reduce((now, row, at) => row.reduce((next, text, col) => (text ? setCellInput(next, at, col, text) : next), now), sheet),
    );
  const list = book([["Name", "Amt"], ["c", "10"], ["a", "30"], ["d", "5"], ["b", "20"], ["zz", "1"]]);
  const area = (top: number, left: number, bottom: number, right: number) => ({ top, left, bottom, right });
  const sorted = (session: Session, by: SortKey[] | "ascending" | "descending" = "ascending") => sort(new Calc(session.workbook), by)(session);
  const column = (session: Session, col = 0) =>
    [0, 1, 2, 3, 4, 5].map((row) => new Calc(session.workbook).value(session.active, row, col));

  it("takes just the selection, a heading row included", () => {
    expect(column(sorted(selectRange(list, area(1, 0, 4, 1))))).toEqual(["Name", "a", "b", "c", "d", "zz"]);
    expect(column(sorted(selectRange(list, area(0, 0, 4, 1))))).toEqual(["a", "b", "c", "d", "Name", "zz"]);
    const alone = sorted(selectRange(list, area(1, 1, 4, 1)));
    expect(column(alone)).toEqual(column(list));
    expect(column(alone, 1)).toEqual(["Amt", 5, 10, 20, 30, 1]);
  });

  it("does nothing with one cell or several ranges", () => {
    expect(sorted(select(list, { row: 2, col: 0 })).workbook).toBe(list.workbook);
    expect(sorted(selectRanges(list, [area(1, 0, 4, 0), area(1, 1, 4, 1)])).workbook).toBe(list.workbook);
  });

  it("sorts all of a table from any part of it, and nothing that runs past it", () => {
    const table = change(list, (sheet) => addTable(sheet, area(0, 0, 4, 1), 1, "Table1")!);
    const byAmount = ["Name", "d", "c", "b", "a", "zz"];
    expect(column(sorted(select(table, { row: 2, col: 1 })))).toEqual(byAmount);
    expect(column(sorted(select(table, { row: 0, col: 1 })))).toEqual(byAmount);
    expect(column(sorted(selectRange(table, area(2, 0, 3, 1))))).toEqual(["Name", "a", "b", "c", "d", "zz"]);
    expect(sorted(selectRange(table, area(2, 0, 5, 1))).workbook).toBe(table.workbook);
  });

  it("leaves hidden rows where they are", () => {
    const some = selectRange(change(list, (sheet) => setHidden(sheet, "row", 2, 2, true)), area(1, 0, 4, 1));
    expect(column(sorted(some))).toEqual(["Name", "b", "a", "c", "d", "zz"]);
  });

  it("gives Custom Sort the first range, and never one cell", () => {
    expect(sortArea(select(list, { row: 2, col: 0 }), true)).toBeNull();
    expect(sortArea(selectRange(list, area(1, 0, 4, 1)), true)).toEqual({ rows: area(1, 0, 4, 1), col: 0 });
    const down = sorted(selectRange(list, area(0, 0, 4, 1)), [{ col: 1, descending: true }]);
    expect(column(down, 1)).toEqual(["Amt", 30, 20, 10, 5, 1]);
  });

  it("puts numbers first, then text, then FALSE and TRUE, then empty cells", () => {
    const mixed = ["z", "TRUE", "=1/0", "é", "10", "", "_x", "FALSE", "b", "2", "Item 1", "item 10", "B", "~"];
    const all = selectRange(book(mixed.map((text) => [text])), area(0, 0, mixed.length - 1, 0));
    const shown = (session: Session) =>
      mixed.map((_, row) => {
        const value = new Calc(session.workbook).value(session.active, row, 0);
        return value === null ? "" : typeof value === "object" ? value.code : String(value);
      });
    const text = ["#DIV/0!", "_x", "b", "B", "Item 1", "item 10", "z", "~", "é"];
    expect(shown(sorted(all))).toEqual(["2", "10", ...text, "false", "true", ""]);
    const down = ["é", "~", "z", "item 10", "Item 1", "b", "B", "_x", "#DIV/0!"];
    expect(shown(sorted(all, "descending"))).toEqual(["true", "false", ...down, "10", "2", ""]);
  });
});
