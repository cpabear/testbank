import { describe, expect, it } from "vitest";

import { Calc } from "./evaluate";
import {
  addTable,
  clearCriteria,
  columnValues,
  convertTable,
  expandTables,
  filterBlocks,
  filterButtonAt,
  refilter,
  resizeTable,
  setCriterion,
  setTableHeader,
  setTableTotal,
  sortFilter,
  tableAt,
  tableBody,
  tableNameProblem,
  toggleFilter,
} from "./filters";
import type { Reader } from "./filters";
import { formatValue } from "./format";
import { TABLE_STYLE_GROUPS, tableLook } from "./tablestyles";
import { changeLines, getCell, newWorkbook, rowHidden, setCellInput } from "./workbook";
import type { Sheet, Workbook } from "./workbook";

function sheetOf(rows: string[][], top = 0, left = 0): Sheet {
  let sheet = newWorkbook().sheets[0];
  rows.forEach((cells, row) => cells.forEach((text, col) => (sheet = setCellInput(sheet, top + row, left + col, text))));
  return sheet;
}

function readerOf(sheet: Sheet): Reader {
  const workbook: Workbook = { ...newWorkbook(), sheets: [sheet] };
  const calc = new Calc(workbook);
  return {
    value: (row, col) => calc.value(0, row, col),
    text: (row, col) => (getCell(sheet, row, col) ? (formatValue(calc.value(0, row, col), undefined)?.text ?? "") : ""),
  };
}

const STOCK = [
  ["Item", "Qty", "Price"],
  ["Pens", "12", "1.5"],
  ["Paper", "30", "4.25"],
  ["Ink", "7", "19"],
  ["Toner", "3", "64"],
];
const hiddenRows = (sheet: Sheet) => Object.keys(sheet.filteredRows).map(Number).sort((a, b) => a - b);

