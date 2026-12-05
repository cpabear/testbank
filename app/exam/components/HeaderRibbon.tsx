import { DoneIcon, LockIcon, PinIcon } from "../icons";

interface HeaderRibbonProps {
  title: string;
  testletCount: number;
  /** How many testlets have been submitted. */
  submitted: number;
  /** Whether the testlet after those is under way; not during a break. */
  inProgress: boolean;
  onClose: () => void;
}

export function HeaderRibbon(props: HeaderRibbonProps) {
  const { title, testletCount, submitted, inProgress, onClose } = props;
  return (
    <header className="exam-ribbon">
      <div className="exam-ribbon__title">{title}</div>
      <ol className="exam-ribbon__testlets">
        {Array.from({ length: testletCount }, (_, i) => {
          const status =
            i < submitted ? "done" : i === submitted && inProgress ? "active" : "locked";
          const label = { done: "submitted", active: "in progress", locked: "locked" }[status];
          return (
            <li
              key={i}
              className={`exam-ribbon__testlet exam-ribbon__testlet--${status}`}
              aria-current={status === "active" ? "step" : undefined}
            >
              <span className="exam-ribbon__icon">
                {status === "done" ? <DoneIcon /> : status === "active" ? <PinIcon /> : <LockIcon />}
              </span>
              Testlet {i + 1}
              <span className="exam-sr-only">
                {" "}
                of {testletCount}, {label}
              </span>
            </li>
          );
        })}
      </ol>
      <button type="button" className="exam-ribbon__close" onClick={onClose}>
        Close Practice Test
      </button>
    </header>
  );
}
