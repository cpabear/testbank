import { describe, expect, it } from "vitest";

import { formatNumber, parseEntry } from "./format";
import {
  PANE_WIDTH,
  WORKSPACE_TOP,
  cascadeRect,
  clampPosition,
  popoverSide,
  resizeBox,
  tileRects,
  workspace,
} from "./layout";
import {
  answerKey,
  cellAddress,
  columnLetter,
  gridResponseId,
  journalLineIds,
  journalNoneId,
  journalTableIds,
  reviewResponseId,
  reviewSegments,
  reviewText,
  scoreSimulation,
  simulationAttempted,
} from "./responses";
import { parseRichText, plainText } from "./richtext";
import type { GridBlock, JournalBlock, ReviewDocument, TbsQuestion } from "./types";

describe("rich text", () => {
  it("leaves plain text as one run", () => {
    expect(parseRichText("Cash and equivalents")).toEqual([{ text: "Cash and equivalents" }]);
  });

  it("reads bold, italic and underline", () => {
    expect(parseRichText("a **b** *c* __d__")).toEqual([
      { text: "a " },
      { text: "b", bold: true },
      { text: " " },
      { text: "c", italic: true },
      { text: " " },
      { text: "d", underline: true },
    ]);
  });

  it("nests emphasis", () => {
    expect(parseRichText("**bold *both***")).toEqual([
      { text: "bold ", bold: true },
      { text: "both", bold: true, italic: true },
    ]);
  });

  it("keeps an escaped marker literal", () => {
    expect(parseRichText("5 \\* 3 and a\\_\\_b")).toEqual([{ text: "5 * 3 and a__b" }]);
  });

  it("gives the text alone", () => {
    expect(plainText("**Total** assets, *net*")).toBe("Total assets, net");
  });
});

describe("numeric entry", () => {
  it("reads the number in what was typed, as the exam does", () => {
    expect(parseEntry("12a3456.789")).toBe(123457);
    expect(parseEntry("$1,250")).toBe(1250);
    expect(parseEntry(" 40 000 ")).toBe(40000);
    expect(parseEntry("$100")).toBe(100);
    expect(parseEntry("50%")).toBe(50);
    expect(parseEntry("1e5")).toBe(15);
    expect(parseEntry("5-")).toBe(5);
    expect(parseEntry("12-5")).toBe(12);
  });

  it("reads a minus sign or parentheses as negative", () => {
    expect(parseEntry("-45.5")).toBe(-46);
    expect(parseEntry("(200)")).toBe(-200);
    expect(parseEntry("$-13,500")).toBe(-13500);
  });

  it("keeps at most nine digits", () => {
    expect(parseEntry("1234567890")).toBe(123456789);
    expect(parseEntry("999999999.6")).toBe(999999999);
    expect(parseEntry("-1234567890")).toBe(-123456789);
  });

  it("reads text with no number in it as 0, and only an empty entry as nothing", () => {
    expect(parseEntry("")).toBeNull();
    expect(parseEntry("   ")).toBeNull();
    expect(parseEntry("abc")).toBe(0);
    expect(parseEntry("--5")).toBe(0);
    expect(parseEntry("-")).toBe(0);
    expect(parseEntry(".")).toBe(0);
  });

  it("stops at a second decimal point", () => {
    expect(parseEntry("1.5.9", { style: "number", decimals: 2 })).toBe(1.5);
  });

  it("rounds half away from zero, to the cell's decimals", () => {
    expect(parseEntry("2.5")).toBe(3);
    expect(parseEntry(".5")).toBe(1);
    expect(parseEntry("12.345")).toBe(12);
    expect(parseEntry("-2.5")).toBe(-3);
    expect(parseEntry("1.005", { style: "number", decimals: 2 })).toBe(1.01);
    expect(parseEntry("-0.2")).toBe(0);
    expect(parseEntry("-0.4")).toBe(0);
  });

  it("formats with grouping, and negatives in parentheses", () => {
    expect(formatNumber(123457, { style: "currency" })).toBe("$123,457");
    expect(formatNumber(-46, { style: "currency" })).toBe("($46)");
    expect(formatNumber(1500)).toBe("1,500");
    expect(formatNumber(-200)).toBe("(200)");
    expect(formatNumber(0, { style: "currency" })).toBe("$0");
    expect(formatNumber(4.5, { style: "number", decimals: 1 })).toBe("4.5");
  });
});

