import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { Link, useNavigate } from "react-router";

import { BreakScreen } from "./components/BreakScreen";
import { CalculatorWindow } from "./components/Calculator";
import { ConfirmDialog, JumpList } from "./components/ConfirmDialog";
import { FloatingWindow } from "./components/FloatingWindow";
import { HeaderRibbon } from "./components/HeaderRibbon";
import { HelpWindow } from "./components/HelpWindow";
import { ItemPager } from "./components/ItemPager";
import { McqItem } from "./components/McqItem";
import { Overview } from "./components/Overview";
import { Toolbar } from "./components/Toolbar";
import { ArrowIcon, BookmarkIcon } from "./icons";
import { breakKind, initialSession, isAttempted, scoreExam, sessionReducer } from "./session";
import { SimulationItem } from "./simulation/SimulationItem";
import type { ResponseChanges } from "./simulation/types";
import type { Exam } from "./types";

import "./exam.css";

/** Loaded on first use: most questions are answered without it. */
const SpreadsheetWindow = lazy(() => import("./spreadsheet/ui/SpreadsheetWindow"));

/** What can lie in front: one of the tools, or a simulation's exhibits as a group. */
type FrontWindow = "calculator" | "spreadsheet" | "help" | "exhibits";

/** The standard break stops the exam clock for up to this long. */
const STANDARD_BREAK_SECONDS = 15 * 60;

/**
 * Counts down against a deadline rather than by subtracting a second per tick,
 * so a throttled background tab cannot make the clock run slow. Stopped, it
 * keeps what was left to the millisecond, and goes on from there when started.
 */
function useCountdown(totalSeconds: number, running: boolean, restartKey: number) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const leftMs = useRef(totalSeconds * 1000);

  useEffect(() => {
    leftMs.current = totalSeconds * 1000;
    setRemaining(totalSeconds);
  }, [totalSeconds, restartKey]);

  useEffect(() => {
    if (!running) return;
    const deadline = Date.now() + leftMs.current;
    const tick = () => {
      leftMs.current = Math.max(0, deadline - Date.now());
      setRemaining(Math.ceil(leftMs.current / 1000));
    };
    const timer = setInterval(tick, 1000);
    return () => {
      clearInterval(timer);
      tick();
    };
  }, [running, restartKey]);

  return remaining;
}

type Dialog = "overview" | "submit" | "close" | null;

