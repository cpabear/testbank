/** Dialogs for comments, protection and Go To Special. */
import { useState } from "react";
import type { FormEvent } from "react";

import { DEFAULT_PROTECTION, PROTECTION_CHOICES } from "../engine/protection";
import { activeCell, activeSheet, change, selectRanges, selectedRange } from "../engine/session";
import { specialCells } from "../engine/special";
import type { SpecialKind, SpecialOptions } from "../engine/special";
import { getCell } from "../engine/workbook";
import type { Note, Protection } from "../engine/workbook";
import type { SheetApi } from "./api";
import { setNote } from "./commands";
import { Buttons, Dialog } from "./dialogs";
import { ColorField } from "./Palette";

function OkCancel({ onCancel }: { onCancel: () => void }) {
  return (
    <Buttons>
      <button type="submit" className="ss-button ss-button--primary">
        OK
      </button>
      <button type="button" className="ss-button" onClick={onCancel}>
        Cancel
      </button>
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