describe("exhibit window layout", () => {
  const hd = { width: 1920, height: 1080 };

  it("finds the workspace beside the task", () => {
    expect(workspace(hd)).toEqual({ left: 1005, top: 115, width: 908, height: 955 });
  });

  it("opens windows in a cascade", () => {
    expect(cascadeRect(0, hd)).toEqual({ left: 1005, top: 115, width: 820, height: null });
    expect(cascadeRect(1, hd)).toEqual({ left: 1040, top: 150, width: 820, height: null });
  });

  it("steps a cascade down but no further right than the window fits", () => {
    expect(cascadeRect(3, hd)).toEqual({ left: 1093, top: 220, width: 820, height: null });
    const small = { width: 1366, height: 768 };
    expect(cascadeRect(2, small)).toEqual({ left: 539, top: 382, width: 820, height: null });
  });

  it("starts a cascade again before it leaves the screen", () => {
    const rects = Array.from({ length: 40 }, (_, i) => cascadeRect(i, hd));
    for (const rect of rects) {
      expect(rect.left).toBeLessThan(hd.width - 100);
      expect(rect.top).toBeLessThan(hd.height - 100);
    }
    expect(rects.some((rect, i) => i > 0 && rect.left === 1005)).toBe(true);
  });

  it("tiles two windows side by side", () => {
    expect(tileRects(2, hd)).toEqual([
      { left: 1005, top: 115, width: 454, height: 955 },
      { left: 1459, top: 115, width: 454, height: 955 },
    ]);
  });

  it("tiles one window over the whole workspace, and none at all", () => {
    expect(tileRects(1, hd)).toEqual([workspace(hd)]);
    expect(tileRects(0, hd)).toEqual([]);
  });

  it("tiles three as the exam does, the second window at full height", () => {
    expect(tileRects(3, hd)).toEqual([
      { left: 1005, top: 115, width: 454, height: 478 },
      { left: 1459, top: 115, width: 454, height: 955 },
      { left: 1005, top: 593, width: 454, height: 478 },
    ]);
  });

  it("tiles four as a square, and stretches down a window with none under it", () => {
    const four = tileRects(4, hd);
    expect(new Set(four.map((r) => `${r.left},${r.top}`)).size).toBe(4);
    expect(four.every((r) => r.width === 454 && r.height === 478)).toBe(true);
    const five = tileRects(5, hd);
    expect(five.map((r) => r.height)).toEqual([478, 478, 955, 478, 478]);
  });

  it("covers the workspace when tiled, to within a pixel row", () => {
    for (const count of [1, 2, 3, 4, 5, 7]) {
      const area = tileRects(count, hd).reduce((sum, r) => sum + r.width * r.height, 0);
      expect(Math.abs(area - 908 * 955)).toBeLessThanOrEqual(908);
    }
  });

  it("narrows a window to a workspace that is narrower than one", () => {
    const laptop = { width: 1600, height: 900 };
    expect(workspace(laptop)).toEqual({ left: 1005, top: 115, width: 588, height: 775 });
    expect(cascadeRect(0, laptop)).toEqual({ left: 1005, top: 115, width: 588, height: null });
  });

  it("lays windows over the task, under the exhibit links, on a screen with no room beside it", () => {
    const small = { width: 1366, height: 768 };
    const area = workspace(small);
    expect(area).toEqual({ left: 539, top: 312, width: 820, height: 446 });
    expect(area.left).toBeLessThan(PANE_WIDTH);
    expect(area.top).toBeGreaterThan(WORKSPACE_TOP);
    expect(cascadeRect(0, small)).toEqual({ left: 539, top: 312, width: 820, height: null });
    expect(tileRects(2, small).map((r) => r.left)).toEqual([539, 949]);
  });

  it("keeps a window on the smallest screen the exam is laid out for", () => {
    const smallest = { width: 1100, height: 600 };
    const rect = cascadeRect(0, smallest);
    expect(rect.left).toBeGreaterThanOrEqual(8);
    expect(rect.left + rect.width).toBeLessThanOrEqual(smallest.width);
  });

  it("keeps a dragged title bar reachable", () => {
    expect(clampPosition(-2000, -50, 820, hd)).toEqual({ left: -740, top: 0 });
    expect(clampPosition(5000, 5000, 820, hd)).toEqual({ left: 1840, top: 1040 });
    expect(clampPosition(1100, 300, 820, hd)).toEqual({ left: 1100, top: 300 });
  });

  it("resizes from the edge that is pulled and holds the opposite one", () => {
    const box = { left: 1005, top: 115, width: 820, height: 700 };
    expect(resizeBox(box, "e", 40, 99, hd)).toEqual({ ...box, width: 860 });
    expect(resizeBox(box, "s", 99, -100, hd)).toEqual({ ...box, height: 600 });
    expect(resizeBox(box, "w", -50, 0, hd)).toEqual({ ...box, left: 955, width: 870 });
    expect(resizeBox(box, "nw", 20, 30, hd)).toEqual({
      left: 1025,
      top: 145,
      width: 800,
      height: 670,
    });
  });

  it("stops a resize at the smallest window and at the edges of the screen", () => {
    const box = { left: 1005, top: 115, width: 820, height: 700 };
    // Pulled far past the opposite edge, the window holds its smallest size where it stands.
    expect(resizeBox(box, "w", 2000, 0, hd)).toEqual({ ...box, left: 1525, width: 300 });
    expect(resizeBox(box, "n", 0, 2000, hd)).toEqual({ ...box, top: 665, height: 150 });
    expect(resizeBox(box, "n", 0, -500, hd)).toEqual({ ...box, top: 0, height: 815 });
    expect(resizeBox(box, "s", 0, 2000, hd).height).toBe(1080 - 115);
  });
});

