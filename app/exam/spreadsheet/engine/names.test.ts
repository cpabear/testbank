import { describe, expect, it } from "vitest";
import { Calc } from "./evaluate";
import { absoluteRef, copySheet, deleteName, findName, moveSheetBefore, nameProblem, namedCells, runsOf, saveName, scopeLabel, setRuns, setSheetHidden, tidyRuns, visibleSheets } from "./names";
import { deleteSheet, hideSheet, moveOrCopySheet, newSession, showSheet } from "./session";
import { addSheet, changeLines, getCell, mapSheet, newWorkbook, removeSheet, renameSheet, setCellInput } from "./workbook";
import type { Workbook } from "./workbook";

function book(): Workbook {
  let workbook = addSheet(newWorkbook());
  workbook = mapSheet(workbook, 0, (sheet) => setCellInput(setCellInput(setCellInput(sheet, 1, 1, "10"), 2, 1, "20"), 3, 1, "30"));
  return saveName(workbook, { name: "Sales", formula: "=Sheet1!$B$2:$B$4" });
}

describe("defined names", () => {
  it("refuses names that cannot be told from a reference or are taken", () => {
    const workbook = book();
    const ask = (name: string, formula = "Sheet1!$A$1", scope?: number) => nameProblem(workbook, { name, formula, scope });
    expect(ask("Rate")).toBeNull();
    expect(ask("_rate.2024")).toBeNull();
    expect(ask("")).toMatch(/enter a name/);
    expect(ask("tax rate")).toMatch(/not valid/);
    expect(ask("2nd")).toMatch(/not valid/);
    expect(ask("B2")).toMatch(/cell reference/);
    expect(ask("R1C1")).toMatch(/cell reference/);
    expect(ask("sales")).toMatch(/already exists/);
    expect(ask("Sales", "Sheet1!$A$1", workbook.sheets[1].id)).toBeNull();
    expect(ask("Rate", "")).toMatch(/refers to/);
    expect(ask("Rate", "=SUM(")).toMatch(/reference/);
  });

  it("lets a name be edited in place without tripping over itself", () => {
    const workbook = book();
    const [entry] = workbook.names;
    expect(nameProblem(workbook, { ...entry, comment: "units" }, entry)).toBeNull();
    const changed = saveName(workbook, { name: "Sales", formula: "=Sheet1!$B$2:$B$3", comment: " units " }, entry);
    expect(changed.names).toEqual([{ name: "Sales", formula: "Sheet1!$B$2:$B$3", comment: "units" }]);
    expect(deleteName(changed, changed.names[0]).names).toEqual([]);
  });

  it("finds the cells a name stands for", () => {
    let workbook = book();
    const cells = (name: string, sheet = 0) => {
      const entry = findName(workbook, sheet, name);
      return entry && namedCells(workbook, sheet, entry);
    };
    expect(cells("sales", 1)).toEqual({ sheet: 0, range: { top: 1, left: 1, bottom: 3, right: 1 } });
    expect(cells("Nothing")).toBeUndefined();
    const last = workbook.sheets[0].rows - 1;
    workbook = saveName(workbook, { name: "Whole", formula: "Sheet2!$C:$D" });
    workbook = saveName(workbook, { name: "Rate", formula: "0.21" });
    workbook = saveName(workbook, { name: "Away", formula: "Sheet9!$A$1" });
    workbook = saveName(workbook, { name: "Sales", formula: "Sheet2!$A$1", scope: workbook.sheets[1].id });
    expect(cells("Whole")).toEqual({ sheet: 1, range: { top: 0, left: 2, bottom: last, right: 3 } });
    expect(cells("Rate")).toBeNull();
    expect(cells("Away")).toBeNull();
    // The sheet's own name comes first.
    expect(cells("Sales", 1)).toEqual({ sheet: 1, range: { top: 0, left: 0, bottom: 0, right: 0 } });
  });

  it("works in formulas, the sheet's own name before the workbook's", () => {
    let workbook = saveName(book(), { name: "Sales", formula: "=Sheet1!$B$2", scope: 2 });
    workbook = mapSheet(workbook, 0, (sheet) => setCellInput(sheet, 0, 3, "=SUM(Sales)"));
    workbook = mapSheet(workbook, 1, (sheet) => setCellInput(sheet, 0, 0, "=SUM(Sales)"));
    const calc = new Calc(workbook);
    expect(calc.value(0, 0, 3)).toBe(60);
    expect(calc.value(1, 0, 0)).toBe(10);
    expect(scopeLabel(workbook, workbook.names[0])).toBe("Workbook");
    expect(scopeLabel(workbook, workbook.names[1])).toBe("Sheet2");
  });

  it("follows its cells when rows are inserted and its sheet when that is renamed", () => {
    const moved = changeLines(book(), 0, "row", 2, 2);
    expect(moved.names[0].formula).toBe("Sheet1!$B$2:$B$6");
    expect(renameSheet(moved, 0, "Data").names[0].formula).toBe("Data!$B$2:$B$6");
  });

  it("goes when the sheet it is kept to is deleted", () => {
    const workbook = saveName(book(), { name: "Local", formula: "=$A$1", scope: 2 });
    expect(removeSheet(workbook, 1).names.map((each) => each.name)).toEqual(["Sales"]);
  });

  it("writes a selection as a held reference with its sheet", () => {
    const sheet = { ...newWorkbook().sheets[0], name: "Q1 plan" };
    expect(absoluteRef(sheet, { top: 3, left: 2, bottom: 3, right: 2 }, true)).toBe("'Q1 plan'!$C$4");
    expect(absoluteRef(sheet, { top: 0, left: 0, bottom: 4, right: 27 }, false)).toBe("'Q1 plan'!$A$1:$AB$5");
  });
});

