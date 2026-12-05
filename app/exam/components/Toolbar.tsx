import type { ReactNode } from "react";

import { CalculatorIcon, ClockFace, HelpIcon, OverviewIcon, SpreadsheetIcon } from "../icons";

interface ToolbarProps {
  secondsRemaining: number;
  calculatorOpen: boolean;
  spreadsheetOpen: boolean;
  overviewOpen: boolean;
  helpOpen: boolean;
  onToggleCalculator: () => void;
  onToggleSpreadsheet: () => void;
  onOpenOverview: () => void;
  onToggleHelp: () => void;
  onSubmit: () => void;
  /** False once the exam is over, when there is nothing left to submit or review. */
  active: boolean;
  /** False between testlets: a break screen shows only the clock. */
  showTools: boolean;
}

/** The countdown shows hours and minutes, never seconds. */
function clockParts(seconds: number) {
  const minutes = Math.floor(Math.max(seconds, 0) / 60);
  return { hours: Math.floor(minutes / 60), minutes: String(minutes % 60).padStart(2, "0") };
}

function Tool(props: {
  name: "calculator" | "spreadsheet" | "overview" | "help";
  label: string;
  icon: ReactNode;
  pressed?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className={`exam-tool exam-tool--${props.name}`}
      aria-pressed={props.pressed}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {props.icon}
      <span className="exam-tool__label">{props.label}</span>
    </button>
  );
}

export function Toolbar(props: ToolbarProps) {
  const { hours, minutes } = clockParts(props.secondsRemaining);
  return (
    <div className="exam-toolbar">
      <div
        className="exam-timer"
        role="timer"
        aria-label={`Exam time remaining: ${hours} hours ${Number(minutes)} minutes`}
      >
        <ClockFace className="exam-timer__face" />
        <span className="exam-timer__digits" aria-hidden="true">
          {hours}
          <span className="exam-timer__colon">:</span>
          {minutes}
        </span>
        <span className="exam-timer__label" aria-hidden="true">
          Exam Time Remaining
        </span>
      </div>

      {props.showTools && (
        <>
          <div className="exam-tools">
            <Tool
              name="calculator"
              label="Calc."
              icon={<CalculatorIcon />}
              pressed={props.calculatorOpen}
              onClick={props.onToggleCalculator}
            />
            <Tool
              name="spreadsheet"
              label="Spreadsheet"
              icon={<SpreadsheetIcon />}
              pressed={props.spreadsheetOpen}
              onClick={props.onToggleSpreadsheet}
            />
            <Tool
              name="overview"
              label="Overview"
              icon={<OverviewIcon />}
              pressed={props.overviewOpen}
              disabled={!props.active}
              onClick={props.onOpenOverview}
            />
            <Tool
              name="help"
              label="Help"
              icon={<HelpIcon />}
              pressed={props.helpOpen}
              onClick={props.onToggleHelp}
            />
          </div>

          <button
            type="button"
            className="exam-submit"
            disabled={!props.active}
            onClick={props.onSubmit}
          >
            Submit Testlet
          </button>
        </>
      )}
    </div>
  );
}
