import { NumericPopover } from "./NumericPopover";
import { useSimulation } from "./context";
import { formatNumber } from "./format";
import { NumericIcon, OptionListIcon } from "./icons";
import type { NumberFormat } from "./types";

interface CellProps {
  /** The id the response is stored under. */
  id: string;
  /** What a screen reader calls the cell, e.g. "B2". */
  label: string;
  disabled?: boolean;
}

function cellClass(kind: "options" | "number", empty: boolean, active: boolean) {
  const classes = ["exam-cell", `exam-cell--${kind}`];
  if (empty) classes.push("exam-cell--empty");
  if (active) classes.push("exam-cell--active");
  return classes.join(" ");
}

/** A cell answered by choosing from a list. */
export function OptionCell({ id, label, options, disabled }: CellProps & { options: string[] }) {
  const sim = useSimulation();
  const response = sim.responses[id];
  const text = response === undefined ? "" : (options[Number(response)] ?? "");
  const active = sim.control?.id === id;
  return (
    <td className={cellClass("options", !text, active)}>
      <button
        type="button"
        className="exam-cell__button"
        data-response={id}
        aria-haspopup="dialog"
        aria-expanded={active}
        aria-label={`${label}: ${text ? `${text}. Change the selection` : "not answered. Select an option"}`}
        disabled={disabled}
        onClick={() => sim.open({ kind: "options", id, options })}
      >
        <span className="exam-cell__text">{text}</span>
        <span className="exam-cell__hint" aria-hidden="true">
          Click to select
        </span>
        <OptionListIcon className="exam-cell__icon" />
      </button>
    </td>
  );
}

/** A cell answered by typing a number. */
export function NumberCell({ id, label, format, disabled }: CellProps & { format: NumberFormat }) {
  const sim = useSimulation();
  const response = sim.responses[id];
  const text = response === undefined ? "" : formatNumber(Number(response), format);
  const active = sim.control?.id === id;
  return (
    <td className={cellClass("number", !text, active)}>
      <button
        type="button"
        className="exam-cell__button"
        data-response={id}
        aria-haspopup="dialog"
        aria-expanded={active}
        aria-label={`${label}: ${text ? `${text}. Change the number` : "not answered. Enter a number"}`}
        disabled={disabled}
        onClick={() => sim.open({ kind: "number", id, format })}
      >
        <span className="exam-cell__text">{text}</span>
        <span className="exam-cell__hint" aria-hidden="true">
          Click to answer
        </span>
        <NumericIcon className="exam-cell__icon" />
      </button>
      {active && (
        <NumericPopover
          format={format}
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
      )}
    </td>
  );
}
