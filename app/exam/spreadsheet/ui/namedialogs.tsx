/** Dialogs for defined names, rich text, tags and the sheet tab's commands, and the Selection pane. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { formatGeneral } from "../engine/format";
import { absoluteRef, deleteName, nameProblem, runsOf, saveName, scopeLabel, setCellTags, setRuns, tidyRuns, visibleSheets } from "../engine/names";
import { activeCell, activeSheet, change, commit, hideSheet, moveOrCopySheet, selectedRange, selectedRanges } from "../engine/session";
import { CellError } from "../engine/values";
import { getCell, mapSheet, mergeAt } from "../engine/workbook";
import type { DefinedName, Run } from "../engine/workbook";
import type { SheetApi } from "./api";
import { Buttons, Dialog } from "./dialogs";
import { shownText } from "./display";
import { FONT_NAMES, FONT_SIZES, runCss } from "./measure";
import { Menu } from "./Menu";
import { Palette } from "./Palette";

function OkCancel({ onCancel, children }: { onCancel: () => void; children?: ReactNode }) {
  return (
    <>
      <button type="submit" className="ss-button ss-button--primary">
        OK
      </button>
      <button type="button" className="ss-button" onClick={onCancel}>
        Cancel
      </button>
      {children}
    </>
  );
}

// ---- Defined names --------------------------------------------------------

/** What a name comes to, as the manager lists it. */
function nameValue(api: SheetApi, entry: DefinedName): string {
  const { session, calc } = api;
  if (/^[^!(),+\-*/&=<>^%]*!?\$?[A-Z]{1,3}\$?\d+:\$?[A-Z]{1,3}\$?\d+$/i.test(entry.formula)) return "{...}";
  const scoped = session.workbook.sheets.findIndex((sheet) => sheet.id === entry.scope);
  const at = activeCell(session);
  const value = calc.compute(scoped >= 0 ? scoped : session.active, at.row, at.col, entry.formula);
  if (value === null) return "";
  if (value instanceof CellError) return value.code;
  if (typeof value === "number") return formatGeneral(value) ?? String(value);
  return typeof value === "boolean" ? String(value).toUpperCase() : value;
}

const NAME_FILTERS = ["Clear Filter", "Names Scoped to Worksheet", "Names Scoped to Workbook", "Names with Errors", "Names without Errors"] as const;

