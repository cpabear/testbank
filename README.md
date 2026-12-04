# CPA Bear Testbank

Practice questions for the CPA Exam, shown in an interface laid out like the
exam's own. A companion to the open-source textbook at
[book.cpabear.com](https://book.cpabear.com/).

This is an independent study tool. It is not affiliated with or endorsed by the
AICPA, NASBA or Prometric, and every question, icon, stylesheet and line of help
text in this repository is original.

## What is here

The exam screen, for multiple-choice questions and task-based simulations:

- the header ribbon with testlet tabs, the countdown, and the tool bar
- question numbers, previous/next arrows and reminder flags
- **task-based simulations**: the task in a column on the left and a workspace
  beside it, with exhibits that open in windows you can drag, resize, cascade
  and tile. A task is answered through option lists, numeric entry, document
  review (keep, replace or delete marked text) and journal entries
- a four-function **calculator** with memory, a paper tape and keyboard input,
  in a window you can drag
- a scratch **spreadsheet** in a window you can drag and resize: formulas with
  more than 180 functions, number formats, fonts, borders and merged cells, fill and
  sort, several sheets, and a ribbon, formula bar and menus laid out like the
  exam's
- the **Overview** of a testlet (attempted, flagged, current)
- a **Help** window
- the Submit Testlet dialog, which lists skipped and flagged questions
- Show Correct Answer, as on a practice test: for a simulation it opens the
  answers and the reasoning for each as one more exhibit

The sample test has two testlets of multiple-choice questions and three of
simulations, two in each.

Not here yet: saved progress, accounts, highlighting text in an exhibit, and
simulations that are answered with research in the authoritative literature. The
spreadsheet leaves out conditional formatting, filters, data validation, text
orientation, named ranges, comments and sheet protection.

The page never asks the browser for full screen.

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # calculator, spreadsheet and simulation logic, and the sample content
npm run typecheck
npm run build
npm run deploy     # build, then wrangler deploy
```

## Stack

[React Router](https://reactrouter.com/) in framework mode on Cloudflare
Workers, through the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).
`npm run dev` runs the server code inside `workerd`, so bindings behave locally
as they do deployed.

D1 and R2 are not bound yet. To add them, declare `d1_databases` and
`r2_buckets` in `wrangler.jsonc`, run `npm run cf-typegen`, and read them in a
loader or action:

```ts
import { env } from "cloudflare:workers";

export async function loader({ params }: Route.LoaderArgs) {
  const row = await env.DB.prepare("SELECT * FROM exams WHERE id = ?").bind(params.examId).first();
  // ...
}
```

## Layout

```
app/
  routes/exam.tsx        loads an exam and renders <ExamShell>
  routes/home.tsx        list of practice tests
  data/exams.ts          sample questions (the only data source for now)
  data/simulations.ts    sample simulations
  exam/
    ExamShell.tsx        the question page; owns timer, session and windows
    session.ts           answers, responses, reminders, testlet progress (a reducer)
    exam.css             the styles of the exam screen
    components/          ribbon, toolbar, pager, question, windows, dialogs
    simulation/          task-based simulations: types, components, simulation.css,
                         and the logic behind them (number entry, window layout,
                         grading, the answer key) as pure functions, with tests
    calculator/engine.ts the calculator as a pure function, with tests
    spreadsheet/engine/  formulas, functions, formats and the workbook, with tests
    spreadsheet/ui/      the window: ribbon, formula bar, grid, tabs, dialogs
workers/app.ts           the Worker entry
```

The spreadsheet is written for this project and depends on no spreadsheet
library. Its engine is pure functions over an immutable workbook; its window is
loaded only when the Spreadsheet button is first pressed.

The exam screen is plain React and plain stylesheets. Only the route file
and two imports in `ExamShell.tsx` know about React Router, so it can move to
another framework without being rewritten.

A simulation is data, like a question: blocks of prose, response tables,
documents to revise and journal entries, with the answer and its rationale beside
each place a response goes. A candidate's work on one is a flat map from a
response's id to a string, so it can be stored and graded without the page.

`data/exams.ts` returns whole questions, answer key included, which is fine for
practice mode. A timed mode that should not reveal answers has to grade on the
server instead.
