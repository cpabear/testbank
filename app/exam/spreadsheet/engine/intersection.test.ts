/**
 * A range where a function wants one value, as the sample test's spreadsheet
 * (SpreadJS 16.0.0) reads it: these are the values it gave for the same
 * formulas over the same cells. A single column gives the cell on the
 * formula's own row, and a single row the cell in its own column, even on
 * another sheet; anywhere else it is #VALUE!, or #N/A for a range that IF,
 * CHOOSE, OFFSET, INDIRECT or XLOOKUP hands back. COUNTIF and AVERAGEIF take a
 * range of criteria by its top-left cell instead, and count an error as a
 * value to look for, while SUMIF finds nothing for one. An array constant,
 * such as {"West","East"}, gives its first item, and XLOOKUP's fallback comes
 * back as text (arrays.test.ts has more of both).
 *
 * Each formula was put below the data (K30), on a row of it (K2), and in a
 * column of the row E8:I8 (F12) or of B1:C5 (C30).
 */
import { describe, expect, it } from "vitest";

import { parseCellName } from "./address";
import { Calc } from "./evaluate";
import { CellError } from "./values";
import { addSheet, mapSheet, newWorkbook, renameSheet, setCellInput, setCellValue } from "./workbook";
import type { Sheet } from "./workbook";

/** The cells, as the sample had them: a formula where one starts with "=", otherwise the value as it is. */
const CELLS: Record<string, string | number> = {
  A1: "East",
  A2: "West",
  A3: "East",
  A4: "West",
  A5: "East",
  B1: 100,
  B2: 200,
  B3: 150,
  B4: 50,
  B5: 300,
  C1: 2,
  C2: 3,
  C3: 4,
  C4: 5,
  C5: 6,
  D1: 1,
  D2: 2,
  D3: "=1/0",
  D4: 4,
  D5: 5,
  F1: "=DATE(2025,1,15)",
  F2: "=DATE(2025,2,10)",
  F3: "=DATE(2026,1,5)",
  F4: "=DATE(2026,3,20)",
  F5: "=DATE(2026,1,31)",
  G1: 10,
  G2: "x",
  G4: 30,
  G5: "40",
  H1: "East",
  H2: "West",
  E8: 1,
  F8: 2,
  G8: 3,
  H8: 4,
  I8: 5,
};

/** A second sheet, Data2. */
const DATA2: Record<string, number> = {
  B1: 1000,
  B2: 2000,
  B3: 3000,
  B4: 4000,
  B5: 5000,
};

