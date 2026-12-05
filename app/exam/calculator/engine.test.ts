import { describe, expect, it } from "vitest";

import {
  type CalcKey,
  type CalcState,
  TAPE_RULE,
  initialCalcState,
  keyFromKeyboard,
  press,
  splitTapeLine,
} from "./engine";

const run = (keys: CalcKey[], from: CalcState = initialCalcState) =>
  keys.reduce(press, from);

/** Splits "12+3=" into keys. Multi-character keys go in as separate array items. */
const k = (...parts: string[]) =>
  parts.flatMap((part) =>
    /^(1\/x|CE|C|MC|MR|MS|M\+|M-|CLEAR TAPE)$/.test(part)
      ? [part as CalcKey]
      : (part.split("") as CalcKey[]),
  );

const R = TAPE_RULE;

/**
 * Each case is a sequence keyed into the reference calculator on 2026-12-04,
 * with the display and tape it produced.
 */
describe("matches the reference calculator", () => {
  const cases: [name: string, keys: CalcKey[], display: string, tape: string[]][] = [
    ["adds", k("12+3="), "15", ["12", "3+", R, "15="]],
    ["has no operator precedence", k("2+3×4="), "20", ["2", "3+", "4x", R, "20="]],
    ["keeps the first of two operators", k("8×-2="), "16", ["8", "8", "2x", R, "16="]],
    ["keeps the first of two operators (2)", k("9-+4="), "5", ["9", "9", "4-", R, "5="]],
    ["equals alone does nothing", k("5="), "5", []],
    ["equals with no right-hand side reuses the total", k("5+="), "10", ["5", "5+", R, "10="]],
    ["repeats the last operation on a second equals", k("2+3=="), "8", ["2", "3+", R, "5=", "3+", R, "8="]],
    ["CE clears only the entry", k("5+3", "CE", "4="), "9", ["5", "4+", R, "9="]],
    ["rounds to 12 significant digits", k("10÷3="), "3.33333333333", ["10", "3÷", R, "3.33333333333="]],
    ["rounds away binary noise", k("0.1+0.2="), "0.3", ["0.1", "0.2+", R, "0.3="]],
    ["rounds at every step", k("1÷3×3="), "0.999999999999", ["1", "3÷", "3x", R, "0.999999999999="]],
    ["percent of the total, multiplying", k("50×10%"), "5", ["50", "10%x", "5="]],
    ["percent then equals, multiplying", k("50×10%="), "250", ["50", "10%x", "5=", "5x", R, "250="]],
    ["percent of the total, adding", k("200+10%="), "220", ["200", "10%+", "20=", "20+", R, "220="]],
    ["percent twice", k("100-5%%="), "95", ["100", "5%-", "5=", "5%-", "5=", "5-", R, "95="]],
    ["percent with nothing pending is zero", k("50%"), "0", ["50%", "0="]],
    ["square root", k("9√"), "3", ["9√", R, "3="]],
    ["square root of 2", k("2√"), "1.41421356237", ["2√", R, "1.41421356237="]],
    ["square root as a right-hand side", k("4+5√="), "6.2360679775", ["4", "5√", R, "2.2360679775=", "2.2360679775+", R, "6.2360679775="]],
    ["reciprocal after a result", k("9√", "1/x"), "0.333333333333", ["9√", R, "3=", "31/x", R, "0.333333333333="]],
    ["continues from a result", k("6×7=+1="), "43", ["6", "7x", R, "42=", "42", "1+", R, "43="]],
    ["a digit after a result starts over", k("6×7=5+1="), "6", ["6", "7x", R, "42=", "5", "1+", R, "6="]],
    ["division by zero", k("1÷0="), "Divide By Zero Error", ["1", "0÷", R, "Divide By Zero Error"]],
    ["reciprocal of zero", k("0", "1/x"), "Divide By Zero Error", ["01/x", R, "Divide By Zero Error"]],
    ["square root of a negative", k("4±√"), "Invalid Input Error", ["-4√", R, "Invalid Input Error"]],
    ["overflow", k("999999999999×999999999999="), "Overflow Error", ["999,999,999,999", "999,999,999,999x", R, "Overflow Error"]],
    ["groups thousands", k("1234567.5+1="), "1,234,568.5", ["1,234,567.5", "1+", R, "1,234,568.5="]],
    ["C is printed on the tape", k("4", "MS", "C"), "0", ["4MS", "Clear"]],
  ];

  it.each(cases)("%s", (_name, keys, display, tape) => {
    const state = run(keys);
    expect(state.display).toBe(display);
    expect(state.tape).toEqual(tape);
  });
});

describe("entry", () => {
  it.each([
    [".5", "0.5"],
    ["1.50", "1.50"],
    ["007", "7"],
    ["1..2", "1.2"],
    ["12345678901234567890", "123,456,789,012"],
    ["123⌫", "12"],
    ["7⌫", "0"],
    ["12±", "-12"],
    ["12±⌫⌫", "0"],
  ])("%s shows %s", (keys, display) => {
    expect(run(k(keys)).display).toBe(display);
  });

  it("does not negate zero", () => {
    expect(run(k("±")).display).toBe("0");
  });

  it("leaves a result alone on backspace", () => {
    expect(run(k("6×7=⌫")).display).toBe("42");
  });
});

