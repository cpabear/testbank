import { describe, expect, it } from "vitest";

import { typePercent } from "./editing";

describe("typing over a percent cell", () => {
  it("adds the % with the first digit, just after the caret", () => {
    expect(typePercent("5", 1)).toEqual({ text: "5%", waiting: false });
    expect(typePercent("-5", 2)).toEqual({ text: "-5%", waiting: false });
    expect(typePercent("-.5", 3)).toEqual({ text: "-.5%", waiting: false });
    expect(typePercent("-(5", 3)).toEqual({ text: "-(5%", waiting: false });
  });

  it("waits while there is no digit, and gives up once a letter comes before one", () => {
    expect(typePercent("-", 1)).toEqual({ text: "-", waiting: true });
    expect(typePercent("", 0)).toEqual({ text: "", waiting: true });
    expect(typePercent("-a", 2)).toEqual({ text: "-a", waiting: true });
    expect(typePercent("-A1", 3)).toEqual({ text: "-A1", waiting: false });
  });
});
