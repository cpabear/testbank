import { DoneIcon, LockIcon, PinIcon } from "../icons";

interface HeaderRibbonProps {
  title: string;
  testletCount: number;
  /** Index of the testlet in progress; equal to testletCount once all are submitted. */
  activeTestlet: number;
  onClose: () => void;
}

export function HeaderRibbon({ title, testletCount, activeTestlet, onClose }: HeaderRibbonProps) {
  return (
    <header className="exam-ribbon">
      <div className="exam-ribbon__title">{title}</div>
      <ol className="exam-ribbon__testlets">
        {Array.from({ length: testletCount }, (_, i) => {
          const status = i < activeTestlet ? "done" : i === activeTestlet ? "active" : "locked";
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
