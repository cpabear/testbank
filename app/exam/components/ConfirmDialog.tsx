import type { ReactNode } from "react";

import { Modal } from "./Modal";

interface ConfirmDialogProps {
  heading: string;
  /** Anything under the heading. Without it the box is the small one-line warning. */
  children?: ReactNode;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

/** The orange-edged decision box: a warning, a way back, and a way forward. */
export function ConfirmDialog(props: ConfirmDialogProps) {
  const brief = !props.children;
  // Focus is shown where it lands: on the heading, or on the whole one-line warning.
  const focusHere = { tabIndex: -1, "data-autofocus": true };
  return (
    <Modal
      label={props.heading}
      className={`exam-confirm${brief ? " exam-confirm--brief" : ""}`}
      backdrop="heavy"
      onEscape={props.onCancel}
    >
      <div className="exam-confirm__body" {...(brief ? focusHere : null)}>
        <h2 className="exam-confirm__heading" {...(brief ? null : focusHere)}>
          <span className="exam-confirm__badge" aria-hidden="true">
            !
          </span>
          <span className="exam-sr-only">Warning! </span>
          {props.heading}
        </h2>
        {props.children}
      </div>
      <div className="exam-confirm__actions">
        <button type="button" className="exam-confirm__cancel" onClick={props.onCancel}>
          {props.cancelLabel}
        </button>
        <button type="button" className="exam-button" onClick={props.onConfirm}>
          {props.confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

/** The "Navigate to 2 | 3 | 5" strip inside a confirmation. */
export function JumpList(props: {
  label: string;
  items: number[];
  onGoTo: (itemIndex: number) => void;
}) {
  return (
    <div className="exam-confirm__jump">
      <span>{props.label}</span>
      <ul>
        {props.items.map((i) => (
          <li key={i}>
            <button type="button" onClick={() => props.onGoTo(i)}>
              <span className="exam-sr-only">Question </span>
              {i + 1}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
