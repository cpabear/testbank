import { CheckIcon, CrossIcon } from "../icons";
import type { McqQuestion, StemBlock } from "../types";

interface McqItemProps {
  question: McqQuestion;
  selected: string | undefined;
  /** Whether the correct answer is being shown. */
  revealed: boolean;
  onSelect: (choiceId: string) => void;
}

function Block({ block }: { block: StemBlock }) {
  switch (block.kind) {
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <table>
          <tbody>
            {block.rows.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

export function McqItem({ question, selected, revealed, onSelect }: McqItemProps) {
  return (
    <div className="exam-mcq">
      <div className="exam-mcq__stem">
        {question.stem.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
      <fieldset className="exam-mcq__options">
        <legend className="exam-sr-only">Answer choices</legend>
        {question.choices.map((choice) => {
          const inputId = `${question.id}-${choice.id}`;
          const verdict = !revealed
            ? null
            : choice.id === question.answer
              ? "correct"
              : choice.id === selected
                ? "incorrect"
                : null;
          return (
            <div
              key={choice.id}
              className={`exam-mcq__option${verdict ? ` exam-mcq__option--${verdict}` : ""}`}
            >
              {verdict === "correct" && <CheckIcon className="exam-mcq__verdict" />}
              {verdict === "incorrect" && <CrossIcon className="exam-mcq__verdict" />}
              <input
                type="radio"
                id={inputId}
                name={question.id}
                value={choice.id}
                checked={selected === choice.id}
                onChange={() => onSelect(choice.id)}
              />
              <label htmlFor={inputId}>
                {choice.text}
                {verdict && (
                  <span className="exam-sr-only">
                    {verdict === "correct" ? " (correct answer)" : " (your answer, incorrect)"}
                  </span>
                )}
              </label>
            </div>
          );
        })}
      </fieldset>
    </div>
  );
}
