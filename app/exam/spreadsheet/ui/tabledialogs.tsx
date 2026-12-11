import { useId, useMemo, useState } from "react";
import type { FormEvent } from "react";

import { columnValues, filterBlock } from "../engine/filters";
import { activeSheet } from "../engine/session";
import type { Criterion, Test, TestOp } from "../engine/workbook";
import type { SheetApi } from "./api";
import { Buttons, Dialog } from "./dialogs";
import type { CustomFilterArg, TopFilterArg } from "./FilterPanel";
import {
  absoluteName,
  activeTable,
  attempt,
  criterionCommand,
  filterColumnName,
  makeTable,
  readRange,
  readerOf,
  tableRangeFor,
  tableResize,
} from "./tables";

const OPERATORS: { op: TestOp; label: string }[] = [
  { op: "=", label: "equals" },
  { op: "<>", label: "does not equal" },
  { op: ">", label: "is greater than" },
  { op: ">=", label: "is greater than or equal to" },
  { op: "<", label: "is less than" },
  { op: "<=", label: "is less than or equal to" },
  { op: "begins", label: "begins with" },
  { op: "notBegins", label: "does not begin with" },
  { op: "ends", label: "ends with" },
  { op: "notEnds", label: "does not end with" },
  { op: "contains", label: "contains" },
  { op: "excludes", label: "does not contain" },
];

/** Custom AutoFilter: one or two tests of a column, joined by And or Or. */
export function CustomFilterDialog({ api, arg }: { api: SheetApi; arg: CustomFilterArg }) {
  const { session, calc } = api;
  const { owner, col } = arg;
  const sheet = activeSheet(session);
  const listId = useId();
  const values = useMemo(
    () => columnValues(sheet, owner, col, readerOf(session.workbook, session.active, calc)).filter((each) => each.text !== ""),
    [sheet, owner, col, session.workbook, session.active, calc],
  );
  const now = filterBlock(sheet, owner)?.criteria[col];
  const start = arg.first === undefined && now?.kind === "custom" ? now : null;
  const [first, setFirst] = useState<{ op: TestOp | ""; value: string }>(
    start ? start.first : { op: arg.first ?? "=", value: "" },
  );
  const [second, setSecond] = useState<{ op: TestOp | ""; value: string }>(
    start?.second ?? { op: arg.second ?? "", value: "" },
  );
  const [either, setEither] = useState(start?.either ?? false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const usable = (test: { op: TestOp | ""; value: string }): Test | null =>
      test.op === "" ? null : { op: test.op, value: test.value };
    const one = usable(first);
    const two = usable(second);
    const criterion: Criterion | null = one
      ? { kind: "custom", first: one, second: two ?? undefined, either }
      : two
        ? { kind: "custom", first: two, either }
        : null;
    api.close();
    api.run(criterionCommand(owner, col, criterion));
  };
  const line = (test: { op: TestOp | ""; value: string }, set: (next: { op: TestOp | ""; value: string }) => void, label: string) => (
    <div className="ss-custom__line">
      <select aria-label={`${label} comparison`} value={test.op} onChange={(event) => set({ ...test, op: event.target.value as TestOp | "" })}>
        <option value="" />
        {OPERATORS.map((each) => (
          <option key={each.op} value={each.op}>
            {each.label}
          </option>
        ))}
      </select>
      <input aria-label={`${label} value`} list={listId} value={test.value} onChange={(event) => set({ ...test, value: event.target.value })} />
    </div>
  );

  return (
    <Dialog title="Custom AutoFilter" className="ss-dialog--custom" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <p className="ss-custom__lead">Show rows where:</p>
        <p className="ss-custom__column">{filterColumnName(session, owner, col)}</p>
        {line(first, setFirst, "First")}
        <div className="ss-custom__join">
          <label className="ss-check">
            <input type="radio" name="join" checked={!either} onChange={() => setEither(false)} />
            And
          </label>
          <label className="ss-check">
            <input type="radio" name="join" checked={either} onChange={() => setEither(true)} />
            Or
          </label>
        </div>
        {line(second, setSecond, "Second")}
        <datalist id={listId}>
          {values.map((each) => (
            <option key={each.text} value={each.text} />
          ))}
        </datalist>
        <p className="ss-form__note">
          Use ? to represent any single character
          <br />
          Use * to represent any series of characters
        </p>
        <Buttons>
          <button type="submit" className="ss-button ss-button--primary">
            OK
          </button>
          <button type="button" className="ss-button" onClick={api.close}>
            Cancel
          </button>
        </Buttons>
      </form>
    </Dialog>
  );
}

/** Top 10 AutoFilter: the largest or smallest few of a column, counted or by share. */
export function TopFilterDialog({ api, arg }: { api: SheetApi; arg: TopFilterArg }) {
  const [bottom, setBottom] = useState(false);
  const [count, setCount] = useState("10");
  const [percent, setPercent] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const wanted = Math.floor(Number(count));
    if (!(wanted >= 1 && wanted <= 500)) return api.tell("Enter a whole number from 1 to 500.");
    api.close();
    api.run(criterionCommand(arg.owner, arg.col, { kind: "top", count: wanted, bottom, percent }));
  };
  return (
    <Dialog title="Top 10 AutoFilter" className="ss-dialog--top" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <p className="ss-custom__lead">Show</p>
        <div className="ss-custom__line">
          <select aria-label="Which end" value={bottom ? "bottom" : "top"} onChange={(event) => setBottom(event.target.value === "bottom")}>
            <option value="top">Top</option>
            <option value="bottom">Bottom</option>
          </select>
          <input aria-label="How many" className="ss-form__number" data-first value={count} onChange={(event) => setCount(event.target.value)} />
          <select aria-label="Counted in" value={percent ? "percent" : "items"} onChange={(event) => setPercent(event.target.value === "percent")}>
            <option value="items">Items</option>
            <option value="percent">Percent</option>
          </select>
        </div>
        <Buttons>
          <button type="submit" className="ss-button ss-button--primary">
            OK
          </button>
          <button type="button" className="ss-button" onClick={api.close}>
            Cancel
          </button>
        </Buttons>
      </form>
    </Dialog>
  );
}

/** Create Table, and Resize Table: both ask for a range. */
export function TableRangeDialog({ api, resizing }: { api: SheetApi; resizing: boolean }) {
  const table = activeTable(api.session);
  const [text, setText] = useState(() =>
    absoluteName(resizing && table ? table.range : tableRangeFor(api.session)),
  );
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const range = readRange(text);
    if (!range) return api.tell("That range cannot be read. Type one like $A$1:$C$5.");
    const done = resizing
      ? table !== undefined && attempt(api, tableResize(table.id, range))
      : attempt(api, makeTable(range));
    if (done) api.close();
  };
  return (
    <Dialog title={resizing ? "Resize Table" : "Create Table"} className="ss-dialog--table" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <p className="ss-custom__lead">
          {resizing ? "Select the new data range for your table:" : "Where is the data for your table?"}
        </p>
        <label>
          <input aria-label="Table range" data-first value={text} onChange={(event) => setText(event.target.value)} />
        </label>
        {resizing && (
          <p className="ss-form__note">
            The headings stay in the row they are in, and the new range has to overlap the old one.
          </p>
        )}
        <Buttons>
          <button type="submit" className="ss-button ss-button--primary">
            OK
          </button>
          <button type="button" className="ss-button" onClick={api.close}>
            Cancel
          </button>
        </Buttons>
      </form>
    </Dialog>
  );
}
