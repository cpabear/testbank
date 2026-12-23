import { describe, expect, it } from "vitest";

import { parseCellName, parseRangeName, rangeName, rangeOf, columnName, columnIndex } from "./address";
import type { Range } from "./address";
import { Calc } from "./evaluate";
import { addTable } from "./filters";
import { changeDecimals, editText, formatGeneral, formatValue, FORMATS } from "./format";
import { isValidFormula, parseFormula, formulaText, relocateFormula, shiftFormula, referencesIn, slipError } from "./formula";
import { FUNCTIONS, FUNCTION_NAMES, lacksArguments } from "./functions";
import { parseInput, signedFormula } from "./input";
import { CellError } from "./values";
import type { Scalar } from "./values";
import {
  addSheet,
  applyBorders,
  borderAt,
  changeLines,
  clearRange,
  copyRange,
  currentRegion,
  fillBackTarget,
  fillDownTarget,
  fillRange,
  fillSeries,
  fillWithin,
  findCells,
  getCell,
  hasHeaderRow,
  inputText,
  mapSheet,
  mergeRange,
  newWorkbook,
  pasteClip,
  pasteText,
  removeDuplicates,
  renameSheet,
  replaceInCells,
  setCellInput,
  setHidden,
  setStyle,
  shiftCells,
  sortRange,
  unmergeRange,
} from "./workbook";
import type { SeriesOptions, Workbook } from "./workbook";
import {
  activeCell,
  activeSheet,
  advance,
  change,
  deleteSheet,
  insertSheet,
  keyTarget,
  move,
  newSession,
  redo,
  select,
  selectedRange,
  undo,
} from "./session";

// ---- Helpers ------------------------------------------------------------

function at(name: string) {
  return parseCellName(name)!;
}

/** A one-sheet workbook from entries typed into named cells. */
function book(entries: Record<string, string>, base: Workbook = newWorkbook(), sheet = 0): Workbook {
  let workbook = base;
  for (const [name, text] of Object.entries(entries)) {
    const { row, col } = at(name);
    workbook = mapSheet(workbook, sheet, (s) => setCellInput(s, row, col, text));
  }
  return workbook;
}

function plain(value: Scalar) {
  return value instanceof CellError ? value.code : value;
}

function read(workbook: Workbook, name: string, sheet = 0) {
  const { row, col } = at(name);
  return plain(new Calc(workbook).value(sheet, row, col));
}

/** The value of one formula, optionally over some cells. */
function calc(formula: string, entries: Record<string, string> = {}) {
  return read(book({ ...entries, T200: formula }), "T200");
}

function formula(workbook: Workbook, name: string, sheet = 0) {
  const { row, col } = at(name);
  return getCell(workbook.sheets[sheet], row, col)?.formula;
}

function shown(value: Scalar, code?: string) {
  return formatValue(value, code)?.text;
}

const narrow = (text: string) => text.length <= 8;

// ---- Addresses ----------------------------------------------------------

describe("addresses", () => {
  it("names columns past Z", () => {
    expect(columnName(0)).toBe("A");
    expect(columnName(25)).toBe("Z");
    expect(columnName(26)).toBe("AA");
    expect(columnName(701)).toBe("ZZ");
    expect(columnIndex("AA")).toBe(26);
    expect(columnIndex("zz")).toBe(701);
  });

  it("reads cells and ranges", () => {
    expect(parseCellName("$b$3")).toEqual({ row: 2, col: 1 });
    expect(parseCellName("B0")).toBeNull();
    expect(parseRangeName("C5:A1")).toEqual({ top: 0, left: 0, bottom: 4, right: 2 });
    expect(rangeName({ top: 0, left: 0, bottom: 4, right: 2 })).toBe("A1:C5");
    expect(rangeName({ top: 1, left: 1, bottom: 1, right: 1 })).toBe("B2");
  });
});

// ---- Formulas -----------------------------------------------------------

describe("the formula language", () => {
  it("follows the usual order of operations", () => {
    expect(calc("=1+2*3")).toBe(7);
    expect(calc("=(1+2)*3")).toBe(9);
    expect(calc("=2^3^2")).toBe(64);
    expect(calc("=-2^2")).toBe(4);
    expect(calc("=10%*50")).toBe(5);
    expect(calc("=1+2&3")).toBe("33");
    expect(calc("=2*3=6")).toBe(true);
  });

  it("joins and compares", () => {
    expect(calc('="a"&"b"&1')).toBe("ab1");
    expect(calc('="apple"<"Banana"')).toBe(true);
    expect(calc('=1<"a"')).toBe(true);
    expect(calc('="A"="a"')).toBe(true);
    expect(calc("=1<>2")).toBe(true);
    expect(calc("=A1=0")).toBe(true);
    expect(calc('=A1=""')).toBe(true);
  });

  it("reads text as numbers where a number is needed", () => {
    expect(calc('="3"+1')).toBe(4);
    expect(calc("=TRUE+1")).toBe(2);
    expect(calc('="50%"*2')).toBe(1);
    expect(calc('="abc"+1')).toBe("#VALUE!");
  });

  it("gives the standard errors", () => {
    expect(calc("=5/0")).toBe("#DIV/0!");
    expect(calc("=SQRT(-1)")).toBe("#NUM!");
    expect(calc("=NOSUCH(1)")).toBe("#NAME?");
    expect(calc("=bogus")).toBe("#NAME?");
    expect(calc("=NA()")).toBe("#N/A");
    expect(calc("=Sheet9!A1")).toBe("#REF!");
    expect(calc("=1+#N/A")).toBe("#N/A");
    expect(calc("=10^400")).toBe("#NUM!");
  });

  it("follows references", () => {
    const cells = { A1: "5", A2: "7", A3: "x", B1: "=A1*2", B2: "=$A$2+B1" };
    expect(calc("=B2", cells)).toBe(17);
    expect(calc("=SUM(A1:A3)", cells)).toBe(12);
    expect(calc("=SUM(A:A)", cells)).toBe(12);
    expect(calc("=SUM(1:1)", cells)).toBe(15);
    expect(calc("=A9", cells)).toBe(0);
    expect(calc("=A3", cells)).toBe("x");
  });

  it("reads other sheets, quoted names included", () => {
    let workbook = addSheet(book({ A1: "=Sheet2!B2+1", A2: "='My Data'!B2" }));
    workbook = addSheet(workbook);
    workbook = renameSheet(workbook, 2, "My Data");
    workbook = book({ B2: "10" }, workbook, 1);
    workbook = book({ B2: "20" }, workbook, 2);
    expect(read(workbook, "A1")).toBe(11);
    expect(read(workbook, "A2")).toBe(20);
  });

  it("works a formula that includes its own cell out 1,000 times, as the exam does", () => {
    // Seen in the exam: =D1+1 typed into an empty D1 gives 1000.
    expect(read(book({ D1: "=D1+1" }), "D1")).toBe(1000);
    expect(read(book({ A1: "=A1" }), "A1")).toBe(0);
    // A total that takes in its own cell, and what uses it.
    const total = book({ A1: "10", A2: "20", A3: "30", A4: "=SUM(A1:A4)", B1: "=A4/2", A5: "=SUM(A1:A3)" });
    expect(["A4", "B1", "A5"].map((name) => read(total, name))).toEqual([60000, 30000, 60]);
    // It stops early once nothing changes by as much as 0.01.
    expect(read(book({ A1: "10", A2: "20", A3: "=AVERAGE(A1:A3)" }), "A3")).toBe(15);
    expect(read(book({ A1: "100", A2: "=10%*(A1-A3)", A3: "=20%*(A1-A2)" }), "A3")).toBeCloseTo(18.367, 2);
    // The first round is compared with 0, so a small enough step is taken only once.
    expect(["=A1+0.001", "=A1+0.01", "=A1/2+0.004"].map((formula) => read(book({ A1: formula }), "A1"))).toEqual([0.001, expect.closeTo(0.03), 0.004]);
    // Errors stay, and growth without end is #NUM!.
    expect(read(book({ A1: "=1/A1" }), "A1")).toBe("#DIV/0!");
    expect(read(book({ A1: "1", A2: "=SUM(A1:A3)", A3: "=SUM(A1:A3)*9" }), "A2")).toBe("#NUM!");
  });

  it("gives a loop the same values whichever cell is asked for first", () => {
    const loops: Record<string, string>[] = [
      { A1: "=B1+1", B1: "=A1+1" },
      { A1: "=C3+1", B2: "=A1+D4", C3: "=B2+1", D4: "2", E5: "=C3*2" },
      // Two loops that share a cell, and one that only leans on another.
      { A1: "=B1+1", B1: "=A1+C1", C1: "=B1/4", D1: "=D1+A1/1000" },
      // Cells that come into the loop only once a condition turns.
      { A1: "=IF(B1>5,C1,0)", B1: "=A1+B1+1", C1: "=D1+1", D1: "=A1*0.5" },
      { A1: "=A2+1", A2: "=IF(A1>3,A3,A1)", A3: "=A4", A4: "=IF(A2>9,A1,B1)", B1: "7" },
    ];
    for (const entries of loops) {
      const workbook = book(entries);
      const names = Object.keys(entries);
      const all = names.map((first) => {
        const calc = new Calc(workbook);
        calc.value(0, at(first).row, at(first).col);
        return names.map((name) => plain(calc.value(0, at(name).row, at(name).col)));
      });
      for (const values of all) expect(values).toEqual(all[0]);
    }
    expect(["A1", "B1"].map((name) => read(book(loops[0]), name))).toEqual([1999, 2000]);
  });

  it("picks the cell on its own row from a column", () => {
    const workbook = book({ A1: "1", A2: "2", A3: "3", C2: "=A1:A3*10", C9: "=A1:A3" });
    expect(read(workbook, "C2")).toBe(20);
    expect(read(workbook, "C9")).toBe("#VALUE!");
  });

  it("writes formulas back out in a settled spelling", () => {
    expect(formulaText(parseFormula("sum( a1:b2 , 3 )*-(2+ x)"))).toBe("SUM(A1:B2,3)*-(2+x)");
    expect(formulaText(parseFormula("'It''s'!$A1&\"q\"\"q\""))).toBe("'It''s'!$A1&\"q\"\"q\"");
    expect(formulaText(parseFormula("IF(A1,,2)"))).toBe("IF(A1,,2)");
    expect(formulaText(parseFormula("LOG10(100)+A1B"))).toBe("LOG10(100)+A1B");
  });

  it("rejects what it cannot read", () => {
    expect(isValidFormula("1+")).toBe(false);
    expect(isValidFormula("SUM(1,2")).toBe(false);
    expect(isValidFormula("1 2")).toBe(false);
    expect(isValidFormula("A1:")).toBe(false);
    expect(isValidFormula("SUM(A1:A2)")).toBe(true);
  });

  it("shifts relative references and keeps absolute ones", () => {
    const size = { rows: 200, cols: 20 };
    expect(shiftFormula("A1+$A1+A$1+$A$1", 1, 1, size)).toBe("B2+$A2+B$1+$A$1");
    expect(shiftFormula("SUM(A1:B2)", 2, 0, size)).toBe("SUM(A3:B4)");
    expect(shiftFormula("A1", -1, 0, size)).toBe("#REF!");
    expect(shiftFormula("SUM(B:B)", 0, 1, size)).toBe("SUM(C:C)");
  });

  it("finds the references in a formula being typed", () => {
    const found = referencesIn("SUM(A1:B2)+C3*");
    expect(found.map((item) => item.token.text)).toEqual(["A1:B2", "C3"]);
    expect(found[0].token.start).toBe(4);
  });
});

// ---- Functions ----------------------------------------------------------

