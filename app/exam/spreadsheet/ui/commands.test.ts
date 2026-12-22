import { describe, expect, it } from "vitest";

import { activeSheet, change, newSession, select, selectedRange, undo } from "../engine/session";
import type { Session } from "../engine/session";
import { getCell, setCellInput, setStyle } from "../engine/workbook";
import { dragFill, lastFill, refill, usualFill } from "./commands";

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
