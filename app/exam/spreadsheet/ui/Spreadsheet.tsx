import { DEFAULT_ERROR, entryAllowed, listItems, validationAt } from "../engine/validation";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, ClipboardEvent, KeyboardEvent } from "react";

import { cellName, columnName, parseKey, rangeContains, rangeName, rangeOf } from "../engine/address";
import type { CellRef, Range } from "../engine/address";
import { Calc } from "../engine/evaluate";
import { formatGeneral, formatValue, isDateFormat, isGeneral, isPercentFormat, isTextFormat } from "../engine/format";
import { parseFormula, sheetPrefix, slipError } from "../engine/formula";
import { signedFormula } from "../engine/input";
import { fifteen } from "../engine/values";
import {
  activeCell,
  activeSheet,
  advance,
  change,
  commit,
  deleteSheet,
  goTo,
  hideSheet,
  insertSheet,
  isArrow,
  isReplay,
  keyStart,
  keyTarget,
  redo,
  select,
  selectRange,
  scrollOf,
  scrollTo,
  selectedRange,
  selectedRanges,
  selectionOf,
  setView,
  showSheet,
  undo,
} from "../engine/session";
import type { KeyStart, Session } from "../engine/session";
import {
  copyRange,
  expandToMerges,
  getCell,
  inputText,
  mapSheet,
  mergeAt,
  normalizeFormula,
  colWidth,
  patchCell,
  pasteClip,
  pasteText,
  renameSheet,
  setCellInput,
  setStyle,
  sheetNameProblem,
  styleAt,
  usedRange,
} from "../engine/workbook";
import type { FillChoice } from "../engine/workbook";
import { nameOfCells, visibleSheets } from "../engine/names";
import type { DialogName, RangePicker, SheetApi } from "./api";
import { SelectionPane } from "./namedialogs";
import { Palette } from "./Palette";
import {
  autofit,
  clear,
  cutsMerge,
  pasteCutsMerge,
  hide,
  insertLines,
  deleteLines,
  fromNameBox,
  isOneCell,
  lastFill,
  moveCells,
  openSort,
  refill,
  setNote,
  sort,
} from "./commands";
import type { Command } from "./commands";
import { AllDialogs } from "./AllDialogs";
import { Notice } from "./dialogs";
import { FilterPanel } from "./FilterPanel";
import type { FilterTarget } from "./FilterPanel";
import { filterByCell, tableTotalCell } from "./tables";
import { TOTAL_FUNCTIONS, expandTables } from "../engine/filters";
import { LOCKED, canSelect, isLocked, protectionProblem } from "../engine/protection";
import { CELL_PADDING, copiedText } from "./display";
import { callAt, canPoint, completionAt, formulaRefs, syntaxParts, typePercent } from "./editing";
import { FormulaBar } from "./FormulaBar";
import { FormulaInput } from "./FormulaInput";
import { Grid } from "./Grid";
import type { EditorPlace, GridHandle, Update } from "./Grid";
import { fontCss, fontOf, forgetWidths, lineOf, textWidth } from "./measure";
import { Menu } from "./Menu";
import type { MenuItem, MenuPlace } from "./Menu";
import { Ribbon } from "./Ribbon";
import { SheetTabs } from "./SheetTabs";
import { StatusBar } from "./StatusBar";
import { FUNCTIONS, lacksArguments } from "../engine/functions";

import "@fontsource/carlito/400.css";
import "@fontsource/carlito/400-italic.css";
import "@fontsource/carlito/700.css";
import "@fontsource/carlito/700-italic.css";
import "./spreadsheet.css";

/** An entry being typed into a cell. */
interface Edit {
  sheetId: number;
  cell: CellRef;
  text: string;
  /** What the cell held when the entry began. */
  original: string;
  selection: [number, number];
  /** Rises whenever the caret has to be put somewhere; 0 leaves it alone. */
  stamp: number;
  /** In "enter" the arrow keys leave the cell; in "edit" they move the caret. */
  mode: "enter" | "edit";
  where: "cell" | "bar";
  /** The cell is to add a % once a digit is typed. */
  percent: boolean;
  /** The reference last put in by pointing, which pointing again replaces. */
  point: { start: number; end: number; anchor: CellRef; focus: CellRef; sheetId: number } | null;
}

interface SpreadsheetProps {
  session: Session;
  update: Update;
  /** False while the window is closed; an entry in progress is then finished. */
  active: boolean;
}

const BAD_FORMULA =
  "This formula cannot be read. Check it for a missing bracket, comma or quotation mark.";

const MERGE_IN_THE_WAY = "Part of a merged cell cannot be moved, copied or replaced. Unmerge it first, or use other cells.";

const EMPTY_BRACKETS =
  "A function in this formula has nothing in its brackets. Give it cells or numbers to work with, as in =SUM(A1:A3).";

const FILL_CHOICES: { choice: FillChoice; label: string }[] = [
  { choice: "copy", label: "Copy Cells" },
  { choice: "series", label: "Fill Series" },
  { choice: "format", label: "Fill Formatting Only" },
  { choice: "content", label: "Fill Without Formatting" },
];

/** Ctrl with these letters does nothing in the exam's spreadsheet (select all, bold, fill down, Replace, Go To and so on). */
const DISABLED_CTRL_KEYS = ["a", "b", "i", "u", "d", "r", "h", "g"];

type KeyPress = Pick<KeyboardEvent, "key" | "shiftKey" | "ctrlKey" | "metaKey" | "altKey">;

const isPage = (key: string) => key === "PageUp" || key === "PageDown";

/** The keys that move around the sheet. */
const isTravel = (key: string) => isArrow(key) || isPage(key) || key === "Home" || key === "End";