describe("numeric entry box placement", () => {
  const room = { top: 300, right: 400, bottom: 300, left: 400 };

  it("opens on the right of a cell with room there, as the exam does", () => {
    expect(popoverSide(room)).toBe("right");
    // The amount column of a grid: the row labels are on the left, and stay in sight.
    expect(popoverSide({ top: 456, right: 474, bottom: 400, left: 240 })).toBe("right");
  });

  it("opens on the left of a cell near the right edge of the response area", () => {
    expect(popoverSide({ ...room, right: 235 })).toBe("left");
    expect(popoverSide({ ...room, right: 236 })).toBe("right");
  });

  it("opens above or below a cell near the top or bottom edge", () => {
    expect(popoverSide({ ...room, top: 40 })).toBe("bottom");
    expect(popoverSide({ ...room, top: 41 })).toBe("right");
    expect(popoverSide({ ...room, bottom: 40 })).toBe("top");
    expect(popoverSide({ ...room, right: 100, left: 100 })).toBe("top");
    expect(popoverSide({ top: 115, right: 100, bottom: 116, left: 100 })).toBe("bottom");
  });

  it("falls back to the left with no room anywhere", () => {
    expect(popoverSide({ top: 100, right: 100, bottom: 100, left: 100 })).toBe("left");
  });
});

const grid: GridBlock = {
  kind: "grid",
  id: "g",
  widths: [300, 120, 200],
  rows: [
    [
      { kind: "head", text: "Item" },
      { kind: "head", text: "Amount" },
      { kind: "head", text: "Conclusion" },
    ],
    [
      { kind: "text", text: "First" },
      { kind: "number", format: { style: "currency" }, answer: 1500, why: "Because." },
      { kind: "options", options: ["Yes", "No"], answer: 1, why: "It is **not**." },
    ],
  ],
};

