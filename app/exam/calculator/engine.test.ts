import { describe, expect, it } from "vitest";

import {
  type CalcKey,
  type CalcState,
  TAPE_RULE,
  initialCalcState,
  keyFromKeyboard,
  press,
  splitTapeLine,
  worksOnError,
} from "./engine";

const run = (keys: CalcKey[], from: CalcState = initialCalcState) =>
  keys.reduce(press, from);

/** Splits "12+3=" into keys. Multi-character keys go in as separate array items. */
const k = (...parts: string[]) =>
  parts.flatMap((part) =>
    /^(1\/x|CE|C|DEL|MC|MR|MS|M\+|M-|CLEAR TAPE)$/.test(part)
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

  // Keyed in on 2026-12-05. DEL is the keyboard's Delete key.
  const moreCases: [name: string, keys: CalcKey[], display: string, tape: string[]][] = [
    ["a number typed after = is the left-hand side of the next =", k("2+3=4="), "7", ["2", "3+", R, "5=", "3+", R, "7="]],
    ["CE after =, then a number", k("2+3=", "CE", "4="), "7", ["2", "3+", R, "5=", "3+", R, "7="]],
    ["CE keeps the pending operation", k("5+3", "CE", "="), "5", ["5", "0+", R, "5="]],
    ["CE before the right-hand side", k("5+", "CE", "="), "5", ["5", "0+", R, "5="]],
    ["two operators after = work out the result with itself", k("6×7=+-1="), "83", ["6", "7x", R, "42=", "42", "42+", "1-", R, "83="]],
    ["a number after =, then two operators", k("6×7=5+-1="), "9", ["6", "7x", R, "42=", "5", "5+", "1-", R, "9="]],
    ["± does not complete a pending operation", k("5+±-3="), "8", ["5", "5", "3+", R, "8="]],
    ["√ after = is the left-hand side of the next =", k("2+3=√="), "5.2360679775", ["2", "3+", R, "5=", "5√", R, "2.2360679775=", "3+", R, "5.2360679775="]],
    ["√ does not complete a pending operation", k("4+√-1="), "5", ["4", "4√", R, "2=", "4", "1+", R, "5="]],
    ["MR does not complete a pending operation", k("4", "MS", "C", "5+", "MR", "-1="), "6", ["4MS", "Clear", "5", "4MR", "5", "1+", R, "6="]],
    ["percent of the left-hand number itself", k("200+%="), "600", ["200", "200%+", "400=", "400+", R, "600="]],
    ["Delete after = keeps the operation and its result", k("9÷3=", "DEL", "9-3="), "-2.66666666667", ["9", "3÷", R, "3=", "9÷", "3-", R, "-2.66666666667="]],
    ["Delete in the right-hand side", k("5+3", "DEL", "="), "5", ["5", "0+", R, "5="]],
    ["Delete after =, then =", k("9÷3=", "DEL", "="), "Divide By Zero Error", ["9", "3÷", R, "3=", "0÷", R, "Divide By Zero Error"]],
    ["Delete leaves an error showing", k("1÷0=", "DEL", "5"), "5", ["1", "0÷", R, "Divide By Zero Error"]],
    ["± after = is the left-hand side of the next =", k("2+3=±="), "-2", ["2", "3+", R, "5=", "3+", R, "-2="]],
    ["backspace edits a result", k("6×7=⌫"), "4", ["6", "7x", R, "42="]],
    ["backspace before the right-hand side", k("5+⌫="), "5", ["5", "0+", R, "5="]],
    ["backspace in the right-hand side", k("12+3⌫="), "12", ["12", "0+", R, "12="]],
    ["a number typed after a repeated =", k("2+3==4="), "7", ["2", "3+", R, "5=", "3+", R, "8=", "3+", R, "7="]],
    ["1/x after = is the left-hand side of the next =", k("2+3=", "1/x", "="), "3.2", ["2", "3+", R, "5=", "51/x", R, "0.2=", "3+", R, "3.2="]],
    ["= twice with no right-hand side", k("3+=="), "9", ["3", "3+", R, "6=", "3+", R, "9="]],
    ["backspace clears an error", k("1÷0=⌫"), "0", ["1", "0÷", R, "Divide By Zero Error"]],
    ["CE clears an error", k("1÷0=", "CE"), "0", ["1", "0÷", R, "Divide By Zero Error"]],
    ["MR leaves an error showing", k("1÷0=", "MR"), "Divide By Zero Error", ["1", "0÷", R, "Divide By Zero Error"]],
    ["subtracting a number from itself", k("8-="), "0", ["8", "8-", R, "0="]],
    ["an operator works out the one before it", k("2+3×="), "25", ["2", "3+", "5x", R, "25="]],
    ["a leading decimal point", k("0.5+.5="), "1", ["0.5", "0.5+", R, "1="]],
    ["Delete after =, then a new right-hand side", k("5+3=", "DEL", "2="), "10", ["5", "3+", R, "8=", "2+", R, "10="]],
    ["backspace to nothing", k("7⌫⌫4="), "4", []],
    ["± in the right-hand side", k("5+2±="), "3", ["5", "-2+", R, "3="]],
  ];

  it.each([...cases, ...moreCases])("%s", (_name, keys, display, tape) => {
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

  it("leaves working only the keys that clear it or type a number", () => {
    const error = run(k("9", "MS", "1÷0="));
    const works = k("C", "CE", "⌫", "0123456789.");
    const ignored = k("MC", "MR", "MS", "M+", "M-", "1/x", "CLEAR TAPE", "DEL", "+-×÷=%√±");
    for (const key of works) {
      expect(worksOnError(key)).toBe(true);
      expect(press(error, key).error).toBeNull();
    }
    for (const key of ignored) {
      expect(worksOnError(key)).toBe(false);
      expect(press(error, key)).toEqual(error);
    }
  });
});

describe("memory", () => {
  it("stores, accumulates and recalls", () => {
    const state = run(k("5", "M+", "3", "M-", "MR"));
    expect(state.display).toBe("2");
    expect(state.memory).toBe("2");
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
    ["1,234.5", "1,234.5"],
    ["1,2,3", "123"],
    ["  -42 ", "  -42 "],
    [" 42 ", " 42 "],
    ["+7", "+7"],
    ["007", "007"],
    ["-.5", "-.5"],
    ["\t9\n", "\t9"],
    [".25", "0.25"],
    ["12.50", "12.50"],
    ["0.1234567890123", "0.123456789012"],
    ["123456789012", "123,456,789,012"],
  ])("%j shows %j", (text, display) => {
    const state = paste(text);
    expect(state.display).toBe(display);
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

  it("counts as the number in it once it is used", () => {
    expect(run(k("+1="), paste(" 42 ")).display).toBe("43");
    expect(run(k("√"), paste("+7")).tape).toEqual(["+7√", R, "2.64575131107="]);
    expect(press(paste(" 42 "), "±").display).toBe("- 42 ");
    expect(press(paste(" 42 "), "⌫").display).toBe("4");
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
    [".", "."],
    ["+", "+"],
    ["-", "-"],
    ["_", "-"],
    ["*", "×"],
    ["/", "÷"],
    ["?", "÷"],
    ["%", "%"],
    ["=", "="],
    ["Enter", "="],
    ["Backspace", "⌫"],
    ["Delete", "DEL"],
  ])("%s is %s", (key, expected) => {
    expect(keyFromKeyboard(key)).toBe(expected);
  });

  it("takes the keypad's decimal key as a point, whatever it types", () => {
    expect(keyFromKeyboard(",", "NumpadDecimal")).toBe(".");
    expect(keyFromKeyboard(",", "Comma")).toBeNull();
  });

  it("takes the keypad as the exam does while Num Lock is off", () => {
    // The decimal key is then Delete, and the digits are arrows and the like.
    expect(keyFromKeyboard("Delete", "NumpadDecimal")).toBe("DEL");
    expect(run([...k("3+4"), keyFromKeyboard("Delete", "NumpadDecimal")!])).toMatchObject({ display: "0", tape: ["3"] });
    expect(keyFromKeyboard("ArrowUp", "Numpad8")).toBeNull();
    expect(keyFromKeyboard("End", "Numpad1")).toBeNull();
  });

  it("ignores keys that are not on the calculator", () => {
    for (const key of ["a", "x", "X", ",", "Escape", "Tab", " "]) {
      expect(keyFromKeyboard(key)).toBeNull();
    }
  });
});
