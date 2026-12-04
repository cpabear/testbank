import { useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";

import { parseRangeName } from "../engine/address";
import type { Range } from "../engine/address";
import type { Sheet } from "../engine/workbook";

interface FormulaBarProps {
  /** The active cell's name, or the size of a selection being dragged out. */
  name: string;
  editing: boolean;
  sheet: Sheet;
  onGo: (range: Range) => void;
  onLeaveName: () => void;
  onCancel: () => void;
  onAccept: () => void;
  onFunction: () => void;
  input: ReactNode;
}

/** The strip above the cells: where you are, and what the cell really holds. */
export function FormulaBar(props: FormulaBarProps) {
  const [typed, setTyped] = useState<string | null>(null);
  const [nameWidth, setNameWidth] = useState(100);
  const grip = useRef<{ x: number; width: number } | null>(null);

  const go = () => {
    const range = typed === null ? null : parseRangeName(typed.trim().toUpperCase());
    setTyped(null);
    if (range && range.bottom < props.sheet.rows && range.right < props.sheet.cols) props.onGo(range);
    else props.onLeaveName();
  };

  const startResize = (event: PointerEvent<HTMLSpanElement>) => {
    grip.current = { x: event.clientX, width: nameWidth };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const resize = (event: PointerEvent<HTMLSpanElement>) => {
    if (!grip.current) return;
    setNameWidth(Math.max(50, Math.min(300, grip.current.width + event.clientX - grip.current.x)));
  };

  return (
    <div className="ss-formula">
      <input
        className="ss-namebox"
        aria-label="Name box"
        style={{ width: nameWidth }}
        value={typed ?? props.name}
        spellCheck={false}
        onFocus={(event) => {
          setTyped(props.name);
          event.currentTarget.select();
        }}
        onChange={(event) => setTyped(event.currentTarget.value)}
        onBlur={() => setTyped(null)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            go();
          } else if (event.key === "Escape") {
            event.stopPropagation();
            setTyped(null);
            props.onLeaveName();
          }
        }}
      />
      <span
        className="ss-formula__grip"
        aria-hidden="true"
        onPointerDown={startResize}
        onPointerMove={resize}
        onPointerUp={() => (grip.current = null)}
        onPointerCancel={() => (grip.current = null)}
      />
      <span className="ss-formula__buttons" onMouseDown={(event) => event.preventDefault()}>
        <button type="button" aria-label="Cancel" title="Cancel" disabled={!props.editing} onClick={props.onCancel}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        </button>
        <button type="button" aria-label="Enter" title="Enter" disabled={!props.editing} onClick={props.onAccept}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M1.5 6.5l3 3 6-7" />
          </svg>
        </button>
        <button type="button" aria-label="Insert Function" title="Insert Function" className="ss-formula__fx" onClick={props.onFunction}>
          <i>f</i>x
        </button>
      </span>
      {props.input}
    </div>
  );
}
