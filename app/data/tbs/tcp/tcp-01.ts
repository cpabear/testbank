import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  exhibit,
  fields,
  grid,
  head,
  num,
  ol,
  p,
  pick,
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/** The usual instructions above a document to revise. */
const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

const TIMING = ["December 2026", "January 2027", "Either month; the total tax is the same"];
const timing = picker(TIMING);

const NONDEDUCTIBLE = [
  "A nondeductible contribution that gives him basis in the IRA",
  "An excess contribution subject to the 6% excise tax",
  "A deduction carried over to his 2027 return",
  "Taxable income in 2026 that must be withdrawn by year end",
];

const IRA_DEADLINE = [
  "December 31, 2026",
  "April 15, 2027",
  "October 15, 2027, if the 2026 return is extended",
  "The date the 2026 return is actually filed",
];

export const simulations: TbsQuestion[] = [
  /* ---- TBS-TCP-00001 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00001",
    title: "Year-end planning: timing income and deductions between 2026 and 2027",
    blueprint: "I-A",
    skill: "Analysis",
    reference: "/tcp/individual-compliance-and-tax-planning/year-end-tax-planning",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "email",
        "Email from Client",
        fields(
          ["From:", "Marguerite Halloran"],
          ["To:", "Tax staff, Cotter & Wendell LLP"],
          ["Sent:", "December 2, 2026"],
          ["Subject:", "Year-end moves"],
        ),
        p(
          "Thanks for sending the projection. Dario's last day at Larchmont Engineering is December 31, and his pension starts in January. Before we meet on Friday, here is everything we are thinking of doing either this month or next month. Please tell us which month is better for each one.",
        ),
        ol(
          "Convert $30,000 of my traditional IRA to a Roth IRA. I have never made a nondeductible contribution, so the IRA has no basis.",
          "Cash in our Series EE savings bonds. The bank says they have $10,000 of interest that has built up since we bought them, and we have never reported any of it. The money is for a new car, not for education.",
          "Pay the mortgage installment due January 1, 2027, before the end of December.",
          "Also pay the February 1, 2027, installment in December, so that January is free.",
          "Pay our fourth-quarter 2026 state estimated tax of $5,000, due January 15, 2027, in December instead. We will owe at least that much state tax for 2026.",
        ),
        p("Marguerite"),
      ),
      exhibit(
        "projection",
        "Tax Projection Summary",
        p(
          "**Cotter & Wendell LLP**\n**Marguerite and Dario Halloran, married filing jointly**\n**Projection of December 1, 2026, before any of the items in the December 2 email**",
        ),
        table(
          ["Item", "2026", "2027"],
          [
            ["Wages (Dario)", "$281,000", "$0"],
            ["Pension (Dario)", "0", "80,200"],
            ["Taxable interest, bank accounts", "3,000", "3,000"],
            ["**Adjusted gross income (also modified AGI)**", "**$284,000**", "**$83,200**"],
            ["State income tax paid", "$17,400", "$7,400"],
            ["Real estate taxes paid", "8,600", "8,800"],
            ["Mortgage interest, installments due January 1 through December 1", "11,100", "10,700"],
            ["**Itemized deductions**", "**$37,100**", "**$26,900**"],
            ["Deduction claimed", "Itemized, $37,100", "Standard, $33,200"],
            ["**Taxable income**", "**$246,900**", "**$50,000**"],
            ["Marginal income tax rate", "24%", "12%"],
          ],
          { widths: [null, 150, 150], align: ["left", "right", "right"] },
        ),
        p("Notes:"),
        ul(
          "The 2027 state income tax paid is $2,400 withheld from the pension plus the $5,000 fourth-quarter 2026 estimate, paid on its January 15, 2027, due date.",
          "Under every plan in the email, 2027 itemized deductions stay well below the $33,200 standard deduction for joint returns, so the Hallorans will take the standard deduction for 2027.",
          "The cap on state and local taxes is $40,400 for 2026 and $40,804 for 2027. The Hallorans' modified AGI is below the $505,000 point where the 2026 cap begins to phase down.",
          "For 2026, the 24% bracket for joint returns covers taxable income from $211,400 to $403,550. For 2027, the 12% bracket for joint returns ends at taxable income of $104,050.",
          "Net investment income tax: 3.8% of the lesser of net investment income or modified AGI over $250,000 (joint return). The only investment income in the projection is the bank interest.",
          "The Hallorans are not subject to the alternative minimum tax in either year. Neither will be 65 before 2029 or claim Social Security benefits before 2030.",
          "2025 total tax was $51,800 on AGI of $262,000. Dario's 2026 withholding already exceeds 110% of that amount.",
        ),
      ),
      exhibit(
        "mortgage",
        "Mortgage Payment Schedule",
        p("**Heron Bay Bank**\n**Loan no. 4471-0928, Marguerite and Dario Halloran**\n**Upcoming installments**"),
        table(
          ["Installment due", "Total payment", "Interest", "Principal", "Interest is for"],
          [
            ["January 1, 2027", "$1,820", "$950", "$870", "December 2026"],
            ["February 1, 2027", "$1,820", "$945", "$875", "January 2027"],
          ],
          { widths: [150, 120, 100, 100, null], align: ["left", "right", "right", "right", "left"] },
        ),
        p(
          "The loan was used to buy the Hallorans' home, is secured by it, and is well under the $750,000 limit on acquisition debt. Payments received before the due date are credited when received.",
        ),
      ),
    ],
    body: [
      p(
        "Marguerite and Dario Halloran, ages 60 and 62, are married, file joint returns and use the cash method. You are a tax staff member at Cotter & Wendell LLP. On December 3, 2026, the engagement partner asks you to finish the analysis of the five items in Marguerite's email before the Hallorans' meeting. The firm's projection and the mortgage schedule are in the exhibits.",
      ),
      p(
        "Consider each item alone, with everything else as projected. In column B, select the timing that gives the Hallorans the lower total federal income tax, including the net investment income tax, for 2026 and 2027 combined. In column C, enter how much federal tax for the two years combined that timing saves compared with the other month. " +
          ANY_TIMES,
      ),
      ul(
        "Enter whole numbers.",
        "If the timing does not change the total tax for the two years, select the last option and enter a zero.",
        "Ignore state income taxes and the time value of money.",
      ),
      grid("timing", [400, 230, 190], [
        [head("Item in the email"), head("Timing with the lower total tax"), head("Two-year tax saved ($)")],
        [
          cell("1. Converting $30,000 of Marguerite's traditional IRA to a Roth IRA"),
          timing(
            "January 2027",
            "A conversion is ordinary income in the year it is made. In 2026 it would be taxed at the Hallorans' 24% rate; in 2027, with Dario's wages gone, it falls in the 12% bracket. IRA income is not net investment income, and the 2026 NIIT is already limited to the $3,000 of interest, so the higher MAGI does not change it.",
          ),
          num(
            3600,
            "In 2026: $30,000 × 24% = $7,200. In 2027: $30,000 × 12% = $3,600. Waiting saves $7,200 - $3,600 = $3,600. Taxable income stays inside each bracket: $246,900 + $30,000 = $276,900 in 2026, and $50,000 + $30,000 = $80,000 in 2027, below $104,050.",
          ),
        ],
        [
          cell("2. Redeeming the Series EE bonds, with $10,000 of interest never reported"),
          timing(
            "January 2027",
            "A cash-method owner who has not elected to report EE bond interest each year reports all of it in the year the bonds are redeemed. Interest is net investment income, and in 2026 the Hallorans' MAGI is far above $250,000, so the interest would bear the 3.8% NIIT on top of the 24% rate.",
          ),
          num(
            1580,
            "In 2026: $10,000 × 24% = $2,400, plus NIIT of 3.8% × $10,000 = $380 (MAGI over $250,000 exceeds net investment income), or $2,780. In 2027: $10,000 × 12% = $1,200, and MAGI of $93,200 is far below $250,000, so there is no NIIT. Waiting saves $2,780 - $1,200 = $1,580.",
          ),
        ],
        [
          cell("3. Paying the January 1, 2027, mortgage installment in December 2026"),
          timing(
            "December 2026",
            "The January 1 installment pays interest for December 2026. Interest a cash-method taxpayer pays for a period within the year is deductible when paid, so paying in December moves the $950 of interest into 2026, when the Hallorans itemize. Paid in January, it adds to 2027 itemized deductions that the standard deduction exceeds anyway.",
          ),
          num(
            228,
            "In 2026 the $950 of interest saves $950 × 24% = $228; in 2027 it would save nothing, because the Hallorans take the standard deduction. The $870 of principal is never deductible.",
          ),
        ],
        [
          cell("4. Paying the February 1, 2027, mortgage installment in December 2026"),
          timing(
            "Either month; the total tax is the same",
            "The February 1 installment pays interest for January 2027. Prepaid interest is deductible only in the period it covers (§461(g)), so the $945 is a 2027 deduction whenever it is paid, and in 2027 the Hallorans take the standard deduction.",
          ),
          num(
            0,
            "Paying early changes neither year's taxable income: the interest cannot be deducted in 2026, and in 2027 it is absorbed by the standard deduction. The saving is $0.",
          ),
        ],
        [
          cell("5. Paying the $5,000 fourth-quarter 2026 state estimate in December 2026"),
          timing(
            "December 2026",
            "State income tax is deductible in the year paid, including a December payment of an estimate the taxpayer reasonably expects to owe. The Hallorans' 2026 state and local taxes are $17,400 + $8,600 = $26,000, so $5,000 more stays under the $40,400 cap. Paid in January, it would only add to 2027 itemized deductions that they will not use.",
          ),
          num(
            1200,
            "In 2026: $5,000 × 24% = $1,200, with state and local taxes of $31,000, under the cap. In 2027 the payment saves nothing under the standard deduction. Paying in December saves $1,200.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-TCP-00002 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00002",
    title: "Traditional and Roth IRAs: deductible and Roth contribution limits",
    blueprint: "I-A",
    skill: "Application",
    reference: "/tcp/personal-financial-planning/personal-financial-planning",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "email",
        "Email from Client",
        fields(
          ["From:", "Callum Lindgard"],
          ["To:", "Tax staff, Fenwick Tax Advisors"],
          ["Sent:", "February 9, 2027"],
          ["Subject:", "IRA contributions for 2026"],
        ),
        p(
          "We would like to put as much as we can into IRAs for 2026 and deduct as much as we can. Our two adult children, Jasper and Noor, asked me to pass along their questions too; they file their own returns. Here is what I know:",
        ),
        ul(
          "Marisa and I file jointly. I am 52 and work at Copperline Utilities, which has a 401(k) plan; I deferred $14,000 into it in 2026. Marisa is 47 and works part-time at a bakery that has no retirement plan. Our modified AGI for 2026 is $137,000.",
          "Jasper is 27 and single. He works at Ridgeview Medical Center and contributes to its 403(b) plan. His modified AGI is $85,000. He plans to put $7,500 into a traditional IRA.",
          "Noor is 31 and single. She is a self-employed graphic designer whose net earnings are far above the contribution limit, and she has never set up a SEP or any other retirement plan. Her modified AGI is $160,000. She wants a Roth IRA if she can have one.",
          "None of us has made any IRA contribution for 2026 yet.",
        ),
        p("Callum"),
      ),
      exhibit(
        "w2",
        "Form W-2 Summaries",
        p("**Forms W-2 for 2026, as provided by the clients**"),
        table(
          ["Employee", "Employer", "Box 1 wages", "Box 12", "Box 13: Retirement plan"],
          [
            ["Callum Lindgard", "Copperline Utilities", "$131,000", "D: $14,000", "Checked"],
            ["Marisa Lindgard", "Sweetfern Bakery", "$2,800", "None", "Not checked"],
            ["Jasper Lindgard", "Ridgeview Medical Center", "$81,500", "E: $6,000", "Checked"],
          ],
          { widths: [150, 180, 110, 110, null], align: ["left", "left", "right", "left", "left"] },
        ),
        p(
          "Box 12 code D reports elective deferrals to a 401(k) plan, and code E elective deferrals to a 403(b) plan. Box 13 is checked when the employee is an active participant in the employer's retirement plan for the year.",
        ),
      ),
      exhibit(
        "limits",
        "IRA Limits for 2026",
        p("**Fenwick Tax Advisors**\n**Research note: IRA limits for 2026**"),
        ul(
          "Contribution limit for all of a person's traditional and Roth IRAs combined: $7,500, plus a $1,100 catch-up contribution for a person who is 50 or older by the end of the year. Contributions may not exceed taxable compensation; on a joint return, the spouses' combined compensation counts.",
          "Within a phase-out range, the limit is reduced in proportion to how far modified AGI is into the range. A reduced limit that is not a multiple of $10 is rounded up to the next multiple of $10, and one below $200 is raised to $200.",
        ),
        p("**Traditional IRA deduction: phase-out ranges of modified AGI**"),
        table(
          ["Situation", "Phase-out range"],
          [
            ["Single, covered by a workplace retirement plan", "$81,000 - $91,000"],
            ["Married filing jointly, the contributing spouse is covered", "$129,000 - $149,000"],
            ["Married filing jointly, the contributing spouse is not covered but the other spouse is", "$242,000 - $252,000"],
            ["Neither the person nor a spouse is covered", "No phase-out"],
          ],
          { widths: [null, 200], align: ["left", "right"] },
        ),
        p("**Roth IRA contribution: phase-out ranges of modified AGI**"),
        table(
          ["Filing status", "Phase-out range"],
          [
            ["Single", "$153,000 - $168,000"],
            ["Married filing jointly", "$242,000 - $252,000"],
          ],
          { widths: [null, 200], align: ["left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Callum and Marisa Lindgard are clients of Fenwick Tax Advisors, where you are a tax staff member. In February 2027, Callum asks how much he, Marisa and their two adult children can contribute to individual retirement accounts (IRAs) for 2026, and how much of it they can deduct. His email, the family's Forms W-2 and the firm's note of the 2026 limits are in the exhibits.",
      ),
      p(
        "In the table below, enter for each person the most that he or she can contribute to a traditional IRA for 2026 and deduct. Enter whole numbers. If no deduction is allowed, enter a zero.",
      ),
      grid("deductible", [520, 300], [
        [head("Person"), head("Most deductible traditional IRA contribution for 2026 ($)")],
        [
          cell("Callum Lindgard"),
          num(
            5160,
            "Box 13 is checked, so Callum is an active participant, and the joint-return range for a covered spouse applies. At 52 his limit is $7,500 + $1,100 = $8,600. Modified AGI is $8,000 into the $20,000 range: $8,600 × $8,000 ÷ $20,000 = $3,440 of reduction, leaving $5,160, a multiple of $10.",
          ),
        ],
        [
          cell("Marisa Lindgard"),
          num(
            7500,
            "Marisa is not covered by a plan, but Callum is, so her deduction phases out only between $242,000 and $252,000 of joint modified AGI. At $137,000 she deducts the full $7,500 (she is under 50). Her own $2,800 of wages does not limit her, because on a joint return a spouse may contribute on the couple's combined compensation.",
          ),
        ],
        [
          cell("Jasper Lindgard"),
          num(
            4500,
            "A 403(b) is a workplace plan, and box 13 is checked, so Jasper's deduction phases out between $81,000 and $91,000. $7,500 × ($85,000 - $81,000) ÷ $10,000 = $3,000 of reduction, leaving $4,500.",
          ),
        ],
        [
          cell("Noor Lindgard"),
          num(
            7500,
            "Noor is single and is not covered by any workplace plan, so no income limit applies to her traditional IRA deduction. She may deduct $7,500 whatever her modified AGI; the $160,000 matters only for a Roth contribution.",
          ),
        ],
      ]),
      p("Answer the following questions. Enter whole numbers."),
      grid("roth", [520, 300], [
        [head("Question"), head("Amount ($)")],
        [
          cell(
            "If Callum first contributes the amount in the table above to a traditional IRA, what is the most he can also contribute to a Roth IRA for 2026?",
          ),
          num(
            3440,
            "One $8,600 limit covers Callum's traditional and Roth IRAs together, so $8,600 - $5,160 = $3,440 remains. Joint modified AGI of $137,000 is below the $242,000 start of the Roth phase-out, so all of it can go into a Roth IRA.",
          ),
        ],
        [
          cell("What is the most Noor can contribute to a Roth IRA for 2026?"),
          num(
            4000,
            "Noor's modified AGI is $7,000 into the $15,000 single range: $7,500 × $7,000 ÷ $15,000 = $3,500 of reduction, leaving $4,000. She could put the other $3,500 into a traditional IRA and deduct it.",
          ),
        ],
      ]),
      p("For each question, select the best answer from the list provided."),
      grid("rules", [470, 350], [
        [head("Question"), head("Answer")],
        [
          cell(
            "Jasper contributes $7,500 to a traditional IRA for 2026 as he plans and deducts the most he can. How is the part he cannot deduct treated?",
          ),
          pick(
            NONDEDUCTIBLE,
            "A nondeductible contribution that gives him basis in the IRA",
            "The $7,500 is within Jasper's contribution limit; only the deduction is limited. The $3,000 he cannot deduct is a nondeductible contribution, reported on Form 8606, which comes back tax-free as basis. An excess contribution, which bears the 6% excise tax, is an amount above the contribution limit, not above the deductible amount.",
          ),
        ],
        [
          cell("What is the last day on which Callum can make his IRA contributions for 2026?"),
          pick(
            IRA_DEADLINE,
            "April 15, 2027",
            "Contributions to a traditional or Roth IRA for a year may be made until the due date of that year's return, not counting extensions: April 15, 2027. Extending the return extends the time to file, not the time to contribute to an IRA.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-TCP-00003 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00003",
    title: "Equity compensation: incentive and nonqualified stock options, exercise and sale",
    blueprint: "I-A",
    skill: "Application",
    reference: "/tcp/individual-compliance-and-tax-planning/individual-compliance-and-tax-planning",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "grants",
        "Stock Option Summary",
        p("**Bramblewood Analytics Inc.**\n**Equity award summary for Teodora Vance, as of December 4, 2026**"),
        table(
          ["", "Grant 2024-117", "Grant 2025-064"],
          [
            ["Type of option", "Incentive stock option (ISO)", "Nonqualified stock option (NQSO)"],
            ["Grant date", "February 3, 2024", "February 3, 2025"],
            ["Options granted", "2,000", "3,000"],
            ["Exercise price per share", "$12.00", "$15.00"],
            ["Market price per share on the grant date", "$12.00", "$15.00"],
            ["Exercise date", "March 10, 2026", "March 10, 2026"],
            ["Market price per share on the exercise date", "$40.00", "$40.00"],
            ["Shares sold", "None", "1,000, on November 20, 2026"],
            ["Shares held on December 4, 2026", "2,000", "2,000"],
          ],
          { widths: [null, 230, 250] },
        ),
        p(
          "Neither grant had a readily ascertainable fair market value when granted. Closing price on December 4, 2026: $44.10 per share. Bramblewood's stock trades on a national securities exchange.",
        ),
      ),
      exhibit(
        "forms",
        "Information Returns",
        p("**Form W-2 for 2026 (excerpt), Bramblewood Analytics Inc. to Teodora Vance**"),
        table(
          ["Box", "Amount"],
          [
            ["1 Wages, tips, other compensation", "$243,000"],
            ["3 Social security wages", "$184,500"],
            ["5 Medicare wages and tips", "$243,000"],
            ["12 Code V (income from exercise of nonstatutory stock options)", "$75,000"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p("**Form 3921 for 2026, Bramblewood Analytics Inc. to Teodora Vance**"),
        table(
          ["Box", "Entry"],
          [
            ["1 Date option granted", "02/03/2024"],
            ["2 Date option exercised", "03/10/2026"],
            ["3 Exercise price per share", "$12.00"],
            ["4 Fair market value per share on exercise date", "$40.00"],
            ["5 No. of shares transferred", "2,000"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p("**Form 1099-B for 2026 (excerpt), Larkmoor Brokerage to Teodora Vance**"),
        table(
          ["Description", "Acquired", "Sold", "Proceeds", "Cost or other basis"],
          [["1,000 sh Bramblewood Analytics Inc.", "03/10/2026", "11/20/2026", "$46,000", "$15,000"]],
          { widths: [null, 100, 100, 100, 140], align: ["left", "left", "left", "right", "right"] },
        ),
        p(
          "Short-term transaction; basis reported to the IRS. The cost basis shown is the option exercise price paid and does not include compensation income.",
        ),
      ),
    ],
    body: [
      p(
        "Teodora Vance, who files as single, is a product director at Bramblewood Analytics Inc. She holds stock from two option grants, both exercised on March 10, 2026. Your firm, Quillon & Ross CPAs, prepares her returns. A staff accountant has drafted the memo below to answer her questions about 2026, and the engagement senior has asked you to review it against the documents in the exhibits before it is sent.",
      ),
      p(REVISE),
      review(
        "memo",
        rfields(
          ["To:", "Teodora Vance"],
          ["From:", "Quillon & Ross CPAs"],
          ["Date:", "December 7, 2026"],
          ["Subject:", "Your Bramblewood stock options: 2026 tax effects (DRAFT)"],
        ),
        rp(
          "You asked how your two Bramblewood option grants affect your 2026 return and what would happen if you sold the rest of your shares. Our comments follow.",
        ),
        rp(
          "**Incentive stock options.** ",
          segment(
            "iso-exercise",
            "Exercising the ISOs on March 10 did not create any regular taxable income for 2026; you will owe regular tax on them only when you sell the shares.",
            [
              "Exercising the ISOs on March 10 created $56,000 of compensation income for 2026, which is reported on your Form W-2.",
              "Exercising the ISOs on March 10 created a $56,000 short-term capital gain for 2026.",
            ],
            "original",
            "An ISO produces no regular income at grant or at exercise; the employee is taxed only when the shares are sold. The Form W-2 confirms it: its $75,000 of option income in box 12, code V, is the NQSO spread alone.",
          ),
          " The $56,000 spread at exercise ($40 market price less your $12 exercise price, times 2,000 shares), however, ",
          segment(
            "iso-amt",
            "is ignored for the alternative minimum tax (AMT) for as long as you hold the shares.",
            [
              "is a positive adjustment in figuring your 2026 alternative minimum taxable income if you still hold the shares at the end of the year.",
              "becomes an AMT adjustment only in the year you sell the shares.",
              "is permanently excluded from both the regular tax and the AMT.",
            ],
            "is a positive adjustment in figuring your 2026 alternative minimum taxable income if you still hold the shares at the end of the year.",
            "The bargain element of an ISO, ($40 - $12) × 2,000 = $56,000, is an AMT adjustment in the year of exercise when the shares are still held at year end. It also gives the shares an AMT basis of $80,000, which reverses the adjustment in the year of a qualifying sale.",
          ),
          " ",
          segment(
            "iso-w2",
            "Bramblewood will also include that spread in box 1 of your 2026 Form W-2 and withhold Social Security and Medicare tax on it.",
            [
              "Bramblewood will also include that spread in box 1 of your 2026 Form W-2 but will not withhold income tax on it.",
              "Bramblewood will also withhold income tax on that spread at the 22% supplemental wage rate.",
            ],
            "delete",
            "An ISO exercise produces no wages, no withholding and no Social Security or Medicare tax. Bramblewood reports it on Form 3921, as the exhibit shows; box 1 of the W-2 holds salary and the NQSO spread only. Each alternative still treats the spread as wages, so the sentence should be removed.",
          ),
        ),
        rp(
          "**Nonqualified stock options.** ",
          segment(
            "nqso-exercise",
            "The $75,000 spread on the NQSOs ($40 less your $15 exercise price, times 3,000 shares) is compensation income for 2026, and Bramblewood has included it in box 1 of your Form W-2.",
            [
              "The $75,000 spread on the NQSOs ($40 less your $15 exercise price, times 3,000 shares) will be taxed as long-term capital gain when you sell the shares.",
              "The $75,000 spread on the NQSOs ($40 less your $15 exercise price, times 3,000 shares) was taxable in 2025, when the options were granted.",
            ],
            "original",
            "An NQSO with no readily ascertainable value at grant produces compensation income at exercise equal to the spread, ($40 - $15) × 3,000 = $75,000, reported as wages. The W-2 shows it in box 12, code V, and includes it in box 1.",
          ),
          " ",
          segment(
            "nqso-basis",
            "Your basis in each share you acquired with the NQSOs is therefore $15, the price you paid, and your holding period for those shares began when the options were granted.",
            [
              "Your basis in each share you acquired with the NQSOs is therefore $40, its market value at exercise, and your holding period for those shares began on the exercise date, March 10, 2026.",
              "Your basis in each share you acquired with the NQSOs is therefore $40, its market value at exercise, and your holding period for those shares began when the options were granted.",
              "Your basis in each share you acquired with the NQSOs is therefore $15, the price you paid, and your holding period for those shares began on the exercise date, March 10, 2026.",
            ],
            "Your basis in each share you acquired with the NQSOs is therefore $40, its market value at exercise, and your holding period for those shares began on the exercise date, March 10, 2026.",
            "Basis is the $15 paid plus the $25 per share taxed as wages, which equals the $40 market value at exercise. The shares are acquired at exercise, so the holding period starts on March 10, 2026, not at the grant.",
          ),
          " ",
          segment(
            "nqso-sale",
            "Your sale of 1,000 of those shares on November 20 produced a $31,000 long-term capital gain.",
            [
              "Your sale of 1,000 of those shares on November 20 produced a $6,000 short-term capital gain.",
              "Your sale of 1,000 of those shares on November 20 produced a $6,000 long-term capital gain.",
              "Your sale of 1,000 of those shares on November 20 produced a $31,000 short-term capital gain.",
            ],
            "Your sale of 1,000 of those shares on November 20 produced a $6,000 short-term capital gain.",
            "The gain is $46,000 - (1,000 × $40) = $6,000. The shares were held from March 10 to November 20, 2026, not more than one year, so the gain is short-term. $31,000 uses the $15 exercise price as basis and taxes $25,000 of wages a second time.",
          ),
          " ",
          segment(
            "nqso-1099b",
            "Because your Form 1099-B shows a basis of $15,000 for that sale, we will report the sale exactly as the form shows it.",
            [
              "Because your Form 1099-B shows a basis of only $15,000 for that sale, we will increase the basis to $40,000 on Form 8949 so that the $25,000 already taxed as wages is not taxed again.",
              "Because your Form 1099-B shows a basis of $15,000 for that sale, we will report a $31,000 gain and deduct $25,000 of your wages to make up for it.",
              "Because your Form 1099-B shows a basis of $15,000 for that sale, we will ask Bramblewood for a corrected Form W-2 that leaves out the $75,000.",
            ],
            "Because your Form 1099-B shows a basis of only $15,000 for that sale, we will increase the basis to $40,000 on Form 8949 so that the $25,000 already taxed as wages is not taxed again.",
            "The 1099-B says its basis is the exercise price alone. The return reports the sale with the basis adjusted on Form 8949 to $40,000: the $15,000 paid plus 1,000 × $25 = $25,000 of compensation already in box 1. The W-2 is correct, and there is no deduction for wages.",
          ),
        ),
        rp(
          "**Your remaining ISO shares.** To have all of the gain on the 2,000 ISO shares taxed as long-term capital gain, ",
          segment(
            "iso-holding",
            "you need to hold them only until after February 3, 2026, two years after the grant.",
            [
              "you must hold them more than two years after the February 3, 2024, grant and more than one year after the March 10, 2026, exercise, so a sale on or after March 11, 2027, qualifies.",
              "you must hold them more than two years after the March 10, 2026, exercise, so a sale on or after March 11, 2028, qualifies.",
              "you must hold them more than one year after the February 3, 2024, grant, which you have already done.",
            ],
            "you must hold them more than two years after the February 3, 2024, grant and more than one year after the March 10, 2026, exercise, so a sale on or after March 11, 2027, qualifies.",
            "A qualifying ISO disposition requires both holding periods: more than 2 years from grant (met after February 3, 2026) and more than 1 year from exercise (met on March 11, 2027). The later date controls.",
          ),
          " ",
          segment(
            "iso-early-sale",
            "If you sell them in December 2026 at about $44 per share instead, $56,000 of the gain will be ordinary compensation income and the other $8,000 short-term capital gain, and there will be no AMT adjustment for 2026.",
            [
              "If you sell them in December 2026 at about $44 per share instead, all $64,000 of the gain will be ordinary compensation income, and there will be no AMT adjustment for 2026.",
              "If you sell them in December 2026 at about $44 per share instead, $56,000 of the gain will be ordinary compensation income and the other $8,000 long-term capital gain, and there will be no AMT adjustment for 2026.",
              "If you sell them in December 2026 at about $44 per share instead, $56,000 of the gain will be ordinary compensation income and the other $8,000 short-term capital gain, and the $56,000 AMT adjustment will still apply for 2026.",
            ],
            "original",
            "A sale in 2026 is a disqualifying disposition. The ordinary income is the $56,000 bargain element, which is less than the $64,000 gain, ($44 - $12) × 2,000; the other $8,000 is short-term, as the shares were held under a year. A disqualifying sale in the year of exercise leaves no AMT adjustment.",
          ),
        ),
      ),
    ],
  },

  /* ---- TBS-TCP-00004 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00004",
    title: "Sale of a principal residence: section 121 exclusion, partial exclusion and limits",
    blueprint: "I-A",
    skill: "Application",
    reference: "/tcp/property-transactions/nontaxable-disposition-of-assets",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "notes",
        "Client Notes",
        p("**Ridgeview Tax Group**\n**Notes from 2026 home-sale interviews**"),
        table(
          ["Client", "Notes"],
          [
            [
              "Delphine and Abel Marchetti (married filing jointly)",
              "Bought their home in June 2019 and have lived in it as their principal residence ever since. From 2021 through 2025, Abel used a spare bedroom inside the house exclusively and regularly as the office of his consulting business and claimed depreciation on it. They sold to move into a smaller home. Neither has excluded gain on another home sale.",
            ],
            [
              "Jonah Pereira (single)",
              "Bought a condominium on March 1, 2025, and lived in it as his principal residence from that day until he sold it on August 31, 2026. In July 2026, his employer transferred him from its office 15 miles from the condominium to an office in another state, 340 miles from it. He has not excluded gain on another home sale.",
            ],
            [
              "Isadora Abernathy (single)",
              "Bought a house on January 1, 2019, and rented it to tenants through December 31, 2020, claiming depreciation. Moved in on January 1, 2021, and lived in it as her principal residence until she sold it on December 31, 2026. She has never excluded gain on a home sale.",
            ],
            [
              "Leopold and Bettina Okoro (married filing jointly)",
              "Leopold bought the house in 2014 and has lived in it as his principal residence ever since. He married Bettina on June 1, 2025, and she moved in that day; she has never owned a home. They sold the house on October 1, 2026, because they wanted a larger home closer to Bettina's parents. Neither spouse's health or employment changed. Neither has excluded gain on another home sale.",
            ],
          ],
          { widths: [230, null] },
        ),
      ),
      exhibit(
        "closings",
        "Closing Statements",
        p("**Summary of 2026 settlement statements**"),
        table(
          ["Client", "Closing date", "Sales price", "Commissions and closing costs"],
          [
            ["Marchetti", "July 15, 2026", "$1,240,000", "$62,000"],
            ["Pereira", "August 31, 2026", "640,000", "20,000"],
            ["Abernathy", "December 31, 2026", "660,000", "40,000"],
            ["Okoro", "October 1, 2026", "735,000", "35,000"],
          ],
          { widths: [150, 170, 140, null], align: ["left", "left", "right", "right"] },
        ),
      ),
      exhibit(
        "basis",
        "Basis Records",
        p("**Ridgeview Tax Group**\n**Basis of homes sold in 2026, from client records**"),
        table(
          ["Client", "Purchase price", "Capital improvements", "Depreciation claimed", "Other"],
          [
            ["Marchetti", "$520,000", "$85,000 (kitchen remodel, 2022)", "$9,000 (office, 2021-2025)", "$6,000 of repairs and painting in 2024, expensed as personal costs"],
            ["Pereira", "410,000", "None", "None", ""],
            ["Abernathy", "300,000", "None", "$18,000 (rental, 2019-2020)", ""],
            ["Okoro", "330,000", "$60,000 (roof and addition, 2020)", "None", "Title has been in Leopold's name alone"],
          ],
          { widths: [110, 110, 170, 170, null], align: ["left", "right", "left", "left", "left"] },
        ),
      ),
    ],
    body: [
      p(
        "You are a tax senior at Ridgeview Tax Group, which prepares 2026 returns for the four clients in the exhibits. Each of them sold a home in 2026 and wants to exclude as much of the gain as the law allows under section 121. None of them has any other sale or exchange of a residence.",
      ),
      p(
        "For each client, enter in column B the gain excluded under section 121 and in column C the gain recognized on the sale. Where a client qualifies for a reduced maximum exclusion, figure it in whole months. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("homes", [400, 210, 210], [
        [head("Client"), head("Gain excluded ($)"), head("Gain recognized ($)")],
        [
          cell("Delphine and Abel Marchetti"),
          num(
            500000,
            "Amount realized: $1,240,000 - $62,000 = $1,178,000. Adjusted basis: $520,000 + $85,000 - $9,000 = $596,000; the expensed repairs are not improvements. Realized gain is $582,000. Gain equal to depreciation claimed after May 6, 1997, cannot be excluded, which leaves $573,000 eligible, more than the $500,000 joint limit. Both spouses owned and used the home for 2 of the last 5 years, so they exclude $500,000.",
          ),
          num(
            82000,
            "$582,000 - $500,000 = $82,000: the $9,000 of office depreciation plus $73,000 of gain above the limit. Because the office was a room inside the house, the gain is not split between business and personal use; only the depreciation is taxed apart from the limit.",
          ),
        ],
        [
          cell("Jonah Pereira"),
          num(
            187500,
            "Realized gain: $640,000 - $20,000 - $410,000 = $210,000. Jonah owned and used the condominium for only 18 months (March 1, 2025, to August 31, 2026), but he sold because his place of employment changed: the new office is 325 miles farther from the home than the old one, well past the 50-mile safe harbor. His reduced maximum is $250,000 × 18/24 = $187,500, less than his gain, so he excludes $187,500.",
          ),
          num(
            22500,
            "$210,000 - $187,500 = $22,500, a long-term capital gain because he owned the condominium for more than a year.",
          ),
        ],
        [
          cell("Isadora Abernathy"),
          num(
            240000,
            "Amount realized: $660,000 - $40,000 = $620,000; adjusted basis $300,000 - $18,000 = $282,000; gain $338,000. The $18,000 of depreciation is taxed first. The rest, $320,000, is allocated by time: the 2 years of rental before she moved in are nonqualified use out of 8 years of ownership, so $320,000 × 2/8 = $80,000 cannot be excluded. She excludes $320,000 - $80,000 = $240,000, within the $250,000 limit.",
          ),
          num(
            98000,
            "$18,000 of gain equal to the depreciation plus $80,000 allocated to the nonqualified use = $98,000 ($338,000 - $240,000).",
          ),
        ],
        [
          cell("Leopold and Bettina Okoro"),
          num(
            250000,
            "Realized gain: $735,000 - $35,000 - ($330,000 + $60,000) = $310,000. The $500,000 limit requires both spouses to meet the use test. Bettina lived in the house only 16 months, and wanting a larger home is not a change of employment, health or an unforeseen circumstance, so she has no exclusion of her own. On a joint return the limit is then the sum of what each spouse would get alone: Leopold's $250,000 plus Bettina's $0.",
          ),
          num(60000, "$310,000 - $250,000 = $60,000, long-term capital gain."),
        ],
      ]),
      p("Select the best answer from the list provided."),
      grid("character", [470, 350], [
        [head("Question"), head("Answer")],
        [
          cell(
            "How is the part of the Marchettis' recognized gain that equals the depreciation on Abel's office taxed?",
          ),
          pick(
            [
              "As ordinary income under section 1245",
              "As unrecaptured section 1250 gain, at a rate of up to 25%",
              "As long-term capital gain at the 0%, 15% or 20% rates",
              "As short-term capital gain, taxed at ordinary rates",
            ],
            "As unrecaptured section 1250 gain, at a rate of up to 25%",
            "An office in a home is depreciated straight-line as part of a building, which is section 1250 property, so there is no ordinary recapture. Gain equal to the straight-line depreciation is unrecaptured section 1250 gain, taxed at a maximum rate of 25%; the rest of the recognized gain is long-term capital gain.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-TCP-00005 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00005",
    title: "Estimated tax: safe harbors and curing underpaid installments",
    blueprint: "I-A",
    skill: "Application",
    reference: "/tcp/individual-compliance-and-tax-planning/health-accounts-deductions-and-estimated-tax",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "projection",
        "2026 Tax Projection",
        p(
          "**Corwin Kessler LLP**\n**Hadley and Simone Fairbairn, married filing jointly**\n**Projection of 2026 federal tax, December 1, 2026**",
        ),
        table(
          ["Item", "Amount"],
          [
            ["Wages (Hadley)", "$310,000"],
            ["Schedule C net profit (Simone, consulting)", "115,000"],
            ["Qualified dividends and long-term capital gains", "60,000"],
            ["Deduction for one-half of self-employment tax", "(8,125)"],
            ["**Adjusted gross income**", "**$476,875**"],
            ["Income tax (regular tax after credits)", "$80,575"],
            ["Self-employment tax (Schedule SE)", "16,249"],
            ["Additional Medicare Tax (Form 8959)", "1,496"],
            ["Net investment income tax (Form 8960)", "2,280"],
            ["**Total tax**", "**$100,600**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "The projection includes every item expected through December 31, 2026. The Fairbairns are not subject to the alternative minimum tax and have no refundable credits.",
        ),
      ),
      exhibit(
        "payments",
        "Payments Record",
        p("**Corwin Kessler LLP**\n**Fairbairn: 2026 payments, with Hadley's withholding projected through December 31 under his current Form W-4**"),
        table(
          ["Item", "Amount"],
          [
            ["Federal income tax withheld (Form W-2, box 2)", "$46,010"],
            ["Social Security tax withheld (box 4)", "11,439"],
            ["Medicare tax withheld (box 6), including $990 of Additional Medicare Tax", "5,485"],
            ["Federal estimated tax paid by Simone on April 15, 2026", "5,000"],
            ["Federal estimated tax paid by Simone on June 15, 2026", "5,000"],
            ["Federal estimated tax paid by Simone on September 15, 2026", "5,000"],
            ["State estimated tax paid (four payments of $3,000)", "12,000"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p("**From the 2025 federal return, as filed:** adjusted gross income $402,000; total tax $76,000."),
      ),
      exhibit(
        "email",
        "Email from Client",
        fields(
          ["From:", "Hadley Fairbairn"],
          ["To:", "Corwin Kessler LLP"],
          ["Sent:", "December 2, 2026"],
          ["Subject:", "Underpayment penalty"],
        ),
        p(
          "Simone's business had a much better year than we planned, and we only paid $5,000 a quarter. I can change my W-4 so that extra tax comes out of my last two paychecks in December, or Simone can send a check with the January estimate. Which is better, and how much do we need so that there is no penalty at all? We do not mind owing a balance in April as long as there is no penalty. Also, what should we plan on paying in for 2027?",
        ),
      ),
    ],
    body: [
      p(
        "Hadley and Simone Fairbairn, who file jointly, are clients of Corwin Kessler LLP, where you are a tax staff member. The firm's projection of their 2026 tax, a record of their 2026 payments and Hadley's email are in the exhibits. You have been asked to work out what the Fairbairns must pay to avoid any underpayment penalty for 2026.",
      ),
      p(
        "Complete the table below. Enter whole numbers. Assume that the amounts in the projection are final and that the Fairbairns follow the plan described in each row.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("The 2026 tax used in the test based on 90% of the current year's tax"),
          num(
            100600,
            "The tax for the estimated tax rules includes regular tax after credits, self-employment tax, Additional Medicare Tax and the NIIT: $80,575 + $16,249 + $1,496 + $2,280 = $100,600. The employee share of Social Security and Medicare tax is not part of it.",
          ),
        ],
        [
          cell("Required annual payment for 2026"),
          num(
            83600,
            "The lesser of 90% × $100,600 = $90,540 or, because 2025 AGI of $402,000 exceeded $150,000, 110% × $76,000 = $83,600. Using 100% of the 2025 tax ($76,000) is the mistake to avoid.",
          ),
        ],
        [
          cell("Required amount of each of the four installments"),
          num(20900, "Each installment is 25% of the required annual payment: $83,600 × 25% = $20,900."),
        ],
        [
          cell(
            "Additional federal income tax that must be withheld from Hadley's December paychecks so that no installment is underpaid",
          ),
          num(
            21600,
            "Withholding already projected is $46,010 + $990 of Additional Medicare Tax = $47,000, and estimates paid total $15,000. $83,600 - $47,000 - $15,000 = $21,600. Withholding is treated as paid in four equal parts, so each quarter gets ($47,000 + $21,600) ÷ 4 = $17,150, plus the $5,000 estimates: $22,150 for each of the first three installments and $17,150 plus $3,750 carried over for the fourth, all at least $20,900.",
          ),
        ],
        [
          cell("Balance due with the 2026 return if the Fairbairns follow the December withholding plan"),
          num(
            17000,
            "$100,600 - $47,000 - $15,000 - $21,600 = $17,000. The safe harbor protects against the penalty, not against a balance due, so this amount is paid by April 15, 2027, without a penalty.",
          ),
        ],
        [
          cell("Required annual payment for 2027 under the test based on the prior year's tax"),
          num(
            110660,
            "The Fairbairns' 2026 AGI of $476,875 exceeds $150,000, so the prior-year test for 2027 is 110% × $100,600 = $110,660.",
          ),
        ],
      ]),
      p(
        "For each item in column A, select from the list in column B how it is treated in applying the estimated tax rules for 2026. " +
          ANY_TIMES,
      ),
      grid("treatment", [470, 350], [
        [head("Item"), head("Treatment")],
        [
          cell("The $990 of Additional Medicare Tax withheld from Hadley's wages"),
          pick(
            [
              "Part of the tax for the safe harbor tests only",
              "A payment treated as made in equal parts on the installment dates",
              "A payment made on the date it is paid",
              "Neither part of the tax nor a payment",
            ],
            "A payment treated as made in equal parts on the installment dates",
            "Additional Medicare Tax withheld by an employer is credited against the tax like income tax withholding, so it is withholding for the estimated tax rules and is treated as paid evenly through the year, whenever it was withheld.",
          ),
        ],
        [
          cell("Simone's estimated payment of June 15, 2026"),
          pick(
            [
              "Part of the tax for the safe harbor tests only",
              "A payment treated as made in equal parts on the installment dates",
              "A payment made on the date it is paid",
              "Neither part of the tax nor a payment",
            ],
            "A payment made on the date it is paid",
            "Estimated tax payments count on the date they are made, unlike withholding, which is spread evenly over the four installments unless the taxpayer shows the actual dates.",
          ),
        ],
        [
          cell("The $11,439 of Social Security tax withheld from Hadley's wages"),
          pick(
            [
              "Part of the tax for the safe harbor tests only",
              "A payment treated as made in equal parts on the installment dates",
              "A payment made on the date it is paid",
              "Neither part of the tax nor a payment",
            ],
            "Neither part of the tax nor a payment",
            "The employee's share of Social Security tax is a separate payroll tax, fully paid through withholding. It is not part of the return's total tax and does not count as a payment of it.",
          ),
        ],
        [
          cell(
            "Instead of the extra December withholding, Simone pays the same amount as an estimated payment on January 15, 2027. What is the result?",
          ),
          pick(
            [
              "No penalty on any installment",
              "A penalty on the first three installments only",
              "A penalty on the fourth installment only",
              "A penalty on all four installments",
            ],
            "A penalty on the first three installments only",
            "Each of the first three installments was paid $11,750 + $5,000 = $16,750 against $20,900 required, and a January payment cures those shortfalls only from January 15, so the penalty runs on them until then. By January 15 the total paid, $47,000 + $15,000 + $21,600 = $83,600, meets the required annual payment, so the fourth installment is not underpaid.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-TCP-00006 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00006",
    title: "Passive activity losses: the $25,000 rental allowance, phase-out and suspended losses",
    blueprint: "I-B",
    skill: "Analysis",
    reference: "/tcp/passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "organizer",
        "Client Organizer Summary",
        p("**Corinne Faulkner, single: 2026 income, from the client's organizer and source documents**"),
        table(
          ["Source", "Amount"],
          [
            ["Wages, Hollins Regional Hospital (Form W-2, box 1)", "$109,000"],
            ["Taxable interest (Forms 1099-INT)", "2,400"],
            ["Qualified dividends (Forms 1099-DIV)", "3,600"],
            ["Larch Street rental house, net loss (see Rental Records)", "(24,000)"],
            ["Birchwood Court condominium, 40% share of net loss (see Rental Records)", "(8,000)"],
            ["Granite Fork Brewing LP, ordinary business income (Schedule K-1, box 1)", "5,000"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "Corinne made no IRA contributions, received no Social Security benefits and paid no student loan interest. Her 2025 return showed no suspended passive losses.",
        ),
      ),
      exhibit(
        "rentals",
        "Rental Records",
        p("**Corinne Faulkner: rental activities, 2026**"),
        table(
          ["", "Larch Street house", "Birchwood Court condominium"],
          [
            ["Corinne's ownership", "100%", "40% (her brother owns 60%)"],
            ["Corinne's role", "Screens tenants, sets the rent and approves repairs", "Approves tenants, rent and repairs jointly with her brother; a management company collects rent"],
            ["Rents (Corinne's share)", "$26,400", "$12,000"],
            ["Expenses, including depreciation (Corinne's share)", "50,400", "20,000"],
            ["Net loss (Corinne's share)", "(24,000)", "(8,000)"],
            ["Personal use", "None", "None"],
          ],
          { widths: [190, null, null] },
        ),
        p("**Granite Fork Brewing LP**"),
        ul(
          "Corinne is a limited partner and spent no time in the business in 2026.",
          "Schedule K-1, box 1, ordinary business income: $5,000. Box 19, cash distributions: $3,000.",
        ),
      ),
      exhibit(
        "draft",
        "Draft Passive Loss Worksheet",
        p("**Draft prepared by tax staff, 2026 return of Corinne Faulkner**"),
        table(
          ["Line", "Description", "Draft amount"],
          [
            ["1", "Modified AGI (wages, interest, dividends and Granite Fork income)", "$120,000"],
            ["2", "Net loss from rental real estate with active participation (Larch Street and Birchwood Court)", "32,000"],
            ["3", "Income from other passive activities (Granite Fork reported as nonpassive, so none)", "0"],
            ["4", "Special allowance: $25,000 - 50% × ($120,000 - $100,000)", "15,000"],
            ["5", "Rental losses deducted in 2026", "15,000"],
            ["6", "Suspended loss carried to 2027: $32,000 - $15,000", "17,000"],
            ["7", "Part of line 6 allocated to Larch Street: $17,000 × 24/32", "12,750"],
            ["8", "Adjusted gross income: $109,000 + $2,400 + $3,600 + $5,000 - $15,000", "105,000"],
          ],
          { widths: [50, null, 130], align: ["left", "left", "right"] },
        ),
        p(
          "**Firm guidance:** For the $25,000 allowance, modified AGI is AGI figured without the passive activity loss (passive losses count only to the extent of passive income) and without any IRA deduction, taxable Social Security benefits or student loan interest deduction.",
        ),
      ),
    ],
    body: [
      p(
        "Corinne Faulkner, who is single, owns two rental properties and a limited partnership interest. You are reviewing the draft worksheet that a staff member at your firm prepared to apply the passive activity loss rules to her 2026 return. The documents behind it are in the exhibits. All of Corinne's losses clear the basis and at-risk limits, and the excess business loss limit does not apply.",
      ),
      p(
        "For each line of the draft worksheet, enter in column C the correct amount, whether or not it differs from the draft amount. Enter whole numbers, and enter every loss as a positive number. If an amount is zero, enter a zero.",
      ),
      grid("worksheet", [420, 170, 230], [
        [head("Line"), head("Draft amount"), head("Correct amount ($)")],
        [
          cell("1. Modified AGI for the special allowance"),
          cell("$120,000", "right"),
          num(
            115000,
            "Modified AGI is figured without the passive activity loss, so passive losses count only up to passive income: Granite Fork's $5,000 is offset by $5,000 of rental losses. $109,000 + $2,400 + $3,600 + $5,000 - $5,000 = $115,000. The draft added the $5,000 of passive income but left out the losses it absorbs.",
          ),
        ],
        [
          cell("2. Net loss from rental real estate with active participation"),
          cell("32,000", "right"),
          num(
            32000,
            "Corinne actively participates in both rentals: she makes the management decisions for Larch Street, and her 40% interest in Birchwood Court is at least 10% and she approves tenants, rent and repairs. $24,000 + $8,000 = $32,000. The draft is right.",
          ),
        ],
        [
          cell("3. Income from other passive activities"),
          cell("0", "right"),
          num(
            5000,
            "Granite Fork is a trade or business in which Corinne, a limited partner who spent no time in it, does not materially participate, so its $5,000 of income is passive. The $3,000 distribution does not matter here.",
          ),
        ],
        [
          cell("4. Special allowance"),
          cell("15,000", "right"),
          num(
            17500,
            "$25,000 - 50% × ($115,000 - $100,000) = $17,500. The allowance applies to the net passive loss after passive income, $32,000 - $5,000 = $27,000, which exceeds $17,500, so the full $17,500 is allowed.",
          ),
        ],
        [
          cell("5. Rental losses deducted in 2026"),
          cell("15,000", "right"),
          num(
            22500,
            "Passive income absorbs $5,000 of the rental losses first, and the allowance lets another $17,500 offset nonpassive income: $5,000 + $17,500 = $22,500.",
          ),
        ],
        [
          cell("6. Suspended loss carried to 2027"),
          cell("17,000", "right"),
          num(9500, "$32,000 of rental losses - $22,500 deducted = $9,500."),
        ],
        [
          cell("7. Part of line 6 allocated to Larch Street"),
          cell("12,750", "right"),
          num(
            7125,
            "The suspended loss is allocated among the loss activities in proportion to their losses: $9,500 × $24,000 ÷ $32,000 = $7,125. The other $2,375 belongs to Birchwood Court.",
          ),
        ],
        [
          cell("8. Adjusted gross income"),
          cell("105,000", "right"),
          num(
            97500,
            "$109,000 + $2,400 + $3,600 + $5,000 of Granite Fork income - $22,500 of rental losses = $97,500.",
          ),
        ],
      ]),
      p("Select the best answer from the list provided."),
      grid("sale", [470, 350], [
        [head("Question"), head("Answer")],
        [
          cell(
            "In 2027, Corinne sells the Larch Street house to an unrelated buyer in a fully taxable sale. How is the suspended loss allocated to Larch Street treated?",
          ),
          pick(
            [
              "Deductible in full in 2027 against any kind of income",
              "Deductible only against passive income in 2027 and later years",
              "Added to the basis of the house in figuring the gain on the sale",
              "Lost, because the activity has ended",
            ],
            "Deductible in full in 2027 against any kind of income",
            "A fully taxable disposition of an entire interest in a passive activity to an unrelated party releases the activity's suspended losses (§469(g)). They offset any gain on the sale and other passive income first, and the rest is a nonpassive loss deductible against wages and portfolio income. Adding suspended losses to basis is the rule for a gift.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-TCP-00007 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00007",
    title: "At-risk limitation: amount at risk, carryforwards and the passive loss that follows",
    blueprint: "I-B",
    skill: "Analysis",
    reference: "/tcp/passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Partnership Summary",
        p("**Harrow Creek Vineyards LP**\n**Summary of the partnership agreement and financing, prepared for Annika Brandt's file**"),
        ul(
          "Harrow Creek grows grapes and makes wine. Its general partner, Matteo Esquivel, runs the business. Annika Brandt was admitted as a limited partner on January 2, 2025, with a 20% interest in profits, losses and capital.",
          "On admission, Annika contributed $30,000 of cash and a tractor with an adjusted basis of $12,000 and a fair market value of $20,000. On March 1, 2026, she contributed another $10,000 of cash. Limited partners have no obligation to contribute more or to restore a deficit in their capital accounts, and Annika has guaranteed no partnership debt.",
          "Equipment note: Harrow Creek bought its crushing and bottling equipment from Valley Agri Equipment Co. for a note secured only by that equipment. No partner is personally liable on it. Balance: $400,000 at December 31, 2025, and $380,000 at December 31, 2026. The limited partners share it in proportion to their interests.",
          "Bank line of credit: $150,000 owed to Ridgefield Bank at the end of both years. Matteo Esquivel is personally liable for it; the limited partners are not.",
        ),
      ),
      exhibit(
        "k1",
        "Schedules K-1 Summary",
        p("**Annika Brandt: Schedules K-1 (Form 1065) received**"),
        table(
          ["Item", "Harrow Creek 2025", "Harrow Creek 2026", "Kestrel Point 2026"],
          [
            ["Ordinary business income (loss)", "($50,000)", "($18,000)", "$7,000"],
            ["Capital contributed during the year", "$42,000", "$10,000", "$0"],
            ["Distributions", "$0", "$0", "$0"],
            ["Share of nonrecourse liabilities at year end", "$80,000", "$76,000", "$0"],
            ["Share of recourse liabilities at year end", "$0", "$0", "$0"],
            ["Limited partner", "Yes", "Yes", "Yes"],
          ],
          { widths: [null, 150, 150, 150], align: ["left", "right", "right", "right"] },
        ),
        p(
          "Annika bought her limited partnership interest in Kestrel Point Partners LP, a business in which she does not participate, on January 5, 2026. She has no other passive activities, and she has never worked in either partnership's business.",
        ),
      ),
      exhibit(
        "email",
        "Email from Senior",
        fields(
          ["From:", "Engagement senior"],
          ["To:", "Tax staff"],
          ["Sent:", "February 22, 2027"],
          ["Subject:", "Annika Brandt: Harrow Creek carryovers"],
        ),
        p(
          "Annika's 2025 return was prepared by another firm, which deducted the whole $50,000 Harrow Creek loss against her salary. We will amend it. Please rebuild Harrow Creek's basis, at-risk and passive loss figures from the start, for 2025 and 2026, so we can file the amended 2025 return and prepare 2026 correctly. Her outside basis and amount at risk were both zero before she was admitted.",
        ),
      ),
    ],
    body: [
      p(
        "Annika Brandt, who is single, is a limited partner in Harrow Creek Vineyards LP and, from 2026, in Kestrel Point Partners LP. Your firm is preparing her 2026 return and amending her 2025 return. The engagement senior's email, a summary of Harrow Creek's agreement and financing, and the Schedules K-1 she received are in the exhibits. Annika's losses are not limited by the excess business loss rules.",
      ),
      p(
        "**Part 1.** For each item in column A, select in column B its effect on Annika's outside basis in Harrow Creek and on her amount at risk in the activity. " +
          ANY_TIMES,
      ),
      grid("effects", [470, 350], [
        [head("Item"), head("Effect")],
        [
          cell("The tractor Annika contributed on admission"),
          pick(
            [
              "Increases both basis and the amount at risk",
              "Increases basis but not the amount at risk",
              "Increases the amount at risk but not basis",
              "Increases neither basis nor the amount at risk",
            ],
            "Increases both basis and the amount at risk",
            "Property contributed to the activity increases both outside basis and the amount at risk, by its adjusted basis of $12,000, not its $20,000 fair market value.",
          ),
        ],
        [
          cell("Annika's share of the equipment note owed to Valley Agri Equipment Co."),
          pick(
            [
              "Increases both basis and the amount at risk",
              "Increases basis but not the amount at risk",
              "Increases the amount at risk but not basis",
              "Increases neither basis nor the amount at risk",
            ],
            "Increases basis but not the amount at risk",
            "A partner's share of partnership liabilities, recourse or nonrecourse, is part of outside basis under §752. The note is nonrecourse, so it is not at risk. The exception for qualified nonrecourse financing covers only real property, and never debt owed to the person who sold the property.",
          ),
        ],
        [
          cell("The Ridgefield Bank line of credit"),
          pick(
            [
              "Increases both basis and the amount at risk",
              "Increases basis but not the amount at risk",
              "Increases the amount at risk but not basis",
              "Increases neither basis nor the amount at risk",
            ],
            "Increases neither basis nor the amount at risk",
            "A recourse liability is shared by the partners who bear the economic risk of loss. Only the general partner is personally liable, and the limited partners have no obligation to contribute, so Annika's share is zero (as her K-1 shows) and she is not at risk for any of it.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For the Harrow Creek activity, enter the amounts below for each year. Enter whole numbers, and enter losses as positive numbers. If an amount is zero, enter a zero.",
      ),
      grid("schedule", [420, 200, 200], [
        [head("Harrow Creek Vineyards LP"), head("2025 ($)"), head("2026 ($)")],
        [
          cell("Loss allowed under the at-risk rules for the year, including any carryforward"),
          num(
            42000,
            "2025: basis is $30,000 + $12,000 + $80,000 = $122,000, so the whole $50,000 clears the basis limit. The amount at risk is only the cash and the tractor's basis, $42,000, so $42,000 clears the at-risk limit.",
          ),
          num(
            10000,
            "2026: the amount at risk starts at $42,000 - $42,000 = $0 and rises by the $10,000 contribution. The year's $18,000 loss plus the $8,000 carryforward is $26,000, of which $10,000 is allowed. The $4,000 drop in her share of the note does not change the amount at risk.",
          ),
        ],
        [
          cell("Loss suspended under the at-risk rules and carried to the next year"),
          num(8000, "2025: $50,000 - $42,000 = $8,000, carried forward in the Harrow Creek activity."),
          num(16000, "2026: $26,000 - $10,000 = $16,000, carried to 2027 until Annika's amount at risk increases."),
        ],
        [
          cell("Passive loss suspended at year end (total carried forward under the passive activity rules)"),
          num(
            42000,
            "2025: the $42,000 that cleared the at-risk limit is passive, because a limited partner who does not work in the business does not materially participate. Annika had no passive income in 2025, so all $42,000 is suspended; the other firm should not have deducted it.",
          ),
          num(
            45000,
            "2026: passive losses are the $10,000 that cleared the at-risk limit plus the $42,000 carried from 2025, or $52,000. Kestrel Point's $7,000 of passive income absorbs $7,000, so $45,000 is suspended.",
          ),
        ],
      ]),
      p("Answer the following question. Enter a whole number."),
      grid("basis", [520, 300], [
        [head("Question"), head("Amount ($)")],
        [
          cell("What is Annika's outside basis in Harrow Creek at December 31, 2026?"),
          num(
            60000,
            "$122,000 - $50,000 = $72,000 at the end of 2025: basis falls by the whole loss that cleared the basis limit, even the part the at-risk rules suspended. In 2026: $72,000 + $10,000 contributed - $4,000 decrease in her share of the note (a deemed distribution) - $18,000 loss = $60,000.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-TCP-00008 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00008",
    title: "Kiddie tax and section 529 plan distributions",
    blueprint: "I-A",
    skill: "Application",
    reference: "/tcp/individual-compliance-and-tax-planning/individual-compliance-and-tax-planning",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "family",
        "Family Information",
        p("**Graham and Odile Ashby, married filing jointly: the children's 2026 information**"),
        table(
          ["", "Mira", "Thaddeus", "Clio"],
          [
            ["Age at December 31, 2026", "16", "19", "18"],
            ["School", "High school", "Full-time college student", "Graduated from high school in June 2026; not a student"],
            ["Wages", "$3,000", "$9,000", "$26,000"],
            ["Taxable interest (custodial accounts funded by their grandmother)", "$7,200", "$3,500", "$4,000"],
            ["Tax-exempt municipal bond interest", "$1,000", "$0", "$0"],
            ["Total support for the year, from all sources", "$21,000", "$31,000", "$24,000"],
          ],
          { widths: [230, null, null, null] },
        ),
        ul(
          "Each child files a single return, claims the standard deduction and has no other income. No estimated tax was paid and no income tax was withheld for any child.",
          "Graham and Odile's marginal rate is 32%, and all of their children's net unearned income stays within their 32% bracket.",
        ),
      ),
      exhibit(
        "amounts",
        "2026 Amounts",
        p("**Amounts for 2026 used by the firm**"),
        table(
          ["Item", "Amount"],
          [
            ["Standard deduction of a dependent", "Greater of $1,350 or earned income plus $450 (not more than $16,100)"],
            ["Unearned income of a child taxed at the parents' rate", "Amount above $2,700"],
            ["Single filer: 10% bracket", "Taxable income up to $12,400"],
            ["Section 529 plan: tax-free K-12 tuition per beneficiary", "$20,000"],
          ],
          { widths: [null, 330] },
        ),
      ),
      exhibit(
        "college",
        "Form 1099-Q and College Statement",
        p("**Form 1099-Q for 2026, Cascade State 529 Plan**"),
        table(
          ["Box", "Entry"],
          [
            ["Recipient (account owner)", "Lorraine Ashby"],
            ["Designated beneficiary", "Thaddeus Ashby"],
            ["1 Gross distribution", "$30,000"],
            ["2 Earnings", "$12,000"],
            ["3 Basis", "$18,000"],
            ["Paid to", "Recipient (account owner)"],
          ],
          { widths: [null, 220], align: ["left", "right"] },
        ),
        p("**Wexford University: Thaddeus Ashby, charges and credits for 2026**"),
        table(
          ["Item", "Amount"],
          [
            ["Tuition and required fees", "$15,000"],
            ["On-campus housing and meal plan (within the university's cost-of-attendance allowance)", "8,000"],
            ["Student health insurance", "1,100"],
            ["Dean's Scholarship, applied to tuition (tax-free)", "(2,000)"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "Lorraine also paid $900 for Thaddeus's required textbooks, $1,300 for a laptop he uses for his coursework, and $600 for his flights home. No education credit will be claimed for Thaddeus for 2026.",
        ),
      ),
    ],
    body: [
      p(
        "Graham and Odile Ashby are clients of your firm, which also prepares the 2026 returns of their three children and of Graham's mother, Lorraine Ashby. The children's information, the 2026 amounts the firm uses, and the documents for a section 529 plan that Lorraine owns for Thaddeus are in the exhibits.",
      ),
      p(
        "**Part 1.** For Thaddeus and Clio, select in column B whether the child's unearned income is subject to the kiddie tax for 2026 and, if it is not, why. " +
          ANY_TIMES,
      ),
      grid("kiddie", [420, 400], [
        [head("Child"), head("Kiddie tax for 2026")],
        [
          cell("Thaddeus"),
          pick(
            [
              "Subject to the kiddie tax",
              "Not subject: earned income is more than half of the child's support",
              "Not subject: unearned income is not more than $2,700",
              "Not subject: the child is too old",
            ],
            "Subject to the kiddie tax",
            "A full-time student who is 19 through 23 at year end is covered if his earned income is not more than half of his own support. Thaddeus's $9,000 of wages is less than half of $31,000 ($15,500), and his $3,500 of interest exceeds $2,700, so $800 of it is taxed at his parents' rate.",
          ),
        ],
        [
          cell("Clio"),
          pick(
            [
              "Subject to the kiddie tax",
              "Not subject: earned income is more than half of the child's support",
              "Not subject: unearned income is not more than $2,700",
              "Not subject: the child is too old",
            ],
            "Not subject: earned income is more than half of the child's support",
            "A child who is 18 at year end is covered only if her earned income is not more than half of her support. Clio's $26,000 of wages exceeds half of $24,000 ($12,000), so all of her income is taxed at her own rates even though her interest exceeds $2,700.",
          ),
        ],
      ]),
      p("**Part 2.** Enter the following amounts for Mira's 2026 return. Enter whole numbers."),
      grid("mira", [520, 300], [
        [head("Mira"), head("Amount ($)")],
        [
          cell("Standard deduction"),
          num(
            3450,
            "A dependent's standard deduction is the greater of $1,350 or earned income plus $450: $3,000 + $450 = $3,450.",
          ),
        ],
        [
          cell("Net unearned income taxed at the parents' rate"),
          num(
            4500,
            "Unearned income of $7,200 (the municipal bond interest is not in gross income) less $2,700 = $4,500. It does not exceed her taxable income of $3,000 + $7,200 - $3,450 = $6,750.",
          ),
        ],
        [
          cell("Total income tax"),
          num(
            1665,
            "Net unearned income at the parents' 32%: $4,500 × 32% = $1,440. The rest of her taxable income, $6,750 - $4,500 = $2,250, at her own 10%: $225. Total $1,665.",
          ),
        ],
      ]),
      p("**Part 3.** Select the best answer from the list provided."),
      grid("election", [470, 350], [
        [head("Question"), head("Answer")],
        [
          cell("May Graham and Odile elect to report Mira's 2026 income on their own return instead of filing a return for her?"),
          pick(
            [
              "Yes, because her gross income is less than $13,500",
              "Yes, but only her interest above $2,700",
              "No, because she has earned income",
              "No, because she is under 18",
            ],
            "No, because she has earned income",
            "The parents' election (Form 8814) is available only when the child's income is solely interest and dividends, along with other conditions. Mira's $3,000 of wages rules it out, so she files her own return with Form 8615.",
          ),
        ],
      ]),
      p(
        "**Part 4.** Enter the following amounts for Lorraine's 2026 distribution from the section 529 plan. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("plan", [520, 300], [
        [head("Section 529 plan distribution"), head("Amount ($)")],
        [
          cell("Thaddeus's adjusted qualified higher education expenses for 2026"),
          num(
            23200,
            "Qualified expenses of a student enrolled at least half-time: tuition and fees $15,000, housing and meals within the allowance $8,000, required books $900, and the computer $1,300, or $25,200. Health insurance and travel do not qualify. Less the $2,000 tax-free scholarship: $23,200.",
          ),
        ],
        [
          cell("Amount of the distribution included in Lorraine's gross income"),
          num(
            2720,
            "The distribution exceeds the adjusted expenses by $30,000 - $23,200 = $6,800. Only its earnings share is taxable: $12,000 ÷ $30,000 = 40%, so $6,800 × 40% = $2,720. Lorraine reports it because the plan paid her, the account owner.",
          ),
        ],
        [
          cell("Additional 10% tax on the distribution"),
          num(
            192,
            "The 10% additional tax does not apply to the part of the distribution that does not exceed the $2,000 tax-free scholarship. Earnings in the rest: ($6,800 - $2,000) × 40% = $1,920, and 10% of that is $192.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-TCP-00009 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00009",
    title: "Self-employment tax, the deduction for half, and the Additional Medicare Tax",
    blueprint: "I-A",
    skill: "Application",
    reference: "/tcp/individual-compliance-and-tax-planning/year-end-planning-for-investments-and-retirement",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "marsh",
        "Leona Marsh: 2026 Documents",
        p("**Leona Marsh, single: summary of 2026 income documents**"),
        table(
          ["Document", "Detail", "Amount"],
          [
            ["Form W-2, Lakeview Hospital", "Box 1 wages, after $9,000 of 401(k) deferrals", "$141,000"],
            ["", "Box 3 Social Security wages", "150,000"],
            ["", "Box 5 Medicare wages", "150,000"],
            ["Schedule C, pharmacy consulting", "Net profit", "56,000"],
            ["Form 1099-NEC, Fairmount Community Bank", "Fees for serving on the bank's board of directors; no related expenses", "8,000"],
            ["Schedule K-1, Ashgrove Storage LP", "Ordinary business income; Leona is a limited partner who performs no services and receives no guaranteed payments", "11,000"],
            ["Schedule E, duplex", "Net rental income; Leona provides no services to the tenants beyond those normally provided", "14,000"],
          ],
          { widths: [210, null, 120], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "pruett",
        "Pruett Household: 2026",
        p("**Wendell and Tamsin Pruett, married filing jointly**"),
        ul(
          "Wendell: Schedule C, landscape design business, net profit $210,000. No wages.",
          "Tamsin: Schedule C, pottery studio opened in 2026, net loss ($15,000). No wages.",
          "The two businesses are separate; each spouse owns and runs his or her own.",
          "Interest income: $2,600. The Pruetts have no other income.",
        ),
      ),
      exhibit(
        "rates",
        "2026 Rates",
        p("**Self-employment and Medicare tax rates and limits for 2026**"),
        table(
          ["Item", "Rate or amount"],
          [
            ["Net earnings from self-employment", "92.35% of net profit from self-employment"],
            ["Social Security part of self-employment tax", "12.4%, on net earnings up to $184,500, less the individual's Social Security wages"],
            ["Medicare part of self-employment tax", "2.9%, on all net earnings"],
            ["Additional Medicare Tax", "0.9% of wages and self-employment income above $200,000 (single) or $250,000 (married filing jointly); the threshold for self-employment income is reduced, not below zero, by Medicare wages"],
          ],
          { widths: [250, null] },
        ),
      ),
    ],
    body: [
      p(
        "You are preparing the 2026 returns of two clients: Leona Marsh, a hospital pharmacist who also consults, and Wendell and Tamsin Pruett, who each run a business. Their documents and the 2026 rates are in the exhibits.",
      ),
      p(
        "**Part 1.** For each of Leona's items in column A, select in column B how it is treated for self-employment tax. " + ANY_TIMES,
      ),
      grid("items", [470, 350], [
        [head("Item"), head("Treatment for self-employment tax")],
        [
          cell("Director's fees from Fairmount Community Bank"),
          pick(
            [
              "Net earnings from self-employment",
              "Excluded: distributive share of a limited partner",
              "Excluded: rent from real estate",
              "Excluded: wages subject to FICA",
            ],
            "Net earnings from self-employment",
            "A corporate director is not the corporation's employee in that role, so director's fees are self-employment income, reported with her consulting profit even though no expenses offset them.",
          ),
        ],
        [
          cell("Ordinary business income from Ashgrove Storage LP"),
          pick(
            [
              "Net earnings from self-employment",
              "Excluded: distributive share of a limited partner",
              "Excluded: rent from real estate",
              "Excluded: wages subject to FICA",
            ],
            "Excluded: distributive share of a limited partner",
            "A limited partner's distributive share is excluded from net earnings from self-employment; only guaranteed payments for services would count, and Leona receives none.",
          ),
        ],
        [
          cell("Net rental income from the duplex"),
          pick(
            [
              "Net earnings from self-employment",
              "Excluded: distributive share of a limited partner",
              "Excluded: rent from real estate",
              "Excluded: wages subject to FICA",
            ],
            "Excluded: rent from real estate",
            "Rents from real estate are excluded from self-employment income unless the owner is a dealer or provides substantial services to the occupants, as a hotel does. Leona provides only the usual services.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter the following amounts. Round each amount to the nearest dollar. If an amount is zero, enter a zero.",
      ),
      grid("amounts", [420, 200, 200], [
        [head("Amount"), head("Leona Marsh ($)"), head("Wendell and Tamsin Pruett ($)")],
        [
          cell("Self-employment tax"),
          num(
            5992,
            "Net earnings: ($56,000 + $8,000) × 92.35% = $59,104. Social Security part: her $150,000 of Social Security wages (box 3, not box 1) leave $34,500 of the $184,500 base, and 12.4% × $34,500 = $4,278. Medicare part: 2.9% × $59,104 = $1,714. Total $5,992.",
          ),
          num(
            28502,
            "Each spouse figures self-employment tax separately, so Tamsin's loss does not offset Wendell's profit. Wendell: $210,000 × 92.35% = $193,935; Social Security 12.4% × $184,500 = $22,878; Medicare 2.9% × $193,935 = $5,624. Total $28,502.",
          ),
        ],
        [
          cell("Deduction for one-half of self-employment tax"),
          num(2996, "50% × $5,992 = $2,996, deducted for AGI. The Additional Medicare Tax is not part of it."),
          num(14251, "50% × $28,502 = $14,251, deducted for AGI on the joint return."),
        ],
        [
          cell("Additional Medicare Tax"),
          num(
            82,
            "Leona's wages of $150,000 are below $200,000, so none is due on them. The threshold for her self-employment income is $200,000 - $150,000 = $50,000, and 0.9% × ($59,104 - $50,000) = $82.",
          ),
          num(
            0,
            "The joint threshold is $250,000. The Pruetts' self-employment income is Wendell's $193,935; a loss does not reduce it, and it is below the threshold, so none is due.",
          ),
        ],
      ]),
      p("**Part 3.** Select the best answer from the list provided."),
      grid("loss", [470, 350], [
        [head("Question"), head("Answer")],
        [
          cell("How does Tamsin's $15,000 Schedule C loss affect the Pruetts' 2026 self-employment tax?"),
          pick(
            [
              "It reduces Wendell's net earnings from self-employment by $15,000",
              "It reduces Wendell's net earnings from self-employment by $13,853",
              "It does not affect their self-employment tax",
              "It entitles Tamsin to a refund of self-employment tax",
            ],
            "It does not affect their self-employment tax",
            "On a joint return, each spouse with self-employment income files a separate Schedule SE based on his or her own businesses. Tamsin's loss reduces the couple's AGI as a business loss, but not Wendell's net earnings from self-employment.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-TCP-00010 --------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-TCP-00010",
    title: "Individual return: gross income, adjustments, deductions and taxable income",
    blueprint: "I-A",
    skill: "Application",
    reference: "/tcp/individual-compliance-and-tax-planning/health-accounts-deductions-and-estimated-tax",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "organizer",
        "Client Organizer Summary",
        p("**Malik and Paloma Delgado-Price, married filing jointly: 2026 organizer summary**"),
        table(
          ["Item", "Amount"],
          [
            ["Malik: wages, Brightwater Logistics (Form W-2, box 1)", "$96,400"],
            ["Paloma: wages, Juniper Ridge School District (Form W-2, box 1), January to May and September to December", "41,000"],
            ["Paloma: state unemployment compensation (Form 1099-G), June to August", "4,200"],
            ["Interest on bank savings (Form 1099-INT)", "1,150"],
            ["Interest on city of Harlow general obligation bonds (Form 1099-INT, tax-exempt)", "2,300"],
            ["Dividends, all qualified (Form 1099-DIV)", "3,400"],
            ["Long-term capital gain on sale of mutual fund shares (Form 1099-B)", "5,000"],
            ["Long-term capital loss carryover from 2025", "(8,000)"],
            ["Alimony Malik received from his former spouse, under a 2017 divorce decree never modified", "6,000"],
            ["Child support Paloma received from her former spouse", "3,000"],
            ["Jury duty pay (Paloma)", "300"],
            ["State income tax refund for 2025 (Form 1099-G); the couple took the standard deduction for 2025", "900"],
            ["Gift from Paloma's mother", "20,000"],
            ["Sale of the family's personal car: sold for $9,000, bought for $24,000", "(15,000)"],
          ],
          { widths: [null, 140], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "payments",
        "Payments and Statements",
        p("**Payments and other statements, 2026**"),
        table(
          ["Item", "Amount"],
          [
            ["Malik: qualified overtime compensation (the premium part of overtime pay required by the Fair Labor Standards Act), reported by his employer on his Form W-2 and included in his box 1 wages", "$7,200"],
            ["Malik: contribution to his health savings account, made from the couple's checking account (family HDHP coverage all year)", "4,000"],
            ["Malik: employer contribution to his health savings account, through the cafeteria plan", "1,500"],
            ["Paloma: student loan interest paid on her own qualified education loan (Form 1098-E)", "2,100"],
            ["State income tax withheld and paid", "7,800"],
            ["Real estate taxes on their home", "5,900"],
            ["Home mortgage interest (Form 1098)", "9,600"],
            ["Cash gifts to their church, a public charity", "3,000"],
          ],
          { widths: [null, 140], align: ["left", "right"] },
        ),
        p(
          "The Delgado-Prices have two children, ages 9 and 13. Neither spouse is 65 or older or blind, and neither has tips or car loan interest.",
        ),
      ),
      exhibit(
        "amounts",
        "2026 Amounts",
        p("**Amounts for 2026 used by the firm (married filing jointly)**"),
        table(
          ["Item", "Amount"],
          [
            ["Standard deduction", "$32,200"],
            ["Deduction for qualified overtime compensation", "Up to $25,000; reduced by $100 for each $1,000 of modified AGI over $300,000"],
            ["Charitable deduction for taxpayers who do not itemize (cash gifts to public charities)", "Up to $2,000"],
            ["Charitable deduction for taxpayers who itemize", "Reduced by 0.5% of AGI"],
            ["Cap on state and local taxes", "$40,400"],
            ["Health savings account limit, family coverage", "$8,750"],
            ["Student loan interest deduction", "Up to $2,500; phased out from $175,000 to $205,000 of modified AGI"],
          ],
          { widths: [null, 330] },
        ),
      ),
    ],
    body: [
      p(
        "Malik and Paloma Delgado-Price are married and file a joint return. You are preparing their 2026 return from the organizer, statements and 2026 amounts in the exhibits.",
      ),
      p(
        "**Part 1.** For each item in column A, select in column B how it is treated on the Delgado-Prices' 2026 return. " +
          ANY_TIMES,
      ),
      grid("items", [470, 350], [
        [head("Item"), head("Treatment")],
        [
          cell("Interest on the city of Harlow bonds"),
          pick(
            [
              "Include in gross income",
              "Exclude from gross income",
              "Deduct for AGI",
              "Deduct from AGI",
            ],
            "Exclude from gross income",
            "Interest on state and local government obligations is excluded from gross income under §103. It is reported on the return for information, but it is not part of total income.",
          ),
        ],
        [
          cell("The 2025 state income tax refund"),
          pick(
            [
              "Include in gross income",
              "Exclude from gross income",
              "Deduct for AGI",
              "Deduct from AGI",
            ],
            "Exclude from gross income",
            "A refund is income only to the extent the tax gave a benefit when deducted. The couple took the standard deduction for 2025, so the state tax never reduced their federal tax, and the $900 is excluded.",
          ),
        ],
        [
          cell("Alimony Malik received from his former spouse"),
          pick(
            [
              "Include in gross income",
              "Exclude from gross income",
              "Deduct for AGI",
              "Deduct from AGI",
            ],
            "Include in gross income",
            "Alimony under a divorce instrument executed before 2019, and not modified to adopt the new rules, is still income to the recipient. The 2017 decree has never been modified, so the $6,000 is included.",
          ),
        ],
        [
          cell("Malik's $4,000 contribution to his health savings account"),
          pick(
            [
              "Include in gross income",
              "Exclude from gross income",
              "Deduct for AGI",
              "Deduct from AGI",
            ],
            "Deduct for AGI",
            "An eligible individual's own HSA contribution, made outside payroll, is deducted for AGI. With the employer's $1,500, the total of $5,500 is within the $8,750 family limit.",
          ),
        ],
        [
          cell("The deduction for Malik's qualified overtime compensation"),
          pick(
            [
              "Include in gross income",
              "Exclude from gross income",
              "Deduct for AGI",
              "Deduct from AGI",
            ],
            "Deduct from AGI",
            "The overtime premium stays in wages, and for 2025 through 2028 it is deducted in computing taxable income, below AGI, whether or not the couple itemizes. Modified AGI is far below $300,000, so the full $7,200 is deductible.",
          ),
        ],
      ]),
      p("**Part 2.** Enter the following amounts for the 2026 return. Enter whole numbers."),
      grid("return", [520, 300], [
        [head("Line"), head("Amount ($)")],
        [
          cell("Total income"),
          num(
            149450,
            "Wages $96,400 + $41,000 + unemployment $4,200 + interest $1,150 + dividends $3,400 + net capital loss ($3,000) + alimony $6,000 + jury duty $300 = $149,450. The gain of $5,000 less the $8,000 carryover is a $3,000 net loss, all deductible. Child support, the gift and the refund are excluded, and the loss on the personal car is not deductible.",
          ),
        ],
        [
          cell("Adjusted gross income"),
          num(
            143350,
            "$149,450 - $4,000 HSA contribution - $2,100 student loan interest = $143,350. Modified AGI for the student loan interest deduction is $145,450, below the $175,000 start of the phase-out, so all $2,100 is deductible.",
          ),
        ],
        [
          cell("Total deductions from AGI"),
          num(
            41400,
            "Itemized deductions would be $13,700 of state and local taxes + $9,600 of mortgage interest + $3,000 of gifts less 0.5% × $143,350, or about $25,583, less than the $32,200 standard deduction. Not itemizing, the couple deducts $32,200 + $7,200 for overtime + $2,000 of cash gifts = $41,400.",
          ),
        ],
        [
          cell("Taxable income"),
          num(101950, "$143,350 - $41,400 = $101,950."),
        ],
      ]),
    ],
  },
];
