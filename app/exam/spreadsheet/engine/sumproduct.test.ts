/**
 * SUMPRODUCT works its arguments out cell by cell. These are the values the
 * sample test's spreadsheet (SpreadJS 16.0.0) gave for the same formulas over
 * the same cells, each formula put once below the data (K30) and once on a row
 * of it (K2): inside SUMPRODUCT the two agree, while outside it a range is cut
 * down to the cell on the formula's own row.
 */
import { describe, expect, it } from "vitest";

import { parseCellName } from "./address";
import { Calc } from "./evaluate";
import { CellError } from "./values";
import { mapSheet, newWorkbook, setCellInput, setCellValue } from "./workbook";

/** The cells, as the sample had them. Words, and the numbers in G5 and Q1:Q3, were entered as text. */
const CELLS: Record<string, string> = {
  A1: "East",
  A2: "West",
  A3: "East",
  A4: "West",
  A5: "East",
  B1: "100",
  B2: "200",
  B3: "150",
  B4: "50",
  B5: "300",
  C1: "2",
  C2: "3",
  C3: "4",
  C4: "5",
  C5: "6",
  D1: "1",
  D2: "2",
  D3: "=1/0",
  D4: "4",
  D5: "5",
  E8: "1",
  F1: "=DATE(2025,1,15)",
  F2: "=DATE(2025,2,10)",
  F3: "=DATE(2026,1,5)",
  F4: "=DATE(2026,3,20)",
  F5: "=DATE(2026,1,31)",
  F8: "2",
  G1: "10",
  G2: "x",
  G4: "30",
  G5: "40",
  G8: "3",
  H1: "East",
  H2: "West",
  H8: "4",
  I8: "5",
  L1: "1",
  L2: "2",
  L3: "3",
  L4: "4",
  L5: "5",
  L6: "6",
  L7: "7",
  L8: "8",
  L9: "9",
  L10: "10",
  M1: "a",
  M2: "TRUE",
  M3: "5",
  M5: "7",
  Q1: "7",
  Q2: " 8",
  Q3: "1e2",
  Q4: "$5",
  Q5: "abc",
  R1: "12/31/2025",
  R2: "50%",
  R3: "TRUE",
  R4: "1,000",
  R5: "(3)",
};

const TEXT = new Set(["A1", "A2", "A3", "A4", "A5", "G2", "G5", "H1", "H2", "M1", "M2", "Q1", "Q2", "Q3", "Q4", "Q5", "R1", "R2", "R3", "R4", "R5"]);

