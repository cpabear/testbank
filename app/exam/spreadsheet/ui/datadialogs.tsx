/** Dialogs for the DATA tab: validation, Text to Columns, grouping, subtotals and outline settings. */
import { useState } from "react";
import type { FormEvent } from "react";

import { columnName, parseCellName } from "../engine/address";
import type { Range } from "../engine/address";
import { SUBTOTAL_FUNCTIONS, addSubtotals, groupLines, removeSubtotals, ungroupLines } from "../engine/outline";
import type { Axis } from "../engine/outline";
import { activeCell, activeSheet, change, commit, selectRange, selectedRange, selectedRanges } from "../engine/session";
import type { Session } from "../engine/session";
import { DEFAULT_SPLIT, sourceText, splitText, textToColumns } from "../engine/textsplit";
import type { ColumnFormat, SplitOptions } from "../engine/textsplit";
import { DEFAULT_VALIDATION, setValidation, validationAt } from "../engine/validation";
import type { ValidationDraft } from "../engine/validation";
import { parseInput } from "../engine/input";
import { currentRegion } from "../engine/workbook";
import type { Comparison, Outline, SeriesOptions, ValidationKind } from "../engine/workbook";
import type { SheetApi } from "./api";
import { series } from "./commands";
import { Buttons, Dialog } from "./dialogs";
import { ColorField } from "./Palette";

function OkCancel({ onCancel }: { onCancel: () => void }) {
  return (
    <>
      <button type="submit" className="ss-button ss-button--primary">
        OK
      </button>
      <button type="button" className="ss-button" onClick={onCancel}>
        Cancel
      </button>
    </>
  );
}

// ---- Data Validation ----------------------------------------------------

const KINDS: [ValidationKind, string][] = [
  ["any", "Any value"],
  ["whole", "Whole number"],
  ["decimal", "Decimal"],
  ["list", "List"],
  ["date", "Date"],
  ["time", "Time"],
  ["length", "Text length"],
  ["custom", "Custom"],
];
const OPS: [Comparison, string][] = [
  ["between", "between"],
  ["notBetween", "not between"],
  ["=", "equal to"],
  ["<>", "not equal to"],
  [">", "greater than"],
  ["<", "less than"],
  [">=", "greater than or equal to"],
  ["<=", "less than or equal to"],
];
/** What the boxes are called for each kind: the low end, the high end, and a single value. */
const WORDS: Partial<Record<ValidationKind, [string, string, string]>> = {
  whole: ["Minimum:", "Maximum:", "Value:"],
  decimal: ["Minimum:", "Maximum:", "Value:"],
  date: ["Start date:", "End date:", "Date:"],
  time: ["Start time:", "End time:", "Time:"],
  length: ["Minimum:", "Maximum:", "Length:"],
};
const TABS = ["Settings", "Input Message", "Error Alert", "Highlight Style"] as const;

