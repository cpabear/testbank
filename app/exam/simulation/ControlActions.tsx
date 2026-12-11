import { useState } from "react";

interface ControlActionsProps {
  /** The dialog's are large, the review panel's smaller, the number box's smallest. */
  size: "large" | "medium" | "small";
  /** Whether there is an accepted response to clear. */
  canReset: boolean;
  canAccept: boolean;
  onReset: () => void;
  onCancel: () => void;
  onAccept: () => void;
}

/**
 * Reset, Cancel and Accept, as every simulation input ends. Reset asks twice:
 * the first press turns it into Confirm Reset (just Confirm in the small
 * number box), and only that clears the response. As in the exam, every
 * button has a tooltip, and the larger panels also say beside the button
 * what the second press does.
 */
export function ControlActions(props: ControlActionsProps) {
  const [armed, setArmed] = useState(false);
  const confirm = props.size === "small" ? "Confirm" : "Confirm Reset";
  return (
    <div className={`exam-actions exam-actions--${props.size}`}>
      <div className="exam-actions__left">
        <button
          type="button"
          className="exam-actions__reset"
          disabled={!props.canReset}
          title={armed ? "Click to confirm reset" : "Click to reset"}
          onClick={() => (armed ? props.onReset() : setArmed(true))}
        >
          {armed ? confirm : "Reset"}
        </button>
        {armed && props.size !== "small" && (
          <span className="exam-actions__bubble" role="status">
            {props.size === "medium" ? "Click to confirm reset." : "Click to confirm reset"}
          </span>
        )}
      </div>
      <div className="exam-actions__right">
        <button type="button" className="exam-actions__cancel" title="Click to cancel" onClick={props.onCancel}>
          Cancel
        </button>
        <button
          type="button"
          className="exam-actions__accept"
          title="Click to accept"
          disabled={!props.canAccept}
          onClick={props.onAccept}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
