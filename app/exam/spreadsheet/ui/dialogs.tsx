import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

import { columnName, parseRangeName, rangeCols, rangeRows } from "../engine/address";
import type { CellRef } from "../engine/address";
import { CATEGORIES, FUNCTIONS, FUNCTION_NAMES } from "../engine/functions";
import {
  activeCell,
  activeSheet,
  change,
  select,
  selectRange,
  selectedRange,
  setView,
} from "../engine/session";
import { colWidth, findCells, getCell, hasHeaderRow, inputText, replaceInCells, rowHeight } from "../engine/workbook";
import type { SortKey } from "../engine/workbook";
import type { DialogName, SheetApi } from "./api";
import { dataRange, defaultSize, deleteLines, insertLines, shift, sizeLines, sort } from "./commands";
import { shownText } from "./display";
import { ROW_HEADER_WIDTH } from "./Grid";
import { chrome } from "./icons";
import { clampZoom } from "./StatusBar";

interface DialogProps {
  title: string;
  onClose: () => void;
  /** A dialog that lets the sheet behind it be worked on (Find). */
  floating?: boolean;
  className?: string;
  children: ReactNode;
}

/** A panel over the spreadsheet. It keeps the Tab key to itself while open. */
export function Dialog(props: DialogProps) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const first = box.current?.querySelector<HTMLElement>("[data-first], input, select, button.ss-button");
    first?.focus();
    if (first instanceof HTMLInputElement && first.type !== "radio" && first.type !== "checkbox") first.select();
  }, []);
  const panel = (
    <div
      ref={box}
      role="dialog"
      // Focusable, so that a click on its plain text keeps the keyboard (Escape, Tab) in the dialog.
      tabIndex={-1}
      aria-label={props.title}
      aria-modal={!props.floating}
      className={`ss-dialog ${props.floating ? "ss-dialog--floating" : ""} ${props.className ?? ""}`}
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key === "Escape") props.onClose();
        if (event.key !== "Tab") return;
        const stops = [...box.current!.querySelectorAll<HTMLElement>("input, select, button, [tabindex='0']")].filter(
          (each) => !(each as HTMLButtonElement).disabled && each.tabIndex >= 0,
        );
        const at = stops.indexOf(document.activeElement as HTMLElement);
        const next = stops[(at + (event.shiftKey ? stops.length - 1 : 1)) % stops.length];
        event.preventDefault();
        next?.focus();
      }}
    >
      <div className="ss-dialog__title">
        {props.title}
        <button type="button" className="ss-dialog__close" aria-label="Close" onClick={props.onClose}>
          {chrome.close}
        </button>
      </div>
      {props.children}
    </div>
  );
  return props.floating ? panel : <div className="ss-veil">{panel}</div>;
}

export function Buttons({ children }: { children: ReactNode }) {
  return <div className="ss-dialog__buttons">{children}</div>;
}

export function Notice({ text, onClose }: { text: string; onClose: () => void }) {
  return (
    <Dialog title="Spreadsheet" className="ss-dialog--notice" onClose={onClose}>
      <div className="ss-dialog__body ss-notice">
        {chrome.warning}
        <p>{text}</p>
      </div>
      <Buttons>
        <button type="button" className="ss-button ss-button--primary" data-first onClick={onClose}>
          OK
        </button>
      </Buttons>
    </Dialog>
  );
}

// ---- Find and Replace ---------------------------------------------------

