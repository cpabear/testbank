import {
  type Dispatch,
  type ReactNode,
  useEffect,
  useId,
  useReducer,
  useRef,
  useState,
} from "react";

import {
  type CalcAction,
  type CalcKey,
  type CalcState,
  formatNumber,
  initialCalcState,
  keyFromKeyboard,
  press as pressKey,
  splitTapeLine,
} from "../calculator/engine";
import { BackspaceIcon } from "../icons";
import { FloatingWindow } from "./FloatingWindow";

interface CalculatorProps {
  state: CalcState;
  press: Dispatch<CalcAction>;
}

interface KeyDef {
  key: CalcKey;
  label?: ReactNode;
  name?: string;
  className?: string;
}

const digit = (key: CalcKey): KeyDef => ({ key, className: "exam-calc__key--digit" });
const operator = (key: CalcKey, name: string): KeyDef => ({
  key,
  name,
  className: "exam-calc__key--operator",
});

/** Five columns, read left to right and top to bottom. */
const KEYS: KeyDef[] = [
  { key: "MC", name: "Memory clear" },
  { key: "MR", name: "Memory recall" },
  { key: "MS", name: "Memory store" },
  { key: "M+", name: "Memory add" },
  { key: "M-", name: "Memory subtract" },
  { key: "⌫", name: "Backspace", label: <BackspaceIcon /> },
  { key: "CE", name: "Clear entry" },
  { key: "C", name: "Clear" },
  { key: "±", name: "Change sign", className: "exam-calc__key--sign" },
  { key: "√", name: "Square root", className: "exam-calc__root" },
  digit("7"),
  digit("8"),
  digit("9"),
  operator("÷", "Divide"),
  { key: "%", name: "Percent" },
  digit("4"),
  digit("5"),
  digit("6"),
  operator("×", "Multiply"),
  { key: "1/x", name: "Reciprocal" },
  digit("1"),
  digit("2"),
  digit("3"),
  operator("-", "Subtract"),
  { key: "=", name: "Equals", className: "exam-calc__key--equals" },
  { ...digit("0"), className: "exam-calc__key--digit exam-calc__key--wide" },
  { ...digit("."), name: "Decimal point" },
  operator("+", "Add"),
];

export function Calculator({ state, press }: CalculatorProps) {
  const [tapeOpen, setTapeOpen] = useState(true);
  const tipId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tapeRef = useRef<HTMLDivElement>(null);
  const latest = useRef(state);
  latest.current = state;

  // The calculator takes the keyboard whenever focus is anywhere in its window,
  // title bar included, from the moment it opens. Listening on the document is
  // what lets it also take a paste, which the browser sends to the page as a
  // whole rather than to the button that has focus.
  useEffect(() => {
    const root = rootRef.current!;
    const host = root.closest<HTMLElement>('[role="dialog"]') ?? root;
    const focused = () => host.contains(document.activeElement);

    const onKeyDown = (event: KeyboardEvent) => {
      if (!focused() || event.altKey || event.defaultPrevented) return;
      if (event.ctrlKey || event.metaKey) {
        if (event.key.toLowerCase() !== "c") return;
        // Text selected on the tape is copied as it is; otherwise, the display.
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed && host.contains(selection.anchorNode)) return;
        event.preventDefault();
        const { display, error } = latest.current;
        if (!error) navigator.clipboard?.writeText(display).catch(() => {});
        return;
      }
      const key = keyFromKeyboard(event.key);
      if (!key) return;
      // Enter would otherwise also click whichever key has focus.
      event.preventDefault();
      press(key);
    };

    const onPaste = (event: ClipboardEvent) => {
      if (!focused()) return;
      event.preventDefault();
      press({ paste: event.clipboardData?.getData("text/plain") ?? "" });
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("paste", onPaste);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("paste", onPaste);
    };
  }, [press]);

  // Keep the newest line of the tape in view, as a paper roll would.
  useEffect(() => {
    const tape = tapeRef.current;
    if (tape) tape.scrollTop = tape.scrollHeight;
  }, [state.tape, tapeOpen]);

  return (
    <div ref={rootRef} className={`exam-calc${tapeOpen ? "" : " exam-calc--notape"}`}>
      <div className="exam-calc__pad">
        <div className="exam-calc__tapebar">
          <span className="exam-calc__tapetoggle">
            <button
              type="button"
              className="exam-calc__tapebutton exam-calc__tapebutton--toggle"
              aria-pressed={tapeOpen}
              aria-describedby={tipId}
              onClick={() => setTapeOpen((open) => !open)}
            >
              Tape
            </button>
            <span id={tipId} role="tooltip" className="exam-calc__tip">
              <svg viewBox="0 0 14 11" width="14" height="11" aria-hidden="true">
                <path d="M0 11 6.5.5h1L14 11" />
              </svg>
              {tapeOpen ? "Hide Tape" : "Show Tape"}
            </span>
          </span>
          <button
            type="button"
            className="exam-calc__tapebutton"
            onClick={() => press("CLEAR TAPE")}
          >
            Clear Tape
          </button>
        </div>
        <output className="exam-calc__display" aria-label="Calculator display">
          {state.display}
        </output>
        <div className="exam-calc__keys">
          {KEYS.map(({ key, label, name, className }) => (
            <button
              key={key}
              type="button"
              className={`exam-calc__key ${className ?? ""}`}
              aria-label={name}
              onClick={() => press(key)}
            >
              {label ?? key}
            </button>
          ))}
        </div>
        <div className="exam-calc__memory">
          <span className="exam-calc__memorylabel">MEM:</span>
          <span className="exam-calc__memoryvalue" aria-label="Memory">
            {formatNumber(state.memory)}
          </span>
        </div>
      </div>
      {tapeOpen && (
        <div ref={tapeRef} className="exam-calc__tape" aria-label="Calculator tape">
          {state.tape.map((line, i) => {
            const [value, operation] = splitTapeLine(line);
            return (
              <div key={i}>
                {value}
                {operation && (
                  <span className={operation === "√" ? "exam-calc__root" : undefined}>
                    {operation}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface CalculatorWindowProps {
  open: boolean;
  front: boolean;
  onActivate: () => void;
  onClose: () => void;
}

/**
 * The calculator in its window. It keeps its display, memory and tape while it
 * is closed; a new key, given at each testlet, starts it again from zero.
 */
export function CalculatorWindow(props: CalculatorWindowProps) {
  const [state, press] = useReducer(pressKey, initialCalcState);
  return (
    <FloatingWindow title="Calculator" className="exam-window--calculator" {...props}>
      <Calculator state={state} press={press} />
    </FloatingWindow>
  );
}