function isTyping(target: EventTarget): boolean {
  return target instanceof HTMLElement && target.matches("input, textarea, select");
}

export function Spreadsheet({ session, update: apply, active }: SpreadsheetProps) {
  const sheet = activeSheet(session);
  const zoom = session.view.zoom;
  const [fontEpoch, setFontEpoch] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const calc = useMemo(() => new Calc(session.workbook), [session.workbook, fontEpoch]);
  const grid = useRef<GridHandle>(null);
  const [edit, setEdit] = useState<Edit | null>(null);
  const [menu, setMenu] = useState<{ items: MenuItem[]; place: MenuPlace; label: string } | null>(null);
  const [dialog, setDialog] = useState<{ name: DialogName; arg?: unknown } | null>(null);
  const [filterPanel, setFilterPanel] = useState<FilterTarget | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [noteAt, setNoteAt] = useState<{ sheetId: number; cell: CellRef } | null>(null);
  // A protected sheet turns away whatever its protection does not allow.
  const update: Update = useCallback(
    (work) =>
      apply((s) => {
        const next = work(s);
        if (next === s || isReplay(next)) return next;
        const was = activeSheet(s);
        const now = next.workbook.sheets.find((each) => each.id === was.id);
        const problem = now && now !== was ? protectionProblem(was, now) : null;
        if (problem) {
          queueMicrotask(() => setNotice(problem));
          return s;
        }
        const shown = activeSheet(next);
        if (shown.protection && next.selections !== s.selections && !canSelect(shown, activeCell(next))) return { ...next, selections: s.selections };
        return next;
      }),
    [apply],
  );
  const [picked, setPicked] = useState(0);
  const [dragging, setDragging] = useState(false);
  // A dialog box waiting for a range, and the corner the range picked for it starts from.
  const [picker, setPicker] = useState<RangePicker | null>(null);
  const pickStart = useRef<CellRef | null>(null);
  const clipText = useRef<string | null>(null);

  // Text is measured in Carlito wherever Calibri is missing; measure again once it has loaded.
  useEffect(() => {
    let alive = true;
    const refresh = () => {
      if (!alive) return;
      forgetWidths();
      setFontEpoch((epoch) => epoch + 1);
    };
    const faces = ["", "bold ", "italic ", "italic bold "].map((face) => document.fonts.load(`${face}15px Carlito`));
    Promise.all(faces).then(refresh, refresh);
    return () => {
      alive = false;
    };
  }, []);

  const reveal: Command = (s) => {
    if (!grid.current) return s;
    const selection = selectionOf(s);
    const range = selectedRange(s);
    const size = activeSheet(s);
    const cell = { ...(selection.active ?? selection.focus) };
    // A whole row or column has no far end worth scrolling to.
    const view = scrollOf(s);
    if (range.top === 0 && range.bottom === size.rows - 1) cell.row = view.row;
    if (range.left === 0 && range.right === size.cols - 1) cell.col = view.col;
    return grid.current.reveal(s, cell);
  };

  // ---- Moving around by key ------------------------------------------------

  /** Where a key leads and how to bring that into view, or null if it goes nowhere. */
  const lead = (s: Session, start: KeyStart, { key, shiftKey, ctrlKey, metaKey }: KeyPress): { cell: CellRef; show: Command } | null => {
    if (isPage(key)) {
      const page = grid.current?.page(s, start, key === "PageDown", shiftKey);
      return page ? { cell: page.cell, show: (next) => scrollTo(next, page.top, scrollOf(next).col) } : null;
    }
    const cell = keyTarget(activeSheet(s), start, key, shiftKey, ctrlKey || metaKey);
    return { cell, show: (next) => grid.current?.reveal(next, cell) ?? next };
  };

  /** Moves around the sheet by key, or with Shift selects up to where the key leads. */
  const travel = (press: KeyPress): Command => (s) => {
    const to = lead(s, keyStart(s), press);
    return to ? to.show(goTo(s, to.cell, press.shiftKey)) : s;
  };

  /**
   * The sheet that Ctrl+Page Up or Page Down turns to, or null for another key.
   * As in the exam, they stop at a hidden sheet as they do at the first and last.
   */
  const turnsTo = ({ key, shiftKey, altKey, ctrlKey, metaKey }: KeyPress): number | null =>
    isPage(key) && (ctrlKey || metaKey) && !shiftKey && !altKey ? session.active + (key === "PageDown" ? 1 : -1) : null;

  // ---- Typing into a cell -------------------------------------------------

  const startEdit = (options: {
    text?: string;
    mode: Edit["mode"];
    /** The text is the first key of an entry typed over the cell. */
    typed?: boolean;
    where?: Edit["where"];
    select?: [number, number];
    keepCaret?: boolean;
  }) => {
    const cell = activeCell(session);
    if (sheet.protection && isLocked(sheet, cell.row, cell.col)) return setNotice(LOCKED);
    const held = getCell(sheet, cell.row, cell.col);
    const original = inputText(held);
    const inPercent = isPercentFormat(held?.style?.format);
    // Typed over with a number or a sign, a percent cell adds the % itself.
    const typed = inPercent && options.typed && /^[-+\d]$/.test(options.text ?? "") ? typePercent(options.text!, 1) : null;
    const text = typed?.text ?? options.text ?? original;
    const picked = options.select;
    // The caret goes before the % of a percentage, whether added or there already.
    const beforePercent = typed ? text !== options.text : options.text === undefined && inPercent && typeof held?.value === "number";
    const caret = text.length - (beforePercent ? 1 : 0);
    setEdit({
      sheetId: sheet.id,
      cell,
      text,
      original,
      selection: picked ? [picked[1], picked[1]] : [caret, caret],
      stamp: options.keepCaret ? 0 : 1,
      mode: options.mode,
      where: options.where ?? "cell",
      percent: typed?.waiting ?? false,
      point: picked ? { start: picked[0], end: picked[1], anchor: cell, focus: cell, sheetId: sheet.id } : null,
    });
    setPicked(0);
    update((s) => (grid.current ? grid.current.reveal(s, cell) : s));
  };

  /** Finishes the entry and then does `after`. False if the entry cannot stand. */
  const leaveEdit = (after?: Command): boolean => {
    if (!edit) {
      if (after) update(after);
      return true;
    }
    const { text, cell, sheetId } = edit;
    // An entry left as it was stands, even one that cannot be read, such as
    // the formula that "-1,234" becomes.
    if (text !== edit.original && text.startsWith("=") && text.length > 1) {
      const formula = normalizeFormula(text.slice(1));
      if (formula === null || lacksArguments(parseFormula(formula))) {
        setNotice(formula === null ? BAD_FORMULA : EMPTY_BRACKETS);
        return false;
      }
    }
    // A plus sign makes a formula too, so "+5x" is turned away as "=5x" is.
    if (text !== edit.original && text.startsWith("+") && signedFormula(text) && normalizeFormula(text) === null && slipError(text) === null) {
      const typedInto = session.workbook.sheets.find((each) => each.id === sheetId);
      if (!isTextFormat(typedInto && styleAt(typedInto, cell.row, cell.col).format)) {
        setNotice(BAD_FORMULA);
        return false;
      }
    }
    // An entry that breaks its cell's validation rule is turned away, or let through with a word of warning.
    const home = session.workbook.sheets.findIndex((each) => each.id === sheetId);
    const rule = home >= 0 && text !== edit.original ? validationAt(session.workbook.sheets[home], cell.row, cell.col) : undefined;
    if (rule?.showError) {
      const probe = new Calc(mapSheet(session.workbook, home, (each) => setCellInput(each, cell.row, cell.col, text, true)));
      const read = { value: (row: number, col: number) => probe.value(home, row, col), compute: (formula: string, row: number, col: number) => probe.compute(home, row, col, formula) };
      if (!entryAllowed(rule, probe.value(home, cell.row, cell.col), read, cell.row, cell.col)) {
        const message = [rule.errorTitle, rule.errorMessage || DEFAULT_ERROR].filter((part) => part !== "").join(": ");
        if (rule.errorStyle === "stop") {
          setNotice(message);
          return false;
        }
        queueMicrotask(() => setNotice(message));
      }
    }
    update((s) => {
      const index = s.workbook.sheets.findIndex((each) => each.id === sheetId);
      if (index < 0) return after ? after(s) : s;
      let next = s;
      if (text !== edit.original) {
        const workbook = mapSheet(s.workbook, index, (each) => {
          const typed = setCellInput(each, cell.row, cell.col, text, true);
          // Typing beside a table takes the cell into the table.
          const filled = text === "" ? typed : expandTables(typed, cell.row, cell.col);
          const lines = !text.startsWith("=") && text.includes("\n");
          return lines ? setStyle(filled, rangeOf(cell), { wrap: true }) : filled;
        });
        next = commit(s, workbook);
      }
      if (next.active !== index) next = showSheet(next, index);
      return after ? after(next) : next;
    });
    setEdit(null);
    return true;
  };

  /** Gives the keyboard back to the entry being typed, or else to the cells. */
  const leaveNameBox = () => {
    grid.current?.focus();
    setEdit((now) => now && { ...now, stamp: now.stamp + 1 });
  };

  const cancelEdit = () => {
    if (!edit) return;
    const index = session.workbook.sheets.findIndex((each) => each.id === edit.sheetId);
    if (index >= 0 && index !== session.active) update((s) => showSheet(s, index));
    setEdit(null);
  };

  // Give the keyboard back to the sheet when an entry ends, in the formula bar too.
  const wasEditing = useRef(false);
  useLayoutEffect(() => {
    if (wasEditing.current && !edit) {
      const holder = document.activeElement;
      if (!holder || holder === document.body || holder.closest(".ss-input")) grid.current?.focus();
    }
    wasEditing.current = edit !== null;
  }, [edit]);

  // A cell that scrolls out of sight takes its entry box with it. The entry
  // then goes on in the formula bar, so that no key is lost.
  useLayoutEffect(() => {
    const holder = document.activeElement;
    if (edit?.where === "cell" && (!holder || holder === document.body)) setEdit({ ...edit, where: "bar", stamp: edit.stamp + 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.scrolls]);

  // On opening, the window takes the focus, not the cells (see
  // SpreadsheetWindow): as in the exam, keys do nothing until a cell is
  // clicked. On closing, an entry in progress is finished.
  useEffect(() => {
    if (!active && edit && !leaveEdit()) {
      setNotice(null);
      cancelEdit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const refs = useMemo(
    () => (edit ? formulaRefs(edit.text, { rows: sheet.rows, cols: sheet.cols }) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [edit?.text, sheet.rows, sheet.cols],
  );
  const pointing = edit !== null && canPoint(edit.text, edit.selection, edit.point?.end ?? null);
  const pickedRefs = useMemo(
    () => (picker && !edit ? formulaRefs(`=${picker.text}`, { rows: sheet.rows, cols: sheet.cols }) : []),
    [picker, edit, sheet.rows, sheet.cols],
  );
  const highlights = picker && !edit
    ? pickedRefs
        .filter((ref) => (ref.sheet === undefined ? picker.sheetId === sheet.id : ref.sheet.toLowerCase() === sheet.name.toLowerCase()))
        .map((ref) => ({ range: ref.range, color: ref.color, active: true }))
    : edit
    ? refs
        .filter((ref) =>
          ref.sheet === undefined ? edit.sheetId === sheet.id : ref.sheet.toLowerCase() === sheet.name.toLowerCase(),
        )
        .map((ref) => ({
          range: ref.range,
          color: ref.color,
          // The reference being pointed at right now is drawn dashed and tinted.
          active:
            edit.point !== null &&
            ref.start === edit.point.start &&
            ref.end === edit.point.end &&
            edit.selection[0] === edit.point.end &&
            edit.selection[1] === edit.point.end,
        }))
    : [];
  const completion = edit ? completionAt(edit.text, edit.selection) : null;
  const call = edit && !completion ? callAt(edit.text, edit.selection[0]) : null;

  /** How a formula on the sheet `home` names a range of the sheet in view. */
  const referenceTo = (anchor: CellRef, focus: CellRef, home: number, lines?: "row" | "col") => {
    const range = rangeOf(anchor, focus);
    const whole = lines ? range : expandToMerges(sheet, range);
    const name =
      lines === "col"
        ? `${columnName(range.left)}:${columnName(range.right)}`
        : lines === "row"
          ? `${range.top + 1}:${range.bottom + 1}`
          : isOneCell(sheet, whole)
            ? cellName(whole.top, whole.left)
            : rangeName(whole);
    return (sheet.id !== home ? sheetPrefix(sheet.name) : "") + name;
  };

  /** Puts a reference to a range into the formula being typed. */
  const pointAt = (anchor: CellRef, focus: CellRef, lines?: "row" | "col") => {
    setEdit((now) => {
      if (!now) return now;
      const written = referenceTo(anchor, focus, now.sheetId, lines);
      const again = now.point !== null && now.selection[0] === now.point.end && now.selection[1] === now.point.end;
      const [start, end] = again ? [now.point!.start, now.point!.end] : now.selection;
      const caret = start + written.length;
      return {
        ...now,
        text: now.text.slice(0, start) + written + now.text.slice(end),
        selection: [caret, caret],
        stamp: now.stamp + 1,
        point: { start, end: caret, anchor, focus, sheetId: sheet.id },
      };
    });
  };

  /** Shows another sheet for the formula being typed to point at. */
  const pointOn = (index: number) => {
    setEdit((now) => now && { ...now, where: "bar", stamp: now.stamp + 1 });
    update((s) => showSheet(s, index));
  };

  const pointByKey = (press: KeyPress) => {
    if (!edit) return;
    const from = edit.point && edit.point.sheetId === sheet.id ? edit.point : null;
    const home = edit.sheetId === sheet.id ? edit.cell : activeCell(session);
    const start = { active: from?.anchor ?? home, focus: from?.focus ?? home };
    const to = lead(session, start, press);
    // An arrow key at the edge of the sheet picks nothing.
    if (!to || to.cell === start.active || to.cell === start.focus) return;
    pointAt(press.shiftKey ? start.active : to.cell, to.cell);
    update(to.show);
  };

  const complete = (name: string) => {
    setEdit((now) => {
      const found = now && completionAt(now.text, now.selection);
      if (!now || !found) return now;
      const caret = found.start + name.length + 1;
      return {
        ...now,
        text: `${now.text.slice(0, found.start)}${name}(${now.text.slice(found.end)}`,
        selection: [caret, caret],
        stamp: now.stamp + 1,
        point: null,
      };
    });
    setPicked(0);
  };

  const onEditKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!edit) return;
    const { key, shiftKey } = event;
    const ctrl = event.ctrlKey || event.metaKey;
    const done = (after: Command) => {
      event.preventDefault();
      leaveEdit((s) => reveal(after(s)));
    };
    if (completion && (key === "ArrowDown" || key === "ArrowUp") && !ctrl && !shiftKey && !event.altKey) {
      event.preventDefault();
      const count = completion.names.length;
      setPicked((now) => (now + (key === "ArrowDown" ? 1 : count - 1)) % count);
      return;
    }
    if (completion && key === "Tab") {
      event.preventDefault();
      complete(completion.names[Math.min(picked, completion.names.length - 1)]);
      return;
    }
    const turned = turnsTo(event);
    if (turned !== null) {
      event.preventDefault();
      if (showSheet(session, turned) === session) return;
      if (pointing) pointOn(turned);
      else leaveEdit((s) => showSheet(s, turned));
      return;
    }
    // An entry being typed is entered, and the key then moves as it does on
    // the sheet; in an unfinished formula it picks cells instead.
    if (isTravel(key) && edit.mode === "enter") {
      event.preventDefault();
      if (event.altKey || (isPage(key) && ctrl)) return;
      if (pointing) pointByKey(event);
      else if (lead(session, keyStart(session), event)) leaveEdit(travel(event));
      return;
    }
    switch (key) {
      case "Enter":
        // Ctrl+Enter leaves the entry open and enters nothing, as in the exam.
        if (ctrl) {
          event.preventDefault();
          return;
        }
        if (event.altKey) {
          event.preventDefault();
          const [start, end] = edit.selection;
          setEdit({
            ...edit,
            text: `${edit.text.slice(0, start)}\n${edit.text.slice(end)}`,
            selection: [start + 1, start + 1],
            stamp: edit.stamp + 1,
            point: null,
          });
          return;
        }
        return done((s) => advance(s, shiftKey ? -1 : 1, 0));
      case "Tab":
        return done((s) => advance(s, 0, shiftKey ? -1 : 1));
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        cancelEdit();
        return;
      // The exam turns F2 and F4 off: F2 does not switch to editing, and F4
      // does not make a reference absolute.
      case "F2":
      case "F4":
        event.preventDefault();
        return;
    }
  };

  const editorProps = (where: Edit["where"]) => ({
    text: edit!.text,
    selection: edit!.selection,
    stamp: edit!.stamp,
    focused: edit!.where === where,
    colors: refs,
    onChange: (text: string, selection: [number, number]) => {
      setEdit((now) => {
        if (!now) return now;
        const next = { ...now, text, selection, point: null };
        if (!now.percent) return next;
        const typed = typePercent(text, selection[1]);
        return { ...next, text: typed.text, percent: typed.waiting, stamp: typed.text === text ? now.stamp : now.stamp + 1 };
      });
      setPicked(0);
    },
    onSelect: (selection: [number, number]) =>
      setEdit((now) =>
        now && (now.selection[0] !== selection[0] || now.selection[1] !== selection[1]) ? { ...now, selection } : now,
      ),
    onKeyDown: onEditKeyDown,
    onPointerDown: () => setEdit((now) => now && { ...now, mode: "edit", where }),
    below:
      edit!.where !== where ? undefined : completion ? (
        <ul className="ss-suggest" role="listbox" aria-label="Functions">
          {completion.names.map((name, index) => (
            <li
              key={name}
              role="option"
              aria-selected={index === picked}
              className={index === picked ? "ss-suggest__on" : undefined}
              title={FUNCTIONS[name].about}
              ref={index === picked ? (item) => item?.scrollIntoView({ block: "nearest" }) : undefined}
              onMouseDown={(event) => {
                event.preventDefault();
                complete(name);
              }}
            >
              <span className="ss-suggest__name">{name}</span>
              {/* The highlighted function says what it does, as in the exam. */}
              {index === picked && <span className="ss-suggest__about">{FUNCTIONS[name].about}</span>}
            </li>
          ))}
        </ul>
      ) : call ? (
        <div className="ss-hint">
          {(() => {
            const parts = syntaxParts(call.name, call.arg);
            return (
              <p className="ss-hint__syntax">
                {parts.before}
                <mark>{parts.current}</mark>
                {parts.after}
              </p>
            );
          })()}
          {/* Under the syntax, the exam says what the function does. */}
          <p className="ss-hint__about">
            <span>Summary</span>
            {FUNCTIONS[call.name].about}
          </p>
        </div>
      ) : undefined,
  });

  const renderEditor = (place: EditorPlace) => {
    if (!edit) return null;
    const style = styleAt(sheet, edit.cell.row, edit.cell.col);
    const font = fontOf(style, zoom);
    const line = lineOf(style, zoom);
    const lines = edit.text.split("\n");
    const pad = CELL_PADDING * zoom;
    const widest = Math.max(...lines.map((each) => textWidth(each, font)));
    const width = Math.min(place.maxWidth, Math.max(place.width, Math.ceil(widest + 2 * pad) + 8));
    const height = Math.max(place.height, lines.length * line + 5);
    // The entry sits where the cell's own text does, so starting to type
    // does not move it.
    const spare = Math.max(0, height - 4 - lines.length * line);
    const above = style.valign === "bottom" ? spare : style.valign === "middle" ? spare / 2 : zoom;
    const css = {
      width,
      height,
      font: fontCss(style, zoom),
      "--ss-pad": `${pad}px`,
      "--ss-pad-top": `${above}px`,
    } as CSSProperties;
    return <FormulaInput label="Cell entry" className="ss-input--cell" style={css} {...editorProps("cell")} />;
  };

  // ---- Comments and controls ----------------------------------------------

  const writeNote = (cell: CellRef = activeCell(session)) => {
    if (leaveEdit()) setNoteAt({ sheetId: sheet.id, cell });
  };
  const noteDone = (text: string) => {
    const held = noteAt;
    setNoteAt(null);
    setTimeout(() => {
      if (document.activeElement === document.body) grid.current?.focus();
    });
    if (!held) return;
    update((s) => {
      const index = s.workbook.sheets.findIndex((each) => each.id === held.sheetId);
      if (index < 0) return s;
      const old = getCell(s.workbook.sheets[index], held.cell.row, held.cell.col)?.note;
      if ((old?.text ?? "") === text) return s;
      const note = text.trim() === "" ? undefined : { ...old, text };
      return commit(s, mapSheet(s.workbook, index, (each) => patchCell(each, held.cell.row, held.cell.col, { note })));
    });
  };
  /** A cell held to a list offers its entries. */
  const offerList = (cell: CellRef, box: DOMRect) => {
    const rule = validationAt(sheet, cell.row, cell.col);
    if (rule?.kind !== "list") return;
    const read = { value: (row: number, col: number) => calc.value(session.active, row, col), compute: (formula: string, row: number, col: number) => calc.compute(session.active, row, col, formula) };
    setMenu({
      label: "Choices",
      place: { x: box.left - colWidth(sheet, cell.col) * zoom - 1, y: box.bottom + 1, flipY: box.top },
      items: listItems(rule, read).map((each) => ({ label: each, onPick: () => update((s) => change(s, (target) => setCellInput(target, cell.row, cell.col, each))) })),
    });
  };

  // ---- Keys on the sheet --------------------------------------------------

  const api: SheetApi = {
    session,
    calc,
    run: (command) => {
      leaveEdit(command);
    },
    enter: (text, picked, first) => {
      if (!leaveEdit(first)) return;
      startEdit({ text, mode: "enter", select: picked });
    },
    open: (name, arg) => {
      if (leaveEdit()) setDialog({ name, arg });
    },
    close: () => {
      setDialog(null);
      grid.current?.focus();
    },
    tell: setNotice,
    reveal,
    pickRange: (next) => {
      if (!next) pickStart.current = null;
      setPicker(next);
    },
  };

  const onGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (edit || event.target !== event.currentTarget) return;
    const { key, shiftKey } = event;
    const ctrl = event.ctrlKey || event.metaKey;
    const go = (command: Command) => {
      event.preventDefault();
      update((s) => reveal(command(s)));
    };
    if (ctrl && !event.altKey) {
      const command: Record<string, () => void> = {
        z: () => update((s) => reveal(undo(s))),
        y: () => update((s) => reveal(redo(s))),
        f: () => setDialog({ name: "find" }),
      };
      const chosen = command[key.toLowerCase()];
      if (chosen) {
        event.preventDefault();
        return chosen();
      }
      // The exam turns these off, so they do nothing here either: not even
      // what the browser would do with them, such as selecting the page.
      if (DISABLED_CTRL_KEYS.includes(key.toLowerCase())) {
        event.preventDefault();
        return;
      }
    }
    if (isTravel(key)) {
      event.preventDefault();
      const turned = turnsTo(event);
      if (turned !== null) return update((s) => showSheet(s, turned));
      if (event.altKey || (isPage(key) && ctrl)) return;
      return update(travel(event));
    }
    switch (key) {
      case "Tab":
        return go((s) => advance(s, 0, shiftKey ? -1 : 1));
      case "Enter":
        return go((s) => advance(s, shiftKey ? -1 : 1, 0));
      case "Delete":
        event.preventDefault();
        return update(clear("content"));
      case "Backspace":
        event.preventDefault();
        return startEdit({ text: "", mode: "enter" });
      case "F2":
        // Turned off in the exam: double-click a cell to edit it.
        event.preventDefault();
        return;
      case "Escape":
        if (session.clip) {
          event.stopPropagation();
          update((s) => ({ ...s, clip: null }));
        }
        return;
    }
    if (key.length === 1 && !ctrl && !event.altKey) {
      event.preventDefault();
      startEdit({ text: key, mode: "enter", typed: true });
    }
  };

  // ---- Copy and paste -----------------------------------------------------

  const onCopy = (event: ClipboardEvent<HTMLDivElement>, cut: boolean) => {
    if (edit || isTyping(event.target)) return;
    event.preventDefault();
    const range = selectedRange(session);
    const used = usedRange(sheet);
    const bottom = used ? Math.max(range.top, Math.min(range.bottom, used.bottom)) : range.top;
    const right = used ? Math.max(range.left, Math.min(range.right, used.right)) : range.left;
    const lines: string[] = [];
    for (let row = range.top; row <= bottom; row += 1) {
      const cells: string[] = [];
      for (let col = range.left; col <= right; col += 1) cells.push(copiedText(sheet, session.active, calc, row, col));
      lines.push(cells.join("\t"));
    }
    const text = lines.join("\n");
    event.clipboardData.setData("text/plain", text);
    clipText.current = text;
    update((s) => ({ ...s, clip: copyRange(activeSheet(s), selectedRange(s), cut) }));
  };

  const onPaste = (event: ClipboardEvent<HTMLDivElement>) => {
    if (edit || isTyping(event.target)) return;
    event.preventDefault();
    const text = event.clipboardData.getData("text/plain").replace(/\r\n?/g, "\n");
    const own = clipText.current !== null && text.replace(/\n$/, "") === clipText.current.replace(/\n$/, "");
    const clip = own ? session.clip : null;
    if (!clip && text === "") return;
    const paste = (s: Session) => {
      const target = selectedRange(s);
      if (clip) return pasteClip(s.workbook, s.active, target, clip);
      const pasted = pasteText(activeSheet(s), { row: target.top, col: target.left }, text);
      return { workbook: mapSheet(s.workbook, s.active, () => pasted.sheet), range: pasted.range };
    };
    if (pasteCutsMerge(session, clip, paste(session).range)) return setNotice(MERGE_IN_THE_WAY);
    update((s) => {
      const pasted = paste(s);
      return reveal(selectRange(commit(s, pasted.workbook, clip?.cut === false), pasted.range));
    });
  };

  // ---- Menus --------------------------------------------------------------

  const openMenu = (kind: "cell" | "row" | "col" | "corner", x: number, y: number, cell?: CellRef) => {
    const run = api.run;
    const sorting: MenuItem = {
      label: "Sort",
      submenu: [
        { label: "Sort A to Z", onPick: () => run(sort(calc, "ascending")) },
        { label: "Sort Z to A", onPick: () => run(sort(calc, "descending")) },
        { label: "Custom Sort...", onPick: () => openSort(api) },
      ],
    };
    // The selection may have moved with this very click, so the cell is the one handed in.
    const here = cell ?? activeCell(session);
    const note = getCell(sheet, here.row, here.col)?.note;
    const comments: MenuItem[] = note
      ? [
          { label: "Edit Comment", onPick: () => writeNote(here) },
          { label: "Delete Comment", onPick: () => run(setNote(undefined)) },
          { label: "Show/Hide Comments", onPick: () => run(setNote({ ...note, pinned: note.pinned ? undefined : true })) },
          { label: "Format Comment...", onPick: () => api.open("formatComment") },
        ]
      : [{ label: "Insert Comment", onPick: () => writeNote(here) }];
    const naming: MenuItem = { label: "Define Name...", onPick: () => api.open("newName") };
    const format: MenuItem = { label: "Format Cells...", onPick: () => api.open("formatCells") };
    const line: MenuItem = { kind: "separator" };
    const items: MenuItem[] =
      kind === "cell"
        ? [
            { label: "Insert...", onPick: () => api.open("insertCells") },
            { label: "Delete...", onPick: () => api.open("deleteCells") },
            { label: "Clear Contents", onPick: () => run(clear("content")) },
            line,
            { label: "Filter", onPick: () => run(filterByCell) },
            sorting,
            line,
            ...comments,
            line,
            format,
            line,
            { label: "Rich text...", onPick: () => api.open("richText") },
            naming,
          ]
        : kind === "corner"
          ? [{ label: "Clear Contents", onPick: () => run(clear("content")) }, line, { label: "Filter", onPick: () => run(filterByCell) }, sorting, line, ...comments, line, format, line, naming]
          : [
              { label: "Insert", onPick: () => run(insertLines(kind)) },
              { label: "Delete", onPick: () => run(deleteLines(kind)) },
              { label: "Clear Contents", onPick: () => run(clear("content")) },
              line,
              format,
              line,
              kind === "row" ? { label: "Row Height...", onPick: () => api.open("rowHeight") } : { label: "Column Width...", onPick: () => api.open("colWidth") },
              { label: "Hide", onPick: () => run(hide(kind, true)) },
              { label: "Unhide...", onPick: () => run(hide(kind, false)) },
            ];
    setMenu({ items, place: { x, y }, label: "Cell commands" });
  };

  const [renaming, setRenaming] = useState<number | null>(null);
  const openTabMenu = (index: number, x: number, y: number) => {
    const { sheets } = session.workbook;
    const shown = visibleSheets(session.workbook).length;
    const target = sheets[index];
    const color = (tabColor: string | undefined) => update((s) => commit(s, mapSheet(s.workbook, index, (each) => ({ ...each, tabColor }))));
    setMenu({
      label: "Sheet commands",
      place: { x, y, flipY: y },
      items: [
        { label: "Insert", onPick: () => update((s) => insertSheet(s, index)) },
        { label: "Delete", disabled: shown < 2, onPick: () => update((s) => deleteSheet(s, index)) },
        { label: "Move or Copy...", onPick: () => api.open("moveSheet", index) },
        target.protection
          ? { label: "Unprotect Sheet", onPick: () => api.run((s) => change(s, (each) => ({ ...each, protection: null }))) }
          : { label: "Protect Sheet...", onPick: () => api.open("protect") },
        {
          label: "Tab Color",
          submenu: [
            {
              kind: "custom",
              render: (close) => (
                <Palette
                  none="No Color"
                  onPick={(picked) => {
                    close();
                    color(picked);
                  }}
                  onMore={() => {
                    close();
                    api.open("moreColors", { color: target.tabColor, onPick: color });
                  }}
                />
              ),
            },
          ],
        },
        { label: "Hide", disabled: shown < 2, onPick: () => update((s) => hideSheet(s, index, true)) },
        { label: "Unhide...", disabled: sheets.every((each) => !each.hidden), onPick: () => api.open("unhideSheet") },
      ],
    });
  };

  // ---- What the bars show -------------------------------------------------

  const at = activeCell(session);
  const selected = selectedRange(session);
  const selection = selectionOf(session);
  const totals = useMemo(() => {
    // Ranges picked with Ctrl+click are added in; a cell in two of them counts once.
    const ranges = selectedRanges(session);
    if (ranges.length === 1 && isOneCell(sheet, selected)) return null;
    let count = 0;
    let numbers = 0;
    let sum = 0;
    /** The first number that is not a date. */
    let plain: { row: number; col: number; format?: string } | undefined;
    for (const key of Object.keys(sheet.cells)) {
      const { row, col } = parseKey(key);
      if (!ranges.some((range) => rangeContains(range, row, col))) continue;
      const value = calc.value(session.active, row, col);
      if (value === null || value === "") continue;
      count += 1;
      if (typeof value === "number") {
        numbers += 1;
        sum += value;
        const format = calc.format(session.active, row, col);
        if (!isDateFormat(format) && (!plain || row < plain.row || (row === plain.row && col < plain.col))) plain = { row, col, format };
      }
    }
    if (count < 2) return null;
    // Totals take the active cell's number format, as in the exam's status bar,
    // and General shows all fifteen digits. Dates are totalled as dates, but
    // with other numbers among them the first of those gives the format.
    const own = getCell(sheet, at.row, at.col)?.style?.format;
    const format = plain && isDateFormat(own) ? plain.format : own;
    const show = (value: number) => {
      const exact = fifteen(value);
      if (!isGeneral(format)) return formatValue(exact, format)?.text.trim() ?? String(exact);
      return /e/.test(String(exact)) ? (formatGeneral(exact) ?? String(exact)) : String(exact);
    };
    return { count, average: numbers > 0 ? show(sum / numbers) : null, sum: numbers > 0 ? show(sum) : null };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheet, calc, selection, selected.top, selected.left, selected.bottom, selected.right, at.row, at.col]);

  const editingHere = edit && edit.sheetId === sheet.id ? edit.cell : null;
  const shownEntry = inputText(getCell(sheet, at.row, at.col));

  const sheetTabs = (
    <SheetTabs
      sheets={session.workbook.sheets}
      active={session.active}
      renaming={renaming}
      onShow={(index) => {
        if (edit?.text.startsWith("=")) pointOn(index);
        else leaveEdit((s) => showSheet(s, index));
      }}
      onAdd={() => leaveEdit((s) => insertSheet(s))}
      onMenu={(index, x, y) => {
        if (leaveEdit((s) => showSheet(s, index))) openTabMenu(index, x, y);
      }}
      onStartRename={(index) => {
        if (leaveEdit((s) => showSheet(s, index))) setRenaming(index);
      }}
      onRename={(index, name) => {
        setRenaming(null);
        grid.current?.focus();
        if (name === null || name === session.workbook.sheets[index].name) return;
        const problem = sheetNameProblem(session.workbook, index, name);
        if (problem) setNotice(problem);
        else update((s) => commit(s, renameSheet(s.workbook, index, name)));
      }}
    />
  );

  return (
    <div className="ss" onContextMenu={(event) => event.preventDefault()}>
      <Ribbon api={api} />
      <FormulaBar
        name={
          dragging && !isOneCell(sheet, selected)
            ? `${selected.bottom - selected.top + 1}R x ${selected.right - selected.left + 1}C`
            : (nameOfCells(session.workbook, session.active, selected) ?? cellName(at.row, at.col))
        }
        editing={edit !== null}
        onName={(typed) => {
          const { problem, command } = fromNameBox(session, typed);
          if (problem) return setNotice(problem);
          if (command && leaveEdit((s) => reveal(command(s)))) leaveNameBox();
        }}
        onLeaveName={leaveNameBox}
        onCancel={() => {
          cancelEdit();
          grid.current?.focus();
        }}
        onAccept={() => {
          if (leaveEdit()) grid.current?.focus();
        }}
        onFunction={() => api.open("function")}
        input={
          edit ? (
            <FormulaInput label="Formula bar" className="ss-input--bar" {...editorProps("bar")} />
          ) : (
            <FormulaInput
              label="Formula bar"
              className="ss-input--bar"
              text={shownEntry}
              selection={[0, 0]}
              stamp={0}
              focused={false}
              colors={[]}
              onChange={(text, selection) => {
                // Typing before the focus event has been handled still counts.
                startEdit({ text, mode: "edit", where: "bar", keepCaret: true });
                setEdit((now) => now && { ...now, selection });
              }}
              onSelect={() => {}}
              onKeyDown={() => {}}
              onFocus={() => startEdit({ mode: "edit", where: "bar", keepCaret: true })}
            />
          )
        }
      />
      <div className="ss-work">
        <div className="ss-body">
      <Grid
        ref={grid}
        session={session}
        calc={calc}
        update={update}
        editing={editingHere}
        renderEditor={renderEditor}
        pointing={pointing || (picker !== null && !edit)}
        onPoint={(anchor, focus, extend, lines) => {
          if (picker && !edit) {
            // A dialog box takes the range: Shift stretches the one picked last.
            const start = extend && pickStart.current ? pickStart.current : anchor;
            pickStart.current = start;
            picker.onPick(referenceTo(start, focus, picker.sheetId, lines));
            return;
          }
          // Shift with a click stretches the reference just pointed at.
          const last = edit?.point;
          const stretch = extend && last && last.sheetId === sheet.id && edit!.selection[0] === last.end && edit!.selection[1] === last.end;
          pointAt(stretch ? last.anchor : anchor, focus, lines);
        }}
        onLeaveEdit={() => leaveEdit()}
        onStartEdit={() => {
          if (!picker) startEdit({ mode: "edit" });
        }}
        onMenu={openMenu}
        onAutofit={(axis, index) => update(autofit(axis, calc, index))}
        onPickList={offerList}
        noteEditing={noteAt && noteAt.sheetId === sheet.id ? noteAt.cell : null}
        onNoteDone={noteDone}
        onButton={(button, box) => {
          if (button.kind === "filter") {
            setFilterPanel({ owner: button.owner, col: button.col, x: box.left, y: box.bottom + 1 });
            return;
          }
          if (button.kind === "fill") {
            const now = lastFill(session)?.choice;
            setMenu({
              label: "Fill options",
              place: { x: box.left, y: box.bottom + 1, flipY: box.top },
              items: FILL_CHOICES.map(({ choice, label }) => ({ label, checked: choice === now, onPick: () => update(refill(choice)) })),
            });
            return;
          }
          setMenu({
            label: "Total",
            place: { x: box.left, y: box.bottom + 1, flipY: box.top },
            items: TOTAL_FUNCTIONS.map((each) => ({
              label: each.label,
              onPick: () => api.run(tableTotalCell(button.table, button.col, each.code)),
            })),
          });
        }}
        onMoveCells={(source, to, copy) => {
          if (cutsMerge(sheet, source, to, copy)) return setNotice(MERGE_IN_THE_WAY);
          update(moveCells(source, to, copy));
        }}
        onDragging={setDragging}
        highlights={highlights}
        viewportProps={{
          onKeyDown: onGridKeyDown,
          onCopy: (event) => onCopy(event, false),
          onCut: (event) => onCopy(event, true),
          onPaste,
        }}
        tabs={sheetTabs}
        />
        </div>
        {session.view.selectionPane && <SelectionPane onClose={() => update((s) => setView(s, { selectionPane: false }))} />}
      </div>
      <StatusBar
        mode={edit ? (edit.mode === "enter" ? "Enter" : "Edit") : "Ready"}
        totals={totals}
        zoom={zoom}
        onZoom={(next) => update((s) => setView(s, { zoom: next }))}
      />
      {menu && <Menu {...menu} onClose={() => setMenu(null)} />}
      {filterPanel && (
        <FilterPanel
          key={`${filterPanel.owner}:${filterPanel.col}`}
          api={api}
          target={filterPanel}
          onClose={() => setFilterPanel(null)}
        />
      )}
      <AllDialogs name={dialog?.name ?? null} arg={dialog?.arg} api={api} />
      {notice && (
        <Notice
          text={notice}
          onClose={() => {
            setNotice(null);
            if (edit) setEdit({ ...edit, stamp: edit.stamp + 1 });
            else grid.current?.focus();
          }}
        />
      )}
    </div>
  );
}