/** A formula, its value below the data, and its value on row 2. */
const CASES: [string, number | string | boolean, number | string | boolean][] = [
  ["=SUMPRODUCT((A1:A5=\"East\")*B1:B5)", 550, 550],
  ["=SUMPRODUCT(--(A1:A5=\"East\"),B1:B5)", 550, 550],
  ["=SUMPRODUCT(B1:B5*C1:C5)", 3450, 3450],
  ["=SUMPRODUCT(B1:B5,C1:C5)", 3450, 3450],
  ["=SUMPRODUCT((A1:A5=\"East\"),B1:B5)", 0, 0],
  ["=SUMPRODUCT((A1:A5=\"East\")*(C1:C5>3)*B1:B5)", 450, 450],
  ["=SUMPRODUCT(B1:B5/C1:C5)", 214.166666666667, 214.166666666667],
  ["=SUMPRODUCT(B1:B5+1)", 805, 805],
  ["=SUMPRODUCT((A1:A5=\"East\")*B1:B4)", "#N/A", "#N/A"],
  ["=SUMPRODUCT(ABS(B1:B5-200))", 400, 400],
  ["=SUMPRODUCT(ROUND(B1:B5/C1:C5,0))", 215, 215],
  ["=SUMPRODUCT((LEFT(A1:A5,1)=\"E\")*B1:B5)", 550, 550],
  ["=SUMPRODUCT(B1:B5*2)", 1600, 1600],
  ["=SUMPRODUCT(B1:B5*C1)", 1600, 1600],
  ["=SUMPRODUCT(B1:B5*{1;2;3;4;5})", 2650, 2650],
  ["=SUMPRODUCT(-B1:B5)", -800, -800],
  ["=SUMPRODUCT(B1:B5%)", 8, 8],
  ["=SUMPRODUCT(B1:B5,C1:C4)", "#VALUE!", "#VALUE!"],
  ["=SUMPRODUCT(A1:A5)", 0, 0],
  ["=SUMPRODUCT(IF(A1:A5=\"East\",B1:B5,0))", 550, 550],
  ["=SUMPRODUCT(B1:B5*(A1:A5<>\"West\"))", 550, 550],
  ["=SUMPRODUCT((B1:B5>100)+0)", 3, 3],
  ["=SUMPRODUCT(D1:D5*1)", "#DIV/0!", "#DIV/0!"],
  ["=SUMPRODUCT(D1:D5,B1:B5)", "#DIV/0!", "#DIV/0!"],
  ["=SUMPRODUCT(B1:B5*E8:I8)", 12000, 12000],
  ["=SUMPRODUCT((B1:B5>100)*1,C1:C5)", 13, 13],
  ["=SUMPRODUCT(B1:B5^2)", 165000, 165000],
  ["=SUMPRODUCT((A1:A5&\"x\"=\"Eastx\")*1)", 3, 3],
  ["=SUMPRODUCT(5)", 5, 5],
  ["=SUMPRODUCT(B1:B5>100)", 0, 0],
  ["=SUMPRODUCT(N(B1:B5))", 800, 800],
  ["=SUMPRODUCT(--(B1:B5>100))", 3, 3],
  ["=SUM((A1:A5=\"East\")*B1:B5)", "#VALUE!", 0],
  ["=SUM(B1:B5*C1:C5)", "#VALUE!", 600],
  ["=A1:A5", "#VALUE!", "West"],
  ["=B1:B5*10", "#VALUE!", 2000],
  ["=SUMPRODUCT(ROW(A1:A5))", 15, 15],
  ["=SUMPRODUCT((MOD(ROW(B1:B5),2)=0)*B1:B5)", 250, 250],
  ["=SUMPRODUCT(COLUMN(A1:C1))", 6, 6],
  ["=SUMPRODUCT(1/COUNTIF(A1:A5,A1:A5))", 2, 2],
  ["=SUMPRODUCT(COUNTIF(A1:A5,A1:A5))", 13, 13],
  ["=SUMPRODUCT(SUMIF(A1:A5,H1:H2,B1:B5))", 800, 800],
  ["=SUMPRODUCT(--ISNUMBER(SEARCH(\"Ea\",A1:A5)),B1:B5)", 550, 550],
  ["=SUMPRODUCT(IFERROR(B1:B5/D1:D5,0))", 272.5, 272.5],
  ["=SUMPRODUCT(IFERROR(1/D1:D5,0))", 1.95, 1.95],
  ["=SUMPRODUCT((YEAR(F1:F5)=2026)*B1:B5)", 500, 500],
  ["=SUMPRODUCT((MONTH(F1:F5)=1)*B1:B5)", 550, 550],
  ["=SUMPRODUCT((F1:F5>=DATE(2026,1,1))*(F1:F5<=DATE(2026,1,31))*B1:B5)", 450, 450],
  ["=SUMPRODUCT(LEN(A1:A5))", 20, 20],
  ["=SUMPRODUCT(--ISNUMBER(G1:G5))", 3, 3],
  ["=SUMPRODUCT(--ISBLANK(G1:G5))", 1, 1],
  ["=SUMPRODUCT(--ISTEXT(G1:G5))", 2, 2],
  ["=SUMPRODUCT(G1:G5*1)", "#VALUE!", "#VALUE!"],
  ["=SUMPRODUCT(N(G1:G5))", 40, 40],
  ["=SUMPRODUCT(VALUE(C1:C5))", 20, 20],
  ["=SUMPRODUCT(SUM(B1:B5*2))", 1600, 1600],
  ["=SUMPRODUCT(MAX(B1:B5*C1:C5))", 1800, 1800],
  ["=SUMPRODUCT((A1:A5=\"East\")*B1:C5)", 562, 562],
  ["=SUMPRODUCT(B1:C5)", 820, 820],
  ["=SUMPRODUCT(B1:C5,B1:C5)", 165090, 165090],
  ["=SUMPRODUCT((A1:A5=\"East\")*1,B1:B5)", 550, 550],
  ["=SUMPRODUCT(CHOOSE(1,B1:B5,C1:C5))", 800, 800],
  ["=SUMPRODUCT(IF(B1:B5>100,1,0))", 3, 3],
  ["=SUMPRODUCT(IF(B1:B5>100,B1:B5))", 650, 650],
  ["=SUMPRODUCT(--(A1:A5=H1))", 3, 3],
  ["=SUMPRODUCT((A1:A5=H1:H2)*1)", "#N/A", "#N/A"],
  ["=SUMPRODUCT(ROUND(B1:B5*0.0333,2))", 26.65, 26.65],
  ["=SUMPRODUCT(INT(B1:B5/C1:C5))", 213, 213],
  ["=SUMPRODUCT(AND(B1:B5>0)*1)", 1, 1],
  ["=SUMPRODUCT(NOT(B1:B5>100)*1)", 2, 2],
  ["=SUMPRODUCT(TEXT(B1:B5,\"0\")*1)", 800, 800],
  ["=SUMPRODUCT((LEFT(A1:A5)=\"W\")+0)", 2, 2],
  ["=SUMPRODUCT(B1:B5*(C1:C5>3)*(A1:A5=\"East\")/2)", 225, 225],
  ["=SUMPRODUCT(INDEX(B1:B5*2,0))", 1600, 1600],
  ["=SUMPRODUCT(B1:B5*C1:C5)/SUM(B1:B5)", 4.3125, 4.3125],
  ["=SUMPRODUCT(A1:A5&\"\")", 0, 0],
  ["=SUMPRODUCT(B1:B5&\"\")", 0, 0],
  ["=SUMPRODUCT(--(B1:B5&\"\"))", 800, 800],
  ["=SUMPRODUCT(1,2)", 2, 2],
  ["=SUMPRODUCT(B1:B5,2)", "#VALUE!", "#VALUE!"],
  ["=SUMPRODUCT(-(A1:A5=\"East\"))", -3, -3],
  ["=ISNUMBER(G3)", false, false],
  ["=ISBLANK(G3)", true, true],
  ["=ISNUMBER(S50)", false, false],
  ["=IF(ISNUMBER(G3),1,0)", 0, 0],
  ["=SUMPRODUCT(--ISNUMBER(G3))", 0, 0],
  ["=SUMPRODUCT(--ISNUMBER(G3:G3))", 0, 0],
  ["=SUMPRODUCT(--ISNUMBER(G2:G3))", 0, 0],
  ["=SUMPRODUCT(--ISNONTEXT(G1:G5))", 3, 3],
  ["=SUMPRODUCT(--ISLOGICAL(G1:G5))", 0, 0],
  ["=SUMPRODUCT(--ISERROR(G1:G5))", 0, 0],
  ["=SUMPRODUCT(--ISERROR(D1:D5))", 1, 1],
  ["=SUMPRODUCT(--ISNUMBER(D1:D5))", 4, 4],
  ["=SUMPRODUCT(--(G1:G5=\"\"))", 1, 1],
  ["=SUMPRODUCT(--(G1:G5=0))", 1, 1],
  ["=SUMPRODUCT(--ISNUMBER(S1:S5))", 0, 0],
  ["=SUMPRODUCT(--ISBLANK(S1:S5))", 5, 5],
  ["=SUMPRODUCT(--ISNUMBER(G1:G5+0))", 4, 4],
  ["=SUMPRODUCT(--ISNUMBER(A1:A5))", 0, 0],
  ["=SUMPRODUCT(--ISNUMBER(SEARCH(\"q\",A1:A5)))", 0, 0],
  ["=SUMPRODUCT(N(ISNUMBER(G1:G5)))", 3, 3],
  ["=SUMPRODUCT(--NOT(ISBLANK(G1:G5)))", 4, 4],
  ["=SUMPRODUCT(LEN(G1:G5))", 7, 7],
  ["=SUMPRODUCT(--(LEN(G1:G5)=0))", 1, 1],
  ["=SUMPRODUCT(--ISNUMBER(IF(G1:G5=\"\",\"\",G1:G5)))", 3, 3],
  ["=ISNUMBER(G5)", true, true],
  ["=ISTEXT(G5)", true, true],
  ["=ISNUMBER(\"40\")", true, true],
  ["=SUMPRODUCT(--ISNUMBER(G5))", 1, 1],
  ["=SUMPRODUCT(--ISNUMBER(G5:G5))", 1, 1],
  ["=SUMPRODUCT(--ISNUMBER(G4:G5))", 2, 2],
  ["=SUMPRODUCT(--ISNUMBER(G5:H5))", 1, 1],
  ["=SUMPRODUCT(--ISTEXT(G4:G5))", 1, 1],
  ["=SUMPRODUCT(--ISNUMBER(Q1:Q5))", 3, 3],
  ["=SUMPRODUCT(--ISNUMBER(R1:R5))", 0, 0],
  ["=SUMPRODUCT(--ISTEXT(Q1:Q5))", 5, 5],
  ["=SUMPRODUCT(--ISNUMBER(Q1:R5))", 3, 3],
  ["=SUMPRODUCT(--ISNUMBER(G1:G5&\"\"))", 3, 3],
  ["=SUMPRODUCT(--ISNUMBER(B1:B5&\"\"))", 5, 5],
  ["=SUMPRODUCT(--ISNONTEXT(Q1:Q5))", 0, 0],
  ["=SUMPRODUCT(--ISEVEN(B1:B5))", 5, 5],
  ["=SUMPRODUCT(--ISODD(C1:C5))", 2, 2],
  ["=SUMPRODUCT(--ISLOGICAL(B1:B5>100))", 5, 5],
  ["=SUMPRODUCT(--ISNA(MATCH(A1:A5,H1:H1,0)))", 2, 2],
  ["=SUMPRODUCT(N(Q1:Q5))", 0, 0],
  ["=SUMPRODUCT(VALUE(Q1:Q4))", 120, 120],
  ["=SUMPRODUCT(Q1:Q5*1)", "#VALUE!", "#VALUE!"],
];

function value(formula: string, at: string) {
  const { row, col } = parseCellName(at)!;
  const workbook = mapSheet(newWorkbook(), 0, (sheet) => {
    let next = sheet;
    for (const [name, text] of Object.entries(CELLS)) {
      const cell = parseCellName(name)!;
      next = TEXT.has(name) ? setCellValue(next, cell.row, cell.col, text) : setCellInput(next, cell.row, cell.col, text);
    }
    return setCellInput(next, row, col, formula);
  });
  const result = new Calc(workbook).value(0, row, col);
  return result instanceof CellError ? result.code : result;
}

function same(actual: unknown, expected: number | string | boolean) {
  if (typeof expected === "number" && typeof actual === "number") {
    const off = Math.abs(actual - expected);
    expect(off, `${actual} for ${expected}`).toBeLessThanOrEqual(1e-9 * Math.max(1, Math.abs(expected)));
  } else expect(actual).toBe(expected);
}

describe("SUMPRODUCT, as the sample test's spreadsheet works it out", () => {
  it.each(CASES)("%s", (formula, below, onRow) => {
    same(value(formula, "K30"), below);
    same(value(formula, "K2"), onRow);
  });
});
