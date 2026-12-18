# Writing task-based simulations

The bank of task-based simulations (TBSs) lives in `app/data/tbs/<section>/`:
70 for each of the six sections, numbered `TBS-FAR-00001` and so on. They are
practice for the CPA Exam's simulations, outside the textbook, and they run in
this repository's exam screen. `app/data/exams.ts` makes practice sets of them:
for each blueprint area of a section, sets of up to six, two to a testlet.

Read `docs/research/tbs-research.md` first (what real simulations look like,
with sources), then your section's `docs/research/<section>-exam-research.md`
(its blueprint areas and codes), then the six samples in
`app/data/simulations.ts`, which show each kind of response.

## Files

Each file in `app/data/tbs/<section>/` exports `simulations`, an array of
`TbsQuestion` (`app/exam/simulation/types.ts`), built with the shorthands in
`app/data/tbs/build.ts`. `app/data/tbs/bank.ts` finds every file, so a new
file needs no change anywhere else.

```ts
import type { TbsQuestion } from "~/exam/simulation/types";
import { ANY_TIMES, SCROLL, cell, exhibit, grid, head, num, p, picker, table, ul } from "../build";

const CLASS = ["Operating activities", "Investing activities", "Financing activities", "Not reported in the statement"];
const classify = picker(CLASS);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-FAR-00001",
    title: "Statement of cash flows: classifying cash flows",
    blueprint: "I-A-5",
    skill: "Application",
    reference: "/far/financial-statement-presentation/statement-of-cash-flows",
    directions: SCROLL,
    exhibits: [
      exhibit("ledger", "Cash Ledger", table(["Date", "Description", "Amount ($)"], [["Mar. 3", "...", "120,000"]], { align: ["left", "left", "right"] })),
    ],
    body: [
      p("Larkspur Tile Co. ... (the scenario)"),
      p("For each transaction in column A, select in column B ... " + ANY_TIMES),
      grid("classification", [470, 345], [
        [head("Transaction"), head("Classification")],
        [cell("Proceeds from issuing 10-year bonds"), classify("Financing activities", "Borrowing ... (why)")],
      ]),
    ],
  },
];
```

- **ID.** `TBS-<SECTION>-<five digits>`, from the range you were given. Never reuse one.
- **title.** A few words on what the task is about: "Lessee accounting: finance lease schedule". It is not shown on the exam screen; it names the task in lists and for Ask AI.
- **blueprint.** The area, group and topic code from the section's research note, such as `II-B` or `I-A-5`, for the topic that most of the scored responses test. Where the Blueprint has topics under a group, use the topic: a group code is right only for a group with no topics. Practice sets are made by area, so the area must be right.
- **skill.** `Application` or `Analysis` (AUD may use `Evaluation`), and one the Blueprint lists for the code: the skill of the representative task that most of the points test. Simulations test the higher skill levels, so a topic whose tasks are all Remembering and Understanding is not one to write for while another topic covers the content. `app/data/tbs/blueprint-skills.ts` holds the skills each code lists, and `npm run check-tbs` fails on a code it does not have or a skill the code does not list. The few simulations kept on a Remembering and Understanding topic that no other topic covers are listed there, each with its reason, in `SKILL_EXCEPTIONS`.
- **reference.** The textbook chapter that teaches the topic: its path under `/home/user/cpabear/docs`, without the extension, such as `/far/assets/inventory` for `docs/far/assets/inventory.md`. Check that the file exists.
- **directions.** `SCROLL` when the task runs past one screen, as most do.
- **exhibits.** One to five documents the candidate opens beside the task, usually two to four. Each has a short id and a title in title case ("Bank Statement", "Email from Controller").
- **body.** The task from top to bottom: a paragraph or two of scenario, the instructions, then the response areas, with more prose between them where a task has parts.

## Responses

Each scored response is one cell, one document review segment, or one journal entry. A task asks for at least four, and usually five to ten, as on the exam.

- **Option lists** (`pick`, or `picker` for a list that a column shares). Three to twelve options. Wrong options come from real mistakes: the neighboring classification, the rule from a related topic, the wrong period. When a column shares a list, say "An option may be selected once, more than once, or not at all" (`ANY_TIMES`). Options are plain text, without markup.
- **Numbers** (`num`). Keyed to an exact value. The column heading carries the unit, "Amount ($)", and the instructions say how to enter: "Enter whole numbers", "Round to the nearest dollar", and for a value that may be negative, "Enter a decrease (or an overstatement) as a negative number, using a leading minus sign", or "If the item has no effect, enter a zero". Use `decimals(2)` only when the task asks for cents or a rate.
- **Journal entries** (`journal`, `dr`, `cr`). The account list holds every account the entry needs and four to eight plausible others, in alphabetical order. When a task's entries share one list, as they usually do, it holds every account any of them needs, so each entry sees more than eight others; that is fine. Give six lines unless the entry needs more. When no entry is required, the answer is `"none"` and the instructions mention the No Entry Required box. Amounts are positive and debits equal credits. Use one journal block per entry, each after a numbered paragraph that describes the event, as in the sample.
- **Document review** (`review`, `segment`, `rp`, `rul`, `rfields`). A memo, letter, report, policy, or note with six to ten underlined passages. Each has two to four alternatives; the key is an alternative, `"original"` when the passage is already right, or `"delete"` when it does not belong. Mix the three, so that keeping or deleting is right for some. The instructions say: "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text]."

