import { describe, expect, it } from "vitest";
import { Calc } from "./evaluate";
import { RULE_FORMATS, addRule, clearRules, describeRule, rangesName, ruleLooks, scalePoints, subtractRange } from "./rules";
import type { RuleDraft, RuleReader } from "./rules";
import { newWorkbook, setCellInput } from "./workbook";
import type { CellState, RuleTest, Sheet } from "./workbook";

const RED = RULE_FORMATS[0].format;
const COLUMN = { top: 0, left: 0, bottom: 5, right: 0 };

/** Column A holds 10, 20, 30, 40, 50 and 20; column B the words beside them. */
function sample(): Sheet {
  let sheet = newWorkbook().sheets[0];
  ["10", "20", "30", "40", "50", "20"].forEach((text, row) => (sheet = setCellInput(sheet, row, 0, text)));
  ["apple", "pear", "Apple pie", "", "=1/0", "plum"].forEach((text, row) => (sheet = text === "" ? sheet : setCellInput(sheet, row, 1, text)));
  return sheet;
}

function reader(sheet: Sheet, inState?: RuleReader["inState"]): RuleReader {
  const calc = new Calc({ sheets: [sheet], nextId: 2, names: [] });
  return { value: (row, col) => calc.value(0, row, col), compute: (formula, row, col) => calc.compute(0, row, col, formula), today: 46000, inState };
}

/** The rows of a column that a highlight rule marks. */
function marked(test: RuleTest, range = COLUMN, sheet = sample()): number[] {
  const ruled = addRule(sheet, [range], { kind: "highlight", test, format: RED });
  const look = ruleLooks(ruled, reader(ruled));
  const rows: number[] = [];
  for (let row = range.top; row <= range.bottom; row += 1) if (look(row, range.left)?.style) rows.push(row);
  return rows;
}

describe("highlight rules", () => {
  it("compare a cell's value", () => {
    expect(marked({ kind: "value", op: ">", a: "25" })).toEqual([2, 3, 4]);
    expect(marked({ kind: "value", op: "between", a: "20", b: "40" })).toEqual([1, 2, 3, 5]);
    expect(marked({ kind: "value", op: "notBetween", a: "20", b: "40" })).toEqual([0, 4]);
    expect(marked({ kind: "value", op: "=", a: "20" })).toEqual([1, 5]);
  });

  it("take a formula as the value to compare with", () => {
    expect(marked({ kind: "value", op: ">=", a: "=A3+5" })).toEqual([3, 4]);
  });

  it("look for text without minding its case", () => {
    const words = { top: 0, left: 1, bottom: 5, right: 1 };
    expect(marked({ kind: "text", op: "contains", text: "APPLE" }, words)).toEqual([0, 2]);
    expect(marked({ kind: "text", op: "begins", text: "p" }, words)).toEqual([1, 5]);
    expect(marked({ kind: "blank", blank: true }, words)).toEqual([3]);
    expect(marked({ kind: "error", error: true }, words)).toEqual([4]);
  });

  it("rank values, counting ties", () => {
    expect(marked({ kind: "rank", count: 2, bottom: false, percent: false })).toEqual([3, 4]);
    expect(marked({ kind: "rank", count: 2, bottom: true, percent: false })).toEqual([0, 1, 5]);
    expect(marked({ kind: "rank", count: 50, bottom: false, percent: true })).toEqual([2, 3, 4]);
  });

  it("measure against the average", () => {
    // The six values average 28.33.
    expect(marked({ kind: "average", how: "above" })).toEqual([2, 3, 4]);
    expect(marked({ kind: "average", how: "below" })).toEqual([0, 1, 5]);
    expect(marked({ kind: "average", how: "above1" })).toEqual([4]);
  });

  it("find repeated and single values", () => {
    expect(marked({ kind: "repeat", unique: false })).toEqual([1, 5]);
    expect(marked({ kind: "repeat", unique: true })).toEqual([0, 2, 3, 4]);
  });

  it("find dates near today", () => {
    let sheet = newWorkbook().sheets[0];
    [45999, 46000, 46001, 45990].forEach((serial, row) => (sheet = setCellInput(sheet, row, 0, String(serial))));
    const dates = { top: 0, left: 0, bottom: 3, right: 0 };
    expect(marked({ kind: "date", when: "yesterday" }, dates, sheet)).toEqual([0]);
    expect(marked({ kind: "date", when: "today" }, dates, sheet)).toEqual([1]);
    expect(marked({ kind: "date", when: "last7" }, dates, sheet)).toEqual([0, 1]);
  });

  it("move a formula along with each cell it is tried on", () => {
    expect(marked({ kind: "formula", formula: "=A1>=30" })).toEqual([2, 3, 4]);
    expect(marked({ kind: "formula", formula: "=A1=$A$2" })).toEqual([1, 5]);
  });
});

