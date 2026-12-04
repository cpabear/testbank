import { type ReactNode, useState } from "react";

interface Topic {
  title: string;
  body: ReactNode;
}

/** Help for this practice interface. Written for it; not the exam's own help text. */
const TOPICS: Topic[] = [
  {
    title: "Navigating the Exam",
    body: (
      <>
        <p>
          A practice test is divided into testlets. The bar across the top of the screen shows
          every testlet: the one you are working in is highlighted, later ones are locked, and
          submitted ones are marked as done.
        </p>
        <p>Within a testlet, move between questions in any order:</p>
        <ul>
          <li>Select a question number in the row above the question.</li>
          <li>Use the arrows above or below the question to go back or forward one.</li>
          <li>Open the Overview and select any question from the list.</li>
        </ul>
        <p>You can return to a question and change your answer until you submit the testlet.</p>
      </>
    ),
  },
  {
    title: "Exam Time Remaining",
    body: (
      <>
        <p>
          The clock in the upper left counts down the time left for the whole test, in hours and
          minutes. It keeps running while tools and dialogs are open.
        </p>
        <p>
          There is no separate limit for a testlet or a question, so how you divide the time is up
          to you. When the clock reaches 0:00 the test ends and your answers so far are scored.
        </p>
      </>
    ),
  },
  {
    title: "Multiple Choice Questions",
    body: (
      <>
        <p>
          Each question has four answer choices and one best answer. Select the circle beside a
          choice, or the text of the choice, to answer. Selecting a different choice replaces your
          answer.
        </p>
        <p>
          A question number shown in lighter type has been answered. There is no penalty for a
          wrong answer, so it is better to answer every question than to leave one blank.
        </p>
        <p>
          In this practice test, Show Correct Answer marks the correct choice in green and, if you
          chose a different one, marks yours in red. The exam itself has no such button.
        </p>
      </>
    ),
  },
  {
    title: "Reminders",
    body: (
      <>
        <p>
          Select the flag beside the large question number to set a reminder on a question you want
          to come back to. Select it again to remove the reminder.
        </p>
        <p>
          A flagged question shows a small flag beside its number in the row above the question and
          in the Overview. A reminder is only a note to yourself; it does not affect scoring.
        </p>
      </>
    ),
  },
  {
    title: "Overview",
    body: (
      <>
        <p>
          The Overview lists every question in the current testlet with the start of its text. Use
          it to see at a glance which questions you have answered and which you have flagged, then
          select a row to go to that question.
        </p>
      </>
    ),
  },
  {
    title: "Calculator",
    body: (
      <>
        <p>
          Select Calc. to open the calculator. Drag it by its title bar to move it. It stays open,
          and keeps its numbers, as you move between questions.
        </p>
        <ul>
          <li>
            It works through a calculation in the order you key it, without applying multiplication
            before addition: 2 + 3 × 4 = gives 20.
          </li>
          <li>
            % turns the number on the display into that percentage of the running total: 200 + 10 %
            shows 20, and = then gives 220.
          </li>
          <li>
            Pressing a second operator before entering a number does not replace the first. Press C
            and start again instead.
          </li>
          <li>CE clears the number being entered. C clears the whole calculation.</li>
          <li>
            MS stores the display in memory, M+ and M- add it to or subtract it from memory, MR
            recalls memory, and MC clears it.
          </li>
          <li>
            The tape records each step. Tape shows or hides it, and Clear Tape empties it without
            changing the calculation.
          </li>
        </ul>
        <p>
          With the calculator selected you can also type: digits, + - * /, Enter for =, Backspace,
          and Delete for CE.
        </p>
      </>
    ),
  },
  {
    title: "Spreadsheet",
    body: (
      <>
        <p>
          Select Spreadsheet to open a blank workbook for your own calculations. Nothing in it is
          graded. Drag it by its title bar to move it, and by its lower right corner to resize it.
          Save &amp; Close puts it away with its contents, which stay for the rest of the exam.
        </p>
        <ul>
          <li>
            Type into a cell and press Enter. Begin with = for a formula, such as =SUM(B2:B6) or
            =B2*C2. While you type a formula, select cells with the mouse or the arrow keys to add
            them to it.
          </li>
          <li>
            Press F2, or double-click, to edit a cell. Esc abandons the change. F4 switches a
            reference between relative and absolute, as in $B$2.
          </li>
          <li>
            Drag the small square at the corner of the selection to fill neighboring cells. Ctrl+C,
            Ctrl+X and Ctrl+V copy, cut and paste; Ctrl+Z and Ctrl+Y undo and redo.
          </li>
          <li>
            The tabs along the top hold the commands: HOME for formatting, conditional formats,
            tables and filters; FORMULAS for functions and defined names; DATA for sorting,
            validation, Text to Columns, grouping and subtotals; VIEW for zoom and frozen panes.
            Right-click a cell, a row or column heading, or a sheet tab for more.
          </li>
          <li>
            To name a range, select it, right-click and choose Define Name. Use the name in a
            formula, as in =SUM(Sales). FORMULAS, Name Manager lists the names you have defined.
          </li>
          <li>
            A cell showing ####### is too narrow for its number. Widen the column by dragging the
            edge of its heading, or double-click that edge to fit it.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Submitting a Testlet",
    body: (
      <>
        <p>
          Select Submit Testlet when you have finished the questions in a testlet. You are told if
          any question is unanswered or still flagged, and can jump straight to it.
        </p>
        <p>
          Submitting is final. Once you confirm, the next testlet opens and you cannot return to
          the one you submitted.
        </p>
      </>
    ),
  },
  {
    title: "About This Practice Test",
    body: (
      <>
        <p>
          This is an independent study tool that accompanies the CPA Bear textbook. Its layout
          follows the exam so that the screen is familiar on exam day, but it is not affiliated with
          or endorsed by the AICPA, NASBA or Prometric, and its questions are written for practice.
        </p>
        <p>Task-based simulations are not part of it yet.</p>
      </>
    ),
  },
];

export function HelpWindow() {
  // Opens on a bare title page, with no topic chosen yet.
  const [selected, setSelected] = useState<number | null>(null);
  const topic = selected === null ? null : TOPICS[selected];
  return (
    <div className="exam-help">
      <nav className="exam-help__topics" aria-label="Help topics">
        <ul>
          {TOPICS.map((t, i) => (
            <li key={t.title}>
              <button
                type="button"
                aria-current={i === selected ? "page" : undefined}
                onClick={() => setSelected(i)}
              >
                {t.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <article className="exam-help__topic">
        <h2>{topic ? topic.title : "Practice Test Help"}</h2>
        {topic ? topic.body : <p>Select a topic from the list.</p>}
      </article>
    </div>
  );
}
