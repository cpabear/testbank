# Task-based simulations: what they look like, and how to write them

Research notes for anyone, person or agent, writing task-based simulations
(TBSs) for this testbank. Gathered on 2026-12-11 from the sources at the end.
The per-section notes (`far-`, `aud-`, `reg-`, `bar-`, `isc-` and
`tcp-exam-research.md` in this folder) already cover each section's blueprint
areas, groups, skill weights and section assumptions; this note does not
repeat them, so read the section's note before writing for it. Anything marked
*(inferred)* is this note's judgment, not a source's statement.

The two best sources are primary: the AICPA's **retired FAR TBS** and
**retired AUD TBS** (2025-2026), which show every screen, exhibit, option list
and answer of a real Analysis-level simulation, with the AICPA's own
explanations. No AICPA text from them may be copied into the bank.

## 1. Exam-wide facts

### Count, placement and weight

From the 2027 Blueprints (introduction, pages 1-2):

| Section | MCQs | TBSs | TBSs in testlets 3 / 4 / 5 | TBS share of score |
| --- | --- | --- | --- | --- |
| AUD | 78 | 7 | 2 / 3 / 2 | 50% |
| FAR | 50 | 7 | 2 / 3 / 2 | 50% |
| REG | 72 | 8 | 2 / 3 / 3 | 50% |
| BAR | 50 | 7 | 2 / 3 / 2 | 50% |
| ISC | 82 | 6 | 1 / 3 / 2 | 40% |
| TCP | 68 | 7 | 2 / 3 / 2 | 50% |

- Every section has five testlets: two MCQ testlets, then three TBS testlets.
  A submitted testlet cannot be reopened (section notes).
- TBSs are "pre-assigned and are not chosen based on performance" on the MCQ
  testlets (Journal of Accountancy, 2011). NASBA calls them "condensed case
  studies".
- After testlet 3 (the first TBS testlet), a 15-minute break stops the clock
  if the candidate takes it (AICPA FAQ).
- **Scope of one TBS.** In a Q&A the AICPA gave review providers, "Each TBS
  question is focused within an Area" of the section's blueprint and may cover
  more than one topic in that Area. Integration with other sections happens
  but does not rise to a "capstone"; the AICPA's example is an audit TBS on
  inventory that needs basic inventory accounting (AICPA Q&A, republished by
  Surgent; first published 2017, so pre-2024).

### Time

- The AICPA says "The estimated time to complete a TBS is 20 to 30 minutes"
  (retired FAR TBS; the AUD one says "20-30 minutes").
- Review courses budget a little less: Becker suggests about 20 minutes per
  TBS for BAR and 15 to 20 for TCP; FreeFellow, 18 to 20 for FAR.
- *(Inferred)* Write each TBS for 15 to 25 minutes of work by a prepared
  candidate; an Application TBS with one exhibit should be shorter than the
  Analysis-level retired ones.

### Scoring

- Scoring is automated and uses item response theory; MCQ and TBS scaled
  scores are combined with the weights above into a 0-99 score, 75 to pass,
  not curved (AICPA scoring page; AICPA FAQ). Harder items count for more
  (Becker TCP guide; UWorld).
- **Each response is scored.** The AICPA Q&A says live TBSs "have between five
  and 10 scoring opportunities" (sample-test versions are condensed to two to
  four). Becker: "You can also earn partial credit on TBSs, since each
  scenario asks multiple questions." Surgent and FreeFellow say the same.
- Journal entries are graded on amounts matched to the right accounts and on
  whether all accounts are present, not on line order (Gleim).
- A document review passage left unanswered is wrong "even if that portion was
  correct as is": the candidate must choose the keep option (Gleim).
- Wrong answers cost nothing, so candidates are told to answer every cell
  (Gleim; Becker; Surgent).
- **Pretest TBSs.** The AICPA says pretest questions in every exam "may be
  multiple-choice questions or task-based simulations" and are "not part of
  your score calculation" (AICPA FAQ). UWorld says each section has one
  pretest TBS; FreeFellow says "7 simulations in total, 1 of which is a
  pretest" for FAR. Candidates cannot tell which one it is.
- *(Inferred)* With one of seven unscored, a scored TBS is worth roughly 8% of
  the score (50% over 6), about 1% per response if it has eight; IRT
  weighting moves these figures.

## 2. Response formats