describe("functions", () => {
  const cells = { A1: "1", A2: "2", A3: "3", A4: "4", A5: "text", A6: "TRUE", B1: "10", B2: "20", B3: "30", B4: "40" };

  it("every function has a description and a category", () => {
    expect(FUNCTION_NAMES.length).toBeGreaterThan(180);
    for (const name of FUNCTION_NAMES) {
      const spec = FUNCTIONS[name];
      expect(spec.about.length, name).toBeGreaterThan(5);
      expect(spec.syntax.startsWith(`${name}(`), name).toBe(true);
      expect(spec.min, name).toBeLessThanOrEqual(spec.max);
    }
  });

  it("knows a function left with empty brackets that needs something in them", () => {
    const lacks = (text: string) => lacksArguments(parseFormula(text));
    expect(["SUM()", "1+SUM()", "ROUND(SUM(),2)", "-(ABS())", "IF()"].map(lacks)).toEqual([true, true, true, true, true]);
    expect(["TODAY()", "SUM(A1)", "PI()*2", "SUM(,)", "ROW()", "NOPE()"].map(lacks)).toEqual([false, false, false, false, false, false]);
  });

  it("adds and counts", () => {
    expect(calc("=SUM(A1:A6)", cells)).toBe(10);
    expect(calc('=SUM(1,"2",TRUE)', cells)).toBe(4);
    // Text given straight to SUM that is not a number is left out, as in the exam.
    expect(calc('=SUM(A1:A4,"x")', cells)).toBe(10);
    expect(calc('=SUM("x")', cells)).toBe(0);
    expect(calc("=AVERAGE(A1:A6)", cells)).toBe(2.5);
    expect(calc("=COUNT(A1:A6)", cells)).toBe(4);
    expect(calc("=COUNTA(A1:A7)", cells)).toBe(6);
    expect(calc("=COUNTBLANK(A1:A8)", cells)).toBe(2);
    expect(calc("=MAX(A1:B4)", cells)).toBe(40);
    expect(calc("=MIN(A1:B4)", cells)).toBe(1);
    expect(calc("=PRODUCT(A1:A4)", cells)).toBe(24);
    expect(calc("=SUMPRODUCT(A1:A4,B1:B4)", cells)).toBe(300);
    expect(calc("=AVERAGE(C1:C3)", cells)).toBe("#DIV/0!");
    expect(calc("=SUM()", cells)).toBe("#VALUE!");
  });

  // The answers of the exam's spreadsheet over the same cells.
  it.each<[string, Scalar | string]>([
    ["=SUM(A1:A5)", 527],
    ["=SUM(A2)", -500],
    ["=SUM(A1,A2)", 500],
    ["=A1+A2", 500],
    ["=SUMSQ(A1:A5)", 1250449],
    ["=MEDIAN(A1:A5)", 13.5],
    ["=SMALL(A1:A5,1)", -500],
    ["=SUMPRODUCT(A1:A5,B1:B5)", 88],
    ['=SUMIF(C1:C5,"x",A1:A5)', 507],
    ['=SUMIF(A1:A5,">0")', 1027],
    ['=SUMIFS(A1:A5,C1:C5,"x")', 507],
    ['=AVERAGEIF(C1:C5,"x",A1:A5)', 169],
    ['=COUNTIF(A1:A5,"<0")', 1],
    ["=COUNTIF(A1:A5,7)", 1],
    // These pass over it.
    ["=COUNT(A1:A5)", 2],
    ["=AVERAGE(A1:A5)", 510],
    ["=MIN(A1:A5)", 20],
    ["=MAX(A4)", 0],
    ["=PRODUCT(A1:A5)", 20000],
    ["=PRODUCT(A2)", 0],
    ["=SUBTOTAL(9,A1:A5)", 1020],
    ["=SUBTOTAL(109,A1:A5)", 1020],
    ["=AGGREGATE(9,4,A1:A5)", 1020],
    ["=ISTEXT(A2)", true],
    ["=VALUE(A2)", "#VALUE!"],
    // An array's text does not count, only that of cells.
    ['=SUM({"6",1})', 1],
  ])("counts numbers held as text as the exam does: %s", (formula, expected) => {
    const kept = { A1: "1000", A2: "'(500)", A3: "20", A4: "'7", A5: "abc", B1: "1", B2: "2", B3: "3", B4: "4", B5: "5" };
    expect(calc(formula, { ...kept, C1: "x", C2: "x", C3: "y", C4: "x", C5: "y" })).toBe(expected);
  });

  it("takes only text that stands for a number into a total", () => {
    const total = (text: string) => calc("=SUM(A1,0)", { A1: `'${text}` });
    expect(["$500", "1,234", "5%", "(5%)", " 7 ", "-1,234", "1e3", "- 7"].map(total)).toEqual([500, 1234, 0.05, -0.05, 7, -1234, 1000, -7]);
    expect(["abc", "TRUE", "10:30", "(-5)", "5 years", "Item 5", "1,23", "#N/A"].map(total)).toEqual([0, 0, 0, 0, 0, 0, 0, 0]);
    expect(calc('=COUNTIF(A1:A2,0)', { A1: '=""', A2: "0" })).toBe(1);
  });

  // Which cells the exam's spreadsheet picks for each condition, one digit a cell.
  describe("conditions, as the exam's spreadsheet has them", () => {
    const KINDS = [undefined, '=""', "0", "5", "-3", "TRUE", "FALSE", "abc", "zoo", "B12", "'7", "'(500)", "'TRUE", "=NA()", "' ", "Total 2020", "'10:30"];
    const entries: Record<string, string> = {};
    KINDS.forEach((text, index) => {
      if (text !== undefined) entries[`A${index + 1}`] = text;
      entries[`B${index + 1}`] = "1";
    });
    const picks = (name: string, test: string) =>
      KINDS.map((_, index) => {
        const [cell, one] = [`A${index + 1}`, `B${index + 1}`];
        const args = name.startsWith("COUNT") ? `${cell},${test}` : name === "SUMIF" ? `${cell},${test},${one}` : `${one},${cell},${test}`;
        return calc(`=${name}(${args})`, entries);
      }).join("");

    it.each([
      ['">0"', "00010101111010011"],
      ['">=0"', "00110111111010011"],
      ['"<0"', "00001000000100000"],
      ['"=0"', "00100010000000000"],
      ['">5"', "00000001111010010"],
      ['"<5"', "00101110000100001"],
      ["5", "00010000000000000"],
      ['">abc"', "00000110110010010"],
      ['"<abc"', "11111000001100101"],
      ['"abc"', "00000001000000000"],
      ['"TRUE"', "00000100000010000"],
      ['"<TRUE"', "11111011011100111"],
      ['">"', "00000000000000000"],
      ['""', "11000000000000000"],
    ])("%s", (test, expected) => {
      for (const name of ["COUNTIF", "COUNTIFS", "SUMIF", "SUMIFS"]) expect(picks(name, test), name).toBe(expected);
    });

    it("reads some conditions more loosely in COUNTIF", () => {
      const both = (test: string) => [picks("COUNTIF", test), picks("COUNTIFS", test), picks("SUMIF", test)];
      const alike = (loose: string, strict: string) => [loose, strict, strict];
      expect(both('"<>0"')).toEqual(alike("11011101111111111", "11011101111110111"));
      expect(both('"="')).toEqual(alike("11000000000000000", "10000000000000000"));
      expect(both('"<>"')).toEqual(alike("00111111111111111", "00111111111110011"));
      expect(both('"<(500)"')).toEqual(alike("11000000000000100", "00000000000000000"));
      expect(["$5", "(5)"].map((test) => calc(`=COUNTIF(A1:A2,"${test}")`, { A1: "5", A2: "-5" }))).toEqual([0, 0]);
      expect(["$5", "(5)"].map((test) => calc(`=COUNTIFS(A1:A2,"${test}")`, { A1: "5", A2: "-5" }))).toEqual([1, 1]);
    });

    it("counts a heading inside the range, and takes an empty condition for 0", () => {
      const sheet = { A1: "Amount", A2: "100", A3: "250", A4: "-40", A5: "0", B1: "1", B2: "2", B3: "3", B4: "4", B5: "5" };
      expect(calc('=COUNTIF(A1:A5,">0")', sheet)).toBe(3);
      expect(calc('=SUMIF(A1:A5,">0")', sheet)).toBe(350);
      expect(calc('=SUMIF(A1:A5,">0",B1:B5)', sheet)).toBe(6);
      expect(calc('=AVERAGEIF(A1:A5,">0",B1:B5)', sheet)).toBe(2);
      expect(calc('=COUNTIF(A2:A5,">0")', sheet)).toBe(2);
      expect(calc("=COUNTIF(A1:A5,C1)", sheet)).toBe(1);
      expect(calc("=SUMIFS(B1:B5,A1:A5,C1)", sheet)).toBe(5);
    });
  });

  it("applies conditions", () => {
    expect(calc('=COUNTIF(A1:A4,">2")', cells)).toBe(2);
    expect(calc("=COUNTIF(A1:A4,2)", cells)).toBe(1);
    // The word "text", and TRUE, as in the exam.
    expect(calc('=COUNTIF(A1:A6,"t*")', cells)).toBe(2);
    expect(calc('=SUMIF(A1:A4,">=2",B1:B4)', cells)).toBe(90);
    expect(calc('=SUMIF(A1:A4,"<>2")', cells)).toBe(8);
    expect(calc('=SUMIFS(B1:B4,A1:A4,">1",A1:A4,"<4")', cells)).toBe(50);
    expect(calc('=AVERAGEIF(A1:A4,">2",B1:B4)', cells)).toBe(35);
    expect(calc('=COUNTIFS(A1:A4,">1",B1:B4,"<40")', cells)).toBe(2);
    expect(calc('=MAXIFS(B1:B4,A1:A4,"<3")', cells)).toBe(20);
  });

  it("rounds the way a person would", () => {
    expect(calc("=ROUND(2.5,0)")).toBe(3);
    expect(calc("=ROUND(-2.5,0)")).toBe(-3);
    expect(calc("=ROUND(1.005,2)")).toBe(1.01);
    expect(calc("=ROUND(1234.567,-2)")).toBe(1200);
    expect(calc("=ROUNDUP(1.1,0)")).toBe(2);
    expect(calc("=ROUNDUP(-1.1,0)")).toBe(-2);
    expect(calc("=ROUNDDOWN(-1.9,0)")).toBe(-1);
    expect(calc("=ROUNDDOWN(1.19,1)")).toBe(1.1);
    expect(calc("=INT(-1.5)")).toBe(-2);
    expect(calc("=TRUNC(-1.5)")).toBe(-1);
    expect(calc("=MOD(-3,2)")).toBe(1);
    expect(calc("=MOD(5.5,2)")).toBe(1.5);
    expect(calc("=CEILING(2.1,0.5)")).toBe(2.5);
    // Two negatives round away from zero with CEILING and toward it with FLOOR; one does as it is named.
    expect(calc("=CEILING(-2.1,-1)")).toBe(-3);
    expect(calc("=FLOOR(-2.1,-1)")).toBe(-2);
    expect(calc("=CEILING(-2.5,1)")).toBe(-2);
    expect(calc("=FLOOR(-2.5,1)")).toBe(-3);
    expect(calc("=CEILING(5,-1)")).toBe("#NUM!");
    expect(calc("=FLOOR(2.9,0.5)")).toBe(2.5);
    expect(calc("=MROUND(7,5)")).toBe(5);
    expect(calc("=ABS(-3)+SIGN(-9)+POWER(2,10)")).toBe(1026);
  });

  it("decides", () => {
    expect(calc('=IF(1>2,"a","b")')).toBe("b");
    expect(calc("=IF(TRUE,5)")).toBe(5);
    expect(calc("=IF(FALSE,5)")).toBe(false);
    expect(calc('=IFERROR(1/0,"none")')).toBe("none");
    expect(calc("=IFERROR(4/2,0)")).toBe(2);
    expect(calc('=IFNA(VLOOKUP(9,A1:B4,2,FALSE),"missing")', cells)).toBe("missing");
    expect(calc("=AND(TRUE,1,2>1)")).toBe(true);
    expect(calc("=OR(FALSE,0)")).toBe(false);
    expect(calc("=NOT(TRUE)")).toBe(false);
    expect(calc('=IFS(1>2,"a",2>1,"b")')).toBe("b");
    expect(calc('=SWITCH(2,1,"one",2,"two","other")')).toBe("two");
    expect(calc('=SWITCH(9,1,"one","other")')).toBe("other");
    expect(calc("=IF(A1=1,B1,1/0)", cells)).toBe(10);
  });

  it("looks things up", () => {
    expect(calc("=VLOOKUP(3,A1:B4,2,FALSE)", cells)).toBe(30);
    expect(calc("=VLOOKUP(3.5,A1:B4,2)", cells)).toBe(30);
    expect(calc("=VLOOKUP(0,A1:B4,2)", cells)).toBe("#N/A");
    expect(calc("=VLOOKUP(3,A1:B4,3,FALSE)", cells)).toBe("#REF!");
    expect(calc("=HLOOKUP(1,A1:B4,3,FALSE)", cells)).toBe(3);
    expect(calc("=INDEX(B1:B4,2)", cells)).toBe(20);
    expect(calc("=INDEX(A1:B4,4,2)", cells)).toBe(40);
    expect(calc("=SUM(INDEX(A1:B4,0,2))", cells)).toBe(100);
    expect(calc("=MATCH(30,B1:B4,0)", cells)).toBe(3);
    expect(calc("=MATCH(35,B1:B4)", cells)).toBe(3);
    expect(calc("=INDEX(A1:A4,MATCH(40,B1:B4,0))", cells)).toBe(4);
    expect(calc('=XLOOKUP(20,B1:B4,A1:A4,"no")', cells)).toBe(2);
    expect(calc('=XLOOKUP(21,B1:B4,A1:A4,"no")', cells)).toBe("no");
    expect(calc('=CHOOSE(2,"a","b","c")')).toBe("b");
    expect(calc("=ROW(B7)+COLUMN(B7)")).toBe(9);
    expect(calc("=ROWS(A1:B4)*COLUMNS(A1:B4)")).toBe(8);
    expect(calc("=SUM(OFFSET(A1,1,1,2,1))", cells)).toBe(50);
    expect(calc('=INDIRECT("B"&2)', cells)).toBe(20);
  });

  it("handles text", () => {
    expect(calc('=LEFT("hello",2)&RIGHT("hello",3)&MID("hello",2,2)')).toBe("helloel");
    expect(calc('=LEN("hello")')).toBe(5);
    expect(calc('=UPPER("a")&LOWER("B")&PROPER("jOHN o\'neil")')).toBe("AbJohn O'Neil");
    expect(calc('=TRIM("  a   b  ")')).toBe("a b");
    expect(calc('=CONCATENATE("a",1,TRUE)')).toBe("a1TRUE");
    expect(calc('=TEXTJOIN(", ",TRUE,A1:A3,"")', cells)).toBe("1, 2, 3");
    expect(calc('=FIND("l","hello")')).toBe(3);
    expect(calc('=FIND("L","hello")')).toBe("#VALUE!");
    expect(calc('=SEARCH("L?O","hello")')).toBe(3);
    expect(calc('=SUBSTITUTE("a-b-c","-","+")')).toBe("a+b+c");
    expect(calc('=SUBSTITUTE("a-b-c","-","+",2)')).toBe("a-b+c");
    expect(calc('=REPLACE("abcdef",2,3,"X")')).toBe("aXef");
    expect(calc('=REPT("ab",3)')).toBe("ababab");
    expect(calc('=EXACT("a","A")')).toBe(false);
    expect(calc('=VALUE("1,234.5")')).toBe(1234.5);
    expect(calc('=TEXT(1234.5,"#,##0.00")')).toBe("1,234.50");
    expect(calc('=TEXT(0.25,"0%")')).toBe("25%");
    expect(calc('=TEXT(DATE(2024,1,15),"mmmm d, yyyy")')).toBe("January 15, 2024");
    expect(calc("=FIXED(1234.567,1)")).toBe("1,234.6");
    expect(calc("=DOLLAR(-1234.567)")).toBe("($1,234.57)");
  });

  it("works with dates", () => {
    expect(calc("=DATE(2024,1,1)")).toBe(45292);
    expect(calc("=DATE(2024,13,1)")).toBe(45658);
    expect(calc("=YEAR(45292)*10000+MONTH(45292)*100+DAY(45292)")).toBe(20240101);
    expect(calc("=EDATE(DATE(2024,1,31),1)=DATE(2024,2,29)")).toBe(true);
    expect(calc("=EOMONTH(DATE(2024,1,15),1)=DATE(2024,2,29)")).toBe(true);
    expect(calc("=DAYS(DATE(2024,3,1),DATE(2024,2,1))")).toBe(29);
    expect(calc("=DAYS360(DATE(2024,1,1),DATE(2024,12,31))")).toBe(360);
    expect(calc("=DAYS360(DATE(2024,1,30),DATE(2024,2,1))")).toBe(1);
    expect(calc("=WEEKDAY(DATE(2024,1,1))")).toBe(2);
    expect(calc("=WEEKDAY(DATE(2024,1,1),2)")).toBe(1);
    expect(calc('=DATEDIF(DATE(2020,1,15),DATE(2024,3,10),"Y")')).toBe(4);
    expect(calc('=DATEDIF(DATE(2020,1,15),DATE(2024,3,10),"M")')).toBe(49);
    expect(calc('=DATEDIF(DATE(2020,1,15),DATE(2024,3,10),"YM")')).toBe(1);
    expect(calc("=YEARFRAC(DATE(2024,1,1),DATE(2024,7,1))")).toBe(0.5);
    expect(calc("=HOUR(0.75)*100+MINUTE(0.75)")).toBe(1800);
    expect(calc("=TIME(12,30,0)")).toBeCloseTo(0.5208333, 6);
    expect(calc("=NETWORKDAYS(DATE(2024,1,1),DATE(2024,1,7))")).toBe(5);
    expect(calc("=WORKDAY(DATE(2024,1,5),1)=DATE(2024,1,8)")).toBe(true);
    expect(calc('="1/2/2024"+1')).toBe(45294);
    expect(calc('=DATEVALUE("1/2/2024")')).toBe(45293);
  });

  it("does the time value of money", () => {
    expect(calc("=PMT(0.05/12,60,10000)")).toBeCloseTo(-188.7123, 3);
    expect(calc("=PMT(0,10,1000)")).toBe(-100);
    // No periods is a division by zero, as in the exam.
    expect(calc("=PMT(0.05,0,100)")).toBe("#DIV/0!");
    expect(calc("=PMT(0,0,100)")).toBe("#DIV/0!");
    expect(calc("=PV(0.05,10,-100)")).toBeCloseTo(772.1735, 3);
    expect(calc("=PV(0.08,5,0,-1000)")).toBeCloseTo(680.5832, 3);
    expect(calc("=FV(0.05,10,-100)")).toBeCloseTo(1257.7893, 3);
    expect(calc("=FV(0.05,10,-100,0,1)")).toBeCloseTo(1320.6787, 3);
    expect(calc("=NPER(0.05,-100,1000)")).toBeCloseTo(14.2067, 3);
    expect(calc("=RATE(60,-188.7123,10000)*12")).toBeCloseTo(0.05, 5);
    expect(calc("=NPV(0.1,100,200,300)")).toBeCloseTo(481.5928, 3);
    expect(calc("=IPMT(0.05/12,1,60,10000)")).toBeCloseTo(-41.6667, 3);
    expect(calc("=PPMT(0.05/12,1,60,10000)")).toBeCloseTo(-147.0457, 3);
    expect(calc("=CUMIPMT(0.05/12,60,10000,1,12,0)")).toBeCloseTo(-458.9955, 3);
    expect(calc("=CUMPRINC(0.05/12,60,10000,1,12,0)")).toBeCloseTo(-1805.5522, 3);
    expect(calc("=EFFECT(0.12,12)")).toBeCloseTo(0.126825, 6);
    expect(calc("=NOMINAL(0.126825,12)")).toBeCloseTo(0.12, 6);
  });

  it("finds rates of return", () => {
    const flows = { A1: "-1000", A2: "300", A3: "400", A4: "500", B1: "1/1/2024", B2: "1/1/2025", B3: "1/1/2026", B4: "1/1/2027" };
    expect(calc("=IRR(A1:A4)", flows)).toBeCloseTo(0.088963, 5);
    expect(calc("=NPV(IRR(A1:A4),A2:A4)+A1", flows)).toBeCloseTo(0, 6);
    expect(calc("=MIRR(A1:A4,0.1,0.12)", flows)).toBeCloseTo(0.098157, 5);
    expect(calc("=XNPV(0.1,A1:A4,B1:B4)", flows)).toBeCloseTo(-21.3, 0);
    expect(calc("=XNPV(XIRR(A1:A4,B1:B4),A1:A4,B1:B4)", flows)).toBeCloseTo(0, 5);
    expect(calc("=IRR(A2:A4)", flows)).toBe("#NUM!");
  });

  it("depreciates", () => {
    expect(calc("=SLN(10000,1000,5)")).toBe(1800);
    expect(calc("=SYD(10000,1000,5,1)")).toBe(3000);
    expect(calc("=SYD(10000,1000,5,5)")).toBe(600);
    expect(calc("=DDB(10000,1000,5,1)")).toBe(4000);
    expect(calc("=DDB(10000,1000,5,2)")).toBe(2400);
    expect(calc("=DDB(10000,1000,5,5)")).toBeCloseTo(296, 6);
    expect(calc("=DB(10000,1000,5,1)")).toBeCloseTo(3690, 6);
    expect(calc("=DB(10000,1000,5,2)")).toBeCloseTo(2328.39, 2);
  });

  it("summarizes data", () => {
    expect(calc("=MEDIAN(A1:A4)", cells)).toBe(2.5);
    expect(calc("=MODE(1,2,2,3,3,3)")).toBe(3);
    expect(calc("=STDEV(A1:A4)", cells)).toBeCloseTo(1.290994, 6);
    expect(calc("=STDEV.P(A1:A4)", cells)).toBeCloseTo(1.118034, 6);
    expect(calc("=VAR(A1:A4)", cells)).toBeCloseTo(1.666667, 6);
    expect(calc("=LARGE(B1:B4,2)", cells)).toBe(30);
    expect(calc("=SMALL(B1:B4,2)", cells)).toBe(20);
    expect(calc("=RANK(30,B1:B4)", cells)).toBe(2);
    expect(calc("=PERCENTILE(A1:A4,0.5)", cells)).toBe(2.5);
    expect(calc("=QUARTILE(A1:A4,1)", cells)).toBe(1.75);
    expect(calc("=CORREL(A1:A4,B1:B4)", cells)).toBeCloseTo(1, 10);
    expect(calc("=SLOPE(B1:B4,A1:A4)", cells)).toBeCloseTo(10, 10);
    expect(calc("=INTERCEPT(B1:B4,A1:A4)", cells)).toBeCloseTo(0, 10);
    expect(calc("=FORECAST(5,B1:B4,A1:A4)", cells)).toBeCloseTo(50, 10);
    expect(calc("=SUBTOTAL(9,A1:A4)", cells)).toBe(10);
  });

  it("answers questions about values", () => {
    expect(calc("=ISBLANK(C9)", cells)).toBe(true);
    expect(calc("=ISBLANK(A1)", cells)).toBe(false);
    expect(calc("=ISNUMBER(A1)", cells)).toBe(true);
    expect(calc("=ISTEXT(A5)", cells)).toBe(true);
    expect(calc("=ISLOGICAL(A6)", cells)).toBe(true);
    expect(calc("=ISERROR(1/0)")).toBe(true);
    expect(calc("=ISERR(NA())")).toBe(false);
    expect(calc("=ISNA(NA())")).toBe(true);
    expect(calc("=ISEVEN(4)")).toBe(true);
    expect(calc("=ERROR.TYPE(1/0)")).toBe(2);
  });
});

