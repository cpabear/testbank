import { describe, expect, it } from "vitest";

import { cellName, parseCellName, parseKey, parseRangeName } from "../engine/address";
import { Calc } from "../engine/evaluate";
import { addTable } from "../engine/filters";
import { activeCell, activeSheet, advance, change, insertSheet, newSession, select, selectRange, selectRanges, selectedRange, undo } from "../engine/session";
import type { Session } from "../engine/session";
import { nameOfCells } from "../engine/names";
import { copyRange, getCell, mergeRange, newWorkbook, pasteClip, setCellInput, setHidden, setStyle } from "../engine/workbook";
import type { SortKey } from "../engine/workbook";
import {
  autoSum,
  clear,
  cutsMerge,
  deleteLines,
  dragFill,
  fromNameBox,
  insertLines,
  lastFill,
  merge,
  moveCells,
  pasteCutsMerge,
  refill,
  sort,
  sortArea,
  usualFill,
} from "./commands";
import { copiedText } from "./display";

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

describe("the name box", () => {
  const selected = (session: Session) => ({ ...selectedRange(session), sheet: session.active });
  const type = (session: Session, typed: string): Session => {
    const { problem, command } = fromNameBox(session, typed);
    expect(problem).toBeUndefined();
    return command!(session);
  };
  const amounts = parseRangeName("B2:B6")!;

  it("goes to cells, as near as the sheet reaches", () => {
    const session = newSession();
    expect(selected(type(session, "d7"))).toEqual({ ...parseRangeName("D7")!, sheet: 0 });
    expect(selected(type(session, "$B$4:A2"))).toEqual({ ...parseRangeName("A2:B4")!, sheet: 0 });
    expect(selected(type(session, "A999"))).toEqual({ ...parseRangeName("A200")!, sheet: 0 });
    expect(selected(type(session, "ZZ5"))).toEqual({ ...parseRangeName("T5")!, sheet: 0 });
    // It reads as a cell, so it cannot be a name.
    expect(selected(type(session, "TAX2024"))).toEqual({ ...parseRangeName("T200")!, sheet: 0 });
    // Whole columns and rows, and cells of another sheet.
    expect(selected(type(session, "b:C"))).toEqual({ ...parseRangeName("B1:C200")!, sheet: 0 });
    expect(selected(type(session, "2:3"))).toEqual({ ...parseRangeName("A2:T3")!, sheet: 0 });
    expect(selected(type(insertSheet(session), "Sheet1!B2"))).toEqual({ ...parseRangeName("B2")!, sheet: 0 });
  });

  it("names the selected cells, and goes back to them by that name", () => {
    let session = change(newSession(), (sheet) => [10, 20, 30, 1, 5].reduce((now, value, row) => setCellInput(now, row + 1, 1, String(value)), sheet));
    session = type(selectRange(session, amounts), "Sales");
    expect(session.workbook.names).toEqual([{ name: "Sales", formula: "Sheet1!$B$2:$B$6" }]);
    expect(selectedRange(session)).toEqual(amounts);
    // The name box shows the name while exactly those cells are selected.
    expect(["B2:B6", "B2:B5", "B2"].map((cells) => nameOfCells(session.workbook, 0, parseRangeName(cells)!))).toEqual(["Sales", undefined, undefined]);
    session = change(session, (sheet) => setCellInput(sheet, 0, 3, "=SUM(Sales)"));
    expect(new Calc(session.workbook).value(0, 0, 3)).toBe(66);
    // From another sheet too, whichever way it is written.
    const away = insertSheet(session);
    expect(away.active).toBe(1);
    expect(selected(type(away, "SALES"))).toEqual({ ...amounts, sheet: 0 });
    // One cell is named as a cell, and naming is undone like anything else.
    const one = type(select(session, { row: 1, col: 1 }), "First");
    expect(one.workbook.names[1]).toEqual({ name: "First", formula: "Sheet1!$B$2" });
    expect(undo(one).workbook.names).toHaveLength(1);
  });

  it("says why a name will not do", () => {
    expect(fromNameBox(newSession(), "tax rate").problem).toMatch(/not valid/);
    expect(fromNameBox(newSession(), "2nd").problem).toMatch(/not valid/);
    expect(fromNameBox(newSession(), "R1C1").problem).toMatch(/reads as a cell/);
    expect(fromNameBox(newSession(), "Sheet9!B2").problem).toMatch(/not valid/);
    const session = newSession();
    const rated = { ...session, workbook: { ...session.workbook, names: [{ name: "Rate", formula: "0.21" }] } };
    expect(fromNameBox(rated, "Rate").problem).toMatch(/does not stand for cells/);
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

// Where the exam's Sum button put its totals for the same cells and selection.
describe("the Sum button", () => {
  const sheetOf = (entries: Record<string, string>) =>
    change(newSession(), (sheet) =>
      Object.entries(entries).reduce((out, [name, text]) => {
        const { row, col } = parseCellName(name)!;
        return setCellInput(out, row, col, text);
      }, sheet),
    );
  const formulas = (session: Session) =>
    Object.fromEntries(
      Object.entries(activeSheet(session).cells).flatMap(([key, cell]) => {
        const { row, col } = parseKey(key);
        return cell.formula === undefined ? [] : [[cellName(row, col), cell.formula]];
      }),
    );
  const press = (entries: Record<string, string>, ranges: string[], name = "SUM") => {
    const session = selectRanges(sheetOf(entries), ranges.map((each) => parseRangeName(each)!));
    const { totals, entry } = autoSum(session, new Calc(session.workbook), name);
    return { written: totals ? formulas(totals(session)) : {}, entry: entry?.text };
  };

  const COLUMN = { A1: "1", A2: "2", A3: "3" };
  const BLOCK = { A1: "1", A2: "2", B1: "3", B2: "4" };

  it.each<[string, Record<string, string>, string, Record<string, string>]>([
    ["numbers alone", COLUMN, "A1:A3", { A4: "SUM(A1:A3)" }],
    ["with the empty cell below", COLUMN, "A1:A4", { A4: "SUM(A1:A3)" }],
    ["with three empty cells", COLUMN, "A1:A6", { A6: "SUM(A1:A5)" }],
    ["a row", { A1: "1", B1: "2" }, "A1:B1", { C1: "SUM(A1:B1)" }],
    ["a row with the empty cell beside", { A1: "1", B1: "2" }, "A1:C1", { C1: "SUM(A1:B1)" }],
    ["a block", BLOCK, "A1:B2", { A3: "SUM(A1:A2)", B3: "SUM(B1:B2)" }],
    ["a block with an empty row", BLOCK, "A1:B3", { A3: "SUM(A1:A2)", B3: "SUM(B1:B2)" }],
    ["a block with an empty column", BLOCK, "A1:C2", { C1: "SUM(A1:B1)", C2: "SUM(A2:B2)" }],
    [
      "a block with both",
      BLOCK,
      "A1:C3",
      { C1: "SUM(A1:B1)", C2: "SUM(A2:B2)", A3: "SUM(A1:A2)", B3: "SUM(B1:B2)", C3: "SUM(A3:B3)" },
    ],
    ["a last row with a word in it", { ...BLOCK, A3: "Total" }, "A1:B3", { A4: "SUM(A1:A3)", B4: "SUM(B1:B3)" }],
    ["an empty text at the end", { ...COLUMN, A4: '=""' }, "A1:A4", { A4: "SUM(A1:A3)" }],
    ["a total over what is there", { ...COLUMN, A4: "9" }, "A1:A3", { A4: "SUM(A1:A3)" }],
    ["just above the last row", { A197: "1", A198: "2", A199: "3" }, "A197:A199", { A200: "SUM(A197:A199)" }],
    ["down to the last row", { A198: "1", A199: "2" }, "A198:A200", {}],
    ["up to the last column", { S1: "1" }, "S1:T1", { T1: "SUM(S1)" }],
    ["past the last column", { S1: "1", T1: "2" }, "S1:T1", {}],
    ["whole rows", BLOCK, "A1:T3", {}],
    ["a whole column", COLUMN, "A1:A200", {}],
  ])("totals %s", (_, entries, range, expected) => {
    // An empty text is a formula of its own until the total takes its place.
    expect(press(entries, [range])).toEqual({ written: expected, entry: undefined });
  });

  it("totals each selected range, and starts a formula where one cell is active", () => {
    const entries = { ...BLOCK, C1: "3", C2: "4" };
    expect(press(entries, ["A1:A3", "C1:C2"])).toEqual({ written: { A3: "SUM(A1:A2)", C3: "SUM(C1:C2)" }, entry: undefined });
    expect(press(entries, ["C3", "A1:A2"])).toEqual({ written: { A3: "SUM(A1:A2)" }, entry: "=SUM(C1:C2)" });
    expect(press(COLUMN, ["A1:A4"], "AVERAGE").written).toEqual({ A4: "AVERAGE(A1:A3)" });
  });

  it.each<[string, Record<string, string>, string, string]>([
    ["right above", COLUMN, "A4", "A1:A3"],
    ["past empty cells", { A1: "5", A3: "7" }, "A5", "A3:A4"],
    ["far above", { A1: "5" }, "A12", "A1:A11"],
    ["past a word", { A1: "5", A2: "x" }, "A3", "A1:A2"],
    ["up to a word", { A1: "1000", A2: "'(500)", A3: "20" }, "A4", "A3"],
    ["past an amount in brackets", { A1: "1000", A2: "20", A3: "'(500)" }, "A4", "A1:A3"],
    ["past TRUE and an error", { A1: "1", A2: "TRUE", A3: "=1/0" }, "A4", "A1:A3"],
    ["right beside, rather than further up", { D3: "5", C5: "7" }, "D5", "C5"],
    ["further up, rather than further left", { D2: "5", B5: "7" }, "D5", "D2:D4"],
    ["above, rather than beside", { B1: "1", B2: "2", A3: "5" }, "B3", "B1:B2"],
    ["to the left", { A1: "x", B1: "1", C1: "2" }, "E1", "B1:D1"],
    ["nothing", { A1: "Heading" }, "A4", ""],
    ["nothing at A1", {}, "A1", ""],
  ])("guesses the cells for one total: %s", (_, entries, at, guess) => {
    expect(press(entries, [at])).toEqual({ written: {}, entry: `=SUM(${guess})` });
  });
});

describe("dragging cells by the selection's border", () => {
  const at = (text: string) => parseRangeName(text)!;
  const start = () =>
    change(newSession(), (sheet) =>
      [["A1", "1"], ["A2", "=A1*2"], ["C1", "9"], ["E1", "=SUM(A1:A2)"]].reduce((out, [name, text]) => {
        const { row, col } = parseCellName(name)!;
        return setCellInput(out, row, col, text);
      }, sheet),
    );
  const shown = (session: Session, ...names: string[]) =>
    names.map((name) => {
      const { row, col } = parseCellName(name)!;
      const cell = getCell(activeSheet(session), row, col);
      return cell?.formula ?? cell?.value;
    });

  it("moves them, taking formulas along, or leaves a copy behind", () => {
    const session = start();
    const moved = moveCells(at("A1:A2"), at("C1:C2"), false)(session);
    expect(shown(moved, "A1", "A2", "C1", "C2", "E1")).toEqual([undefined, undefined, 1, "C1*2", "SUM(C1:C2)"]);
    expect(selectedRange(moved)).toEqual(at("C1:C2"));
    expect(undo(moved).workbook).toBe(session.workbook);
    const copied = moveCells(at("A1:A2"), at("C1:C2"), true)(session);
    expect(shown(copied, "A1", "A2", "C1", "C2", "E1")).toEqual([1, "A1*2", 1, "C1*2", "SUM(A1:A2)"]);
  });

  it("turns down a drop on part of a merged cell", () => {
    const sheet = { ...activeSheet(start()), merges: [at("D3:E4")] };
    expect(cutsMerge(sheet, at("A1"), at("D3"), false)).toBe(true);
    expect(cutsMerge(sheet, at("A1:B2"), at("D3:E4"), false)).toBe(false);
    // A merged cell may land on part of where it was, but a copy of it may not.
    expect(cutsMerge(sheet, at("D3:E4"), at("D4:E5"), false)).toBe(false);
    expect(cutsMerge(sheet, at("D3:E4"), at("D4:E5"), true)).toBe(true);
    // Nor may a row that holds only part of one be moved.
    expect(cutsMerge(sheet, at("A3:T3"), at("A8:T8"), false)).toBe(true);
  });
});

describe("rows and columns beside a merged cell", () => {
  const at = (name: string) => parseRangeName(name)!;
  /** B2:C3 merged, with something in every row; the row or column named is selected. */
  const picked = (name: string): Session => {
    const entries = [["B2", "1"], ["C3", "4"], ["A3", "left"], ["B4", "below"]].map(([cell, text]) => [parseCellName(cell)!, text] as const);
    const filled = change(newSession(), (sheet) => entries.reduce((now, [cell, text]) => setCellInput(now, cell.row, cell.col, text), sheet));
    return selectRange(change(filled, (sheet) => mergeRange(sheet, at("B2:C3"), "cells")), at(name));
  };
  const cells = (session: Session) => Object.entries(activeSheet(session).cells).map(([key, cell]) => `${cellName(parseKey(key).row, parseKey(key).col)} ${cell.value}`).sort();

  it("inserts, deletes and clears only the lines selected", () => {
    const without = deleteLines("row")(picked("A3:T3"));
    expect(cells(without)).toEqual(["B2 1", "B3 below"]);
    expect(activeSheet(without).merges).toEqual([at("B2:C2")]);
    const added = insertLines("row")(picked("A3:T3"));
    expect(cells(added)).toEqual(["A4 left", "B2 1", "B5 below", "C4 4"]);
    expect(activeSheet(added).merges).toEqual([at("B2:C4")]);
    expect(cells(deleteLines("col")(picked("B1:B200")))).toEqual(["A3 left", "B3 4"]);
    expect(cells(clear("content")(picked("A3:T3")))).toEqual(["B2 1", "B4 below"]);
  });

  it("merges nothing there, and does not paste such a row", () => {
    const row = picked("A3:T3");
    expect(merge("toggle")(row)).toBe(row);
    const clip = copyRange(activeSheet(row), at("A3:T3"));
    expect(pasteCutsMerge(row, clip, at("A8:T8"))).toBe(true);
    expect(pasteCutsMerge(row, copyRange(activeSheet(row), at("A8:T8")), at("A3:T3"))).toBe(true);
    expect(pasteCutsMerge(row, copyRange(activeSheet(row), at("B2:C3")), at("E2:F3"))).toBe(false);
  });
});

describe("pasting onto a merged cell", () => {
  const at = (name: string) => parseRangeName(name)!;
  const session = selectRange(
    change(newSession(), (sheet) => mergeRange([["A1", 0, 0], ["7", 0, 5], ["8", 0, 6]].reduce((now, [text, row, col]) => setCellInput(now, +row, +col, `${text}`), sheet), at("A1:B2"), "cells")),
    at("A1:B2"),
  );
  const paste = (name: string, cut = false) => pasteClip(session.workbook, 0, selectedRange(session), copyRange(activeSheet(session), at(name), cut));

  it("replaces what shows with one cell, and stays merged", () => {
    const pasted = paste("F1").workbook.sheets[0];
    expect([getCell(pasted, 0, 0)?.value, getCell(pasted, 0, 1), getCell(pasted, 1, 1)]).toEqual([7, undefined, undefined]);
    expect(pasted.merges).toEqual([at("A1:B2")]);
  });

  it("turns down what would cover part of it, and a cell that was cut", () => {
    const refused = (name: string, cut = false) => pasteCutsMerge(session, copyRange(activeSheet(session), at(name), cut), paste(name, cut).range);
    expect([refused("F1"), refused("F1:G2"), refused("F1:G1"), refused("F1", true)]).toEqual([false, false, true, true]);
  });

  it("keeps the cells selected when it is merged and unmerged", () => {
    const apart = merge("toggle")(selectRange(session, at("A1")));
    expect([activeSheet(apart).merges, selectedRange(apart)]).toEqual([[], at("A1:B2")]);
    // Enter stays on cells that have just been merged, as in the exam, and leaves a merged cell that was picked.
    const again = merge("toggle")(apart);
    expect(activeCell(advance(again, 1, 0))).toEqual({ row: 0, col: 0 });
    expect(activeCell(advance(selectRange(again, at("A1")), 1, 0))).toEqual({ row: 2, col: 0 });
  });
});

describe("copying a merged cell", () => {
  it("puts only what shows on the clipboard, while a paste in the sheet takes the hidden values along", () => {
    const at = (name: string) => parseRangeName(name)!;
    const sheet = mergeRange(setCellInput(setCellInput(newWorkbook().sheets[0], 0, 0, "10"), 0, 1, "20"), at("A1:B1"), "cells");
    const workbook = { ...newWorkbook(), sheets: [sheet] };
    const calc = new Calc(workbook);
    expect([0, 1].map((col) => copiedText(sheet, 0, calc, 0, col))).toEqual(["10", ""]);
    const pasted = pasteClip(workbook, 0, at("A3:B3"), copyRange(sheet, at("A1:B1"))).workbook.sheets[0];
    expect([getCell(pasted, 2, 0)?.value, getCell(pasted, 2, 1)?.value]).toEqual([10, 20]);
    expect(pasted.merges).toEqual([at("A1:B1"), at("A3:B3")]);
  });
});
