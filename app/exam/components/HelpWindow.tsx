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
          submitted ones are marked as done. The first testlets hold multiple-choice questions and
          the later ones hold task-based simulations.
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
          to you. When the clock reaches 0:00 the test ends and you return to the testbank.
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
    title: "Task-Based Simulations",
    body: (
      <>
        <p>
          A simulation is a longer task, with documents to read and several responses to give. The
          task fills the left of the screen; the rest of the screen is the workspace, where its
          exhibits open. A long task scrolls, and the arrows to the next task are at its end.
        </p>
        <p>
          Each place for a response carries a small mark showing how it is answered, and each kind
          opens something to answer in:
        </p>
        <ul>
          <li>A cell marked with a list opens a list of options. Choose one and select Accept.</li>
          <li>
            A cell marked 123 opens a box for a number. Type it and select Accept, or press Enter.
          </li>
          <li>
            Underlined text in a document opens a list of revisions for that text, described under
            Document Review.
          </li>
          <li>A journal entry is a table of such cells, described under Journal Entries.</li>
        </ul>
        <p>
          In each of them, Cancel closes without changing anything, and Reset clears a response you
          accepted earlier: select it once and it reads Confirm; select it again to clear. You
          can change every response until you submit the testlet.
        </p>
        <p>
          A task counts as attempted once each of its parts has been: a table or a journal entry by
          any response in it, and a document to review by a response to every passage. Overview shows
          which tasks do not count yet, and so does the warning when you submit.
        </p>
        <p>
          In this practice test the last link among the exhibits, Show Correct Answer, opens the
          answers to the task and the reasoning behind each. The exam itself has no such link.
        </p>
      </>
    ),
  },
  {
    title: "Exhibits",
    body: (
      <>
        <p>
          The documents a simulation draws on are listed above the task. Select a title to open
          that exhibit in a window of its own; the title turns orange while its window is open.
        </p>
        <ul>
          <li>Drag a window by its title bar to move it.</li>
          <li>Drag any edge or corner to resize it. A long exhibit scrolls inside its window.</li>
          <li>Select a window to bring it in front of the others.</li>
          <li>
            With two or more open, the buttons at the right of the exhibits bar lay them out:
            cascade overlaps them so every title shows, and tile places them side by side.
          </li>
          <li>
            Close a window with the button in its corner, or all of them with close all exhibits.
          </li>
        </ul>
        <p>
          To highlight part of an exhibit, select the text with the mouse and choose Highlight from
          the menu that appears. To remove highlighting, select any part of it and choose Remove
          Highlight; each highlight the selection touches is removed whole.
        </p>
        <p>
          Exhibits belong to their task. They are put away when you go to another task and are as
          you left them, highlighting included, when you come back.
        </p>
      </>
    ),
  },
  {
    title: "Entering Numbers",
    body: (
      <>
        <p>
          Type digits, and a decimal point if the task asks for one. Anything else you type is
          ignored, so 1,250 and $1250 are both read as 1250. Under the box, the formatted response
          shows the number as it will be recorded, rounded as the task requires.
        </p>
        <p>
          For a negative number, type a minus sign first or put the number in parentheses. An
          accepted negative number is shown in parentheses.
        </p>
        <p>
          A zero is a response; an empty cell is not. If the answer is zero, enter 0 rather than
          leaving the cell blank.
        </p>
      </>
    ),
  },
  {
    title: "Document Review",
    body: (
      <>
        <p>
          Some simulations give you a draft to correct. Each passage you may change is underlined
          with dashes and followed by a small tag. Select the passage to see its choices:
        </p>
        <ul>
          <li>[Original text] keeps the passage as it is.</li>
          <li>[Delete Text] removes it from the document.</li>
          <li>Any other choice replaces it.</li>
        </ul>
        <p>
          The document shows your choice at once: the passage turns bold with a check on its tag,
          and a deleted passage is struck through. It is not a response until you select Accept,
          even if you go to another question and come back, so accept each choice before you
          submit. Cancel puts the passage back as it was.
        </p>
        <p>
          Keeping the original is a response like any other. A passage you never open is left
          unanswered, and the simulation then counts as not attempted.
        </p>
      </>
    ),
  },
  {
    title: "Journal Entries",
    body: (
      <>
        <p>
          Each line of the table takes an account, chosen from a list, and an amount in the Debit
          or the Credit column. Use one line for each account and leave the lines you do not need
          empty. The order of the lines does not matter.
        </p>
        <p>
          If the situation calls for no entry, check No Entry Required above the table. Checking it
          clears and locks the table, and you are asked to confirm first if the table already holds
          responses. Uncheck it to prepare an entry after all.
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
          select a row to go to that question. A simulation is listed by the start of its task.
        </p>
      </>
    ),
  },
  {
    title: "Calculator",
    body: (
      <>
        <p>
          Select Calc. to open the calculator. Drag it by its title bar to move it. It closes when
          you move to another question, but keeps its numbers: open it again and the display,
          memory and tape are as you left them. Submitting a testlet closes it and clears it,
          memory and tape included.
        </p>
        <ul>
          <li>
            It works through a calculation in the order you key it, without applying multiplication
            before addition: 2 + 3 × 4 = gives 20.
          </li>
          <li>
            % turns the number on the display into that percentage of the number before the
            operator: 200 + 10 % shows 20, and = then gives 220.
          </li>
          <li>
            Pressing a second operator before entering a number does not replace the first. Press C
            and start again instead.
          </li>
          <li>
            Pressing = again repeats the last operation on the display. A number entered after =
            takes the place of the result: 2 + 3 = 4 = gives 7.
          </li>
          <li>
            CE clears the number on the display, and C the whole calculation. The backspace key
            removes the last digit, of a result too.
          </li>
          <li>
            MS stores the display in memory, M+ and M- add it to or subtract it from memory, MR
            recalls memory, and MC clears it.
          </li>
          <li>
            The tape records each step. Tape shows or hides it, and Clear Tape empties it without
            changing the calculation.
          </li>
          <li>
            After an error, such as dividing by zero, the keys that need a number are greyed out.
            Enter a number, or press C, CE or backspace, to go on.
          </li>
        </ul>
        <p>
          While the calculator is open and selected you can also type: digits, the point, + - * /
          and %, Enter or = for =, and Backspace. Delete clears the display but keeps the operation
          you chose. Close the calculator with its × button or the Calc. button: Escape does not
          close it.
        </p>
        <p>
          Before you use the keypad, check that Num Lock is on. While it is off, the digits do
          nothing and the decimal key works as Delete, as in the exam.
        </p>
        <p>
          To paste a number, click the display first, then press Ctrl+V. Commas are ignored, and
          anything that is not a number shows Paste Error. With the display not selected, Ctrl+V
          does nothing.
        </p>
        <p>
          To copy the number on the display, select it first: click the display and press Ctrl+A,
          or double-click the number (a double-click leaves out a minus sign). Then press Ctrl+C.
          Ctrl+C copies only text you have selected; with nothing selected, it leaves what you
          copied before.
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
          graded. Drag it by its title bar to move it, and by any edge or corner to resize it. It
          stays open as you move between questions, and one workbook serves every task in the
          testlet. Save &amp; Close puts it away with its contents, which stay until you submit the
          testlet: each testlet starts with a blank workbook.
        </p>
        <p>
          As in the exam, some hotkeys have been disabled, F2 and F4 among them. Use the ways
          described here instead.
        </p>
        <ul>
          <li>
            Type into a cell and press Enter. Begin with = for a formula, such as =SUM(B2:B6) or
            =B2*C2. While you type a formula, select cells with the mouse or the arrow keys to add
            them to it.
          </li>
          <li>
            Double-click a cell to edit it. Esc abandons the change. For an absolute reference,
            type the $ signs yourself, as in $B$2.
          </li>
          <li>
            Drag the small square at the corner of the selection to fill neighboring cells, or
            double-click it to fill down beside your data. One cell is copied; two or more cells go
            on as a series, so 1 and 2 are followed by 3 and 4. The button that appears afterwards
            changes that, and Fill on the Home tab fills too.
          </li>
          <li>
            Ctrl+C, Ctrl+X and Ctrl+V copy, cut and paste; Ctrl+Z and Ctrl+Y
            undo and redo. In the AICPA sample test, adding or deleting a sheet cannot be undone
            as it can here, so look through a sheet before you delete it.
          </li>
          <li>
            When you paste from an exhibit, check that everything you selected has come across. If
            anything is missing, select less at a time, and copy a table apart from the text around
            it.
          </li>
          <li>
            The sheet runs from A1 to T200. Ctrl+End and Ctrl+arrow go to the edge of the sheet, not
            to the end of your data, so select a column of numbers with the mouse or Shift+arrow.
          </li>
          <li>
            Home and End go to columns A and T, and Page Up and Page Down move a screen at a time.
            Press one of them, or an arrow, while typing and your entry goes in first. In an
            unfinished formula they pick cells instead.
          </li>
          <li>
            Ctrl+Page Up and Ctrl+Page Down change sheets. Your browser may use them to change its
            own tabs unless it is in full screen (F11). In the AICPA sample test, click a cell
            after changing sheets this way: otherwise the first thing you type is lost.
          </li>
          <li>
            Insert Function, beside the formula bar or on the Formulas tab, lists the functions.
            Choose one, and the Function Arguments dialog asks for each of its arguments.
          </li>
          <li>
            Select cells holding numbers to see their Average, Count and Sum in the status bar at
            the bottom of the window.
          </li>
          <li>
            Drag the border of the selection to move its cells, or hold Ctrl as well to copy them.
            Formulas follow the cells you move. Check where they land: they replace what is there.
          </li>
          <li>
            To total a table, select its numbers together with the empty row below them, the empty
            column beside them, or both, and press Sum: the totals go into the empty cells.
          </li>
          <li>
            Keep a total out of its own range. =SUM(B2:B6) typed in B6 adds itself up again and
            again, 1,000 times, as in the exam. If a total is far too large, check its range first.
          </li>
          <li>
            Merge &amp; Center shows only what the top-left cell holds. The other cells keep their
            values out of sight, and formulas such as SUM still count them. Press it again to see
            them, or clear them before you merge.
          </li>
          <li>
            The tabs along the top hold the commands: Home for formatting, conditional formats,
            table styles and filters; Insert for tables; Formulas for functions and defined names;
            Data for sorting, validation, Text to Columns, grouping and subtotals; View for zoom and
            frozen panes. Right-click a cell, a row or column heading, or a sheet tab for more.
          </li>
          <li>
            In a cell that already shows a percentage, type 5.5 for 5.5%: the % is added as you
            type, and a second one turns the entry into text. It is not added when you start with a
            decimal point, double-click the cell first or type in the formula bar, so there you type
            the % yourself.
          </li>
          <li>
            Type a negative amount with a minus sign, as in -500. In a cell that already has a
            number format, such as Accounting, (500) stays text: SUM still counts it, but AutoSum
            may leave it out of the range it suggests, and AVERAGE, COUNT, MIN, MAX and SUBTOTAL
            skip it.
          </li>
          <li>
            Leave the heading out of the range you give COUNTIF, SUMIF and the like. A condition
            such as &quot;&gt;0&quot; picks words as well as numbers, so a heading adds one to the
            count.
          </li>
          <li>
            Before you sort, select every column of the data but not its heading row. Sorting moves
            only the cells you select: a heading is sorted in with them, and one cell on its own is
            not sorted unless it is in a table.
          </li>
          <li>
            To name a range, select it, type the name in the box at the left of the formula bar
            and press Enter, or right-click and choose Define Name. Use the name in a formula, as
            in =SUM(Sales). Typing a name you have defined, or a cell such as D7, in that box goes
            there. Name Manager, on the Formulas tab, lists your names.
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
          any question is unanswered, and can jump straight to it.
        </p>
        <p>
          Submitting is final. Once you confirm, you cannot return to the testlet you submitted.
          The calculator, the spreadsheet and Help close, and the next testlet starts with the
          calculator and the spreadsheet cleared.
        </p>
        <p>
          Submitting the last testlet ends the test and returns you to the testbank. To check an
          answer as you go, use Show Correct Answer.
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