The Blueprints-era formats are option list, numeric entry, journal entry and
document review (Gleim, citing the Blueprints). Two older formats are gone:
the 2024 exam has "no longer any Written Communications TBS questions" and "no
more Authoritative Literature, only excerpts in exhibits on TBS questions"
(Becker's 2023 blueprint summary). The 2027 Blueprints still list "applied
research with a focus on reviewing and using excerpts of source materials" in
every section's introduction. Review-course pages that still describe citation
research (Becker's "5 ways", Surgent's "7 mistakes") predate 2024.

| Format | What the candidate does | On the exam | In this interface |
| --- | --- | --- | --- |
| Option list | Opens a cell and picks one option in a dialog headed "Select an option below" (RESET, CANCEL, ACCEPT) | Retired AUD TBS: 9 cells, lists of 5 to about 9 options; one list can serve a whole column | `options` cell, one `why` per cell |
| Numeric entry | Types an amount; the popover shows the formatted response | Retired FAR TBS: 13 cells in an "Adjustment" column of a draft balance sheet. Accepts a leading minus or parentheses, shows negatives in parentheses, at most 9 integer digits (sample-test audit) | `number` cell; a blank answer is not possible, so ask for 0 |
| Journal entry | Picks accounts from a list and types debits and credits; may tick "No Entry Required" | Sample test: Account Name, Debit, Credit, 6 rows (sample-test audit) | `journal` block, or `"none"` |
| Document review (DRS) | Clicks an underlined passage and keeps it ("[Original text]"), deletes it ("[Delete Text]") or picks a revision | "a realistic document and accompanying source materials" (Gleim) | `review` document |
| Research (excerpts) | Reads an excerpt of a standard or regulation in an exhibit and applies it | Blueprints, all sections | Not as citation entry. *(Inferred)* Put the excerpt in an exhibit and ask option-list questions about it |

**How many responses.** Five to ten is typical (AICPA Q&A). The retired FAR
TBS has 13 numeric cells, of which 6 need an amount and 7 stay blank; the
retired AUD TBS has 9 option-list cells across three short tasks. The six
sample TBSs in `app/data/simulations.ts` have 3 to 15 responses. *(Inferred)*
Aim for 6 to 10, and mix formats where natural: Gleim notes numeric entry is
often combined with option lists, and the retired AUD TBS chains three tasks
in one simulation.

**Instructions on screen.** Verbatim wording from the AICPA's materials (the
second to fifth from the retired FAR TBS):

- "Scroll down to complete all parts of this task." (retired FAR TBS; the AUD
  one says "of these tasks").
- "Enter increases as positive whole values and decreases as negative whole
  values. If no adjustment is needed, then leave column D blank."
- "If multiple adjustments affect a single financial statement line item,
  then enter the net amount of the adjustments in column D."
- "Adjustments might not be required in some rows within the draft ..."
- "Amounts in column E and subtotals will calculate automatically."
- "Options may be used once, more than once, or not at all." (retired AUD
  TBS)
- "Review the *Planning Meeting Memo* exhibit above and select the most
  appropriate audit procedure ..." (exhibits are named in italics).

