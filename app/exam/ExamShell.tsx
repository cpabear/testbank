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

/** A floating window: one of the tools, or an exhibit of a simulation. */
type WindowKey = "calculator" | "spreadsheet" | "help" | `exhibit ${string}`;

const exhibitKey = (questionId: string, exhibitId: string): WindowKey =>
  `exhibit ${questionId} ${exhibitId}`;

/** The z-index of the hindmost floating window. The dialogs that block the page lie above them all. */
const WINDOW_Z = 20;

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
  // The floating windows, from back to front. As in the exam, tools and exhibits
  // each have a place of their own: the one pressed comes to the front, and the
  // others keep their order.
  const [stack, setStack] = useState<WindowKey[]>([]);
  const raise = useCallback(
    (keys: WindowKey[]) =>
      setStack((now) => {
        const next = [...now.filter((key) => !keys.includes(key)), ...keys];
        // Unchanged, so that a press in the window already in front renders nothing.
        return next.every((key, i) => key === now[i]) ? now : next;
      }),
    [],
  );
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

  const goTo = (itemIndex: number) => {
    // As in the exam, the calculator closes when the candidate moves to another
    // question. It keeps its numbers, and shows them again when it is reopened.
    if (itemIndex !== session.itemIndex) setCalculatorOpen(false);
    dispatch({ type: "goTo", itemIndex });
  };
  const skipped = testlet.questions.flatMap((q, i) => (isAttempted(progress, q) ? [] : [i]));
  const respond = useCallback(
    (questionId: string, changes: ResponseChanges) =>
      dispatch({ type: "respond", questionId, changes }),
    [],
  );
  // Only the windows that can show are counted, the tools and this question's
  // exhibits, so that every window stays under the dialogs.
  const shown = stack.filter(
    (key) => !key.startsWith("exhibit ") || key.startsWith(exhibitKey(question.id, "")),
  );
  const zIndex = (key: WindowKey) => {
    const index = shown.indexOf(key);
    return WINDOW_Z + (index < 0 ? shown.length : index);
  };
  // The tools are put away when a testlet is submitted. The calculator and the
  // spreadsheet are keyed by testlet, so each testlet starts with them cleared.
  const toolsKey = String(session.testletIndex);
  const putToolsAway = () => {
    setCalculatorOpen(false);
    setHelpOpen(false);
    setSpreadsheet("unused");
    setStack([]);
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
          raise(["calculator"]);
        }}
        onToggleSpreadsheet={() => {
          setSpreadsheet((now) => (now === "open" ? "closed" : "open"));
          raise(["spreadsheet"]);
        }}
        onOpenOverview={() => setDialog("overview")}
        onToggleHelp={() => {
          setHelpOpen((open) => !open);
          raise(["help"]);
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
                    exhibitZ={(exhibitId) => zIndex(exhibitKey(q.id, exhibitId))}
                    onRaiseExhibits={(exhibitIds) =>
                      raise(exhibitIds.map((exhibitId) => exhibitKey(q.id, exhibitId)))
                    }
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
        zIndex={zIndex("calculator")}
        onActivate={() => raise(["calculator"])}
        onClose={() => setCalculatorOpen(false)}
      />

      {spreadsheet !== "unused" && (
        // The spreadsheet's window sets its own z-index; this layer gives it its place among the others.
        <div className="exam-layer" style={{ zIndex: zIndex("spreadsheet") }}>
          <Suspense fallback={null}>
            <SpreadsheetWindow
              key={toolsKey}
              open={spreadsheet === "open"}
              front={shown[shown.length - 1] === "spreadsheet"}
              onActivate={() => raise(["spreadsheet"])}
              onClose={() => setSpreadsheet("closed")}
            />
          </Suspense>
        </div>
      )}

      <FloatingWindow
        title="Help"
        className="exam-window--help"
        open={helpOpen}
        zIndex={zIndex("help")}
        onActivate={() => raise(["help"])}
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
