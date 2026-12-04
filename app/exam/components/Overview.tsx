import { FlagIcon } from "../icons";
import { type TestletProgress, isAttempted } from "../session";
import { type Testlet, stemSummary } from "../types";
import { Modal } from "./Modal";

interface OverviewProps {
  testlet: Testlet;
  testletNumber: number;
  progress: TestletProgress;
  itemIndex: number;
  onGoTo: (itemIndex: number) => void;
  onClose: () => void;
}

/** Every question in the testlet at a glance: answered or not, flagged or not. */
export function Overview(props: OverviewProps) {
  const { testlet, progress } = props;
  const title = `Testlet ${props.testletNumber} Overview`;
  return (
    <Modal label={title} className="exam-window exam-overview" backdrop="light" onClose={props.onClose}>
      <div className="exam-window__titlebar">
        <span className="exam-window__title">{title}</span>
        <button
          type="button"
          className="exam-window__close"
          aria-label="Close overview"
          onClick={props.onClose}
        >
          ×
        </button>
      </div>
      <div className="exam-overview__body">
        <div className="exam-overview__head">
          <span>Question</span>
          <em>**Select a question number or its text to go to that question</em>
        </div>
        <ol className="exam-overview__list">
          {testlet.questions.map((question, i) => {
            const attempted = isAttempted(progress, question);
            const reminder = question.id in progress.reminders;
            const classes = ["exam-overview__row"];
            if (i === props.itemIndex) classes.push("exam-overview__row--current");
            if (attempted) classes.push("exam-overview__row--attempted");
            return (
              <li key={question.id}>
                <button
                  type="button"
                  className={classes.join(" ")}
                  aria-current={i === props.itemIndex ? "true" : undefined}
                  onClick={() => {
                    props.onGoTo(i);
                    props.onClose();
                  }}
                >
                  <span className="exam-overview__number">
                    <span className="exam-sr-only">Question </span>
                    {i + 1}
                    <FlagIcon
                      className={`exam-overview__flag${reminder ? " exam-overview__flag--set" : ""}`}
                    />
                    <span className="exam-sr-only">
                      {attempted ? ", answered" : ", not answered"}
                      {reminder ? ", reminder set. " : ". "}
                    </span>
                  </span>
                  <span className="exam-overview__text">{stemSummary(question)}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </Modal>
  );
}
