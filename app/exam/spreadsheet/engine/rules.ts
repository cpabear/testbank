/**
 * Conditional formats: rules that dress a cell according to what it holds.
 * Rules are tried in the order they are kept; where two disagree the earlier
 * one wins, and a rule marked "stop" ends the trying once it applies.
 */
import { rangeContains, rangeName, rangesIntersect } from "./address";
import type { Range } from "./address";
import { partsOf, serialOf } from "./dates";
import { shiftFormula } from "./formula";
import { CellError } from "./values";
import type { Scalar } from "./values";
import type { CellState, CellStyle, Comparison, DateSpan, IconSetName, Rule, RuleTest, ScalePoint, Sheet } from "./workbook";

export interface RuleReader {
  value(row: number, col: number): Scalar;
  /** Works out a formula (without its "=") as though it stood in the given cell. */
  compute(formula: string, row: number, col: number): Scalar;
  /** Today's date as a serial number. */
  today: number;
  /** Whether a cell is in a state, for the rules that go by state. */
  inState?: (state: CellState, row: number, col: number) => boolean;
}

/** What the rules add to one cell. */
export interface RuleLook {
  style?: CellStyle;
  bar?: { fraction: number; color: string; gradient: boolean };
  icon?: { set: IconSetName; index: number };
  /** The bar or icon stands alone, without the cell's own text. */
  hideText?: boolean;
}

export const ICON_SETS: { name: IconSetName; label: string; count: 3 | 4 | 5; group: "Directional" | "Shapes" | "Indicators" | "Ratings" }[] = [
  { name: "arrows3", label: "3 Arrows (Colored)", count: 3, group: "Directional" },
  { name: "arrows3Gray", label: "3 Arrows (Gray)", count: 3, group: "Directional" },
  { name: "triangles3", label: "3 Triangles", count: 3, group: "Directional" },
  { name: "arrows4Gray", label: "4 Arrows (Gray)", count: 4, group: "Directional" },
  { name: "arrows4", label: "4 Arrows (Colored)", count: 4, group: "Directional" },
  { name: "arrows5Gray", label: "5 Arrows (Gray)", count: 5, group: "Directional" },
  { name: "arrows5", label: "5 Arrows (Colored)", count: 5, group: "Directional" },
  { name: "lights3", label: "3 Traffic Lights (Unrimmed)", count: 3, group: "Shapes" },
  { name: "lights3Rimmed", label: "3 Traffic Lights (Rimmed)", count: 3, group: "Shapes" },
  { name: "signs3", label: "3 Signs", count: 3, group: "Shapes" },
  { name: "lights4", label: "4 Traffic Lights", count: 4, group: "Shapes" },
  { name: "redToBlack4", label: "Red To Black", count: 4, group: "Shapes" },
  { name: "symbols3Circled", label: "3 Symbols (Circled)", count: 3, group: "Indicators" },
  { name: "symbols3", label: "3 Symbols (Uncircled)", count: 3, group: "Indicators" },
  { name: "flags3", label: "3 Flags", count: 3, group: "Indicators" },
  { name: "stars3", label: "3 Stars", count: 3, group: "Ratings" },
  { name: "ratings4", label: "4 Ratings", count: 4, group: "Ratings" },
  { name: "quarters5", label: "5 Quarters", count: 5, group: "Ratings" },
  { name: "ratings5", label: "5 Ratings", count: 5, group: "Ratings" },
  { name: "boxes5", label: "5 Boxes", count: 5, group: "Ratings" },
];

export function iconCount(set: IconSetName): number {
  return ICON_SETS.find((each) => each.name === set)?.count ?? 3;
}

/** The ready-made formats a highlight rule can give. */
export const RULE_FORMATS: { label: string; format: CellStyle }[] = [
  { label: "Light Red Fill with Dark Red Text", format: { fill: "#ffc7ce", color: "#9c0006" } },
  { label: "Yellow Fill with Dark Yellow Text", format: { fill: "#ffeb9c", color: "#9c5700" } },
  { label: "Green Fill with Dark Green Text", format: { fill: "#c6efce", color: "#006100" } },
  { label: "Light Red Fill", format: { fill: "#ffc7ce" } },
  { label: "Red Text", format: { color: "#9c0006" } },
  {
    label: "Red Border",
    format: Object.fromEntries((["top", "right", "bottom", "left"] as const).map((side) => [side, { style: "thin", color: "#9c0006" }])) as CellStyle,
  },
];

