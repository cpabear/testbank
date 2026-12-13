/**
 * ISNUMBER, as the sample test's spreadsheet (SpreadJS 16.0.0) has it: the
 * values it gave for these formulas over the same cells. It is looser than
 * Excel's: TRUE and FALSE count as numbers, and so does text that reads as a
 * plain number, though not text that needs a format to be one.
 */
import { describe, expect, it } from "vitest";

import { parseCellName } from "./address";
import { Calc } from "./evaluate";
import { CellError } from "./values";
import { mapSheet, newWorkbook, setCellInput, setCellValue } from "./workbook";

/** The cells, as the sample had them: a formula where one starts with "=", otherwise the value as it is. */
const CELLS: Record<string, string | boolean> = {
  S1: true,
  S2: "0x1A",
  S3: "  ",
  S4: "-5",
  S5: "+3",
  S6: ".5",
  S7: "5.",
  S8: "1e400",
  S9: "1 000",
  S10: "3 1/2",
  S11: "1/2",
  S12: "Infinity",
  S13: "0b11",
  S14: "5 ",
  S15: "\t5",
  S16: "1E-3",
  S17: "-0",
  S18: "1e",
  S19: "NaN",
  S20: "00012",
  S21: "1.2.3",
  S22: "\u0663",
  S23: false,
  S24: "=DATE(2026,1,1)",
  S25: "=1/0",
  S26: "",
  S27: "=\"\"",
  S28: "5e+2",
  S29: "0o7",
  S30: "-Infinity",
};

const CASES: [string, number | boolean][] = [
  ["=ISNUMBER(S1)", true],
  ["=ISNUMBER(S2)", true],
  ["=ISNUMBER(S3)", false],
  ["=ISNUMBER(S4)", true],
  ["=ISNUMBER(S5)", true],
  ["=ISNUMBER(S6)", true],
  ["=ISNUMBER(S7)", true],
  ["=ISNUMBER(S8)", true],
  ["=ISNUMBER(S9)", false],
  ["=ISNUMBER(S10)", false],
  ["=ISNUMBER(S11)", false],
  ["=ISNUMBER(S12)", true],
  ["=ISNUMBER(S13)", true],
  ["=ISNUMBER(S14)", true],
  ["=ISNUMBER(S15)", true],
  ["=ISNUMBER(S16)", true],
  ["=ISNUMBER(S17)", true],
  ["=ISNUMBER(S18)", false],
  ["=ISNUMBER(S19)", false],
  ["=ISNUMBER(S20)", true],
  ["=ISNUMBER(S21)", false],
  ["=ISNUMBER(S22)", false],
  ["=ISNUMBER(S23)", true],
  ["=ISNUMBER(S24)", true],
  ["=ISNUMBER(S25)", false],
  ["=ISNUMBER(S26)", false],
  ["=ISNUMBER(S27)", false],
  ["=ISNUMBER(S28)", true],
  ["=ISNUMBER(S29)", true],
  ["=ISNUMBER(S30)", true],
  ["=ISNUMBER(\"0x1A\")", true],
  ["=ISNUMBER(\"  \")", false],
  ["=ISNUMBER(\"-5\")", true],
  ["=ISNUMBER(\"+3\")", true],
  ["=ISNUMBER(\".5\")", true],
  ["=ISNUMBER(\"5.\")", true],
  ["=ISNUMBER(\"1e400\")", true],
  ["=ISNUMBER(\"1 000\")", false],
  ["=ISNUMBER(\"Infinity\")", true],
  ["=ISNUMBER(\"0b11\")", true],
  ["=ISNUMBER(\"5 \")", true],
  ["=ISNUMBER(\"1E-3\")", true],
  ["=ISNUMBER(\"NaN\")", false],
  ["=ISNUMBER(\"00012\")", true],
  ["=ISNUMBER(\"1e\")", false],
  ["=ISNUMBER(\"\")", false],
  ["=ISNUMBER(TRUE)", true],
  ["=ISNUMBER(FALSE)", true],
  ["=ISNUMBER(1)", true],
  ["=ISNUMBER(S1:S1)", true],
  ["=ISNUMBER(\"5\"&\"\")", true],
  ["=ISNUMBER(TEXT(5,\"0\"))", true],
  ["=SUMPRODUCT(--ISNUMBER(S1:S30))", 19],
  ["=ISNUMBER(S2:S3)", false],
  ["=ISNUMBER(S4:S5)", false],
  ["=ISNUMBER(Z1)", false],
  ["=ISTEXT(S4)", true],
  ["=ISNONTEXT(S4)", false],
  ["=ISEVEN(S4)", false],
  ["=ISNUMBER(N(S4))", true],
  ["=ISNUMBER(VALUE(S4))", true],
  ["=ISNUMBER(\" 8 \")", true],
];

function value(formula: string) {
  const at = parseCellName("K30")!;
  const workbook = mapSheet(newWorkbook(), 0, (sheet) => {
    let next = sheet;
    for (const [name, entry] of Object.entries(CELLS)) {
      const { row, col } = parseCellName(name)!;
      next = typeof entry === "string" && entry.startsWith("=")
        ? setCellInput(next, row, col, entry)
        : setCellValue(next, row, col, entry);
    }
    return setCellInput(next, at.row, at.col, formula);
  });
  const result = new Calc(workbook).value(0, at.row, at.col);
  return result instanceof CellError ? result.code : result;
}

describe("ISNUMBER, as the sample test's spreadsheet answers it", () => {
  it.each(CASES)("%s", (formula, expected) => {
    expect(value(formula)).toBe(expected);
  });
});
