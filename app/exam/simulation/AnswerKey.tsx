import { Rich } from "./RichText";
import { answerKey } from "./responses";
import type { TbsQuestion } from "./types";

/** The answers to a task and why they are right, as the contents of an exhibit. */
export function AnswerKey({ question }: { question: TbsQuestion }) {
  return (
    <>
      {answerKey(question).map((section, i) => {
        if (section.kind === "cells") {
          return (
            <table
              key={i}
              className={`exam-doc__table exam-key${section.heading === "Cell" ? "" : " exam-key--text"}`}
            >
              <colgroup>
                <col
                  className={section.heading === "Cell" ? "exam-key__cell" : "exam-key__original"}
                />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">{section.heading}</th>
                  <th scope="col">Answer and Rationale</th>
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row, r) => (
                  <tr key={r}>
                    <th scope="row">{row.label}</th>
                    <td>
                      <p className="exam-key__answer">
                        <Rich text={row.answer} />
                      </p>
                      <p>
                        <Rich text={row.why} />
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }
        return (
          <section key={i} className="exam-key__journal">
            <h3>Journal Entry #{section.number}</h3>
            {section.lines === "none" ? (
              <p className="exam-key__answer">No Entry Required</p>
            ) : (
              <table className="exam-doc__table">
                <colgroup>
                  <col />
                  <col style={{ width: 130 }} />
                  <col style={{ width: 130 }} />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">Account Name</th>
                    <th scope="col">Debit</th>
                    <th scope="col">Credit</th>
                  </tr>
                </thead>
                <tbody>
                  {section.lines.map((line, r) => (
                    <tr key={r}>
                      <td>{line.account}</td>
                      <td className="exam-doc--right">{line.debit}</td>
                      <td className="exam-doc--right">{line.credit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {section.why.map((text, r) => (
              <p key={r}>
                <Rich text={text} />
              </p>
            ))}
          </section>
        );
      })}
    </>
  );
}