// ---- Typed entries ------------------------------------------------------

describe("typed entries", () => {
  it("reads numbers in their common spellings", () => {
    expect(parseInput("42")).toEqual({ value: 42 });
    expect(parseInput("-5")).toEqual({ value: -5 });
    expect(parseInput("+5")).toEqual({ value: 5 });
    expect(parseInput("007")).toEqual({ value: 7 });
    expect(parseInput(".5")).toEqual({ value: 0.5 });
    expect(parseInput("5.")).toEqual({ value: 5 });
    expect(parseInput("1,234")).toEqual({ value: 1234, format: "#,##0" });
    expect(parseInput("1,234.50")).toEqual({ value: 1234.5, format: "#,##0.00" });
    expect(parseInput("1e5")).toEqual({ value: 100000, format: "0.00E+00" });
    expect(parseInput("1.5E-3")).toEqual({ value: 0.0015, format: "0.00E+00" });
  });

  it("reads percentages", () => {
    expect(parseInput("50%")).toEqual({ value: 0.5, format: "0%" });
    expect(parseInput("12.5%")).toEqual({ value: 0.125, format: "0.00%" });
    expect(parseInput("-5%")).toEqual({ value: -0.05, format: "0%" });
    expect(parseInput("+5%")).toEqual({ value: 0.05, format: "0%" });
    expect(parseInput("1,000%")).toEqual({ value: 10, format: "0%" });
    expect(parseInput(".5%")).toEqual({ value: 0.005, format: "0.00%" });
    expect(parseInput("-1,000%").value).toBe("-1,000%");
  });

  it("reads currency with bracketed negatives in black", () => {
    expect(parseInput("$1,234.50")).toEqual({ value: 1234.5, format: "$#,##0.00;($#,##0.00)" });
    expect(parseInput("$.5")).toEqual({ value: 0.5, format: "$#,##0.00;($#,##0.00)" });
    expect(parseInput("$5")).toEqual({ value: 5, format: "$#,##0;($#,##0)" });
    expect(parseInput("$ 5")).toEqual({ value: 5, format: "$#,##0;($#,##0)" });
    expect(parseInput("$1e3")).toEqual({ value: 1000, format: "$#,##0;($#,##0)" });
    expect(parseInput("$-5")).toEqual({ value: -5, format: "$#,##0;($#,##0)" });
    // $-1,234 shows as ($1,234), not in red.
    const typed = parseInput("$-1,234");
    expect(formatValue(typed.value as number, typed.format)).toEqual({ text: "($1,234)" });
    expect(parseInput("$(5)")).toEqual({ value: "$(5)" });
    expect(parseInput("5$")).toEqual({ value: "5$" });
  });

  it("reads brackets as negative, with no format", () => {
    expect(parseInput("(500)")).toEqual({ value: -500 });
    expect(parseInput("(-5)")).toEqual({ value: -5 });
    expect(parseInput("($500)")).toEqual({ value: -500 });
    expect(parseInput("(5%)")).toEqual({ value: -0.05 });
    expect(parseInput("((5))")).toEqual({ value: "((5))" });
  });

  it("keeps the thousands separators of a bracketed amount, as the exam does", () => {
    expect(parseInput("(1,234)")).toEqual({ value: -1234, format: "#,##0" });
    expect(parseInput("($1,234)")).toEqual({ value: -1234, format: "#,##0" });
    expect(parseInput("(1,234.50)")).toEqual({ value: -1234.5, format: "#,##0.00" });
    expect(formatValue(-1234, "#,##0")?.text).toBe("-1,234");
  });

  it("reads dates", () => {
    expect(parseInput("1/2/2024")).toEqual({ value: 45293, format: "m/d/yyyy" });
    expect(parseInput("1/2/24")).toEqual({ value: 45293, format: "m/d/yyyy" });
    expect(parseInput("1-2-2024")).toEqual({ value: 45293, format: "m/d/yyyy" });
    expect(parseInput("2024-01-02")).toEqual({ value: 45293, format: "m/d/yyyy" });
    expect(parseInput("2024/1/2")).toEqual({ value: 45293, format: "m/d/yyyy" });
    expect(parseInput("1/2/29").value).toBe(parseInput("1/2/2029").value);
    expect(parseInput("1/2/30").value).toBe(parseInput("1/2/1930").value);
    expect(parseInput("Jan 2026")).toEqual({ value: parseInput("1/1/2026").value, format: "mmm yyyy" });
    expect(parseInput("15-Mar-26")).toEqual({ value: parseInput("3/15/2026").value, format: "m/d/yyyy" });
    expect(parseInput("1-jan-99")).toEqual({ value: parseInput("1/1/1999").value, format: "m/d/yyyy" });
    expect(parseInput("31-Feb-26")).toEqual({ value: "31-Feb-26" });
  });

  it("reads a short month and day as an unformatted day of this year", () => {
    expect(parseInput("Jan 2", 2024)).toEqual({ value: 45293 });
    expect(parseInput("jan 2", 2024)).toEqual({ value: 45293 });
    // A number that cannot be a day is taken as the year.
    expect(parseInput("Feb 30", 2024)).toEqual({ value: parseInput("2/1/1930").value, format: "mmm yyyy" });
    expect(parseInput("Jan 45", 2024)).toEqual({ value: parseInput("1/1/1945").value, format: "mmm yyyy" });
  });

  it("reads times", () => {
    expect(parseInput("12:30").value).toBeCloseTo(0.5208333, 6);
    expect(parseInput("12:30").format).toBe("h:mm");
    expect(parseInput("1:5").value).toBeCloseTo(65 / 1440, 9);
    expect(parseInput("1:30:45").format).toBe("h:mm:ss");
    expect(parseInput("1:30 PM")).toEqual({ value: 0.5625, format: "h:mm" });
    expect(parseInput("12:30 PM").value).toBeCloseTo(0.5208333, 6);
    expect(parseInput("12:30:15 PM").format).toBe("h:mm:ss AM/PM");
    expect(parseInput("25:00").value).toBeCloseTo(25 / 24, 9);
    expect(parseInput("3/15/26 12:30").format).toBe("m/d/yyyy h:mm");
    expect(parseInput("3/15/26 1:30 PM")).toEqual({ value: "3/15/26 1:30 PM" });
  });

  it("reads logical values", () => {
    expect(parseInput("true")).toEqual({ value: true });
    expect(parseInput("FaLsE")).toEqual({ value: false });
  });

  it("leaves the rest as text", () => {
    for (const text of [
      "hello", "1-2", "12 apples", "1/2", "12/31", "1 1/2", "0 1/2", "1/2026", "2/30/2024", "31/12/2026",
      "2026/13/1", "Sept 5", "January 2", "Jan. 2", "Jan-2026", "2 Jan", "Jan 2, 2026", "25-Dec-2026",
      "1,2,3", "12,34", "1,00", "1 000", "yes", "#N/A",
    ]) {
      expect(parseInput(text)).toEqual({ value: text });
    }
    expect(parseInput("'123")).toEqual({ value: "123" });
    expect(parseInput("")).toEqual({ value: null });
  });

  it("takes a leading sign before something other than a number as a formula", () => {
    expect(signedFormula("-A1")).toBe(true);
    expect(signedFormula("+abc")).toBe(true);
    expect(signedFormula("-1/2")).toBe(true);
    expect(signedFormula("-500")).toBe(false);
    expect(signedFormula("-5%")).toBe(false);
    expect(signedFormula("abc")).toBe(false);
    const workbook = book({ A1: "4", B1: "-A1", C1: "-1/2", D1: "-hello world", E1: "-abc" });
    expect(formula(workbook, "B1")).toBe("-A1");
    expect(read(workbook, "B1")).toBe(-4);
    expect(read(workbook, "C1")).toBe(-0.5);
    expect(read(workbook, "D1")).toBe("#NAME?");
    expect(read(workbook, "E1")).toBe("#NAME?");
  });

  it("reads an entry after a sign as a formula even with a slip in it", () => {
    const typed = (cells: Record<string, string>) =>
      Object.entries(cells).reduce((now, [name, text]) => {
        const { row, col } = parseCellName(name)!;
        return mapSheet(now, 0, (sheet) => setCellInput(sheet, row, col, text, true));
      }, newWorkbook());
    const workbook = typed({ A1: "-1,234", B1: "-$1,234", C1: "-(1,234)", D1: "+1,234", E1: "-1,234.5" });
    expect(read(workbook, "A1")).toBe("#VALUE!");
    expect(read(workbook, "B1")).toBe("#NAME?");
    expect(read(workbook, "C1")).toBe("#VALUE!");
    expect(read(workbook, "E1")).toBe("#VALUE!");
    expect(inputText(getCell(workbook.sheets[0], 0, 0))).toBe("=-1,234");
    expect(read(workbook, "D1")).toBe("#VALUE!");
    expect(inputText(getCell(workbook.sheets[0], 0, 3))).toBe("=+1,234");
    // What the exam made of these, and some it would not take.
    const others = typed({ A1: "+1,000%", B1: "+$5", C1: "+$1,234", D1: "+a b", E1: "+1 2", F1: "-1 2", G1: "-Hello, world" });
    expect(["A1", "B1", "C1", "D1", "E1", "F1", "G1"].map((cell) => read(others, cell))).toEqual([
      "#VALUE!", "#NAME?", "#NAME?", "#NAME?", "#VALUE!", "#VALUE!", "#NAME?",
    ]);
    for (const text of ["+5x", "+ ", "+a:"]) expect(slipError(text)).toBeNull();
    // Pasted, a label with a plus sign stays as it is.
    expect(read(book({ A1: "+ Depreciation expense" }), "A1")).toBe("+ Depreciation expense");
    // A comma parts the arguments of a function, and one in quotes is text.
    expect(slipError('+ROUND(1,234)&"a, b" 5')).toBe("#VALUE!");
    expect(slipError("+SUM(1 2, 3)")).toBe("#VALUE!");
    // A formula typed with "=" is still checked before it is entered.
    expect(isValidFormula("-1,234")).toBe(false);
  });
});

