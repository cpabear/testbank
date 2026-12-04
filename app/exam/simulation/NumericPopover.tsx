import { useLayoutEffect, useRef, useState } from "react";

import { ControlActions } from "./ControlActions";
import { formatNumber, parseEntry, storeNumber } from "./format";
import type { NumberFormat } from "./types";

interface NumericPopoverProps {
  format: NumberFormat;
  /** The accepted number, as stored. */
  saved: string | undefined;
  onAccept: (value: string) => void;
  onReset: () => void;
  onCancel: () => void;
}

/**
 * The box a numeric cell opens beside itself: type a number, see how it will
 * be recorded, then Accept. It belongs to the cell, so it scrolls with it.
 */
export function NumericPopover({
  format,
  saved,
  onAccept,
  onReset,
  onCancel,
}: NumericPopoverProps) {
  const [text, setText] = useState(saved ?? "");
  const [side, setSide] = useState<"right" | "left">("right");
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const value = parseEntry(text, format);

  useLayoutEffect(() => {
    const box = boxRef.current!;
    const scroller = box.closest(".exam-sim__scroll");
    // Beside a cell near the right edge there is no room: open on its left.
    if (
      scroller &&
      box.getBoundingClientRect().right > scroller.getBoundingClientRect().right - 4
    ) {
      setSide("left");
    }
    inputRef.current!.focus({ preventScroll: true });
    inputRef.current!.select();
    box.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, []);

  const accept = () => {
    if (value !== null) onAccept(storeNumber(value));
  };

  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-label="Enter a number"
      className={`exam-numeric exam-numeric--${side}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") onCancel();
        else if (event.key === "Enter" && !(event.target as HTMLElement).closest("button")) {
          // Focus is about to return to the cell; without this the same key press would reopen it.
          event.preventDefault();
          accept();
        }
      }}
    >
      <span className="exam-numeric__arrow" aria-hidden="true" />
      <input
        ref={inputRef}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        maxLength={15}
        aria-label="Number"
        className="exam-numeric__input"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="exam-numeric__formatted">
        <div className="exam-numeric__caption">Formatted response</div>
        <div className="exam-numeric__value" aria-live="polite">
          {value === null ? "" : formatNumber(value, format)}
        </div>
      </div>
      <ControlActions
        size="small"
        canReset={saved !== undefined}
        canAccept={value !== null}
        onReset={onReset}
        onCancel={onCancel}
        onAccept={accept}
      />
    </div>
  );
}
