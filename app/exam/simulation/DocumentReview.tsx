import { type RefObject, useEffect, useId, useRef, useState } from "react";

import { ControlActions } from "./ControlActions";
import { Fields } from "./DocBlocks";
import { Rich } from "./RichText";
import { useSimulation } from "./context";
import { ReviewTagIcon } from "./icons";
import { reviewResponseId, reviewText } from "./responses";
import type { ReviewDocument, ReviewInline, ReviewSegment } from "./types";

interface PanelProps {
  segment: ReviewSegment;
  /** Whether a response has been accepted for the segment, so that there is one to reset. */
  answered: boolean;
  /** The revision chosen, or else the one accepted before. */
  choice: string | undefined;
  /** The panel's title, where the keyboard starts. */
  titleRef: RefObject<HTMLDivElement | null>;
  onPick: (value: string) => void;
  onAccept: () => void;
  onReset: () => void;
  onCancel: () => void;
}

/** The choices for one stretch of text, opened under the line it is on. */
function ReviewPanel(props: PanelProps) {
  const { segment, choice, titleRef, onPick } = props;
  const panelRef = useRef<HTMLDivElement>(null);
  const name = useId();

  useEffect(() => {
    titleRef.current!.focus({ preventScroll: true });
    panelRef.current!.scrollIntoView({ block: "nearest" });
  }, [titleRef]);

  const option = (value: string, label: React.ReactNode) => (
    <label key={value} className="exam-review__option">
      <input
        type="radio"
        name={name}
        checked={choice === value}
        onChange={() => onPick(value)}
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
    >
      <div ref={titleRef} id={`${name}-title`} className="exam-review__panel-title" tabIndex={-1}>
        Choose an option below
      </div>
      <fieldset
        className="exam-review__options"
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          // Focus is about to return to the passage; without this the same key press would reopen it.
          event.preventDefault();
          if (choice !== undefined) props.onAccept();
        }}
      >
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
        canReset={props.answered}
        canAccept={choice !== undefined}
        onReset={props.onReset}
        onCancel={props.onCancel}
        onAccept={props.onAccept}
      />
    </div>
  );
}

/**
 * A draft to revise. Each marked stretch of text opens a list: keep it, delete
 * it, or put one of the alternatives in its place. As in the exam, the text
 * shows a choice as soon as it is made, but only Accept makes it a response.
 * A list left open, and the choice in it, are still there after a visit to
 * another question or to the task's other cells.
 */
export function DocumentReview({ review }: { review: ReviewDocument }) {
  const sim = useSimulation();
  /** The segment whose list is open, and the choice made there but not accepted yet. */
  const [choosing, setChoosing] = useState<{ id: string; pick?: string } | null>(null);
  const openId = choosing?.id ?? null;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelTitle = useRef<HTMLDivElement>(null);
  const refocus = useRef<string | null>(null);

  const close = () => {
    refocus.current = openId;
    setChoosing(null);
  };
  // Focus goes back to the text whose list has just closed.
  useEffect(() => {
    const id = refocus.current;
    if (choosing || id === null) return;
    refocus.current = null;
    for (const element of rootRef.current!.querySelectorAll<HTMLElement>("[data-response]")) {
      if (element.dataset.response === id) element.focus({ preventScroll: true });
    }
  }, [choosing]);

  /** A line of the document, and under it the panel of the segment that is open in it. */
  const line = (parts: ReviewInline[]) => {
    let panel: React.ReactNode = null;
    const inline = parts.map((part, i) => {
      if (typeof part === "string") return <Rich key={i} text={part} />;
      const id = reviewResponseId(review, part);
      const accepted = sim.responses[id];
      const pick = openId === id ? choosing?.pick : undefined;
      const response = pick ?? accepted;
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
            answered={accepted !== undefined}
            choice={response}
            titleRef={panelTitle}
            onPick={(value) => setChoosing({ id, pick: value })}
            onAccept={() => {
              if (response !== undefined) sim.respond({ [id]: response });
              close();
            }}
            onReset={() => {
              sim.respond({ [id]: null });
              close();
            }}
            onCancel={close}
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
      const pending = response !== accepted ? ", not accepted yet" : "";
      // The passage opens the panel but does not close it: Cancel and Accept do.
      const choose = () => {
        if (open) return panelTitle.current?.focus();
        sim.dismiss();
        setChoosing({ id });
      };
      return (
        <span
          key={i}
          role="button"
          tabIndex={0}
          data-response={id}
          aria-expanded={open}
          aria-label={`${shown} (${state}${pending}). Choose a revision`}
          className={classes.join(" ")}
          onClick={choose}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              choose();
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
    <div ref={rootRef} className="exam-review">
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
