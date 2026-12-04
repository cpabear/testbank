import { useEffect, useId, useRef, useState } from "react";

import { ControlActions } from "./ControlActions";
import { Fields } from "./DocBlocks";
import { Rich } from "./RichText";
import { useSimulation } from "./context";
import { ReviewTagIcon } from "./icons";
import { reviewResponseId, reviewText } from "./responses";
import type { ReviewDocument, ReviewInline, ReviewSegment } from "./types";

interface PanelProps {
  segment: ReviewSegment;
  saved: string | undefined;
  onAccept: (value: string) => void;
  onReset: () => void;
  onCancel: () => void;
}

/** The choices for one stretch of text, opened under the line it is on. */
function ReviewPanel({ segment, saved, onAccept, onReset, onCancel }: PanelProps) {
  const [choice, setChoice] = useState(saved);
  const panelRef = useRef<HTMLDivElement>(null);
  const name = useId();

  useEffect(() => {
    const panel = panelRef.current!;
    const first = panel.querySelector<HTMLElement>("input:checked") ?? panel.querySelector("input");
    first?.focus({ preventScroll: true });
    panel.scrollIntoView({ block: "nearest" });
  }, []);

  const accept = () => {
    if (choice !== undefined) onAccept(choice);
  };

  const option = (value: string, label: React.ReactNode) => (
    <label key={value} className="exam-review__option">
      <input
        type="radio"
        name={name}
        checked={choice === value}
        onChange={() => setChoice(value)}
      />
      <span>{label}</span>
    </label>
  );

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-labelledby={`${name}-title`}
      className="exam-review__panel"
      onKeyDown={(event) => {
        if (event.key === "Escape") onCancel();
        else if (event.key === "Enter" && !(event.target as HTMLElement).closest("button")) {
          // Focus is about to return to the cell; without this the same key press would reopen it.
          event.preventDefault();
          accept();
        }
      }}
    >
      <div id={`${name}-title`} className="exam-review__panel-title">
        Choose an option below
      </div>
      <fieldset className="exam-review__options">
        <legend className="exam-sr-only">Options</legend>
        {option(
          "original",
          <>
            <em>[Original text]</em> {segment.original}
          </>,
        )}
        {option("delete", <em>[Delete Text]</em>)}
        {segment.alternatives.map((text, i) => option(String(i), text))}
      </fieldset>
      <ControlActions
        size="medium"
        canReset={saved !== undefined}
        canAccept={choice !== undefined}
        onReset={onReset}
        onCancel={onCancel}
        onAccept={accept}
      />
    </div>
  );
}

/**
 * A draft to revise. Each marked stretch of text opens a list: keep it, delete
 * it, or put one of the alternatives in its place.
 */
export function DocumentReview({ review }: { review: ReviewDocument }) {
  const sim = useSimulation();
  const openId = sim.control?.kind === "review" ? sim.control.id : null;

  /** A line of the document, and under it the panel of the segment that is open in it. */
  const line = (parts: ReviewInline[]) => {
    let panel: React.ReactNode = null;
    const inline = parts.map((part, i) => {
      if (typeof part === "string") return <Rich key={i} text={part} />;
      const id = reviewResponseId(review, part);
      const response = sim.responses[id];
      const text = reviewText(part, response);
      const deleted = text === null;
      const shown = deleted ? part.original : text;

      if (openId !== null && openId !== id) {
        // While another stretch is being decided this one is only text.
        return deleted ? <s key={i}>{shown}</s> : <span key={i}>{shown}</span>;
      }

      const open = openId === id;
      if (open) {
        panel = (
          <ReviewPanel
            segment={part}
            saved={response}
            onAccept={(value) => {
              sim.respond({ [id]: value });
              sim.close();
            }}
            onReset={() => {
              sim.respond({ [id]: null });
              sim.close();
            }}
            onCancel={sim.close}
          />
        );
      }
      const classes = ["exam-review__segment"];
      if (response !== undefined) classes.push("exam-review__segment--answered");
      if (deleted) classes.push("exam-review__segment--deleted");
      if (open) classes.push("exam-review__segment--open");
      const state =
        response === undefined
          ? "not reviewed"
          : deleted
            ? "deleted"
            : response === "original"
              ? "kept"
              : "replaced";
      const toggle = () => (open ? sim.close() : sim.open({ kind: "review", id }));
      return (
        <span
          key={i}
          role="button"
          tabIndex={0}
          data-response={id}
          aria-expanded={open}
          aria-label={`${shown} (${state}). Choose a revision`}
          className={classes.join(" ")}
          onClick={toggle}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              toggle();
            }
          }}
        >
          <span className="exam-review__text">{shown}</span>
          <ReviewTagIcon answered={response !== undefined} className="exam-review__tag" />
        </span>
      );
    });
    return (
      <>
        {inline}
        {panel}
      </>
    );
  };

  return (
    <div className="exam-review">
      {review.blocks.map((block, i) => {
        if (block.kind === "fields") return <Fields key={i} rows={block.rows} />;
        if (block.kind === "p") {
          // Not a <p>: the panel that opens inside it holds a fieldset.
          return (
            <div key={i} className="exam-review__p">
              {line(block.parts)}
            </div>
          );
        }
        return (
          <ul key={i}>
            {block.items.map((parts, j) => (
              <li key={j}>{line(parts)}</li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