// ---- Number formats -----------------------------------------------------

describe("number formats", () => {
  it("shows General numbers in up to eleven characters", () => {
    expect(formatGeneral(1234567.891)).toBe("1234567.891");
    expect(formatGeneral(1 / 3)).toBe("0.333333333");
    expect(formatGeneral(0.1 + 0.2)).toBe("0.3");
    expect(formatGeneral(-5)).toBe("-5");
    expect(formatGeneral(12345678901)).toBe("12345678901");
    expect(formatGeneral(123456789012345)).toBe("1.23457E+14");
    expect(formatGeneral(1e-10)).toBe("1E-10");
    expect(formatGeneral(0)).toBe("0");
  });

  it("fits General numbers to a narrow cell", () => {
    expect(formatGeneral(1 / 3, narrow)).toBe("0.333333");
    expect(formatGeneral(1234567.891, narrow)).toBe("1234568");
    expect(formatGeneral(123456789012345, narrow)).toBe("1.23E+14");
    expect(formatGeneral(0.000012345, narrow)).toBe("1.23E-05");
    expect(formatGeneral(0.0001234, narrow)).toBe("0.000123");
    expect(formatGeneral(123456789, narrow)).toBe("1.23E+08");
    expect(formatGeneral(123456789, (text) => text.length <= 3)).toBeNull();
  });

  it("applies digit placeholders", () => {
    expect(shown(1234.5, "0.00")).toBe("1234.50");
    expect(shown(1234567, "#,##0")).toBe("1,234,567");
    expect(shown(-1234.5, "#,##0.00")).toBe("-1,234.50");
    expect(shown(0.5, "#,##0.00")).toBe("0.50");
    expect(shown(1234.5, "$#,##0.00")).toBe("$1,234.50");
    expect(shown(0.256, "0%")).toBe("26%");
    expect(shown(0.256, "0.00%")).toBe("25.60%");
    expect(shown(1234.5, "0.00E+00")).toBe("1.23E+03");
    expect(shown(0.00012, "0.0E+00")).toBe("1.2E-04");
    expect(shown(123456789, "000-00-0000")).toBe("123-45-6789");
    expect(shown(5, "000")).toBe("005");
    expect(shown(1.5, "#.##")).toBe("1.5");
    expect(shown(1234567, "#,##0,")).toBe("1,235");
    expect(shown(2.675, "0.00")).toBe("2.68");
  });

  it("chooses a section by sign", () => {
    expect(shown(-5, "#,##0.00;(#,##0.00)")).toBe("(5.00)");
    expect(shown(5, "#,##0.00;(#,##0.00)")).toBe("5.00");
    expect(shown(0, '0;-0;"zero"')).toBe("zero");
    expect(formatValue(-5, "0;[Red]-0")?.color).toBe("#ff0000");
    expect(shown("note", '0;-0;0;"<"@">"')).toBe("<note>");
  });

  it("writes dates and times", () => {
    expect(shown(45293, "m/d/yyyy")).toBe("1/2/2024");
    expect(shown(45293, "mm/dd/yy")).toBe("01/02/24");
    expect(shown(45293, FORMATS.longDate)).toBe("Tuesday, January 02, 2024");
    expect(shown(45293, "d-mmm-yy")).toBe("2-Jan-24");
    expect(shown(0.5, FORMATS.time)).toBe("12:00:00 PM");
    expect(shown(0.5208333333, "h:mm")).toBe("12:30");
    expect(shown(0.75, "h:mm AM/PM")).toBe("6:00 PM");
    expect(shown(45293.75, "m/d/yyyy h:mm")).toBe("1/2/2024 18:00");
    expect(formatValue(-1, "m/d/yyyy")).toBeNull();
  });

  it("writes fractions", () => {
    expect(shown(1.5, "# ?/?")).toBe("1 1/2");
    expect(shown(0.25, "# ?/?")).toBe("1/4");
    expect(shown(0.5, "# ?/?")).toBe("1/2");
    expect(shown(-0.5, "# ?/?")).toBe("-1/2");
    expect(shown(-1.5, "# ?/?")).toBe("-1 1/2");
    expect(shown(0, "# ?/?")).toBe("0    ");
    expect(shown(0.999, "# ?/?")).toBe("1    ");
    expect(shown(0.25, "# ??/??")).toBe(" 1/4 ");
    expect(shown(1.25, "# ??/??")).toBe("1  1/4 ");
    expect(shown(1.5, "?/?")).toBe("3/2");
    expect(shown(3, "?/?")).toBe("3/1");
    expect(shown(2.5, "# ?/4")).toBe("2 2/4");
    expect(shown(0.5, "# ?/8")).toBe("4/8");
    expect(shown(0.75, "#,##0 ?/?")).toBe("3/4");
    expect(shown(1234.5, "#,##0 ?/?")).toBe("1,234 1/2");
    expect(shown(2, "# ?/?")).toBe("2    ");
    expect(shown(1.3125, "# ??/??")).toBe("1  5/16");
  });

  it("spreads accounting formats across the cell", () => {
    expect(formatValue(1234.5, FORMATS.accounting)?.spread).toEqual([" $", "1,234.50 "]);
    expect(formatValue(-1234.5, FORMATS.accounting)?.spread).toEqual([" $", "(1,234.50)"]);
    expect(formatValue(0, FORMATS.accounting)?.spread).toEqual([" $", "-   "]);
    expect(shown("abc", FORMATS.accounting)).toBe(" abc ");
  });

  it("shows other kinds of value as they are", () => {
    expect(shown(true)).toBe("TRUE");
    expect(shown(new CellError("#N/A"), "0.00")).toBe("#N/A");
    expect(shown("text", "0.00")).toBe("text");
    expect(shown(null, "0.00")).toBe("");
    expect(shown(12.5, "@")).toBe("12.5");
  });

  it("adds and removes decimal places", () => {
    expect(changeDecimals("0.00", 1)).toBe("0.000");
    expect(changeDecimals("0.0", -1)).toBe("0");
    expect(changeDecimals("0", -1)).toBe("0");
    expect(changeDecimals("0%", 1)).toBe("0.0%");
    expect(changeDecimals("$#,##0.00", -1)).toBe("$#,##0.0");
    expect(changeDecimals("0E+00", 1)).toBe("0.0E+00");
    expect(changeDecimals(undefined, 1, 1234.5)).toBe("0.00");
    expect(changeDecimals(undefined, -1, 1234.5)).toBe("0");
    expect(changeDecimals("m/d/yyyy", 1)).toBe("m/d/yyyy");
    expect(shown(1234.5, changeDecimals(FORMATS.accounting, 1))).toBe(" $1,234.500 ");
  });

  it("gives the editor something a person would type", () => {
    expect(editText(45293, "m/d/yyyy")).toBe("1/2/2024");
    expect(editText(0.5, "0%")).toBe("50%");
    expect(editText(0.1 + 0.2)).toBe("0.3");
    expect(editText(true)).toBe("TRUE");
    expect(editText(undefined)).toBe("");
  });
});

// ---- The workbook -------------------------------------------------------

