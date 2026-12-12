/** Dialogs for comments, cell controls, headings, protection and Go To Special. */
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

import { columnName } from "../engine/address";
import { DEFAULT_PROTECTION, PROTECTION_CHOICES } from "../engine/protection";
import { activeCell, activeSheet, change, selectRanges, selectedRange } from "../engine/session";
import { specialCells } from "../engine/special";
import type { SpecialKind, SpecialOptions } from "../engine/special";
import { getCell } from "../engine/workbook";
import type { Control, Heading, Note, Protection } from "../engine/workbook";
import type { SheetApi } from "./api";
import { setControl, setNote } from "./commands";
import { Buttons, Dialog } from "./dialogs";
import { ColorField } from "./Palette";

function OkCancel({ onCancel, extra }: { onCancel: () => void; extra?: ReactNode }) {
  return (
    <Buttons>
      <button type="submit" className="ss-button ss-button--primary">
        OK
      </button>
      <button type="button" className="ss-button" onClick={onCancel}>
        Cancel
      </button>
      {extra}
    </Buttons>
  );
}

// ---- Go To Special ------------------------------------------------------

const SPECIAL_LEFT: [SpecialKind, string][] = [
  ["notes", "Notes"],
  ["constants", "Constants"],
  ["formulas", "Formulas"],
  ["blanks", "Blanks"],
  ["region", "Current region"],
  ["array", "Current array"],
  ["objects", "Objects"],
];
const SPECIAL_RIGHT: [SpecialKind, string][] = [
  ["rowDifferences", "Row differences"],
  ["colDifferences", "Column differences"],
  ["precedents", "Precedents"],
  ["dependents", "Dependents"],
  ["lastCell", "Last cell"],
  ["visible", "Visible cells only"],
  ["formats", "Conditional formats"],
  ["validation", "Data validation"],
];

export function GoToSpecialDialog({ api }: { api: SheetApi }) {
  const [options, setOptions] = useState<SpecialOptions>({ kind: "notes", numbers: true, text: true, logicals: true, errors: true, allLevels: false, same: false });
  const set = (patch: Partial<SpecialOptions>) => setOptions((now) => ({ ...now, ...patch }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const { session, calc } = api;
    const found = specialCells(activeSheet(session), selectedRange(session), activeCell(session), options, (row, col) => calc.value(session.active, row, col));
    api.close();
    if (found.length === 0) api.tell("No cells were found.");
    else api.run((s) => api.reveal(selectRanges(s, found)));
  };
  const radio = ([kind, label]: [SpecialKind, string]) => (
    <label className="ss-check" key={kind}>
      <input type="radio" name="special" checked={options.kind === kind} onChange={() => set({ kind })} />
      {label}
    </label>
  );
  const typed = options.kind === "formulas" || options.kind === "constants";
  const traced = options.kind === "precedents" || options.kind === "dependents";
  const check = (key: "numbers" | "text" | "logicals" | "errors", label: string) => (
    <label className="ss-check ss-check--sub" key={key}>
      <input type="checkbox" disabled={!typed} checked={options[key]} onChange={(event) => set({ [key]: event.currentTarget.checked })} />
      {label}
    </label>
  );
  const sub = (name: string, on: boolean, off: boolean, label: string, pick: () => void) => (
    <label className="ss-check ss-check--sub" key={label}>
      <input type="radio" name={name} disabled={off} checked={on} onChange={pick} />
      {label}
    </label>
  );
  return (
    <Dialog title="Go To Special" className="ss-dialog--special" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <fieldset>
          <legend>Select</legend>
          <div className="ss-special">
            <div>
              {SPECIAL_LEFT.slice(0, 3).map(radio)}
              {check("numbers", "Numbers")}
              {check("text", "Text")}
              {check("logicals", "Logicals")}
              {check("errors", "Errors")}
              {SPECIAL_LEFT.slice(3).map(radio)}
            </div>
            <div>
              {SPECIAL_RIGHT.slice(0, 4).map(radio)}
              {sub("levels", !options.allLevels, !traced, "Direct only", () => set({ allLevels: false }))}
              {sub("levels", options.allLevels, !traced, "All levels", () => set({ allLevels: true }))}
              {SPECIAL_RIGHT.slice(4).map(radio)}
              {sub("same", !options.same, options.kind !== "validation", "All", () => set({ same: false }))}
              {sub("same", options.same, options.kind !== "validation", "Same", () => set({ same: true }))}
            </div>
          </div>
        </fieldset>
        <OkCancel onCancel={api.close} />
      </form>
    </Dialog>
  );
}

// ---- Protect Sheet ------------------------------------------------------

export function ProtectDialog({ api }: { api: SheetApi }) {
  const [allowed, setAllowed] = useState<Protection>(activeSheet(api.session).protection ?? DEFAULT_PROTECTION);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    api.run((s) => change(s, (sheet) => ({ ...sheet, protection: allowed })));
    api.close();
  };
  return (
    <Dialog title="Protect Sheet" className="ss-dialog--protect" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <p className="ss-form__lead">Allow all users of this worksheet to:</p>
        <div className="ss-protect">
          {PROTECTION_CHOICES.map(({ key, label }) => (
            <label className="ss-check" key={key}>
              <input type="checkbox" checked={allowed[key]} onChange={(event) => setAllowed({ ...allowed, [key]: event.currentTarget.checked })} />
              {label}
            </label>
          ))}
        </div>
        <OkCancel onCancel={api.close} />
      </form>
    </Dialog>
  );
}

