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
- the **Overview** of a testlet (attempted, flagged, current)
- a **Help** window
- the Submit Testlet dialog, which lists skipped and flagged questions
- Show Correct Answer, as on a practice test

Not here yet: the spreadsheet tool (its button is present and disabled),
task-based simulations, saved progress, accounts.

The page never asks the browser for full screen.

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # calculator engine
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
workers/app.ts           the Worker entry
```

The exam screen is plain React and one plain stylesheet. Only the route file
and two imports in `ExamShell.tsx` know about React Router, so it can move to
another framework without being rewritten.

`data/exams.ts` returns whole questions, answer key included, which is fine for
practice mode. A timed mode that should not reveal answers has to grade on the
server instead.