describe("sheet tab commands", () => {
  it("copies a sheet under a new name, taking its own names along", () => {
    const workbook = saveName(book(), { name: "Local", formula: "=$A$1", scope: 1 });
    const copied = copySheet(workbook, 0, 2);
    expect(copied.sheets.map((sheet) => sheet.name)).toEqual(["Sheet1", "Sheet2", "Sheet1 (2)"]);
    expect(getCell(copied.sheets[2], 2, 1)?.value).toBe(20);
    expect(copied.sheets[2].id).not.toBe(copied.sheets[0].id);
    expect(copied.names.filter((each) => each.name === "Local").map((each) => each.scope)).toEqual([1, copied.sheets[2].id]);
    expect(copySheet(copied, 0, 0).sheets[0].name).toBe("Sheet1 (3)");
  });

  it("moves a sheet before another, or to the end", () => {
    const three = addSheet(book());
    const names = (workbook: Workbook) => workbook.sheets.map((sheet) => sheet.name).join(",");
    expect(names(moveSheetBefore(three, 0, 3))).toBe("Sheet2,Sheet3,Sheet1");
    expect(names(moveSheetBefore(three, 2, 0))).toBe("Sheet3,Sheet1,Sheet2");
    expect(names(moveSheetBefore(three, 0, 2))).toBe("Sheet2,Sheet1,Sheet3");
    expect(moveSheetBefore(three, 1, 1)).toBe(three);
    expect(moveSheetBefore(three, 1, 2)).toBe(three);
  });

  it("hides sheets but never the last one in view", () => {
    const hidden = setSheetHidden(book(), 0, true);
    expect(visibleSheets(hidden)).toEqual([1]);
    expect(setSheetHidden(hidden, 1, true)).toBe(hidden);
    expect(removeSheet(hidden, 1)).toBe(hidden);
    expect(visibleSheets(setSheetHidden(hidden, 0, false))).toEqual([0, 1]);
  });

  it("keeps a sheet in view in front through hiding, copying and deleting", () => {
    let session = { ...newSession(), workbook: addSheet(book()) };
    session = hideSheet(session, 0, true);
    expect(session.active).toBe(1);
    expect(showSheet(session, 0)).toBe(session);
    session = hideSheet(session, 0, false);
    expect(session.active).toBe(0);
    session = moveOrCopySheet(session, 0, 3, true);
    expect(session.workbook.sheets[session.active].name).toBe("Sheet1 (2)");
    session = moveOrCopySheet(session, 3, 0, false);
    expect(session.active).toBe(0);
    expect(session.workbook.sheets[0].name).toBe("Sheet1 (2)");
    session = deleteSheet(session, 0);
    expect(session.workbook.sheets[session.active].name).toBe("Sheet1");
  });
});

describe("rich text", () => {
  const sheet = () => setCellInput(newWorkbook().sheets[0], 0, 0, "Total due");

  it("joins runs that look alike and drops empty ones", () => {
    expect(tidyRuns([{ text: "To" }, { text: "tal", bold: false }, { text: "" }, { text: " due", bold: true }, { text: "!", bold: true }])).toEqual([
      { text: "Total" },
      { text: " due!", bold: true },
    ]);
  });

  it("stores text in runs, and plain text plainly", () => {
    const rich = setRuns(sheet(), 0, 0, [{ text: "Total " }, { text: "due", bold: true, color: "#c00000" }]);
    expect(getCell(rich, 0, 0)).toMatchObject({ value: "Total due", runs: [{ text: "Total " }, { text: "due", bold: true, color: "#c00000" }] });
    expect(runsOf(rich, 0, 0, "Total due")).toHaveLength(2);
    const plain = setRuns(rich, 0, 0, [{ text: "Total " }, { text: "paid" }]);
    expect(getCell(plain, 0, 0)).toEqual({ value: "Total paid" });
    expect(runsOf(plain, 0, 0, "Total paid")).toEqual([{ text: "Total paid" }]);
    expect(getCell(setRuns(rich, 0, 0, []), 0, 0)).toBeUndefined();
  });
});
