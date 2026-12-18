# Audit: the task-based simulations and the exam screen

- **Scope:** the 300 practice simulations in `app/data/tbs/` (50 a section), their 900 saved Ask AI answers in `ask-ai-answers/`, and the simulation screens of the exam interface.
- **Date:** 2026-12-18.
- **App version:** `9dfe98b` ("Give the spreadsheet its own look (Slate)", #8), run locally with `react-router dev`.
- **Method:**
  - **Content.** One reviewer per section read every simulation and recomputed each keyed amount in Python from the task and exhibits alone. Each keyed option, document review and journal entry was checked against the guidance tested in 2027 (the section's research note and the textbook chapter in `reference`). The reviewers also checked that the exhibits agree with each other, and that the three saved answers agree with the keys and quote the exhibits correctly. Only clear errors were fixed; judgment calls are listed below and left as they are.
  - **Bank.** Scripts measured the whole bank: blueprint areas, skills, kinds of response, where the key falls in each option list, and whether each textbook `reference` exists in the book (cpabear/cpabear, `docs/`).
  - **Screen.** Chromium (Playwright, 1920×1080) opened all 61 simulation practice tests, visited all 300 simulations and opened all 1,123 exhibit windows, watching for page and console errors. The grading code (`simulation/responses.ts`, `simulation/format.ts`) was read against the AICPA's published scoring rules. Every keyed amount was then put through the same parser that reads what a candidate types.

The pixel-level comparison of the screens with the AICPA sample test is in [aicpa-sample-audit.md](aicpa-sample-audit.md) (2026-12-10). It still holds, and this audit does not repeat it.

## Summary

| Area | Verdict |
| --- | --- |
| **Answer keys** | **No wrong key found.** All 2,874 scored responses in the 300 simulations were reworked from the task and exhibits; every amount, option, document revision and journal entry is right under the guidance tested in 2027, and each `why` agrees with its key. One exhibit fact was made more precise (TBS-REG-00047). |
| **Saved Ask AI answers** | Six of the 900 answers, in five simulations, had a slip, all in the prose and none in a result: a broad claim about which facts change which results, a row the exhibit does not have, and two quotations that changed the exhibit's words. All six are fixed, each as a new version of its answer. |
| **Bank structure** | Every area's share of simulations is within its blueprint range except FAR Area III (24% against 25-35%). This PR's new simulations bring it to 27%. Every `reference` resolves to a chapter of the book. Kinds of response and the number of responses per task follow the writing guide. Skills followed the guide too, but a later check against the Blueprint's skill marks showed the guide's rule was wrong (section 4). |
| **Exam screen** | No page or console errors across all 300 simulations and 1,123 exhibits. Grading follows the AICPA's rules (a blank is never right, an untouched document passage is wrong, journal lines are matched in any order). All 1,382 keyed amounts can be typed and scored; a new test keeps it that way. |
| **Exam format** | Faithful screen by screen. The gaps are in how practice tests are put together, not in the screens (see §3.3). |

## 1. Answer keys and explanations

| Section | Simulations | Scored responses | Wrong keys | Simulations whose answers were fixed | Exhibits changed |
| --- | --- | --- | --- | --- | --- |
| FAR | 50 | 461 | 0 | 2 (TBS-FAR-00002, 00024) | 0 |
| AUD | 50 | 518 | 0 | 0 | 0 |
| REG | 50 | 462 | 0 | 1 (TBS-REG-00002) | 1 (TBS-REG-00047) |
| BAR | 50 | 471 | 0 | 0 | 0 |
| ISC | 50 | 483 | 0 | 2 (TBS-ISC-00017, 00049) | 0 |
| TCP | 50 | 479 | 0 | 0 | 0 |
| **All** | **300** | **2,874** | **0** | **5** | **1** |

The reviewers confirmed, among others: the 2026 and OBBBA amounts and rules in REG and TCP (the $40,400 SALT cap and its phase-down, 100% bonus depreciation, §174A, the $15,000,000 exclusion, the 0.5% and 1% charitable floors); GASB 101 and 103 in BAR; SSARS 27, AS 1215 as amended, SAS 143 and the 2024 Uniform Guidance thresholds in AUD; and the SQL results in ISC, run in SQLite against the exhibits' tables.

### Fixes made

| Simulation | What | Was | Now |
| --- | --- | --- | --- |
| TBS-FAR-00002 | Walkthrough and key-facts answers (v2) | "$720,000 × 6% × 10/12 = $36,000, which confirms the split". That is ten months of accrued interest, but the exhibit has nine payments, so it confirms nothing | The exhibit states the interest paid, so there is nothing to compute; the term and rate are not used |
| TBS-FAR-00024 | Key-facts answer (v2) | The December freight "changes every answer except periodic LIFO's ending inventory" | It changes six of the ten amounts, named; the four it leaves alone are named too |
| TBS-REG-00002 | Key-facts answer (v2) | Named a §6695(e) row the penalty table does not have | Names the (a) and (d) rows the table has |
| TBS-REG-00047 | Exhibit | Kittredge's accumulated E&P was one figure with no date, while §1362(d)(3) needs E&P at the close of each of the three years | "$410,000 at the end of each year from 2019 through 2025". The key and the answers are unchanged |
| TBS-ISC-00017 | Key-facts answer (v2) | Quoted the schema note as "can **share** the same number" | "can **carry** the same number", as the note says |
| TBS-ISC-00049 | Key-facts answer (v2) | Put quotation marks around words note 2 does not use | Quotes only the note's own words |

### Concerns left as they are

Each is defensible as written; none changes a key.

- **Group or area codes where a topic code exists.** TBS-REG-00020 (II-E), TBS-TCP-00035 (II-A), TBS-TCP-00039 (III), TBS-AUD-00020, 00045 and 00046, and TBS-BAR-00050 (III-A; III-A-7 fits best). Each spans several topics of its group; practice sets are built by area, which is right in every case.
- **TBS-BAR-00050** covers III-A-6 to III-A-8, which the blueprint tests only at Remembering and Understanding. A simulation is written at Application at least, so it is a little above the blueprint.
- **TBS-AUD-00044.** A sentence of the review report that is not underlined (so not scored) keeps the audit phrase "derived from, and relates directly to, the underlying accounting and other records", which AR-C 90's review wording does not use.
- **TBS-AUD-00001.** The threat from litigation is keyed "None" because the primary action leaves it at an acceptable level (ET 1.290.020); a reviewer might expect "adverse interest".
- **TBS-AUD-00024.** The sampling table's rates differ from the exact binomial by up to 0.1 point; the keys follow the table and no conclusion changes.
- **TBS-TCP-00008.** The 10% additional tax applies the scholarship exception to the distribution in the common way; another reading exists.
- **TBS-TCP-00020.** Book equity of $612,000 does not tie to the $435,000 tax basis of the distributed assets. Nothing uses it, and book and tax amounts can differ.
- **TBS-ISC-00042.** A `why` says a system that started September 1 has "no period of operation to report on by January"; "no meaningful period", as the walkthrough says, is more exact.
- **TBS-FAR-00049.** The walkthrough lists the duty to pay for each tent ordered as a sign of control, and the key-facts answer calls paying "whether or not the customer pays us" a credit risk that decides nothing. Both hold, but they read as if they disagree.
- **Shared journal account lists.** A simulation's entries share one account list, so each entry has more than the guide's "four to eight plausible others" (BAR has up to 14). The guide now says a shared list is fine.
- **Quotations in the saved answers.** A script compared the 1,242 quoted passages in the FAR, AUD, BAR and ISC answers with their simulations. Apart from the two fixed above, the ones that do not match word for word shorten the exhibit without changing its meaning, or quote a table cell as "Label: value".

## 2. The bank

Counts before this PR's new simulations. "Key first or last" is where the keyed option sits in its list; "key longest" counts option lists of three or more whose key is the only longest option.

| Section | Areas (count) | Skills | Responses a task (min / median / max) | Key first / last / middle | Key longest |
| --- | --- | --- | --- | --- | --- |
| FAR | I 19, II 19, III 12 | Application 29, Analysis 21 | 7 / 9 / 12 | 22% / 19% / 59% | 13% |
| AUD | I 8, II 14, III 17, IV 11 | Application 28, Analysis 16, Evaluation 6 | 7 / 10 / 15 | 27% / 14% / 59% | 23% |
| REG | I 7, II 10, III 5, IV 14, V 14 | Application 44, Analysis 6 | 7 / 9 / 11 | 22% / 20% / 57% | 22% |
| BAR | I 22, II 20, III 8 | Application 35, Analysis 15 | 7 / 10 / 11 | 34% / 12% / 54% | 16% |
| ISC | I 20, II 20, III 10 | Application 42, Analysis 8 | 8 / 10 / 12 | 23% / 16% / 62% | 20% |
| TCP | I 16, II 18, III 8, IV 8 | Application 28, Analysis 22 | 8 / 9 / 13 | 37% / 8% / 55% | 29% |

- **Areas.** All within the blueprint's ranges except FAR Area III, at 24% against 25-35%.
- **Kinds of response.** FAR and BAR lean on numbers and journal entries, AUD and ISC on option lists and document review, and REG and TCP on numbers and option lists, as the guide asks. Document reviews mix keep, replace and delete in every section.
- **Key position.** In BAR and TCP the key is first in its list about a third of the time and last less than one time in ten. That comes from lists in a natural order (Increase, Decrease, No effect; Yes, No) more than from writing habit. No change is needed, but new tasks should vary the order where a list has none.
- **Key length.** The key is the only longest option in 13% to 29% of lists, at or below chance for lists of three to five. Length gives nothing away.

## 3. The exam screen

### 3.1 It runs cleanly

Every simulation in every practice test opened, and every exhibit, the answer key included, opened in its window without a page or console error: 61 practice tests, 300 simulations and 1,123 exhibit windows.

### 3.2 Grading

| Rule (AICPA or review course) | The app | Verdict |
| --- | --- | --- |
| Each response is scored on its own, for partial credit | One point a cell, a document passage or a journal entry (`scoreSimulation`) | Matches |
| A document passage left alone is wrong, even when the original is right | A passage scores only when [Original text] is chosen | Matches |
| A blank cell is not "no change" | The guide asks for 0, and a blank never scores | Matches |
| Journal entries are graded on accounts and amounts, not line order | Lines are compared as a set, in any order | Matches |
| Numeric entry: parentheses or a leading minus, at most nine digits, rounded to the cell | `parseEntry` | Matches |

Two findings:

- **A key that cannot be typed would still pass the tests.** The perfect-score test (`perfectResponses`) stores each key exactly as written, but a candidate's entry goes through `parseEntry`, which rounds to the cell's decimals and keeps nine digits. A key of 12.5 in a whole-dollar cell, or a ten-digit amount, would pass `npm test` and never be scored right in the app. None of the 1,382 keyed amounts in the bank has the problem. **Added:** a test in `app/data/tbs/tbs.test.ts`, "key only amounts a candidate can type into the cell", that types each key the way a candidate would and checks the score.
- **A journal entry is one point.** The whole entry must be right. The AICPA does not publish how many points an entry carries, and grading it as one keeps a single slip from costing several points, so this is a reasonable reading. Partial credit by line would make a longer entry worth more.

### 3.3 Format against the 2027 exam

The screens match the exam (see the earlier audit). How the practice tests are made is where the app differs from the exam:

| | 2027 exam | The app | Suggestion |
| --- | --- | --- | --- |
| A section | Five testlets: two of MCQs, then three of TBSs (2 / 3 / 2 TBSs; REG 2 / 3 / 3; ISC 1 / 3 / 2), four hours | Practice tests of one kind: MCQs by area, or up to six TBSs of one area, two a testlet. Only the AUD sample mixes the two. | Add one full-length practice exam a section, made from the banks with the blueprint's counts. Each bank has enough MCQs for one (AUD and ISC need 78 and 82 of their 100). |
| Time for a TBS | Shared across the section. Left over after MCQs at 1.5 minutes each: about 23 minutes a TBS in FAR and BAR, 20 in ISC and TCP, 17 in AUD and REG | A flat 18 minutes (`SECONDS_PER_SIMULATION`) | Use the section's own budget, so FAR and BAR practice is not tighter than the exam and REG not looser. |
| Order of TBSs | Mixed topics within a testlet | A practice set takes an area's simulations in id order, so neighbouring topics come together (the three cash flow tasks in one set) | Shuffle an area's pool, with a fixed seed so a set stays the same, before cutting it into sets. |
| Feedback | None on the exam | Show Correct Answer opens the key and the reasoning; nothing marks which of the candidate's own responses were wrong | Mark each response right or wrong in the answer key, or score a submitted testlet. This is a product decision: the README removed the score screen on purpose. |

## 4. What this PR changes

Content, in `app/data/tbs/` and `ask-ai-answers/`:

- **Audit fixes.** The six saved answers with a slip get new versions (TBS-FAR-00002 and 00024, TBS-REG-00002, TBS-ISC-00017 and 00049), and TBS-REG-00047 states the E&P fact that section 1362(d)(3) needs. A new test types each keyed amount the way a candidate does (section 3.2).
- **120 new simulations, 51 to 70 in each section** (420 in all), each with its three saved answers. A writer built each set of ten, and a second agent reviewed it against the 2027 Blueprints, the standards and law tested in 2027 (tax year 2026, under the One Big Beautiful Bill Act), and the format of real TBSs: every key was recomputed in a script, facts that let a second answer stand were fixed, and option lists were checked for length and position tells in both directions. FAR Area III is now within its range.
- **Blueprint skills.** A later check of every simulation's code and skill against the skill marks in the 2027 Blueprints found 57 of 410 that the Blueprint does not support. The cause was the writing guide's own rule, which defined Analysis by format ("reconciling, reviewing a draft or finding what is wrong") rather than by the Blueprint's tasks. The rule is rewritten in `docs/writing-simulations.md` and `docs/research/tbs-research.md`, and:
  - 18 simulations take the skill their topic lists, and 20 move to the topic whose listed task they test. Their answers were read against the new labels and needed no change.
  - 8 were reworked so that most of their points test an Application task their new code lists (TBS-AUD-00004, 00008 and 00033, TBS-REG-00005, TBS-BAR-00050, TBS-ISC-00001 and 00021, TBS-TCP-00035). Their answers are rewritten as version 2, and each rework was reviewed again.
  - 11 stay at Application on a topic the Blueprint marks Remembering and Understanding only, because no other topic covers their content and the Blueprint's tasks are "not intended to be ... an all-inclusive list". Each is listed with its reason in `app/data/tbs/blueprint-skills.ts`.
  - Three of the new simulations moved to the topic most of their points test (TBS-BAR-00070 to III-B, TBS-REG-00066 to IV-F, TBS-TCP-00068 to II-A-2).
  - **Added:** `app/data/tbs/blueprint-skills.ts`, the skills the Blueprints list for each code (codes and marks only), and two tests in `tbs.test.ts`: every simulation names a code the Blueprint has, at a topic rather than a group that has topics, with a skill that code lists; and every exception is still needed.
- The AUD and TCP research notes are corrected on III-D-1 ("Test of controls and test of details") and II-A-4 (which lists one Application task), and three AUD multiple-choice questions on tests of details move from the group III-D to III-D-1.

The exam screen: the calculator and spreadsheet gaps found in [calculator-spreadsheet-audit.md](calculator-spreadsheet-audit.md) are fixed in this PR; that report lists what changed.

Not changed: the suggestions in section 3.3 (a full-length exam, time budgets, shuffled sets, feedback) are product decisions, left for the owner.
