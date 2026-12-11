import { describe, expect, it } from "vitest";
import { Calc } from "./evaluate";
import { addSubtotals, autoOutline, depthOf, foldGroup, groupLevels, groupLines, groupsOf, levelsOf, removeSubtotals, setDetail, showLevel, ungroupLines } from "./outline";
import { DEFAULT_SPLIT, splitText, textToColumns } from "./textsplit";
import { DEFAULT_VALIDATION, entryAllowed, invalidCells, listItems, setValidation, validationAt } from "./validation";
import type { ValidationDraft, ValidationReader } from "./validation";
import { getCell, newWorkbook, rowHidden, setCellInput } from "./workbook";
import type { Sheet, Workbook } from "./workbook";

function sheetOf(rows: string[][]): Sheet {
  let sheet = newWorkbook().sheets[0];
  rows.forEach((row, r) => row.forEach((text, c) => (sheet = text === "" ? sheet : setCellInput(sheet, r, c, text))));
  return sheet;
}
const bookOf = (sheet: Sheet): Workbook => ({ ...newWorkbook(), sheets: [sheet] });
function reader(sheet: Sheet): ValidationReader {
  const calc = new Calc(bookOf(sheet));
  return { value: (row, col) => calc.value(0, row, col), compute: (formula, row, col) => calc.compute(0, row, col, formula) };
}
const COLUMN = { top: 0, left: 0, bottom: 4, right: 0 };

describe("data validation", () => {
  const ruled = (draft: Partial<ValidationDraft>, rows: string[][] = [["5"], ["12"], ["2.5"], ["pear"], [""]]) => setValidation(sheetOf(rows), [COLUMN], { ...DEFAULT_VALIDATION, ...draft });
  const bad = (sheet: Sheet) => invalidCells(sheet, reader(sheet)).map((cell) => cell.row);

  it("holds whole numbers and decimals to a range", () => {
    expect(bad(ruled({ kind: "whole", op: "between", a: "1", b: "10" }))).toEqual([1, 2, 3]);
    expect(bad(ruled({ kind: "decimal", op: "<=", a: "5" }))).toEqual([1, 3]);
    expect(bad(ruled({ kind: "whole", op: ">", a: "=A1+1" }))).toEqual([0, 2, 3]);
  });

  it("counts a blank as wrong only when blanks are not ignored", () => {
    expect(bad(ruled({ kind: "decimal", op: ">", a: "0", ignoreBlank: false }))).toEqual([3, 4]);
  });

  it("takes a list typed out or read from cells", () => {
    const typed = ruled({ kind: "list", a: "Pear, 5, plum" });
    expect(listItems(typed.validations[0], reader(typed))).toEqual(["Pear", "5", "plum"]);
    expect(bad(typed)).toEqual([1, 2]);
    const pointed = setValidation(sheetOf([["x", "x"], ["y", "y"], ["z", ""]]), [{ top: 0, left: 0, bottom: 2, right: 0 }], { ...DEFAULT_VALIDATION, kind: "list", a: "=$B$1:$B$3" });
    expect(listItems(pointed.validations[0], reader(pointed))).toEqual(["x", "y"]);
    expect(bad(pointed)).toEqual([2]);
  });

  it("measures text length and dates, and tries a custom formula on each cell", () => {
    expect(bad(ruled({ kind: "length", op: "<=", a: "2" }))).toEqual([2, 3]);
    expect(bad(ruled({ kind: "date", op: ">=", a: "1/1/2024" }, [["1/15/2024"], ["12/31/2023"]]))).toEqual([1]);
    expect(bad(ruled({ kind: "custom", a: "=ISNUMBER(A1)" }))).toEqual([3]);
  });

  it("replaces the rule on the cells it is given and no others", () => {
    const first = ruled({ kind: "whole", op: ">", a: "0" });
    const second = setValidation(first, [{ top: 1, left: 0, bottom: 2, right: 0 }], { ...DEFAULT_VALIDATION, kind: "length", op: "<", a: "9" });
    expect(validationAt(second, 1, 0)?.kind).toBe("length");
    expect(validationAt(second, 0, 0)?.kind).toBe("whole");
    expect(validationAt(second, 4, 0)?.kind).toBe("whole");
    expect(setValidation(second, [COLUMN], null).validations).toEqual([]);
    const rule = second.validations[1];
    expect(entryAllowed(rule, 3, reader(second), 0, 0)).toBe(true);
    expect(entryAllowed(rule, -3, reader(second), 0, 0)).toBe(false);
  });
});