describe("rules that draw", () => {
  const drawn = (draft: RuleDraft) => {
    const sheet = addRule(sample(), [COLUMN], draft);
    return ruleLooks(sheet, reader(sheet));
  };

  it("grade a fill between the colors of a scale", () => {
    const look = drawn({ kind: "scale", points: scalePoints(["#000000", "#ffffff"]) });
    expect(look(0, 0)?.style?.fill).toBe("#000000");
    expect(look(4, 0)?.style?.fill).toBe("#ffffff");
    expect(look(2, 0)?.style?.fill).toBe("#808080");
  });

  it("size a data bar from nought to the largest value", () => {
    const look = drawn({ kind: "bar", color: "#638ec6", gradient: true, min: { type: "min", color: "" }, max: { type: "max", color: "" } });
    expect(look(4, 0)?.bar?.fraction).toBe(1);
    expect(look(0, 0)?.bar?.fraction).toBeCloseTo(0.2);
    expect(look(0, 1)).toBeUndefined();
  });

  it("give the best icon to the highest values", () => {
    const look = drawn({ kind: "icons", set: "arrows3" });
    expect(look(4, 0)?.icon?.index).toBe(0);
    expect(look(2, 0)?.icon?.index).toBe(1);
    expect(look(0, 0)?.icon?.index).toBe(2);
    expect(drawn({ kind: "icons", set: "arrows3", reverse: true, iconOnly: true })(0, 0)).toMatchObject({ icon: { index: 0 }, hideText: true });
  });

  it("format by state when told which cells are in it", () => {
    const sheet = addRule(sample(), [{ top: 0, left: 0, bottom: 5, right: 1 }], { kind: "state", state: "hover", scope: "row", format: RED });
    const look = ruleLooks(sheet, reader(sheet, (state: CellState, row: number) => state === "hover" && row === 2));
    expect(look(2, 1)?.style).toEqual(RED);
    expect(look(3, 1)).toBeUndefined();
  });
});

describe("the list of rules", () => {
  const big = { kind: "highlight", test: { kind: "value", op: ">", a: "25" }, format: { fill: "#111111" } } as const;
  const all = { kind: "highlight", test: { kind: "value", op: ">", a: "0" }, format: { fill: "#222222", bold: true } } as const;

  it("tries the newest rule first and lets it win where two disagree", () => {
    const sheet = addRule(addRule(sample(), [COLUMN], all), [COLUMN], big);
    expect(sheet.rules.map((rule) => rule.id)).toEqual([2, 1]);
    const look = ruleLooks(sheet, reader(sheet));
    expect(look(4, 0)?.style).toEqual({ fill: "#111111", bold: true });
    expect(look(0, 0)?.style).toEqual({ fill: "#222222", bold: true });
  });

  it("stops at a rule marked Stop If True", () => {
    const sheet = addRule(addRule(sample(), [COLUMN], all), [COLUMN], big);
    const stopping = { ...sheet, rules: sheet.rules.map((rule, index) => (index === 0 ? { ...rule, stop: true } : rule)) };
    expect(ruleLooks(stopping, reader(stopping))(4, 0)?.style).toEqual({ fill: "#111111" });
  });

  it("cuts a range out of a rule", () => {
    expect(subtractRange({ top: 0, left: 0, bottom: 4, right: 2 }, { top: 1, left: 1, bottom: 2, right: 1 })).toEqual([
      { top: 0, left: 0, bottom: 0, right: 2 },
      { top: 3, left: 0, bottom: 4, right: 2 },
      { top: 1, left: 0, bottom: 2, right: 0 },
      { top: 1, left: 2, bottom: 2, right: 2 },
    ]);
    const sheet = addRule(sample(), [COLUMN], big);
    expect(rangesName(clearRules(sheet, [{ top: 2, left: 0, bottom: 3, right: 5 }]).rules[0].ranges)).toBe("A1:A2,A5:A6");
    expect(clearRules(sheet, [COLUMN]).rules).toEqual([]);
    expect(clearRules(sheet).rules).toEqual([]);
  });

  it("names a rule for the manager", () => {
    expect(describeRule(big)).toBe("Cell Value > 25");
    expect(describeRule({ kind: "highlight", test: { kind: "rank", count: 10, bottom: false, percent: true }, format: RED })).toBe("Top 10%");
    expect(describeRule({ kind: "highlight", test: { kind: "formula", formula: "A1>3" }, format: RED })).toBe("Formula: =A1>3");
    expect(describeRule({ kind: "icons", set: "arrows3" })).toBe("Icon Set");
  });
});
