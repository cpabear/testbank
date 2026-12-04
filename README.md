# CPA Bear Testbank

Practice questions for the CPA Exam, shown in an interface laid out like the
exam's own. A companion to the open-source textbook at
[book.cpabear.com](https://book.cpabear.com/).

This is an independent study tool. It is not affiliated with or endorsed by the
AICPA, NASBA or Prometric, and every question, icon, stylesheet and line of help
text in this repository is original.

## What is here

The question page, for multiple-choice questions:

- the header ribbon with testlet tabs, the countdown, and the tool bar
- question numbers, previous/next arrows and reminder flags
- a four-function **calculator** with memory, a paper tape and keyboard input,
  in a window you can drag
- a scratch **spreadsheet** in a window you can drag and resize: formulas with
  more than 180 functions, number formats, fonts, borders and merged cells, fill and
  sort, several sheets, and a ribbon, formula bar and menus laid out like the
  exam's
- the **Overview** of a testlet (attempted, flagged, current)
- a **Help** window
- the Submit Testlet dialog, which lists skipped and flagged questions
- Show Correct Answer, as on a practice test

Not here yet: task-based simulations, saved progress, accounts. The spreadsheet
leaves out conditional formatting, filters, data validation, text orientation,
named ranges, comments and sheet protection.

The page never asks the browser for full screen.

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # calculator and spreadsheet engines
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
  exam/
    ExamShell.tsx        the question page; owns timer, session and windows
    session.ts           answers, reminders, testlet progress (a reducer)
    exam.css             every style for the exam screen
    components/          ribbon, toolbar, pager, question, windows, dialogs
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

`data/exams.ts` returns whole questions, answer key included, which is fine for
practice mode. A timed mode that should not reveal answers has to grade on the
server instead.