describe("outlines", () => {
  const blank = newWorkbook().sheets[0];

  it("turns levels into groups and back", () => {
    const groups = groupsOf([0, 1, 2, 2, 1, 0, 1]);
    expect(groups).toEqual([{ from: 1, to: 4 }, { from: 6, to: 6 }, { from: 2, to: 3 }]);
    expect(groupLevels(groups)).toEqual([1, 1, 2]);
    expect(levelsOf(groups, 7)).toEqual([0, 1, 2, 2, 1, 0, 1]);
    expect(depthOf(groups)).toBe(2);
  });

  it("nests a group made inside another and lifts it out again", () => {
    const nested = groupLines(groupLines(blank, "row", 1, 6), "row", 2, 3);
    expect(nested.outline.rows).toEqual([{ from: 1, to: 6 }, { from: 2, to: 3 }]);
    expect(ungroupLines(nested, "row", 2, 3).outline.rows).toEqual([{ from: 1, to: 6 }]);
    expect(ungroupLines(nested, "row", 0, 9).outline.rows).toEqual([{ from: 2, to: 3 }]);
    expect(groupLines(blank, "col", 1, 2).outline.cols).toEqual([{ from: 1, to: 2 }]);
  });

  it("folds groups away by button, by level and by Hide Detail", () => {
    const nested = groupLines(groupLines(blank, "row", 1, 6), "row", 2, 3);
    const folded = foldGroup(nested, "row", 1, true);
    expect([1, 2, 3, 4].map((row) => rowHidden(folded, row))).toEqual([false, true, true, false]);
    expect(foldGroup(folded, "row", 1, false).outline.rows[1]).toEqual({ from: 2, to: 3 });
    expect(showLevel(nested, "row", 1).outline.rows.map((group) => !!group.folded)).toEqual([true, true]);
    expect(showLevel(nested, "row", 2).outline.rows.map((group) => !!group.folded)).toEqual([false, true]);
    expect(showLevel(folded, "row", 3).outline.rows.map((group) => !!group.folded)).toEqual([false, false]);
    // Row 3 is inside both; hiding its detail folds the inner group only.
    const hidden = setDetail(nested, "row", 3, 3, false)!;
    expect(hidden.outline.rows.map((group) => !!group.folded)).toEqual([false, true]);
    // Row 4 sums the inner group, so showing detail there opens it.
    expect(setDetail(hidden, "row", 4, 4, true)!.outline.rows.map((group) => !!group.folded)).toEqual([false, false]);
    expect(setDetail(nested, "row", 20, 20, false)).toBeNull();
  });

  it("outlines a sheet from its sums", () => {
    const sheet = sheetOf([["1", "2", "=SUM(A1:B1)"], ["3", "4", "=SUM(A2:B2)"], ["=SUM(A1:A2)", "=SUM(B1:B2)", "=SUM(C1:C2)"]]);
    const outlined = autoOutline(sheet)!;
    expect(outlined.outline.rows).toEqual([{ from: 0, to: 1 }]);
    expect(outlined.outline.cols).toEqual([{ from: 0, to: 1 }]);
    expect(outlined.outline.below).toBe(true);
    expect(autoOutline(sheetOf([["1", "2"]]))).toBeNull();
  });
});

describe("subtotals", () => {
  const list = [
    ["Region", "Rep", "Sales"],
    ["East", "Ann", "10"],
    ["East", "Bob", "20"],
    ["West", "Cy", "5"],
    ["West", "Di", "7"],
    ["West", "Ed", "8"],
  ];
  const options = { by: 0, code: 9, into: [2], replace: true, below: true };
  const column = (book: Workbook, col: number, rows: number) => {
    const calc = new Calc(book);
    return Array.from({ length: rows }, (_, row) => calc.value(0, row, col));
  };

  it("adds a total at each change and a grand total that does not count them twice", () => {
    const { workbook, range } = addSubtotals(bookOf(sheetOf(list)), 0, { top: 0, left: 0, bottom: 5, right: 2 }, options);
    expect(range.bottom).toBe(8);
    expect(column(workbook, 0, 9)).toEqual(["Region", "East", "East", "East Total", "West", "West", "West", "West Total", "Grand Total"]);
    expect(column(workbook, 2, 9)).toEqual(["Sales", 10, 20, 30, 5, 7, 8, 20, 50]);
    expect(getCell(workbook.sheets[0], 3, 2)?.formula).toBe("SUBTOTAL(9,C2:C3)");
    expect(getCell(workbook.sheets[0], 8, 2)?.formula).toBe("SUBTOTAL(9,C2:C8)");
    expect(workbook.sheets[0].outline.rows).toEqual([{ from: 1, to: 7 }, { from: 1, to: 2 }, { from: 4, to: 6 }]);
  });

  it("puts the totals above the data when asked", () => {
    const { workbook } = addSubtotals(bookOf(sheetOf(list)), 0, { top: 0, left: 0, bottom: 5, right: 2 }, { ...options, below: false, code: 1 });
    expect(column(workbook, 0, 9)).toEqual(["Region", "Grand Average", "East Average", "East", "East", "West Average", "West", "West", "West"]);
    expect(column(workbook, 2, 9)).toEqual(["Sales", 10, 15, 10, 20, 6.66666666666667, 5, 7, 8]);
    expect(workbook.sheets[0].outline.below).toBe(false);
  });

  it("replaces the subtotals it finds, and removes them", () => {
    const once = addSubtotals(bookOf(sheetOf(list)), 0, { top: 0, left: 0, bottom: 5, right: 2 }, options);
    const twice = addSubtotals(once.workbook, 0, once.range, { ...options, code: 4 });
    expect(column(twice.workbook, 0, 9)).toEqual(["Region", "East", "East", "East Max", "West", "West", "West", "West Max", "Grand Max"]);
    expect(column(twice.workbook, 2, 9)).toEqual(["Sales", 10, 20, 20, 5, 7, 8, 8, 20]);
    const removed = removeSubtotals(twice.workbook, 0, twice.range);
    expect(removed.range.bottom).toBe(5);
    expect(column(removed.workbook, 2, 6)).toEqual(["Sales", 10, 20, 5, 7, 8]);
    expect(removed.workbook.sheets[0].outline.rows).toEqual([]);
  });
});