function FindDialog({ api, replacing }: { api: SheetApi; replacing: boolean }) {
  const { session, calc } = api;
  const [query, setQuery] = useState("");
  const [replacement, setReplacement] = useState("");
  const [matchCase, setMatchCase] = useState(false);
  const [wholeCell, setWholeCell] = useState(false);
  const [status, setStatus] = useState("");
  const sheet = activeSheet(session);
  const options = { matchCase, wholeCell };

  /** Matches are looked for in what the cells show, or hold when replacing. */
  const matches = (): CellRef[] =>
    findCells(sheet, query, options, (row, col) =>
      replacing ? inputText(getCell(sheet, row, col)) : shownText(sheet, session.active, calc, row, col),
    );

  const findNext = (found = matches()): CellRef | null => {
    if (found.length === 0) {
      setStatus(query === "" ? "" : "Nothing on this sheet matches.");
      return null;
    }
    const at = activeCell(session);
    const next = found.find((cell) => cell.row > at.row || (cell.row === at.row && cell.col > at.col)) ?? found[0];
    setStatus(`${found.indexOf(next) + 1} of ${found.length}`);
    api.run((s) => api.reveal(select(s, next)));
    return next;
  };

  const replaceOne = () => {
    const found = matches();
    const at = activeCell(session);
    const here = found.find((cell) => cell.row === at.row && cell.col === at.col);
    if (!here) return void findNext(found);
    api.run((s) => change(s, (current) => replaceInCells(current, [here], query, replacement, options).sheet));
    setStatus("Replaced 1.");
  };

  const replaceAll = () => {
    const found = matches();
    const result = replaceInCells(sheet, found, query, replacement, options);
    if (result.changed > 0) api.run((s) => change(s, () => result.sheet));
    setStatus(found.length === 0 ? "Nothing on this sheet matches." : `Replaced ${result.changed}.`);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    findNext();
  };

  return (
    <Dialog title={replacing ? "Find and Replace" : "Find"} floating onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <label>
          <span>Find what:</span>
          <input data-first value={query} onChange={(event) => setQuery(event.currentTarget.value)} />
        </label>
        {replacing && (
          <label>
            <span>Replace with:</span>
            <input value={replacement} onChange={(event) => setReplacement(event.currentTarget.value)} />
          </label>
        )}
        <label className="ss-check">
          <input type="checkbox" checked={matchCase} onChange={(event) => setMatchCase(event.currentTarget.checked)} />
          Match case
        </label>
        <label className="ss-check">
          <input type="checkbox" checked={wholeCell} onChange={(event) => setWholeCell(event.currentTarget.checked)} />
          Match entire cell contents
        </label>
        <p className="ss-form__status" aria-live="polite">
          {status}
        </p>
        <Buttons>
          {replacing && (
            <>
              <button type="button" className="ss-button" disabled={query === ""} onClick={replaceAll}>
                Replace All
              </button>
              <button type="button" className="ss-button" disabled={query === ""} onClick={replaceOne}>
                Replace
              </button>
            </>
          )}
          <button type="submit" className="ss-button" disabled={query === ""}>
            Find Next
          </button>
          <button type="button" className="ss-button" onClick={api.close}>
            Close
          </button>
        </Buttons>
      </form>
    </Dialog>
  );
}

// ---- Go To --------------------------------------------------------------