const CASES: [string, Record<string, number | string | boolean>][] = [
  ["=ABS(B1:B5)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=ROUND(B1:B5/3,0)", { K30: "#VALUE!", K2: 67, F12: "#VALUE!" }],
  ["=ROUND(B1:B5,-2)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=YEAR(F1:F5)", { K30: "#VALUE!", K2: 2025, F12: "#VALUE!" }],
  ["=LEFT(A1:A5,2)", { K30: "#VALUE!", K2: "We", F12: "#VALUE!" }],
  ["=UPPER(A1:A5)", { K30: "#VALUE!", K2: "WEST", F12: "#VALUE!" }],
  ["=LEN(A1:A5)", { K30: "#VALUE!", K2: 4, F12: "#VALUE!" }],
  ["=ISNUMBER(B1:B5)", { K30: false, K2: true, F12: false }],
  ["=ISTEXT(A1:A5)", { K30: false, K2: true, F12: false }],
  ["=ISBLANK(B1:B5)", { K30: false, K2: false, F12: false }],
  ["=ISERROR(B1:B5)", { K30: true, K2: false, F12: true }],
  ["=IFERROR(B1:B5,0)", { K30: 0, K2: 200, F12: 0 }],
  ["=IFERROR(D1:D5,\"err\")", { K30: "err", K2: 2, F12: "err" }],
  ["=IFNA(B1:B5,0)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=SUM(IFERROR(B1:B5,0))", { K30: 0, K2: 200, F12: 0 }],
  ["=SUM(IF(TRUE,B1:B5))", { K30: 800, K2: 800, F12: 800 }],
  ["=IF(B1:B5>100,\"big\",\"small\")", { K30: "#VALUE!", K2: "big", F12: "#VALUE!" }],
  ["=IF(TRUE,B1:B5)", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=VLOOKUP(A1:A5,A1:C5,2,FALSE)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=MATCH(B1:B5,B1:B5,0)", { K30: "#VALUE!", K2: 2, F12: "#VALUE!" }],
  ["=COUNTIF(A1:A5,A1:A5)", { K30: 3, K2: 3, F12: 3 }],
  ["=SUMIF(A1:A5,A1:A5,B1:B5)", { K30: 0, K2: 250, F12: 0 }],
  ["=TEXT(B1:B5,\"0.0\")", { K30: "#VALUE!", K2: "200.0", F12: "#VALUE!" }],
  ["=VALUE(B1:B5)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=N(B1:B5)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=INDEX(B1:B5,C1:C5)", { K30: "#VALUE!", K2: 150, F12: "#VALUE!" }],
  ["=CHOOSE(C1:C5,\"a\",\"b\",\"c\",\"d\",\"e\",\"f\")", { K30: "#VALUE!", K2: "c", F12: "#VALUE!" }],
  ["=DATE(2026,C1:C5,1)", { K30: "#VALUE!", K2: 46082, F12: "#VALUE!" }],
  ["=MAX(B1:B5)", { K30: 300, K2: 300, F12: 300 }],
  ["=POWER(B1:B5,2)", { K30: "#VALUE!", K2: 40000, F12: "#VALUE!" }],
  ["=MOD(B1:B5,7)", { K30: "#VALUE!", K2: 4, F12: "#VALUE!" }],
  ["=ABS(B1:C5)", { K30: "#VALUE!", K2: "#VALUE!", F12: "#VALUE!" }],
  ["=ABS(E8:I8)", { K30: "#VALUE!", K2: "#VALUE!", F12: 2 }],
  ["=SUMPRODUCT(ABS(B1:B5))", { K30: 800, K2: 800, F12: 800 }],
  ["=TYPE(B1:B5)", { K30: 16, K2: 1, F12: 16 }],
  ["=ROWS(B1:B5)", { K30: 5, K2: 5, F12: 5 }],
  ["=CONCATENATE(A1:A5,\"x\")", { K30: "#VALUE!", K2: "Westx", F12: "#VALUE!" }],
  ["=EDATE(F1:F5,1)", { K30: "#VALUE!", K2: 45726, F12: "#VALUE!" }],
  ["=SEARCH(\"e\",A1:A5)", { K30: "#VALUE!", K2: 2, F12: "#VALUE!" }],
  ["=COUNTIF(B1:B5,\">\"&B1:B5)", { K30: 0, K2: 1, F12: 0 }],
  ["=ROUND(B1:B5,C1:C5)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=IF(B1:B5,1,0)", { K30: "#VALUE!", K2: 1, F12: "#VALUE!" }],
  ["=SWITCH(A1:A5,\"West\",1,0)", { K30: "#VALUE!", K2: 1, F12: "#VALUE!" }],
  ["=ROW(B1:B5)", { K30: 1, K2: 1, F12: 1 }],
  ["=FIND(\"s\",A1:A5)", { K30: "#VALUE!", K2: 3, F12: "#VALUE!" }],
  ["=EXACT(A1:A5,\"West\")", { K30: "#VALUE!", K2: true, F12: "#VALUE!" }],
  ["=ISREF(B1:B5)", { K30: true, K2: true, F12: true }],
  ["=PMT(C1:C5/100,12,B1:B5)", { K30: "#VALUE!", K2: -20.0924170945926, F12: "#VALUE!" }],
  ["=SLN(B1:B5,0,C1:C5)", { K30: "#VALUE!", K2: 66.6666666666667, F12: "#VALUE!" }],
  ["=TEXTJOIN(\",\",TRUE,A1:A5)", { K30: "East,West,East,West,East", K2: "East,West,East,West,East", F12: "East,West,East,West,East" }],
  ["=XLOOKUP(A1:A5,A1:A5,B1:B5)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=SUMIFS(B1:B5,A1:A5,A1:A5)", { K30: "#VALUE!", K2: 250, F12: "#VALUE!" }],
  ["=ABS(Data2!B1:B5)", { K30: "#VALUE!", K2: 2000, F12: "#VALUE!" }],
  ["=Data2!B1:B5*1", { K30: "#VALUE!", K2: 2000, F12: "#VALUE!" }],
  ["=Data2!B1:B5", { K30: "#VALUE!", K2: 2000, F12: "#VALUE!" }],
  ["=ABS(B1:B5)+0", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=-B1:B5", { K30: "#VALUE!", K2: -200, F12: "#VALUE!" }],
  ["=NOT(ISBLANK(B1:B5))", { K30: true, K2: true, F12: true }],
  ["=ISNUMBER(D1:D5)", { K30: false, K2: true, F12: false }],
  ["=IFERROR(1/D1:D5,\"x\")", { K30: "x", K2: 0.5, F12: "x" }],
  ["=ERROR.TYPE(D1:D5)", { K30: 3, K2: "#N/A", F12: 3 }],
  ["=T(A1:A5)", { K30: "#VALUE!", K2: "West", F12: "#VALUE!" }],
  ["=CHAR(C1:C5+64)", { K30: "#VALUE!", K2: "C", F12: "#VALUE!" }],
  ["=DAY(F1:F5)", { K30: "#VALUE!", K2: 10, F12: "#VALUE!" }],
  ["=WEEKDAY(F1:F5)", { K30: "#VALUE!", K2: 2, F12: "#VALUE!" }],
  ["=INT(B1:B5/7)", { K30: "#VALUE!", K2: 28, F12: "#VALUE!" }],
  ["=SQRT(B1:B5)", { K30: "#VALUE!", K2: 14.142135623731, F12: "#VALUE!" }],
  ["=LN(B1:B5)", { K30: "#VALUE!", K2: 5.29831736654804, F12: "#VALUE!" }],
  ["=TRIM(A1:A5)", { K30: "#VALUE!", K2: "West", F12: "#VALUE!" }],
  ["=REPT(A1:A5,2)", { K30: "#VALUE!", K2: "WestWest", F12: "#VALUE!" }],
  ["=MID(A1:A5,2,2)", { K30: "#VALUE!", K2: "es", F12: "#VALUE!" }],
  ["=ISEVEN(B1:B5)", { K30: "#VALUE!", K2: true, F12: "#VALUE!" }],
  ["=ISLOGICAL(B1:B5)", { K30: false, K2: false, F12: false }],
  ["=AND(B1:B5)", { K30: true, K2: true, F12: true }],
  ["=OR(B1:B5>250)", { K30: "#VALUE!", K2: false, F12: "#VALUE!" }],
  ["=HLOOKUP(B1:B5,B1:C5,1,FALSE)", { K30: "#VALUE!", K2: "#N/A", F12: "#VALUE!" }],
  ["=OFFSET(B1:B5,0,1,1,1)", { K30: 2, K2: 2, F12: 2 }],
  ["=INDIRECT(A1:A5)", { K30: "#VALUE!", K2: "#REF!", F12: "#VALUE!" }],
  ["=ADDRESS(C1:C5,1)", { K30: "#VALUE!", K2: "$A$3", F12: "#VALUE!" }],
  ["=ABS(B1:B5)*SUM(C1:C5)", { K30: "#VALUE!", K2: 4000, F12: "#VALUE!" }],
  ["=COUNTIF(A1:A5,A2:A3)", { K30: 2, K2: 2, F12: 2 }],
  ["=COUNTIF(A1:A5,A3:A4)", { K30: 3, K2: 3, F12: 3 }],
  ["=COUNTIF(B1:B5,B2:B5)", { K30: 1, K2: 1, F12: 1 }],
  ["=COUNTIF(A1:A5,1/0)", { K30: 0, K2: 0, F12: 0 }],
  ["=COUNTIF(D1:D5,1/0)", { K30: 1, K2: 1, F12: 1 }],
  ["=COUNTIF(D1:D5,D3)", { K30: 1, K2: 1, F12: 1 }],
  ["=COUNTIF(D1:D5,D1:D5)", { K30: 1, K2: 1, F12: 1 }],
  ["=SUMIF(A1:A5,1/0,B1:B5)", { K30: 0, K2: 0, F12: 0 }],
  ["=SUMIF(D1:D5,D3,B1:B5)", { K30: 0, K2: 0, F12: 0 }],
  ["=SUMIF(A1:A5,A2:A3,B1:B5)", { K30: 0, K2: 250, F12: 0 }],
  ["=SUMIFS(B1:B5,A1:A5,1/0)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=SUMIFS(B1:B5,D1:D5,D3)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=COUNTIFS(A1:A5,A1:A5)", { K30: "#VALUE!", K2: 2, F12: "#VALUE!" }],
  ["=COUNTIFS(A1:A5,1/0)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=AVERAGEIF(A1:A5,A1:A5,B1:B5)", { K30: 183.333333333333, K2: 183.333333333333, F12: 183.333333333333 }],
  ["=AVERAGEIFS(B1:B5,A1:A5,A1:A5)", { K30: "#VALUE!", K2: 125, F12: "#VALUE!" }],
  ["=MAXIFS(B1:B5,A1:A5,A1:A5)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=COUNTIF(A1:A5,Data2!B1:B5)", { K30: 0, K2: 0, F12: 0 }],
  ["=CHOOSE(1,B1:B5)", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=IFS(TRUE,B1:B5)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=SWITCH(1,1,B1:B5)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=INDEX(B1:C5,0,1)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=OFFSET(B1,0,0,5,1)", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=IF(TRUE,B1:B5)+0", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=IF(FALSE,0,B1:B5)", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=INDIRECT(\"B1:B5\")", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=CHOOSE(1,Data2!B1:B5)", { K30: "#N/A", K2: 2000, F12: "#N/A" }],
  ["=IF(TRUE,Data2!B1:B5)", { K30: "#N/A", K2: 2000, F12: "#N/A" }],
  ["=IFERROR(B1:B5,B1:B5)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=IFNA(1/0,B1:B5)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=TYPE(B1:C5)", { K30: 16, K2: 16, F12: 16 }],
  ["=TYPE(B1:B5*1)", { K30: 16, K2: 1, F12: 16 }],
  ["=TYPE(A1:A5)", { K30: 16, K2: 2, F12: 16 }],
  ["=TYPE(D1:D5)", { K30: 16, K2: 1, F12: 16 }],
  ["=TYPE(E8:I8)", { K30: 16, K2: 16, F12: 1 }],
  ["=IF(TRUE,E8:I8)", { K30: "#N/A", K2: "#N/A", F12: 2 }],
  ["=CHOOSE(2,1,E8:I8)", { K30: "#N/A", K2: "#N/A", F12: 2 }],
  ["=IF(TRUE,B1:C5)", { K30: "#VALUE!", K2: "#VALUE!", F12: "#VALUE!" }],
  ["=IF(TRUE,B2)", { K30: 200, K2: 200, F12: 200 }],
  ["=IF(TRUE,B1:B5,0)*1", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=SUM(CHOOSE(1,B1:B5))", { K30: 800, K2: 800, F12: 800 }],
  ["=ABS(IF(TRUE,B1:B5))", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=ABS(CHOOSE(1,B1:B5))", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=AVERAGEIF(D1:D5,D3,B1:B5)", { K30: 150, K2: 150, F12: 150 }],
  ["=AVERAGEIF(A1:A5,1/0,B1:B5)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=AVERAGEIF(A1:A5,A2:A3,B1:B5)", { K30: 125, K2: 125, F12: 125 }],
  ["=COUNTIF(A1:A5,A1:B5)", { K30: 3, K2: 3, F12: 3 }],
  ["=SUMIF(A1:A5,A1:B5,B1:B5)", { K30: 0, K2: 0, F12: 0 }],
  ["=COUNTIFS(D1:D5,D3)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=MINIFS(B1:B5,A1:A5,1/0)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=COUNTIF(D1:D5,\"#DIV/0!\")", { K30: 1, K2: 1, F12: 1 }],
  ["=COUNTIF(A1:A5,IF(TRUE,A1:A5))", { K30: 3, K2: 3, F12: 3 }],
  ["=SUMIF(A1:A5,IF(TRUE,A1:A5),B1:B5)", { K30: 0, K2: 250, F12: 0 }],
  ["=IFERROR(IF(TRUE,B1:B5),0)", { K30: 0, K2: 200, F12: 0 }],
  ["=IFNA(IF(TRUE,B1:B5),0)", { K30: 0, K2: 200, F12: 0 }],
  ["=ISNA(IF(TRUE,B1:B5))", { K30: true, K2: false, F12: true }],
  ["=XLOOKUP(\"West\",H1:H2,B1:C2)", { K30: "#N/A", K2: "#N/A", F12: "#N/A", C30: 3 }],
  ["=XLOOKUP(\"West\",A1:A5,B1:B5)+0", { K30: 200, K2: 200, F12: 200 }],
  ["=COUNTIF(D1:D5,NA())", { K30: 0, K2: 0, F12: 0 }],
  ["=COUNTIF(A1:A5,{\"West\",\"East\"})", { K30: 2, K2: 2, F12: 2 }],
  ["=SUMIF(A1:A5,{\"West\",\"East\"},B1:B5)", { K30: 250, K2: 250, F12: 250 }],
  ["=AVERAGEIF(A1:A5,{\"West\",\"East\"},B1:B5)", { K30: 125, K2: 125, F12: 125 }],
  ["=SUMIF(A1:A5,\"West\",B1:B5)", { K30: 250, K2: 250, F12: 250 }],
  ["=COUNTIF(A1:A5,\"<>\"&A1:A5)", { K30: 0, K2: 3, F12: 0 }],
  ["=SUMIF(D1:D5,1/0)", { K30: 0, K2: 0, F12: 0 }],
  ["=COUNTIF(D1:D5,D1)", { K30: 1, K2: 1, F12: 1 }],
  ["=SUMIF(A1:A5,A2,B1:B5)", { K30: 250, K2: 250, F12: 250 }],
  ["=ABS({-1,-2,-3})", { K30: 1, K2: 1, F12: 1 }],
  ["=ABS(INDEX(B1:C5,0,1))", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=INDEX(B1:B5,0)", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=INDEX(B1:B5,0)+0", { K30: "#VALUE!", K2: 200, F12: "#VALUE!" }],
  ["=OFFSET(B1:B5,0,0)", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=IF(TRUE,INDEX(B1:B5,0))", { K30: "#N/A", K2: 200, F12: "#N/A" }],
  ["=CHOOSE(1,B1:B5,C1:C5)+CHOOSE(2,B1:B5,C1:C5)", { K30: "#N/A", K2: 203, F12: "#N/A" }],
  ["=ROWS(IF(TRUE,B1:B5))", { K30: 5, K2: 5, F12: 5 }],
  ["=ISREF(IF(TRUE,B1:B5))", { K30: true, K2: true, F12: true }],
  ["=AVERAGEIFS(B1:B5,A1:A5,1/0)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=MAXIFS(B1:B5,D1:D5,D3)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=COUNTIFS(A1:A5,A2:A3)", { K30: "#VALUE!", K2: 2, F12: "#VALUE!" }],
  ["=AVERAGEIF(B1:B5,\">\"&B1:B5)", { K30: "#VALUE!", K2: 300, F12: "#VALUE!" }],
  ["=AVERAGEIF(A1:A5,NA(),B1:B5)", { K30: "#N/A", K2: "#N/A", F12: "#N/A" }],
  ["=AVERAGEIF(A1:A5,\"zzz\",B1:B5)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=AVERAGEIF(B1:B5,\"<0\")", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=AVERAGEIF(D1:D5,1/0)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=AVERAGEIF(D1:D5,1/0,B1:B5)", { K30: "#DIV/0!", K2: "#DIV/0!", F12: "#DIV/0!" }],
  ["=AVERAGEIF(B1:B5,#VALUE!)", { K30: "#VALUE!", K2: "#VALUE!", F12: "#VALUE!" }],
  ["=AVERAGEIF(B1:B5,#VALUE!,C1:C5)", { K30: "#VALUE!", K2: "#VALUE!", F12: "#VALUE!" }],
  ["=COUNTIF(B1:B5,#VALUE!)", { K30: 0, K2: 0, F12: 0 }],
  ["=SUMIF(B1:B5,#VALUE!)", { K30: 0, K2: 0, F12: 0 }],
  ["=AVERAGEIF(A1:A5,#N/A,B1:B5)", { K30: "#N/A", K2: "#N/A", F12: "#N/A" }],
  ["=COUNTIF(D1:D5,\"=#DIV/0!\")", { K30: 1, K2: 1, F12: 1 }],
  ["=COUNTIF(D1:D5,\"<>#DIV/0!\")", { K30: 4, K2: 4, F12: 4 }],
  ["=SUMIF(D1:D5,\"#DIV/0!\",B1:B5)", { K30: 0, K2: 0, F12: 0 }],
  ["=COUNTIFS(D1:D5,\"#DIV/0!\")", { K30: 0, K2: 0, F12: 0 }],
  ["=SUMIFS(B1:B5,D1:D5,\"#DIV/0!\")", { K30: 0, K2: 0, F12: 0 }],
  ["=AVERAGEIF(D1:D5,\"#DIV/0!\",B1:B5)", { K30: 150, K2: 150, F12: 150 }],
  ["=COUNTIF(D1:D5,\"#N/A\")", { K30: 0, K2: 0, F12: 0 }],
  ["=XLOOKUP(\"West\",H1:H2,B1:C2)+0", { K30: "#N/A", K2: "#N/A", C30: 3 }],
  ["=SUM(XLOOKUP(\"West\",H1:H2,B1:C2))", { K30: 203, K2: 203, C30: 203 }],
  ["=INDEX(XLOOKUP(\"West\",H1:H2,B1:C2),1,2)", { K30: 3, K2: 3, C30: 3 }],
  ["=ROWS(XLOOKUP(\"West\",H1:H2,B1:C2))&\"x\"&COLUMNS(XLOOKUP(\"West\",H1:H2,B1:C2))", { K30: "1x2", K2: "1x2", C30: "1x2" }],
  ["=ISREF(XLOOKUP(\"West\",H1:H2,B1:C2))", { K30: true, K2: true, C30: true }],
  ["=ISREF(XLOOKUP(\"West\",A1:A5,B1:B5))", { K30: true, K2: true, C30: true }],
  ["=SUM(IFERROR({1,2},0))", { K30: 3, K2: 3, C30: 3 }],
  ["=SUM(IFNA({1,2},0))", { K30: 3, K2: 3, C30: 3 }],
  ["=IFERROR({1,2},0)", { K30: 1, K2: 1, C30: 1 }],
  ["=SUM(IFERROR(1/{1,0},0))", { K30: 1, K2: 1, C30: 1 }],
  ["=ISREF(IFERROR(B2,0))", { K30: false, K2: false, C30: false }],
  ["=ISREF(IF(TRUE,B2))", { K30: true, K2: true, C30: true }],
  ["=XLOOKUP(\"zz\",A1:A5,B1:C5,B1:B5)", { K30: "#VALUE!", K2: "200", C30: "#VALUE!" }],
  ["=SUM(INDEX(B1:C5,2,0))", { K30: 203, K2: 203, C30: 203 }],
  ["=INDEX(B1:C5,2,0)", { K30: "#VALUE!", K2: "#VALUE!", C30: 3 }],
];

function filled(sheet: Sheet, cells: Record<string, string | number>): Sheet {
  let next = sheet;
  for (const [name, value] of Object.entries(cells)) {
    const { row, col } = parseCellName(name)!;
    next = typeof value === "string" && value.startsWith("=") ? setCellInput(next, row, col, value) : setCellValue(next, row, col, value);
  }
  return next;
}

function value(formula: string, at: string) {
  const { row, col } = parseCellName(at)!;
  let workbook = mapSheet(newWorkbook(), 0, (sheet) => setCellInput(filled(sheet, CELLS), row, col, formula));
  workbook = renameSheet(addSheet(workbook), 1, "Data2");
  workbook = mapSheet(workbook, 1, (sheet) => filled(sheet, DATA2));
  const result = new Calc(workbook).value(0, row, col);
  return result instanceof CellError ? result.code : result;
}

function same(actual: unknown, expected: number | string | boolean) {
  if (typeof expected === "number" && typeof actual === "number") {
    const off = Math.abs(actual - expected);
    expect(off, `${actual} for ${expected}`).toBeLessThanOrEqual(1e-9 * Math.max(1, Math.abs(expected)));
  } else expect(actual).toBe(expected);
}

describe("a range read as one value, as the sample test's spreadsheet reads it", () => {
  it.each(CASES)("%s", (formula, places) => {
    for (const [at, expected] of Object.entries(places)) same(value(formula, at), expected);
  });
});
