import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  cr,
  decimals,
  dr,
  exhibit,
  fields,
  grid,
  head,
  journal,
  num,
  ol,
  p,
  pick,
  picker,
  review,
  rp,
  rul,
  rfields,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-AUD-00031: subsequent events ----------------------------------- */

const TREATMENT = [
  "Adjust the financial statements",
  "Disclose in the notes without adjusting",
  "Neither adjust nor disclose",
];
const treatment = picker(TREATMENT);

const subsequentEvents: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00031",
  title: "Subsequent events: recognized and nonrecognized events and dating the report",
  blueprint: "III-H",
  skill: "Application",
  reference: "/aud/completing-the-audit-and-reporting/subsequent-events",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "inquiry",
      "Subsequent Events Inquiry Notes",
      p("**Harrowgate Marine Supply Inc.**\n**Subsequent events review: notes of inquiry and documents examined**"),
      p(
        "Inquiry of Elena Marsh, chief financial officer, on March 6, Year 3, with the documents the engagement team examined to corroborate her answers.",
      ),
      table(
        ["Matter", "Notes"],
        [
          [
            "Bayline Charters",
            "Bayline owed Harrowgate $184,000 at December 31, Year 2, all of it more than 120 days past due; it had missed every payment since August, Year 2. The December 31, Year 2, allowance for credit losses includes $40,000 for this account. Bayline filed for liquidation under Chapter 7 on January 22, Year 3. The trustee's notice to creditors, examined, states that unsecured creditors are expected to receive nothing.",
          ],
          [
            "CX-40 navigation units",
            "Inventory at December 31, Year 2, includes CX-40 units at a cost of $90,000. The manufacturer ended software support for the model in November, Year 2, and Harrowgate stopped offering the units to retail customers then. On February 14, Year 3, Harrowgate sold all of them to a liquidator for $52,000, net of selling costs (invoice and remittance examined).",
          ],
          [
            "Winch lawsuit",
            "A charter operator sued Harrowgate in October, Year 2, for injuries caused by a winch that Harrowgate sold in August, Year 2. At December 31, Year 2, Harrowgate accrued $75,000, its best estimate of the probable loss. See the board minutes for the outcome.",
          ],
          [
            "Equity securities",
            "Harrowgate holds equity securities with a fair value of $340,000 at December 31, Year 2, measured at quoted market prices. After a broad decline in the stock market in February, Year 3, their fair value at March 6, Year 3, was $255,000.",
          ],
          [
            "Line of credit",
            "The $1,500,000 line of credit with Coastline Bank was renewed on January 10, Year 3, on unchanged terms. Nothing was drawn on it at December 31, Year 2.",
          ],
          [
            "Collections",
            "Of the $2,860,000 of receivables at December 31, Year 2, $2,140,000 had been collected by March 6, Year 3, in the ordinary course of business.",
          ],
        ],
        { widths: [170, null] },
      ),
    ),
    exhibit(
      "minutes",
      "Board Minutes Excerpt",
      p("**Harrowgate Marine Supply Inc.**\n**Minutes of the meeting of the board of directors, February 24, Year 3 (excerpt)**"),
      ol(
        "The chief financial officer reported that a storm on February 9, Year 3, destroyed the Port Ellis warehouse and the inventory in it, which had a cost of $610,000. The warehouse was undamaged at December 31, Year 2. A claim has been filed, and the insurer has not yet stated how much of the loss it will pay.",
        "The board ratified the settlement, on February 17, Year 3, of the winch lawsuit brought by a charter operator in October, Year 2. Harrowgate will pay $120,000 on March 15, Year 3.",
        "The board authorized management to begin negotiating the purchase of Lindqvist Sail Loft Inc. No terms have been agreed.",
        "The board approved the operating budget for Year 3.",
      ),
    ),
    exhibit(
      "email",
      "Email From Controller",
      fields(
        ["From:", "Tomas Reyes, Controller, Harrowgate Marine Supply Inc."],
        ["To:", "Audit senior"],
        ["Sent:", "March 16, Year 3"],
        ["Subject:", "Lindqvist acquisition"],
      ),
      p(
        "On March 12, Year 3, we signed an agreement to buy all of the shares of Lindqvist Sail Loft Inc. for $3,100,000 in cash, closing in May. We have added Note 16 to the Year 2 financial statements to describe it. Nothing else in the statements has changed since March 6.",
      ),
      p("Once your team has looked at Note 16, could we have the signed report by March 20?"),
      p("Tomas"),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Harrowgate Marine Supply Inc., a nonissuer that distributes boating equipment, for the year ended December 31, Year 2. The engagement team obtained sufficient appropriate audit evidence on March 6, Year 3, and the auditor's report bears that date. The report has not yet been released. You are completing the review of subsequent events using the exhibits above.",
    ),
    p(
      "**Part 1.** For each event in column A, select in column B how the event should be reflected in Harrowgate's December 31, Year 2, financial statements, and enter in column C the amount by which it changes Harrowgate's income before income taxes for Year 2. Each event is material. " +
        ANY_TIMES,
    ),
    ul(
      "Enter a decrease in income as a negative number, using a leading minus sign.",
      "If the event does not change Year 2 income, enter a zero.",
      "Enter whole numbers, and ignore income taxes.",
    ),
    grid("events", [300, 320, 200], [
      [head("Event"), head("Treatment in the Year 2 financial statements"), head("Change in Year 2 income ($)")],
      [
        cell("Bayline Charters files for liquidation"),
        treatment(
          "Adjust the financial statements",
          "Bayline had been in financial trouble since August, Year 2, so the bankruptcy is evidence about a condition that existed at the balance sheet date. It is a recognized (Type 1) subsequent event, and the allowance for credit losses is adjusted.",
        ),
        num(
          -144000,
          "The trustee expects unsecured creditors to receive nothing, so all $184,000 is uncollectible. The allowance already holds $40,000 for the account: $184,000 - $40,000 = $144,000 of additional credit loss expense, which reduces income.",
        ),
      ],
      [
        cell("Sale of the CX-40 navigation units"),
        treatment(
          "Adjust the financial statements",
          "The units became obsolete when software support ended in November, Year 2, before year end. The February sale shows what they were worth at December 31, so it is a recognized event, and inventory is written down to net realizable value.",
        ),
        num(
          -38000,
          "Inventory is carried at the lower of cost and net realizable value: $90,000 cost - $52,000 net realizable value = a $38,000 write-down, which reduces income.",
        ),
      ],
      [
        cell("Settlement of the winch lawsuit"),
        treatment(
          "Adjust the financial statements",
          "The injury and the lawsuit both existed at December 31, Year 2. A settlement before the statements are issued is better evidence of the liability that existed at year end, so it is a recognized event and the accrual is adjusted to the settlement amount.",
        ),
        num(
          -45000,
          "$120,000 settlement - $75,000 already accrued = $45,000 of additional loss, which reduces income.",
        ),
      ],
      [
        cell("Storm destroys the Port Ellis warehouse"),
        treatment(
          "Disclose in the notes without adjusting",
          "The warehouse and its inventory were intact at December 31, Year 2. The storm is a new condition that arose after the balance sheet date, a nonrecognized (Type 2) event. Harrowgate discloses its nature and an estimate of its financial effect, or states that an estimate cannot be made.",
        ),
        num(
          0,
          "A nonrecognized event is not recorded in Year 2. The $610,000 loss, less whatever the insurer pays, belongs to Year 3, so Year 2 income does not change.",
        ),
      ],
      [
        cell("Decline in the fair value of the equity securities"),
        treatment(
          "Disclose in the notes without adjusting",
          "Equity securities are measured at their fair value on the balance sheet date. A market decline in February, Year 3, reflects new conditions, not better evidence about December 31, so it is a nonrecognized event, disclosed because it is material.",
        ),
        num(
          0,
          "The securities stay at their December 31 fair value of $340,000. The $85,000 decline ($340,000 - $255,000) is not recorded in Year 2, so Year 2 income does not change.",
        ),
      ],
    ]),
    p(
      "**Part 2.** After the report date and before the report was released, the controller sent the email in the exhibits. The engagement team completed its procedures on Note 16 on March 18, Year 3. For each question in column A, select the best answer in column B.",
    ),
    grid("dating", [360, 460], [
      [head("Question"), head("Answer")],
      [
        cell(
          "The engagement partner wants the firm's responsibility for events after March 6, Year 3, to extend only to the Lindqvist acquisition. How should the auditor's report be dated?",
        ),
        pick(
          [
            "March 6, Year 3",
            "March 6, Year 3, except for Note 16, as to which the date is March 12, Year 3",
            "March 6, Year 3, except for Note 16, as to which the date is March 18, Year 3",
            "March 18, Year 3",
          ],
          "March 6, Year 3, except for Note 16, as to which the date is March 18, Year 3",
          "Dual dating keeps the original date for everything except the revised matter, so the firm's added responsibility is limited to Note 16. The later date is the date the team obtained sufficient evidence about Note 16, March 18, not March 12, when the agreement was signed. Leaving the report at March 6 would not cover a note added after that date.",
        ),
      ],
      [
        cell(
          "If the firm instead gives the whole report a single later date, March 18, Year 3, what must the engagement team do before releasing it?",
        ),
        pick(
          [
            "Extend its subsequent events procedures for all matters through March 18, Year 3, and obtain written representations dated March 18, Year 3",
            "Perform procedures on Note 16 only, because its responsibility for other events still ends on March 6, Year 3",
            "Nothing further, because the report has not yet been released",
            "Repeat its substantive procedures on all year-end balances",
          ],
          "Extend its subsequent events procedures for all matters through March 18, Year 3, and obtain written representations dated March 18, Year 3",
          "A single later date extends the auditor's responsibility for all subsequent events through that date. The team brings its subsequent events procedures (inquiry of management, reading minutes and the latest interim statements) forward to March 18 and obtains written representations as of the new report date. It does not reaudit the year-end balances.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00032: going concern ---------------------------------------- */

const PLAN_EVALUATION = [
  "Can be considered in evaluating whether substantial doubt is alleviated",
  "Cannot be considered: not probable that it will be effectively implemented",
  "Cannot be considered: would not mitigate the conditions within the look-ahead period",
];
const evaluatePlan = picker(PLAN_EVALUATION);

const GC_REPORT = [
  "Unmodified opinion, with no added section or paragraph",
  "Unmodified opinion, with a separate section on substantial doubt about going concern",
  "Unmodified opinion, with an emphasis-of-matter paragraph",
  "Qualified opinion",
  "Adverse opinion",
  "Disclaimer of opinion",
];

const goingConcern: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00032",
  title: "Going concern: evaluating management's plans and the effect on the report",
  blueprint: "III-E-5",
  skill: "Evaluation",
  reference: "/aud/completing-the-audit-and-reporting/going-concern",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "financial-data",
      "Selected Financial Information",
      p("**Ostrander Freight Lines Inc.**\n**Selected financial information, years ended December 31**"),
      table(
        ["", "Year 2", "Year 1"],
        [
          ["Revenue", "$38,400,000", "$41,900,000"],
          ["Net loss", "(2,950,000)", "(1,120,000)"],
          ["Net cash used in operating activities", "(1,840,000)", "(410,000)"],
          ["Cash at December 31", "420,000", "1,960,000"],
          ["Working capital (deficit) at December 31", "(3,600,000)", "850,000"],
        ],
        { widths: [null, 160, 160], align: ["left", "right", "right"] },
      ),
      p("Other matters noted by the engagement team:"),
      ul(
        "The $4,800,000 term loan from Pinecrest Bank matures on September 30, Year 3. At December 31, Year 2, Ostrander was in violation of the loan's debt service coverage covenant, and the bank has not waived the violation.",
        "Calloway Home Stores, which provided 28% of Ostrander's Year 2 revenue, ended its contract effective January 31, Year 3.",
        "Diesel prices fell 6% during Year 2.",
        "Ostrander has operated for 41 years and has 212 employees.",
      ),
    ),
    exhibit(
      "memo",
      "Management's Going Concern Memo",
      fields(
        ["To:", "Board of directors; Kessler & Vance LLP"],
        ["From:", "Andrea Holm, Chief Financial Officer"],
        ["Date:", "March 10, Year 3"],
        ["Subject:", "Going concern evaluation and management's plans"],
      ),
      p(
        "Our cash flow forecast for January 1, Year 3, through March 31, Year 4, shows that, before the plans below, Ostrander will be $5,600,000 short of the cash it needs to meet its obligations as they become due, including repayment of the term loan on September 30, Year 3. The forecast includes no cash from any of these plans, and the shortfall is the same $5,600,000 at March 20, Year 4, since nothing falls due in the last 11 days.",
      ),
      ol(
        "**Sell the Dunmore terminal.** The terminal has been idle since Year 1. We expect net proceeds of $2,600,000 at closing on April 15, Year 3.",
        "**Defer new tractors.** We will postpone the purchase of 12 tractors, which the forecast includes at $1,900,000, payable between May and October, Year 3.",
        "**Reduce office staff.** Eliminating 40 office positions will save $700,000 of salaries and benefits, net of severance, between April, Year 3, and January, Year 4.",
        "**Raise new equity.** We plan to raise $3,000,000 from new investors during Year 3.",
        "**Shareholder support.** Our principal shareholder, Ruth Ostrander, has committed to lend us up to $1,500,000 if needed.",
        "**Brokerage software.** We are developing a freight brokerage platform. Development will be finished in December, Year 3, and we project that the platform will generate positive cash flow beginning in Year 5.",
      ),
      p(
        "Together these plans provide far more than the $5,600,000 we need, and we have therefore concluded that substantial doubt does not exist.",
      ),
    ),
    exhibit(
      "evidence",
      "Evidence Obtained on Management's Plans",
      p("**Ostrander Freight Lines Inc.**\n**Engagement team's procedures on management's plans**"),
      table(
        ["Plan", "Evidence obtained"],
        [
          [
            "1. Dunmore terminal",
            "Signed purchase and sale agreement with Harbor Point Logistics, an unrelated company, at a price that yields $2,600,000 net of selling costs. Harbor Point's bank has issued a written commitment to finance the purchase. A title search found no liens on the terminal.",
          ],
          [
            "2. Tractors",
            "Board resolution of March 4, Year 3, cancelling the order; the dealer confirmed the cancellation without penalty. Maintenance records and an independent mechanic's report indicate that the current tractors can stay in service through Year 4.",
          ],
          [
            "3. Office staff",
            "Board resolution of February 20, Year 3. Termination notices were delivered on February 25, Year 3. The team recomputed the savings, net of severance, from payroll records.",
          ],
          [
            "4. New equity",
            "Engagement letter with an investment adviser, dated February 1, Year 3. No investors have been identified, and no term sheets have been received.",
          ],
          [
            "5. Shareholder support",
            "Letter signed by Ruth Ostrander committing to lend up to $1,500,000. Her personal financial statement at December 31, Year 2, shows cash and marketable securities of $150,000. Her other assets are real estate, all of it pledged as security for other loans.",
          ],
          [
            "6. Brokerage software",
            "Project plan and budget approved by the board. The team found nothing that contradicts management's timeline.",
          ],
        ],
        { widths: [170, null] },
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Ostrander Freight Lines Inc., a nonissuer trucking company, for the year ended December 31, Year 2. The financial statements are prepared in accordance with U.S. GAAP and are expected to be available to be issued on March 20, Year 3, the expected date of the auditor's report.",
    ),
    p(
      "The engagement team has concluded that the conditions and events in the exhibits, considered in the aggregate, raise substantial doubt about Ostrander's ability to continue as a going concern. It is now evaluating management's plans.",
    ),
    p(
      "**Part 1.** For each of management's plans in column A, select in column B the engagement team's evaluation of the plan. " +
        ANY_TIMES,
    ),
    grid("plans", [260, 560], [
      [head("Management's plan"), head("Evaluation")],
      [
        cell("1. Sell the Dunmore terminal"),
        evaluatePlan(
          "Can be considered in evaluating whether substantial doubt is alleviated",
          "A signed agreement with an unrelated buyer that has committed financing, and clear title, make it probable that the sale will close in April, Year 3, well within the look-ahead period, and that it will provide $2,600,000.",
        ),
      ],
      [
        cell("2. Defer the purchase of 12 tractors"),
        evaluatePlan(
          "Can be considered in evaluating whether substantial doubt is alleviated",
          "The order has been cancelled without penalty, and the mechanic's report and maintenance records support running the current fleet through Year 4. Keeping the $1,900,000 is within management's control and is probable.",
        ),
      ],
      [
        cell("3. Reduce office staff by 40 positions"),
        evaluatePlan(
          "Can be considered in evaluating whether substantial doubt is alleviated",
          "The reduction was approved and the notices have been delivered, and the team recomputed the $700,000 of savings from payroll records. The savings fall between April, Year 3, and January, Year 4, inside the look-ahead period.",
        ),
      ],
      [
        cell("4. Raise $3,000,000 of new equity"),
        evaluatePlan(
          "Cannot be considered: not probable that it will be effectively implemented",
          "An adviser has been engaged, but no investor has been identified and no term sheet received. An equity raise that is still hypothetical is not probable of being effectively implemented.",
        ),
      ],
      [
        cell("5. Loan of up to $1,500,000 from the principal shareholder"),
        evaluatePlan(
          "Cannot be considered: not probable that it will be effectively implemented",
          "Support from an owner counts only if the owner both intends and is able to provide it. The signed letter shows intent, but $150,000 of liquid assets, with all other assets pledged, does not show the ability to lend $1,500,000.",
        ),
      ],
      [
        cell("6. Develop the freight brokerage platform"),
        evaluatePlan(
          "Cannot be considered: would not mitigate the conditions within the look-ahead period",
          "Even if the platform is finished on schedule, its positive cash flow is projected to begin in Year 5, after the look-ahead period ends on March 20, Year 4. It does nothing for the obligations that come due within that period, including the term loan.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, give the answer in column B. Enter amounts as whole numbers."),
    grid("conclusion", [400, 420], [
      [head("Question"), head("Answer")],
      [
        cell("On what date does the look-ahead period for evaluating Ostrander's ability to continue as a going concern end?"),
        pick(
          ["September 30, Year 3", "December 31, Year 3", "March 20, Year 4", "March 31, Year 4"],
          "March 20, Year 4",
          "For a nonissuer under U.S. GAAP, the period is one year after the date the financial statements are issued or available to be issued: March 20, Year 3, plus one year. December 31, Year 3 (one year after the balance sheet date) is the period PCAOB standards use for issuers, and March 31, Year 4, is only the end of management's forecast.",
        ),
      ],
      [
        cell("What total amount ($) of cash will the plans that the team can consider provide or save within the look-ahead period?"),
        num(
          5200000,
          "Only plans 1, 2 and 3 count: $2,600,000 terminal proceeds + $1,900,000 of tractor purchases avoided + $700,000 of salary savings = $5,200,000. Management's total of $9,700,000 wrongly includes the equity raise and the shareholder loan.",
        ),
      ],
      [
        cell("What should the engagement team conclude?"),
        pick(
          [
            "Substantial doubt does not exist",
            "Substantial doubt is alleviated by management's plans",
            "Substantial doubt remains after considering management's plans",
          ],
          "Substantial doubt remains after considering management's plans",
          "The plans that can be considered provide $5,200,000, which is $400,000 less than the $5,600,000 shortfall. It is not probable that the plans will mitigate the conditions within the look-ahead period, so substantial doubt is not alleviated, whatever management's memo concludes.",
        ),
      ],
      [
        cell(
          "Note 1 describes the conditions, management's evaluation of them and its plans, and states that there is substantial doubt about Ostrander's ability to continue as a going concern within one year after the date the financial statements are available to be issued. How should the auditor report?",
        ),
        pick(
          GC_REPORT,
          "Unmodified opinion, with a separate section on substantial doubt about going concern",
          "When substantial doubt remains and the disclosure is adequate, the opinion is not modified. AU-C 570 requires a separate section headed Substantial Doubt About the Entity's Ability to Continue as a Going Concern, using those terms. An emphasis-of-matter paragraph is no longer the place for it.",
        ),
      ],
      [
        cell(
          "Suppose instead that management refuses to state in Note 1 that substantial doubt exists, and the team judges the effect of the omission to be material but not pervasive. How should the auditor report?",
        ),
        pick(
          GC_REPORT,
          "Qualified opinion",
          "Inadequate going concern disclosure is a departure from U.S. GAAP. A material departure that is not pervasive calls for a qualified opinion (adverse if pervasive). A going concern section cannot make up for a disclosure that the notes leave out.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00033: written representations and the auditor's report ------- */

const REPRESENTATION_EFFECT = [
  "Unmodified opinion, with the letter dated as of the report date",
  "Qualified opinion, because the statements are materially misstated",
  "Qualified opinion, because of an inability to obtain evidence",
  "Adverse opinion, because the representations are not reliable",
  "Disclaimer of opinion, or withdrawal from the engagement",
  "Unmodified opinion, with an emphasis-of-matter paragraph",
  "Qualified opinion, because management's integrity is in serious doubt",
];
const representationEffect = picker(REPRESENTATION_EFFECT);

const representationLetter: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00033",
  title: "Written representations: problems with the letter and their effect on the auditor's report",
  blueprint: "IV-A",
  skill: "Application",
  reference: "/aud/completing-the-audit-and-reporting/written-representations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "partner-email",
      "Email From Engagement Partner",
      fields(
        ["From:", "Celia Lark, Engagement Partner, Lark & Pruett LLP"],
        ["To:", "Audit senior"],
        ["Sent:", "March 9, Year 3"],
        ["Subject:", "Fenwick representation letter"],
      ),
      p(
        "Morgan Lyle, Fenwick's controller, has sent the draft representation letter below. Please review it before it goes to management for signature, and think through how problems with the letter would affect our report. Some facts you will need:",
      ),
      ul(
        "Our report covers Fenwick's comparative financial statements as of and for the years ended December 31, Year 2 and Year 1; we audited both years. Fieldwork on site ended February 27, Year 3. We expect to date the report March 12, Year 3, and to release it to Fenwick on March 19, Year 3.",
        "Dana Whitcombe, chief executive officer, and Ravi Okafor, chief financial officer, are responsible for the financial statements.",
        "We agreed with management that, for the letter, items over $50,000 are material, along with smaller items whose omission or misstatement would influence users.",
        "Management declined to correct the three misstatements on the attached summary. It says item 3 is not a misstatement because its warranty estimate is reasonable. We disagree, and the item stays on the summary.",
        "Fenwick holds corporate bonds that it classifies as held to maturity and carries at amortized cost of $1,240,000. Their fair value at December 31, Year 2, was $860,000. We will ask management to represent that it intends to hold the bonds to maturity and is able to do so.",
        "Fenwick leases its laboratory from a partnership owned by Dana Whitcombe. The lease is disclosed in Note 9, and we found no other related parties.",
        "Our letter of audit inquiry went to Kerr Abbott LLP, Fenwick's outside counsel, on February 16; we expect the reply by March 10.",
      ),
    ),
    exhibit(
      "summary",
      "Summary of Uncorrected Misstatements",
      p("**Fenwick Dental Laboratories Inc.**\n**Summary of uncorrected misstatements, December 31, Year 2**"),
      p("Materiality for the financial statements as a whole: $310,000."),
      table(
        ["No.", "Description", "Type", "Effect on pretax income"],
        [
          ["1", "Accrued vacation pay understated", "Factual", "Overstated $22,000"],
          ["2", "Insurance premium for Year 3 recorded as Year 2 expense", "Factual", "Understated $14,500"],
          ["3", "Warranty liability understated (management disagrees)", "Judgmental", "Overstated $38,000"],
          ["", "**Net effect**", "", "**Overstated $45,500**"],
        ],
        { widths: [50, null, 110, 180], align: ["left", "left", "left", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Your firm, Lark & Pruett LLP, is auditing the financial statements of Fenwick Dental Laboratories Inc., a nonissuer, for the year ended December 31, Year 2. The engagement partner has asked you to review the controller's draft management representation letter and to work out how problems with the representations would affect the firm's report.",
    ),
    p(
      "**Part 1.** Review the draft letter against the facts in the exhibits. To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "letter",
      rfields(["Letterhead:", "Fenwick Dental Laboratories Inc."], ["Status:", "DRAFT prepared by the controller"]),
      rp("March 12, Year 3"),
      rp("Lark & Pruett LLP"),
      rp(
        "This representation letter is provided in connection with your audit of the financial statements of Fenwick Dental Laboratories Inc., ",
        segment(
          "periods",
          "which comprise the balance sheet as of December 31, Year 2, and the related statements of income, changes in stockholders' equity, and cash flows for the year then ended",
          [
            "which comprise the balance sheets as of December 31, Year 2 and Year 1, and the related statements of income, changes in stockholders' equity, and cash flows for the years then ended",
            "which comprise the balance sheet as of December 31, Year 2, and the related statements for the year then ended, and the interim period from January 1, Year 3, through the date of this letter",
          ],
          "which comprise the balance sheets as of December 31, Year 2 and Year 1, and the related statements of income, changes in stockholders' equity, and cash flows for the years then ended",
          "The representations cover all the financial statements and periods referred to in the auditor's report. The report covers the comparative Year 2 and Year 1 statements, both audited by the firm, so the letter must cover both years. Interim periods after year end are not part of the statements reported on.",
        ),
        ", and the related notes, for the purpose of expressing an opinion on whether the financial statements are presented fairly, in all material respects, in accordance with accounting principles generally accepted in the United States of America (U.S. GAAP).",
      ),
      rp(
        "Certain representations in this letter are described as being limited to matters that are material. For this purpose, an item is material if it exceeds $50,000, or if, regardless of its size, it involves an omission or misstatement that would probably change or influence the judgment of a reasonable person relying on the financial statements.",
      ),
      rp(
        "We confirm, ",
        segment(
          "knowledge",
          "to the best of our knowledge and belief, having made such inquiries as we considered necessary to inform ourselves appropriately,",
          [
            "based solely on the records and schedules the controller prepared for us,",
            "to the best of our knowledge and belief, except for matters handled by the controller, for which we rely entirely on the controller's assurances to us,",
          ],
          "original",
          "Management may give its representations to the best of its knowledge and belief, after making the inquiries it considers necessary, and the auditor may accept that wording from the members of management responsible for the financial statements. Each alternative would carve out matters that management is required to represent on its own responsibility.",
        ),
        " the following representations made to you during your audit.",
      ),
      rul(
        [
          "We have fulfilled our responsibilities, as set out in the terms of the audit engagement letter dated June 2, Year 2, for the preparation and fair presentation of the financial statements in accordance with U.S. GAAP, and for the design, implementation, and maintenance of internal control relevant to their preparation and fair presentation.",
        ],
        [
          "We have provided you with access to all information of which we are aware that is relevant to the preparation and fair presentation of the financial statements, with additional information that you have requested, with unrestricted access to persons within the Company, and with minutes of the meetings of stockholders, directors, and committees of directors held through the date of this letter.",
        ],
        ["All transactions have been recorded in the accounting records and are reflected in the financial statements."],
        [
          segment(
            "fraud",
            "We have no knowledge of any fraud or suspected fraud exceeding $50,000 that involves management or employees who have significant roles in internal control.",
            [
              "We have no knowledge of any fraud or suspected fraud that affects the Company and involves management, employees who have significant roles in internal control, or others where the fraud could have a material effect on the financial statements.",
              "We have no knowledge of any fraud or suspected fraud exceeding $50,000 that affects the Company and involves management, employees who have significant roles in internal control, or others where the fraud could have a material effect on the financial statements.",
              "We have no knowledge of any fraud or suspected fraud that affects the Company and involves management or others where the fraud could have a material effect on the financial statements, which your audit is designed to detect.",
            ],
            "We have no knowledge of any fraud or suspected fraud that affects the Company and involves management, employees who have significant roles in internal control, or others where the fraud could have a material effect on the financial statements.",
            "Materiality may limit many representations, but not those about fraud involving management or employees with significant roles in internal control, which matters to the audit whatever its size. The $50,000 threshold must come out, employees with significant roles in internal control must stay in, and management may not suggest that detecting fraud is the auditor's job.",
          ),
        ],
        [
          segment(
            "misstatements",
            "The attached summary of uncorrected misstatements leaves out the $38,000 warranty item, which we do not consider a misstatement. We believe the effects of the misstatements that remain on the summary are immaterial, individually and in the aggregate, to the financial statements as a whole.",
            [
              "We believe the effects of the uncorrected misstatements summarized in the attached schedule are immaterial, individually and in the aggregate, to the financial statements as a whole. We do not agree that item 3, the $38,000 understatement of the warranty liability, is a misstatement, because we believe our estimate is reasonable.",
              "We believe the effects of the uncorrected misstatements summarized in the attached schedule are immaterial to the financial statements individually, and we have not considered their effect in the aggregate. We do not agree that item 3, the $38,000 understatement of the warranty liability, is a misstatement, because we believe our estimate is reasonable.",
              "We have recorded every adjustment that you proposed, so no uncorrected misstatements remain, and no summary of uncorrected misstatements is attached to this letter.",
            ],
            "We believe the effects of the uncorrected misstatements summarized in the attached schedule are immaterial, individually and in the aggregate, to the financial statements as a whole. We do not agree that item 3, the $38,000 understatement of the warranty liability, is a misstatement, because we believe our estimate is reasonable.",
            "The summary attached to the letter lists every uncorrected misstatement the auditor accumulated, including item 3, which the auditor still considers a misstatement. Management may add its reasons for disagreeing, but it may not drop the item, and it represents that the uncorrected misstatements are immaterial both individually and in the aggregate. Management declined to correct the three items, so the statement that none remain is untrue.",
          ),
        ],
        [
          "We have disclosed to you all known actual or possible litigation and claims whose effects should be considered when preparing the financial statements, and they have been accounted for and disclosed in accordance with U.S. GAAP. ",
          segment(
            "counsel",
            "Because of this representation, you need not send a letter of audit inquiry to our outside legal counsel.",
            [
              "Because of this representation, our outside legal counsel will send its response to us for review before forwarding it to you.",
              "Because of this representation, you need send a letter of audit inquiry only to our in-house counsel.",
            ],
            "delete",
            "Written representations support other audit evidence; they never replace procedures the auditor would otherwise perform. The letter of audit inquiry, answered directly to the auditor, is how the auditor corroborates what management says about litigation, so the sentence is removed and neither alternative can take its place.",
          ),
        ],
        [
          "We have disclosed to you the identity of the Company's related parties and all the related party relationships and transactions of which we are aware, and they have been appropriately accounted for and disclosed in accordance with U.S. GAAP.",
        ],
        [
          "All events after the date of the financial statements for which U.S. GAAP requires adjustment or disclosure have been adjusted or disclosed.",
        ],
      ),
      rp(
        "Signed: ",
        segment(
          "signers",
          "Dana Whitcombe, Chief Executive Officer, and Ravi Okafor, Chief Financial Officer",
          [
            "Morgan Lyle, Controller",
            "Morgan Lyle, Controller, on behalf of the chief executive officer and chief financial officer",
            "The chair of the board of directors, in place of management",
          ],
          "original",
          "Representations come from the members of management with appropriate responsibility for the financial statements and knowledge of the matters, here the chief executive officer and chief financial officer, as the partner's email says, and they sign themselves. The controller who drafted the letter may help prepare it but cannot sign in their place, and the board chair is not the responsible party.",
        ),
      ),
    ),
    p(
      "**Part 2.** Consider each situation in column A on its own, as if it were the only matter still open when the team is ready to date its report on March 12, Year 3. Apart from that matter, the team has obtained sufficient appropriate evidence, and the financial statements are free of material misstatement. Select in column B the effect on the firm's report on the Year 2 and Year 1 financial statements. " +
        ANY_TIMES,
    ),
    grid("situations", [430, 400], [
      [head("Situation"), head("Effect on the auditor's report")],
      [
        cell(
          "1. The CEO and CFO will sign every representation in the letter except two: that they have fulfilled their responsibility for the preparation and fair presentation of the financial statements, and that they have provided all relevant information and access.",
        ),
        representationEffect(
          "Disclaimer of opinion, or withdrawal from the engagement",
          "The representations about management's responsibilities for the financial statements and for providing information and access are the foundation of the audit, and other evidence cannot take their place. When management does not provide them, the possible effects are pervasive, and the auditor disclaims an opinion or withdraws. A qualified opinion is not enough.",
        ),
      ],
      [
        cell(
          "2. The team finds that the CFO prepared false shipping documents to support $180,000 of December, Year 2, sales that the team had questioned. The board decides to take no action, and the CFO will sign the letter, including the representation that management knows of no fraud.",
        ),
        representationEffect(
          "Disclaimer of opinion, or withdrawal from the engagement",
          "A representation contradicted by the evidence, from a CFO who fabricated documents for the auditor and whom the board will not act against, leaves sufficient doubt about management's integrity that the representations about its responsibilities are not reliable. The auditor then disclaims an opinion or withdraws. The $180,000 is below materiality, but the integrity problem, not the amount, decides the matter.",
        ),
      ],
      [
        cell(
          "3. Management will not sign the representation that it intends to hold the corporate bonds to maturity and is able to do so, and gives no reason. The team has no other evidence about management's intent. After discussing the refusal, the team has no other concern about management's integrity or the reliability of its other representations.",
        ),
        representationEffect(
          "Qualified opinion, because of an inability to obtain evidence",
          "A refusal of a representation other than those about management's responsibilities is a scope limitation whose effect the auditor judges. Without evidence of intent, the team cannot support the held-to-maturity classification; at fair value the bonds would be carried at $860,000, $380,000 less than $1,240,000, which exceeds the $310,000 materiality but is confined to one investment. Possible effects that are material but not pervasive call for a qualified opinion. The bonds are not known to be misstated, so the qualification is not for a misstatement.",
        ),
      ],
      [
        cell(
          "4. The CEO and CFO sign the letter, but word the representation on fair presentation to say that the statements are fairly presented in accordance with U.S. GAAP \"except that inventory is carried at standard costs, which exceed actual costs by $420,000.\" The team agrees with the amount, and its effect is confined to inventory and cost of sales.",
        ),
        representationEffect(
          "Qualified opinion, because the statements are materially misstated",
          "A representation modified for a stated departure from GAAP is still a reliable representation, so the rule requiring a disclaimer or withdrawal does not apply. The auditor instead evaluates the departure itself: $420,000 exceeds the $310,000 materiality, and the effect is confined to inventory and cost of sales, so it is material but not pervasive, which calls for a qualified opinion for the misstatement.",
        ),
      ],
      [
        cell(
          "5. The CEO and CFO sign the letter, as revised, on March 11, Year 3, but date it December 31, Year 2, the date of the balance sheet. Both will be in the office through March 13, Year 3.",
        ),
        representationEffect(
          "Unmodified opinion, with the letter dated as of the report date",
          "Written representations are dated as of the date of the auditor's report, so that they reach as far as the auditor's subsequent events procedures. A letter dated December 31, Year 2, leaves a gap of more than two months, so the team obtains a letter dated as of the report date before dating the report. Nothing else is wrong, so the opinion is unmodified.",
        ),
      ],
      [
        cell(
          "6. The CEO and CFO are traveling until March 16, Year 3, and cannot review or sign the final letter before then. On their return they will sign it without changes.",
        ),
        representationEffect(
          "Unmodified opinion, with the letter dated as of the report date",
          "Written representations are necessary evidence, so the report cannot be dated before them. The CEO and CFO cannot even confirm the final letter orally before March 16, so the report is dated when they sign, and the team extends its subsequent events procedures to that date. Nothing else is wrong, so the opinion is unmodified.",
        ),
      ],
    ]),
    p("**Part 3.** For each question in column A, select the best answer in column B."),
    grid("report", [300, 530], [
      [head("Question"), head("Answer")],
      [
        cell("For situation 3, how should the opinion paragraph of the report begin?"),
        pick(
          [
            "\"In our opinion, except for the effects of the matter described in the Basis for Qualified Opinion section of our report, the accompanying financial statements present fairly ...\"",
            "\"In our opinion, except for the possible effects of the matter described in the Basis for Qualified Opinion section of our report, the accompanying financial statements present fairly ...\"",
            "\"In our opinion, subject to management's decision on whether to hold the corporate bonds to maturity, the accompanying financial statements present fairly ...\"",
            "\"We do not express an opinion on the accompanying financial statements. Because of the significance of the matter described in the Basis for Disclaimer of Opinion section of our report, ...\"",
          ],
          "\"In our opinion, except for the possible effects of the matter described in the Basis for Qualified Opinion section of our report, the accompanying financial statements present fairly ...\"",
          "A qualified opinion for a scope limitation refers to the possible effects of the matter, because the auditor does not know whether the bonds are misstated. \"Except for the effects\" is the wording for a known misstatement, as in situation 4. \"Subject to\" wording is not used, and a disclaimer would overstate a limitation that is not pervasive.",
        ),
      ],
      [
        cell("For situation 6, what date should the auditor's report bear?"),
        pick(
          ["February 27, Year 3", "March 12, Year 3", "March 16, Year 3", "March 19, Year 3"],
          "March 16, Year 3",
          "The report cannot be dated before the written representations, which will be dated March 16, Year 3, when the CEO and CFO sign. February 27 is the end of fieldwork, March 12 the date planned before the delay, and March 19 the release date, which comes after the report date.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00034: evaluating misstatements ----------------------------- */

const MISSTATEMENT_TYPE = ["Factual", "Judgmental", "Projected", "Clearly trivial: not accumulated"];
const misstatementType = picker(MISSTATEMENT_TYPE);

const uncorrectedMisstatements: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00034",
  title: "Evaluating misstatements: summary of uncorrected misstatements and a loan covenant",
  blueprint: "III-F",
  skill: "Evaluation",
  reference: "/aud/completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "materiality",
      "Materiality Memo",
      fields(
        ["To:", "Audit file, Larchmont Office Interiors Inc."],
        ["From:", "Audit manager"],
        ["Date:", "February 20, Year 3"],
        ["Subject:", "Materiality for the Year 2 audit"],
      ),
      p(
        "**Planning (September, Year 2).** Materiality was set at 5% of forecast income before income taxes of $5,600,000, or $280,000. Performance materiality was set at 75% of materiality, and the threshold for clearly trivial misstatements at 5% of materiality.",
      ),
      p(
        "**Year-end reassessment.** Income before income taxes for Year 2, before any audit adjustments, is $5,200,000. Applying the same percentages, materiality is revised to $260,000, performance materiality to $195,000, and the clearly trivial threshold to $13,000.",
      ),
      p(
        "**Other considerations.** No uncorrected misstatements from Year 1 affect Year 2. Larchmont's lender, Arden Bank, receives the audited financial statements and tests the covenants in its loan agreement against them.",
      ),
    ),
    exhibit(
      "findings",
      "Misstatements Identified",
      p("**Larchmont Office Interiors Inc.**\n**Misstatements identified in the audit, year ended December 31, Year 2**"),
      table(
        ["No.", "Finding", "Management's response"],
        [
          [
            "1",
            "The search for unrecorded liabilities found a $46,000 invoice for warehouse roof repairs completed on December 19, Year 2. Larchmont recorded the expense when it paid the invoice on January 24, Year 3, and recorded no liability at December 31, Year 2.",
            "Declined to correct",
          ],
          [
            "2",
            "A nonstatistical sample of inventory items found $9,000 of overpricing caused by superseded price lists. Workpaper C-4 projects the overstatement of inventory in the population, including the $9,000 found, at $72,000.",
            "Declined to correct",
          ],
          [
            "3",
            "Larchmont recorded a warranty liability of $180,000. From five years of claims data, the engagement team developed a range of reasonable amounts of $215,000 to $250,000. Claims are paid within 12 months, so the liability is current.",
            "Declined; believes $180,000 is reasonable",
          ],
          [
            "4",
            "The $600,000 note payable to Arden Bank is reported entirely as a long-term liability, although $150,000 of its principal is due on June 30, Year 3.",
            "Declined to correct",
          ],
          ["5", "Office supplies of $4,000 were recorded as prepaid expenses rather than as expense.", "Declined to correct"],
          [
            "6",
            "Freight-in of $58,000 on December receipts of inventory was recorded in January, Year 3.",
            "Corrected on February 3, Year 3",
          ],
        ],
        { widths: [45, null, 200] },
      ),
    ),
    exhibit(
      "covenant",
      "Loan Agreement and Balance Sheet Totals",
      p("**Arden Bank term loan agreement with Larchmont Office Interiors Inc. (excerpt)**"),
      p(
        "Section 7.2, Current ratio. The Borrower shall maintain, as of the last day of each fiscal year, a ratio of current assets to current liabilities of not less than 1.25 to 1.00, computed from the Borrower's audited financial statements. A breach of this covenant is an event of default.",
      ),
      p(
        "**Larchmont balance sheet totals at December 31, Year 2, after the correction management recorded and before the uncorrected misstatements**",
      ),
      table(
        ["", "Amount"],
        [
          ["Current assets", "$4,100,000"],
          ["Current liabilities", "$3,200,000"],
          ["Current ratio", "1.28"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Larchmont Office Interiors Inc., a nonissuer, for the year ended December 31, Year 2. Management has declined to correct most of the misstatements the engagement team identified. You are preparing the summary of uncorrected misstatements and evaluating it, using the exhibits above.",
    ),
    p(
      "**Part 1.** For each finding in column A, select in column B the type of misstatement, and enter in column C the amount by which it misstates Larchmont's Year 2 income before income taxes, as it should be carried to the summary of uncorrected misstatements. " +
        ANY_TIMES,
    ),
    ul(
      "Enter an overstatement of income as a positive number and an understatement as a negative number, using a leading minus sign.",
      "If the finding does not misstate income, or does not belong on the summary, enter a zero.",
      "Enter whole numbers, and ignore income taxes.",
    ),
    grid("summary", [300, 280, 240], [
      [head("Finding"), head("Type of misstatement"), head("Effect on Year 2 income before taxes ($)")],
      [
        cell("1. Unrecorded roof repair"),
        misstatementType(
          "Factual",
          "There is no doubt about this misstatement: the repairs were completed in December, Year 2, and the invoice gives the amount. A liability and an expense for $46,000 belong in Year 2.",
        ),
        num(
          46000,
          "Expense is understated by $46,000, so Year 2 income is overstated by $46,000. Current liabilities are understated by the same amount.",
        ),
      ],
      [
        cell("2. Inventory overpricing"),
        misstatementType(
          "Projected",
          "The amount is the team's best estimate of the misstatement in the whole population, projected from the misstatements found in a sample, so it is a projected misstatement.",
        ),
        num(
          72000,
          "Overstated ending inventory understates cost of goods sold, so income is overstated by the $72,000 projection. The $9,000 found is part of the projection, so carrying $81,000, or only $9,000, would be wrong.",
        ),
      ],
      [
        cell("3. Warranty liability"),
        misstatementType(
          "Judgmental",
          "The difference arises from management's estimate, which falls outside the range of reasonable amounts the team developed. That makes it a judgmental misstatement.",
        ),
        num(
          35000,
          "When an estimate falls outside the range, the misstatement runs to the nearest end of the range: $215,000 - $180,000 = $35,000. The liability is understated, and income overstated, by $35,000.",
        ),
      ],
      [
        cell("4. Current portion of the note payable"),
        misstatementType(
          "Factual",
          "The $150,000 due on June 30, Year 3, is certainly misclassified as long-term. A classification misstatement is still a factual misstatement and goes on the summary.",
        ),
        num(
          0,
          "Moving $150,000 from long-term to current liabilities changes no revenue or expense, so income is not misstated. Its effect is on current liabilities and the current ratio.",
        ),
      ],
      [
        cell("5. Office supplies recorded as prepaid"),
        misstatementType(
          "Clearly trivial: not accumulated",
          "The $4,000 is below the $13,000 clearly trivial threshold set at the year-end reassessment, so it is not accumulated on the summary.",
        ),
        num(
          0,
          "Clearly trivial misstatements are not accumulated, so nothing for this finding is carried to the summary, even though it overstates income by $4,000.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Using your summary and the exhibits, answer each question in column A in column B. Round the current ratio to two decimal places.",
    ),
    grid("evaluation", [400, 420], [
      [head("Question"), head("Answer")],
      [
        cell("What would Larchmont's current ratio at December 31, Year 2, be if every misstatement on the summary were corrected?"),
        num(
          1.17,
          "Current assets: $4,100,000 - $72,000 inventory overstatement = $4,028,000. Current liabilities: $3,200,000 + $46,000 unrecorded payable + $35,000 warranty + $150,000 current portion of the note = $3,431,000. $4,028,000 ÷ $3,431,000 = 1.17. The clearly trivial supplies item is not on the summary, and the freight-in error is already corrected.",
          decimals(2),
        ),
      ],
      [
        cell("What should the engagement team conclude about the uncorrected misstatements?"),
        pick(
          [
            "Not material: their total effect on income is below materiality, and no qualitative factor applies",
            "Material: their total effect on income exceeds performance materiality",
            "Material: correcting them would put Larchmont in breach of its current ratio covenant",
            "Material: the projected misstatement must be evaluated at an upper limit that exceeds materiality",
          ],
          "Material: correcting them would put Larchmont in breach of its current ratio covenant",
          "Their effect on income, $46,000 + $72,000 + $35,000 = $153,000, is below the reassessed materiality of $260,000 and performance materiality of $195,000. But once they are corrected, the current ratio falls from 1.28 to 1.17, below the 1.25 the loan requires. Misstatements that hide a covenant breach are material because of their nature, whatever their size.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00035: litigation, claims and assessments ------------------- */

const LOSS_ACCOUNTING = [
  "Accrue a loss and disclose the matter",
  "Disclose the matter, with no accrual",
  "No accrual or disclosure required",
];
const lossAccounting = picker(LOSS_ACCOUNTING);

const litigation: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00035",
  title: "Litigation, claims and assessments: evaluating a lawyer's response",
  blueprint: "III-E-4",
  skill: "Application",
  reference: "/aud/auditing-specific-accounts-and-transactions/litigation-claims-and-assessments",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "schedule",
      "Management's Schedule of Legal Matters",
      p(
        "**Coldbrook Chemical Distributors Inc.**\n**Pending or threatened litigation, claims and assessments, and unasserted claims, attached to the letter of audit inquiry dated February 10, Year 3**",
      ),
      table(
        ["No.", "Matter", "Management's evaluation", "Accrued at Dec. 31, Year 2"],
        [
          [
            "1",
            "Harlan v. Coldbrook. Product liability suit filed in June, Year 2, by a customer's employee injured by a leaking drum of solvent. Damages sought: $900,000.",
            "Loss probable",
            "$250,000",
          ],
          [
            "2",
            "Tri-County Distributors v. Coldbrook. A former distributor alleges that Coldbrook wrongfully ended its contract in Year 1. Damages sought: $1,200,000.",
            "Loss remote",
            "None",
          ],
          [
            "3",
            "State Department of Labor. Assessment of $180,000 of back wages and penalties for overtime in Years 1 and 2, issued in September, Year 2. Coldbrook has appealed.",
            "Loss reasonably possible",
            "None",
          ],
          [
            "4",
            "Marston Logistics v. Coldbrook. Suit filed on January 12, Year 3, for damage to Marston's truck and cargo in a collision with a Coldbrook delivery vehicle on December 18, Year 2.",
            "Suit arose in Year 3; no Year 2 accrual needed",
            "None",
          ],
          [
            "5",
            "Rhodes v. Coldbrook. A former warehouse supervisor alleges wrongful dismissal. Damages sought: $350,000.",
            "Loss reasonably possible",
            "None",
          ],
          [
            "6",
            "Unasserted claim. On November 2, Year 2, a Coldbrook driver spilled fertilizer concentrate at a customer's farm. No claim has been made, but the customer's insurer has asked for the incident records. Management considers a claim probable of assertion and an unfavorable outcome reasonably possible, with a loss of $150,000 to $300,000.",
            "See description",
            "None",
          ],
        ],
        { widths: [45, null, 150, 120], align: ["left", "left", "left", "right"] },
      ),
    ),
    exhibit(
      "counsel",
      "Response From Outside Counsel",
      fields(
        ["From:", "Whitford & Lane LLP"],
        ["To:", "Halvard & Price LLP"],
        ["Date:", "March 5, Year 3"],
        ["Re:", "Coldbrook Chemical Distributors Inc., letter of audit inquiry of February 10, Year 3"],
      ),
      p(
        "Coldbrook has engaged us to represent it in matters 1 through 6 of its schedule. As agreed with your firm, this response covers only matters to which we have given substantive attention and that involve more than $40,000 each. It is given as of March 5, Year 3.",
      ),
      ol(
        "**Harlan.** Discovery is complete, and trial is set for June, Year 3. In our opinion an unfavorable outcome is probable. We estimate the loss at between $400,000 and $700,000; no amount within that range is a better estimate than any other.",
        "**Tri-County.** The contract allowed either party to end it on 60 days' notice, which Coldbrook gave. We are of the opinion that this action will not result in any liability to the Company.",
        "**Department of Labor.** The appeal will be heard in May, Year 3. An unfavorable outcome is reasonably possible; if the appeal fails, we estimate the loss at between $90,000 and $180,000.",
        "**Marston.** Coldbrook's driver was cited for causing the collision, and the vehicle had not been added to Coldbrook's commercial auto policy, so the insurer has denied coverage. An unfavorable outcome is probable, and we estimate the loss at $150,000.",
        "**Rhodes.** The Company will be able to assert meritorious defenses to this claim.",
        "**Unasserted claim.** We concur with management's evaluation as stated in its schedule.",
      ),
      p(
        "As the Company understands, whenever we conclude in the course of our work that an unasserted possible claim may require disclosure in the financial statements, we advise the Company of that conclusion and consult with it about the disclosure.",
      ),
    ),
    exhibit(
      "legal-expense",
      "Legal Expense Detail",
      p("**Coldbrook Chemical Distributors Inc.**\n**General ledger account 6450, Legal fees, October 1, Year 2, through February 28, Year 3**"),
      table(
        ["Date", "Vendor", "Description", "Amount"],
        [
          ["Oct. 14, Year 2", "Whitford & Lane LLP", "Harlan matter: discovery", "$18,400"],
          ["Nov. 9, Year 2", "Dale Bennett, Attorney", "Review of warehouse lease renewal", "2,250"],
          [
            "Nov. 30, Year 2",
            "Pruitt Environmental Law Group",
            "Notice of violation from the state environmental agency, Riverside facility: advice and response",
            "14,600",
          ],
          ["Dec. 12, Year 2", "Whitford & Lane LLP", "Department of Labor appeal", "9,800"],
          ["Jan. 20, Year 3", "Whitford & Lane LLP", "Marston matter: answer to complaint", "6,200"],
          ["Feb. 18, Year 3", "Pruitt Environmental Law Group", "Riverside facility: meeting with agency staff", "8,900"],
        ],
        { widths: [120, 190, null, 90], align: ["left", "left", "left", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Your firm, Halvard & Price LLP, is auditing the financial statements of Coldbrook Chemical Distributors Inc., a nonissuer, for the year ended December 31, Year 2. The auditor's report is expected to be dated March 9, Year 3, and the financial statements will be issued shortly after. You are evaluating the evidence about litigation, claims and assessments in the exhibits above. Each matter in management's schedule is material to Coldbrook's financial statements.",
    ),
    p(
      "**Part 1.** For each matter in column A, select in column B how Coldbrook should account for it in its December 31, Year 2, financial statements under U.S. GAAP, and enter in column C the liability it should accrue for the matter at that date. Enter whole numbers. If no accrual is required, enter a zero. " +
        ANY_TIMES,
    ),
    grid("matters", [260, 330, 230], [
      [head("Matter"), head("Accounting"), head("Accrual at December 31, Year 2 ($)")],
      [
        cell("1. Harlan v. Coldbrook"),
        lossAccounting(
          "Accrue a loss and disclose the matter",
          "Counsel judges an unfavorable outcome probable and gives a range of loss, so the loss is accrued and the matter disclosed, including the possible loss above the amount accrued.",
        ),
        num(
          400000,
          "When a probable loss is a range and no amount in it is a better estimate, the minimum is accrued: $400,000. Management's $250,000 is below the range, so the accrual is understated by $150,000, and the possible further loss of $700,000 - $400,000 = $300,000 is disclosed.",
        ),
      ],
      [
        cell("2. Tri-County Distributors v. Coldbrook"),
        lossAccounting(
          "No accrual or disclosure required",
          "Counsel's statement that the action will not result in any liability is the clear wording an auditor needs to treat a loss as remote. A remote loss contingency is neither accrued nor disclosed.",
        ),
        num(0, "A remote loss is not accrued. The $1,200,000 sought does not change that."),
      ],
      [
        cell("3. State Department of Labor assessment"),
        lossAccounting(
          "Disclose the matter, with no accrual",
          "An unfavorable outcome is reasonably possible, so the assessment is disclosed with the estimated range of possible loss, $90,000 to $180,000, but nothing is accrued.",
        ),
        num(0, "A reasonably possible loss is disclosed, not accrued, so the accrual is zero."),
      ],
      [
        cell("4. Marston Logistics v. Coldbrook"),
        lossAccounting(
          "Accrue a loss and disclose the matter",
          "The collision that caused the claim happened on December 18, Year 2, so the liability existed at year end even though the suit was filed in January. Counsel's evaluation, received before the statements are issued, shows that the loss is probable and can be estimated, so it is accrued. Management's view that the matter belongs to Year 3 is wrong.",
        ),
        num(
          150000,
          "Counsel estimates the probable loss at $150,000, and the insurer has denied coverage, so the full $150,000 is accrued.",
        ),
      ],
      [
        cell("6. Unasserted claim: fertilizer spill"),
        lossAccounting(
          "Disclose the matter, with no accrual",
          "An unasserted claim is disclosed when assertion is probable and an unfavorable outcome is at least reasonably possible. The insurer's request for records makes assertion probable, and counsel concurs that the outcome is reasonably possible, so the matter and its $150,000 to $300,000 range are disclosed.",
        ),
        num(0, "With an unfavorable outcome only reasonably possible, nothing is accrued."),
      ],
    ]),
    p("**Part 2.** For each matter in column A, select in column B the engagement team's best response."),
    grid("follow-up", [330, 490], [
      [head("Matter"), head("Engagement team's response")],
      [
        cell("Counsel's response on matter 5, Rhodes v. Coldbrook"),
        pick(
          [
            "Treat a loss as remote, so that the matter need not be disclosed",
            "Ask counsel to clarify its evaluation of the likelihood of an unfavorable outcome, and document the result",
            "Treat the response as a refusal to furnish information, which limits the scope of the audit",
            "Accept management's evaluation that a loss is reasonably possible, with no further work",
          ],
          "Ask counsel to clarify its evaluation of the likelihood of an unfavorable outcome, and document the result",
          "A statement that the Company will be able to assert meritorious defenses says only that its defenses are substantial; it is not an evaluation of the likelihood of loss and does not support treating the matter as remote. The team asks counsel to clarify. If counsel still cannot evaluate the outcome, the matter is an inherent uncertainty whose disclosure the team evaluates, not a scope limitation.",
        ),
      ],
      [
        cell("The invoices from Pruitt Environmental Law Group in the legal expense detail"),
        pick(
          [
            "No action, because Pruitt is not listed in management's schedule",
            "Ask management about the matter, and seek direct communication with Pruitt through a letter of audit inquiry prepared by management",
            "Rely on Whitford & Lane's response, which covers the matters Coldbrook faces",
            "Obtain a written representation from management in place of a letter to Pruitt",
          ],
          "Ask management about the matter, and seek direct communication with Pruitt through a letter of audit inquiry prepared by management",
          "The invoices show that Coldbrook consulted Pruitt about a notice of violation from a state agency, a possible assessment that management's schedule leaves out. The team asks management about it and sends a letter of audit inquiry to Pruitt, which replies directly to the auditor. Whitford & Lane responds only on the matters it handles, and a representation cannot replace the lawyer's corroboration. The lease review by Dale Bennett is not a legal matter that calls for a letter.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00036: single audit, major program determination ------------ */

const PROGRAM_CLASS = [
  "Type A, low risk: not required to be a major program",
  "Type A, not low risk: major program",
  "Type B, high risk: major program",
  "Type B, assessed as not high risk: not required to be a major program",
  "Type B, below the risk assessment threshold: not required to be a major program",
];
const classifyProgram = picker(PROGRAM_CLASS);

const singleAudit: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00036",
  title: "Single audits: Type A and Type B programs and major program determination",
  blueprint: "II-G-4",
  skill: "Application",
  reference: "/aud/attestation-and-review-engagements/uniform-guidance-for-single-audits",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "sefa",
      "Schedule of Expenditures of Federal Awards",
      p(
        "**Ashcombe Community Health Network**\n**Schedule of expenditures of federal awards (draft), year ended June 30, Year 4**",
      ),
      table(
        ["Federal program", "Received", "Expenditures"],
        [
          ["**U.S. Department of Health and Human Services**", "", ""],
          ["Health Center Program", "Direct", "$17,400,000"],
          ["Ryan White HIV/AIDS Program, Part C", "Direct", "2,100,000"],
          ["Telehealth Network Grant Program", "Direct", "520,000"],
          ["Rural Health Care Services Outreach Program", "Direct", "1,250,000"],
          ["Hospital Preparedness Program", "Through the State Department of Health", "4,300,000"],
          ["Immunization Cooperative Agreements", "Through the State Department of Health", "3,700,000"],
          ["Substance Use Block Grant", "Through the State Department of Health", "5,900,000"],
          ["Maternal and Child Health Services Block Grant", "Through the State Department of Health", "300,000"],
          ["Research and development cluster: National Institutes of Health research award", "Direct", "900,000"],
          ["Research and development cluster: Agency for Healthcare Research and Quality research award", "Direct", "700,000"],
          ["**U.S. Department of Agriculture**", "", ""],
          [
            "Special Supplemental Nutrition Program for Women, Infants, and Children (WIC)",
            "Through the State Department of Health",
            "9,800,000",
          ],
          ["**Other agencies**", "", ""],
          ["Eight other programs, none with expenditures over $210,000", "Direct and pass-through", "1,130,000"],
          ["**Total federal awards expended**", "", "**$48,000,000**"],
        ],
        { widths: [null, 230, 140], align: ["left", "left", "right"] },
      ),
    ),
    exhibit(
      "history",
      "Prior Audits and Planning Notes",
      p("**Ashcombe Community Health Network**\n**Single audit planning notes, fiscal year ended June 30, Year 4**"),
      p("Results of prior single audits (fiscal years end on June 30):"),
      table(
        ["Program", "Audited as a major program", "Results of the most recent audit as a major program"],
        [
          ["Health Center Program", "Year 2 and Year 3", "Unmodified opinion; no material weakness; no questioned costs"],
          ["Ryan White Part C", "Year 3", "Unmodified opinion; one significant deficiency in internal control over compliance, not a material weakness; questioned costs of $12,000, less than 1% of expenditures"],
          ["Hospital Preparedness", "Year 3", "Unmodified opinion; no material weakness; questioned costs of $4,000"],
          ["Immunization", "Year 2", "Unmodified opinion; no findings"],
          ["Substance Use Block Grant", "Year 3 (a Type A program that year)", "Qualified opinion; known and likely questioned costs of $398,000 on expenditures of $5,770,000"],
          ["WIC", "Year 1 (not in Year 2 or Year 3)", "Unmodified opinion; no findings"],
          ["Rural Health Outreach", "Year 2", "Unmodified opinion; no findings"],
          ["Telehealth Network Grant and the two research awards", "Never (first awarded in Year 4)", "Not applicable"],
          ["Maternal and Child Health", "Never", "Not applicable"],
        ],
        { widths: [190, 170, null] },
      ),
      p("Other planning notes:"),
      ul(
        "Ashcombe's single audits for the fiscal years ended June 30, Year 2 and Year 3, were submitted on time. Both years had unmodified opinions on the financial statements and on the schedule of expenditures of federal awards in relation to them, no material weaknesses in internal control over financial reporting, and no substantial doubt about going concern.",
        "The engagement team found no changes in personnel or systems, and no other risk factors, that would make any Type A program high risk beyond what the table above shows.",
        "Risk assessments of Type B programs completed by the team: Rural Health Outreach, low risk (no prior findings, stable staff); Telehealth Network Grant, high risk (a new program that passes 60% of its expenditures to three subrecipients new to federal awards).",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is planning the single audit of Ashcombe Community Health Network, a nongovernmental not-for-profit organization, for its fiscal year ended June 30, Year 4. Ashcombe expended $48,000,000 of federal awards in the year, and the Uniform Guidance as revised in 2024 applies. You are identifying the major programs using the schedule and notes in the exhibits above.",
    ),
    p("**Part 1.** Enter the Type A threshold for the year. Enter whole numbers."),
    grid("threshold", [520, 300], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Type A threshold"),
        num(
          1440000,
          "Total federal awards expended of $48,000,000 fall in the tier over $34 million up to $100 million, where the threshold is 3% of total expenditures: $48,000,000 × 3% = $1,440,000. The $1,000,000 minimum applies only when total expenditures are $34 million or less.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each program or cluster in column A, select in column B its classification under the Uniform Guidance's risk-based approach, before the percentage-of-coverage rule is applied. " +
        ANY_TIMES,
    ),
    grid("programs", [300, 520], [
      [head("Program or cluster"), head("Classification")],
      [
        cell("WIC ($9,800,000)"),
        classifyProgram(
          "Type A, not low risk: major program",
          "At $9,800,000 the program is Type A. A Type A program can be low risk only if it was audited as a major program in at least one of the two most recent audit periods (Year 3 and Year 2). WIC was last audited as a major program in Year 1, so it is not low risk and must be audited as a major program.",
        ),
      ],
      [
        cell("Substance Use Block Grant ($5,900,000)"),
        classifyProgram(
          "Type A, not low risk: major program",
          "The program is Type A. In the most recent audit period it received a modified (qualified) opinion and had questioned costs of $398,000 ÷ $5,770,000 = 6.9% of its expenditures, more than 5%. Either finding keeps it from being low risk.",
        ),
      ],
      [
        cell("Ryan White Part C ($2,100,000)"),
        classifyProgram(
          "Type A, low risk: not required to be a major program",
          "$2,100,000 exceeds $1,440,000, so the program is Type A. It was audited as a major program in Year 3 with an unmodified opinion, no material weakness, and questioned costs under 5%. A significant deficiency that is not a material weakness does not disqualify it, and the team found no other risk factors, so it is low risk.",
        ),
      ],
      [
        cell("Research and development cluster ($900,000 and $700,000 awards)"),
        classifyProgram(
          "Type A, not low risk: major program",
          "A cluster counts as one program: $900,000 + $700,000 = $1,600,000, above the $1,440,000 threshold, so the cluster is Type A even though each award alone would be Type B. It has never been audited as a major program, so it cannot be low risk.",
        ),
      ],
      [
        cell("Rural Health Outreach ($1,250,000)"),
        classifyProgram(
          "Type B, assessed as not high risk: not required to be a major program",
          "$1,250,000 is below the $1,440,000 threshold, so the program is Type B; it would be Type A only under the $1,000,000 threshold, which does not apply here. It exceeds 25% of the threshold ($1,440,000 × 25% = $360,000), so it is risk-assessed, and the team assessed it as low risk.",
        ),
      ],
      [
        cell("Telehealth Network Grant ($520,000)"),
        classifyProgram(
          "Type B, high risk: major program",
          "The program is Type B and above $360,000, so it is risk-assessed, and the team assessed it as high risk. With four low-risk Type A programs (Health Center, Hospital Preparedness, Immunization and Ryan White), the auditor need not identify more than one high-risk Type B program, and this is the only one, so it is a major program.",
        ),
      ],
      [
        cell("Maternal and Child Health ($300,000)"),
        classifyProgram(
          "Type B, below the risk assessment threshold: not required to be a major program",
          "The program is Type B, and $300,000 is below $360,000, 25% of the Type A threshold. The auditor is required to assess risk only for Type B programs above that amount.",
        ),
      ],
    ]),
    p("**Part 3.** Apply the percentage-of-coverage rule. Enter whole numbers."),
    grid("coverage", [520, 300], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Minimum total federal awards expended that Ashcombe's major programs must cover"),
        num(
          19200000,
          "Ashcombe is not a low-risk auditee: in Year 3, one of the two preceding audit periods, a Type A program (the Substance Use Block Grant) received a modified opinion and had questioned costs above 5% of its expenditures. Major programs must therefore cover at least 40%, not 20%, of federal awards expended: $48,000,000 × 40% = $19,200,000.",
        ),
      ],
      [
        cell("Minimum additional federal awards expended, beyond the major programs identified in Part 2, that further major programs must cover"),
        num(
          1380000,
          "The major programs from Part 2 total $9,800,000 + $5,900,000 + $1,600,000 + $520,000 = $17,820,000, or 37.1% of $48,000,000. $19,200,000 - $17,820,000 = $1,380,000 more must be covered, for example by also auditing Ryan White Part C ($2,100,000) as a major program.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00037: accounting estimates -------------------------------- */

const ALLOWANCE_ACCOUNTS = [
  "Accounts payable",
  "Accounts receivable",
  "Allowance for credit losses",
  "Cash",
  "Credit loss expense",
  "Retained earnings",
  "Sales returns and allowances",
  "Sales revenue",
  "Unearned revenue",
];

const creditLossEstimate: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00037",
  title: "Accounting estimates: testing the allowance for credit losses with an auditor's range",
  blueprint: "III-E-1",
  skill: "Analysis",
  reference: "/aud/auditing-specific-accounts-and-transactions/auditing-accounting-estimates",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "allowance",
      "Management's Allowance Calculation",
      p("**Penhallow Industrial Supply Inc.**\n**Allowance for credit losses on trade receivables, December 31, Year 4**"),
      table(
        ["Aging category", "Balance", "Loss rate", "Allowance"],
        [
          ["Current", "$3,200,000", "0.4%", "$12,800"],
          ["1-30 days past due", "1,100,000", "2.0%", "22,000"],
          ["31-60 days past due", "420,000", "6.0%", "25,200"],
          ["61-90 days past due", "180,000", "15.0%", "27,000"],
          ["Over 90 days past due", "250,000", "30.0%", "75,000"],
          ["**Total**", "**$5,150,000**", "", "**$162,000**"],
        ],
        { widths: [null, 150, 110, 130], align: ["left", "right", "right", "right"] },
      ),
      p(
        "Management's note: For Year 4 we applied, in each aging category, the lowest annual loss rate of the last three years, because customers are paying more promptly. For Year 3 we applied the three-year average rates.",
      ),
    ),
    exhibit(
      "history",
      "Loss History and Audit Plan",
      p("**Penhallow Industrial Supply Inc.**\n**Engagement team's analysis of credit loss history**"),
      p(
        "Loss rates actually realized on the receivables in each aging category at each year end, computed by the team from write-off records that it tested:",
      ),
      table(
        ["Aging category", "Year 1", "Year 2", "Year 3", "Three-year average", "Highest"],
        [
          ["Current", "0.4%", "0.6%", "0.8%", "0.6%", "0.8%"],
          ["1-30 days past due", "2.0%", "2.5%", "3.0%", "2.5%", "3.0%"],
          ["31-60 days past due", "6.0%", "8.0%", "10.0%", "8.0%", "10.0%"],
          ["61-90 days past due", "15.0%", "20.0%", "25.0%", "20.0%", "25.0%"],
          ["Over 90 days past due", "30.0%", "40.0%", "50.0%", "40.0%", "50.0%"],
        ],
        { widths: [null, 85, 85, 85, 130, 90], align: ["left", "right", "right", "right", "right", "right"] },
      ),
      ul(
        "Receivables more than 90 days past due rose from $140,000 at December 31, Year 3, to $250,000 at December 31, Year 4. Penhallow's main market, commercial construction in its region, slowed during Year 4.",
        "Retrospective review: the Year 3 allowance was $140,000; actual losses on the receivables outstanding at December 31, Year 3, were $196,000.",
      ),
      p(
        "**Audit plan.** The team will develop a range of reasonable amounts for the allowance. Accounts with specific evidence of loss are removed from the aging and provided for individually at the amount not expected to be collected. The low end of the range applies the three-year average loss rates to the rest of the aging; the high end applies the highest annual rates, which the team considers supportable given current conditions.",
      ),
    ),
    exhibit(
      "galloway",
      "Credit File Note",
      fields(
        ["Customer:", "Galloway Builders Inc."],
        ["Prepared by:", "Penhallow credit manager"],
        ["Date:", "February 24, Year 5"],
      ),
      p(
        "Galloway owed us $120,000 at December 31, Year 4, all of it 150 days past due and included in the over-90-days category. Galloway defaulted on its bank loan in November, Year 4, and filed for liquidation under Chapter 7 on February 10, Year 5. The trustee expects no distribution to unsecured creditors. We hold no collateral or guarantee for this account.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Penhallow Industrial Supply Inc., a nonissuer, for the year ended December 31, Year 4. Penhallow estimates its allowance for credit losses on trade receivables by applying loss rates to an aging of its receivables. The engagement team is testing the estimate by developing its own range, following the audit plan in the exhibits. The auditor's report will be dated in March, Year 5.",
    ),
    p(
      "**Part 1.** Using the exhibits, enter the amounts in column B. Enter whole numbers. Enter an understatement of the allowance as a positive number; if the allowance is not misstated, enter a zero.",
    ),
    grid("range", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Low end of the engagement team's range for the allowance at December 31, Year 4"),
        num(
          288300,
          "Galloway is removed from the aging and provided for in full, $120,000. The rest of the aging at three-year average rates: $3,200,000 × 0.6% = $19,200; $1,100,000 × 2.5% = $27,500; $420,000 × 8% = $33,600; $180,000 × 20% = $36,000; ($250,000 - $120,000) × 40% = $52,000; total $168,300. $168,300 + $120,000 = $288,300.",
        ),
      ],
      [
        cell("High end of the engagement team's range for the allowance at December 31, Year 4"),
        num(
          330600,
          "At the highest annual rates: $3,200,000 × 0.8% = $25,600; $1,100,000 × 3% = $33,000; $420,000 × 10% = $42,000; $180,000 × 25% = $45,000; $130,000 × 50% = $65,000; total $210,600. Adding Galloway's $120,000 gives $330,600.",
        ),
      ],
      [
        cell("Amount by which the allowance is misstated"),
        num(
          126300,
          "Management's $162,000 falls below the range, so the misstatement is the difference to the nearest end: $288,300 - $162,000 = $126,300. Measuring to the high end ($168,600) or to the midpoint would overstate it.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("judgments", [330, 490], [
      [head("Question"), head("Answer")],
      [
        cell("How does Galloway's bankruptcy in February, Year 5, bear on the allowance at December 31, Year 4?"),
        pick(
          [
            "It is evidence about a condition that existed at December 31, Year 4, and supports providing for the whole $120,000",
            "It is a new condition that arose in Year 5, so it is disclosed but not reflected in the allowance",
            "It is not relevant, because the allowance is estimated for pools of receivables, not for individual accounts",
            "It shows that management's 30% rate for balances over 90 days past due is reasonable",
          ],
          "It is evidence about a condition that existed at December 31, Year 4, and supports providing for the whole $120,000",
          "Galloway was 150 days past due and in default on its bank loan before year end, so its bankruptcy confirms a condition that existed at December 31. Events up to the date of the auditor's report are evidence about the year-end estimate, and the trustee expects nothing for unsecured creditors.",
        ),
      ],
      [
        cell(
          "Management replaced the three-year average loss rates it used in Year 3 with the lowest annual rates of the last three years. How should the team treat this change?",
        ),
        pick(
          [
            "As an indicator of possible management bias, which the team considers in evaluating the financial statements as a whole",
            "As support for management's estimate, because each rate it used actually occurred in the last three years",
            "As a separate misstatement, added to the one measured against the team's range",
            "As irrelevant, because the team has developed its own range",
          ],
          "As an indicator of possible management bias, which the team considers in evaluating the financial statements as a whole",
          "Changing an assumption in management's favor when circumstances have not improved is an indicator of possible bias. The evidence points the other way: balances over 90 days rose from $140,000 to $250,000, and Year 3 losses of $196,000 exceeded the $140,000 allowance. Indicators of bias are not misstatements in themselves, but the team weighs them in its overall evaluation.",
        ),
      ],
      [
        cell("What type of misstatement is the amount in Part 1?"),
        pick(
          ["Factual", "Judgmental", "Projected"],
          "Judgmental",
          "It arises because management's estimate falls outside the range of reasonable amounts that the team developed, and it is measured to the nearest end of that range. That is a judgmental misstatement, which goes on the summary of misstatements.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Management has agreed to record the adjustment the engagement team proposes for the allowance. Prepare the adjusting journal entry at December 31, Year 4. Ignore income taxes.",
    ),
    ul(
      "To prepare the entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry should be proposed, check the No Entry Required box above the table.",
    ),
    journal(
      "adjustment",
      ALLOWANCE_ACCOUNTS,
      [dr("Credit loss expense", 126300), cr("Allowance for credit losses", 126300)],
      [
        "The allowance is understated by $126,300, the difference between management's $162,000 and the low end of the team's range, $288,300.",
        "Raising the allowance, a contra-asset, is recorded as credit loss expense. Accounts receivable is not credited, because the entry adjusts the estimate of expected losses rather than writing off specific accounts.",
      ],
    ),
  ],
};

/* ---- TBS-AUD-00038: sampling for a test of details ----------------------- */

const SIZE_EFFECT = ["Increase", "Decrease", "No effect"];
const sizeEffect = picker(SIZE_EFFECT);

const inventorySample: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00038",
  title: "Audit sampling for a test of details: sizing and evaluating a nonstatistical sample",
  blueprint: "III-C",
  skill: "Application",
  reference: "/aud/audit-sampling/sampling-for-substantive-tests",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "plan",
      "Inventory Sampling Plan",
      fields(
        ["Client:", "Thistlewood Hardware Distributors Inc."],
        ["Workpaper:", "D-6, Inventory price test"],
        ["Prepared by:", "Audit senior, January 14, Year 3"],
      ),
      ul(
        "**Objective.** Test the pricing of inventory at December 31, Year 2, by agreeing unit costs to vendor invoices.",
        "**Population.** Inventory per the perpetual records at December 31, Year 2, after the physical count adjustments: $6,300,000 in 4,800 item lines. It agrees with the general ledger.",
        "**Items tested in full.** The 14 lines with recorded amounts over $75,000, totaling $1,800,000.",
        "**Sampled population.** The other 4,786 lines, totaling $4,500,000. Lines are selected at random.",
        "**Tolerable misstatement.** $150,000.",
        "**Risk assessments.** Assessed risk of material misstatement for inventory valuation: moderate. Risk that other substantive procedures fail to detect a material misstatement in pricing: maximum, because no other procedure addresses pricing.",
      ),
    ),
    exhibit(
      "policy",
      "Firm Sampling Policy Excerpt",
      p("**Nonstatistical samples for tests of details**"),
      p(
        "Sample size = (recorded amount of the sampled population ÷ tolerable misstatement) × assurance factor, rounded up to a whole item. The sampled population excludes items tested in full.",
      ),
      table(
        ["Assessed risk of material misstatement", "Maximum", "Slightly below maximum", "Moderate", "Low"],
        [
          ["Maximum", "3.0", "2.7", "2.3", "2.0"],
          ["Slightly below maximum", "2.7", "2.4", "2.1", "1.6"],
          ["Moderate", "2.3", "2.1", "1.6", "1.2"],
          ["Low", "2.0", "1.6", "1.2", "1.0"],
        ],
        { widths: [null, 100, 130, 100, 80], align: ["left", "right", "right", "right", "right"] },
      ),
      p(
        "**Assurance factors.** Columns give the risk that other substantive procedures fail to detect a material misstatement in the same assertion.",
      ),
      p(
        "**Evaluation.** Project the misstatements found in the sample by applying the ratio of those misstatements to the total recorded amount of the items sampled to the recorded amount of the sampled population. Add misstatements in items tested in full as found. A misstatement may be excluded from the projection as an anomaly only when additional procedures give a high degree of certainty that it is not representative of the population; an anomaly is added as found.",
      ),
    ),
    exhibit(
      "results",
      "Results of Price Testing",
      p("**Thistlewood Hardware Distributors Inc.**\n**Inventory price test results, December 31, Year 2**"),
      p(
        "**Items tested in full** (14 lines, $1,800,000): two lines were priced at superseded vendor costs, overstating them by a total of $6,500.",
      ),
      p(
        "**Sample** (69 lines, recorded amount $72,000, audited amount $65,280): 63 lines agreed to vendor invoices. The other six lines:",
      ),
      table(
        ["Line", "Recorded", "Audited", "Overstatement", "Cause"],
        [
          ["2207", "$4,200", "$3,500", "$700", "Superseded price list"],
          ["0918", "3,600", "3,000", "600", "Superseded price list"],
          ["3361", "2,880", "2,400", "480", "Superseded price list"],
          ["1475", "2,640", "2,200", "440", "Superseded price list"],
          ["4012", "1,800", "1,500", "300", "Superseded price list"],
          ["2950", "8,400", "4,200", "4,200", "Count sheet keyed twice; see note"],
        ],
        { widths: [70, 100, 100, 120, null], align: ["left", "right", "right", "right", "left"] },
      ),
      p(
        "Note on line 2950: the count sheet was entered twice during a 40-minute system outage on December 31, Year 2. The team examined all 212 lines entered during the outage and found no other error.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Thistlewood Hardware Distributors Inc., a nonissuer, for the year ended December 31, Year 2. The engagement team is testing the pricing of inventory with a nonstatistical sample, following the plan and the firm policy in the exhibits.",
    ),
    p("**Part 1.** Enter the sample size in column B. Then, for each change in column A that follows it, select its effect on the sample size, with everything else as planned. " + ANY_TIMES),
    grid("sample-size", [560, 260], [
      [head("Item"), head("Response")],
      [
        cell("Number of lines to sample from the sampled population (enter a whole number)"),
        num(
          69,
          "Sampled population: $6,300,000 - $1,800,000 tested in full = $4,500,000. The factor for a moderate risk of material misstatement with maximum risk that other procedures fail is 2.3. $4,500,000 ÷ $150,000 × 2.3 = 30 × 2.3 = 69.",
        ),
      ],
      [
        cell("Tolerable misstatement is $100,000 instead of $150,000."),
        sizeEffect(
          "Increase",
          "A smaller tolerable misstatement calls for a larger sample: $4,500,000 ÷ $100,000 × 2.3 = 103.5, rounded up to 104 lines.",
        ),
      ],
      [
        cell(
          "The team also performs a substantive analytical procedure on gross margin by product line, so the risk that other substantive procedures fail is moderate instead of maximum.",
        ),
        sizeEffect(
          "Decrease",
          "Other evidence about the same assertion lowers the assurance needed from the sample. The factor falls from 2.3 to 1.6: 30 × 1.6 = 48 lines.",
        ),
      ],
      [
        cell("The sampled population's $4,500,000 is spread over 9,600 lines instead of 4,786."),
        sizeEffect(
          "No effect",
          "The formula depends on the recorded amount of the sampled population, tolerable misstatement and the assurance factor, not on the number of lines; for a large population the count has little or no effect.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Evaluate the results in the exhibits. Enter amounts as whole numbers, and enter overstatements as positive numbers.",
    ),
    grid("evaluation", [400, 420], [
      [head("Question"), head("Answer")],
      [
        cell("Projected misstatement for the sampled population, excluding any anomaly ($)"),
        num(
          157500,
          "Misstatements in the sample other than line 2950: $700 + $600 + $480 + $440 + $300 = $2,520. $2,520 ÷ $72,000 = 3.5%, and 3.5% × $4,500,000 = $157,500.",
        ),
      ],
      [
        cell("How should the team treat the $4,200 overstatement on line 2950?"),
        pick(
          [
            "Exclude it from the projection and add the $4,200 to the projected misstatement as found",
            "Include it in the projection with the other misstatements in the sample",
            "Leave it out of the evaluation altogether, because a system outage caused it",
            "Treat it as an anomaly only after management confirms in writing that the outage affected no other line",
          ],
          "Exclude it from the projection and add the $4,200 to the projected misstatement as found",
          "Examining all 212 lines entered during the outage gives a high degree of certainty that the double keying is not representative, so it is an anomaly. It is still an actual misstatement, added as found. Projecting it would add $4,200 ÷ $72,000 × $4,500,000 = $262,500, and management's written word alone would not justify treating it as an anomaly.",
        ),
      ],
      [
        cell("Total projected misstatement of inventory, including items tested in full and any anomaly ($)"),
        num(
          168200,
          "$157,500 projected from the sample + $4,200 anomaly + $6,500 found in the items tested in full, which are added as found rather than projected = $168,200.",
        ),
      ],
      [
        cell("What should the engagement team conclude?"),
        pick(
          [
            "The sample supports the recorded amount, because the misstatements actually found total only $13,220",
            "The sample supports the recorded amount, because the misstatement rate in the sample is only 3.5%",
            "The sample does not support the recorded amount; ask Thistlewood to investigate and correct the pricing, or perform further procedures, and then reevaluate",
            "Inventory must be reduced by exactly $168,200, with no further work",
          ],
          "The sample does not support the recorded amount; ask Thistlewood to investigate and correct the pricing, or perform further procedures, and then reevaluate",
          "Total projected misstatement of $168,200 exceeds tolerable misstatement of $150,000. The $13,220 found ($2,520 + $4,200 + $6,500) ignores the untested part of the population, and a projection is an estimate, not an exact correction. Management examines and corrects the population, or the team extends its testing, and the team evaluates again.",
        ),
      ],
      [
        cell(
          "The superseded-price errors were each about one-sixth of the line's recorded amount. If the team used classical variables sampling for a similar test next year, which method would suit misstatements like these best?",
        ),
        pick(
          ["Mean-per-unit estimation", "Ratio estimation", "Difference estimation"],
          "Ratio estimation",
          "Misstatements that are proportional to the size of the items suit ratio estimation, which applies the sample's ratio of audited to recorded amounts to the population. Difference estimation suits misstatements of about the same dollar amount whatever the item's size, and mean-per-unit ignores recorded amounts and needs the largest sample.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00039: forming an opinion --------------------------------- */

const OPINION = [
  "Unmodified opinion",
  "Qualified opinion, because of a material misstatement",
  "Qualified opinion, because of an inability to obtain sufficient appropriate evidence",
  "Adverse opinion",
  "Disclaimer of opinion",
  "Unmodified opinion on the balance sheet; qualified opinion on the statements of income, changes in stockholders' equity and cash flows",
];
const opinion = picker(OPINION);

const opinionTypes: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00039",
  title: "Forming an opinion: matching each client's situation to the opinion",
  blueprint: "IV-A",
  skill: "Application",
  reference: "/aud/completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "summaries",
      "Engagement Summaries",
      p(
        "**Report review meeting, March, Year 3.** All eight clients are nonissuers with years ended December 31, Year 2. Each presents financial statements for Year 2 only, prepared under U.S. GAAP. Unless a summary says otherwise, the engagement team has obtained sufficient appropriate evidence, and the financial statements are free of material misstatement.",
      ),
      ul(
        "**Alder Ridge Outfitters Inc.** Management refuses to record a $310,000 write-down of obsolete inventory that the team has fully supported. Materiality for the financial statements as a whole is $120,000, and total assets are $9,400,000. The team concludes that the misstatement is material but not pervasive, because it is confined to inventory and cost of sales.",
        "**Brookvale Ceramics Inc.** The firm was engaged in February, Year 3, after Brookvale's year-end inventory count. Inventory is $2,100,000 of total assets of $14,000,000, and the perpetual records are too unreliable to roll a later count back to year end, so no alternative procedure is available. The team concludes that the possible effects are material but not pervasive.",
        "**Cinder Lane Logistics Inc.** Cinder Lane carries an 80%-owned subsidiary that it controls at cost, rather than consolidating it as GAAP requires. The subsidiary holds about 60% of the group's assets, and consolidating it would change most captions in the statements. The team concludes that the misstatement is material and pervasive.",
        "**Dunmore Textiles Inc.** A ransomware attack in January, Year 3, destroyed Dunmore's accounting records for March through October, Year 2, and its backups. No other source of evidence about those months exists. The team concludes that the possible effects of undetected misstatements are material and pervasive.",
        "**Elmswood Senior Living Inc.** After evaluating management's plans, the team concludes that substantial doubt about Elmswood's ability to continue as a going concern remains. Note 2 adequately discloses the conditions, management's plans and the substantial doubt.",
        "**Fairhaven Printing Inc.** Fairhaven's chief executive officer and chief financial officer refuse to sign a representation letter, including the representations that they have fulfilled their responsibility for preparing the financial statements and have provided all relevant information. The firm will complete the engagement and issue a report.",
        "**Glenrock Pet Supply Inc.** This is the first audit of Glenrock, whose prior-year statements were not audited. The firm was engaged in October, Year 2, too late to observe the count at December 31, Year 1, and opening inventory of $1,600,000 cannot be verified by other means. The team observed the Year 2 count and has sufficient appropriate evidence for every balance at December 31, Year 2. It concludes that the possible effects on Year 2 results of operations and cash flows are material but not pervasive.",
        "**Hollis Dental Group Inc.** Uncorrected misstatements overstate income before income taxes by $38,000 in total. Materiality for the financial statements as a whole is $150,000, and no qualitative factor makes the misstatements material.",
      ),
    ),
    exhibit(
      "lender",
      "Email from the Cinder Lane Engagement Partner",
      fields(
        ["From:", "Engagement partner, Cinder Lane Logistics Inc."],
        ["To:", "Engagement senior"],
        ["Date:", "March 9, Year 3"],
      ),
      p(
        "Cinder Lane's bank has asked whether our report could also say that cash of $3,400,000 at December 31, Year 2, is presented fairly, since we confirmed every account and the bank's covenant turns on cash. Management would like that sentence added to the report that contains our opinion on the financial statements. Please draft our answer.",
      ),
    ),
  ],
  body: [
    p(
      "You are a senior at a CPA firm, preparing for a meeting that will decide the auditor's reports for eight audit clients. The engagement summaries are in the exhibits.",
    ),
    p(
      "**Part 1.** For each client in column A, select in column B the opinion or opinions the firm should express on its Year 2 financial statements. Consider only the matter described for that client. " +
        ANY_TIMES,
    ),
    grid("clients", [300, 520], [
      [head("Client"), head("Opinion")],
      [
        cell("Alder Ridge Outfitters Inc."),
        opinion(
          "Qualified opinion, because of a material misstatement",
          "The $310,000 write-down is more than two and a half times the $120,000 materiality, so leaving it out is a material misstatement. It is confined to inventory and cost of sales and is not pervasive, so the opinion is qualified rather than adverse.",
        ),
      ],
      [
        cell("Brookvale Ceramics Inc."),
        opinion(
          "Qualified opinion, because of an inability to obtain sufficient appropriate evidence",
          "Brookvale's inventory is not known to be wrong: the team cannot obtain evidence about it. That is a scope limitation, which arose from circumstances (a late engagement) and whose possible effects are material but not pervasive, so the opinion is qualified for the limitation, not for a misstatement.",
        ),
      ],
      [
        cell("Cinder Lane Logistics Inc."),
        opinion(
          "Adverse opinion",
          "Failing to consolidate a controlled subsidiary is a departure from GAAP. With the subsidiary holding about 60% of the group's assets, the effect is material and pervasive, which calls for an adverse opinion. The team has the evidence it needs, so a disclaimer would not fit.",
        ),
      ],
      [
        cell("Dunmore Textiles Inc."),
        opinion(
          "Disclaimer of opinion",
          "Eight months of records are gone and no other evidence exists. The problem is a lack of evidence, not a known misstatement, and its possible effects are material and pervasive, so the auditor disclaims an opinion. That the limitation came from an attack rather than from management does not matter.",
        ),
      ],
      [
        cell("Elmswood Senior Living Inc."),
        opinion(
          "Unmodified opinion",
          "When substantial doubt remains and the disclosures are adequate, the statements are not misstated, so the opinion is unmodified. The report adds a separate section headed \"Substantial Doubt About the Company's Ability to Continue as a Going Concern\", which does not change the opinion.",
        ),
      ],
      [
        cell("Fairhaven Printing Inc."),
        opinion(
          "Disclaimer of opinion",
          "When management does not provide the representations about its responsibilities for preparing the statements and for giving the auditor all relevant information, the auditor disclaims an opinion or withdraws. A qualified opinion is not enough, because without these representations the foundation of the audit is missing.",
        ),
      ],
      [
        cell("Glenrock Pet Supply Inc."),
        opinion(
          "Unmodified opinion on the balance sheet; qualified opinion on the statements of income, changes in stockholders' equity and cash flows",
          "An error in opening inventory flows through Year 2 cost of sales and net income but has reversed by year end, and every December 31, Year 2, balance is supported. The auditor may express different opinions on different statements: unmodified on the balance sheet, and qualified on the statements of results and cash flows, because the possible effects are material but not pervasive.",
        ),
      ],
      [
        cell("Hollis Dental Group Inc."),
        opinion(
          "Unmodified opinion",
          "Uncorrected misstatements of $38,000 are well below materiality of $150,000, and no qualitative factor makes them material, so the statements are presented fairly in all material respects.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("wording", [300, 520], [
      [head("Question"), head("Answer")],
      [
        cell("How should the section of Dunmore's report that states the opinion begin?"),
        pick(
          [
            "Under the heading \"Opinion\": \"We have audited the financial statements of Dunmore Textiles Inc., which comprise ...\"",
            "Under the heading \"Disclaimer of Opinion\": \"We were engaged to audit the financial statements of Dunmore Textiles Inc., which comprise ...\"",
            "Under the heading \"Disclaimer of Opinion\": \"We have audited the financial statements of Dunmore Textiles Inc., except for the records for March through October, Year 2, which comprise ...\"",
            "Under the heading \"Adverse Opinion\": \"We were engaged to audit the financial statements of Dunmore Textiles Inc., which comprise ...\"",
          ],
          "Under the heading \"Disclaimer of Opinion\": \"We were engaged to audit the financial statements of Dunmore Textiles Inc., which comprise ...\"",
          "A disclaimer replaces \"We have audited\" with \"We were engaged to audit\", because the auditor could not complete an audit that supports an opinion. The section is headed \"Disclaimer of Opinion\" and states that the auditor does not express an opinion. An adverse opinion is for pervasive misstatements, not missing evidence.",
        ),
      ],
      [
        cell("How should the senior answer the request in the Cinder Lane email?"),
        pick(
          [
            "Add the sentence about cash to the Opinion section, because the team confirmed every cash account",
            "Add the sentence about cash in an other-matter paragraph after the Basis for Adverse Opinion section",
            "Decline: a report that expresses an adverse opinion on the financial statements may not also express an unmodified opinion on cash",
            "Replace the adverse opinion with an opinion qualified for the subsidiary, so that the report can address cash",
          ],
          "Decline: a report that expresses an adverse opinion on the financial statements may not also express an unmodified opinion on cash",
          "An unmodified opinion on one account in the same report as an adverse opinion is a piecemeal opinion. It would contradict, and seem to outweigh, the overall conclusion, wherever in the report it sits. The pervasive misstatement still calls for an adverse opinion, whatever the bank wants.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00040: emphasis-of-matter and other-matter paragraphs ------- */

const reportParagraphs: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00040",
  title: "Emphasis-of-matter and other-matter paragraphs: reviewing a report planning memo",
  blueprint: "IV-A",
  skill: "Application",
  reference: "/aud/completing-the-audit-and-reporting/emphasis-of-matter-and-other-matter-paragraphs",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "notes",
      "Draft Notes to the Financial Statements (Excerpts)",
      p("**Wexcombe Hospitality Group Inc.**\n**Notes to the financial statements, December 31, Year 2 and Year 1**"),
      p(
        "**Note 2. Change in accounting principle.** Effective January 1, Year 2, Wexcombe changed its method of costing food, beverage and retail inventories from first-in, first-out to weighted-average cost, which management believes better matches costs with revenues at its properties. The change has been applied retrospectively, and the Year 1 financial statements have been adjusted. The change decreased net income by $310,000 for Year 2 and by $260,000 for Year 1, and decreased retained earnings at January 1, Year 1, by $540,000.",
      ),
      p(
        "**Note 14. Subsequent event.** On February 11, Year 3, Hurricane Delia damaged the Seabright Resort, which produced 38% of Wexcombe's Year 2 revenue. The resort is closed for repairs, which management expects to finish in September, Year 3. Management expects insurance to cover the property damage and most of the lost income.",
      ),
    ),
    exhibit(
      "cfo",
      "Email from the Chief Financial Officer",
      fields(
        ["From:", "Chief financial officer, Wexcombe Hospitality Group Inc."],
        ["To:", "Engagement partner"],
        ["Date:", "February 26, Year 3"],
      ),
      p(
        "As we discussed, we will not add a note about our headquarters lease. We lease the building from Tidewater Holdings LLC, which our chief executive officer owns, for $480,000 a year under a ten-year lease signed in Year 1. The rent is at market, and we do not think readers need to know who owns our landlord.",
      ),
    ),
    exhibit(
      "team",
      "Engagement Team Notes",
      ul(
        "Note 2: management's justification for the change is reasonable, and the change is properly accounted for and disclosed. Its effect on comparability is material.",
        "Note 14: the disclosure is adequate. The team considers the hurricane fundamental to users' understanding of the statements. The going concern evaluation found no substantial doubt.",
        "Headquarters lease: GAAP requires disclosure of the related party relationship and lease. The team has sufficient appropriate evidence about the lease and concludes that omitting the disclosure is material but not pervasive.",
        "The Year 1 financial statements were reviewed by Corbett & Linden CPAs, whose review report, dated March 3, Year 2, noted no material modifications. Wexcombe will present Year 1 for comparison.",
        "The firm has not been engaged to communicate key audit matters.",
        "Wexcombe's audit committee meets on March 10, Year 3. The report is expected to be dated March 17, Year 3.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Wexcombe Hospitality Group Inc., a nonissuer, for the year ended December 31, Year 2. The engagement senior has drafted the memo below, which plans the paragraphs of the auditor's report. Review it against the exhibits and professional standards.",
    ),
    p(
      "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rfields(
        ["To:", "Engagement partner"],
        ["From:", "Engagement senior"],
        ["Subject:", "Planned paragraphs in our report on Wexcombe Hospitality Group Inc., Year 2"],
      ),
      rp(
        "**Change in accounting principle.** ",
        segment(
          "principle",
          "Because Wexcombe applied the change to weighted-average cost retrospectively and disclosed it in Note 2, no paragraph about the change is needed in our report.",
          [
            "Because the change materially affects comparability, our report will include an emphasis-of-matter paragraph that refers to Note 2 and states that our opinion is not modified with respect to the matter.",
            "Because the change materially affects comparability, we will qualify our opinion for a lack of consistency.",
            "Because the change materially affects comparability, our report will include an other-matter paragraph that describes the change in our own words, without referring to Note 2.",
          ],
          "Because the change materially affects comparability, our report will include an emphasis-of-matter paragraph that refers to Note 2 and states that our opinion is not modified with respect to the matter.",
          "A justified change in accounting principle that is properly accounted for and disclosed, but that materially affects comparability, requires an emphasis-of-matter paragraph under AU-C 708, referring to the note that discloses it. Proper accounting does not remove the requirement, and it does not call for a qualified opinion. An other-matter paragraph is for matters not presented or disclosed in the statements.",
        ),
        " ",
        segment(
          "placement",
          "Each emphasis-of-matter paragraph will appear in its own section of the report, with a heading that includes \"Emphasis of Matter.\"",
          [
            "Each emphasis-of-matter paragraph will appear within the Opinion section, directly after the opinion paragraph.",
            "Each emphasis-of-matter paragraph will appear within the Basis for Opinion section, with no heading of its own.",
          ],
          "original",
          "AU-C 706 places an emphasis-of-matter paragraph in a separate section of the report, with an appropriate heading that includes the term \"Emphasis of Matter.\" Placing it inside the Opinion or Basis for Opinion section could make it look like part of the opinion.",
        ),
      ),
      rp(
        "**Hurricane damage.** ",
        segment(
          "hurricane",
          "We may also add an emphasis-of-matter paragraph about the hurricane damage disclosed in Note 14, which we consider fundamental to users' understanding; whether to include it is our judgment.",
          [
            "We are required to add an emphasis-of-matter paragraph about the hurricane damage, because it is a subsequent event disclosed in the notes.",
            "We may not mention the hurricane in our report, because it occurred after the balance sheet date.",
            "We will describe the hurricane damage in a key audit matters section of our report.",
          ],
          "original",
          "A significant subsequent event that is appropriately disclosed is one of the matters an auditor may emphasize when it judges the matter fundamental to users' understanding. Nothing requires the paragraph, and nothing forbids it because the event came after year end. The firm is not engaged to communicate key audit matters, so there is no such section.",
        ),
      ),
      rp(
        "**Headquarters lease.** ",
        segment(
          "lease",
          "Because Wexcombe will not disclose its lease from Tidewater Holdings LLC, we will add an emphasis-of-matter paragraph that describes the lease, so that users are informed.",
          [
            "Because Wexcombe will not disclose its lease from Tidewater Holdings LLC, we will express a qualified opinion and describe the omitted information in the Basis for Qualified Opinion section.",
            "Because Wexcombe will not disclose its lease from Tidewater Holdings LLC, we will express an adverse opinion.",
            "Because Wexcombe will not disclose its lease from Tidewater Holdings LLC, we will add an other-matter paragraph that describes the lease, so that users are informed.",
          ],
          "Because Wexcombe will not disclose its lease from Tidewater Holdings LLC, we will express a qualified opinion and describe the omitted information in the Basis for Qualified Opinion section.",
          "Omitting a required related party disclosure is a misstatement, and neither an emphasis-of-matter nor an other-matter paragraph can make up for it: an emphasis-of-matter paragraph may only point to information the statements already contain. The team judged the omission material but not pervasive, so the opinion is qualified, not adverse, and the basis section describes the omitted information.",
        ),
      ),
      rp(
        "**Year 1 financial statements.** ",
        segment(
          "prior-year",
          "Because other accountants examined the Year 1 financial statements, our report will include an emphasis-of-matter paragraph stating that the Year 1 statements were audited by other auditors, who expressed an unmodified opinion.",
          [
            "Because other accountants reviewed the Year 1 financial statements, our report will include an other-matter paragraph stating that they were reviewed, the date of the review report, and that a review is substantially less in scope than an audit and does not provide a basis for expressing an opinion.",
            "Because other accountants reviewed the Year 1 financial statements, our report will include an emphasis-of-matter paragraph that refers to the note describing the review.",
            "Because other accountants reviewed the Year 1 financial statements, Wexcombe must present its Year 2 financial statements alone.",
          ],
          "Because other accountants reviewed the Year 1 financial statements, our report will include an other-matter paragraph stating that they were reviewed, the date of the review report, and that a review is substantially less in scope than an audit and does not provide a basis for expressing an opinion.",
          "Year 1 was reviewed, not audited, so it is wrong to describe an audit and an opinion. A prior period that was reviewed is described in an other-matter paragraph, because the matter concerns the service performed, not something disclosed in the statements. The paragraph gives the service, the date of the report (March 3, Year 2), and that a review is substantially less in scope than an audit and provides no basis for an opinion. Reviewed statements may be presented for comparison.",
        ),
      ),
      rp(
        "**Effect on our opinion.** ",
        segment(
          "effect",
          "Because our report will include emphasis-of-matter and other-matter paragraphs, our opinion will be modified for each matter they describe.",
          [
            "Emphasis-of-matter and other-matter paragraphs do not modify our opinion; any modification will come only from the omitted lease disclosure.",
            "Emphasis-of-matter and other-matter paragraphs will modify our opinion only if the audit committee objects to them.",
          ],
          "Emphasis-of-matter and other-matter paragraphs do not modify our opinion; any modification will come only from the omitted lease disclosure.",
          "An emphasis-of-matter paragraph states that the opinion is not modified with respect to the matter, and an other-matter paragraph adds information without changing the opinion. Only the material omission of the lease disclosure modifies Wexcombe's opinion. The audit committee's views do not decide the opinion.",
        ),
      ),
      rp(
        "**Communication.** ",
        segment(
          "communication",
          "Because these paragraphs do not change our opinion, we need not discuss them with Wexcombe's audit committee before the report is released.",
          [
            "We will tell the audit committee at its March 10, Year 3, meeting that we expect to include these paragraphs, and walk it through their proposed wording.",
            "We will include these paragraphs only if the audit committee approves their wording at its March 10, Year 3, meeting.",
            "We will send these paragraphs to the audit committee after the report is released.",
          ],
          "We will tell the audit committee at its March 10, Year 3, meeting that we expect to include these paragraphs, and walk it through their proposed wording.",
          "AU-C 706 requires the auditor to communicate with those charged with governance when it expects to include an emphasis-of-matter or other-matter paragraph, covering that expectation and the proposed wording. The communication comes before the report is released, but the committee's approval is not needed: the content of the report is the auditor's decision.",
        ),
      ),
      rp(
        "**Accounting policies.** ",
        segment(
          "policies",
          "We will also add an emphasis-of-matter paragraph referring to Note 1, Summary of Significant Accounting Policies, as we do on all our engagements.",
          [
            "We will also add an other-matter paragraph summarizing Note 1, Summary of Significant Accounting Policies, as we do on all our engagements.",
            "We will also add an emphasis-of-matter paragraph referring to Note 1, Summary of Significant Accounting Policies, and state that our opinion is qualified with respect to it.",
          ],
          "delete",
          "An emphasis-of-matter paragraph is for a matter the auditor judges fundamental to users' understanding, not routine content found in every set of statements; adding one by habit weakens the paragraphs that matter. An other-matter paragraph is for matters outside the statements, and nothing here calls for a modified opinion, so the sentence should be removed.",
        ),
      ),
    ),
  ],
};

export const simulations: TbsQuestion[] = [
  subsequentEvents,
  goingConcern,
  representationLetter,
  uncorrectedMisstatements,
  litigation,
  singleAudit,
  creditLossEstimate,
  inventorySample,
  opinionTypes,
  reportParagraphs,
];