export function ExamShell({ exam }: { exam: Exam }) {
  const navigate = useNavigate();
  const reducer = useMemo(() => sessionReducer(exam), [exam]);
  const [session, dispatch] = useReducer(reducer, exam, initialSession);
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  // The spreadsheet stays mounted once opened, so that closing it keeps its contents.
  const [spreadsheet, setSpreadsheet] = useState<"unused" | "open" | "closed">("unused");
  const [frontWindow, setFrontWindow] = useState<FrontWindow>("calculator");
  const [dialog, setDialog] = useState<Dialog>(null);
  const [attempt, setAttempt] = useState(0);

  const onBreak = session.breakStage !== null;
  const kind = breakKind(exam, session);
  const onStandardBreak = kind === "standard" && session.breakStage === "taking";
  const breakRemaining = useCountdown(STANDARD_BREAK_SECONDS, onStandardBreak, attempt);
  const clockStopped = onStandardBreak && breakRemaining > 0;
  const remaining = useCountdown(exam.durationSeconds, !session.finished && !clockStopped, attempt);
  useEffect(() => {
    if (remaining === 0 && !session.finished) {
      setDialog(null);
      dispatch({ type: "timeExpired" });
    }
  }, [remaining, session.finished]);

  const testlet = exam.testlets[session.testletIndex];
  const progress = session.progress[session.testletIndex];
  const question = testlet.questions[session.itemIndex];
  const lastIndex = testlet.questions.length - 1;
  const hasReminder = question.id in progress.reminders;
  const revealed = question.id in session.revealed;

  const goTo = (itemIndex: number) => dispatch({ type: "goTo", itemIndex });
  const skipped = testlet.questions.flatMap((q, i) => (isAttempted(progress, q) ? [] : [i]));
  const score = session.finished ? scoreExam(exam, session) : null;
  const respond = useCallback(
    (questionId: string, changes: ResponseChanges) =>
      dispatch({ type: "respond", questionId, changes }),
    [],
  );
  const showExhibits = useCallback(() => setFrontWindow("exhibits"), []);
  // The tools are put away when a testlet is submitted. The calculator and the
  // spreadsheet are keyed by testlet, so each testlet starts with them cleared.
  const toolsKey = `${attempt}:${session.testletIndex}`;
  const putToolsAway = () => {
    setCalculatorOpen(false);
    setHelpOpen(false);
    setSpreadsheet("unused");
  };

  const itemArrows = (placement: "top" | "bottom") => (
    <>
      <button
        type="button"
        className={`exam-arrow exam-arrow--${placement}`}
        aria-label="Go to previous question"
        disabled={session.itemIndex === 0}
        onClick={() => goTo(session.itemIndex - 1)}
      >
        <ArrowIcon direction="left" />
      </button>
      {placement === "top" && (
        <span className="exam-card__number">
          <span className="exam-sr-only">Question </span>
          {session.itemIndex + 1}
          <button
            type="button"
            className={`exam-reminder${hasReminder ? " exam-reminder--set" : ""}`}
            aria-pressed={hasReminder}
            onClick={() => dispatch({ type: "toggleReminder", questionId: question.id })}
          >
            <BookmarkIcon />
            <span className="exam-sr-only">Reminder</span>
          </button>
        </span>
      )}
      <button
        type="button"
        className={`exam-arrow exam-arrow--${placement}`}
        aria-label="Go to next question"
        disabled={session.itemIndex === lastIndex}
        onClick={() => goTo(session.itemIndex + 1)}
      >
        <ArrowIcon direction="right" />
      </button>
    </>
  );

  return (
    <div className="exam">
      <HeaderRibbon
        title={exam.title}
        testletCount={exam.testlets.length}
        submitted={session.finished ? exam.testlets.length : session.testletIndex}
        inProgress={!session.finished && !onBreak}
        onClose={() => (session.finished ? navigate("/") : setDialog("close"))}
      />
      <Toolbar
        secondsRemaining={remaining}
        calculatorOpen={calculatorOpen}
        spreadsheetOpen={spreadsheet === "open"}
        overviewOpen={dialog === "overview"}
        helpOpen={helpOpen}
        active={!session.finished}
        showTools={!onBreak}
        onToggleCalculator={() => {
          setCalculatorOpen((open) => !open);
          setFrontWindow("calculator");
        }}
        onToggleSpreadsheet={() => {
          setSpreadsheet((now) => (now === "open" ? "closed" : "open"));
          setFrontWindow("spreadsheet");
        }}
        onOpenOverview={() => setDialog("overview")}
        onToggleHelp={() => {
          setHelpOpen((open) => !open);
          setFrontWindow("help");
        }}
        onSubmit={() => setDialog("submit")}
      />

      <main
        className={`exam-items${question.kind === "tbs" && !score && !onBreak ? " exam-items--tbs" : ""}`}
      >
        {score ? (
          <section className="exam-card exam-result" aria-labelledby="exam-result-heading">
            <h1 id="exam-result-heading">
              {remaining === 0 ? "Time has expired." : "Practice test complete."}
            </h1>
            <p className="exam-result__score">
              You answered <strong>{score.questions.correct}</strong> of{" "}
              <strong>{score.questions.total}</strong> questions correctly.
              {score.responses.total > 0 && (
                <>
                  <br />
                  In the simulations, <strong>{score.responses.correct}</strong> of{" "}
                  <strong>{score.responses.total}</strong> responses were correct.
                </>
              )}
            </p>
            <div className="exam-result__actions">
              <button
                type="button"
                className="exam-button"
                onClick={() => {
                  dispatch({ type: "restart" });
                  setAttempt((n) => n + 1);
                  putToolsAway();
                }}
              >
                Start Over
              </button>
              <Link to="/" className="exam-confirm__cancel">
                Back to Testbank
              </Link>
            </div>
          </section>
        ) : kind && session.breakStage ? (
          <BreakScreen
            kind={kind}
            stage={session.breakStage}
            breakSecondsRemaining={breakRemaining}
            onTakeBreak={() => dispatch({ type: "takeBreak" })}
            onContinue={() => dispatch({ type: "endBreak" })}
            onQuit={() => setDialog("close")}
          />
        ) : (
          <>
            <ItemPager
              testlet={testlet}
              progress={progress}
              itemIndex={session.itemIndex}
              onGoTo={goTo}
            />
            {question.kind === "tbs" ? (
              <section
                className="exam-card exam-card--tbs"
                aria-label={`Question ${session.itemIndex + 1}`}
              >
                <div className="exam-card__nav">{itemArrows("top")}</div>
                {/* Every simulation of the testlet stays mounted, so each keeps its exhibits open. */}
                {testlet.questions.map(
                  (q, i) =>
                    q.kind === "tbs" && (
                      <SimulationItem
                        key={`${attempt}:${q.id}`}
                        question={q}
                        active={i === session.itemIndex}
                        responses={progress.responses[q.id]}
                        onRespond={respond}
                        exhibitsFront={frontWindow === "exhibits"}
                        onActivateExhibits={showExhibits}
                        footer={itemArrows("bottom")}
                      />
                    ),
                )}
              </section>
            ) : (
              <section className="exam-card" aria-label={`Question ${session.itemIndex + 1}`}>
                <div className="exam-card__nav">{itemArrows("top")}</div>
                <div className="exam-card__body">
                  <McqItem
                    key={question.id}
                    question={question}
                    selected={progress.answers[question.id]}
                    revealed={revealed}
                    onSelect={(choiceId) =>
                      dispatch({ type: "answer", questionId: question.id, choiceId })
                    }
                  />
                </div>
                <div className="exam-card__footer">
                  {itemArrows("bottom")}
                  <div className="exam-card__reveal">
                    <button
                      type="button"
                      className={`exam-button${revealed ? " exam-button--on" : ""}`}
                      onClick={() => dispatch({ type: "toggleReveal", questionId: question.id })}
                    >
                      {revealed ? "Hide Correct Answer" : "Show Correct Answer"}
                    </button>
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <CalculatorWindow
        key={toolsKey}
        open={calculatorOpen}
        front={frontWindow === "calculator"}
        onActivate={() => setFrontWindow("calculator")}
        onClose={() => setCalculatorOpen(false)}
      />

      {spreadsheet !== "unused" && (
        <Suspense fallback={null}>
          <SpreadsheetWindow
            key={toolsKey}
            open={spreadsheet === "open"}
            front={frontWindow === "spreadsheet"}
            onActivate={() => setFrontWindow("spreadsheet")}
            onClose={() => setSpreadsheet("closed")}
          />
        </Suspense>
      )}

      <FloatingWindow
        title="Help"
        className="exam-window--help"
        open={helpOpen}
        front={frontWindow === "help"}
        onActivate={() => setFrontWindow("help")}
        onClose={() => setHelpOpen(false)}
      >
        <HelpWindow />
      </FloatingWindow>

      {dialog === "overview" && (
        <Overview
          testlet={testlet}
          testletNumber={session.testletIndex + 1}
          progress={progress}
          itemIndex={session.itemIndex}
          onGoTo={goTo}
          onClose={() => setDialog(null)}
        />
      )}

      {dialog === "submit" && (
        <ConfirmDialog
          heading={
            skipped.length > 0
              ? "You have skipped one or more questions in this testlet."
              : "You cannot return to this testlet after you select SUBMIT TESTLET."
          }
          cancelLabel="Return to Testlet"
          confirmLabel="Submit Testlet"
          onCancel={() => setDialog(null)}
          onConfirm={() => {
            setDialog(null);
            putToolsAway();
            dispatch({ type: "submitTestlet" });
          }}
        >
          {skipped.length > 0 && (
            <>
              <JumpList
                label="Navigate to"
                items={skipped}
                onGoTo={(i) => {
                  goTo(i);
                  setDialog(null);
                }}
              />
              <p>
                Select SUBMIT TESTLET to confirm, or select a question number above to go back to
                it. You cannot return to this testlet after you select SUBMIT TESTLET.
              </p>
            </>
          )}
        </ConfirmDialog>
      )}

      {dialog === "close" && (
        <ConfirmDialog
          heading="Close this practice test?"
          cancelLabel="Return to Test"
          confirmLabel="Close Practice Test"
          onCancel={() => setDialog(null)}
          onConfirm={() => navigate("/")}
        >
          <p>
            Your answers are not saved. If you close the test now, you will start again from the
            first question next time.
          </p>
        </ConfirmDialog>
      )}
    </div>
  );
}
