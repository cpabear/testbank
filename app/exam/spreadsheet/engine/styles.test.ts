import { describe, expect, it } from "vitest";
import { formatValue } from "./format";
import { borderAt, getCell as cellAt, newSheet, setEdges } from "./workbook";

const createSheet = (name: string) => newSheet(1, name);

const text = (value: number, code: string) => formatValue(value, code)?.text ?? "";

describe("number format codes used by Format Cells", () => {
  it("keeps a fixed denominator", () => {
    expect(text(2.375, "# ?/8")).toBe("2 3/8");
    expect(text(0.5, "# ??/100").trim()).toBe("50/100");
  });

  it("counts elapsed hours past a day", () => {
    expect(text(1.5, "[h]:mm:ss")).toBe("36:00:00");
  });

  it("picks a section by its test", () => {
    const phone = "[<=9999999]###-####;(###) ###-####";
    expect(text(5551234, phone)).toBe("555-1234");
    expect(text(2065551234, phone)).toBe("(206) 555-1234");
  });
});

describe("setEdges", () => {
  const target = { top: 1, left: 1, bottom: 2, right: 2 };
  const thin = { style: "thin", color: "#000000" } as const;

  it("draws the outline on the outer cells only", () => {
    const sheet = setEdges(createSheet("S"), target, { top: thin, bottom: thin, left: thin, right: thin });
    expect(borderAt(sheet, 1, 1, "top")).toEqual(thin);
    expect(borderAt(sheet, 1, 1, "left")).toEqual(thin);
    expect(borderAt(sheet, 1, 1, "bottom")).toBeUndefined();
    expect(borderAt(sheet, 2, 2, "bottom")).toEqual(thin);
    expect(borderAt(sheet, 2, 2, "right")).toEqual(thin);
  });

  it("draws inside lines between cells and diagonals in every cell", () => {
    const dashed = { style: "dashed", color: "#ff0000" } as const;
    const sheet = setEdges(createSheet("S"), target, { across: dashed, upright: dashed, diagonalUp: thin });
    expect(borderAt(sheet, 1, 1, "bottom")).toEqual(dashed);
    expect(borderAt(sheet, 1, 1, "right")).toEqual(dashed);
    expect(borderAt(sheet, 2, 2, "bottom")).toBeUndefined();
    expect(cellAt(sheet, 2, 1)?.style?.diagonalUp).toEqual(thin);
  });

  it("removes an edge given null", () => {
    const drawn = setEdges(createSheet("S"), target, { top: thin });
    const cleared = setEdges(drawn, target, { top: null });
    expect(borderAt(cleared, 1, 1, "top")).toBeUndefined();
  });
});
