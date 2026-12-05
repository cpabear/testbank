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
import { useNavigate } from "react-router";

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
import { initialSession, isAttempted, sessionReducer } from "./session";
import { SimulationItem } from "./simulation/SimulationItem";
import type { ResponseChanges } from "./simulation/types";
import type { Exam } from "./types";

import "./exam.css";

/** Loaded on first use: most questions are answered without it. */
const SpreadsheetWindow = lazy(() => import("./spreadsheet/ui/SpreadsheetWindow"));

/** What can lie in front: one of the tools, or a simulation's exhibits as a group. */
type FrontWindow = "calculator" | "spreadsheet" | "help" | "exhibits";

/**
 * Counts down against a fixed deadline rather than by subtracting a second per
 * tick, so a throttled background tab cannot make the clock run slow.
 */
function useCountdown(totalSeconds: number, running: boolean) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const deadline = useRef(0);

  useEffect(() => {
    setRemaining(totalSeconds);
    deadline.current = Date.now() + totalSeconds * 1000;
  }, [totalSeconds]);

  useEffect(() => {
    if (!running) return;
    const tick = () =>
      setRemaining(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000)));
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [running]);

  return remaining;
}

type Dialog = "overview" | "submit" | null;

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

  const remaining = useCountdown(exam.durationSeconds, !session.finished);
  useEffect(() => {
    if (remaining === 0 && !session.finished) dispatch({ type: "timeExpired" });
  }, [remaining, session.finished]);
  // The test ends when the last testlet is submitted or the clock runs out.
  // There is no score screen: it goes straight back to the testbank.
  useEffect(() => {
    if (session.finished) navigate("/");
  }, [session.finished, navigate]);

  const testlet = exam.testlets[session.testletIndex];
  const progress = session.progress[session.testletIndex];
  const question = testlet.questions[session.itemIndex];
  const lastIndex = testlet.questions.length - 1;
  const hasReminder = question.id in progress.reminders;
  const revealed = question.id in session.revealed;

  const goTo = (itemIndex: number) => dispatch({ type: "goTo", itemIndex });
  const skipped = testlet.questions.flatMap((q, i) => (isAttempted(progress, q) ? [] : [i]));
  const respond = useCallback(
    (questionId: string, changes: ResponseChanges) =>
      dispatch({ type: "respond", questionId, changes }),
    [],
  );
  const showExhibits = useCallback(() => setFrontWindow("exhibits"), []);
  // The tools are put away when a testlet is submitted. The calculator and the
  // spreadsheet are keyed by testlet, so each testlet starts with them cleared.
  const toolsKey = String(session.testletIndex);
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
        activeTestlet={session.testletIndex}
        // As in the exam, this leaves at once, without asking.
        onClose={() => navigate("/")}
      />
      <Toolbar
        secondsRemaining={remaining}
        calculatorOpen={calculatorOpen}
        spreadsheetOpen={spreadsheet === "open"}
        overviewOpen={dialog === "overview"}
        helpOpen={helpOpen}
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

      <main className={`exam-items${question.kind === "tbs" ? " exam-items--tbs" : ""}`}>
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
                    key={q.id}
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
    </div>
  );
}