**Adapting to this interface** *(inferred)*: write "If no adjustment is
needed, enter 0" instead of "leave blank"; show computed columns and
subtotals as text cells, not responses; draw charts as tables (the retired AUD
TBS used quarterly line charts); and state the sign convention in a bullet, as
the existing samples do ("Enter an understatement of income as a negative
number, using a leading minus sign").

## 3. Exhibits

**Kinds.** The retired FAR TBS has seven: an email chain (From, To, Sent,
Subject, a reply above the original), a year-end inventory analysis table, an
accounts payable subledger, an accrued expense general ledger detail, two
vendor invoices with a handwritten-style posting stamp ("Posted to: Property,
plant and equipment; Amount Posted ...; Accounting Period ..."), and an
intangible asset summary. The retired AUD TBS has three: a planning meeting
memo with underlined subheads, and two exhibits of quarterly line charts
(sales and days sales in receivables by customer; sales and travel expenses
by salesperson). Gleim lists memos, income statements and press releases;
Becker adds bank statements, invoices, emails and charts. *(Inferred)* Also
fitting: board minutes, contracts and leases, engagement letters, trial
balances, confirmation replies, tax forms and K-1s, SOC reports, system logs
and access listings, and excerpts of standards.

**How many.** Seven (FAR) and three (AUD) in the retired TBSs; "many, but not
all" TBSs have exhibits (Gleim); the app's samples have 0 to 3. *(Inferred)*
Use 2 to 6, and 0 or 1 for a short computation whose facts fit in the task.

**Irrelevant facts are deliberate.** In the retired FAR TBS, the inventory
table gives replacement cost and a normal profit margin, which FIFO's lower
of cost and net realizable value test does not use; the payables subledger
lists January receipts shipped FOB destination, which belong to year 4;
and the accrued expense exhibit shows January accruals that are correct. The
AICPA's walk-through says of the last one that it was "properly accounted
for". The Blueprints' assumption that "all of the information provided in each
question is material" means amounts are not too small to matter, not that
every fact is needed *(inferred)*.

**Layout conventions** (retired TBSs): a heading block of entity, document
name and date ("Blear Co. / Inventory Analysis / As of December 31, year 3");
a note under a table that carries a key fact ("The impact of the inventory
analysis is not reflected in the unadjusted inventory balance"); dates written
"12/31/year 3" in ledgers.

## 4. By section

Weights are the blueprint's (see each section note). Suggested counts for 50
TBSs follow the area weights *(inferred)*; shift a few toward areas with the
most Application and Analysis tasks, since TBSs carry most of those.

### FAR (7 TBSs; areas I 30-40%, II 30-40%, III 25-35%; suggested 18 / 17 / 15)

The retired FAR TBS is I-A-1, Analysis: "Detect, investigate and correct
discrepancies while agreeing the balance sheet amounts to supporting
documentation, including the source data." Area II has the most Analysis
tasks (Blueprints). Good TBSs:

- Adjustments column on a draft balance sheet or income statement from source
  documents (I-A-1, I-A-2; numeric).
- Parts of a statement of cash flows: operating section by the indirect
  method, or classifying items as operating, investing, financing or noncash
  (I-A-5; numeric and option list).
- Consolidation worksheet eliminations and noncontrolling interest for a
  wholly owned or partly owned subsidiary (I-A-6; journal or numeric).
- Not-for-profit: classify contributions and net assets with or without donor
  restrictions; statement of activities lines (I-B, III-C; option list).
- Bank reconciliation and the entries it requires (II-A); receivables
  allowance rollforward; inventory LCNRV and count adjustments (II-C); PP&E
  rollforward with disposals (II-D).
- Lessee lease: classification, initial ROU asset and liability, a year of the
  amortization schedule (III-F; numeric and journal).
- Revenue: the five steps applied to a contract, transaction price allocation
  (III-C); income tax provision with deferred items (III-D); error
  corrections and their effect on two years (III-A).

Scope warning: fund entries, government-wide conversion, budgetary accounting
and interfund activity are **BAR** Area III under the current blueprint; FAR
keeps only measurement focus and basis and the purpose of funds (I-C). Lessor
accounting, business combinations, goodwill impairment and derivatives are
also BAR.

### AUD (7 TBSs; areas I 15-25%, II 25-35%, III 30-40%, IV 10-20%; suggested 10 / 15 / 18 / 7)

AUD is the only section with Evaluation (5-15%). The retired AUD TBS is
III-A-3, Analysis: using "outputs (e.g., reports, visualizations) from audit
data analytic techniques" to find notable items "and identify the appropriate
audit response". Good TBSs:

- **DRS of an auditor's report** for a nonissuer or issuer: opinion type,
  basis paragraph, emphasis-of-matter or other-matter paragraphs, going
  concern section (IV-A: "Determine the appropriate form and content of an
  auditor's report"). Also review, compilation and agreed-upon procedures
  reports (IV-B, IV-C).
- DRS of a workpaper memo: confirmations, inventory observation, or a
  deficiency letter (I-F-2: "Prepare written communication materials" for
  deficiencies).
- Assertions and procedures: match procedures to assertions, or pick the best
  procedure for a risk (II-E, III-D; option list).
- Sampling: sample size from given factors, projected misstatement and the
  allowance for sampling risk, deviation rate against tolerable rate (III-C;
  numeric and option list).
- Substantive analytical procedures: build expectations, compute differences
  against a threshold, conclude (III-D-2).
- Summary of misstatements: classify as factual, judgmental or projected, and
  determine the effect of uncorrected misstatements (III-F).
- Control deficiencies: deficiency, significant deficiency or material
  weakness for each finding (III-F, I-F-2); going concern indicators and
  mitigating plans (III-E-5); SOC 1 Type 1 or Type 2, carve-out, and
  complementary user entity controls (II-C-4).

State "issuer" or "nonissuer" in every scenario whose answer depends on it
(AUD note).

### REG (8 TBSs; areas I 10-20%, II 15-25%, III 5-15%, IV 22-32%, V 23-33%; suggested 7 / 9 / 5 / 15 / 14)

REG's Analysis tasks are all review tasks in Areas III to V: reviewing a
depreciation schedule, a draft Form 1040, Forms 1120-S and 1065, a trial
balance, and "automated diagnostic and validation checks" (REG note). Good
TBSs:

- Draft Form 1040 lines from W-2s, 1099s, a K-1 and receipts: include or
  exclude each item, AGI adjustments, itemized or standard deduction (IV-A to
  IV-C; numeric and option list).
- Basis: gifted, inherited, converted and wash-sale property (III-A); a MACRS
  schedule with errors to correct, §179 and bonus given in the task (III-B).
- Partnership or S corporation: ordinary business income versus separately
  stated items, then the owner's basis rollforward and loss limits (V-C, V-D,
  IV-D).
- C corporation: Schedule M-1 from book income (V-A); state apportionment
  (V-B-2).
- Business law as option lists: agency authority and liability, contract
  formation and remedies, suretyship and UCC Article 9 priority, entity
  choice (Area II). Ethics: Circular 230 and preparer penalties (Area I).

Give indexed amounts in the task. Property dispositions (§1231, recapture,
like-kind exchanges) are TCP, and securities law is not in REG (REG note).

### BAR (7 TBSs; areas I 40-50%, II 35-45%, III 10-20%; suggested 23 / 20 / 7)

Analysis is tested only in Areas I and II; Area III (governments) is
Remembering and Understanding or Application (BAR note). Good TBSs:

- Variance analysis: price and quantity, rate and efficiency, sales price,
  volume and mix variances (I-A-3, Analysis).
- Cost-volume-profit and breakeven, what-if and sensitivity (I-B-1); budgets
  and forecasts from structured data.
- Capital budgeting: NPV, IRR, payback, make, lease or buy, with present value
  factors given (I-B-3).
- Ratio and flux analysis with explanations of variances, non-GAAP measures
  such as EBITDA and free cash flow (I-A-1, I-A-2).
- Technical accounting: business combination entries with goodwill, bargain
  purchase or NCI (II-F); interest rate swap entries in a fair value or cash
  flow hedge (II-H); stock compensation entries (II-D); lessor entries and
  sale-leaseback (II-I); revenue contract review using data outputs (II-C,
  Analysis only).
- Governments: convert governmental fund amounts to the government-wide
  statements (III-B); fund balance and net position components; interfund
  transfers; budgetary entries and encumbrances (III-C).

### ISC (6 TBSs, 40% of the score; areas I 35-45%, II 35-45%, III 15-25%; suggested 20 / 20 / 10)

ISC is 55-65% Remembering and Understanding, so its TBSs mix identification
with application more than other sections do *(inferred)*. Analysis is only
in Areas I and II: finding design deficiencies and operating deviations, often
in a SOC 2 setting (ISC note). Good TBSs:

- Walk-through or test results for IT general controls (access, change
  management, backup): classify each exception as a design deficiency,
  operating deviation or no exception (I-A-4, II-B-3).
- SQL: read a query against given tables and pick its output, or pick the
  clause that answers a request (I-B, Application).
- Backup schedules, RPO and RTO from a business impact analysis (I-A-3).
- Map controls to preventive, detective or corrective, or to trust services
  criteria (II-B-2, Area III).
- Incident response: test a log of events against the response plan (II-D).
- SOC engagements: inclusive or carve-out, CUECs and CSOCs, subsequent events,
  wording of test results with exceptions, report modifications for SOC 1,
  SOC 2 and SOC for Cybersecurity (III-A, III-B; Application at most).

### TCP (7 TBSs; areas I 30-40%, II 30-40%, III 10-20%, IV 10-20%; suggested 17 / 17 / 8 / 8)

About 90% of TCP is Application and Analysis (TCP note). Good TBSs:

- Individual planning: timing of income and deductions, equity compensation,
  kiddie tax, estimated tax safe harbor (I-A); at-risk and passive loss
  allocation, the Analysis task of splitting a loss into suspended and allowed
  amounts (I-B).
- Gift tax: taxable gifts after exclusions, split gifts and marital deduction,
  which property to give (I-C). The blueprint has no estate tax group; the
  estate appears only as context for gift planning.
- C corporations: NOL and capital loss carryovers, distributions and E&P,
  shareholder loans (II-A); S corporation stock and debt basis schedules
  (II-B, Analysis); partner basis, §704(c), distributions and sales of
  interests (II-C, III-D).
- Trusts: DNI and the distribution deduction (II-D); unrelated business
  income of an exempt organization (II-E).
- Entity planning: formation (§351, §721), liquidation, comparing entity
  types, state apportionment for an expansion (III-A to III-D).
- Property: like-kind exchange with boot, involuntary conversion, §1231
  netting with §1245 and §1250 recapture, installment sale, related-party
  losses (IV-A to IV-C).

## 5. Style rules for writing a realistic TBS

1. **Scenario.** Open with the entity, its type, the period and the
   candidate's role: "Your firm is auditing the financial statements of X
   Co., a nonissuer, for the year ended December 31, year 3." The AICPA writes
   relative years in lowercase ("December 31, year 3", "1/4/year 4"), and the
   existing samples follow it. Give dates that matter (issue date, payment
   dates, service periods).
2. **Names.** The AICPA uses short invented names (Blear Co., Midnight, Inc.,
   Bounce, LLP, Home Build Corp.). Use invented names, never real companies.
3. **Facts spread out.** Put the task and its rules in the task text and the
   evidence in exhibits. Every exhibit should feed at least one response, and
   one response may need two exhibits (the retired FAR TBS's payables
   adjustment needs the invoice and the subledger). Add one to three
   irrelevant but plausible facts.
4. **Instructions.** Say what goes in each column, the sign and rounding rule
   ("Enter whole numbers"), what to do when nothing is needed ("enter 0", or
   "check the No Entry Required box"), whether options may be reused, and
   "Scroll down to complete all parts of this task." when it runs long.
5. **Option lists.** Use a shared list for a column when the rows ask the same
   kind of question, with more options than rows. Every distractor should be a
   real mistake: the retired AUD TBS offers a cutoff test, a walkthrough and
   confirmations as ways to test a population's completeness, each a sound
   procedure for some other objective. Keep options parallel in form, and do
   not make the right one the longest.
6. **Numbers.** Each answer must follow from the facts without assumptions
   the task does not state. Use round inputs, give every rate, factor and
   indexed amount, and say how to round. Check that wrong-path answers differ
   from the right one. Some dependency is realistic (the retired FAR TBS's
   retained earnings cell nets four adjustments), but most cells should stand
   alone so one slip costs one point.
7. **DRS.** Underline 5 to 8 passages; include at least one that should be
   kept and, where natural, one that should be deleted; write revisions that
   each reflect a specific misunderstanding.
8. **Explanations.** The AICPA's rationales mark every option "Correct." or
   "Incorrect." with a reason, walk through the steps with the arithmetic, and
   cite the standard ("AU-C 500.A35-.A38", "ASC 330-10-35-1B"). Each `why` in
   this interface covers one cell, so state the rule, show the computation,
   and name the tempting wrong answer and why it fails. Do not open with
   praise.
9. **Skill.** Write at Application or Analysis (AUD may add Evaluation),
   at a skill the section's blueprint lists for the topic you tag, and record
   that topic's code. The skill is the skill of the representative task that
   most of the points test, not something the format decides: a document
   review can be Application (AUD IV-A, "Determine the appropriate form and
   content of an auditor's report"), and both retired TBSs are Analysis
   because their tasks are listed at Analysis (AUD III-A-3, FAR I-A-1). Where
   a group has topics, tag the topic. `app/data/tbs/blueprint-skills.ts`
   holds the skills each code lists, and `npm run check-tbs` checks every
   simulation against it.
10. **Originality.** Do not copy or closely paraphrase the retired TBSs, the
    sample test or review-course items; build new facts that test the same
    skill.

## Sources

Primary (AICPA and NASBA):

- AICPA, *Uniform CPA Examination Blueprints*, effective January 2027
  (introduction and section introductions):
  https://assets.ctfassets.net/rb9cdnjh59cm/71s84dkfo3KEsoLlz4vv6G/c4c2a547b9c16f737b75e5e465031d3c/2609-168676_PA_Pipe_2027_CPAExam_Blueprints_Final.pdf,
  linked from https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam
- AICPA, *Retired task-based simulation from the FAR Section* (2025):
  https://www.aicpa-cima.com/resources/download/retired-task-based-simulation-from-the-far-section-of-the-uniform-cpa
  (PDF: https://assets.ctfassets.net/rb9cdnjh59cm/Sew7bVCEQISr3ZNNxQorn/35cd091f65fdbd6421cbb248e5cf3412/FAR_TBS.pdf;
  NASBA copy: https://nasba.org/wp-content/uploads/2026/05/FAR-TBS.pdf)
- AICPA, *Retired task-based simulation from the AUD Section* (2026):
  https://www.aicpa-cima.com/resources/download/retired-task-based-simulation-from-the-aud-section-of-the-uniform-cpa-examination
  (PDF: https://assets.ctfassets.net/rb9cdnjh59cm/FiGHvi4D2ybMIo8ZKHkUS/b82c88a7f62129adbdc049102c68b86f/AUD_TBS.pdf)
- NASBA, "A look inside retired FAR simulations" (May 2026):
  https://nasba.org/blog/2026/05/15/a-look-inside-retired-far-simulations/
- AICPA, "Learn more about CPA Exam scoring and pass rates":
  https://www.aicpa-cima.com/resources/article/learn-more-about-cpa-exam-scoring-and-pass-rates
- AICPA, CPA Exam FAQ (pretest items, breaks, computer skills):
  https://www.aicpa-cima.com/becomeacpa/cpaexam/forcandidates/faq.html
- AICPA, sample tests:
  https://www.aicpa-cima.com/resources/article/get-familiar-with-the-cpa-exam-by-practicing-with-our-sample-tests
- NASBA, *CPA Exam Candidate Guide* (February 2024):
  https://nasba.org/wp-content/uploads/2024/02/CPA-Exam-Candidate-Guide_02282024.pdf
- Journal of Accountancy, "How the CPA Exam Is Scored" (May 2011; dated, used
  only for pre-assignment and IRT):
  https://www.journalofaccountancy.com/issues/2011/may/20103616.html
- This repository: `agent-outputs/aicpa-sample-audit.md` (the AUD sample
  test's option list, numeric entry, DRS and journal screens, measured
  2026-12-10).

Review courses (secondary; checked against the primary sources where possible):

- AICPA Q&A for review providers, republished by Surgent (2017, updated 2025):
  https://www.surgent.com/blog/demystifying-cpa-exams-task-based-simulation-questions/
- Surgent, "7 mistakes CPA Exam candidates make on simulations" (pre-2024):
  https://www.surgent.com/blog/7-mistakes-cpa-exam-candidates-make-on-simulations/
- Gleim, "CPA task-based simulations":
  https://www.gleim.com/cpa-review/cpa-task-based-simulations/
- Gleim, "Document review simulations":
  https://www.gleim.com/cpa-review/blog/document-review-simulation-cpa/
- Becker, "CPA Evolution: highlights from the final CPA Exam Blueprint" (2023):
  https://www.becker.com/sites/default/files/2023-07/CPA_Evolution_Blueprint_0630.pdf.pdf
- Becker, "5 ways to prepare for task-based simulations":
  https://www.becker.com/blog/accounting/5-ways-to-prepare-for-task-based-simulations
- Becker, complete guides to BAR, TCP and ISC:
  https://www.becker.com/blog/cpa/the-complete-guide-to-the-bar-cpa-exam,
  https://www.becker.com/blog/cpa/the-complete-guide-to-the-tcp-cpa-exam,
  https://www.becker.com/blog/cpa/the-complete-guide-to-the-isc-cpa-exam
- UWorld (formerly Roger and Wiley CPA Review), "How is the CPA Exam scored":
  https://accounting.uworld.com/cpa-review/cpa-exam/scoring/
- UWorld, FAR content and structure:
  https://accounting.uworld.com/cpa-review/cpa-exam/content-structure/far/
- FreeFellow, "CPA FAR task-based simulations 2026" (December 2026):
  https://freefellow.org/blog/cpa-far-task-based-simulations-2026/

Not found: a public NINJA CPA description of TBS format or timing. The AICPA's
interactive sample tests were not read directly for this note; the AUD sample
is covered by the audit file above.