export function ValidationDialog({ api }: { api: SheetApi }) {
  const at = activeCell(api.session);
  const [draft, setDraft] = useState<ValidationDraft>(() => {
    const found = validationAt(activeSheet(api.session), at.row, at.col);
    if (!found) return DEFAULT_VALIDATION;
    const { ranges: _ranges, ...rest } = found;
    return rest;
  });
  const [tab, setTab] = useState<(typeof TABS)[number]>("Settings");
  const set = (patch: Partial<ValidationDraft>) => setDraft((now) => ({ ...now, ...patch }));
  const words = WORDS[draft.kind];
  const pair = draft.op === "between" || draft.op === "notBetween";
  const check = (key: "ignoreBlank" | "dropdown" | "showInput" | "showError", label: string) => (
    <label className="ss-check">
      <input type="checkbox" checked={draft[key]} onChange={(event) => set({ [key]: event.currentTarget.checked })} />
      {label}
    </label>
  );
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const needs = draft.kind !== "any" && draft.a.trim() === "";
    if (needs || (words && pair && draft.b.trim() === "")) return api.tell(draft.kind === "list" ? "You must enter a Source." : draft.kind === "custom" ? "You must enter a Formula." : "You must enter both a Minimum and a Maximum, or a Value.");
    api.run((s) => change(s, (sheet) => setValidation(sheet, selectedRanges(s), draft)));
    api.close();
  };
  return (
    <Dialog title="Data Validation" className="ss-dialog--validation" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <div className="ss-fc__tabs" role="tablist">
          {TABS.map((each) => (
            <button key={each} type="button" role="tab" aria-selected={tab === each} className={tab === each ? "ss-fc__tab--on" : undefined} onClick={() => setTab(each)}>
              {each}
            </button>
          ))}
        </div>
        <div className="ss-validation">
          {tab === "Settings" && (
            <>
              <p className="ss-form__lead">Validation criteria</p>
              <label>
                <span>Allow:</span>
                <select data-first value={draft.kind} onChange={(event) => set({ kind: event.currentTarget.value as ValidationKind })}>
                  {KINDS.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              {check("ignoreBlank", "Ignore blank")}
              {draft.kind === "list" && check("dropdown", "In-cell dropdown")}
              {words && (
                <label>
                  <span>Data:</span>
                  <select value={draft.op} onChange={(event) => set({ op: event.currentTarget.value as Comparison })}>
                    {OPS.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {draft.kind !== "any" && (
                <label>
                  <span>{draft.kind === "list" ? "Source:" : draft.kind === "custom" ? "Formula:" : words![pair ? 0 : 2]}</span>
                  <input aria-label="First value" placeholder={draft.kind === "list" ? "Yes,No or =$A$1:$A$5" : draft.kind === "custom" ? "=A1>0" : ""} value={draft.a} onChange={(event) => set({ a: event.currentTarget.value })} />
                </label>
              )}
              {words && pair && (
                <label>
                  <span>{words[1]}</span>
                  <input aria-label="Second value" value={draft.b} onChange={(event) => set({ b: event.currentTarget.value })} />
                </label>
              )}
            </>
          )}
          {tab === "Input Message" && (
            <>
              {check("showInput", "Show input message when cell is selected")}
              <p className="ss-form__lead">When cell is selected, show this input message:</p>
              <label>
                <span>Title:</span>
                <input value={draft.inputTitle} onChange={(event) => set({ inputTitle: event.currentTarget.value })} />
              </label>
              <label className="ss-form__tall">
                <span>Input message:</span>
                <textarea rows={4} value={draft.inputMessage} onChange={(event) => set({ inputMessage: event.currentTarget.value })} />
              </label>
            </>
          )}
          {tab === "Error Alert" && (
            <>
              {check("showError", "Show error alert after invalid data is entered")}
              <p className="ss-form__lead">When user enters invalid data, show this error alert:</p>
              <label>
                <span>Style:</span>
                <select value={draft.errorStyle} onChange={(event) => set({ errorStyle: event.currentTarget.value as ValidationDraft["errorStyle"] })}>
                  <option value="stop">Stop</option>
                  <option value="warning">Warning</option>
                  <option value="information">Information</option>
                </select>
              </label>
              <label>
                <span>Title:</span>
                <input value={draft.errorTitle} onChange={(event) => set({ errorTitle: event.currentTarget.value })} />
              </label>
              <label className="ss-form__tall">
                <span>Error message:</span>
                <textarea rows={4} value={draft.errorMessage} onChange={(event) => set({ errorMessage: event.currentTarget.value })} />
              </label>
            </>
          )}
          {tab === "Highlight Style" && (
            <>
              <p className="ss-form__lead">Mark invalid data with:</p>
              <label>
                <span>Type:</span>
                <select value={draft.highlight} onChange={(event) => set({ highlight: event.currentTarget.value as ValidationDraft["highlight"] })}>
                  <option value="circle">Circle</option>
                  <option value="dogear">Dog Ear</option>
                  <option value="icon">Icon</option>
                </select>
              </label>
              <div className="ss-form__row">
                <span>Color:</span>
                <ColorField label="Highlight color" value={draft.highlightColor} none="Automatic" onPick={(color) => set({ highlightColor: color ?? "#ff0000" })} />
              </div>
            </>
          )}
        </div>
        <Buttons>
          <button type="button" className="ss-button ss-button--left" onClick={() => setDraft(DEFAULT_VALIDATION)}>
            Clear All
          </button>
          <OkCancel onCancel={api.close} />
        </Buttons>
      </form>
    </Dialog>
  );
}

// ---- Text to Columns ----------------------------------------------------

const FORMATS: [ColumnFormat, string][] = [
  ["general", "General"],
  ["text", "Text"],
  ["date", "Date"],
  ["skip", "Do not import column (skip)"],
];
const FORMAT_HEADS: Record<ColumnFormat, string> = { general: "General", text: "Text", date: "Date", skip: "Skip Column" };

/** The column Text to Columns works on: the first column of the selection, down to its last entry. */
export function splitSource(session: Session): Range | null {
  const sheet = activeSheet(session);
  const picked = selectedRange(session);
  let bottom = -1;
  for (let row = picked.top; row <= Math.min(picked.bottom, sheet.rows - 1); row += 1) if (sourceText(sheet, row, picked.left) !== "") bottom = row;
  return bottom < 0 ? null : { top: picked.top, left: picked.left, bottom, right: picked.left };
}

export function TextToColumnsDialog({ api }: { api: SheetApi }) {
  const sheet = activeSheet(api.session);
  const [source] = useState(() => splitSource(api.session)!);
  const [step, setStep] = useState(1);
  const [options, setOptions] = useState<SplitOptions>(DEFAULT_SPLIT);
  const [formats, setFormats] = useState<ColumnFormat[]>([]);
  const [picked, setPicked] = useState(0);
  const [destination, setDestination] = useState(`$${columnName(source.left)}$${source.top + 1}`);
  const set = (patch: Partial<SplitOptions>) => setOptions((now) => ({ ...now, ...patch }));
  const lines = Array.from({ length: Math.min(8, source.bottom - source.top + 1) }, (_, index) => sourceText(sheet, source.top + index, source.left));
  const rows = lines.map((line) => splitText(line, options));
  const width = rows.reduce((most, row) => Math.max(most, row.length), 1);
  const longest = lines.reduce((most, line) => Math.max(most, line.length), 0);
  const finish = () => {
    const to = parseCellName(destination.replace(/\$/g, "").trim().toUpperCase());
    if (!to) return api.tell("The destination reference is not valid.");
    api.run((s) => change(s, (each) => textToColumns(each, source, options, formats, to)));
    api.close();
  };
  const delimiter = (key: "tab" | "semicolon" | "comma" | "space", label: string) => (
    <label className="ss-check">
      <input type="checkbox" checked={options[key]} onChange={(event) => set({ [key]: event.currentTarget.checked })} />
      {label}
    </label>
  );
  const table = (choosing: boolean) => (
    <div className="ss-split__preview">
      <table>
        {choosing && (
          <thead>
            <tr>
              {Array.from({ length: width }, (_, col) => (
                <th key={col} className={col === picked ? "ss-split__on" : undefined} onClick={() => setPicked(col)}>
                  {FORMAT_HEADS[formats[col] ?? "general"]}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {Array.from({ length: width }, (_, col) => (
                <td key={col} className={choosing && col === picked ? "ss-split__on" : undefined} onClick={choosing ? () => setPicked(col) : undefined}>
                  {row[col] ?? ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <Dialog title={`Convert Text to Columns Wizard - Step ${step} of 3`} className="ss-dialog--split" onClose={api.close}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (step < 3) setStep(step + 1);
          else finish();
        }}
      >
        {step === 1 && (
          <>
            <p className="ss-form__lead">The Text Wizard has determined that your data is {options.mode === "fixed" ? "Fixed Width" : "Delimited"}.</p>
            <p className="ss-form__lead">Choose the file type that best describes your data:</p>
            <label className="ss-check">
              <input type="radio" name="mode" data-first checked={options.mode === "delimited"} onChange={() => set({ mode: "delimited" })} />
              <b>Delimited</b> - Characters such as commas or tabs separate each field.
            </label>
            <label className="ss-check">
              <input type="radio" name="mode" checked={options.mode === "fixed"} onChange={() => set({ mode: "fixed" })} />
              <b>Fixed width</b> - Fields are aligned in columns with spaces between each field.
            </label>
            <p className="ss-form__lead">Preview of selected data:</p>
            <pre className="ss-split__preview ss-split__raw">{lines.join("\n")}</pre>
          </>
        )}
        {step === 2 && options.mode === "delimited" && (
          <>
            <p className="ss-form__lead">This screen lets you set the delimiters your data contains.</p>
            <div className="ss-split__marks">
              <div>
                <b>Delimiters</b>
                {delimiter("tab", "Tab")}
                {delimiter("semicolon", "Semicolon")}
                {delimiter("comma", "Comma")}
                {delimiter("space", "Space")}
                <label className="ss-check">
                  <input type="checkbox" checked={options.other !== ""} onChange={(event) => set({ other: event.currentTarget.checked ? "|" : "" })} />
                  Other:
                  <input aria-label="Other delimiter" className="ss-split__other" maxLength={1} value={options.other} onChange={(event) => set({ other: event.currentTarget.value })} />
                </label>
              </div>
              <div>
                <label className="ss-check">
                  <input type="checkbox" checked={options.consecutive} onChange={(event) => set({ consecutive: event.currentTarget.checked })} />
                  Treat consecutive delimiters as one
                </label>
                <label>
                  <span>Text qualifier:</span>
                  <select value={options.qualifier} onChange={(event) => set({ qualifier: event.currentTarget.value as SplitOptions["qualifier"] })}>
                    <option value={'"'}>"</option>
                    <option value="'">'</option>
                    <option value="">{"{none}"}</option>
                  </select>
                </label>
              </div>
            </div>
            <p className="ss-form__lead">Data preview:</p>
            {table(false)}
          </>
        )}
        {step === 2 && options.mode === "fixed" && (
          <>
            <p className="ss-form__lead">This screen lets you set field widths (column breaks). Click in the ruler to set a break line, and click a break line to clear it.</p>
            <p className="ss-form__lead">Data preview:</p>
            <div className="ss-split__preview ss-split__fixed">
              <div className="ss-split__ruler">
                {Array.from({ length: longest + 1 }, (_, at) => (
                  <span key={at} title={`Break before character ${at + 1}`} className={options.breaks.includes(at) ? "ss-split__break" : undefined} onClick={() => at > 0 && set({ breaks: options.breaks.includes(at) ? options.breaks.filter((each) => each !== at) : [...options.breaks, at] })}>
                    {at % 10 === 0 ? at : at % 5 === 0 ? "+" : "·"}
                  </span>
                ))}
              </div>
              {lines.map((line, index) => (
                <div key={index}>
                  {Array.from({ length: longest + 1 }, (_, at) => (
                    <span key={at} className={options.breaks.includes(at) ? "ss-split__break" : undefined}>
                      {line[at] ?? " "}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <p className="ss-form__lead">This screen lets you select each column and set the Data Format.</p>
            <div className="ss-split__marks">
              <div>
                <b>Column data format</b>
                {FORMATS.map(([value, label]) => (
                  <label className="ss-check" key={value}>
                    <input
                      type="radio"
                      name="format"
                      checked={(formats[picked] ?? "general") === value}
                      onChange={() => {
                        const next = Array.from({ length: width }, (_, col) => formats[col] ?? "general");
                        next[picked] = value;
                        setFormats(next);
                      }}
                    />
                    {label}
                  </label>
                ))}
              </div>
              <div>
                <label>
                  <span>Destination:</span>
                  <input aria-label="Destination" value={destination} onChange={(event) => setDestination(event.currentTarget.value)} />
                </label>
              </div>
            </div>
            <p className="ss-form__lead">Data preview:</p>
            {table(true)}
          </>
        )}
        <Buttons>
          <button type="button" className="ss-button" onClick={api.close}>
            Cancel
          </button>
          <button type="button" className="ss-button" disabled={step === 1} onClick={() => setStep(step - 1)}>
            {"< Back"}
          </button>
          <button type="submit" className="ss-button" disabled={step === 3}>
            {"Next >"}
          </button>
          <button type="button" className="ss-button" onClick={finish}>
            Finish
          </button>
        </Buttons>
      </form>
    </Dialog>
  );
}

// ---- Group and Ungroup --------------------------------------------------

/** Groups or ungroups the selected lines along one axis. */
export const groupCommand = (axis: Axis, on: boolean) => (session: Session) => {
  const picked = selectedRange(session);
  const [from, to] = axis === "row" ? [picked.top, picked.bottom] : [picked.left, picked.right];
  return change(session, (sheet) => (on ? groupLines : ungroupLines)(sheet, axis, from, to));
};

/** The axis a selection of whole rows or whole columns settles by itself. */
export function wholeAxis(session: Session): Axis | null {
  const sheet = activeSheet(session);
  const picked = selectedRange(session);
  if (picked.left === 0 && picked.right >= sheet.cols - 1) return "row";
  if (picked.top === 0 && picked.bottom >= sheet.rows - 1) return "col";
  return null;
}

export function GroupDialog({ api, arg }: { api: SheetApi; arg: unknown }) {
  const on = arg !== "ungroup";
  const [axis, setAxis] = useState<Axis>("row");
  return (
    <Dialog title={on ? "Group" : "Ungroup"} className="ss-dialog--group" onClose={api.close}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          api.run(groupCommand(axis, on));
          api.close();
        }}
      >
        <p className="ss-form__lead">{on ? "Group" : "Ungroup"}</p>
        <label className="ss-check">
          <input type="radio" name="axis" data-first checked={axis === "row"} onChange={() => setAxis("row")} />
          Rows
        </label>
        <label className="ss-check">
          <input type="radio" name="axis" checked={axis === "col"} onChange={() => setAxis("col")} />
          Columns
        </label>
        <Buttons>
          <OkCancel onCancel={api.close} />
        </Buttons>
      </form>
    </Dialog>
  );
}

// ---- Fill > Series ------------------------------------------------------

const SERIES_TYPES: [SeriesOptions["type"], string][] = [
  ["linear", "Linear"],
  ["growth", "Growth"],
  ["date", "Date"],
  ["auto", "AutoFill"],
];
const DATE_UNITS: [SeriesOptions["unit"], string][] = [
  ["day", "Day"],
  ["weekday", "Weekday"],
  ["month", "Month"],
  ["year", "Year"],
];

/** The number typed in a box: nothing is `blank`, anything else that is not a number is null. */
function typedNumber(text: string, blank: number | undefined): number | undefined | null {
  if (text.trim() === "") return blank;
  const { value } = parseInput(text.trim());
  return typeof value === "number" ? value : null;
}

export function SeriesDialog({ api }: { api: SheetApi }) {
  const [rows, setRows] = useState(false);
  const [type, setType] = useState<SeriesOptions["type"]>("linear");
  const [unit, setUnit] = useState<SeriesOptions["unit"]>("day");
  // The sample test's spreadsheet offers Trend, but the series it fills is the same either way.
  const [trend, setTrend] = useState(false);
  const [step, setStep] = useState("1");
  const [stop, setStop] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const by = typedNumber(step, 0);
    const until = typedNumber(stop, undefined);
    api.close();
    if (by === null || by === undefined || until === null) return;
    api.run(series(api.calc, { rows, type, unit, step: by, stop: until }));
  };
  return (
    <Dialog title="Series" className="ss-dialog--series" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <div className="ss-series__groups">
          <fieldset>
            <legend>Series in</legend>
            <label className="ss-check">
              <input type="radio" name="series-in" checked={rows} onChange={() => setRows(true)} />
              Rows
            </label>
            <label className="ss-check">
              <input type="radio" name="series-in" data-first checked={!rows} onChange={() => setRows(false)} />
              Columns
            </label>
          </fieldset>
          <fieldset>
            <legend>Type</legend>
            {SERIES_TYPES.map(([kind, label]) => (
              <label key={kind} className="ss-check">
                <input type="radio" name="series-type" checked={type === kind} onChange={() => setType(kind)} />
                {label}
              </label>
            ))}
          </fieldset>
          <fieldset disabled={type !== "date"}>
            <legend>Date unit</legend>
            {DATE_UNITS.map(([kind, label]) => (
              <label key={kind} className="ss-check">
                <input type="radio" name="series-unit" checked={unit === kind} onChange={() => setUnit(kind)} />
                {label}
              </label>
            ))}
          </fieldset>
        </div>
        <label className="ss-check">
          <input type="checkbox" checked={trend} onChange={(event) => setTrend(event.target.checked)} />
          Trend
        </label>
        <div className="ss-series__values">
          <label>
            <span>Step Value</span>
            <input value={step} onChange={(event) => setStep(event.target.value)} />
          </label>
          <label>
            <span>Stop Value</span>
            <input value={stop} onChange={(event) => setStop(event.target.value)} />
          </label>
        </div>
        <Buttons>
          <OkCancel onCancel={api.close} />
        </Buttons>
      </form>
    </Dialog>
  );
}

// ---- Subtotal -----------------------------------------------------------

export function SubtotalDialog({ api }: { api: SheetApi }) {
  const { session, calc } = api;
  const sheet = activeSheet(session);
  const [list] = useState<Range>(() => {
    const picked = selectedRange(session);
    return picked.top === picked.bottom && picked.left === picked.right ? currentRegion(sheet, activeCell(session)) : picked;
  });
  const columns = Array.from({ length: list.right - list.left + 1 }, (_, index) => {
    const value = calc.value(session.active, list.top, list.left + index);
    return { col: list.left + index, label: value === null || value === "" ? `(Column ${columnName(list.left + index)})` : String(value) };
  });
  const [by, setBy] = useState(list.left);
  const [code, setCode] = useState(9);
  const [into, setInto] = useState<number[]>([list.right]);
  const [replace, setReplace] = useState(true);
  const [breaks, setBreaks] = useState(false);
  const [below, setBelow] = useState(true);
  const done = (result: { workbook: Session["workbook"]; range: Range }) => {
    api.run((s) => selectRange(commit(s, result.workbook), result.range));
    api.close();
  };
  return (
    <Dialog title="Subtotal" className="ss-dialog--subtotal" onClose={api.close}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (list.bottom <= list.top) return api.tell("Subtotal needs a list with a row of headings and at least one row of data.");
          if (into.length === 0) return api.tell("Choose at least one column to add a subtotal to.");
          done(addSubtotals(session.workbook, session.active, list, { by, code, into, replace, below }));
        }}
      >
        <label className="ss-form__tall">
          <span>At each change in:</span>
          <select data-first value={by} onChange={(event) => setBy(Number(event.currentTarget.value))}>
            {columns.map((each) => (
              <option key={each.col} value={each.col}>
                {each.label}
              </option>
            ))}
          </select>
        </label>
        <label className="ss-form__tall">
          <span>Use function:</span>
          <select value={code} onChange={(event) => setCode(Number(event.currentTarget.value))}>
            {SUBTOTAL_FUNCTIONS.map((each) => (
              <option key={each.code} value={each.code}>
                {each.label}
              </option>
            ))}
          </select>
        </label>
        <p className="ss-form__lead">Add subtotal to:</p>
        <div className="ss-protect ss-subtotal__into">
          {columns.map((each) => (
            <label className="ss-check" key={each.col}>
              <input type="checkbox" checked={into.includes(each.col)} onChange={(event) => setInto(event.currentTarget.checked ? [...into, each.col].sort((a, b) => a - b) : into.filter((col) => col !== each.col))} />
              {each.label}
            </label>
          ))}
        </div>
        <label className="ss-check">
          <input type="checkbox" checked={replace} onChange={(event) => setReplace(event.currentTarget.checked)} />
          Replace current subtotals
        </label>
        <label className="ss-check">
          <input type="checkbox" checked={breaks} onChange={(event) => setBreaks(event.currentTarget.checked)} />
          Page break between groups
        </label>
        <label className="ss-check">
          <input type="checkbox" checked={below} onChange={(event) => setBelow(event.currentTarget.checked)} />
          Summary below data
        </label>
        <Buttons>
          <button type="button" className="ss-button ss-button--left" onClick={() => done(removeSubtotals(session.workbook, session.active, list))}>
            Remove All
          </button>
          <OkCancel onCancel={api.close} />
        </Buttons>
      </form>
    </Dialog>
  );
}

// ---- Outline settings ---------------------------------------------------

export function OutlineSettingsDialog({ api }: { api: SheetApi }) {
  const [draft, setDraft] = useState<Outline>(activeSheet(api.session).outline);
  const check = (key: "below" | "right" | "showRows" | "showCols", label: string) => (
    <label className="ss-check">
      <input type="checkbox" checked={draft[key]} onChange={(event) => setDraft({ ...draft, [key]: event.currentTarget.checked })} />
      {label}
    </label>
  );
  return (
    <Dialog title="Settings" className="ss-dialog--group" onClose={api.close}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          api.run((s) => change(s, (sheet) => ({ ...sheet, outline: { ...sheet.outline, below: draft.below, right: draft.right, showRows: draft.showRows, showCols: draft.showCols } })));
          api.close();
        }}
      >
        <p className="ss-form__lead">Direction</p>
        {check("below", "Summary rows below detail")}
        {check("right", "Summary columns to right of detail")}
        <p className="ss-form__lead">Show</p>
        {check("showRows", "Show Row Outline")}
        {check("showCols", "Show Column Outline")}
        <Buttons>
          <OkCancel onCancel={api.close} />
        </Buttons>
      </form>
    </Dialog>
  );
}

