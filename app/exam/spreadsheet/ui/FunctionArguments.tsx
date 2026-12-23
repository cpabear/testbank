import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";

import { formatValue } from "../engine/format";
import { FUNCTIONS } from "../engine/functions";
import { activeCell, activeSheet, commit, select, showSheet } from "../engine/session";
import { mapSheet, normalizeFormula, setCellInput } from "../engine/workbook";
import type { SheetApi } from "./api";
import { argumentBoxes, formulaOf } from "./arguments";
import { Buttons, Dialog } from "./dialogs";
import { chrome } from "./icons";

/**
 * The Function Arguments dialog, which follows Insert Function, as in the
 * exam: a box for each argument, the function's description, and the
 * formula's result. OK writes the formula into the cell that was active.
 *
 * While it is open, a click or a drag on the cells puts a reference to them
 * into the box last used. The button beside a box shrinks the dialog to that
 * box, so that more of the sheet shows while picking; it, or Enter, brings
 * the dialog back.
 */
export function FunctionArgumentsDialog({ api, name }: { api: SheetApi; name: string }) {
  const spec = FUNCTIONS[name];
  const [home] = useState(() => ({ sheetId: activeSheet(api.session).id, cell: activeCell(api.session) }));
  const [values, setValues] = useState<string[]>([]);
  const [current, setCurrent] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [problem, setProblem] = useState("");
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const id = useId();

  const boxes = argumentBoxes(spec.syntax, values);
  const valueAt = (index: number) => values[index] ?? "";
  const put = (index: number, text: string) => {
    setValues((now) => {
      const next = [...now];
      while (next.length <= index) next.push("");
      next[index] = text;
      return next;
    });
    setProblem("");
  };

  // Ranges picked on the sheet go into the box last used.
  const target = valueAt(current);
  useEffect(() => {
    api.pickRange({ sheetId: home.sheetId, text: target, onPick: (reference) => put(current, reference) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, target]);
  useEffect(
    () => () => api.pickRange(null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  useEffect(() => {
    inputs.current[current]?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collapsed]);

  const body = formulaOf(spec.name, boxes.map((_, index) => valueAt(index)));
  const formula = normalizeFormula(body);
  const ready = boxes.every((box, index) => !box.required || valueAt(index).trim() !== "");
  const sheetIndex = api.session.workbook.sheets.findIndex((each) => each.id === home.sheetId);
  // Until the arguments it needs are in, the line shows the formula being built.
  const result =
    ready && formula !== null && sheetIndex >= 0
      ? (formatValue(api.calc.compute(sheetIndex, home.cell.row, home.cell.col, formula))?.text ?? "")
      : body;

  const accept = () => {
    if (formula === null) {
      setProblem("The arguments cannot be read. Check them for a missing bracket, comma or quotation mark.");
      return;
    }
    api.run((s) => {
      const index = s.workbook.sheets.findIndex((each) => each.id === home.sheetId);
      if (index < 0) return s;
      const written = commit(s, mapSheet(s.workbook, index, (each) => setCellInput(each, home.cell.row, home.cell.col, `=${formula}`)));
      return api.reveal(select(showSheet(written, index), home.cell));
    });
    api.close();
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (collapsed) setCollapsed(false);
    else accept();
  };

  const toggle = (index: number) => {
    setCurrent(index);
    setCollapsed((now) => !now);
  };

  return (
    <Dialog
      title="Function Arguments"
      floating
      className={`ss-dialog--args${collapsed ? " ss-dialog--args-collapsed" : ""}`}
      onClose={api.close}
    >
      <form className="ss-dialog__body ss-form ss-args" onSubmit={submit}>
        {!collapsed && <p className="ss-args__name">{spec.name}</p>}
        {boxes.length === 0 && <p className="ss-args__none">This function takes no arguments.</p>}
        <div className="ss-args__boxes">
          {boxes.map((box, index) =>
            collapsed && index !== current ? null : (
              <div key={index} className="ss-args__row">
                <label htmlFor={`${id}-${index}`} className={box.required ? "ss-args__required" : undefined}>
                  {box.name}
                </label>
                <input
                  id={`${id}-${index}`}
                  ref={(element) => {
                    inputs.current[index] = element;
                  }}
                  value={valueAt(index)}
                  spellCheck={false}
                  autoComplete="off"
                  onFocus={() => setCurrent(index)}
                  onChange={(event) => put(index, event.currentTarget.value)}
                />
                <button
                  type="button"
                  // Tab goes from box to box, as in the exam.
                  tabIndex={-1}
                  className="ss-args__pick"
                  aria-label={collapsed ? "Show the whole dialog" : `Pick ${box.name} on the sheet`}
                  title={collapsed ? "Show the whole dialog" : "Pick a range on the sheet"}
                  onClick={() => toggle(index)}
                >
                  {chrome.pickRange}
                </button>
              </div>
            ),
          )}
        </div>
        {!collapsed && (
          <>
            <p className="ss-args__about">{spec.about}</p>
            <p className="ss-args__result">Formula = {result}</p>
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
          </>
        )}
      </form>
    </Dialog>
  );
}