export const BAR_COLORS = ["#638ec6", "#63c384", "#ff555a", "#ffb628", "#008aef", "#d6007b"];

const GREEN = "#63be7b";
const YELLOW = "#ffeb84";
const RED = "#f8696b";
const WHITE = "#fcfcff";
const BLUE = "#5a8ac6";

/** The twelve ready-made color scales; each lists its colors from the lowest value up. */
export const COLOR_SCALES: { label: string; colors: string[] }[] = [
  { label: "Green - Yellow - Red", colors: [RED, YELLOW, GREEN] },
  { label: "Red - Yellow - Green", colors: [GREEN, YELLOW, RED] },
  { label: "Green - White - Red", colors: [RED, WHITE, GREEN] },
  { label: "Red - White - Green", colors: [GREEN, WHITE, RED] },
  { label: "Blue - White - Red", colors: [RED, WHITE, BLUE] },
  { label: "Red - White - Blue", colors: [BLUE, WHITE, RED] },
  { label: "White - Red", colors: [RED, WHITE] },
  { label: "Red - White", colors: [WHITE, RED] },
  { label: "Green - White", colors: [WHITE, GREEN] },
  { label: "White - Green", colors: [GREEN, WHITE] },
  { label: "Green - Yellow", colors: ["#ffef9c", GREEN] },
  { label: "Yellow - Green", colors: [GREEN, "#ffef9c"] },
];

export function scalePoints(colors: string[]): ScalePoint[] {
  return colors.length === 3
    ? [{ type: "min", color: colors[0] }, { type: "percentile", value: "50", color: colors[1] }, { type: "max", color: colors[2] }]
    : [{ type: "min", color: colors[0] }, { type: "max", color: colors[1] }];
}

// ---- Colors -------------------------------------------------------------

function channels(color: string): [number, number, number] {
  const hex = /^#?([0-9a-f]{6})$/i.exec(color)?.[1] ?? "000000";
  return [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16)) as [number, number, number];
}

export function blend(from: string, to: string, share: number): string {
  const a = channels(from);
  const b = channels(to);
  return `#${a.map((each, index) => Math.round(each + (b[index] - each) * share).toString(16).padStart(2, "0")).join("")}`;
}

// ---- What a rule knows about its cells ----------------------------------

interface Stats {
  /** Lowest first. */
  numbers: number[];
  counts: Map<string, number>;
  mean: number;
  spread: number;
}

const keyOf = (value: Scalar) => (typeof value === "string" ? `t:${value.toLowerCase()}` : `${typeof value}:${String(value)}`);

function gatherStats(rule: Rule, read: RuleReader): Stats {
  const numbers: number[] = [];
  const counts = new Map<string, number>();
  const seen = new Set<number>();
  for (const range of rule.ranges) {
    for (let row = range.top; row <= range.bottom; row += 1) {
      for (let col = range.left; col <= range.right; col += 1) {
        const at = row * 16384 + col;
        if (seen.has(at)) continue;
        seen.add(at);
        const value = read.value(row, col);
        if (value === null || value === "" || value instanceof CellError) continue;
        if (typeof value === "number") numbers.push(value);
        counts.set(keyOf(value), (counts.get(keyOf(value)) ?? 0) + 1);
      }
    }
  }
  numbers.sort((a, b) => a - b);
  const mean = numbers.length > 0 ? numbers.reduce((sum, each) => sum + each, 0) / numbers.length : 0;
  const spread = numbers.length > 0 ? Math.sqrt(numbers.reduce((sum, each) => sum + (each - mean) ** 2, 0) / numbers.length) : 0;
  return { numbers, counts, mean, spread };
}

function percentile(numbers: number[], share: number): number {
  if (numbers.length === 0) return 0;
  const at = (numbers.length - 1) * Math.max(0, Math.min(1, share));
  const low = Math.floor(at);
  const high = Math.ceil(at);
  return numbers[low] + (numbers[high] - numbers[low]) * (at - low);
}

// ---- Tests --------------------------------------------------------------

