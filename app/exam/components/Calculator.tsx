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
  initialCalcState,
  keyFromKeyboard,
  press as pressKey,
  splitTapeLine,
  worksOnError,
} from "../calculator/engine";
import { BackspaceIcon } from "../icons";
import { FloatingWindow } from "./FloatingWindow";

interface CalculatorProps {
  state: CalcState;
  press: Dispatch<CalcAction>;
  /** Whether the tape shows beside the keys. */
  tapeOpen: boolean;
  onToggleTape: () => void;
}

interface KeyDef {
  key: CalcKey;
  label?: ReactNode;
  name?: string;
  /** The tooltip, on the keys the exam gives one. */
  tip?: string;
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
  { key: "MC", tip: "Memory Clear" },
  { key: "MR", tip: "Memory Recall" },
  { key: "MS", tip: "Memory Store" },
  { key: "M+", tip: "Add to memory" },
  { key: "M-", tip: "Subtract from memory" },
  { key: "⌫", tip: "Backspace", label: <BackspaceIcon /> },
  { key: "CE", tip: "Clear Entry" },
  { key: "C", tip: "Clear Calculator" },
  { key: "±", tip: "Change sign", className: "exam-calc__key--sign" },
  { key: "√", tip: "Square Root", className: "exam-calc__root" },
  digit("7"),
  digit("8"),
  digit("9"),
  operator("÷", "Divide"),
  { key: "%", tip: "Percent" },
  digit("4"),
  digit("5"),
  digit("6"),
  operator("×", "Multiply"),
  { key: "1/x", tip: "Reciprocal" },
  digit("1"),
  digit("2"),
  digit("3"),
  operator("-", "Subtract"),
  { key: "=", name: "Equals", className: "exam-calc__key--equals" },
  { ...digit("0"), className: "exam-calc__key--digit exam-calc__key--wide" },
  { ...digit("."), name: "Decimal point" },
  operator("+", "Add"),
];

export function Calculator({ state, press, tapeOpen, onToggleTape }: CalculatorProps) {
  const tipId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tapeRef = useRef<HTMLDivElement>(null);
  // Greyed out, but not disabled: a disabled key would lose the keyboard focus
  // that the click causing the error had just given it.
  const greyed = (key: CalcKey) => (state.error !== null && !worksOnError(key)) || undefined;

  // The calculator takes the keyboard whenever focus is anywhere in its window,
  // title bar included, from the moment it opens.
  useEffect(() => {
    const root = rootRef.current!;
    const host = root.closest<HTMLElement>('[role="dialog"]') ?? root;
    const focused = () => host.contains(document.activeElement);

    const onKeyDown = (event: KeyboardEvent) => {
      if (!focused() || event.altKey || event.defaultPrevented) return;
      // Ctrl+A, Ctrl+C and Ctrl+V are left to the browser and the display, as
      // in the exam: Ctrl+C copies whatever text is selected, and nothing otherwise.
      if (event.ctrlKey || event.metaKey) return;
      const key = keyFromKeyboard(event.key, event.code);
      if (!key) return;
      // Enter would otherwise also click whichever key has focus.
      event.preventDefault();
      press(key);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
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
              onClick={onToggleTape}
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
            aria-disabled={greyed("CLEAR TAPE")}
            onClick={() => press("CLEAR TAPE")}
          >
            Clear Tape
          </button>
        </div>
        {/*
          As in the exam, the display is a box of its own: click it, and Ctrl+A
          selects its number alone, ready for Ctrl+C. A paste goes in only while
          it has focus; anywhere else in the window, Ctrl+V does nothing.
        */}
        <input
          type="text"
          readOnly
          className="exam-calc__display"
          aria-label="Calculator display"
          value={state.display}
          onPaste={(event) => {
            event.preventDefault();
            // The browser sends a paste to where the selection is, which can be
            // the display after focus has moved elsewhere in the window.
            if (document.activeElement !== event.currentTarget) return;
            press({ paste: event.clipboardData.getData("text/plain") });
          }}
        />
        {/* Read out as it changes, which the box itself is not. */}
        <output className="exam-sr-only">{state.display}</output>
        <div className="exam-calc__keys">
          {KEYS.map(({ key, label, name, tip, className }) => (
            <button
              key={key}
              type="button"
              className={`exam-calc__key ${className ?? ""}`}
              aria-label={name ?? tip}
              title={tip}
              aria-disabled={greyed(key)}
              onClick={() => press(key)}
            >
              {label ?? key}
            </button>
          ))}
        </div>
        <div className="exam-calc__memory">
          <span className="exam-calc__memorylabel">MEM:</span>
          <span className="exam-calc__memoryvalue" aria-label="Memory">
            {state.memory}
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
  zIndex: number;
  onActivate: () => void;
  onClose: () => void;
}

/**
 * The calculator in its window. It keeps its display, memory and tape while it
 * is closed, and whether the tape is hidden; a new key, given at each testlet,
 * starts it again from zero.
 */
export function CalculatorWindow(props: CalculatorWindowProps) {
  const [state, press] = useReducer(pressKey, initialCalcState);
  const [tapeOpen, setTapeOpen] = useState(true);
  return (
    // Like the exam's, it opens in its usual place each time and can be dragged
    // anywhere, off the screen included.
    <FloatingWindow title="Calculator" className="exam-window--calculator" freeDrag reopenInPlace {...props}>
      <Calculator
        state={state}
        press={press}
        tapeOpen={tapeOpen}
        onToggleTape={() => setTapeOpen((open) => !open)}
      />
    </FloatingWindow>
  );
}
