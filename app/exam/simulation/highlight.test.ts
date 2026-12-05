import { describe, expect, it } from "vitest";

import { type Span, addSpan, removeSpans } from "./highlight";

describe("adding a highlight", () => {
  it("keeps separate highlights apart, in order", () => {
    expect(addSpan([[20, 30]], [0, 5])).toEqual([
      [0, 5],
      [20, 30],
    ]);
  });

  it("merges highlights that overlap or touch", () => {
    const spans: Span[] = [
      [0, 5],
      [10, 15],
      [30, 40],
    ];
    expect(addSpan(spans, [4, 10])).toEqual([
      [0, 15],
      [30, 40],
    ]);
    expect(addSpan(spans, [12, 13])).toEqual(spans);
  });

  it("ignores an empty span", () => {
    expect(addSpan([[0, 5]], [7, 7])).toEqual([[0, 5]]);
  });
});

describe("removing highlights", () => {
  const spans: Span[] = [
    [0, 10],
    [20, 30],
    [40, 50],
  ];

  it("removes each highlight the selection touches, as a whole", () => {
    expect(removeSpans(spans, [25, 26])).toEqual([
      [0, 10],
      [40, 50],
    ]);
    expect(removeSpans(spans, [5, 45])).toEqual([]);
  });

  it("leaves highlights that only meet the selection at an edge", () => {
    expect(removeSpans(spans, [10, 20])).toEqual(spans);
  });
});
