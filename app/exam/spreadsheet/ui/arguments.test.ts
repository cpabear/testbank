import { describe, expect, it } from "vitest";

import { FUNCTIONS } from "../engine/functions";
import { argumentBoxes, formulaOf } from "./arguments";

const names = (name: string, values: string[] = []) => argumentBoxes(FUNCTIONS[name].syntax, values).map((box) => box.name);

describe("the Function Arguments dialog", () => {
  it("has a box for each argument, the optional ones marked", () => {
    expect(argumentBoxes(FUNCTIONS.PMT.syntax, [])).toEqual([
      { name: "rate", required: true },
      { name: "nper", required: true },
      { name: "pv", required: true },
      { name: "fv", required: false },
      { name: "type", required: false },
    ]);
    expect(names("PI")).toEqual([]);
  });

  it("adds a box each time the last one of a list is filled in", () => {
    expect(names("SUM")).toEqual(["number1", "number2"]);
    expect(names("SUM", ["A1:A4"])).toEqual(["number1", "number2"]);
    expect(names("SUM", ["A1:A4", "B1"])).toEqual(["number1", "number2", "number3"]);
    expect(names("SUM", ["A1", "B1", "C1"])).toEqual(["number1", "number2", "number3", "number4"]);
    expect(names("NPV", ["0.1", "100", "200"])).toEqual(["rate", "value1", "value2", "value3"]);
  });

  it("repeats pairs of arguments in pairs", () => {
    expect(names("SUMIFS")).toEqual(["sum_range", "criteria_range1", "criteria1"]);
    expect(names("SUMIFS", ["C1:C9", "A1:A9", ""])).toEqual([
      "sum_range",
      "criteria_range1",
      "criteria1",
      "criteria_range2",
      "criteria2",
    ]);
  });

  it("writes the formula, leaving out empty boxes at the end only", () => {
    expect(formulaOf("PMT", [])).toBe("PMT()");
    expect(formulaOf("PMT", ["0.05", "10", "1000", "", ""])).toBe("PMT(0.05,10,1000)");
    expect(formulaOf("PMT", ["0.05", "10", " 1000 ", "", "1"])).toBe("PMT(0.05,10,1000,,1)");
  });
});
