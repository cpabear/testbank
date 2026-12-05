import { useEffect, useRef } from "react";

import type { BreakStage } from "../session";
import { StopwatchIcon } from "../icons";

interface BreakScreenProps {
  /** The standard break stops the exam clock; an optional one does not. */
  kind: "standard" | "optional";
  stage: BreakStage;
  /** What is left of the standard break while it is being taken. */
  breakSecondsRemaining: number;
  onTakeBreak: () => void;
  onContinue: () => void;
  onQuit: () => void;
}

/** h:mm:ss, as the break countdown shows it. */
export function formatBreakTime(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  const mm = String(Math.floor(s / 60) % 60).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${Math.floor(s / 3600)}:${mm}:${ss}`;
}

/**
 * The screen between two testlets. It offers a break, and while one is taken it
 * says whether the exam clock is running. The tools are put away until the next
 * testlet starts. On test day, coming back from a break also means signing in
 * again with a launch code; a practice test has nothing to sign in to.
 */
export function BreakScreen(props: BreakScreenProps) {
  const { kind, stage } = props;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const clockStopped = kind === "standard" && props.breakSecondsRemaining > 0;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [stage]);

  return (
    <>
      <section className="exam-break" aria-labelledby="exam-break-heading">
        <div className="exam-break__body">
          <h1
            id="exam-break-heading"
            ref={headingRef}
            tabIndex={-1}
            className="exam-break__heading"
          >
            {stage === "offered" && <StopwatchIcon className="exam-break__icon" />}
            {stage === "offered" ? "Optional Break" : "You Are on a Break"}
          </h1>
          {stage === "offered" ? (
            <>
              {kind === "standard" ? (
                <>
                  <p>
                    <strong>Select TAKE A BREAK to stop the exam clock.</strong>
                  </p>
                  <p>
                    <strong>
                      This is the one break that stops the clock, for up to 15 minutes.
                    </strong>
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>Select TAKE A BREAK to step away from the exam.</strong>
                  </p>
                  <p>
                    <strong>The exam clock keeps running during this break.</strong>
                  </p>
                </>
              )}
              <p>On test day, you would tell the test center staff before you leave.</p>
              <p>OR</p>
              <p>Select CONTINUE EXAM to go on to the next testlet.</p>
            </>
          ) : (
            <>
              <p>
                <strong>
                  {kind === "optional"
                    ? "The exam clock is running."
                    : clockStopped
                      ? "The exam clock is stopped."
                      : "The break time is over, and the exam clock is running again."}
                </strong>
              </p>
              <ul>
                {clockStopped && (
                  <li>
                    The clock starts again when you select CONTINUE EXAM, or when the time below
                    runs out.
                  </li>
                )}
                <li>
                  On test day, you would leave the room and sign out with the test center staff.
                </li>
                <li>
                  You would show your ID and enter your exam launch code to come back. This practice
                  test skips that step.
                </li>
              </ul>
            </>
          )}
        </div>
        <div className="exam-break__actions">
          {stage === "offered" ? (
            <button type="button" className="exam-button" onClick={props.onTakeBreak}>
              Take a Break
            </button>
          ) : kind === "standard" && clockStopped ? (
            <p className="exam-break__countdown" role="timer" aria-live="off">
              Timer resumes in: <span>{formatBreakTime(props.breakSecondsRemaining)}</span>
            </p>
          ) : (
            <span />
          )}
          <button type="button" className="exam-button" onClick={props.onContinue}>
            Continue Exam
          </button>
        </div>
      </section>
      {stage === "offered" && (
        <button type="button" className="exam-break__quit" onClick={props.onQuit}>
          Quit Exam
        </button>
      )}
    </>
  );
}