export function NameManagerDialog({ api }: { api: SheetApi }) {
  const { workbook } = api.session;
  const [chosen, setChosen] = useState(0);
  const [filter, setFilter] = useState<(typeof NAME_FILTERS)[number]>("Clear Filter");
  const rows = workbook.names
    .map((entry) => ({ entry, value: nameValue(api, entry) }))
    .filter(({ entry, value }) => {
      if (filter === "Names Scoped to Worksheet") return entry.scope !== undefined;
      if (filter === "Names Scoped to Workbook") return entry.scope === undefined;
      if (filter === "Names with Errors") return value.startsWith("#");
      if (filter === "Names without Errors") return !value.startsWith("#");
      return true;
    });
  const picked = rows[Math.min(chosen, rows.length - 1)]?.entry;
  return (
    <Dialog title="Name Manager" className="ss-dialog--names" onClose={api.close}>
      <div className="ss-dialog__body ss-form">
        <div className="ss-names__bar">
          <button type="button" className="ss-button" data-first onClick={() => api.open("newName", { back: true })}>
            New...
          </button>
          <button type="button" className="ss-button" disabled={!picked} onClick={() => api.open("newName", { back: true, edit: picked })}>
            Edit...
          </button>
          <button
            type="button"
            className="ss-button"
            disabled={!picked}
            onClick={() => {
              if (picked) api.run((s) => commit(s, deleteName(s.workbook, picked)));
              setChosen(0);
            }}
          >
            Delete
          </button>
          <label className="ss-names__filter">
            <span>Filter with:</span>
            <select aria-label="Filter with" value={filter} onChange={(event) => setFilter(event.currentTarget.value as typeof filter)}>
              {NAME_FILTERS.map((each) => (
                <option key={each} value={each}>
                  {each === "Clear Filter" ? "Filter" : each}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="ss-rules__list ss-names__list">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Value</th>
                <th>Refers To</th>
                <th>Scope</th>
                <th>Comment</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ entry, value }, index) => (
                <tr
                  key={`${entry.name}:${entry.scope ?? ""}`}
                  className={entry === picked ? "ss-rules__on" : undefined}
                  onClick={() => setChosen(index)}
                  onDoubleClick={() => api.open("newName", { back: true, edit: entry })}
                >
                  <td>{entry.name}</td>
                  <td>{value}</td>
                  <td>={entry.formula}</td>
                  <td>{scopeLabel(workbook, entry)}</td>
                  <td>{entry.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Buttons>
          <button type="button" className="ss-button" onClick={api.close}>
            Close
          </button>
        </Buttons>
      </div>
    </Dialog>
  );
}

/** New Name, Define Name, and Edit Name from the manager. */
export function NewNameDialog({ api, arg }: { api: SheetApi; arg: unknown }) {
  const { session } = api;
  const { back, edit } = (arg ?? {}) as { back?: boolean; edit?: DefinedName };
  const sheet = activeSheet(session);
  const [draft, setDraft] = useState<DefinedName>(() => {
    if (edit) return { ...edit, formula: `=${edit.formula}` };
    const range = selectedRange(session);
    const merged = mergeAt(sheet, range.top, range.left);
    const single = (range.top === range.bottom && range.left === range.right) || (!!merged && merged.bottom === range.bottom && merged.right === range.right);
    return { name: "", formula: `=${absoluteRef(sheet, range, single)}` };
  });
  const leave = () => (back ? api.open("names") : api.close());
  return (
    <Dialog title={edit ? "Edit Name" : "New Name"} className="ss-dialog--name" onClose={leave}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          const problem = nameProblem(session.workbook, draft, edit);
          if (problem) return api.tell(problem);
          api.run((s) => commit(s, saveName(s.workbook, draft, edit)));
          leave();
        }}
      >
        <label>
          <span>Name:</span>
          <input data-first spellCheck={false} value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.currentTarget.value })} />
        </label>
        <label>
          <span>Scope:</span>
          <select
            className="ss-name__scope"
            disabled={!!edit}
            value={draft.scope ?? ""}
            onChange={(event) => setDraft({ ...draft, scope: event.currentTarget.value === "" ? undefined : Number(event.currentTarget.value) })}
          >
            <option value="">Workbook</option>
            {session.workbook.sheets.map((each) => (
              <option key={each.id} value={each.id}>
                {each.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Refer to:</span>
          <input spellCheck={false} value={draft.formula} onChange={(event) => setDraft({ ...draft, formula: event.currentTarget.value })} />
        </label>
        <label className="ss-name__comment">
          <span>Comment:</span>
          <textarea value={draft.comment ?? ""} onChange={(event) => setDraft({ ...draft, comment: event.currentTarget.value })} />
        </label>
        <Buttons>
          <OkCancel onCancel={leave} />
        </Buttons>
      </form>
    </Dialog>
  );
}

// ---- Rich text ------------------------------------------------------------

type Look = Omit<Run, "text">;

/** The runs written in an editing box, read back from what the browser holds. */
function readRuns(box: HTMLElement): Run[] {
  const runs: Run[] = [];
  const walk = (node: Node, look: Look) => {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.nodeValue) runs.push({ ...look, text: node.nodeValue });
      return;
    }
    if (!(node instanceof HTMLElement)) return;
    if (node.tagName === "BR") {
      runs.push({ ...look, text: "\n" });
      return;
    }
    const own = node.dataset.look ? (JSON.parse(node.dataset.look) as Look) : look;
    // A block the browser made for a new line starts one.
    if (node !== box && node.tagName === "DIV" && runs.length > 0) runs.push({ ...own, text: "\n" });
    node.childNodes.forEach((child) => walk(child, own));
  };
  walk(box, {});
  return tidyRuns(runs);
}

/** How far into the text the selection's two ends are, or null when it is elsewhere. */
function selectionIn(box: HTMLElement): [number, number] | null {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;
  const range = selection.getRangeAt(0);
  if (!box.contains(range.startContainer) || !box.contains(range.endContainer)) return null;
  const measure = (node: Node, offset: number) => {
    const before = document.createRange();
    before.selectNodeContents(box);
    before.setEnd(node, offset);
    return before.toString().length;
  };
  return [measure(range.startContainer, range.startOffset), measure(range.endContainer, range.endOffset)];
}