const review: ReviewDocument = {
  kind: "review",
  id: "r",
  blocks: [
    { kind: "fields", rows: [["To", "File"]] },
    {
      kind: "p",
      parts: [
        "The balance ",
        {
          id: "s1",
          original: "was accepted",
          alternatives: ["was tested", "was ignored"],
          answer: 0,
          why: "w1",
        },
        ".",
      ],
    },
    {
      kind: "ul",
      items: [
        [
          {
            id: "s2",
            original: "Keep this",
            alternatives: ["Change this"],
            answer: "original",
            why: "w2",
          },
        ],
        ["Plain item"],
        [
          {
            id: "s3",
            original: "Drop this",
            alternatives: ["Or this"],
            answer: "delete",
            why: "w3",
          },
        ],
      ],
    },
  ],
};

const entry: JournalBlock = {
  kind: "journal",
  id: "j1",
  accounts: ["Accounts receivable", "Cash", "Sales revenue"],
  lines: 4,
  answer: [
    { account: "Sales revenue", debit: 48000 },
    { account: "Accounts receivable", credit: 48000 },
  ],
  why: ["Reverse the sale."],
};

const noEntry: JournalBlock = { ...entry, id: "j2", answer: "none", why: ["Nothing to record."] };

const question: TbsQuestion = {
  kind: "tbs",
  id: "q",
  exhibits: [],
  body: [{ kind: "p", text: "Do the task." }, grid, review, entry, noEntry],
};

