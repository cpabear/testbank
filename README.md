# CPA Bear Testbank

Practice questions for the CPA Exam, shown in an interface laid out like the
exam's own. A companion to the open-source textbook at
[book.cpabear.com](https://book.cpabear.com/).

This is an independent study tool. It is not affiliated with or endorsed by the
AICPA, NASBA or Prometric, and every question, stylesheet and line of help text
in this repository is original. The icons are drawn for this project, except
in the prototype spreadsheet skins, which use open-source icon sets (see
[Spreadsheet skins](#spreadsheet-skins-prototype)).

## What is here

A question bank for each section, written for the 2027 blueprints and tagged by
blueprint area, skill level and textbook chapter. Each area of a section is a
practice test on the home page. Each section has 100 multiple-choice questions
so far.

The exam screen, for multiple-choice questions and task-based simulations:

- the header ribbon with testlet tabs, the countdown, and the tool bar
- question numbers, previous/next arrows and reminder flags
- **task-based simulations**: the task in a column on the left and a workspace
  beside it, with exhibits that open in windows you can drag, resize, cascade
  and tile. A task is answered through option lists, numeric entry, document
  review (keep, replace or delete marked text) and journal entries
- **highlighting** in exhibits: select text and choose Highlight or Remove
  Highlight. Highlights stay while the exhibit is closed or another task is open
- a four-function **calculator** with memory, a paper tape, keyboard input and
  paste (Ctrl+V), in a window you can drag and that opens where it first did
- a scratch **spreadsheet** in a window you can drag and resize, with a ribbon,
  formula bar and menus laid out like the exam's: formulas with more than 380
  functions and defined names, number formats, fonts, borders and merged cells,
  the Format Cells dialog, conditional formatting, filters and tables, sorting,
  data validation, Text to Columns, grouping and subtotals, comments, sheet
  protection, frozen panes and several sheets
- the **Overview** of a testlet (attempted, flagged, current)
- a **Help** window
- the Submit Testlet dialog, which lists skipped questions. Submitting closes
  the tools, and the next testlet starts with the calculator and the
  spreadsheet cleared. There are no break or score screens: submitting the
  last testlet, or running out of time, goes back to the home page
- Show Correct Answer, as on a practice test: for a simulation it opens the
  answers and the reasoning for each as one more exhibit
- windows and dialogs close as the exam's do: with their own buttons, not
  with Escape or a click outside them (only the Submit Testlet dialog closes
  with Escape), and Close Practice Test leaves at once

The AUD sample test has two testlets of multiple-choice questions and three of
simulations, two in each. The question banks hold multiple-choice questions only
so far.

Not here yet: saved progress, accounts, and simulations that are answered with
research in the authoritative literature.

The spreadsheet has nearly every command the sample test's spreadsheet shows.
These are not here:

- Format Table's New Table Style, and Cell Styles' New Cell Style and Manage
  Cell States.
- The cell styles that set a cell type (Color, DateTime, Time, Calculator,
  Month, Slider, OKCancel and Clear), and the Range Template cell type.

A few do less than the sample's:

- The Header Cells dialog sets six properties of a heading, not the full list.
- The Padding tab of Format Cells has no label margins.
- A conditional format on a cell's state knows hover, active, selected and
  read-only.
- Go To Special finds nothing for Current array and Objects, because a sheet
  holds neither.
- A Warning or Information validation alert shows its message and keeps the
  entry; it does not ask whether to continue.
- Subtotal's "Page break between groups" has no effect: nothing prints.
- The Selection pane is always empty. It lists shapes, pictures and charts,
  and no command adds one.

Some things follow the sample even where Excel differs: Fill > Series fills
the same series with Trend ticked or not, and leaves a single cell alone; each
result is kept to 15 significant digits; and a typed mixed number such as
"5 1/2" stays text.

The page never asks the browser for full screen.

## Spreadsheet skins (prototype)

The spreadsheet can be drawn in other looks, to move it further from the exam's
own while keeping every command where it is. A skin changes the icons, the
colors and a few shapes (ribbon tabs, headers, sheet tabs, status bar). It does
not change the layout or what anything does.

- **Classic**: the look above, and still the default.
- **Slate**: [Lucide](https://lucide.dev) icons (ISC), slate ink, a teal accent.
- **Ledger**: [Tabler](https://tabler.io/icons) icons (MIT), navy ink, an indigo
  accent, a light status bar and pill sheet tabs.
- **Honey**: [Phosphor](https://phosphoricons.com) duotone icons (MIT), warm
  brown with honey fills, and a bear drawn for this project in the status bar.

`/preview/spreadsheet` shows the four side by side, each a working spreadsheet.
To try one on the exam screen, add `?skin=slate`, `ledger` or `honey` to an exam
URL, for example `/exam/aud-sample?skin=honey`. Each skin is a separate chunk,
loaded only when it is asked for.

A skin is an icon map in `spreadsheet/ui/skins/<name>.tsx`, given to the
spreadsheet through `SkinProvider`, and a block of `skins/skins.css` keyed on
`.ss[data-skin="<name>"]`. The dialogs (Format Cells and the rest) keep the
classic look in every skin for now.

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # calculator, spreadsheet and simulation logic, and the question banks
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
  data/exams.ts          the practice tests: a sample, and one per blueprint area
  data/simulations.ts    the sample test's simulations
  data/bank.ts           the format of a section's question bank
  data/build.ts          helpers for writing questions (p, ul, table, choices)
  data/banks.test.ts     checks every bank against its blueprint
  data/<section>/        one bank per section, e.g. data/aud/index.ts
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
    spreadsheet/ui/skins/ the prototype looks, and the page that compares them
workers/app.ts           the Worker entry
docs/research/           what each section tests and how its questions read
```

The spreadsheet is written for this project and depends on no spreadsheet
library. Its engine is pure functions over an immutable workbook; its window is
loaded only when the Spreadsheet button is first pressed.

The exam screen is plain React and plain stylesheets. Only the route file
and two imports in `ExamShell.tsx` know about React Router, so it can move to
another framework without being rewritten.

A simulation is data, like a question: blocks of prose, response tables,
documents to revise and journal entries, with the answer and its rationale beside
each place a response goes. An item is a multiple-choice question unless it is
marked `kind: "tbs"`. A candidate's work on a simulation is a flat map from a
response's id to a string, so it can be stored and graded without the page.

`data/exams.ts` returns whole questions, answer key included, which is fine for
practice mode. A timed mode that should not reveal answers has to grade on the
server instead.

## Question banks

Each section's bank is a folder under `app/data`, named for the section in
lower case. Its `index.ts` exports `bank`: the section's blueprint areas, each
with its weight range and its questions. `exams.ts` finds every bank on its own,
so a new section needs no change there.

Before writing questions for a section, read its notes in `docs/research/`
(for example [docs/research/aud-exam-research.md](docs/research/aud-exam-research.md)):
the blueprint with its area, group and topic codes, which standards are
testable when, the style of the AICPA's released questions, and how the
textbook's chapters map to the blueprint.

`npm test` checks each bank: ids, blueprint codes, skill levels and textbook
paths; four distinct choices with no "all of the above"; each area's share
within its blueprint range; each answer letter used for 18–32% of the keys; and
the key being the longest choice in no more than 40% of questions. To check one
bank only:

```bash
BANK=aud npx vitest run app/data
```