describe("the workbook", () => {
  it("works out what was typed", () => {
    const workbook = book({ A1: "50%", A2: "=sum(a1:a1", A3: "'007", A4: "1/2/2024", A5: "=TODAY()" });
    const sheet = workbook.sheets[0];
    // The format typing gave is marked as such: the ribbon still says General.
    expect(getCell(sheet, 0, 0)).toEqual({ value: 0.5, style: { format: "0%", typedFormat: true } });
    expect(getCell(sheet, 1, 0)).toEqual({ formula: "SUM(A1:A1)" });
    expect(getCell(sheet, 2, 0)).toEqual({ value: "007" });
    expect(inputText(getCell(sheet, 2, 0))).toBe("'007");
    expect(inputText(getCell(sheet, 3, 0))).toBe("1/2/2024");
    expect(inputText(getCell(sheet, 1, 0))).toBe("=SUM(A1:A1)");
    // A formula that gives a date stays in General and still shows one.
    expect(getCell(sheet, 4, 0)).toEqual({ formula: "TODAY()" });
    expect(new Calc(workbook).format(0, 4, 0)).toBe("m/d/yyyy");
  });

  // Every result here was read off the exam's own spreadsheet.
  it("shows a date that a formula gives or hands on, and a number once it is worked with", () => {
    const cells: Record<string, string> = { A1: "1/2/2025", A2: "1/3/2025", B1: "8:30", B2: "1/2/2025 8:30", C1: "$5.00", C2: "x", C3: "=A1+30" };
    const formulas: [string, string][] = [
      ["=A1", "1/2/2025"], ["=(A1)", "1/2/2025"], ["=+A1", "1/2/2025"], ["=$A$1", "1/2/2025"], ["=D1", "1/2/2025"],
      ["=IF(C1>0,A1,0)", "1/2/2025"], ["=IF(C1<0,A1,C1)", "5"], ["=IF(1,DATE(2025,1,2))", "1/2/2025"], ["=IFERROR(A1,0)", "1/2/2025"], ["=IFERROR(1/0,A2)", "1/3/2025"],
      ["=INDEX(A1:A2,2)", "1/3/2025"], ["=VLOOKUP(A1,A1:B2,1,0)", "1/2/2025"], ["=XLOOKUP(5,C1:C1,A1:A1)", "1/2/2025"], ["=OFFSET(A1,1,0)", "1/3/2025"], ["=CHOOSE(1,A1,A2)", "1/2/2025"],
      ["=A1+1", "45660"], ["=A1-A2", "-1"], ["=MAX(A1:A2)", "45660"], ["=SUM(A1:A1)", "45659"], ["=IF(1,A1+0)", "45659"], ["=C3", "45689"], ["=C1", "5"],
      ["=B1", "12/30/1899 8:30:00"], ["=B2", "1/2/2025 8:30:00"], ["=TIME(13,5,0)", "12/30/1899 13:05:00"], ["=EDATE(A1,1)", "2/2/2025"],
      ["=DATEVALUE(\"1/2/2025\")", "45659"], ["=WORKDAY(A1,1)", "45660"], ["=DATE(2025,1,2)+1", "45660"],
    ];
    formulas.forEach(([formula], row) => (cells[`D${row + 1}`] = formula));
    const workbook = book(cells);
    const calc = new Calc(workbook);
    const shows = formulas.map(([formula], row) => [formula, formatValue(calc.value(0, row, 3), calc.format(0, row, 3))?.text]);
    expect(shows).toEqual(formulas);
    // Cells that lead back to themselves hold no date.
    expect(new Calc(book({ A1: "=B1", B1: "=A1" })).format(0, 0, 0)).toBeUndefined();
  });

  it("leaves what follows a plus sign as it is", () => {
    expect(["=+A1", "=++A1", '=+"a"', "=+TRUE", '=+A1&"x"', "=-+B1", '=IF(+A1="text",1,2)', "=SUM(+A1)"].map((formula) => read(book({ A1: "text", B1: "5", C1: formula }), "C1"))).toEqual(
      ["text", "text", "a", true, "textx", -5, 1, 0],
    );
  });

  // Read off the exam's own spreadsheet.
  it("takes an entry in a percent cell as written, by its own %", () => {
    const percent = { top: 0, left: 0, bottom: 0, right: 0 };
    const typed = (text: string) => {
      const sheet = setStyle(book({}).sheets[0], percent, { format: "0.00%" });
      const cell = getCell(setCellInput(sheet, 0, 0, text), 0, 0)!;
      expect(cell.style).toEqual({ format: "0.00%" });
      return cell.value;
    };
    expect(["5%", "5", ".5", "$5", "1,000", "1,234.5%"].map(typed)).toEqual([0.05, 5, 0.5, 5, 1000, 12.345]);
    expect(["1/2", "1/2%", "2 1/2%", "1/0", "12/x%"].map(typed)).toEqual([0.5, 0.5, 1, "1/0", "12/x%"]);
    expect(["5.5%%", "%", "5a%"].map(typed)).toEqual(["5.5%%", "%", "5a%"]);
  });

  it("keeps an amount typed in brackets as text in a cell with a format of its own", () => {
    const cell = (text: string, format: string | undefined, typed = true) => {
      const range = { top: 0, left: 0, bottom: 0, right: 0 };
      const sheet = setStyle(book({}).sheets[0], range, { format });
      return getCell(setCellInput(sheet, 0, 0, text, typed), 0, 0)!;
    };
    for (const format of ["0.00", "0", "#,##0", FORMATS.accounting, "0.00E+00", "m/d/yyyy", "0.00%"]) {
      for (const text of ["(500)", "($500)", "(1,234.50)", "(5%)", " (500) "]) {
        expect(cell(text, format).value, `${text} in ${format}`).toBe(text);
        expect(inputText(cell(text, format))).toBe(text);
      }
    }
    // Anywhere else, and pasted, it is a number.
    expect(cell("(500)", undefined).value).toBe(-500);
    expect(getCell(setCellInput(book({ A1: "$5" }).sheets[0], 0, 0, "(500)", true), 0, 0)?.value).toBe(-500);
    expect(cell("(500)", "0.00", false).value).toBe(-500);
    expect(["(5)", "(5%)"].map((text) => cell(text, "0.00%", false).value)).toEqual([-5, -0.05]);
    expect(["-500", "(500"].map((text) => cell(text, "0.00").value)).toEqual([-500, "(500"]);
    // Without a format of its own, the cell needs an apostrophe to hold it as text.
    expect(inputText({ value: "(500)" })).toBe("'(500)");
  });

  it("lets the next entry's format replace one that came from typing", () => {
    const after = (first: string, then: string) => {
      const cell = getCell(book({ A1: then }, book({ A1: first })).sheets[0], 0, 0)!;
      return formatValue(cell.value ?? null, cell.style?.format)?.text;
    };
    expect(["7%", "7.25%", ".5", "$5"].map((text) => after("5%", text))).toEqual(["7%", "7.25%", "50%", "$5"]);
    expect(["5.5", "5%", "1,234.56"].map((text) => after("1,000", text))).toEqual(["6", "5%", "1,234.56"]);
    expect(after("$5", "7.25")).toBe("$7");
  });

  it("keeps a cell's format when its value changes", () => {
    let workbook = book({ A1: "50%" });
    workbook = book({ A1: "25%" }, workbook);
    expect(getCell(workbook.sheets[0], 0, 0)).toEqual({ value: 0.25, style: { format: "0%", typedFormat: true } });
    workbook = book({ A1: "" }, workbook);
    expect(getCell(workbook.sheets[0], 0, 0)).toEqual({ style: { format: "0%", typedFormat: true } });
    workbook = mapSheet(workbook, 0, (s) => clearRange(s, { top: 0, left: 0, bottom: 0, right: 0 }, "all"));
    expect(getCell(workbook.sheets[0], 0, 0)).toBeUndefined();
  });

  it("rewrites formulas when rows are inserted and deleted", () => {
    let workbook = book({ A1: "1", A2: "2", A3: "3", C5: "=SUM(A1:A3)+A2", D1: "=A3" });
    workbook = changeLines(workbook, 0, "row", 1, 2);
    expect(formula(workbook, "C7")).toBe("SUM(A1:A5)+A4");
    expect(formula(workbook, "D1")).toBe("A5");
    expect(read(workbook, "C7")).toBe(8);
    expect(workbook.sheets[0].rows).toBe(202);
    workbook = changeLines(workbook, 0, "row", 1, -2);
    expect(formula(workbook, "C5")).toBe("SUM(A1:A3)+A2");
    workbook = changeLines(workbook, 0, "row", 1, -1);
    expect(formula(workbook, "C4")).toBe("SUM(A1:A2)+#REF!");
    expect(read(workbook, "C4")).toBe("#REF!");
    expect(read(workbook, "D1")).toBe(3);
  });

  it("rewrites formulas when columns are inserted and deleted", () => {
    let workbook = book({ A1: "1", B1: "2", C1: "=A1+B1", A3: "=SUM(A1:C1)" });
    workbook = changeLines(workbook, 0, "col", 0, 1);
    expect(formula(workbook, "D1")).toBe("B1+C1");
    expect(formula(workbook, "B3")).toBe("SUM(B1:D1)");
    workbook = changeLines(workbook, 0, "col", 2, -1);
    expect(formula(workbook, "C1")).toBe("B1+#REF!");
    expect(formula(workbook, "B3")).toBe("SUM(B1:C1)");
  });

  it("follows a sheet through a rename", () => {
    let workbook = addSheet(book({ A1: "=Sheet2!A1*2" }));
    workbook = book({ A1: "21" }, workbook, 1);
    workbook = renameSheet(workbook, 1, "Tax Data");
    expect(formula(workbook, "A1")).toBe("'Tax Data'!A1*2");
    expect(read(workbook, "A1")).toBe(42);
    expect(renameSheet(workbook, 1, "sheet1")).toBe(workbook);
  });

  it("only rewrites references to the sheet that changed", () => {
    let workbook = addSheet(book({ A5: "=A1+Sheet2!A1" }));
    workbook = changeLines(workbook, 1, "row", 0, 1);
    expect(formula(workbook, "A5")).toBe("A1+Sheet2!A2");
  });

  it("sorts rows, keeping empty cells last", () => {
    let workbook = book({ A1: "pear", B1: "3", A2: "apple", B2: "1", A4: "fig", B4: "=B1+B2", C1: "=B1*2", C2: "=B2*2", C4: "=B4*2" });
    const calc = new Calc(workbook);
    const range = { top: 0, left: 0, bottom: 3, right: 2 };
    workbook = mapSheet(workbook, 0, (s) =>
      sortRange(s, range, [{ col: 0, descending: false }], (row, col) => calc.value(0, row, col)),
    );
    const names = [0, 1, 2, 3].map((row) => getCell(workbook.sheets[0], row, 0)?.value);
    expect(names).toEqual(["apple", "fig", "pear", undefined]);
    expect(formula(workbook, "C1")).toBe("B1*2");
    expect(formula(workbook, "C3")).toBe("B3*2");
    const again = new Calc(workbook);
    const sortedDown = mapSheet(workbook, 0, (s) =>
      sortRange(s, range, [{ col: 1, descending: true }], (row, col) => again.value(0, row, col)),
    );
    expect(getCell(sortedDown.sheets[0], 3, 0)).toBeUndefined();
    expect(getCell(sortedDown.sheets[0], 2, 0)?.value).toBe("apple");
  });

  it("spots a heading row", () => {
    const workbook = book({ A1: "Item", B1: "Cost", A2: "x", B2: "5", D1: "a", D2: "b" });
    const calc = new Calc(workbook);
    const valueAt = (row: number, col: number) => calc.value(0, row, col);
    expect(hasHeaderRow({ top: 0, left: 0, bottom: 1, right: 1 }, valueAt)).toBe(true);
    expect(hasHeaderRow({ top: 0, left: 3, bottom: 1, right: 3 }, valueAt)).toBe(false);
  });

  it("continues a series when filling", () => {
    let workbook = book({ A1: "1", A2: "3", B1: "Jan", C1: "Item 1", D1: "7", E1: "=A1*2", F1: "1/31/2024", G1: "Mon", G2: "Wed" });
    workbook = mapSheet(workbook, 0, (s) =>
      fillRange(s, { top: 0, left: 0, bottom: 1, right: 6 }, { top: 0, left: 0, bottom: 4, right: 6 }, true),
    );
    const column = (col: number) => [2, 3, 4].map((row) => getCell(workbook.sheets[0], row, col)?.value);
    expect(column(0)).toEqual([5, 7, 9]);
    expect(column(6)).toEqual(["Fri", "Sun", "Tue"]);
    workbook = book({ B1: "Jan", C1: "Item 1", D1: "7", F1: "1/31/2024" });
    workbook = book({ E1: "=A1*2" }, workbook);
    workbook = mapSheet(workbook, 0, (s) =>
      fillRange(s, { top: 0, left: 1, bottom: 0, right: 5 }, { top: 0, left: 1, bottom: 2, right: 5 }, true),
    );
    const sheet = workbook.sheets[0];
    expect([1, 2].map((row) => getCell(sheet, row, 1)?.value)).toEqual(["Feb", "Mar"]);
    expect([1, 2].map((row) => getCell(sheet, row, 2)?.value)).toEqual(["Item 2", "Item 3"]);
    expect([1, 2].map((row) => getCell(sheet, row, 3)?.value)).toEqual([8, 9]);
    expect([1, 2].map((row) => getCell(sheet, row, 4)?.formula)).toEqual(["A2*2", "A3*2"]);
    expect([1, 2].map((row) => getCell(sheet, row, 5)?.value)).toEqual([45323, 45324]);
  });

  it("fills each kind of cell as the sample test's fill handle does", () => {
    // What two or three cells one above the other are followed by, as shown in the exam.
    const next = (source: string[], room = 4, up = false) => {
      const first = up ? room : 0;
      const entries = Object.fromEntries(source.map((text, index) => [`A${first + index + 1}`, text]).filter(([, text]) => text !== ""));
      const from = { top: first, bottom: first + source.length - 1, left: 0, right: 0 };
      const sheet = fillRange(book(entries).sheets[0], from, up ? { ...from, top: 0 } : { ...from, bottom: from.bottom + room }, true);
      const at = up ? 0 : source.length;
      return Array.from({ length: room }, (_, index) => {
        const cell = getCell(sheet, at + index, 0);
        if (cell?.formula !== undefined) return `=${cell.formula}`;
        const shown = formatValue(cell?.value ?? "", cell?.style?.format);
        return typeof shown === "string" ? shown : shown!.text;
      }).join(" ");
    };
    // Dates: by months or years where they fit, a short month running over, and otherwise by days.
    expect(next(["1/31/2026", "2/28/2026"])).toBe("3/31/2026 4/30/2026 5/31/2026 6/30/2026");
    expect(next(["1/15/2026", "2/15/2026"])).toBe("3/15/2026 4/15/2026 5/15/2026 6/15/2026");
    expect(next(["12/31/2025", "3/31/2026"])).toBe("6/30/2026 9/30/2026 12/31/2026 3/31/2027");
    expect(next(["3/31/2026", "2/28/2026"])).toBe("1/31/2026 12/31/2025 11/30/2025 10/31/2025");
    expect(next(["2/28/2026", "2/28/2027"])).toBe("2/29/2028 2/28/2029 2/28/2030 2/28/2031");
    expect(next(["12/30/2025", "1/30/2026"])).toBe("3/2/2026 3/30/2026 4/30/2026 5/30/2026");
    expect(next(["1/30/2026", "2/28/2026"])).toBe("3/29/2026 4/27/2026 5/26/2026 6/24/2026");
    expect(next(["1/1/2026", "1/8/2026"])).toBe("1/15/2026 1/22/2026 1/29/2026 2/5/2026");
    expect(next(["1/31/2026", "2/28/2026"], 4, true)).toBe("9/30/2025 10/31/2025 11/30/2025 12/31/2025");
    // Names and numbered text.
    expect(next(["Jan", "Mar"])).toBe("May Jul Sep Nov");
    expect(next(["May"])).toBe("Jun Jul Aug Sep");
    expect(next(["January"])).toBe("February March April May");
    expect(next(["Tue", "Mon"])).toBe("Sun Sat Fri Thu");
    expect(next(["Q3", "Q4"])).toBe("Q5 Q6 Q7 Q8");
    expect(next(["2 units", "3 units"])).toBe("4 units 5 units 6 units 7 units");
    expect(next(["A01", "A02"])).toBe("A03 A04 A05 A06");
    expect(next(["Item 5", "Item 1"])).toBe("Item 3 Item 7 Item 11 Item 15");
    // These repeat: no even step, or not the same text.
    expect(next(["Jan", "Feb", "Apr"])).toBe("Jan Feb Apr Jan");
    expect(next(["Item 1", "Item 2", "Item 4"])).toBe("Item 1 Item 2 Item 4 Item 1");
    expect(next(["1st", "2nd"])).toBe("1st 2nd 1st 2nd");
    expect(next(["abc", "def"], 3, true)).toBe("def abc def");
    // Runs of different kinds go on separately, and a blank stays blank without ending its run.
    expect(next(["5", "x"])).toBe("6 x 7 x");
    expect(next(["1", "2", "x"], 6)).toBe("3 4 x 5 6 x");
    expect(next(["1", "x", "3"], 6)).toBe("2 x 4 3 x 5");
    expect(next(["1", "", "3"], 6)).toBe("5  7 9  11");
    expect(next(["1/1/2026", "5"])).toBe("1/2/2026 6 1/3/2026 7");
    expect(next(["=B1", "1", "2"], 6)).toBe("=B4 3 4 =B7 5 6");
    expect(next(["TRUE", "5"])).toBe("TRUE 6 TRUE 7");
    // One cell counts by ones, down as well as up.
    expect(next(["5"], 3, true)).toBe("2 3 4");
    expect(next(["Jan"], 3, true)).toBe("Oct Nov Dec");
    expect(next(["Item 1"], 3, true)).toBe("Item 2 Item 1 Item 0");
    // Uneven numbers follow the straight line nearest to them.
    expect(next(["1/1/2026", "1/2/2026", "1/5/2026"])).toBe("1/6/2026 1/8/2026 1/10/2026 1/12/2026");
    expect(next(["100", "50"])).toBe("0 -50 -100 -150");
  });

  it("repeats merged cells when filling", () => {
    const merged = mapSheet(book({ A1: "5" }), 0, (s) => mergeRange(s, { top: 0, left: 0, bottom: 0, right: 1 }, "cells"));
    const source = { top: 0, left: 0, bottom: 0, right: 1 };
    const sheet = fillRange(merged.sheets[0], source, { ...source, bottom: 2 }, true);
    expect(sheet.merges).toEqual([0, 1, 2].map((row) => ({ top: row, left: 0, bottom: row, right: 1 })));
    expect([0, 1, 2].map((row) => getCell(sheet, row, 0)?.value)).toEqual([5, 6, 7]);
  });

  it("knows how far a double-click on the fill handle fills", () => {
    const from = (entries: Record<string, string>, source: string) => {
      const range = parseRangeName(source.includes(":") ? source : `${source}:${source}`)!;
      const target = fillDownTarget(book(entries).sheets[0], range);
      return target && rangeName(target);
    };
    const run = (col: string, ...values: string[]) => Object.fromEntries(values.map((value, index) => [`${col}${index + 1}`, value]).filter(([, value]) => value !== ""));
    // As far as the longer of the two neighbors, which need not start beside the source.
    expect(from({ ...run("A", "1", "2", "3", "4", "5"), B1: "5" }, "B1")).toBe("B1:B5");
    expect(from({ ...run("A", "1", "2"), B1: "5", ...run("C", "1", "2", "3", "4") }, "B1")).toBe("B1:B4");
    expect(from({ ...run("A", "", "2", "3"), B1: "5" }, "B1")).toBe("B1:B3");
    expect(from({ ...run("A", "1", "2", "3"), B1: "1", B2: "2" }, "B1:B2")).toBe("B1:B3");
    // It stops at a gap, and before anything in the way.
    expect(from({ ...run("A", "1", "2", "", "4"), B1: "5" }, "B1")).toBe("B1:B2");
    expect(from({ ...run("A", "1", "2", "3", "4"), B1: "5", B3: "9" }, "B1")).toBe("B1:B2");
    // Data right under the source decides instead, if every column has some.
    expect(from({ ...run("A", "1", "2"), ...run("B", "5", "6", "7", "8") }, "B1")).toBe("B1:B4");
    expect(from({ ...run("B", "5", "6", "7", "8"), ...run("C", "5", "6", "7") }, "B1:C1")).toBe("B1:C3");
    expect(from({ ...run("A", "1", "2", "3"), ...run("B", "5", "6"), C1: "5" }, "B1:C1")).toBeNull();
    // Nothing to go by.
    expect(from({ B1: "5" }, "B1")).toBeNull();
    expect(from({ ...run("A", "1", "", "3"), B1: "5" }, "B1")).toBeNull();
  });

  it("clears cells when the fill handle is dragged back", () => {
    const back = (source: string, to: string) => {
      const found = fillBackTarget(parseRangeName(source)!, parseCellName(to)!);
      return found && [rangeName(found.cleared), rangeName(found.left)];
    };
    expect(back("A1:A5", "A3")).toEqual(["A3:A5", "A1:A2"]);
    expect(back("A1:B5", "B3")).toEqual(["A3:B5", "A1:B2"]);
    expect(back("A1:D5", "B4")).toEqual(["B1:D5", "A1:A5"]);
    // Back to the first row or column clears it all, and keeps it selected.
    expect(back("A1:A5", "A1")).toEqual(["A1:A5", "A1:A5"]);
    expect(back("A1:B5", "A5")).toEqual(["A1:B5", "A1:B5"]);
    // As far one way as the other, or not at all: nothing.
    expect(back("A1:D5", "C4")).toBeNull();
    expect(back("A1:A5", "A5")).toBeNull();
    expect(back("A1:A5", "A6")).toBeNull();
  });

  it("rolls DATE's days over into the right month in any year", () => {
    const value = (formula: string) => new Calc(book({ A1: formula })).value(0, 0, 0);
    expect(value("=DATE(2026,2,31)")).toBe(46084);
    expect(value("=DATE(2026,3,0)")).toBe(46081);
    expect(value("=DATE(2024,3,0)")).toBe(45351);
    expect(value("=DATE(2026,2,29)")).toBe(46082);
  });

  it("fills a series from the Series dialog as the sample test does", () => {
    const span = (name: string) => parseRangeName(name.includes(":") ? name : `${name}:${name}`)!;
    const run = (entries: Record<string, string>, range: string, options: Partial<SeriesOptions>) => {
      const workbook = book(entries);
      const calc = new Calc(workbook);
      const sheet = fillSeries(
        workbook.sheets[0],
        span(range),
        { rows: false, type: "linear", unit: "day", step: 1, ...options },
        (row, col) => calc.value(0, row, col),
      );
      const area = span(range);
      const values: (string | number | boolean | undefined)[][] = [];
      for (let row = area.top; row <= area.bottom; row += 1) {
        const line: (string | number | boolean | undefined)[] = [];
        for (let col = area.left; col <= area.right; col += 1) {
          const cell = getCell(sheet, row, col);
          line.push(cell?.formula !== undefined ? `=${cell.formula}` : (cell?.value as string | number | boolean | undefined));
        }
        values.push(line);
      }
      return values;
    };
    const down = (values: (string | number | boolean | undefined)[][]) => values.map((line) => line[0]);
    // Each line counts on from its first cell; what was after it is replaced.
    expect(down(run({ A1: "1", A2: "2", A3: "3", A4: "4" }, "A1:A8", { step: 2 }))).toEqual([1, 3, 5, 7, 9, 11, 13, 15]);
    expect(down(run({ A1: "2" }, "A1:A5", { type: "growth", step: 3 }))).toEqual([2, 6, 18, 54, 162]);
    expect(down(run({ A1: "1" }, "A1:A8", { step: 2, stop: 6 }))).toEqual([1, 3, 5, undefined, undefined, undefined, undefined, undefined]);
    expect(run({ A1: "1", A2: "10" }, "A1:C2", { rows: true, step: 5 })).toEqual([
      [1, 6, 11],
      [10, 15, 20],
    ]);
    expect(run({ A1: "1", B1: "10" }, "A1:B4", { step: 5 })).toEqual([
      [1, 10],
      [6, 15],
      [11, 20],
      [16, 25],
    ]);
    expect(down(run({ A1: "=2+3" }, "A1:A4", {}))).toEqual(["=2+3", 6, 7, 8]);
    expect(down(run({ A1: "3" }, "A1:A4", { step: 0 }))).toEqual([3, 3, 3, 3]);
    // Months count on from the first date and run over the end of a short month.
    expect(down(run({ A1: "1/31/2026" }, "A1:A4", { type: "date", unit: "month" }))).toEqual([46053, 46084, 46112, 46143]);
    expect(down(run({ A1: "1/30/2026" }, "A1:A5", { type: "date", unit: "weekday" }))).toEqual([46052, 46055, 46056, 46057, 46058]);
    expect(down(run({ A1: "1/31/2026" }, "A1:A3", { type: "date", unit: "year", step: 2 }))).toEqual([46053, 46783, 47514]);
    expect(down(run({ A1: "Item 1" }, "A1:A4", { type: "auto" }))).toEqual(["Item 1", "Item 2", "Item 3", "Item 4"]);
    expect(down(run({ A1: "1", A2: "3" }, "A1:A5", { type: "auto" }))).toEqual([1, 3, 5, 7, 9]);
    expect(down(run({ A1: "5" }, "A1:A4", { type: "auto" }))).toEqual([5, 6, 7, 8]);
    // Left alone: one cell, even with a stop value, and lines that start with text or nothing.
    expect(down(run({ A1: "1" }, "A1", { stop: 5 }))).toEqual([1]);
    expect(down(run({ A1: "abc" }, "A1:A3", {}))).toEqual(["abc", undefined, undefined]);
    expect(down(run({ A2: "5" }, "A1:A3", {}))).toEqual([undefined, 5, undefined]);
    // The first cell's format comes along.
    const workbook = book({ A1: "10%" });
    const sheet = fillSeries(workbook.sheets[0], span("A1:A4"), { rows: false, type: "linear", unit: "day", step: 0.05 }, () => 0.1);
    expect([1, 2, 3].map((row) => getCell(sheet, row, 0)?.value)).toEqual([0.15, 0.2, 0.25]);
    expect(getCell(sheet, 3, 0)?.style?.format).toBe(getCell(workbook.sheets[0], 0, 0)?.style?.format);
  });

  it("fills up and to the left, and copies with Fill Down", () => {
    let workbook = book({ A5: "10", A6: "20", C3: "=B3+1" });
    workbook = mapSheet(workbook, 0, (s) =>
      fillRange(s, { top: 4, left: 0, bottom: 5, right: 0 }, { top: 2, left: 0, bottom: 5, right: 0 }, true),
    );
    expect([2, 3].map((row) => getCell(workbook.sheets[0], row, 0)?.value)).toEqual([-10, 0]);
    workbook = mapSheet(workbook, 0, (s) => fillWithin(s, { top: 2, left: 2, bottom: 4, right: 2 }, "down"));
    expect(formula(workbook, "C5")).toBe("B5+1");
    workbook = mapSheet(workbook, 0, (s) => fillWithin(s, { top: 2, left: 2, bottom: 2, right: 4 }, "right"));
    expect(formula(workbook, "E3")).toBe("D3+1");
  });

  it("copies and pastes, adjusting formulas", () => {
    let workbook = book({ A1: "1", A2: "2", B1: "=A1*10", B2: "=$A$1+A2" });
    const clip = copyRange(workbook.sheets[0], { top: 0, left: 1, bottom: 1, right: 1 });
    const pasted = pasteClip(workbook, 0, { top: 0, left: 3, bottom: 3, right: 3 }, clip);
    workbook = pasted.workbook;
    expect(pasted.range).toEqual({ top: 0, left: 3, bottom: 3, right: 3 });
    expect(formula(workbook, "D1")).toBe("C1*10");
    expect(formula(workbook, "D2")).toBe("$A$1+C2");
    expect(formula(workbook, "D3")).toBe("C3*10");
    expect(formula(workbook, "B1")).toBe("A1*10");
  });

  it("cuts and pastes, taking references along", () => {
    let workbook = book({ A1: "5", B1: "=A1*2", C1: "=B1+A1" });
    const clip = copyRange(workbook.sheets[0], { top: 0, left: 0, bottom: 0, right: 1 }, true);
    workbook = pasteClip(workbook, 0, { top: 4, left: 0, bottom: 4, right: 0 }, clip).workbook;
    expect(getCell(workbook.sheets[0], 0, 0)).toBeUndefined();
    expect(formula(workbook, "B5")).toBe("A5*2");
    expect(formula(workbook, "C1")).toBe("B5+A5");
    expect(read(workbook, "C1")).toBe(15);
  });

  // What the exam's spreadsheet made of the same formulas after the same moves.
  it.each<[string, string, string, Record<string, string>]>([
    ["onto a cell in use", "A1", "C1", { "C1+C2": "#REF!+C2", "SUM(C1:C2)": "SUM(C1:C2)", "A1*2": "C1*2", "$A$1": "$C$1" }],
    ["onto a whole range", "A1:A3", "C1:C3", { "SUM(C1:C2)": "SUM(#REF!)", "SUM(C1:C4)": "SUM(C1:C4)", "SUM(C2:D2)": "SUM(C2:D2)", "SUM(C:C)": "SUM(C:C)" }],
    ["the last cell further down", "A3", "A5", { "SUM(A1:A3)": "SUM(A1:A5)", "SUM(A3:A1)": "SUM(A5:A1)", "SUM($A$1:$A$3)": "SUM($A$1:$A$5)" }],
    ["the last cell up into the range", "A5", "A3", { "SUM(A1:A5)": "SUM(A1:A4)" }],
    ["the first cell further up", "A3", "A1", { "SUM(A3:A4)": "SUM(A1:A4)" }],
    ["the first cell past the last", "A3", "A6", { "SUM(A3:A4)": "SUM(A3:A4)" }],
    ["the last cell to another column", "A3", "C3", { "SUM(A1:A3)": "SUM(A1:A3)" }],
    ["the end of a row", "C1", "D1", { "SUM(A1:C1)": "SUM(A1:D1)" }],
    ["a row of a block", "A2:B2", "A5:B5", { "SUM(A1:B2)": "SUM(A1:B5)", "SUM(A1:A2)": "SUM(A1:A5)" }],
    ["one row down, over itself", "A1:A3", "A2:A4", { A4: "#REF!", "SUM(A1:A4)": "SUM(A2:A4)", "SUM(A3:A4)": "SUM(A4:A4)" }],
    ["over one end of a range", "A1:A2", "A2:A3", { "SUM(A3:A5)": "SUM(A4:A5)" }],
    ["a whole column", "B1:B200", "C1:C200", { "SUM(A:B)": "SUM(A:C)", "SUM(B:D)": "SUM(C:D)", "SUM(B:B)": "SUM(C:C)", "SUM(C:C)": "SUM(C:C)", "SUM(1:1)": "SUM(1:1)" }],
  ])("rewrites formulas after moving %s", (_, from, to, formulas) => {
    const [block, landing] = [parseRangeName(from)!, parseRangeName(to)!];
    const move = { ...block, rows: landing.top - block.top, cols: landing.left - block.left };
    const after = Object.keys(formulas).map((each) => relocateFormula(each, move, () => true, { rows: 200, cols: 20 }));
    expect(after).toEqual(Object.values(formulas));
  });

  it("carries merged cells with a copy or a cut, and a table with a cut", () => {
    const merge = { top: 0, left: 0, bottom: 1, right: 1 };
    const merged = mapSheet(book({ A1: "1" }), 0, (s) => ({ ...s, merges: [merge] }));
    const at = { top: 3, left: 3, bottom: 4, right: 4 };
    const paste = (cut: boolean, target = at) => pasteClip(merged, 0, target, copyRange(merged.sheets[0], merge, cut)).workbook.sheets[0].merges;
    expect(paste(false)).toEqual([merge, at]);
    expect(paste(true)).toEqual([at]);
    expect(paste(true, { top: 1, left: 1, bottom: 2, right: 2 })).toEqual([{ top: 1, left: 1, bottom: 2, right: 2 }]);

    const area = { top: 0, left: 0, bottom: 2, right: 1 };
    const tabled = mapSheet(book({ A1: "h", B1: "k", A2: "1", B2: "2" }), 0, (s) => addTable(s, area, 1, "Costs")!);
    const moved = (source: Range) =>
      pasteClip(tabled, 0, { top: 5, left: 3, bottom: 5, right: 3 }, copyRange(tabled.sheets[0], source, true)).workbook.sheets[0].tables[0].range;
    expect(moved(area)).toEqual({ top: 5, left: 3, bottom: 7, right: 4 });
    expect(moved({ ...area, top: 1 })).toEqual(area);
  });

  it("pastes plain text as rows and columns", () => {
    const pasted = pasteText(newWorkbook().sheets[0], { row: 1, col: 1 }, "a\t1\r\nb\t=B2*2\n");
    expect(pasted.range).toEqual({ top: 1, left: 1, bottom: 2, right: 2 });
    expect(getCell(pasted.sheet, 1, 2)?.value).toBe(1);
    expect(getCell(pasted.sheet, 2, 2)?.formula).toBe("B2*2");
  });

  it("pushes cells aside and pulls them back", () => {
    let workbook = book({ A1: "1", B1: "2", C1: "3", A2: "=B1" });
    workbook = shiftCells(workbook, 0, { top: 0, left: 1, bottom: 0, right: 1 }, "right");
    expect(getCell(workbook.sheets[0], 0, 2)?.value).toBe(2);
    expect(getCell(workbook.sheets[0], 0, 1)).toBeUndefined();
    expect(formula(workbook, "A2")).toBe("C1");
    workbook = shiftCells(workbook, 0, { top: 0, left: 1, bottom: 0, right: 1 }, "left");
    expect(getCell(workbook.sheets[0], 0, 1)?.value).toBe(2);
    expect(formula(workbook, "A2")).toBe("B1");
  });

  it("stretches and shrinks ranges when cells are inserted or deleted", () => {
    const formulas = ["=SUM(A1:A3)", "=SUM(A2:A3)", "=SUM(A3:A5)", "=A2", "=$A$3", "=B2", "=SUM(A1:B3)", "=SUM(A:A)", "=SUM(2:2)", "=SUM(A3,A2,A5)"];
    const start = book({
      A1: "10", A2: "20", A3: "30", A4: "999", B1: "1", B2: "2", B3: "3",
      ...Object.fromEntries(formulas.map((text, index) => [`H${index + 10}`, text])),
    });
    const after = (range: string, direction: "down" | "up") => {
      const moved = shiftCells(start, 0, parseRangeName(range.includes(":") ? range : `${range}:${range}`)!, direction);
      return { total: read(moved, "H10"), formulas: formulas.map((_, index) => `=${formula(moved, `H${index + 10}`)}`) };
    };
    // As in the exam: only what lies wholly within the columns that move is rewritten.
    expect(after("A2", "down")).toEqual({
      total: 60,
      formulas: ["=SUM(A1:A4)", "=SUM(A3:A4)", "=SUM(A4:A6)", "=A3", "=$A$4", "=B2", "=SUM(A1:B3)", "=SUM(A:A)", "=SUM(2:2)", "=SUM(A4,A3,A6)"],
    });
    expect(after("A2", "up")).toEqual({
      total: 40,
      formulas: ["=SUM(A1:A2)", "=SUM(A2:A2)", "=SUM(A2:A4)", "=#REF!", "=$A$2", "=B2", "=SUM(A1:B3)", "=SUM(A:A)", "=SUM(2:2)", "=SUM(A2,#REF!,A4)"],
    });
    expect(after("A2:A3", "up").formulas.slice(0, 5)).toEqual(["=SUM(A1:A1)", "=SUM(#REF!)", "=SUM(A2:A3)", "=#REF!", "=#REF!"]);
    expect(after("A2:B2", "down").formulas.slice(5, 7)).toEqual(["=B3", "=SUM(A1:B4)"]);
    // Along a row, and from another sheet.
    let across = addSheet(book({ A2: "20", B2: "40", C2: "5", D1: "=SUM(A2:C2)", D3: "=B2" }), 1);
    across = mapSheet(across, 1, (s) => setCellInput(s, 0, 0, "=SUM(Sheet1!A2:C2)"));
    const pulled = shiftCells(across, 0, parseRangeName("B2:B2")!, "left");
    expect([formula(pulled, "D1"), formula(pulled, "D3"), read(pulled, "D1")]).toEqual(["SUM(A2:B2)", "#REF!", 25]);
    expect(getCell(pulled.sheets[1], 0, 0)?.formula).toBe("SUM(Sheet1!A2:B2)");
    const pushed = shiftCells(across, 0, parseRangeName("B2:B2")!, "right");
    expect([formula(pushed, "D1"), read(pushed, "D1")]).toEqual(["SUM(A2:D2)", 65]);
  });

  it("keeps the values that a merged cell covers", () => {
    const merged = (entries: Record<string, string>, name: string, mode: "center" | "across" | "cells" = "center") =>
      mapSheet(book(entries), 0, (s) => mergeRange(s, parseRangeName(name)!, mode));
    // The exam kept all three of these, and still added them up.
    const three = merged({ A1: "10", B1: "20", A2: "30", D1: "=SUM(A1:B2)" }, "A1:B2");
    const sheet = three.sheets[0];
    expect(sheet.merges).toEqual([parseRangeName("A1:B2")]);
    expect(getCell(sheet, 0, 0)).toEqual({ value: 10, style: { align: "center" } });
    expect([getCell(sheet, 0, 1), getCell(sheet, 1, 0)]).toEqual([{ value: 20 }, { value: 30 }]);
    expect(read(three, "D1")).toBe(60);
    // Unmerging shows them again, and only the first stays centered.
    const apart = unmergeRange(sheet, parseRangeName("A1:A1")!);
    expect(apart.merges).toEqual([]);
    expect(apart.cells).toEqual(sheet.cells);
    // With nothing in the first cell the merged cell is empty: no other value takes its place.
    const empty = merged({ B1: "20" }, "A1:B1", "cells").sheets[0];
    expect([getCell(empty, 0, 0), getCell(empty, 0, 1)]).toEqual([undefined, { value: 20 }]);
    // Merge Across makes one merged cell of each row.
    expect(merged({ B2: "5" }, "A1:C2", "across").sheets[0].merges).toEqual([parseRangeName("A1:C1"), parseRangeName("A2:C2")]);
    // Delete empties a merged cell all the way through, and typing changes only what shows.
    expect(clearRange(sheet, parseRangeName("A1:B2")!, "content").cells).toEqual({ "0:0": { style: { align: "center" } }, "0:3": { formula: "SUM(A1:B2)" } });
    expect(read(mapSheet(three, 0, (s) => setCellInput(s, 0, 0, "1")), "D1")).toBe(51);
  });

  it("moves a merged cell along when cells are inserted or deleted", () => {
    const start = mapSheet(book({ C1: "10", D1: "20", F1: "=SUM(C1:D1)" }), 0, (s) => mergeRange(s, parseRangeName("C1:D1")!, "cells"));
    const pushed = shiftCells(start, 0, parseRangeName("A1:A1")!, "right");
    expect(pushed.sheets[0].merges).toEqual([parseRangeName("D1:E1")]);
    expect([read(pushed, "D1"), read(pushed, "E1"), read(pushed, "G1")]).toEqual([10, 20, 30]);
    expect(shiftCells(pushed, 0, parseRangeName("A1:A1")!, "left").sheets[0].merges).toEqual(start.sheets[0].merges);
    expect(shiftCells(start, 0, parseRangeName("C1:D1")!, "down").sheets[0].merges).toEqual([parseRangeName("C2:D2")]);
    // It goes with its first cell, as in the exam: it stays when only others of its cells move.
    for (const name of ["B2:B2", "D1:D1"]) expect(shiftCells(start, 0, parseRangeName(name)!, "down").sheets[0].merges).toEqual(start.sheets[0].merges);
    const tall = mapSheet(book({ B2: "10", C3: "40" }), 0, (s) => mergeRange(s, parseRangeName("B2:C3")!, "cells"));
    const moves = [["A2:A2", "right", "C2:D3"], ["A3:A3", "left", "B2:C3"], ["B1:B1", "down", "B3:C4"], ["B1:B1", "up", "B1:C2"]] as const;
    for (const [name, way, lands] of moves) expect(shiftCells(tall, 0, parseRangeName(name)!, way).sheets[0].merges).toEqual([parseRangeName(lands)]);
    // One pushed off the sheet, or onto one that stays, comes apart.
    const last = mapSheet(book({}), 0, (s) => mergeRange(s, { top: 0, bottom: 0, left: s.cols - 2, right: s.cols - 1 }, "cells"));
    expect(shiftCells(last, 0, parseRangeName("A1:A1")!, "right").sheets[0].merges).toEqual([]);
    const two = (...names: string[]) => mapSheet(book({}), 0, (s) => ({ ...s, merges: names.map((name) => parseRangeName(name)!) }));
    expect(shiftCells(two("B1:B2", "C1:D1"), 0, parseRangeName("A1:A1")!, "left").sheets[0].merges).toEqual(two("A1:A2", "B1:C1").sheets[0].merges);
    expect(shiftCells(two("B2:B3", "C3:D3"), 0, parseRangeName("A2:A2")!, "right").sheets[0].merges).toEqual([parseRangeName("C3:D3")]);
  });

  it("does not find what a merged cell covers", () => {
    const sheet = mergeRange(book({ A1: "Cash", B1: "Cash", C1: "Cash" }).sheets[0], parseRangeName("A1:B1")!, "cells");
    const found = findCells(sheet, "cash", { matchCase: false, wholeCell: false }, (row, col) => String(getCell(sheet, row, col)?.value ?? ""));
    expect(found).toEqual([{ row: 0, col: 0 }, { row: 0, col: 2 }]);
  });

  it("draws a border once, whichever cell it belongs to", () => {
    let sheet = applyBorders(newWorkbook().sheets[0], { top: 1, left: 1, bottom: 2, right: 2 }, "outside");
    expect(borderAt(sheet, 1, 1, "top")?.style).toBe("thin");
    expect(borderAt(sheet, 0, 1, "bottom")?.style).toBe("thin");
    expect(borderAt(sheet, 1, 1, "bottom")).toBeUndefined();
    sheet = applyBorders(sheet, { top: 0, left: 1, bottom: 0, right: 1 }, "thickBottom");
    expect(borderAt(sheet, 1, 1, "top")?.style).toBe("thick");
    sheet = applyBorders(sheet, { top: 1, left: 1, bottom: 2, right: 2 }, "none");
    expect(borderAt(sheet, 1, 1, "top")).toBeUndefined();
    expect(Object.keys(sheet.cells)).toHaveLength(0);
  });

  it("finds and replaces", () => {
    let workbook = book({ A1: "Cash", A2: "cash flow", A3: "=LEN(\"cash\")", B1: "other" });
    const sheet = workbook.sheets[0];
    const textAt = (row: number, col: number) => inputText(getCell(sheet, row, col));
    const loose = { matchCase: false, wholeCell: false };
    expect(findCells(sheet, "cash", loose, textAt)).toHaveLength(3);
    expect(findCells(sheet, "cash", { matchCase: true, wholeCell: false }, textAt)).toHaveLength(2);
    expect(findCells(sheet, "cash", { matchCase: false, wholeCell: true }, textAt)).toHaveLength(1);
    const replaced = replaceInCells(sheet, findCells(sheet, "cash", loose, textAt), "cash", "Net", loose);
    expect(replaced.changed).toBe(3);
    workbook = mapSheet(workbook, 0, () => replaced.sheet);
    expect(getCell(workbook.sheets[0], 1, 0)?.value).toBe("Net flow");
    expect(read(workbook, "A3")).toBe(3);
  });

  it("removes repeated rows", () => {
    const workbook = book({ A1: "a", B1: "1", A2: "b", B2: "2", A3: "A", B3: "1", A4: "c", B4: "3" });
    const calc = new Calc(workbook);
    const result = removeDuplicates(workbook.sheets[0], { top: 0, left: 0, bottom: 3, right: 1 }, (row, col) =>
      calc.value(0, row, col),
    );
    expect(result.removed).toBe(1);
    expect([0, 1, 2, 3].map((row) => getCell(result.sheet, row, 0)?.value)).toEqual(["a", "b", "c", undefined]);
  });

  it("keeps formulas true when repeated rows go", () => {
    const workbook = book({
      A1: "a", B1: "1", C1: "=B1*2",
      A2: "b", B2: "2", C2: "=B2*2",
      A3: "a", B3: "1", C3: "=B3*2",
      A4: "c", B4: "3", C4: "=B4*$E$9",
      B5: "=SUM(B1:B4)",
      E9: "10",
    });
    const calc = new Calc(workbook);
    const result = removeDuplicates(workbook.sheets[0], { top: 0, left: 0, bottom: 4, right: 2 }, (row, col) =>
      calc.value(0, row, col),
    );
    expect(result.removed).toBe(1);
    const after = mapSheet(workbook, 0, () => result.sheet);
    // The row that moved up still reads its own row; the cell beside the data stays put.
    expect(getCell(after.sheets[0], 2, 2)?.formula).toBe("B3*$E$9");
    expect(read(after, "C3")).toBe(30);
    // The total moved up with the data and no longer counts the row that went.
    expect(getCell(after.sheets[0], 3, 1)?.formula).toBe("SUM(B1:B3)");
    expect(read(after, "B4")).toBe(6);
  });

  it("finds the block of data around a cell", () => {
    const workbook = book({ B2: "1", C2: "2", B3: "3", D4: "4", F9: "far" });
    expect(currentRegion(workbook.sheets[0], { row: 1, col: 1 })).toEqual({ top: 1, left: 1, bottom: 3, right: 3 });
    expect(currentRegion(workbook.sheets[0], { row: 6, col: 0 })).toEqual({ top: 6, left: 0, bottom: 6, right: 0 });
  });
});

