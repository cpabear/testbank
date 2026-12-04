import { FlagIcon } from "../icons";
import { type TestletProgress, isAttempted } from "../session";
import type { Testlet } from "../types";

interface ItemPagerProps {
  testlet: Testlet;
  progress: TestletProgress;
  itemIndex: number;
  onGoTo: (itemIndex: number) => void;
}

/** The row of question numbers above the item. */
export function ItemPager({ testlet, progress, itemIndex, onGoTo }: ItemPagerProps) {
  return (
    <nav aria-label="Questions in this testlet">
      <ol className="exam-pager">
        {testlet.questions.map((question, i) => {
          const current = i === itemIndex;
          const attempted = isAttempted(progress, question);
          const reminder = question.id in progress.reminders;
          const classes = ["exam-pager__link"];
          if (current) classes.push("exam-pager__link--current");
          if (attempted) classes.push("exam-pager__link--attempted");
          return (
            <li key={question.id} className="exam-pager__item">
              <button
                type="button"
                className={classes.join(" ")}
                aria-current={current ? "true" : undefined}
                onClick={() => onGoTo(i)}
              >
                <span className="exam-sr-only">Question </span>
                {i + 1}
                <span className="exam-sr-only">
                  {attempted ? ", answered" : ", not answered"}
                  {reminder ? ", reminder set" : ""}
                </span>
              </button>
              <FlagIcon
                className="exam-pager__flag"
                style={{ visibility: reminder ? "visible" : "hidden" }}
              />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