// ---- Headers ------------------------------------------------------------

const lines = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index);

export function HeadersDialog({ api }: { api: SheetApi }) {
  const sheet = activeSheet(api.session);
  const range = selectedRange(api.session);
  const [axis, setAxis] = useState<"row" | "col">("row");
  const [from, to] = axis === "row" ? [range.top, range.bottom] : [range.left, range.right];
  const held = axis === "row" ? sheet.rowHeadings : sheet.colHeadings;
  const [drafts, setDrafts] = useState<{ row: Heading; col: Heading }>({ row: sheet.rowHeadings[range.top] ?? {}, col: sheet.colHeadings[range.left] ?? {} });
  const draft = drafts[axis];
  const set = (patch: Heading) => setDrafts({ ...drafts, [axis]: { ...draft, ...patch } });
  const name = (index: number) => (axis === "row" ? String(index + 1) : columnName(index));
  const span = from === to ? name(from) : `${name(from)}:${name(to)}`;
  const apply = (clear: boolean) => {
    api.run((s) =>
      change(s, (current) => {
        const next = { ...(axis === "row" ? current.rowHeadings : current.colHeadings) };
        const clean = Object.fromEntries(Object.entries(draft).filter(([, value]) => value !== undefined && value !== "" && value !== false)) as Heading;
        for (const index of lines(from, to)) {
          if (clear || Object.keys(clean).length === 0) delete next[index];
          else next[index] = clean;
        }
        return axis === "row" ? { ...current, rowHeadings: next } : { ...current, colHeadings: next };
      }),
    );
    api.close();
  };
  return (
    <Dialog title="Header Cells" className="ss-dialog--headers" onClose={api.close}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          apply(false);
        }}
      >
        <div className="ss-fc__tabs" role="tablist">
          {(["row", "col"] as const).map((each) => (
            <button key={each} type="button" role="tab" aria-selected={axis === each} className={axis === each ? "ss-fc__tab--on" : undefined} onClick={() => setAxis(each)}>
              {each === "row" ? "Row Header" : "Column Header"}
            </button>
          ))}
        </div>
        <p className="ss-form__lead">
          {axis === "row" ? "Row" : "Column"} {from === to ? "heading" : "headings"} {span}
          {lines(from, to).some((index) => held[index]) ? " (dressed already)" : ""}
        </p>
        <label>
          <span>Value:</span>
          <input data-first value={draft.text ?? ""} placeholder={from === to ? name(from) : ""} onChange={(event) => set({ text: event.currentTarget.value || undefined })} />
        </label>
        <label>
          <span>BackColor:</span>
          <ColorField label="Heading fill" value={draft.fill} none="No Fill" onPick={(fill) => set({ fill })} />
        </label>
        <label>
          <span>ForeColor:</span>
          <ColorField label="Heading text color" value={draft.color} none="Automatic" onPick={(color) => set({ color })} />
        </label>
        <label>
          <span>HAlign:</span>
          <select value={draft.align ?? "center"} onChange={(event) => set({ align: event.currentTarget.value as Heading["align"] })}>
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </label>
        <label className="ss-check">
          <input type="checkbox" checked={!!draft.bold} onChange={(event) => set({ bold: event.currentTarget.checked })} />
          Bold
        </label>
        <label className="ss-check">
          <input type="checkbox" checked={!!draft.italic} onChange={(event) => set({ italic: event.currentTarget.checked })} />
          Italic
        </label>
        <OkCancel
          onCancel={api.close}
          extra={
            <button type="button" className="ss-button" onClick={() => apply(true)}>
              Clear
            </button>
          }
        />
      </form>
    </Dialog>
  );
}