function compare(value: Scalar, op: Comparison, a: Scalar, b: Scalar): boolean {
  const order = (left: Scalar, right: Scalar): number | null => {
    if (typeof left === "number" && typeof right === "number") return left - right;
    if (typeof left === "string" && typeof right === "string") return left.toLowerCase().localeCompare(right.toLowerCase());
    if (typeof left === "boolean" && typeof right === "boolean") return Number(left) - Number(right);
    return null;
  };
  const toA = order(value, a);
  if (op === "=") return toA === 0;
  if (op === "<>") return toA !== 0;
  if (toA === null) return false;
  if (op === ">") return toA > 0;
  if (op === "<") return toA < 0;
  if (op === ">=") return toA >= 0;
  if (op === "<=") return toA <= 0;
  const toB = order(value, b);
  if (toB === null) return false;
  const inside = (toA >= 0 && toB <= 0) || (toA <= 0 && toB >= 0);
  return op === "between" ? inside : !inside;
}

function dateWindow(when: DateSpan, today: number): [number, number] {
  const weekStart = today - ((today - 1) % 7);
  const month = (shift: number): [number, number] => {
    const { year, month: now } = partsOf(today);
    const first = (offset: number) => {
      const index = year * 12 + (now - 1) + offset;
      return serialOf(Math.floor(index / 12), (index % 12) + 1, 1);
    };
    return [first(shift), first(shift + 1) - 1];
  };
  switch (when) {
    case "yesterday":
      return [today - 1, today - 1];
    case "today":
      return [today, today];
    case "tomorrow":
      return [today + 1, today + 1];
    case "last7":
      return [today - 6, today];
    case "lastWeek":
      return [weekStart - 7, weekStart - 1];
    case "thisWeek":
      return [weekStart, weekStart + 6];
    case "nextWeek":
      return [weekStart + 7, weekStart + 13];
    case "lastMonth":
      return month(-1);
    case "thisMonth":
      return month(0);
    case "nextMonth":
      return month(1);
  }
}

/** A typed operand: a number, a formula ("=..."), or text. */
function operand(text: string | undefined, read: RuleReader, row: number, col: number): Scalar {
  const typed = (text ?? "").trim();
  if (typed === "") return null;
  if (typed.startsWith("=")) return read.compute(typed.slice(1), row, col);
  const number = Number(typed.replace(/,/g, ""));
  if (Number.isFinite(number)) return number;
  if (/^(true|false)$/i.test(typed)) return typed.toLowerCase() === "true";
  return typed.replace(/^"(.*)"$/, "$1");
}

function passes(test: RuleTest, rule: Rule, row: number, col: number, read: RuleReader, stats: () => Stats, sheet: Sheet): boolean {
  const value = read.value(row, col);
  const blank = value === null || value === "";
  switch (test.kind) {
    case "value":
      return !blank && compare(value, test.op, operand(test.a, read, row, col), operand(test.b, read, row, col));
    case "text": {
      const text = blank || value instanceof CellError ? "" : String(value).toLowerCase();
      const wanted = test.text.toLowerCase();
      if (wanted === "") return false;
      if (test.op === "contains") return text.includes(wanted);
      if (test.op === "excludes") return !text.includes(wanted);
      return test.op === "begins" ? text.startsWith(wanted) : text.endsWith(wanted);
    }
    case "date": {
      if (typeof value !== "number") return false;
      const [from, to] = dateWindow(test.when, Math.floor(read.today));
      return Math.floor(value) >= from && Math.floor(value) <= to;
    }
    case "blank":
      return blank === test.blank;
    case "error":
      return value instanceof CellError === test.error;
    case "rank": {
      if (typeof value !== "number") return false;
      const { numbers } = stats();
      const wanted = test.percent ? Math.max(1, Math.floor((numbers.length * test.count) / 100)) : test.count;
      const count = Math.max(1, Math.min(numbers.length, wanted));
      return test.bottom ? value <= numbers[count - 1] : value >= numbers[numbers.length - count];
    }
    case "average": {
      if (typeof value !== "number") return false;
      const { mean, spread } = stats();
      const steps = Number(/\d$/.exec(test.how)?.[0] ?? 0);
      if (test.how === "aboveEqual") return value >= mean;
      if (test.how === "belowEqual") return value <= mean;
      return test.how.startsWith("above") ? value > mean + steps * spread : value < mean - steps * spread;
    }
    case "repeat": {
      if (blank || value instanceof CellError) return false;
      const count = stats().counts.get(keyOf(value)) ?? 0;
      return test.unique ? count === 1 : count > 1;
    }
    case "formula": {
      // The formula is written for the first cell of the rule and moves with each cell after it.
      const home = rule.ranges[0];
      const typed = test.formula.trim().replace(/^=/, "");
      let moved: string;
      try {
        moved = shiftFormula(typed, row - home.top, col - home.left, sheet);
      } catch {
        return false;
      }
      const result = read.compute(moved, row, col);
      return result === true || (typeof result === "number" && result !== 0);
    }
  }
}

