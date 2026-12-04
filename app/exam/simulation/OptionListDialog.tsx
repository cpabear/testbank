import { useEffect, useId, useRef, useState } from "react";

import { ControlActions } from "./ControlActions";
import { clampPosition } from "./layout";
import { useDrag } from "./useDrag";

interface OptionListDialogProps {
  options: string[];
  /** The accepted option's index, as stored. */
  saved: string | undefined;
  onAccept: (value: string) => void;
  onReset: () => void;
  onCancel: () => void;
}

/**
 * The list a response cell opens: choose one, then Accept. It opens over the
 * middle of the task and can be dragged aside to read what is under it; it
 * does not block the page.
 */
export function OptionListDialog({
  options,
  saved,
  onAccept,
  onReset,
  onCancel,
}: OptionListDialogProps) {
  const [choice, setChoice] = useState(saved);
  // Null until dragged: the stylesheet centres the box over the task.
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const name = useId();

  useEffect(() => {
    const box = boxRef.current;
    const first = box?.querySelector<HTMLElement>("input:checked") ?? box?.querySelector("input");
    first?.focus({ preventScroll: true });
  }, []);

  const drag = useDrag(
    () => {
      const box = boxRef.current!.getBoundingClientRect();
      return { left: box.left, top: box.top, width: box.width };
    },
    (origin, dx, dy) =>
      setPosition(
        clampPosition(origin.left + dx, origin.top + dy, origin.width, {
          width: window.innerWidth,
          height: window.innerHeight,
        }),
      ),
  );

  const accept = () => {
    if (choice !== undefined) onAccept(choice);
  };

  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-labelledby={`${name}-title`}
      className={`exam-optionlist${position ? " exam-optionlist--moved" : ""}`}
      style={position ?? undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape") onCancel();
        // Enter on a button presses that button; anywhere else it accepts.
        else if (event.key === "Enter" && !(event.target as HTMLElement).closest("button")) {
          // Focus is about to return to the cell; without this the same key press would reopen it.
          event.preventDefault();
          accept();
        }
      }}
    >
      <div className="exam-optionlist__titlebar" {...drag}>
        <span id={`${name}-title`}>Select an option below</span>
      </div>
      <fieldset className="exam-optionlist__options">
        <legend className="exam-sr-only">Options</legend>
        {options.map((option, i) => (
          <label key={i} className="exam-optionlist__option">
            <input
              type="radio"
              name={name}
              checked={choice === String(i)}
              onChange={() => setChoice(String(i))}
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>
      <ControlActions
        size="large"
        canReset={saved !== undefined}
        canAccept={choice !== undefined}
        onReset={onReset}
        onCancel={onCancel}
        onAccept={accept}
      />
    </div>
  );
}