describe("the sheet's filter", () => {
  const range = { top: 0, left: 0, bottom: 4, right: 2 };

  it("puts its buttons in the column headings when the block starts at row 1", () => {
    const sheet = toggleFilter(sheetOf(STOCK), range, readerOf(sheetOf(STOCK)));
    expect(sheet.filter?.range).toEqual(range);
    expect(filterBlocks(sheet)[0].buttons).toBe(-1);
    expect(filterButtonAt(sheet, -1, 1)?.owner).toBe("sheet");
    expect(filterButtonAt(sheet, -1, 3)).toBeUndefined();
  });

  it("puts its buttons in the row above a block that starts lower down", () => {
    const sheet = sheetOf(STOCK, 3, 1);
    const filtered = toggleFilter(sheet, { top: 3, left: 1, bottom: 7, right: 3 }, readerOf(sheet));
    expect(filterBlocks(filtered)[0].buttons).toBe(2);
  });

  it("lists a column's values with numbers first", () => {
    const sheet = toggleFilter(sheetOf(STOCK), range, readerOf(sheetOf(STOCK)));
    expect(columnValues(sheet, "sheet", 1, readerOf(sheet)).map((each) => each.text)).toEqual(["3", "7", "12", "30", "Qty"]);
  });

  it("hides the rows whose value is not ticked", () => {
    let sheet = toggleFilter(sheetOf(STOCK), range, readerOf(sheetOf(STOCK)));
    sheet = setCriterion(sheet, "sheet", 1, { kind: "values", keep: ["Qty", "12", "7"] }, readerOf(sheet));
    expect(hiddenRows(sheet)).toEqual([2, 4]);
    expect(rowHidden(sheet, 2)).toBe(true);
    expect(columnValues(sheet, "sheet", 1, readerOf(sheet)).filter((each) => !each.kept).map((each) => each.text)).toEqual(["3", "30"]);
    // A second column only chooses among the rows the first let through.
    expect(columnValues(sheet, "sheet", 0, readerOf(sheet)).map((each) => each.text)).toEqual(["Ink", "Item", "Pens"]);
    sheet = clearCriteria(sheet, "sheet", readerOf(sheet));
    expect(hiddenRows(sheet)).toEqual([]);
    expect(toggleFilter(sheet, range, readerOf(sheet)).filter).toBeNull();
  });

  it("tests a column with comparisons, wildcards, And and Or", () => {
    const sheet = toggleFilter(sheetOf(STOCK), range, readerOf(sheetOf(STOCK)));
    const read = readerOf(sheet);
    const custom = (first: [string, string], second?: [string, string], either = false) =>
      hiddenRows(
        setCriterion(
          sheet,
          "sheet",
          first[0] === "text" ? 0 : 1,
          {
            kind: "custom",
            first: { op: first[1].split(" ")[0] as never, value: first[1].split(" ")[1] ?? "" },
            second: second && { op: second[1].split(" ")[0] as never, value: second[1].split(" ")[1] ?? "" },
            either,
          },
          read,
        ),
      );
    expect(custom(["n", "> 7"])).toEqual([0, 3, 4]);
    expect(custom(["n", ">= 7"], ["n", "<= 12"])).toEqual([0, 2, 4]);
    expect(custom(["n", "< 7"], ["n", "> 12"], true)).toEqual([0, 1, 3]);
    expect(custom(["text", "= p*"])).toEqual([0, 3, 4]);
    expect(custom(["text", "= ?nk"])).toEqual([0, 1, 2, 4]);
    expect(custom(["text", "begins to"])).toEqual([0, 1, 2, 3]);
    expect(custom(["text", "excludes e"])).toEqual([0, 1, 2, 4]);
  });

  it("keeps the top few, and what is above the average", () => {
    const sheet = toggleFilter(sheetOf(STOCK), range, readerOf(sheetOf(STOCK)));
    const read = readerOf(sheet);
    expect(hiddenRows(setCriterion(sheet, "sheet", 1, { kind: "top", count: 2, bottom: false, percent: false }, read))).toEqual([0, 3, 4]);
    expect(hiddenRows(setCriterion(sheet, "sheet", 1, { kind: "top", count: 1, bottom: true, percent: false }, read))).toEqual([0, 1, 2, 3]);
    expect(hiddenRows(setCriterion(sheet, "sheet", 1, { kind: "average", above: true }, read))).toEqual([0, 1, 3, 4]);
  });

  it("is not worked out again until asked", () => {
    let sheet = toggleFilter(sheetOf(STOCK), range, readerOf(sheetOf(STOCK)));
    sheet = setCriterion(sheet, "sheet", 1, { kind: "custom", first: { op: ">", value: "10" }, either: false }, readerOf(sheet));
    expect(hiddenRows(sheet)).toEqual([0, 3, 4]);
    sheet = setCellInput(sheet, 3, 1, "70");
    expect(hiddenRows(sheet)).toEqual([0, 3, 4]);
    expect(hiddenRows(refilter(sheet, readerOf(sheet)))).toEqual([0, 4]);
  });

  it("moves with rows and columns put in above and beside it", () => {
    let sheet = toggleFilter(sheetOf(STOCK), range, readerOf(sheetOf(STOCK)));
    sheet = setCriterion(sheet, "sheet", 1, { kind: "values", keep: ["12"] }, readerOf(sheet));
    const workbook = changeLines(changeLines({ ...newWorkbook(), sheets: [sheet] }, 0, "row", 0, 2), 0, "col", 0, 1);
    const moved = workbook.sheets[0];
    expect(moved.filter?.range).toEqual({ top: 2, left: 1, bottom: 6, right: 3 });
    expect(Object.keys(moved.filter!.criteria)).toEqual(["2"]);
    expect(hiddenRows(moved)).toEqual([2, 4, 5, 6]);
  });

  it("sorts its rows by a column", () => {
    const sheet = toggleFilter(sheetOf(STOCK.slice(1)), { top: 0, left: 0, bottom: 3, right: 2 }, readerOf(sheetOf(STOCK.slice(1))));
    const sorted = sortFilter(sheet, "sheet", 1, true, readerOf(sheet));
    expect([0, 1, 2, 3].map((row) => getCell(sorted, row, 0)?.value)).toEqual(["Paper", "Pens", "Ink", "Toner"]);
  });

  it("leaves the rows it hides where they are when it sorts", () => {
    const list = sheetOf([["Name", "Amt"], ["c", "10"], ["a", "30"], ["d", "5"], ["b", "20"]]);
    const filtered = { ...toggleFilter(list, { top: 1, left: 0, bottom: 4, right: 1 }, readerOf(list)), filteredRows: { 2: true as const } };
    const sorted = sortFilter(filtered, "sheet", 1, false, readerOf(filtered));
    expect([1, 2, 3, 4].map((row) => getCell(sorted, row, 0)?.value)).toEqual(["d", "a", "c", "b"]);
  });
});