function pointAt(point: ScalePoint, stats: Stats, read: RuleReader, row: number, col: number): number {
  const { numbers } = stats;
  const low = numbers[0] ?? 0;
  const high = numbers[numbers.length - 1] ?? 0;
  const typed = Number(point.value ?? "");
  switch (point.type) {
    case "min":
      return low;
    case "max":
      return high;
    case "number":
      return Number.isFinite(typed) ? typed : 0;
    case "percent":
      return low + ((high - low) * (Number.isFinite(typed) ? typed : 0)) / 100;
    case "percentile":
      return percentile(numbers, (Number.isFinite(typed) ? typed : 50) / 100);
    case "formula": {
      const result = read.compute((point.value ?? "").replace(/^=/, ""), row, col);
      return typeof result === "number" ? result : 0;
    }
  }
}

/** For each cell, what the sheet's rules add to it. */
export function ruleLooks(sheet: Sheet, read: RuleReader): (row: number, col: number) => RuleLook | undefined {
  if (sheet.rules.length === 0) return () => undefined;
  const allStats = new Map<number, Stats>();
  const statsOf = (rule: Rule) => {
    let stats = allStats.get(rule.id);
    if (!stats) allStats.set(rule.id, (stats = gatherStats(rule, read)));
    return stats;
  };
  const cache = new Map<number, RuleLook | null>();
  const fixed = sheet.rules.every((rule) => rule.kind !== "state");

  const apply = (rule: Rule, row: number, col: number): RuleLook | undefined => {
    if (rule.kind === "state") return read.inState?.(rule.state, row, col) ? { style: rule.format } : undefined;
    if (rule.kind === "highlight") return passes(rule.test, rule, row, col, read, () => statsOf(rule), sheet) ? { style: rule.format } : undefined;
    const value = read.value(row, col);
    if (typeof value !== "number") return undefined;
    const stats = statsOf(rule);
    if (rule.kind === "scale") {
      const stops = rule.points.map((point) => ({ at: pointAt(point, stats, read, row, col), color: point.color }));
      let color = stops[0].color;
      for (let index = 1; index < stops.length; index += 1) {
        const from = stops[index - 1];
        const to = stops[index];
        if (value >= to.at) color = to.color;
        else if (value > from.at) color = blend(from.color, to.color, (value - from.at) / (to.at - from.at || 1));
        if (value < to.at) break;
      }
      return { style: { fill: color } };
    }
    if (rule.kind === "bar") {
      // Left to itself a bar starts from nought, so that bars compare by length.
      const low = rule.min.type === "min" ? Math.min(0, pointAt(rule.min, stats, read, row, col)) : pointAt(rule.min, stats, read, row, col);
      const high = pointAt(rule.max, stats, read, row, col);
      const fraction = high > low ? Math.max(0, Math.min(1, (value - low) / (high - low))) : value >= high ? 1 : 0;
      return { bar: { fraction, color: rule.color, gradient: rule.gradient }, hideText: rule.barOnly };
    }
    const count = iconCount(rule.set);
    const low = stats.numbers[0] ?? 0;
    const high = stats.numbers[stats.numbers.length - 1] ?? 0;
    const share = high > low ? (value - low) / (high - low) : 1;
    // Icon 0 is the best of the set, given to the highest values.
    let index = Math.min(count - 1, Math.max(0, count - 1 - Math.floor(share * count + 1e-9)));
    if (share >= 1) index = 0;
    return { icon: { set: rule.set, index: rule.reverse ? count - 1 - index : index }, hideText: rule.iconOnly };
  };

  return (row, col) => {
    const key = row * 16384 + col;
    if (fixed) {
      const known = cache.get(key);
      if (known !== undefined) return known ?? undefined;
    }
    let look: RuleLook | undefined;
    for (const rule of sheet.rules) {
      if (!rule.ranges.some((range) => rangeContains(range, row, col))) continue;
      const got = apply(rule, row, col);
      if (!got) continue;
      look = look
        ? { style: got.style || look.style ? { ...got.style, ...look.style } : undefined, bar: look.bar ?? got.bar, icon: look.icon ?? got.icon, hideText: look.hideText ?? got.hideText }
        : got;
      if (rule.stop) break;
    }
    if (fixed) cache.set(key, look ?? null);
    return look;
  };
}