function selectIn(box: HTMLElement, from: number, to: number) {
  const find = (target: number): [Node, number] => {
    let left = target;
    const texts = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    let last: Node = box;
    for (let node = texts.nextNode(); node; node = texts.nextNode()) {
      const length = node.nodeValue?.length ?? 0;
      if (left <= length) return [node, left];
      left -= length;
      last = node;
    }
    return last === box ? [box, box.childNodes.length] : [last, last.nodeValue?.length ?? 0];
  };
  const range = document.createRange();
  range.setStart(...find(from));
  range.setEnd(...find(to));
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

/** Cuts the runs so that `from` and `to` fall between two of them, and returns the runs in between. */
function splitRuns(runs: Run[], from: number, to: number): { runs: Run[]; first: number; last: number } {
  const out: Run[] = [];
  let at = 0;
  let first = -1;
  let last = -1;
  for (const run of runs) {
    const cuts = [from - at, to - at].filter((cut) => cut > 0 && cut < run.text.length);
    let start = 0;
    for (const cut of [...new Set(cuts), run.text.length]) {
      const piece = { ...run, text: run.text.slice(start, cut) };
      const begins = at + start;
      if (begins >= from && begins + piece.text.length <= to) {
        if (first < 0) first = out.length;
        last = out.length;
      }
      out.push(piece);
      start = cut;
    }
    at += run.text.length;
  }
  return { runs: out, first, last };
}

export function RichTextDialog({ api }: { api: SheetApi }) {
  const { session, calc } = api;
  const sheet = activeSheet(session);
  const at = activeCell(session);
  const base = getCell(sheet, at.row, at.col)?.style ?? {};
  const box = useRef<HTMLDivElement>(null);
  const [runs, setShownRuns] = useState<Run[]>(() => runsOf(sheet, at.row, at.col, shownText(sheet, session.active, calc, at.row, at.col)));
  const [start] = useState(() => JSON.stringify(tidyRuns(runs)));
  const keep = useRef<[number, number] | null>(null);
  const [look, setLook] = useState<Look>({});
  const [colors, setColors] = useState<{ x: number; y: number } | null>(null);

  // The box is the browser's to edit, so it is filled by hand whenever the runs are set from outside.
  useLayoutEffect(() => {
    const element = box.current!;
    element.replaceChildren(
      ...runs.map((run) => {
        const span = document.createElement("span");
        const { text, ...own } = run;
        span.dataset.look = JSON.stringify(own);
        for (const [key, value] of Object.entries(runCss(run, 1))) if (value !== undefined) span.style.setProperty(key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`), String(value));
        span.textContent = text;
        return span;
      }),
    );
    if (keep.current) selectIn(element, ...keep.current);
  }, [runs]);
  useEffect(() => {
    box.current?.focus();
  }, []);

  /** The look where the caret is, for the toolbar to show. */
  const note = () => {
    const element = box.current!;
    const picked = selectionIn(element);
    if (!picked) return;
    keep.current = picked;
    const now = readRuns(element);
    let left = picked[0];
    const under = now.find((run) => (left -= run.text.length) < 0) ?? now[now.length - 1];
    if (under) {
      const { text: _text, ...own } = under;
      setLook(own);
    }
  };

  const apply = (patch: (each: Look) => Look) => {
    const element = box.current!;
    const now = readRuns(element);
    const total = now.reduce((sum, run) => sum + run.text.length, 0);
    const picked = keep.current && keep.current[0] !== keep.current[1] ? keep.current : ([0, total] as [number, number]);
    const cut = splitRuns(now, Math.min(...picked), Math.max(...picked));
    const next = cut.runs.map((run, index) => (index >= cut.first && index <= cut.last && cut.first >= 0 ? { ...patch(run), text: run.text } : run));
    keep.current = picked;
    setShownRuns(tidyRuns(next));
    setLook((old) => patch(old));
    element.focus();
  };
  const toggle = (key: "bold" | "italic" | "underline" | "strike") => apply((each) => ({ ...each, [key]: look[key] ? undefined : true }));
  const script = (kind: "super" | "sub") => apply((each) => ({ ...each, script: look.script === kind ? undefined : kind }));
  const insert = (text: string) => document.execCommand("insertText", false, text);

  return (
    <Dialog title="Rich Text Dialog" className="ss-dialog--richtext" onClose={api.close}>
      <form
        className="ss-dialog__body"
        onSubmit={(event) => {
          event.preventDefault();
          const written = readRuns(box.current!);
          // Left as it was found, a number stays a number and a formula a formula.
          if (JSON.stringify(written) !== start) api.run((s) => change(s, (each) => setRuns(each, at.row, at.col, written)));
          api.close();
        }}
      >
        <p className="ss-richtext__title">Rich Text</p>
        <div className="ss-richtext__bar" onMouseDown={(event) => (event.target as HTMLElement).tagName !== "SELECT" && event.preventDefault()}>
          <select aria-label="Font" value={look.font ?? base.font ?? "Calibri"} onChange={(event) => {
              const font = event.currentTarget.value;
              apply((each) => ({ ...each, font }));
            }}>
            {FONT_NAMES.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <select aria-label="Font size" value={look.size ?? base.size ?? 11} onChange={(event) => {
              const size = Number(event.currentTarget.value);
              apply((each) => ({ ...each, size }));
            }}>
            {FONT_SIZES.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
          <button type="button" title="Bold" aria-pressed={!!look.bold} style={{ fontWeight: 700 }} onClick={() => toggle("bold")}>
            B
          </button>
          <button type="button" title="Italic" aria-pressed={!!look.italic} style={{ fontStyle: "italic" }} onClick={() => toggle("italic")}>
            I
          </button>
          <button type="button" title="Underline" aria-pressed={!!look.underline} style={{ textDecoration: "underline" }} onClick={() => toggle("underline")}>
            U
          </button>
          <button type="button" title="Strikethrough" aria-pressed={!!look.strike} style={{ textDecoration: "line-through" }} onClick={() => toggle("strike")}>
            S
          </button>
          <button
            type="button"
            title="Font Color"
            className="ss-richtext__color"
            onClick={(event) => {
              const place = event.currentTarget.getBoundingClientRect();
              setColors({ x: place.left, y: place.bottom + 1 });
            }}
          >
            <span style={{ borderBottomColor: look.color ?? "#000" }}>A</span>
            <i aria-hidden="true">▾</i>
          </button>
          <button type="button" title="Superscript" aria-pressed={look.script === "super"} onClick={() => script("super")}>
            X<sup>2</sup>
          </button>
          <button type="button" title="Subscript" aria-pressed={look.script === "sub"} onClick={() => script("sub")}>
            X<sub>2</sub>
          </button>
        </div>
        <div
          ref={box}
          className="ss-richtext__box"
          role="textbox"
          aria-label="Rich text"
          aria-multiline="true"
          contentEditable
          suppressContentEditableWarning
          spellCheck={false}
          style={{ ...runCss({ text: "", font: base.font, size: base.size ?? 11, bold: base.bold, italic: base.italic, color: base.color }, 1) }}
          onKeyUp={note}
          onMouseUp={note}
          onBlur={note}
          onKeyDown={(event) => {
            event.stopPropagation();
            if (event.key === "Escape") api.close();
            else if (event.key === "Enter") {
              event.preventDefault();
              insert("\n");
            }
          }}
          onPaste={(event) => {
            event.preventDefault();
            insert(event.clipboardData.getData("text/plain"));
          }}
        />
        <Buttons>
          <OkCancel onCancel={api.close} />
        </Buttons>
      </form>
      {colors && (
        <Menu
          label="Font color"
          place={colors}
          onClose={() => setColors(null)}
          items={[
            {
              kind: "custom",
              render: (close) => (
                <Palette
                  none="Automatic"
                  onPick={(color) => {
                    close();
                    apply((each) => ({ ...each, color }));
                  }}
                />
              ),
            },
          ]}
        />
      )}
    </Dialog>
  );
}

// ---- Tags -----------------------------------------------------------------

export function TagDialog({ api, arg }: { api: SheetApi; arg: unknown }) {
  const { session } = api;
  const ofSheet = arg === "sheet";
  const sheet = activeSheet(session);
  const at = activeCell(session);
  const [tag, setTag] = useState((ofSheet ? sheet.tag : getCell(sheet, at.row, at.col)?.tag) ?? "");
  const save = (text: string) => {
    api.run((s) =>
      ofSheet
        ? commit(s, mapSheet(s.workbook, s.active, (each) => ({ ...each, tag: text === "" ? undefined : text })))
        : change(s, (each) => setCellTags(each, selectedRanges(s), text)),
    );
    api.close();
  };
  return (
    <Dialog title={ofSheet ? "Sheet Tag Dialog" : "Cell Tag Dialog"} className="ss-dialog--tag" onClose={api.close}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          save(tag);
        }}
      >
        <label>
          <span>Tag:</span>
          <input data-first value={tag} onChange={(event) => setTag(event.currentTarget.value)} />
        </label>
        <Buttons>
          <OkCancel onCancel={api.close}>
            <button type="button" className="ss-button" onClick={() => save("")}>
              Clear
            </button>
          </OkCancel>
        </Buttons>
      </form>
    </Dialog>
  );
}

// ---- Sheets ---------------------------------------------------------------

export function MoveOrCopyDialog({ api, arg }: { api: SheetApi; arg: unknown }) {
  const { workbook } = api.session;
  const index = typeof arg === "number" ? arg : api.session.active;
  const shown = visibleSheets(workbook);
  const [before, setBefore] = useState(shown[0] ?? 0);
  const [copy, setCopy] = useState(false);
  return (
    <Dialog title="Move or Copy" className="ss-dialog--movesheet" onClose={api.close}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          api.run((s) => moveOrCopySheet(s, index, before, copy));
          api.close();
        }}
      >
        <p className="ss-form__lead">Move selected sheets</p>
        <label className="ss-listbox">
          <span>Before sheet:</span>
          <select size={5} data-first value={before} onChange={(event) => setBefore(Number(event.currentTarget.value))}>
            {shown.map((each) => (
              <option key={workbook.sheets[each].id} value={each}>
                {workbook.sheets[each].name}
              </option>
            ))}
            <option value={workbook.sheets.length}>(move to end)</option>
          </select>
        </label>
        <label className="ss-check">
          <input type="checkbox" checked={copy} onChange={(event) => setCopy(event.currentTarget.checked)} />
          Create a copy
        </label>
        <Buttons>
          <OkCancel onCancel={api.close} />
        </Buttons>
      </form>
    </Dialog>
  );
}

export function UnhideSheetDialog({ api }: { api: SheetApi }) {
  const { workbook } = api.session;
  const hidden = workbook.sheets.flatMap((sheet, index) => (sheet.hidden ? [index] : []));
  const [chosen, setChosen] = useState(hidden[0] ?? -1);
  return (
    <Dialog title="Unhide" className="ss-dialog--movesheet" onClose={api.close}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (chosen >= 0) api.run((s) => hideSheet(s, chosen, false));
          api.close();
        }}
      >
        <label className="ss-listbox">
          <span>Unhide sheet:</span>
          <select size={5} data-first value={chosen} onChange={(event) => setChosen(Number(event.currentTarget.value))}>
            {hidden.map((each) => (
              <option key={workbook.sheets[each].id} value={each}>
                {workbook.sheets[each].name}
              </option>
            ))}
          </select>
        </label>
        <Buttons>
          <OkCancel onCancel={api.close} />
        </Buttons>
      </form>
    </Dialog>
  );
}

// ---- Selection pane -------------------------------------------------------

/** Lists the shapes, pictures and charts on a sheet. This spreadsheet has none to add, so the list stays empty. */
export function SelectionPane({ onClose }: { onClose: () => void }) {
  return (
    <aside className="ss-pane-side" aria-label="Selection">
      <header>
        <h2>Selection</h2>
        <button type="button" aria-label="Close the Selection pane" title="Close" onClick={onClose}>
          ×
        </button>
      </header>
      <div className="ss-pane-side__bar">
        <button type="button" className="ss-button" disabled>
          Show All
        </button>
        <button type="button" className="ss-button" disabled>
          Hide All
        </button>
        <span />
        <button type="button" className="ss-pane-side__step" aria-label="Bring Forward" title="Bring Forward" disabled>
          ▲
        </button>
        <button type="button" className="ss-pane-side__step" aria-label="Send Backward" title="Send Backward" disabled>
          ▼
        </button>
      </div>
      <p className="ss-pane-side__none">This sheet has no shapes, pictures or charts.</p>
    </aside>
  );
}
