import type { Choice, StemBlock } from "~/exam/types";

/** Shorthands for writing questions compactly. */
export const p = (text: string): StemBlock => ({ kind: "p", text });

export const ul = (...items: string[]): StemBlock => ({ kind: "ul", items });

export const table = (...rows: [label: string, value: string][]): StemBlock => ({
  kind: "table",
  rows,
});

/** Four answer choices, lettered A to D in the order given. */
export function choices(a: string, b: string, c: string, d: string): Choice[] {
  return [
    { id: "A", text: a },
    { id: "B", text: b },
    { id: "C", text: c },
    { id: "D", text: d },
  ];
}
