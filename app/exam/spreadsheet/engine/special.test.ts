import { describe, expect, it } from "vitest";
import { Calc } from "./evaluate";
import { DEFAULT_PROTECTION, canSelect, needing, protectionProblem } from "./protection";
import { newSession, selectAlso, selectRanges, selectedRanges, select, undo, change, isReplay } from "./session";
import { gather, specialCells } from "./special";
import type { SpecialOptions } from "./special";
import { newWorkbook, patchCell, setCellInput, setStyle, updateStyles } from "./workbook";
import type { Sheet } from "./workbook";

const ALL: Omit<SpecialOptions, "kind"> = { numbers: true, text: true, logicals: true, errors: true, allLevels: false, same: false };

function sample(): Sheet {
  let sheet = newWorkbook().sheets[0];
  const rows = [
    ["Item", "Qty", "Total"],
    ["Pens", "12", "=B2*2"],
    ["Ink", "", "=B3*2"],
    ["Sum", "=SUM(B2:B3)", "=SUM(C2:C3)"],
  ];
  rows.forEach((row, r) => row.forEach((text, c) => (sheet = text === "" ? sheet : setCellInput(sheet, r, c, text))));
  return sheet;
}

const find = (sheet: Sheet, options: Partial<SpecialOptions> & Pick<SpecialOptions, "kind">, selection = { top: 0, left: 0, bottom: 0, right: 0 }, active = { row: 0, col: 0 }) => {
  const calc = new Calc({ sheets: [sheet], nextId: 2, names: [] });
  return specialCells(sheet, selection, active, { ...ALL, ...options }, (row, col) => calc.value(0, row, col));
};

describe("gather", () => {
  it("joins cells into the fewest rectangles", () => {
    const cells = [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 1, col: 0 },
      { row: 1, col: 1 },
      { row: 3, col: 2 },
    ];
    expect(gather(cells)).toEqual([
      { top: 0, left: 0, bottom: 1, right: 1 },
      { top: 3, left: 2, bottom: 3, right: 2 },
    ]);
  });
});

describe("specialCells", () => {
  it("finds formulas, constants and blanks in the used range", () => {
    const sheet = sample();
    expect(find(sheet, { kind: "formulas" })).toEqual([
      { top: 1, left: 2, bottom: 2, right: 2 },
      { top: 3, left: 1, bottom: 3, right: 2 },
    ]);
    expect(find(sheet, { kind: "constants", text: false })).toEqual([{ top: 1, left: 1, bottom: 1, right: 1 }]);
    expect(find(sheet, { kind: "blanks" })).toEqual([{ top: 2, left: 1, bottom: 2, right: 1 }]);
  });

  it("finds notes, the last cell and the current region", () => {
    const sheet = patchCell(sample(), 1, 0, { note: { text: "check" } });
    expect(find(sheet, { kind: "notes" })).toEqual([{ top: 1, left: 0, bottom: 1, right: 0 }]);
    expect(find(sheet, { kind: "lastCell" })).toEqual([{ top: 3, left: 2, bottom: 3, right: 2 }]);
    expect(find(sheet, { kind: "region" }, undefined, { row: 1, col: 1 })).toEqual([{ top: 0, left: 0, bottom: 3, right: 2 }]);
  });

  it("traces precedents and dependents, one level or all", () => {
    const sheet = sample();
    const c4 = { top: 3, left: 2, bottom: 3, right: 2 };
    expect(find(sheet, { kind: "precedents" }, c4)).toEqual([{ top: 1, left: 2, bottom: 2, right: 2 }]);
    expect(find(sheet, { kind: "precedents", allLevels: true }, c4)).toEqual([
      { top: 1, left: 2, bottom: 2, right: 2 },
      { top: 1, left: 1, bottom: 1, right: 1 },
      { top: 2, left: 1, bottom: 2, right: 1 },
    ]);
    const b2 = { top: 1, left: 1, bottom: 1, right: 1 };
    expect(find(sheet, { kind: "dependents" }, b2)).toEqual([
      { top: 1, left: 2, bottom: 1, right: 2 },
      { top: 3, left: 1, bottom: 3, right: 1 },
    ]);
    expect(find(sheet, { kind: "dependents", allLevels: true }, b2)).toContainEqual({ top: 3, left: 1, bottom: 3, right: 2 });
  });

  it("finds the cells of a row that are not a copy of the active one", () => {
    let sheet = sample();
    sheet = setCellInput(sheet, 1, 3, "=C2*2");
    sheet = setCellInput(sheet, 1, 4, "=D2*3");
    const row = { top: 1, left: 2, bottom: 1, right: 4 };
    expect(find(sheet, { kind: "rowDifferences" }, row, { row: 1, col: 2 })).toEqual([{ top: 1, left: 4, bottom: 1, right: 4 }]);
  });

  it("leaves out hidden rows for visible cells", () => {
    const sheet = { ...sample(), hiddenRows: { 1: true as const } };
    expect(find(sheet, { kind: "visible" }, { top: 0, left: 0, bottom: 3, right: 1 })).toEqual([
      { top: 0, left: 0, bottom: 0, right: 1 },
      { top: 2, left: 0, bottom: 3, right: 1 },
    ]);
  });
});