describe("text to columns", () => {
  it("splits at the chosen delimiters", () => {
    expect(splitText("a,b;c d", { ...DEFAULT_SPLIT, tab: false, comma: true, semicolon: true })).toEqual(["a", "b", "c d"]);
    expect(splitText("a,,b", { ...DEFAULT_SPLIT, comma: true })).toEqual(["a", "", "b"]);
    expect(splitText("a,,b", { ...DEFAULT_SPLIT, comma: true, consecutive: true })).toEqual(["a", "b"]);
    expect(splitText("a|b", { ...DEFAULT_SPLIT, other: "|" })).toEqual(["a", "b"]);
    expect(splitText("plain", { ...DEFAULT_SPLIT, tab: false })).toEqual(["plain"]);
  });

  it("keeps delimiters that are inside the text qualifier", () => {
    expect(splitText('"Smith, J",42,"say ""hi"""', { ...DEFAULT_SPLIT, comma: true })).toEqual(["Smith, J", "42", 'say "hi"']);
    expect(splitText('"a,b",c', { ...DEFAULT_SPLIT, comma: true, qualifier: "" })).toEqual(['"a', 'b"', "c"]);
  });

  it("cuts fixed widths at the breaks", () => {
    expect(splitText("AB123  xyz", { ...DEFAULT_SPLIT, mode: "fixed", breaks: [2, 7] })).toEqual(["AB", "123", "xyz"]);
  });

  it("writes the pieces as numbers, text or not at all", () => {
    const sheet = sheetOf([["007,12,drop,1/2/2024"], ["x,3.5,drop,"]]);
    const split = textToColumns(sheet, { top: 0, left: 0, bottom: 1, right: 0 }, { ...DEFAULT_SPLIT, comma: true }, ["text", "general", "skip", "date"], { row: 0, col: 1 });
    expect(getCell(split, 0, 1)?.value).toBe("007");
    expect(getCell(split, 0, 2)?.value).toBe(12);
    expect(typeof getCell(split, 0, 3)?.value).toBe("number");
    expect(getCell(split, 1, 2)?.value).toBe(3.5);
    expect(getCell(split, 1, 3)).toBeUndefined();
    expect(getCell(split, 0, 0)?.value).toBe("007,12,drop,1/2/2024");
  });
});

describe("defined names", () => {
  it("stand for their formulas, the sheet's own name first", () => {
    const sheet = sheetOf([["2", "3"], ["=Rate*10", "=SUM(Both)"], ["=Missing+1", "=Loop"]]);
    const book: Workbook = {
      ...bookOf(sheet),
      names: [
        { name: "Rate", formula: "0.5" },
        { name: "rate", formula: "$A$1", scope: sheet.id },
        { name: "Both", formula: "Sheet1!$A$1:$B$1" },
        { name: "Loop", formula: "Loop+1" },
      ],
    };
    const calc = new Calc(book);
    expect(calc.value(0, 1, 0)).toBe(20);
    expect(calc.value(0, 1, 1)).toBe(5);
    expect(String(calc.value(0, 2, 0))).toContain("NAME");
    expect(String(calc.value(0, 2, 1))).toContain("NAME");
  });
});
