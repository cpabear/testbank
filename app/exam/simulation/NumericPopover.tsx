import { useLayoutEffect, useRef, useState } from "react";

import { ControlActions } from "./ControlActions";
import { formatNumber, parseEntry, storeNumber } from "./format";
import { type PopoverSide, type Room, popoverSide } from "./layout";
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
 * The room around an element inside the nearest box that scrolls it, inside
 * that box's borders, scroll bars and padding, as the exam measures it.
 */
function roomAround(element: HTMLElement): Room {
  let area = element.parentElement ?? document.documentElement;
  while (area !== document.documentElement) {
    const style = getComputedStyle(area);
    if (/auto|scroll/.test(style.overflowX + style.overflowY)) break;
    area = area.parentElement ?? document.documentElement;
  }
  const outer = area.getBoundingClientRect();
  const style = getComputedStyle(area);
  const top = outer.top + area.clientTop + parseFloat(style.paddingTop);
  const left = outer.left + area.clientLeft + parseFloat(style.paddingLeft);
  const bottom = outer.top + area.clientTop + area.clientHeight - parseFloat(style.paddingBottom);
  const right = outer.left + area.clientLeft + area.clientWidth - parseFloat(style.paddingRight);
  const box = element.getBoundingClientRect();
  return {
    top: Math.round(box.top - top),
    right: Math.round(right - box.right),
    bottom: Math.round(bottom - box.bottom),
    left: Math.round(box.left - left),
  };
}

/**
 * The box a numeric cell opens beside itself: type a number, see how it will
 * be recorded, then Accept. As in the exam it opens on the right of the cell
 * when there is room, so that the row's label stays in sight. It belongs to
 * the cell, so it scrolls with it.
 */
export function NumericPopover({
  format,
  saved,
  onAccept,
  onReset,
  onCancel,
}: NumericPopoverProps) {
  const [text, setText] = useState(saved ?? "");
  // Chosen once, as it opens, from the room around its cell; before it is painted.
  const [side, setSide] = useState<PopoverSide | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const value = parseEntry(text, format);

  useLayoutEffect(() => {
    setSide(popoverSide(roomAround(boxRef.current!.parentElement!)));
    inputRef.current!.focus({ preventScroll: true });
    inputRef.current!.select();
  }, []);

  useLayoutEffect(() => {
    if (side) boxRef.current!.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [side]);

  const accept = () => {
    if (value !== null) onAccept(storeNumber(value));
  };

  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-label="Enter a number"
      className={`exam-numeric${side ? ` exam-numeric--${side}` : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Enter" && !(event.target as HTMLElement).closest("button")) {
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