describe("errors", () => {
  it("a digit starts a new calculation", () => {
    const state = run(k("1÷0=7+1="));
    expect(state.display).toBe("8");
    expect(state.tape.slice(-4)).toEqual(["7", "1+", R, "8="]);
  });

  it("ignores operators until cleared", () => {
    const error = run(k("1÷0="));
    expect(run(k("+="), error)).toEqual(error);
  });
});

describe("memory", () => {
  it("stores, accumulates and recalls", () => {
    const state = run(k("5", "M+", "3", "M-", "MR"));
    expect(state.display).toBe("2");
    expect(state.memory).toBe(2);
    expect(state.tape).toEqual(["5M+", "3M-", "2MR"]);
  });

  it("survives C, and a recalled value works as a right-hand side", () => {
    const state = run(k("MC", "4", "MS", "C", "MR", "+", "MR", "="));
    expect(state.display).toBe("8");
    expect(state.tape).toEqual(["0MC", "4MS", "Clear", "4MR", "4", "4MR", "4+", R, "8="]);
  });

  it("a digit after storing starts a new number", () => {
    expect(run(k("12", "MS", "3")).display).toBe("3");
  });
});

describe("tape", () => {
  it("clears without touching the calculation", () => {
    const state = run(k("12+3", "CLEAR TAPE", "="));
    expect(state.display).toBe("15");
    expect(state.tape).toEqual(["3+", R, "15="]);
  });
});

describe("paste", () => {
  const paste = (text: string, from: CalcState = initialCalcState) => press(from, { paste: text });

  it.each([
    ["1,234.5", "1,234.5", 1234.5],
    ["  -42 ", "-42", -42],
    ["+7", "7", 7],
    [".25", "0.25", 0.25],
    ["12.50", "12.50", 12.5],
    ["0.1234567890123", "0.123456789012", 0.123456789012],
    ["123456789012", "123,456,789,012", 123456789012],
  ])("%s shows %s", (text, display, value) => {
    const state = paste(text);
    expect(state.display).toBe(display);
    expect(state.value).toBe(value);
    expect(state.error).toBeNull();
    expect(state.tape).toEqual([]);
  });

  it.each([
    ["abc", "Paste Error"],
    ["$100", "Paste Error"],
    ["12 34", "Paste Error"],
    ["", "Paste Error"],
    ["1234567890123", "Overflow Error"],
    ["1e5", "Overflow Error"],
  ])("%s is an error: %s", (text, message) => {
    const state = paste(text, run(k("5+")));
    expect(state.display).toBe(message);
    expect(state.error).toBe(message);
    expect(state.tape).toEqual(["5", message]);
    // The calculation in progress is gone, as after any error.
    expect(state.op).toBeNull();
  });

  it("works as the right-hand side of a pending operation", () => {
    const state = run(k("="), paste("1,000", run(k("250+"))));
    expect(state.display).toBe("1,250");
    expect(state.tape).toEqual(["250", "1,000+", R, "1,250="]);
  });

  it("is replaced by the next digit typed, as a result is", () => {
    expect(run(k("3"), paste("12")).display).toBe("3");
  });

  it("is extended by digits when pasted in the middle of a number", () => {
    expect(run(k("3"), paste("12", run(k("9")))).display).toBe("123");
  });

  it("does nothing while an error is showing", () => {
    const error = run(k("1÷0="));
    expect(paste("5", error)).toEqual(error);
  });
});

describe("splitting a tape line", () => {
  it.each([
    ["420,000", "420,000", ""],
    ["7.5%x", "7.5%", "x"],
    ["31,500=", "31,500", "="],
    ["9√", "9", "√"],
    ["31/x", "3", "1/x"],
    ["4M+", "4", "M+"],
    ["-5-", "-5", "-"],
    ["-5", "-5", ""],
    ["7.5%", "7.5%", ""],
    ["Clear", "Clear", ""],
    ["Divide By Zero Error", "Divide By Zero Error", ""],
    [TAPE_RULE, TAPE_RULE, ""],
  ])("%s", (line, value, operation) => {
    expect(splitTapeLine(line)).toEqual([value, operation]);
  });

  it("splits every line the calculator prints after a number", () => {
    const state = run(k("12+3×4÷5-6=", "MS", "M+", "M-", "MR", "MC", "9√", "4", "1/x"));
    for (const line of state.tape) {
      const [value, operation] = splitTapeLine(line);
      expect(value + operation).toBe(line);
      if (line !== R && /[^\d.,-]$/.test(line)) expect(operation).not.toBe("");
    }
  });
});

describe("keyboard", () => {
  it.each([
    ["7", "7"],
    ["*", "×"],
    ["/", "÷"],
    ["Enter", "="],
    ["Backspace", "⌫"],
    ["Delete", "CE"],
  ])("%s is %s", (key, expected) => {
    expect(keyFromKeyboard(key)).toBe(expected);
  });

  it("ignores keys that are not on the calculator", () => {
    expect(keyFromKeyboard("a")).toBeNull();
    expect(keyFromKeyboard("Tab")).toBeNull();
  });
});
