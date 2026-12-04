/** Ties the conditional formats to a spreadsheet in use: its values, today's date, and what is selected. */
import type { CellRef } from "../engine/address";
import { rangeContains } from "../engine/address";
import type { Calc } from "../engine/evaluate";
import { isLocked } from "../engine/protection";
import { ruleLooks } from "../engine/rules";
import { activeCell, selectedRanges } from "../engine/session";
import type { Session } from "../engine/session";
import type { Sheet } from "../engine/workbook";
import type { Dressing } from "./looks";

export function dressingOf(sheet: Sheet, sheetIndex: number, calc: Calc, session: Session, hover: CellRef | null): Dressing | undefined {
  if (sheet.rules.length === 0) return undefined;
  const states = sheet.rules.filter((rule) => rule.kind === "state");
  const active = states.length > 0 ? activeCell(session) : null;
  const selected = states.length > 0 ? selectedRanges(session) : [];
  return {
    // Rules that go by state change with the pointer and the selection, so nothing is remembered.
    keep: states.length > 0 ? null : calc,
    make: () =>
      ruleLooks(sheet, {
        value: (row, col) => calc.value(sheetIndex, row, col),
        compute: (formula, row, col) => calc.compute(sheetIndex, row, col, formula),
        today: calc.now(),
        inState: (state, row, col) => {
          const scope = states.find((rule) => rule.kind === "state" && rule.state === state && rule.ranges.some((range) => rangeContains(range, row, col)));
          const how = scope && scope.kind === "state" ? scope.scope : "cell";
          const at = (cell: CellRef | null) => !!cell && (how === "row" ? cell.row === row : how === "col" ? cell.col === col : cell.row === row && cell.col === col);
          if (state === "hover") return at(hover);
          if (state === "active") return at(active);
          if (state === "readonly") return !!sheet.protection && isLocked(sheet, row, col);
          return selected.some((range) => (how === "row" ? row >= range.top && row <= range.bottom : how === "col" ? col >= range.left && col <= range.right : rangeContains(range, row, col)));
        },
      }),
  };
}
