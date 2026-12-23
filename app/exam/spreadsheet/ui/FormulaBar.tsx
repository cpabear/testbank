import { useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";

import { chrome } from "./icons";

interface FormulaBarProps {
  /** The active cell's name, or the size of a selection being dragged out. */
  name: string;
  editing: boolean;
  /** Something was typed in the name box: cells to go to, or a name for the ones selected. */
  onName: (typed: string) => void;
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
    const wanted = typed?.trim() ?? "";
    setTyped(null);
    if (wanted === "" || wanted === props.name) props.onLeaveName();
    else props.onName(wanted);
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
          {chrome.cancel}
        </button>
        <button type="button" aria-label="Enter" title="Enter" disabled={!props.editing} onClick={props.onAccept}>
          {chrome.accept}
        </button>
        <button type="button" aria-label="Insert Function" title="Insert Function" className="ss-formula__fx" onClick={props.onFunction}>
          {chrome.fx}
        </button>
      </span>
      {props.input}
    </div>
  );
}