Every response has a `why`: one to three sentences on the rule and the facts that decide it, with the arithmetic for a number ("$48,000 × 9/12 = $36,000"). A journal entry's `why` is a list of such sentences. The candidate sees these only after answering, as the answer key.

## What makes a good simulation

- **A real-looking situation.** A named entity (an original name, never a real company), its kind (for-profit, nonissuer or issuer, nongovernmental not-for-profit, city, county, state), its fiscal year, and the candidate's role. Facts are spread between the task and the exhibits, so the candidate has to find them, and the exhibits look like the documents they stand for: emails and memos with `fields` headers, trial balances and schedules as tables, contracts and minutes as numbered paragraphs.
- **Some facts the task does not use.** One to three plausible facts that change no answer, never a trick.
- **Each response stands on the facts.** A candidate who knows the rule can reach every keyed answer from what the task and exhibits say, without guessing what the writer meant. If two options could be defended, change the facts or the options.
- **Accuracy first.** Base every answer on the authoritative guidance tested in 2027 (the research notes list it) and on the textbook's chapter. Work every amount with a calculation (use Python or the shell, not mental arithmetic), and check that the numbers in the exhibits agree with each other: totals add, schedules roll forward, a trial balance balances. Leave out any rule you cannot confirm.
- **Years.** FAR, AUD, BAR and ISC use relative years, "Year 1" and "Year 2", written with a capital Y, and dates such as "December 31, Year 2". REG and TCP use the tax year 2026 and state in the task or an exhibit every inflation-indexed amount the task needs (standard deduction, bracket, exclusion, limit), so the answer does not depend on a table the candidate is not given. Where the One Big Beautiful Bill Act of 2025 changed a rule (100% bonus depreciation for property acquired after January 19, 2025; the higher SALT cap; the estate and gift exclusion of $15,000,000 in 2026; immediate expensing of domestic research costs; and others), follow the new law, or build the task on rules it did not change.
- **Varied work.** Within a file, use at least three of the four kinds of response, and do not repeat the same task with new numbers. Match the section: FAR leans on numbers and journal entries, AUD on option lists and document review, REG and TCP on numbers and option lists, BAR on numbers and analysis, ISC on option lists and document review of policies, logs and reports.
- **Exam-length.** About 20 to 30 minutes of work for a prepared candidate, the time the AICPA's released simulations suggest.
- **Where the interface differs from the exam.** It has no charts and no search of the authoritative literature: give a chart's data as a table, and put an excerpt of a standard or the Code in an exhibit when a task asks about it. Ask for a zero, not a blank, when an amount is nil, and show totals the candidate does not need to compute as text.

## Text

- Text in the task, exhibits and `why` may use `**bold**`, `*italic*` and `__underline__`. A single asterisk starts italics, so write × for multiplication and ÷ for division, and escape a literal asterisk or a pair of underscores with a backslash (`"\\*"` in a TypeScript string).
- Dollar amounts as `$48,000`; negative amounts in exhibits as `(4,500)`.
- Do not use em dashes or en dashes, arrows, check marks, emoji, the ellipsis character, the Unicode minus sign, curly quotes, decorative bullets, or non-breaking or zero-width spaces. Use commas, colons, parentheses, hyphens for ranges (`10-20%`), and straight quotes. `×`, `÷`, `≥`, `≤`, `§` and `½` are fine. The tests reject the others.
- Sentence case for headings and labels; title case for exhibit titles.

## Checking

```bash
npm run check-tbs -- app/data/tbs/far/far-01.ts
```

It type-checks the file and runs `app/data/tbs/tbs.test.ts` on it alone: ids, metadata, at least four responses, every option and revision keyed to a choice that exists, tables with whole rows, balanced journal entries, an explanation for every response, and no banned characters. It must pass. It cannot check that an answer is right: that is the writer's job, and the Ask AI answers below are a second check.

## Ask AI's answers

Every simulation has Ask AI's answers to three suggested questions (`app/data/tbs/presets.ts`): "Walk me through the solution step by step", "Explain the underlying concepts", and "Which facts in the exhibits matter most?". They are saved in `ask-ai-answers/<section>/<id>.json` (see `ask-ai-answers/README.md`) and checked by `app/data/tbs/answers.test.ts`:

```bash
npm run check-tbs-answers -- app/data/tbs/far/far-01.ts
```

That records each simulation's current hash in its answers file, then checks the answers. A simulation changed later needs its answers read again, and the hash recorded again, or the test fails.