describe("several ranges selected at once", () => {
  it("keeps the earlier ranges when one is added", () => {
    let session = select(newSession(), { row: 0, col: 0 }, { row: 1, col: 1 });
    session = selectAlso(session, { row: 4, col: 4 });
    expect(selectedRanges(session)).toEqual([
      { top: 4, left: 4, bottom: 4, right: 4 },
      { top: 0, left: 0, bottom: 1, right: 1 },
    ]);
    expect(selectedRanges(select(session, { row: 2, col: 2 }))).toHaveLength(1);
    const many = selectRanges(newSession(), [{ top: 1, left: 1, bottom: 2, right: 2 }, { top: 5, left: 0, bottom: 5, right: 3 }]);
    expect(selectedRanges(many)).toHaveLength(2);
  });
});

describe("protection", () => {
  const locked = { ...sample(), protection: DEFAULT_PROTECTION };

  it("refuses a change to a locked cell and allows one to an unlocked cell", () => {
    expect(protectionProblem(locked, setCellInput(locked, 1, 1, "5"))).toMatch(/read-only/);
    const open = { ...updateStyles(sample(), { top: 1, left: 1, bottom: 1, right: 1 }, (style) => ({ ...style, unlocked: true })), protection: DEFAULT_PROTECTION };
    expect(protectionProblem(open, setCellInput(open, 1, 1, "5"))).toBeNull();
  });

  it("refuses formatting unless it is allowed", () => {
    const bold = (sheet: Sheet) => setStyle(sheet, { top: 0, left: 0, bottom: 0, right: 0 }, { bold: true });
    expect(protectionProblem(locked, bold(locked))).toMatch(/protected/);
    const lenient = { ...locked, protection: { ...DEFAULT_PROTECTION, formatCells: true } };
    expect(protectionProblem(lenient, bold(lenient))).toBeNull();
  });

  it("judges a marked command by its own permission", () => {
    const sorted = needing({ ...locked, cells: { ...locked.cells } }, "sort");
    expect(protectionProblem(locked, sorted)).toMatch(/protected/);
    const lenient = { ...locked, protection: { ...DEFAULT_PROTECTION, sort: true } };
    expect(protectionProblem(lenient, needing({ ...lenient, cells: { ...lenient.cells } }, "sort"))).toBeNull();
  });

  it("lets the protection itself be taken off, and limits what can be selected", () => {
    expect(protectionProblem(locked, { ...locked, protection: null })).toBeNull();
    const strict = { ...locked, protection: { ...DEFAULT_PROTECTION, selectLocked: false } };
    expect(canSelect(strict, { row: 0, col: 0 })).toBe(false);
    expect(canSelect(locked, { row: 0, col: 0 })).toBe(true);
  });

  it("marks sessions that Undo produced", () => {
    const changed = change(newSession(), (sheet) => setCellInput(sheet, 0, 0, "1"));
    expect(isReplay(changed)).toBe(false);
    expect(isReplay(undo(changed))).toBe(true);
  });
});