describe("responses", () => {
  it("addresses cells as a spreadsheet does", () => {
    expect(columnLetter(0)).toBe("A");
    expect(columnLetter(25)).toBe("Z");
    expect(columnLetter(26)).toBe("AA");
    expect(cellAddress(1, 2)).toBe("C2");
    expect(gridResponseId(grid, 1, 1)).toBe("g.B2");
  });

  it("lists a document's segments in reading order", () => {
    expect(reviewSegments(review).map((s) => s.id)).toEqual(["s1", "s2", "s3"]);
    expect(reviewResponseId(review, reviewSegments(review)[0])).toBe("r.s1");
  });

  it("reads a segment as its accepted revision", () => {
    const [first] = reviewSegments(review);
    expect(reviewText(first, undefined)).toBe("was accepted");
    expect(reviewText(first, "original")).toBe("was accepted");
    expect(reviewText(first, "1")).toBe("was ignored");
    expect(reviewText(first, "delete")).toBeNull();
  });

  it("names every response of a journal entry's table", () => {
    expect(journalTableIds(entry)).toHaveLength(12);
    expect(journalTableIds(entry)).toContain("j1.3.credit");
    expect(journalTableIds(entry)).not.toContain(journalNoneId(entry));
  });

  it("counts one response per cell, per segment and per entry", () => {
    expect(scoreSimulation(question, {})).toEqual({ correct: 0, total: 7 });
  });

  it("counts a table as attempted by one response, and a document by one to every passage", () => {
    const table = { ...question, body: [grid] };
    expect(simulationAttempted(table, {})).toBe(false);
    expect(simulationAttempted(table, { "g.C2": "1" })).toBe(true);
    const document = { ...question, body: [review] };
    expect(simulationAttempted(document, { "r.s1": "0", "r.s2": "original" })).toBe(false);
    expect(
      simulationAttempted(document, { "r.s1": "0", "r.s2": "original", "r.s3": "delete" }),
    ).toBe(true);
  });

  it("counts a journal entry as attempted by any cell, or by the box above it", () => {
    const only = { ...question, body: [entry] };
    expect(simulationAttempted(only, {})).toBe(false);
    expect(simulationAttempted(only, { [journalLineIds(entry, 2).debit]: "5" })).toBe(true);
    expect(simulationAttempted(only, { [journalNoneId(entry)]: "1" })).toBe(true);
  });

  it("counts a task as attempted only when every area that asks for a response is", () => {
    const all = {
      "g.B2": "1",
      "r.s1": "0",
      "r.s2": "0",
      "r.s3": "0",
      [journalLineIds(entry, 0).account]: "0",
      [journalNoneId(noEntry)]: "1",
    };
    expect(simulationAttempted(question, all)).toBe(true);
    for (const id of Object.keys(all)) {
      const missing = Object.fromEntries(Object.entries(all).filter(([key]) => key !== id));
      expect(simulationAttempted(question, missing)).toBe(false);
    }
    const reading: GridBlock = { ...grid, id: "x", rows: [[{ kind: "text", text: "Total" }]] };
    expect(simulationAttempted({ ...question, body: [reading, grid] }, { "g.B2": "1" })).toBe(true);
  });

  it("marks cells and segments against the key", () => {
    const score = scoreSimulation(question, {
      "g.B2": "1500",
      "g.C2": "0",
      "r.s1": "0",
      "r.s2": "original",
      "r.s3": "0",
    });
    expect(score.correct).toBe(3);
  });

  it("accepts a journal entry's lines in any order and on any rows", () => {
    const a = journalLineIds(entry, 3);
    const b = journalLineIds(entry, 0);
    const right = {
      [a.account]: "0",
      [a.credit]: "48000",
      [b.account]: "2",
      [b.debit]: "48000",
    };
    expect(scoreSimulation({ ...question, body: [entry] }, right)).toEqual({
      correct: 1,
      total: 1,
    });
  });

  it("rejects a journal entry with a wrong side, amount, account or extra line", () => {
    const a = journalLineIds(entry, 0);
    const b = journalLineIds(entry, 1);
    const c = journalLineIds(entry, 2);
    const only = { ...question, body: [entry] };
    const right = { [a.account]: "2", [a.debit]: "48000", [b.account]: "0", [b.credit]: "48000" };
    const wrong = [
      { ...right, [a.debit]: "4800" },
      { [a.account]: "2", [a.credit]: "48000", [b.account]: "0", [b.debit]: "48000" },
      { ...right, [b.account]: "1" },
      { ...right, [c.account]: "1" },
      { [a.account]: "2", [a.debit]: "48000" },
      { ...right, [journalNoneId(entry)]: "1" },
      {},
    ];
    for (const responses of wrong) expect(scoreSimulation(only, responses).correct).toBe(0);
  });

  it("wants the box checked when no entry is required", () => {
    const only = { ...question, body: [noEntry] };
    expect(scoreSimulation(only, { [journalNoneId(noEntry)]: "1" }).correct).toBe(1);
    expect(scoreSimulation(only, {}).correct).toBe(0);
  });

  it("writes the answer key section by section", () => {
    const key = answerKey(question);
    expect(key.map((section) => section.kind)).toEqual(["cells", "cells", "journal", "journal"]);
    expect(key[0]).toEqual({
      kind: "cells",
      heading: "Cell",
      rows: [
        { label: "B2", answer: "$1,500", why: "Because." },
        { label: "C2", answer: "No", why: "It is **not**." },
      ],
    });
    expect(key[1]).toMatchObject({
      heading: "Original Text",
      rows: [
        { label: "was accepted", answer: "was tested" },
        { label: "Keep this", answer: "*[Original text]* Keep this" },
        { label: "Drop this", answer: "*[Delete Text]*" },
      ],
    });
    expect(key[2]).toMatchObject({
      number: 1,
      lines: [
        { account: "Sales revenue", debit: "48,000", credit: "" },
        { account: "Accounts receivable", debit: "", credit: "48,000" },
      ],
    });
    expect(key[3]).toMatchObject({ number: 2, lines: "none" });
  });

  it("keeps markup characters in an answer literal", () => {
    const starred: GridBlock = {
      ...grid,
      rows: [[{ kind: "options", options: ["2 * 3_x"], answer: 0, why: "" }]],
    };
    const [section] = answerKey({ ...question, body: [starred] });
    expect(section.kind === "cells" && plainText(section.rows[0].answer)).toBe("2 * 3_x");
  });
});