function GoToDialog({ api }: { api: SheetApi }) {
  const [text, setText] = useState("");
  const [problem, setProblem] = useState("");
  const sheet = activeSheet(api.session);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const range = parseRangeName(text.trim().toUpperCase());
    if (!range || range.bottom >= sheet.rows || range.right >= sheet.cols) {
      return setProblem("Type a cell such as B12, or a range such as A1:C10.");
    }
    api.run((s) => api.reveal(selectRange(s, range)));
    api.close();
  };
  return (
    <Dialog title="Go To" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <label>
          <span>Reference:</span>
          <input data-first value={text} onChange={(event) => setText(event.currentTarget.value)} />
        </label>
        <p className="ss-form__status" aria-live="polite">
          {problem}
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

// ---- Insert Function ----------------------------------------------------

function FunctionDialog({ api }: { api: SheetApi }) {
  const [category, setCategory] = useState<string>("All");
  const names = useMemo(
    () => (category === "All" ? FUNCTION_NAMES : FUNCTION_NAMES.filter((name) => FUNCTIONS[name].category === category)),
    [category],
  );
  const [chosen, setChosen] = useState(FUNCTION_NAMES[0]);
  const spec = FUNCTIONS[names.includes(chosen) ? chosen : names[0]];
  // As in the exam, OK goes on to the Function Arguments dialog.
  const accept = () => api.open("functionArgs", spec.name);
  const list = (label: string, values: readonly string[], value: string, pick: (value: string) => void) => (
    <label className="ss-listbox">
      <span>{label}</span>
      <select
        size={12}
        value={value}
        onChange={(event) => pick(event.currentTarget.value)}
        onDoubleClick={label === "Function List:" ? accept : undefined}
        onKeyDown={(event) => {
          // The Enter goes no further, so the dialog that follows does not take it as its own OK.
          if (event.key !== "Enter") return;
          event.preventDefault();
          accept();
        }}
      >
        {values.map((each) => (
          <option key={each}>{each}</option>
        ))}
      </select>
    </label>
  );
  return (
    <Dialog title="Insert Function" className="ss-dialog--function" onClose={api.close}>
      <div className="ss-dialog__body">
        <div className="ss-function">
          {list("Function Category:", ["All", ...CATEGORIES], category, setCategory)}
          {list("Function List:", names, spec.name, setChosen)}
        </div>
        <p className="ss-function__syntax">{spec.syntax}</p>
        <p className="ss-function__about">{spec.about}</p>
      </div>
      <Buttons>
        <button type="button" className="ss-button ss-button--primary" onClick={accept}>
          OK
        </button>
        <button type="button" className="ss-button" onClick={api.close}>
          Cancel
        </button>
      </Buttons>
    </Dialog>
  );
}

// ---- Zoom ---------------------------------------------------------------

function ZoomDialog({ api }: { api: SheetApi }) {
  const { session } = api;
  const now = Math.round(session.view.zoom * 100);
  const presets = [200, 100, 75, 50, 25];
  const [choice, setChoice] = useState<string>(presets.includes(now) ? String(now) : "custom");
  const [custom, setCustom] = useState(String(now));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (choice === "fit") api.run(zoomToSelection);
    else {
      const percent = Number(choice === "custom" ? custom : choice);
      if (!Number.isFinite(percent) || percent <= 0) return;
      api.run((s) => setView(s, { zoom: clampZoom(percent / 100) }));
    }
    api.close();
  };
  const option = (value: string, label: ReactNode) => (
    <label className="ss-check" key={value}>
      <input type="radio" name="zoom" checked={choice === value} onChange={() => setChoice(value)} />
      {label}
    </label>
  );
  return (
    <Dialog title="Zoom" className="ss-dialog--narrow" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <fieldset>
          <legend>Magnification</legend>
          {presets.map((percent) => option(String(percent), `${percent}%`))}
          {option("fit", "Fit selection")}
          {option(
            "custom",
            <>
              Custom:
              <input
                className="ss-form__number"
                aria-label="Custom zoom, percent"
                value={custom}
                onFocus={() => setChoice("custom")}
                onChange={(event) => setCustom(event.currentTarget.value)}
              />
              %
            </>,
          )}
        </fieldset>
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

/** Zooms so that the selection fills the cells area, as nearly as it can. */
export function zoomToSelection(session: ReturnType<typeof setView>) {
  const sheet = activeSheet(session);
  const range = selectedRange(session);
  let wide = 0;
  let tall = 0;
  for (let col = range.left; col <= range.right; col += 1) wide += colWidth(sheet, col);
  for (let row = range.top; row <= range.bottom; row += 1) tall += rowHeight(sheet, row);
  const cells = document.querySelector<HTMLElement>(".ss-cells");
  if (!cells || wide === 0 || tall === 0) return session;
  const zoom = session.view.zoom;
  // The headers shrink and grow with the zoom, so count them as part of the room.
  const roomX = cells.clientWidth + ROW_HEADER_WIDTH * zoom;
  const roomY = cells.clientHeight + 20 * zoom;
  const fit = Math.min(roomX / (wide + ROW_HEADER_WIDTH + 2), roomY / (tall + 22));
  return setView(session, { zoom: clampZoom(Math.floor(fit * 100) / 100) });
}

// ---- Sizes --------------------------------------------------------------

function SizeDialog({ api, name }: { api: SheetApi; name: "rowHeight" | "colWidth" | "defaultHeight" | "defaultWidth" }) {
  const sheet = activeSheet(api.session);
  const at = activeCell(api.session);
  const axis = name === "rowHeight" || name === "defaultHeight" ? "row" : "col";
  const standard = name.startsWith("default");
  const current = standard
    ? axis === "row"
      ? sheet.defaultHeight
      : sheet.defaultWidth
    : axis === "row"
      ? rowHeight(sheet, at.row)
      : colWidth(sheet, at.col);
  const [text, setText] = useState(String(current));
  const title = { rowHeight: "Row Height", colWidth: "Column Width", defaultHeight: "Default Height", defaultWidth: "Default Width" }[name];
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const size = Number(text);
    if (!Number.isFinite(size) || size < 0 || size > 1000) return;
    api.run(standard ? defaultSize(axis, Math.max(size, 4)) : sizeLines(axis, size));
    api.close();
  };
  return (
    <Dialog title={title} className="ss-dialog--narrow" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <label>
          <span>{title}:</span>
          <input data-first className="ss-form__number" inputMode="decimal" value={text} onChange={(event) => setText(event.currentTarget.value)} />
        </label>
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

// ---- Insert and delete cells --------------------------------------------

function CellsDialog({ api, inserting }: { api: SheetApi; inserting: boolean }) {
  const choices = inserting
    ? (["Shift cells right", "Shift cells down", "Entire row", "Entire column"] as const)
    : (["Shift cells left", "Shift cells up", "Entire row", "Entire column"] as const);
  const [choice, setChoice] = useState(1);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (choice === 2) api.run(inserting ? insertLines("row") : deleteLines("row"));
    else if (choice === 3) api.run(inserting ? insertLines("col") : deleteLines("col"));
    else if (inserting) api.run(shift(choice === 0 ? "right" : "down"));
    else api.run(shift(choice === 0 ? "left" : "up"));
    api.close();
  };
  return (
    <Dialog title={inserting ? "Insert" : "Delete"} className="ss-dialog--narrow" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <fieldset>
          <legend>{inserting ? "Insert" : "Delete"}</legend>
          {choices.map((label, index) => (
            <label className="ss-check" key={label}>
              <input type="radio" name="cells" checked={choice === index} onChange={() => setChoice(index)} />
              {label}
            </label>
          ))}
        </fieldset>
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

// ---- Custom Sort --------------------------------------------------------

function SortDialog({ api }: { api: SheetApi }) {
  const { session, calc } = api;
  const range = useMemo(() => dataRange(session), [session]);
  const valueAt = (row: number, col: number) => calc.value(session.active, row, col);
  const [header, setHeader] = useState(() => hasHeaderRow(range, valueAt));
  const start = Math.min(Math.max(activeCell(session).col, range.left), range.right);
  const [keys, setKeys] = useState<SortKey[]>([{ col: start, descending: false }]);
  const columns: { col: number; label: string }[] = [];
  for (let col = range.left; col <= range.right; col += 1) {
    const title = header ? shownText(activeSheet(session), session.active, calc, range.top, col) : "";
    columns.push({ col, label: title || `Column ${columnName(col)}` });
  }
  const setKey = (index: number, patch: Partial<SortKey>) =>
    setKeys(keys.map((key, at) => (at === index ? { ...key, ...patch } : key)));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    api.run(sort(calc, keys, header));
    api.close();
  };
  return (
    <Dialog title="Sort" className="ss-dialog--sort" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <p className="ss-form__note">
          Sorting {rangeRows(range)} rows by {rangeCols(range)} columns.
        </p>
        <div className="ss-sort">
          {keys.map((key, index) => (
            <div className="ss-sort__level" key={index}>
              <span>{index === 0 ? "Sort by" : "Then by"}</span>
              <select aria-label="Column" value={key.col} onChange={(event) => setKey(index, { col: Number(event.currentTarget.value) })}>
                {columns.map((column) => (
                  <option key={column.col} value={column.col}>
                    {column.label}
                  </option>
                ))}
              </select>
              <select
                aria-label="Order"
                value={key.descending ? "down" : "up"}
                onChange={(event) => setKey(index, { descending: event.currentTarget.value === "down" })}
              >
                <option value="up">A to Z</option>
                <option value="down">Z to A</option>
              </select>
              <button
                type="button"
                className="ss-button ss-button--small"
                aria-label="Delete level"
                disabled={keys.length === 1}
                onClick={() => setKeys(keys.filter((_, at) => at !== index))}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
        <div className="ss-sort__options">
          <button
            type="button"
            className="ss-button ss-button--small"
            disabled={keys.length >= columns.length || keys.length >= 5}
            onClick={() => {
              const free = columns.find((column) => !keys.some((key) => key.col === column.col));
              setKeys([...keys, { col: free?.col ?? range.left, descending: false }]);
            }}
          >
            Add Level
          </button>
          <label className="ss-check">
            <input type="checkbox" checked={header} onChange={(event) => setHeader(event.currentTarget.checked)} />
            My data has headers
          </label>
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

export function Dialogs({ name, api }: { name: DialogName | null; api: SheetApi }) {
  switch (name) {
    case "find":
    case "replace":
      return <FindDialog key={name} api={api} replacing={name === "replace"} />;
    case "goto":
      return <GoToDialog api={api} />;
    case "function":
      return <FunctionDialog api={api} />;
    case "zoom":
      return <ZoomDialog api={api} />;
    case "rowHeight":
    case "colWidth":
    case "defaultHeight":
    case "defaultWidth":
      return <SizeDialog key={name} api={api} name={name} />;
    case "insertCells":
    case "deleteCells":
      return <CellsDialog key={name} api={api} inserting={name === "insertCells"} />;
    case "sort":
      return <SortDialog api={api} />;
    default:
      return null;
  }
}