// ---- Keeping the list of rules ------------------------------------------

type Loose<T> = T extends unknown ? Omit<T, "id" | "ranges"> : never;
/** A rule before it has been given a number and a place. */
export type RuleDraft = Loose<Rule>;

export function addRule(sheet: Sheet, ranges: Range[], draft: RuleDraft): Sheet {
  const id = sheet.rules.reduce((most, rule) => Math.max(most, rule.id), 0) + 1;
  // The newest rule is tried first.
  return { ...sheet, rules: [{ ...draft, id, ranges } as Rule, ...sheet.rules] };
}

/** What is left of `range` once `cut` is taken out of it. */
export function subtractRange(range: Range, cut: Range): Range[] {
  if (!rangesIntersect(range, cut)) return [range];
  const left: Range[] = [];
  if (cut.top > range.top) left.push({ ...range, bottom: cut.top - 1 });
  if (cut.bottom < range.bottom) left.push({ ...range, top: cut.bottom + 1 });
  const top = Math.max(range.top, cut.top);
  const bottom = Math.min(range.bottom, cut.bottom);
  if (cut.left > range.left) left.push({ top, bottom, left: range.left, right: cut.left - 1 });
  if (cut.right < range.right) left.push({ top, bottom, left: cut.right + 1, right: range.right });
  return left;
}

/** Takes the rules off some ranges, or with none given off the whole sheet. */
export function clearRules(sheet: Sheet, from?: Range[]): Sheet {
  if (!from) return sheet.rules.length === 0 ? sheet : { ...sheet, rules: [] };
  const rules = sheet.rules
    .map((rule) => ({ ...rule, ranges: from.reduce((left, cut) => left.flatMap((range) => subtractRange(range, cut)), rule.ranges) }))
    .filter((rule) => rule.ranges.length > 0);
  return { ...sheet, rules };
}

const OPS: Record<Comparison, string> = { between: "between", notBetween: "not between", "=": "=", "<>": "<>", ">": ">", "<": "<", ">=": ">=", "<=": "<=" };
const SPANS: Record<DateSpan, string> = {
  yesterday: "Yesterday",
  today: "Today",
  tomorrow: "Tomorrow",
  last7: "In the last 7 days",
  lastWeek: "Last week",
  thisWeek: "This week",
  nextWeek: "Next week",
  lastMonth: "Last month",
  thisMonth: "This month",
  nextMonth: "Next month",
};
export const DATE_SPANS = Object.entries(SPANS) as [DateSpan, string][];

/** A rule in a few words, for the rules manager. */
export function describeRule(rule: Rule | RuleDraft): string {
  if (rule.kind === "scale") return "Graded Color Scale";
  if (rule.kind === "bar") return "Data Bar";
  if (rule.kind === "icons") return "Icon Set";
  if (rule.kind === "state") return `State: ${rule.state} ${rule.scope === "col" ? "column" : rule.scope}`;
  const test = rule.test;
  switch (test.kind) {
    case "value":
      return test.op === "between" || test.op === "notBetween" ? `Cell Value ${OPS[test.op]} ${test.a} and ${test.b ?? ""}` : `Cell Value ${OPS[test.op]} ${test.a}`;
    case "text":
      return `Cell ${{ contains: "contains", excludes: "does not contain", begins: "begins with", ends: "ends with" }[test.op]} '${test.text}'`;
    case "date":
      return SPANS[test.when];
    case "blank":
      return test.blank ? "Cell contains a blank value" : "Cell does not contain a blank value";
    case "error":
      return test.error ? "Cell contains an error" : "Cell does not contain an error";
    case "rank":
      return `${test.bottom ? "Bottom" : "Top"} ${test.count}${test.percent ? "%" : ""}`;
    case "average":
      return test.how.startsWith("above") ? "Above Average" : "Below Average";
    case "repeat":
      return test.unique ? "Unique Values" : "Duplicate Values";
    case "formula":
      return `Formula: ${test.formula.startsWith("=") ? test.formula : `=${test.formula}`}`;
  }
}

export function rangesName(ranges: Range[]): string {
  return ranges.map(rangeName).join(",");
}