// ---- Format Comment -----------------------------------------------------

export function CommentDialog({ api }: { api: SheetApi }) {
  const at = activeCell(api.session);
  const [note, setDraft] = useState<Note>(getCell(activeSheet(api.session), at.row, at.col)?.note ?? { text: "" });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    api.run(setNote(note));
    api.close();
  };
  return (
    <Dialog title="Format Comment" className="ss-dialog--table" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <label>
          <span>Fill color:</span>
          <ColorField label="Comment fill" value={note.fill} none="Automatic" onPick={(fill) => setDraft({ ...note, fill })} />
        </label>
        <label>
          <span>Text color:</span>
          <ColorField label="Comment text color" value={note.color} none="Automatic" onPick={(color) => setDraft({ ...note, color })} />
        </label>
        <label className="ss-check">
          <input type="checkbox" checked={!!note.pinned} onChange={(event) => setDraft({ ...note, pinned: event.currentTarget.checked || undefined })} />
          Always show this comment
        </label>
        <OkCancel onCancel={api.close} />
      </form>
    </Dialog>
  );
}

// ---- Cell Type ----------------------------------------------------------

export type ControlKind = Control["kind"];

export const CONTROL_NAMES: Record<ControlKind, string> = {
  button: "Button",
  checkbox: "CheckBox",
  combo: "ComboBox",
  checks: "Checkbox List",
  radios: "Radiobutton List",
  buttons: "Button List",
};

export function CellTypeDialog({ api, arg }: { api: SheetApi; arg: unknown }) {
  const kind = arg as ControlKind;
  const at = activeCell(api.session);
  const now = getCell(activeSheet(api.session), at.row, at.col)?.control;
  const same = now?.kind === kind ? now : undefined;
  const [text, setText] = useState(same && "text" in same ? same.text : same && "caption" in same ? same.caption : kind === "button" ? "Button" : "");
  const [items, setItems] = useState(same && "items" in same ? same.items.join("\n") : "Item 1\nItem 2\nItem 3");
  const [across, setAcross] = useState(same && "across" in same ? same.across : false);
  const listed = kind !== "button" && kind !== "checkbox";
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const list = items.split("\n").map((each) => each.trim()).filter(Boolean);
    if (listed && list.length === 0) return;
    const control: Control =
      kind === "button" ? { kind, text } : kind === "checkbox" ? { kind, caption: text } : kind === "combo" ? { kind, items: list } : { kind, items: list, across };
    api.run(setControl(control));
    api.close();
  };
  return (
    <Dialog title={`Cell Type: ${CONTROL_NAMES[kind]}`} className="ss-dialog--top" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        {!listed && (
          <label>
            <span>{kind === "button" ? "Text:" : "Caption:"}</span>
            <input data-first value={text} onChange={(event) => setText(event.currentTarget.value)} />
          </label>
        )}
        {listed && (
          <label className="ss-form__tall">
            <span>Items, one to a line:</span>
            <textarea data-first rows={5} value={items} onChange={(event) => setItems(event.currentTarget.value)} onKeyDown={(event) => event.key === "Enter" && event.stopPropagation()} />
          </label>
        )}
        {listed && kind !== "combo" && (
          <label>
            <span>Direction:</span>
            <select value={across ? "across" : "down"} onChange={(event) => setAcross(event.currentTarget.value === "across")}>
              <option value="down">Vertical</option>
              <option value="across">Horizontal</option>
            </select>
          </label>
        )}
        <OkCancel onCancel={api.close} />
      </form>
    </Dialog>
  );
}