describe("tables", () => {
  const range = { top: 1, left: 1, bottom: 5, right: 3 };
  const made = () => addTable(sheetOf(STOCK, 1, 1), range, 1, "Table1")!;

  it("are made of a range, with the first row as headings", () => {
    const sheet = made();
    const table = tableAt(sheet, 3, 2)!;
    expect(table.style).toBe("Medium2");
    expect(tableBody(table)).toEqual({ top: 2, left: 1, bottom: 5, right: 3 });
    expect(filterBlocks(sheet)[0].buttons).toBe(1);
    expect(tableAt(sheet, 0, 0)).toBeUndefined();
    // Only the rows of data are offered to the filter.
    expect(columnValues(sheet, 1, 2, readerOf(sheet)).map((each) => each.text)).toEqual(["3", "7", "12", "30"]);
  });

  it("name the headings that were left empty", () => {
    let sheet = sheetOf([["", "Qty", ""], ["a", "1", "2"]]);
    sheet = addTable(sheet, { top: 0, left: 0, bottom: 1, right: 2 }, 1, "Table1")!;
    expect([0, 1, 2].map((col) => getCell(sheet, 0, col)?.value)).toEqual(["Column1", "Qty", "Column3"]);
  });

  it("cannot overlap one another", () => {
    expect(addTable(made(), { top: 4, left: 3, bottom: 8, right: 5 }, 2, "Table2")).toBeNull();
    expect(addTable(made(), { top: 7, left: 1, bottom: 8, right: 3 }, 2, "Table2")).not.toBeNull();
  });

  it("filter their own rows", () => {
    let sheet = made();
    sheet = setCriterion(sheet, 1, 2, { kind: "values", keep: ["12", "7"] }, readerOf(sheet));
    expect(hiddenRows(sheet)).toEqual([3, 5]);
  });

  it("gain and lose a total row", () => {
    const sheet = made();
    const totalled = setTableTotal(sheet, 1, true, readerOf(sheet))!;
    expect(tableAt(totalled, 6, 1)?.range.bottom).toBe(6);
    expect(getCell(totalled, 6, 1)?.value).toBe("Total");
    expect(getCell(totalled, 6, 3)?.formula).toBe("SUBTOTAL(109,D3:D6)");
    expect(readerOf(totalled).value(6, 3)).toBe(88.75);
    const back = setTableTotal(totalled, 1, false, readerOf(totalled))!;
    expect(tableAt(back, 3, 1)?.range.bottom).toBe(5);
    expect(getCell(back, 6, 3)).toBeUndefined();
    // No room: something already sits under the table.
    expect(setTableTotal(setCellInput(sheet, 6, 2, "x"), 1, true, readerOf(sheet))).toBeNull();
  });

  it("gain and lose a heading row", () => {
    const bare = setTableHeader(made(), 1, false)!;
    expect(tableAt(bare, 2, 1)?.range.top).toBe(2);
    expect(getCell(bare, 1, 1)).toBeUndefined();
    const again = setTableHeader(bare, 1, true)!;
    expect(tableAt(again, 1, 1)?.range.top).toBe(1);
    expect(getCell(again, 1, 2)?.value).toBe("Column2");
  });

  it("grow to take in what is typed beside them", () => {
    const below = expandTables(setCellInput(made(), 6, 2, "9"), 6, 2);
    expect(tableAt(below, 6, 2)?.range.bottom).toBe(6);
    const beside = expandTables(setCellInput(made(), 1, 4, "Note"), 1, 4);
    expect(tableAt(beside, 3, 4)?.range.right).toBe(4);
    const far = expandTables(setCellInput(made(), 8, 2, "9"), 8, 2);
    expect(tableAt(far, 8, 2)).toBeUndefined();
  });

  it("are resized from their top-left corner", () => {
    expect(tableAt(resizeTable(made(), 1, { top: 1, left: 1, bottom: 3, right: 4 })!, 1, 4)?.range.bottom).toBe(3);
    expect(resizeTable(made(), 1, { top: 2, left: 1, bottom: 6, right: 3 })).toBeNull();
  });

  it("turn back into cells that keep their look", () => {
    const sheet = made();
    const plain = convertTable(sheet, 1, readerOf(sheet));
    expect(plain.tables).toEqual([]);
    expect(getCell(plain, 1, 1)?.style).toMatchObject({ bold: true, fill: "#5B9BD5", color: "#FFFFFF" });
    expect(getCell(plain, 2, 1)?.style?.fill).toBe(tableLook(tableAt(sheet, 2, 1)!, 2, 1).fill);
  });

  it("follow rows put in above them and through them", () => {
    const workbook = changeLines({ ...newWorkbook(), sheets: [made()] }, 0, "row", 3, 2);
    expect(workbook.sheets[0].tables[0].range).toEqual({ top: 1, left: 1, bottom: 7, right: 3 });
  });

  it("need names nothing else has", () => {
    const workbook = { ...newWorkbook(), sheets: [made()] };
    expect(tableNameProblem(workbook, 2, "table1")).not.toBeNull();
    expect(tableNameProblem(workbook, 1, "Table1")).toBeNull();
    expect(tableNameProblem(workbook, 1, "my table")).not.toBeNull();
    expect(tableNameProblem(workbook, 1, "Stock_2026")).toBeNull();
  });

  it("come in sixty looks, striped by the rows that show", () => {
    expect(TABLE_STYLE_GROUPS.map((group) => group.names.length)).toEqual([21, 28, 11]);
    const table = tableAt(made(), 2, 1)!;
    for (const group of TABLE_STYLE_GROUPS) {
      for (const style of group.names) expect(tableLook({ ...table, style }, 1, 1)).toBeTypeOf("object");
    }
    expect(tableLook(table, 2, 1).fill).toBeDefined();
    expect(tableLook(table, 3, 1).fill).toBeUndefined();
    expect(tableLook(table, 3, 1, 0).fill).toBe(tableLook(table, 2, 1).fill);
    expect(tableLook({ ...table, bandRows: false }, 2, 1).fill).toBeUndefined();
  });
});