// ---- The session --------------------------------------------------------

describe("the session", () => {
  const type = (name: string, text: string) => (session: ReturnType<typeof newSession>) =>
    change(session, (sheet) => setCellInput(sheet, at(name).row, at(name).col, text));

  it("undoes and redoes", () => {
    let session = type("A1", "1")(newSession());
    session = type("A1", "2")(session);
    expect(getCell(session.workbook.sheets[0], 0, 0)?.value).toBe(2);
    session = undo(session);
    expect(getCell(session.workbook.sheets[0], 0, 0)?.value).toBe(1);
    session = undo(undo(session));
    expect(getCell(session.workbook.sheets[0], 0, 0)).toBeUndefined();
    session = redo(redo(session));
    expect(getCell(session.workbook.sheets[0], 0, 0)?.value).toBe(2);
    session = type("B1", "x")(undo(session));
    expect(redo(session)).toBe(session);
  });

  it("does not record a change that changed nothing", () => {
    const session = newSession();
    expect(change(session, (sheet) => sheet)).toBe(session);
  });

  it("moves the active cell and stops at the edges", () => {
    let session = newSession();
    session = move(session, -1, 0);
    expect(activeCell(session)).toEqual({ row: 0, col: 0 });
    session = move(move(session, 1, 0), 0, 1);
    expect(activeCell(session)).toEqual({ row: 1, col: 1 });
    session = move(session, 1, 1, true);
    expect(selectedRange(session)).toEqual({ top: 1, left: 1, bottom: 2, right: 2 });
    session = move(session, 0, 1, false, true);
    expect(activeCell(session)).toEqual({ row: 1, col: 19 });
  });

  it("jumps to the edge of the sheet, whatever the data, as the exam does", () => {
    let session = type("A1", "1")(newSession());
    session = type("A2", "2")(session);
    session = type("A3", "3")(session);
    session = type("A7", "9")(session);
    session = move(select(session, { row: 0, col: 0 }), 1, 0, false, true);
    expect(activeCell(session)).toEqual({ row: 199, col: 0 });
    session = move(session, -1, 0, false, true);
    expect(activeCell(session)).toEqual({ row: 0, col: 0 });
    session = move(select(session, { row: 4, col: 3 }), 0, -1, false, true);
    expect(activeCell(session)).toEqual({ row: 4, col: 0 });
    session = move(session, 0, 1, false, true);
    expect(activeCell(session)).toEqual({ row: 4, col: 19 });
    // With Shift it selects to the edge: A1 to A200.
    session = move(select(session, { row: 0, col: 0 }), 1, 0, true, true);
    expect(selectedRange(session)).toEqual({ top: 0, left: 0, bottom: 199, right: 0 });
  });

  it("stops a jump at the last row that shows", () => {
    const session = select(change(newSession(), (sheet) => setHidden(sheet, "row", 198, 199, true)), { row: 3, col: 1 });
    expect(activeCell(move(session, 1, 0, false, true))).toEqual({ row: 197, col: 1 });
  });

  it("does not widen whole rows and columns to the merged cells they cut", () => {
    const merged = change(newSession(), (sheet) => mergeRange(sheet, { top: 1, left: 1, bottom: 2, right: 2 }, "cells"));
    const row = select(merged, { row: 2, col: 0 }, { row: 2, col: 19 });
    expect(selectedRange(row)).toEqual({ top: 2, left: 0, bottom: 2, right: 19 });
    const col = select(merged, { row: 0, col: 1 }, { row: 199, col: 1 });
    expect(selectedRange(col)).toEqual({ top: 0, left: 1, bottom: 199, right: 1 });
    // Cells picked by dragging still take in all of it.
    expect(selectedRange(select(merged, { row: 2, col: 0 }, { row: 2, col: 3 }))).toEqual({ top: 1, left: 0, bottom: 2, right: 3 });
    // Enter passes over a merged cell that is only partly selected.
    expect(activeCell(advance(select(merged, { row: 1, col: 0 }, { row: 1, col: 19 }), 1, 0))).toEqual({ row: 1, col: 3 });
  });

  it("treats a merged cell as one", () => {
    let session = change(newSession(), (sheet) => mergeRange(sheet, { top: 1, left: 1, bottom: 2, right: 2 }, "cells"));
    session = select(session, { row: 2, col: 2 });
    expect(activeCell(session)).toEqual({ row: 1, col: 1 });
    expect(selectedRange(session)).toEqual({ top: 1, left: 1, bottom: 2, right: 2 });
    session = move(session, 1, 0);
    expect(activeCell(session)).toEqual({ row: 3, col: 2 });
  });

  it("goes to the ends of the row, and of the sheet, with Home and End", () => {
    const sheet = activeSheet(newSession());
    const at = { active: { row: 2, col: 2 }, focus: { row: 4, col: 5 } };
    expect(keyTarget(sheet, at, "Home", false, false)).toEqual({ row: 2, col: 0 });
    expect(keyTarget(sheet, at, "End", false, false)).toEqual({ row: 2, col: 19 });
    expect(keyTarget(sheet, at, "End", true, false)).toEqual({ row: 4, col: 19 });
    expect(keyTarget(sheet, at, "Home", false, true)).toEqual({ row: 0, col: 0 });
    expect(keyTarget(sheet, at, "End", false, true)).toEqual({ row: 199, col: 19 });
    expect(keyTarget(sheet, at, "ArrowDown", false, true)).toEqual({ row: 199, col: 2 });
    const hidden = setHidden(setHidden(sheet, "col", 19, 19, true), "col", 0, 0, true);
    expect(keyTarget(hidden, at, "Home", false, false)).toEqual({ row: 2, col: 1 });
    expect(keyTarget(hidden, at, "End", false, false)).toEqual({ row: 2, col: 18 });
    // Frozen columns are left out, but Shift+Home takes them in.
    const frozen = { ...sheet, frozenRows: 2, frozenCols: 1 };
    expect(keyTarget(frozen, at, "Home", false, false)).toEqual({ row: 2, col: 1 });
    expect(keyTarget(frozen, at, "Home", true, false)).toEqual({ row: 4, col: 0 });
    expect(keyTarget(frozen, at, "Home", false, true)).toEqual({ row: 2, col: 1 });
  });

  it("starts a move from the cell that Tab or Enter has walked to", () => {
    const walked = advance(select(newSession(), { row: 1, col: 1 }, { row: 3, col: 3 }), 0, 1);
    expect(activeCell(move(walked, 1, 0))).toEqual({ row: 2, col: 2 });
    const more = move(walked, 1, 0, true);
    expect(selectedRange(more)).toEqual({ top: 1, left: 1, bottom: 4, right: 3 });
    expect(activeCell(more)).toEqual({ row: 1, col: 2 });
  });

  it("walks through a selection with Enter and Tab", () => {
    let session = select(newSession(), { row: 0, col: 0 }, { row: 1, col: 1 });
    const walk: string[] = [];
    for (let step = 0; step < 4; step += 1) {
      session = advance(session, 1, 0);
      walk.push(`${activeCell(session).row},${activeCell(session).col}`);
    }
    expect(walk).toEqual(["1,0", "0,1", "1,1", "0,0"]);
    expect(selectedRange(session)).toEqual({ top: 0, left: 0, bottom: 1, right: 1 });
    session = advance(select(session, { row: 4, col: 4 }), 0, 1);
    expect(activeCell(session)).toEqual({ row: 4, col: 5 });
  });

  it("adds and removes sheets", () => {
    let session = insertSheet(newSession());
    expect(session.workbook.sheets.map((sheet) => sheet.name)).toEqual(["Sheet1", "Sheet2"]);
    expect(session.active).toBe(1);
    session = deleteSheet(session);
    expect(session.workbook.sheets).toHaveLength(1);
    expect(session.active).toBe(0);
    expect(deleteSheet(session)).toBe(session);
    expect(undo(session).workbook.sheets).toHaveLength(2);
  });

  it("applies a style to a range and keeps it tidy", () => {
    let session = change(newSession(), (sheet) => setStyle(sheet, { top: 0, left: 0, bottom: 1, right: 1 }, { bold: true }));
    expect(Object.keys(session.workbook.sheets[0].cells)).toHaveLength(4);
    session = change(session, (sheet) => setStyle(sheet, { top: 0, left: 0, bottom: 1, right: 1 }, { bold: false }));
    expect(Object.keys(session.workbook.sheets[0].cells)).toHaveLength(0);
  });
});

describe("formats that typing gives", () => {
  it("are marked until a format is set on purpose", () => {
    let workbook = book({ A1: "1,000" });
    expect(getCell(workbook.sheets[0], 0, 0)?.style).toEqual({ format: "#,##0", typedFormat: true });
    workbook = mapSheet(workbook, 0, (s) => setStyle(s, rangeOf({ row: 0, col: 0 }), { format: "0.00" }));
    expect(getCell(workbook.sheets[0], 0, 0)?.style).toEqual({ format: "0.00" });
    workbook = mapSheet(workbook, 0, (s) => setStyle(s, rangeOf({ row: 0, col: 0 }), { bold: true }));
    expect(getCell(workbook.sheets[0], 0, 0)?.style).toEqual({ format: "0.00", bold: true });
  });
});
