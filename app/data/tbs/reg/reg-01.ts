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
  rfields,
  review,
  rp,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-REG-00001: Circular 230 ----------------------------------------- */

const C230 = [
  "Required",
  "Permitted, but not required",
  "Permitted only with each affected client's informed consent, confirmed in writing",
  "Prohibited",
];
const c230 = picker(C230);

/* ---- TBS-REG-00005: Return positions and disclosure ---------------------- */

const SOURCES = [
  "Internal Revenue Code section",
  "Final Treasury regulation",
  "Proposed Treasury regulation",
  "Revenue ruling",
  "Private letter ruling issued to another taxpayer",
  "Fifth Circuit Court of Appeals decision",
  "Ninth Circuit Court of Appeals decision",
  "Tax Court regular opinion",
  "Tax Court summary opinion",
  "Tax journal article",
];
const source = picker(SOURCES);

const SUPPORT = [
  "Substantial authority",
  "Reasonable basis, but not substantial authority",
  "Neither substantial authority nor a reasonable basis",
];
const support = picker(SUPPORT);

const DISCLOSURE = [
  "No disclosure is needed",
  "Disclose on Form 8275",
  "Disclose on Form 8275-R",
  "Disclose on Form 8886",
  "Disclosure will not help",
];
const disclosure = picker(DISCLOSURE);

/* ---- TBS-REG-00006: Liability to third parties ---------------------------- */

const APPROACHES = [
  "In a state following any of the three approaches",
  "Only in a state following the Restatement or the foreseeable users approach",
  "Only in a state following the foreseeable users approach",
  "In no state, whichever approach it follows",
];
const approach = picker(APPROACHES);

/* ---- TBS-REG-00010: Organizational, start-up and loan costs ------------- */

const COSTS = [
  "Organizational cost",
  "Start-up cost",
  "Loan cost, amortized over the term of the loan",
  "Capitalized as part of the basis of a depreciable asset",
  "Deductible as an ordinary business expense when incurred",
  "Neither deductible nor amortizable",
];
const costType = picker(COSTS);

export const simulations: TbsQuestion[] = [
  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00001",
    title: "Circular 230: duties and restrictions on practitioners",
    blueprint: "I-A-1",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "partner-email",
        "Email from Managing Partner",
        fields(
          ["From:", "Adaeze Hollis, Managing Partner, Hollis & Vantreese CPAs"],
          ["To:", "Tax senior"],
          ["Sent:", "March 24, 2027"],
          ["Subject:", "Proposals to check against Circular 230"],
        ),
        p(
          "Before Friday's partners' meeting, please check each proposal below against Circular 230. Staff made most of them; a few are mine.",
        ),
        ol(
          "**Cardale Bakery.** While preparing Cardale's 2026 return, staff found that its 2025 return, prepared by another firm, left out $46,000 of catering sales. Cardale has not asked us to do anything about 2025. Proposal: promptly tell Cardale about the omission and explain its consequences under the Code.",
          "**Halberd Logistics.** Last month the IRS opened an examination of Halberd's original 2024 income tax return, and the revenue agent expects to propose a deficiency of about $180,000. Halberd wants us to represent it for a fee of 20% of any reduction we obtain in the deficiency the agent proposes.",
          "**Noor and Elliot Sayer.** We have prepared their joint returns for years. They are divorcing, and the IRS is examining their 2024 joint return. Noor wants us to request innocent spouse relief for her, which would leave the liability with Elliot, and Elliot wants us to represent him in the same examination. I believe we can represent each of them competently and diligently, and no law prohibits it.",
          "**Tobias Wren.** The IRS mailed Tobias's $3,850 federal refund check to our office, the address on his return. He still owes us $600 for the return. Staff proposes to deposit the check in our client trust account and send him the balance.",
          "**Priscilla Odom.** She engaged us on March 22, 2027, to prepare her Form 1040 with one Schedule C, the service in our newspaper advertisement. With software costs up, I would like to charge her $325.",
          "**Fenwick Outdoor Supply.** Fenwick has ended our engagement and refuses to pay our $7,800 fee for its 2026 return, which we have finished but not delivered. It asks for the bank statements, Forms 1099, and prior-year returns it gave us. Our state's law does not let an accountant keep a client's records during a fee dispute. Proposals: hold Fenwick's records until it pays, and hold the 2026 return until it pays.",
          "**Ruxton Dental Group.** We have concluded that a deduction Ruxton wants to claim on its 2026 return has a reasonable basis but not substantial authority, and that disclosing it on Form 8275 would avoid the substantial understatement penalty. Proposal: explain to Ruxton the penalties reasonably likely to apply to the deduction and how disclosure could avoid them.",
          "**Theo Barrow.** Theo gave us a signed schedule of the repair expenses on his rental house for 2026, $6,300 in all. Nothing in it looks incorrect, inconsistent, or incomplete. Proposal: prepare his return from the schedule without asking for the invoices.",
        ),
        p("Adaeze"),
      ),
      exhibit(
        "advertisement",
        "Newspaper Advertisement",
        p("**Ridgefield Courier**, classified section\nRan every Thursday from January 7 through March 4, 2027"),
        p("**Hollis & Vantreese CPAs**\nTax return preparation and IRS representation since 2004", "center"),
        table(
          ["Service", "Fixed fee"],
          [
            ["Form 1040 with standard deduction, no schedules", "$190"],
            ["Form 1040 with one Schedule C", "$275"],
            ["Form 1040 with itemized deductions", "$240"],
            ["Representation in IRS examinations", "$185 an hour"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p("Call 555-0142 for an appointment. Evening hours through April 15.", "center"),
      ),
    ],
    body: [
      p(
        "Hollis & Vantreese CPAs is a 14-person CPA firm whose partners prepare returns and represent clients before the IRS. You are a tax senior, and the managing partner has asked you to review several proposals before a partners' meeting. The proposals are described in the exhibits above.",
      ),
      p(
        "For each proposed action in column A, select in column B how Treasury Department Circular 230 treats it. Assume that the facts in the exhibits are complete and that the firm's practitioners are CPAs in good standing. " +
          ANY_TIMES,
      ),
      grid("circular-230", [470, 345], [
        [head("Proposed action"), head("Under Circular 230, the action is")],
        [
          cell("Promptly advise Cardale Bakery of the omission from its 2025 return and of its consequences under the Code"),
          c230(
            "Required",
            "Circular 230 §10.21 requires a practitioner who knows that a client has made an error in or omission from a return to advise the client promptly of it and of its consequences. That holds even though another firm prepared the 2025 return. The duty runs to the client: there is no duty to tell the IRS, and whether to amend is Cardale's decision.",
          ),
        ],
        [
          cell("Represent Halberd Logistics in the examination for 20% of any reduction in the proposed deficiency"),
          c230(
            "Permitted, but not required",
            "Contingent fees are generally barred for matters before the IRS, but §10.27 allows one for services in connection with the IRS's examination of, or challenge to, an original return. Halberd's original 2024 return is under examination, so the fee may be charged, though nothing requires it.",
          ),
        ],
        [
          cell("Represent both Noor and Elliot Sayer in the examination of their 2024 joint return"),
          c230(
            "Permitted only with each affected client's informed consent, confirmed in writing",
            "Seeking innocent spouse relief for Noor is directly adverse to Elliot, a conflict of interest under §10.29. The firm may still represent both if it reasonably believes it can represent each competently and diligently, the law does not prohibit it, and each spouse gives informed consent, confirmed in writing no later than 30 days after the consent. The first two conditions are met, so consent decides it.",
          ),
        ],
        [
          cell("Deposit Tobias Wren's refund check in the firm's client trust account and send him the balance after the $600 fee"),
          c230(
            "Prohibited",
            "Section 10.31 bars a practitioner from endorsing or otherwise negotiating a client's federal tax refund check, including directing the payment into an account the practitioner or the firm owns or controls. A client trust account is such an account. The check goes to Tobias, and the fee is collected separately.",
          ),
        ],
        [
          cell("Charge Priscilla Odom $325 to prepare her Form 1040 with one Schedule C"),
          c230(
            "Prohibited",
            "Under §10.30, a practitioner that publishes a fixed fee must keep to it for at least 30 calendar days after the last date it was published. The advertisement last ran on March 4, 2027, and Priscilla engaged the firm on March 22, within 30 days, so the firm may charge no more than the $275 advertised. Rising costs do not change that.",
          ),
        ],
        [
          cell("Hold the bank statements, Forms 1099, and prior-year returns Fenwick gave the firm until Fenwick pays the $7,800 fee"),
          c230(
            "Prohibited",
            "Section 10.28 requires a practitioner, at the client's request, to return promptly the client's records needed for its federal tax obligations, even during a fee dispute; the firm may keep copies. The duty narrows to records that must be attached to the return only where state law lets a practitioner keep records in a fee dispute, and Fenwick's state does not.",
          ),
        ],
        [
          cell("Hold the 2026 return the firm prepared for Fenwick until Fenwick pays the fee for it"),
          c230(
            "Permitted, but not required",
            "Under §10.28, the client's records do not include a return the practitioner prepared and is withholding until the client pays the fee for it. The firm may hold back the 2026 return, though it is free to deliver it.",
          ),
        ],
        [
          cell("Tell Ruxton Dental Group the penalties reasonably likely to apply to the deduction and how disclosure could avoid them"),
          c230(
            "Required",
            "Section 10.34(c) requires a practitioner who advises on a return position to inform the client of any penalties reasonably likely to apply to it and of any opportunity to avoid them by disclosure. A position with a reasonable basis but no substantial authority is exposed to the substantial understatement penalty unless it is disclosed, so Ruxton must be told.",
          ),
        ],
        [
          cell("Prepare Theo Barrow's return from his signed schedule of repair expenses without examining the invoices"),
          c230(
            "Permitted, but not required",
            "Under §10.34(d), a practitioner may generally rely in good faith, without verification, on information a client furnishes, and must ask further questions only if it appears incorrect, inconsistent, or incomplete. Nothing about Theo's schedule does, so relying on it is allowed and examining invoices is not required.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00002",
    title: "Tax return preparer penalties: amounts under §6694 and §6695",
    blueprint: "I-A-2",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "findings",
        "Summary of IRS Findings",
        p(
          "**Preparer penalty examinations, 2027 filing season**\nPrepared by our firm from the revenue agents' reports. All returns listed were filed in 2027.",
        ),
        table(
          ["No.", "Preparer", "Facts found by the IRS"],
          [
            [
              "1",
              "Ilse Navarro, CPA",
              "Prepared and signed Gideon Kemp's 2026 return for a $3,600 fee. The return claimed a deduction, not disclosed, for which there was no substantial authority, as Navarro should have known. The understatement of tax was $14,200. The position is not a tax shelter or reportable transaction, and Navarro has no reasonable cause.",
            ],
            [
              "2",
              "Ilse Navarro, CPA",
              "Prepared and signed Wren Lusk's 2026 return for a $7,000 fee. A deduction with a reasonable basis but not substantial authority was disclosed on Form 8275. The IRS disallowed it, producing a $9,800 understatement. The position is not a tax shelter or reportable transaction.",
            ],
            [
              "3",
              "Marcus Delaney",
              "Prepared and signed Rosa Ortega's 2026 return for a $1,500 fee. It took an undisclosed position that lacked substantial authority, as Delaney should have known, and that is not a tax shelter or reportable transaction. The position produced a $2,300 understatement of tax. Delaney has no reasonable cause.",
            ],
            [
              "4",
              "Marcus Delaney",
              "Prepared and signed Neil Pruett's 2026 return for a $4,000 fee and willfully added fictitious deductions to it. The IRS first assessed the §6694(a) penalty of $2,000 for this return, which Delaney paid. It now asserts the §6694(b) penalty for the same return.",
            ],
            [
              "5",
              "Odette Brandt, EA",
              "Prepared and signed 780 returns for clients. Her preparer tax identification number (PTIN) was left off 540 of them.",
            ],
            [
              "6",
              "Odette Brandt, EA",
              "Endorsed three clients' federal refund checks, totaling $11,460, and deposited them in her business bank account.",
            ],
            [
              "7",
              "Silas Kerr",
              "Prepared Lena Yates's 2026 return, which uses head of household filing status and claims the earned income credit, the child tax credit, the American opportunity credit, and the child and dependent care credit. Kerr did not complete Form 8867 or keep any record of his computations or of questions asked.",
            ],
            [
              "8",
              "Silas Kerr",
              "Did not sign 9 of the returns he prepared for clients for a fee. He also did not sign his sister's return, which he prepared without charge.",
            ],
          ],
          { widths: [50, 150, null], align: ["left", "left", "left"] },
        ),
      ),
      exhibit(
        "penalty-amounts",
        "Section 6695 Penalty Amounts",
        p(
          "**Penalties under §6695 for failures relating to returns filed in 2027**\nSource: Rev. Proc. 2025-32, section 4.54",
        ),
        table(
          ["Failure", "Per return or check", "Maximum for the calendar year"],
          [
            ["Failure to furnish a copy to the taxpayer, §6695(a)", "$65", "$33,000"],
            ["Failure to sign the return, §6695(b)", "$65", "$33,000"],
            ["Failure to furnish an identifying number, §6695(c)", "$65", "$33,000"],
            ["Failure to retain a copy or list, §6695(d)", "$65", "$33,000"],
            ["Negotiation of a client's refund check, §6695(f)", "$665 per check", "No limit"],
            ["Failure to be diligent, §6695(g)", "$665 per failure", "No limit"],
          ],
          { widths: [null, 160, 190], align: ["left", "right", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm represents four tax return preparers in IRS examinations of their 2027 filing season. Each is a sole proprietor who prepares and signs, for a fee, every return of his or her practice, unless the facts say otherwise. The IRS's findings, which the preparers do not dispute, are summarized in the exhibits above.",
      ),
      p(
        "For each finding in column A, enter in column B the amount of the penalty the IRS may impose on the preparer under §6694 or §6695 for that finding. Enter whole numbers. If no penalty applies, enter a zero.",
      ),
      grid("preparer-penalties", [570, 245], [
        [head("Finding"), head("Penalty ($)")],
        [
          cell("1. Navarro: undisclosed deduction on Gideon Kemp's return"),
          num(
            1800,
            "Section 6694(a) applies when an understatement results from an undisclosed position without substantial authority that the preparer knew or should have known about. The penalty is the greater of $1,000 or 50% of the income derived from the return: 50% × $3,600 = $1,800. The $14,200 understatement is not the base.",
          ),
        ],
        [
          cell("2. Navarro: disclosed deduction on Wren Lusk's return"),
          num(
            0,
            "A position disclosed on Form 8275 needs only a reasonable basis to escape §6694(a), unless it is a tax shelter or reportable transaction, and this one has a reasonable basis. No penalty applies; the $7,000 fee would have mattered only if the position were unreasonable.",
          ),
        ],
        [
          cell("3. Delaney: undisclosed position on Rosa Ortega's return"),
          num(
            1000,
            "The undisclosed position lacked substantial authority and caused an understatement, so §6694(a) applies. 50% × $1,500 = $750, which is less than the $1,000 minimum, so the penalty is $1,000. The $2,300 understatement is not the base.",
          ),
        ],
        [
          cell("4. Delaney: willful understatement on Neil Pruett's return, the additional §6694(b) penalty"),
          num(
            3000,
            "A willful attempt to understate tax brings §6694(b): the greater of $5,000 or 75% × $4,000 = $3,000, so $5,000. The Code reduces it by the §6694(a) penalty paid for the same return: $5,000 - $2,000 = $3,000.",
          ),
        ],
        [
          cell("5. Brandt: PTIN left off 540 returns"),
          num(
            33000,
            "Section 6695(c) imposes $65 for each return without the preparer's identifying number, up to $33,000 for the calendar year. 540 × $65 = $35,100, so the cap limits the penalty to $33,000.",
          ),
        ],
        [
          cell("6. Brandt: three clients' refund checks endorsed and deposited"),
          num(
            1995,
            "Section 6695(f) imposes $665 for each client refund check a preparer endorses or negotiates, with no annual cap: 3 × $665 = $1,995. The $11,460 total of the checks does not matter.",
          ),
        ],
        [
          cell("7. Kerr: no due diligence on Lena Yates's return"),
          num(
            2660,
            "The §6695(g) penalty applies separately to head of household status, the earned income credit, the child tax credit, and the American opportunity credit: 4 × $665 = $2,660. The child and dependent care credit is not covered by the due diligence rules.",
          ),
        ],
        [
          cell("8. Kerr: returns not signed"),
          num(
            585,
            "Section 6695(b) imposes $65 for each return a preparer must sign and does not: 9 × $65 = $585, far below the $33,000 cap. Kerr prepared his sister's return without pay, so he is not a tax return preparer for it, and that return draws no penalty.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00003",
    title: "Taxpayer penalties: failure to file, failure to pay, and accuracy-related",
    blueprint: "I-C-3",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/federal-tax-procedures",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "payment-records",
        "Filing and Payment Records",
        p("**2026 Forms 1040, calendar-year individuals**\nOriginal due date: April 15, 2027"),
        table(
          ["", "Brennan Holt", "Nadia Ferro"],
          [
            ["Automatic extension (Form 4868) filed", "No", "Yes, on April 12, 2027"],
            ["Return filed", "August 3, 2027", "September 2, 2027"],
            ["Total tax shown on the return", "$62,000", "$80,000"],
            ["Federal income tax withheld", "$24,000", "$52,000"],
            ["Estimated tax payments, all made on time", "$8,000", "$18,000"],
            ["Payment with the return", "$10,000", "$10,000"],
            ["Later payment", "$20,000 on October 20, 2027", "None"],
            ["Adjusted gross income", "$214,000", "$305,000"],
          ],
          { widths: [null, 220, 220], align: ["left", "right", "right"] },
        ),
        p(
          "Neither client has shown reasonable cause for filing or paying late. Holt had no installment agreement, and the IRS sent neither client a notice of intent to levy.",
        ),
      ),
      exhibit(
        "exam-report",
        "Examination Report Summary",
        p("**Orrin Vance, 2026 Form 1040**\nSummary of the revenue agent's report, agreed by the taxpayer"),
        table(
          ["Item", "Amount"],
          [
            ["Tax shown on the timely filed return", "$93,000"],
            ["Correct tax, as determined in the examination", "$104,000"],
            ["Adjustment 1: home office deduction disallowed; not disclosed; no substantial authority; tax effect", "$8,400"],
            ["Adjustment 2: deduction for a lawsuit settlement disallowed; disclosed on Form 8275; reasonable basis; tax effect", "$2,600"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        ul(
          "Vance operates a consulting business as a sole proprietor and claimed the qualified business income deduction on the return.",
          "Neither adjustment involves a tax shelter or a reportable transaction, the agent found no negligence, and Vance has no reasonable cause defense.",
          "The minimum failure-to-file penalty for a return required to be filed in 2027 and filed more than 60 days late is the lesser of $535 or 100% of the tax required to be shown.",
        ),
      ),
    ],
    body: [
      p(
        "You are a tax senior at a CPA firm. Three of the firm's individual clients owe penalties on their 2026 federal income tax returns, and the partner has asked you to compute them before meeting with each client. The facts are in the exhibits above.",
      ),
      p("Complete the table below. Enter whole numbers. If an amount is zero, enter a zero. Ignore interest."),
      grid("penalties", [190, 380, 245], [
        [head("Client"), head("Item"), head("Amount ($)")],
        [
          cell("Brennan Holt"),
          cell("Failure-to-pay penalty"),
          num(
            900,
            "The failure-to-pay penalty is 0.5% a month, or part of a month, on the tax shown and unpaid at the due date: $62,000 - $24,000 - $8,000 = $30,000. A payment reduces the base from the next month. Months 1 to 4 (to August 15) run on $30,000: 4 × $150 = $600. Months 5 to 7, the last a part month ending with the October 20 payment, run on $20,000: 3 × $100 = $300. Total $900.",
          ),
        ],
        [
          cell("Brennan Holt"),
          cell("Failure-to-file penalty"),
          num(
            5400,
            "Holt filed 3 months and 19 days late, which counts as 4 months. The penalty is 5% a month on the $30,000 unpaid at the due date, $6,000, reduced by the failure-to-pay penalty for the same 4 months, $600: $5,400. Payments made after the due date do not reduce its base, and it exceeds the $535 minimum.",
          ),
        ],
        [
          cell("Nadia Ferro"),
          cell("Failure-to-file penalty"),
          num(
            0,
            "Ferro's automatic extension moved her filing deadline to October 15, 2027, and she filed on September 2, so no failure-to-file penalty applies.",
          ),
        ],
        [
          cell("Nadia Ferro"),
          cell("Failure-to-pay penalty"),
          num(
            250,
            "An extension to file does not extend the time to pay. Reasonable cause is presumed for the extension period only if the balance due with the return is no more than 10% of the tax shown; Ferro's $10,000 balance is 12.5% of $80,000. April 15 to September 2 is 4 months and 18 days, or 5 months: 0.5% × 5 × $10,000 = $250.",
          ),
        ],
        [
          cell("Orrin Vance"),
          cell("Understatement taken into account for the substantial understatement penalty"),
          num(
            8400,
            "The understatement is $104,000 - $93,000 = $11,000. The part attributable to the settlement deduction, which was adequately disclosed and has a reasonable basis, is left out: $11,000 - $2,600 = $8,400.",
          ),
        ],
        [
          cell("Orrin Vance"),
          cell("Amount the understatement must exceed to be substantial"),
          num(
            5200,
            "For an individual the threshold is the greater of 10% of the correct tax or $5,000, but a taxpayer who claims the qualified business income deduction uses 5%: the greater of 5% × $104,000 = $5,200 or $5,000. At 10%, the threshold would have been $10,400.",
          ),
        ],
        [
          cell("Orrin Vance"),
          cell("Accuracy-related penalty"),
          num(
            1680,
            "The $8,400 understatement exceeds $5,200, so the 20% penalty applies to the whole underpayment attributable to it, not just the excess over the threshold: 20% × $8,400 = $1,680. The disclosed settlement deduction carries no penalty.",
          ),
        ],
      ]),
    ],
  },
  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00004",
    title: "Audits, appeals and the courts: a letter on a taxpayer's options",
    blueprint: "I-C-1",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/federal-tax-procedures",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "thirty-day-letter",
        "IRS 30-Day Letter (Excerpt)",
        fields(
          ["Letter date:", "February 22, 2027"],
          ["Taxpayer:", "Imani Osei, Columbus, Ohio"],
          ["Tax form and year:", "Form 1040, 2024"],
          ["Contact:", "Revenue agent, Small Business/Self-Employed Division"],
        ),
        p("We have examined your return for the year shown above and propose the following changes:"),
        table(
          ["Proposed change", "Amount"],
          [
            ["Increase in income tax", "$38,000"],
            ["Accuracy-related penalty, §6662", "7,600"],
            ["**Total**", "**$45,600**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "If you do not agree, you may request a conference with the IRS Independent Office of Appeals. Your request must be made within 30 days from the date of this letter.",
        ),
      ),
      exhibit(
        "client-email",
        "Email from Client",
        fields(
          ["From:", "Imani Osei"],
          ["To:", "Lucas Brennan, CPA"],
          ["Sent:", "February 26, 2027"],
          ["Subject:", "IRS letter"],
        ),
        p(
          "Lucas, I do not think I owe any of this. I cannot pay $45,600 right now, so I want to fight it without paying first if there is a way. But if it ever goes to court, I would rather have a jury of ordinary people hear it than a judge.",
        ),
        p(
          "Also, the agent told me she thinks I left about $120,000 of catering receipts off my 2023 return too, and she asked me to sign a form giving the IRS more time on 2023. Can the IRS still go after 2023? I have not signed anything. For what it is worth, I still live in Columbus.",
        ),
        p("Imani"),
      ),
      exhibit(
        "return-data",
        "Return Data",
        p("**Imani Osei, Schedule C catering business**\nAmounts as reported"),
        table(
          ["", "2023 Form 1040", "2024 Form 1040"],
          [
            ["Date filed", "March 2, 2024", "April 10, 2025"],
            ["Due date", "April 15, 2024", "April 15, 2025"],
            ["Gross receipts (Schedule C)", "$640,000", "$712,000"],
            ["Cost of goods sold (Schedule C)", "360,000", "398,000"],
            ["Interest income", "10,000", "12,000"],
          ],
          { widths: [null, 190, 190], align: ["left", "right", "right"] },
        ),
        p(
          "Neither return was fraudulent, and Imani has signed no agreement extending the time to assess tax for any year. Columbus, Ohio, is in the Sixth Circuit.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm prepares the federal income tax returns of Imani Osei, a calendar-year individual who runs a catering business as a sole proprietor. The IRS has examined her 2024 return and sent her the letter in the exhibits. A staff accountant has drafted the letter below in answer to her email, and the partner has asked you to review it against the exhibits before it goes out.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "options-letter",
        rfields(
          ["To:", "Imani Osei"],
          ["From:", "Lucas Brennan, CPA"],
          ["Date:", "March 3, 2027"],
          ["Subject:", "Your options after the IRS examination of your 2024 return (DRAFT)"],
        ),
        rp("Dear Imani:"),
        rp(
          "The IRS's letter of February 22, 2027, proposes $38,000 of additional income tax for 2024 and a $7,600 accuracy-related penalty. This letter explains your options and answers your question about 2023.",
        ),
        rp(
          segment(
            "appeals",
            "You have 30 days from the date of the IRS's letter to request a conference with the IRS Independent Office of Appeals, which is separate from the examination function and may settle a case based on the hazards of litigation.",
            [
              "You have 90 days from the date of the IRS's letter to request a conference with the revenue agent's manager, who decides all appeals within the IRS.",
              "You have 30 days from the date of the IRS's letter to request a conference with a judge of the U.S. Tax Court, who may settle the case before trial.",
            ],
            "original",
            "The 30-day letter gives the taxpayer 30 days to request a conference with the Independent Office of Appeals, which is independent of the examiners and may settle a case on its view of the hazards of litigation. The draft states this correctly.",
          ),
          " ",
          segment(
            "prepay",
            "To request the conference, you must first pay the proposed tax and penalty in full.",
            [
              "To request the conference, you must first pay at least half of the proposed tax.",
              "To request the conference, you must first file a petition with the U.S. Tax Court.",
            ],
            "delete",
            "No payment is needed to go to Appeals, and a Tax Court petition comes only after a statutory notice of deficiency. The sentence and both versions of it misstate the process, so it should be removed.",
          ),
        ),
        rp(
          segment(
            "no-response",
            "If you do not respond to the letter, the IRS will assess the tax and penalty right away and may begin collecting them.",
            [
              "If you do not respond to the letter, or if Appeals does not settle the case, the IRS will mail you a statutory notice of deficiency, and it may not assess the tax until the time to petition the Tax Court has passed.",
              "If you do not respond to the letter, the IRS will close the examination and accept your 2024 return as filed.",
              "If you do not respond to the letter, the IRS will file a petition with the U.S. Tax Court to have the deficiency decided.",
            ],
            "If you do not respond to the letter, or if Appeals does not settle the case, the IRS will mail you a statutory notice of deficiency, and it may not assess the tax until the time to petition the Tax Court has passed.",
            "The 30-day letter is an administrative step. Before the IRS may assess additional income tax, it must mail a statutory notice of deficiency, the 90-day letter, and it may assess only after the time to petition the Tax Court passes without a petition, or after the Tax Court decides the case.",
          ),
          " ",
          segment(
            "petition",
            "You will then have 90 days from the date the notice is mailed to file a petition with the U.S. Tax Court, and the IRS will extend that period if you ask before it ends.",
            [
              "You will then have 90 days from the date the notice is mailed to file a petition with the U.S. Tax Court, and the IRS cannot extend that period.",
              "You will then have 150 days from the date the notice is mailed to file a petition with the U.S. Tax Court, and the IRS cannot extend that period.",
              "You will then have 30 days from the date the notice is mailed to file a petition with the U.S. Tax Court, and the IRS will extend that period if you ask before it ends.",
            ],
            "You will then have 90 days from the date the notice is mailed to file a petition with the U.S. Tax Court, and the IRS cannot extend that period.",
            "The petition is due 90 days after the notice of deficiency is mailed, or 150 days if the notice is addressed to a taxpayer outside the United States, which Imani is not. The period is set by statute, and the IRS cannot extend it.",
          ),
        ),
        rp(
          segment(
            "prepayment-forum",
            "The Tax Court is the only trial court that will hear your case without your paying the tax first.",
            [
              "The U.S. District Court is the only trial court that will hear your case without your paying the tax first.",
              "Each of the three trial courts will hear your case without your paying the tax first, if you file within 90 days.",
            ],
            "original",
            "The district courts and the Court of Federal Claims hear tax cases only as refund suits, after the tax is paid. The Tax Court is the one forum where Imani can litigate without paying first, as she wants to, so the passage stands.",
          ),
          " Because the amount in dispute for 2024, including the penalty, is $45,600, you may elect the Tax Court's small tax case procedure, which is less formal. ",
          segment(
            "small-case",
            "If the decision in a small tax case goes against you, you may appeal it to the U.S. Court of Appeals for the Sixth Circuit.",
            [
              "A decision in a small tax case cannot be appealed by you or by the IRS, and it is not precedent for any other case.",
              "If the decision in a small tax case goes against you, you may appeal it to the U.S. Court of Appeals for the Federal Circuit.",
              "If the decision in a small tax case goes against you, you may ask the Tax Court to hear the case again before a jury.",
            ],
            "A decision in a small tax case cannot be appealed by you or by the IRS, and it is not precedent for any other case.",
            "A dispute of $50,000 or less for a year, counting the penalty ($38,000 + $7,600 = $45,600), may be heard as a small tax case. The price of its informality is that neither side may appeal the decision, and it is not precedent. Appeals of regular Tax Court decisions go to the taxpayer's circuit, here the Sixth.",
          ),
        ),
        rp(
          "If you would rather have a jury, ",
          segment(
            "jury",
            "you would pay the tax, file a claim for refund, and then sue for a refund in the U.S. Court of Federal Claims.",
            [
              "you would pay the tax, file a claim for refund, and then sue for a refund in the U.S. District Court.",
              "you may ask the Tax Court for a jury when you file your petition, without paying the tax first.",
              "you may sue in the U.S. District Court without paying the tax first, if you file within 90 days of the notice.",
            ],
            "you would pay the tax, file a claim for refund, and then sue for a refund in the U.S. District Court.",
            "Only the U.S. District Court offers a jury in a tax case, and like the Court of Federal Claims, which has no jury, it hears a tax case only as a refund suit after the tax is paid and a refund claim is filed. Imani cannot have both a jury and no prepayment.",
          ),
          " ",
          segment(
            "refund-claim",
            "A claim for refund must be filed within 3 years from the time the return was filed or 2 years from the time the tax was paid, whichever is later.",
            [
              "A claim for refund must be filed within 2 years from the time the return was filed or 3 years from the time the tax was paid, whichever is earlier.",
              "A claim for refund must be filed within 6 years from the time the return was filed, the same period the IRS has to assess.",
            ],
            "original",
            "This is the general refund limitation period, and the draft states it correctly. A refund suit in either court must be preceded by a timely claim for refund.",
          ),
        ),
        rp(
          "You asked whether the IRS can still assess more tax for 2023. ",
          segment(
            "2023-limitations",
            "Because the $120,000 of receipts the agent believes you left off your 2023 return is more than 25% of the gross income you reported, the IRS has six years to assess more tax for 2023, until April 15, 2030.",
            [
              "Because the $120,000 of receipts the agent believes you left off your 2023 return is not more than 25% of the gross receipts and interest you reported, the general three-year period applies, and unless you agree to extend it, the IRS may assess more tax for 2023 only through April 15, 2027.",
              "Because the $120,000 of receipts the agent believes you left off your 2023 return is not more than 25% of the gross income you reported, the general three-year period applies, and it ended on March 2, 2027, three years after you filed.",
              "Because you did not mean to leave the $120,000 of receipts off your 2023 return, the IRS has no time limit for assessing more tax for 2023.",
            ],
            "Because the $120,000 of receipts the agent believes you left off your 2023 return is not more than 25% of the gross receipts and interest you reported, the general three-year period applies, and unless you agree to extend it, the IRS may assess more tax for 2023 only through April 15, 2027.",
            "For the 25% test, a business's gross income stated on the return means gross receipts before cost of goods sold, plus other income: $640,000 + $10,000 = $650,000, of which 25% is $162,500. The $120,000 omission is 18.5%, so the three-year period applies. A return filed early is treated as filed on its due date, April 15, 2024, so the period ends April 15, 2027. Measured against gross profit, $290,000, the omission would be 41%, the draft's mistake.",
          ),
        ),
        rp("Please call me with any questions."),
      ),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00005",
    title: "Return positions: substantial authority, reasonable basis and Form 8275 disclosure",
    blueprint: "I-C-2",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/federal-tax-procedures",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "manager-memo",
        "Memo from Tax Manager",
        fields(
          ["To:", "Tax senior"],
          ["From:", "Tax manager"],
          ["Date:", "March 8, 2027"],
          ["Subject:", "Larchmont Ceramics: uncertain positions on the 2026 return"],
        ),
        p(
          "The draft 2026 Form 1120 takes the four positions below. Please give me your view of each, and of any disclosure we should attach, before the return is filed on April 15.",
        ),
        ol(
          "**Kiln decommissioning payment, $2,300,000 deducted.** The staff's research notes list the sources found.",
          "**City of Dallas payment, $1,150,000 excluded from income.** Under a 2025 agreement, the city paid Larchmont $1,150,000 in cash in 2026, and Larchmont promised to keep its plant and 400 jobs in Dallas through 2033. The CFO wants to exclude the payment as a contribution to capital. Two Tax Court decisions from the 1990s held that similar payments from cities were contributions to capital, but both applied the Code before Congress amended it in 2017; the Code now provides that a contribution by a governmental entity is not a contribution to capital. A 2019 article in a national tax journal argues that payments like this one should still be excluded, and Larchmont's outside counsel has written an opinion letter agreeing.",
          "**Glaze-line certification fee, $450,000 deducted.** Larchmont paid an industry body $450,000 to certify its new glaze line. A final Treasury regulation issued in 2021 requires costs of this kind to be capitalized; Larchmont will deduct the fee and challenge the regulation's validity. In 2025, the U.S. District Court for the District of Colorado held the regulation invalid because it conflicts with the Code, and the government has appealed to the Tenth Circuit. In 2023, the Tax Court upheld the regulation in a regular opinion. No court in the Fifth Circuit has ruled.",
          "**Kiln relining, $620,000 deducted as a repair.** Larchmont replaced the refractory brick lining of its two tunnel kilns in 2026. A 2023 revenue ruling, on facts substantially the same as Larchmont's, holds that relining costs must be capitalized as an improvement, and a 2022 Tax Court regular opinion reached the same result. A 2024 decision of the U.S. District Court for the District of Arizona allowed a current deduction on similar facts, and the government did not appeal. The position is contrary to the revenue ruling but not to any Treasury regulation.",
        ),
      ),
      exhibit(
        "research-notes",
        "Research Notes",
        p(
          "**Larchmont Ceramics, Inc.**\n**Deductibility of the 2026 kiln decommissioning payment: sources found**\nPrepared by the tax staff, March 3, 2027",
        ),
        table(
          ["Ref.", "Source", "What it says"],
          [
            ["A", "Internal Revenue Code section allowing a deduction for ordinary and necessary business expenses", "States the general rule; does not address payments like Larchmont's"],
            ["B", "Final Treasury regulation under that Code section", "Lists factors; read with the Code, supports the deduction"],
            ["C", "Proposed Treasury regulation, published for comment in 2026", "Would deny a deduction for payments like Larchmont's"],
            ["D", "Revenue ruling", "Facts substantially the same as Larchmont's; allows the deduction"],
            ["E", "Private letter ruling issued in 2025 to an unrelated manufacturer", "Allows the deduction"],
            ["F", "Decision of the U.S. Court of Appeals for the Fifth Circuit", "Allows the deduction"],
            ["G", "Decision of the U.S. Court of Appeals for the Ninth Circuit", "Denies the deduction"],
            ["H", "Tax Court regular opinion; the IRS has announced its nonacquiescence", "Allows the deduction"],
            ["I", "Tax Court summary opinion in a small tax case", "Allows the deduction"],
            ["J", "Article in a national tax journal by a former IRS attorney", "Argues that the deduction should be denied"],
          ],
          { widths: [50, null, 300], align: ["left", "left", "left"] },
        ),
        p("The staff found no Supreme Court decision on the issue."),
      ),
      exhibit(
        "client-profile",
        "Client Profile",
        p("**Larchmont Ceramics, Inc.**"),
        ul(
          "Calendar-year C corporation that manufactures industrial ceramics; 2026 gross receipts of $48,600,000.",
          "Principal place of business and only plant: Dallas, Texas, which is in the Fifth Circuit. The Ninth Circuit covers Alaska, Arizona, California, Hawaii, Idaho, Montana, Nevada, Oregon, and Washington.",
          "Draft 2026 Form 1120, taking all four positions in the tax manager's memo: taxable income $6,400,000; tax $1,344,000 (21% of taxable income; Larchmont claims no credits).",
          "None of the four positions involves a tax shelter or a reportable transaction, and Larchmont has complete records for every item.",
          "If the IRS disallows any of the positions, Larchmont would petition the U.S. Tax Court.",
        ),
      ),
    ],
    body: [
      p(
        "You are a tax senior at the CPA firm that prepares the federal income tax return of Larchmont Ceramics, Inc. Before the 2026 return is filed, the tax manager wants your view of four uncertain positions it takes: how strongly each is supported, and what Larchmont must disclose to protect itself from the 20% accuracy-related penalty for a substantial understatement of income tax if the IRS later disallows it. The facts are in the exhibits above.",
      ),
      p(
        "**Part 1.** For each description in column A, select in column B the source in the research notes on the kiln decommissioning payment that it describes. " +
          ANY_TIMES,
      ),
      grid("source-descriptions", [470, 345], [
        [head("Description"), head("Source")],
        [
          cell("The court decision that binds the Tax Court in Larchmont's case, even over the Tax Court's own earlier opinions"),
          source(
            "Fifth Circuit Court of Appeals decision",
            "The Tax Court follows the decisions of the court of appeals to which its decision in the case would be appealed (the Golsen rule). A corporation appeals to the circuit of its principal place of business, Texas, in the Fifth Circuit. The Ninth Circuit's decision binds only the trial courts in its own circuit.",
          ),
        ],
        [
          cell("Counts as authority against the deduction, although it binds neither the IRS nor any taxpayer"),
          source(
            "Proposed Treasury regulation",
            "A proposed regulation binds no one until it is adopted, but the substantial authority regulations list proposed, temporary and final regulations among the authorities weighed, so it counts against the deduction. The journal article also argues against the deduction, but an article is not authority at all; the Ninth Circuit's decision binds the trial courts in its circuit.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each position in column A, select in column B the support it has, and select in column C the disclosure, if any, that Larchmont must make on its 2026 return so that, if the IRS later disallows the position, it is left out of the understatement for the substantial understatement penalty. " +
          ANY_TIMES,
      ),
      grid("positions", [270, 275, 270], [
        [head("Position"), head("Support"), head("Disclosure needed")],
        [
          cell("1. Kiln decommissioning payment, $2,300,000 deducted"),
          support(
            "Substantial authority",
            "The Fifth Circuit, to which Larchmont would appeal, allows the deduction, and controlling precedent of the taxpayer's own court of appeals is substantial authority by itself. The revenue ruling on substantially the same facts, the final regulation and the Tax Court regular opinion support it too; the proposed regulation and the Ninth Circuit decision against it do not change the result.",
          ),
          disclosure(
            "No disclosure is needed",
            "An item with substantial authority is left out of the understatement whether or not it is disclosed, so Larchmont may deduct the $2,300,000 without Form 8275. Disclosure is needed only to protect a position that falls short of substantial authority.",
          ),
        ],
        [
          cell("2. City of Dallas payment, $1,150,000 excluded from income"),
          support(
            "Neither substantial authority nor a reasonable basis",
            "Since the 2017 amendment, the Code says that a contribution by a governmental entity is not a contribution to capital, so the payment is income. The 1990s Tax Court decisions applied the earlier law, and an authority stops counting to the extent a body with the power to do so, here Congress, has overruled or modified it. The journal article and counsel's opinion letter are not authority, so nothing supports the position, and a position that is merely arguable has no reasonable basis.",
          ),
          disclosure(
            "Disclosure will not help",
            "Disclosure keeps a position out of the understatement only if the position has at least a reasonable basis. This one does not, so attaching Form 8275 would not keep it out of the understatement. The fix is to include the $1,150,000 in income.",
          ),
        ],
        [
          cell("3. Glaze-line certification fee, $450,000 deducted"),
          support(
            "Reasonable basis, but not substantial authority",
            "The district court decision holding the regulation invalid is authority, so the position is reasonably based on an authority and is a good faith challenge to the regulation. But the final regulation and the Tax Court's regular opinion upholding it, in the court where Larchmont would litigate, outweigh one district court decision now on appeal, so the support is not substantial in relation to the authority against it.",
          ),
          disclosure(
            "Disclose on Form 8275-R",
            "A position with a reasonable basis but not substantial authority is protected only if it is adequately disclosed. Because this position is contrary to a Treasury regulation, the disclosure must be made on Form 8275-R, the regulation disclosure statement, not Form 8275. Form 8275-R, with a good faith challenge to the regulation, also protects against the penalty for disregarding regulations.",
          ),
        ],
        [
          cell("4. Kiln relining, $620,000 deducted as a repair"),
          support(
            "Reasonable basis, but not substantial authority",
            "The Arizona district court decision, which stands because it was not appealed, supports the deduction, so the position is reasonably based on an authority. Against it are a revenue ruling on substantially the same facts and a Tax Court regular opinion, which together outweigh a single district court decision, so the position lacks substantial authority.",
          ),
          disclosure(
            "Disclose on Form 8275",
            "Without substantial authority, the position needs adequate disclosure and a reasonable basis. It is contrary to a revenue ruling, not to a regulation, so Form 8275 is the right statement, identifying the ruling; Form 8275-R is only for positions contrary to Treasury regulations. Form 8886 is for reportable transactions, and none is involved.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Assume instead that Larchmont files its 2026 return as drafted, attaching no Form 8275 or Form 8275-R, and that the IRS later disallows all four positions in full. Enter in column B each amount for Larchmont's 2026 substantial understatement test. Enter whole numbers, and ignore interest.",
      ),
      grid("understatement", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Understatement taken into account in testing for a substantial understatement"),
          num(
            466200,
            "The correct tax is 21% × ($6,400,000 + $2,300,000 + $1,150,000 + $450,000 + $620,000) = 21% × $10,920,000 = $2,293,200, so the understatement is $2,293,200 - $1,344,000 = $949,200. The kiln deduction has substantial authority, so its $483,000 (21% × $2,300,000) is left out even though it was not disclosed: $949,200 - $483,000 = $466,200. Without disclosure, the relining and certification positions, with only a reasonable basis, stay in.",
          ),
        ],
        [
          cell("Amount the understatement must exceed to be substantial"),
          num(
            229320,
            "For a C corporation, an understatement is substantial if it exceeds the lesser of (1) 10% of the tax required to be shown, or $10,000 if greater, or (2) $10,000,000. 10% × $2,293,200 = $229,320, which is more than $10,000 and less than $10,000,000. The $466,200 understatement exceeds it, so the 20% penalty applies to all of it: $93,240. The test uses the correct tax, not the $1,344,000 shown, which would give $134,400.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00006",
    title: "Accountants' liability to clients and third parties",
    blueprint: "I-D-1",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/legal-duties-and-responsibilities",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "engagement-letter",
        "Engagement Letter (Excerpt)",
        fields(
          ["From:", "Ostrander & Vail CPAs"],
          ["To:", "Board of Directors, Ridgeline Freight Co."],
          ["Date:", "January 12, 2026"],
        ),
        p(
          "We will prepare Ridgeline's federal income tax return (Form 1120) for 2025 and file it by its due date, April 15, 2026, with the payment of tax you provide to us. Our fee is $11,000.",
        ),
        p(
          "You have told us that you will give copies of the 2025 return to Calder Savings Bank to support your application for a $1,500,000 term loan, and to the equipment leasing companies with which you are negotiating leases for new trucks. You have not yet chosen a leasing company.",
        ),
      ),
      exhibit(
        "counsel-memo",
        "Memo from General Counsel",
        fields(
          ["To:", "Partners, Ostrander & Vail CPAs"],
          ["From:", "General Counsel"],
          ["Date:", "February 8, 2027"],
          ["Subject:", "Claims arising from the Ridgeline Freight engagements"],
        ),
        p(
          "Ridgeline's 2025 return, which we prepared, overstated its gross receipts by $600,000: a staff accountant posted one customer's annual billing twice, and the reviewer missed it. A reasonably competent practitioner would have caught the error. Ridgeline ceased operations in December 2026, and the following have sued us:",
        ),
        ol(
          "**Calder Savings Bank** made the $1,500,000 loan in May 2026 in reliance on the return and has lost $910,000.",
          "**Westfall Equipment Leasing**, one of the leasing companies Ridgeline was negotiating with, leased it six trucks in June 2026 in reliance on the return and has lost $260,000. We did not know Westfall's name until the suit.",
          "**Harlan Tire Supply** asked Ridgeline for financial information before extending $150,000 of trade credit in August 2026, and Ridgeline gave it a copy of the return, on which it relied. We never knew Ridgeline would give the return to suppliers.",
          "**Pinecrest Insurance**, which insured Ridgeline's trucks, never received or saw the return. It could not collect $40,000 of premiums when Ridgeline failed.",
          "**Ridgeline** itself, through its bankruptcy trustee, has sued us on two other matters. First, we finished the 2025 return in March 2026, and Ridgeline approved it and gave us the $64,000 payment, but we did not file the return or send the payment until two months after the due date. Second, on Ridgeline's timely filed 2024 return, we failed to make an election that the facts in our files clearly called for and that can be made only on a timely filed original return. Without it, Ridgeline paid $48,000 more tax than it would have owed. The court has found us negligent on that matter, and has found Ridgeline 30% at fault, because its controller ignored our repeated questions about the election until after the return was due.",
        ),
        p("Ridgeline's state follows comparative negligence: a negligent plaintiff's recovery is reduced by its percentage of fault."),
      ),
      exhibit(
        "irs-notice",
        "IRS Notice (Summary)",
        p("**Ridgeline Freight Co., Form 1120, 2025**\nNotice of penalty charges"),
        table(
          ["Item", "Amount"],
          [
            ["Tax shown on return, paid two months after the due date", "$64,000"],
            ["Failure-to-file penalty", "5,760"],
            ["Failure-to-pay penalty", "640"],
            ["**Total penalties**", "**$6,400**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "You are a senior associate in the risk management group of Ostrander & Vail CPAs, which prepared the federal income tax returns of Ridgeline Freight Co., a trucking company. Several parties have sued the firm, and the general counsel has asked for your analysis before mediation. The facts are in the exhibits above.",
      ),
      p(
        "**Part 1.** States differ on which third parties may recover from an accountant for negligence: the *Ultramares* (privity or near privity) approach, the Restatement (Second) of Torts approach, and the foreseeable users approach. For each claimant in column A, select in column B where the claimant could most likely recover its loss from Ostrander & Vail. Treat the error in the 2025 return as negligent, not fraudulent, unless the row says otherwise. " +
          ANY_TIMES,
      ),
      grid("third-parties", [400, 415], [
        [head("Claimant"), head("Could most likely recover")],
        [
          cell("Calder Savings Bank"),
          approach(
            "In a state following any of the three approaches",
            "The engagement letter names Calder and the purpose for which it would rely on the return, the loan application. A known party relying for a known purpose is in near privity, so even the narrow *Ultramares* approach allows recovery, and the broader approaches do too.",
          ),
        ],
        [
          cell("Westfall Equipment Leasing"),
          approach(
            "Only in a state following the Restatement or the foreseeable users approach",
            "The firm knew the return would go to a limited group, the leasing companies Ridgeline was negotiating with, but not which one. The Restatement covers a known group even when its members are not identified; *Ultramares* requires a party the accountant knew, so it bars recovery.",
          ),
        ],
        [
          cell("Harlan Tire Supply"),
          approach(
            "Only in a state following the foreseeable users approach",
            "The firm never knew the return would go to suppliers, so Harlan is neither a known party nor a member of a known group. A trade creditor relying on a customer's return is reasonably foreseeable, so only the broadest approach lets it recover.",
          ),
        ],
        [
          cell("Pinecrest Insurance"),
          approach(
            "In no state, whichever approach it follows",
            "Pinecrest never saw the return, so it did not rely on it, and its loss came from Ridgeline's failure, not from the firm's error. Without reliance and causation, no approach allows recovery.",
          ),
        ],
        [
          cell("Harlan Tire Supply, if instead the engagement partner had known the gross receipts were overstated when the firm prepared the return"),
          approach(
            "In a state following any of the three approaches",
            "The three approaches limit liability only for negligence. An accountant who commits fraud is liable to any third party who reasonably relied on the work and was harmed, so Harlan could recover whichever approach its state follows.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each of Ridgeline's own claims in column A, enter in column B the amount of damages Ridgeline can most likely recover from Ostrander & Vail. Ignore interest. Enter whole numbers. If nothing is recoverable, enter a zero.",
      ),
      grid("client-claims", [570, 245], [
        [head("Ridgeline's claim"), head("Damages ($)")],
        [
          cell("Breach of contract: the 2025 return and payment were sent two months late"),
          num(
            6400,
            "Contract damages are the loss the breach caused. The firm promised to file and pay by the due date, and its delay caused $5,760 + $640 = $6,400 of penalties. The $64,000 of tax was owed in any event, and the $11,000 fee would have been paid anyway, so neither is recoverable.",
          ),
        ],
        [
          cell("Negligence: the election left off the 2024 return"),
          num(
            33600,
            "The firm owed a duty of reasonable care, breached it, and caused $48,000 of extra tax that Ridgeline would not otherwise have owed. Under comparative negligence, Ridgeline's 30% share of the fault reduces its recovery: $48,000 × 70% = $33,600. Under contributory negligence it would recover nothing.",
          ),
        ],
      ]),
    ],
  },
  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00007",
    title: "Privilege and confidentiality: requests for client information",
    blueprint: "I-D-2",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/legal-duties-and-responsibilities",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "document-request",
        "Information Document Request (Excerpt)",
        fields(
          ["To:", "Bramble Foods, Inc., in care of Pemberton & Ise CPAs, its representative under a power of attorney"],
          ["From:", "Revenue agent, Internal Revenue Service"],
          ["Subject:", "Civil examination of Form 1120 for 2024"],
          ["Date:", "June 1, 2027"],
        ),
        p("Please provide the following by June 30, 2027:"),
        ol(
          "The memo dated March 14, 2025, from Pemberton & Ise CPAs advising Bramble on whether it could deduct the $310,000 it paid to settle a supplier's lawsuit.",
          "The workpapers Pemberton & Ise CPAs used to prepare Bramble's 2024 Form 1120.",
        ),
      ),
      exhibit(
        "summons",
        "IRS Summons (Excerpt)",
        fields(
          ["Issued by:", "Special agent, IRS Criminal Investigation"],
          ["To:", "Pemberton & Ise CPAs"],
          ["In the matter of:", "Leon Ashby, sole proprietor of Ashby Street Eats, a group of food trucks"],
          ["Periods:", "Years 2023 and 2024"],
          ["Date issued:", "June 4, 2027"],
        ),
        p("You are required to produce:"),
        ol(
          "Your letter dated September 16, 2024, advising Leon Ashby on whether the drivers and cooks who work on his food trucks are employees or independent contractors for federal tax purposes.",
          "The bank statements and sales records Leon Ashby gave you to prepare his Forms 1040 for 2023 and 2024.",
        ),
      ),
      exhibit(
        "attorney-email",
        "Email from Mr. Ashby's Attorney",
        fields(
          ["From:", "Renata Okafor, attorney at law"],
          ["To:", "Helena Marsh, CPA, Pemberton & Ise CPAs"],
          ["Sent:", "June 8, 2027"],
          ["Subject:", "Leon Ashby"],
        ),
        p(
          "I represent Leon Ashby in the criminal investigation. I would like to engage your firm, through my office, to help me understand his business records so that I can advise him. Would your work for me be privileged?",
        ),
        p(
          "Leon also asks whether he can keep you from turning over the bank statements and sales records he gave you by asserting his Fifth Amendment privilege against self-incrimination.",
        ),
      ),
      exhibit(
        "office-log",
        "Office Log (Excerpt)",
        table(
          ["Date", "Entry"],
          [
            ["June 7, 2027", "A staff accountant's laptop was stolen from her car overnight."],
            [
              "June 8, 2027",
              "The theft was discovered at 9:00 a.m. and reported to the police. The laptop's drive was not encrypted. It held the names, Social Security numbers, and return information of 620 clients.",
            ],
            [
              "June 9, 2027",
              "Dana Whitcombe, an individual client, phoned and asked us to send a copy of her 2026 Form 1040 to her mortgage lender, Fairhaven Home Loans. The staff accountant noted her approval in the file and plans to email the return to the lender on June 11.",
            ],
          ],
          { widths: [140, null], align: ["left", "left"] },
        ),
      ),
    ],
    body: [
      p(
        "You are a tax senior at Pemberton & Ise CPAs. Helena Marsh, a tax manager, has drafted a memo to the partner on the requests for client information and the events in the exhibits. She has asked you to review it before she sends it.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "client-information-memo",
        rfields(
          ["To:", "Gareth Ise, Partner"],
          ["From:", "Helena Marsh, Tax Manager"],
          ["Date:", "June 10, 2027"],
          ["Subject:", "Requests for client information (DRAFT)"],
        ),
        rp("Below is my analysis of the requests and events in the exhibits. Please let me know whether you agree before we respond."),
        rp("**Bramble Foods, Inc.**"),
        rp(
          segment(
            "advice-memo",
            "Section 7525 protects our March 14, 2025, memo on whether Bramble could deduct the $310,000 settlement, because it is tax advice from a CPA and the examination is a civil one.",
            [
              "Section 7525 does not protect our March 14, 2025, memo on whether Bramble could deduct the $310,000 settlement, because the privilege covers only advice given by an attorney.",
              "Section 7525 protects our March 14, 2025, memo on whether Bramble could deduct the $310,000 settlement only if Bramble's attorney engaged our firm to write it.",
            ],
            "original",
            "Section 7525 protects tax advice from a federally authorized tax practitioner, such as a CPA, to the same extent as if it came from an attorney, in noncriminal tax matters before the IRS. The memo is tax advice and the examination is civil, so the draft is right.",
          ),
          " ",
          segment(
            "workpapers",
            "The same privilege protects our workpapers for Bramble's 2024 return, because they reflect our advice.",
            [
              "Our workpapers for Bramble's 2024 return are not privileged, because §7525 does not cover return preparation, so we may not withhold them on that ground.",
              "Our workpapers for Bramble's 2024 return are privileged only if they were marked confidential when we prepared them.",
              "Our workpapers for Bramble's 2024 return are privileged, because workpapers belong to the CPA rather than to the client.",
            ],
            "Our workpapers for Bramble's 2024 return are not privileged, because §7525 does not cover return preparation, so we may not withhold them on that ground.",
            "Information gathered to prepare a return is meant to be reported on it, so §7525 does not reach return preparation. That workpapers belong to the CPA affects who keeps them, not whether they are privileged.",
          ),
        ),
        rp("**Leon Ashby**"),
        rp(
          segment(
            "criminal-advice",
            "Because §7525 also applies in criminal tax investigations, we may withhold our September 16, 2024, advice letter from Criminal Investigation.",
            [
              "Because §7525 applies only in noncriminal tax matters, it does not protect our September 16, 2024, advice letter from Criminal Investigation's summons.",
              "Because §7525 applies in a criminal investigation only after charges are filed, we may withhold our September 16, 2024, advice letter for now.",
              "Because our September 16, 2024, advice letter is more than two years old, §7525 no longer protects it from Criminal Investigation's summons.",
            ],
            "Because §7525 applies only in noncriminal tax matters, it does not protect our September 16, 2024, advice letter from Criminal Investigation's summons.",
            "The §7525 privilege applies only in noncriminal tax matters before the IRS and noncriminal tax proceedings in federal court. A summons from Criminal Investigation is part of a criminal matter, so the advice letter has no §7525 protection, however old it is and whether or not charges have been filed.",
          ),
          " ",
          segment(
            "fifth-amendment",
            "Mr. Ashby may assert his Fifth Amendment privilege against self-incrimination to keep us from producing the bank statements and sales records he gave us.",
            [
              "Mr. Ashby cannot use his Fifth Amendment privilege to keep us from producing the bank statements and sales records he gave us, because the privilege is personal and the summons compels nothing from him.",
              "We may assert the Fifth Amendment privilege on Mr. Ashby's behalf to withhold the bank statements and sales records he gave us.",
              "Mr. Ashby may assert his Fifth Amendment privilege to keep us from producing the bank statements and sales records he gave us, but only those for 2024.",
            ],
            "Mr. Ashby cannot use his Fifth Amendment privilege to keep us from producing the bank statements and sales records he gave us, because the privilege is personal and the summons compels nothing from him.",
            "Under Couch v. United States (1973), the privilege against self-incrimination protects a person from being compelled to testify against himself. It does not travel with documents given to an accountant, and the firm cannot assert it for the client. The records are not tax advice either, so the firm must produce them.",
          ),
          " ",
          segment(
            "state-privilege",
            "In addition, our state's accountant-client privilege protects all of Mr. Ashby's records from the federal summons.",
            [
              "In addition, our state's accountant-client privilege protects the advice letter, though not the bank statements, from the federal summons.",
              "In addition, our state's accountant-client privilege protects Mr. Ashby's records if he objects to the summons in writing.",
            ],
            "delete",
            "Federal law recognizes no general accountant-client privilege, and a state's accountant-client privilege generally does not apply in a federal tax matter. Each version claims the state privilege protects something, so the sentence should be removed.",
          ),
        ),
        rp(
          segment(
            "kovel",
            "If Ms. Okafor engages our firm to help her understand Mr. Ashby's records so that she can advise him, our confidential communications made for that purpose may be protected by the attorney-client privilege, which, unlike §7525, applies in criminal matters.",
            [
              "If Ms. Okafor engages our firm to help her understand Mr. Ashby's records so that she can advise him, our communications made for that purpose will be protected by §7525, which extends to criminal matters once an attorney is involved.",
              "Our communications about Mr. Ashby's records will be privileged only if Mr. Ashby engages us directly, without his attorney.",
            ],
            "original",
            "Under a Kovel arrangement, an accountant engaged by an attorney to help the attorney give legal advice comes within the attorney-client privilege, which applies in criminal matters as well as civil ones. Section 7525 never extends to criminal matters. The draft is right.",
          ),
          " That privilege would not reach the advice letter or the records we already hold, which the summons covers.",
        ),
        rp("**Dana Whitcombe**"),
        rp(
          segment(
            "consent",
            "Ms. Whitcombe's approval by phone on June 9 is enough for us to send her 2026 return to Fairhaven Home Loans.",
            [
              "Before we send Ms. Whitcombe's 2026 return to Fairhaven Home Loans, she must sign and date a written consent that names the lender and the information to be disclosed.",
              "We may send Ms. Whitcombe's 2026 return to Fairhaven Home Loans without her consent, because a disclosure to a mortgage lender is an exception the regulations allow.",
              "We may not send Ms. Whitcombe's 2026 return to Fairhaven Home Loans, even with her written consent.",
            ],
            "Before we send Ms. Whitcombe's 2026 return to Fairhaven Home Loans, she must sign and date a written consent that names the lender and the information to be disclosed.",
            "A preparer may disclose return information for a purpose other than preparing the return, such as a loan application, only with the taxpayer's written consent, signed and dated, that identifies the recipient and the information. Her oral approval is not enough, and with a proper consent the disclosure is allowed.",
          ),
          " ",
          segment(
            "penalties",
            "Disclosing return information without a required consent exposes the firm to a civil penalty under §6713 and, if done knowingly or recklessly, to prosecution for a misdemeanor under §7216.",
            [
              "Disclosing return information without a required consent exposes the firm only to discipline by the state board of accountancy.",
              "Disclosing return information without a required consent exposes the firm to the §6694 preparer penalty for each return disclosed.",
            ],
            "original",
            "Section 6713 imposes a civil penalty on a preparer for each unauthorized disclosure or use of return information, and §7216 makes a knowing or reckless disclosure a misdemeanor. The §6694 penalty is for understatements of tax, not disclosures.",
          ),
        ),
        rp("**Stolen laptop**"),
        rp(
          segment(
            "breach",
            "Because fewer than 1,000 clients' records were on the stolen laptop, the firm has no duty to notify the Federal Trade Commission.",
            [
              "Because the stolen laptop held unencrypted information about 620 clients, at least 500, the firm must notify the Federal Trade Commission as soon as possible, and no later than 30 days after discovering the theft on June 8.",
              "Because the stolen laptop held unencrypted information about 620 clients, the firm must notify the IRS Office of Professional Responsibility no later than 30 days after discovering the theft.",
              "Because the stolen laptop held unencrypted information about 620 clients, the firm must notify the Federal Trade Commission no later than 72 hours after the theft.",
            ],
            "Because the stolen laptop held unencrypted information about 620 clients, at least 500, the firm must notify the Federal Trade Commission as soon as possible, and no later than 30 days after discovering the theft on June 8.",
            "Tax preparers are financial institutions under the Gramm-Leach-Bliley Act. The FTC's Safeguards Rule requires notice to the FTC of a breach involving unencrypted information about 500 or more customers, as soon as possible and no later than 30 days after discovery. The threshold is 500, not 1,000, and the notice goes to the FTC, not OPR.",
          ),
          " We should also review our written information security plan.",
        ),
      ),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00008",
    title: "Basis of purchased, gifted, inherited, and converted property",
    blueprint: "III-A",
    skill: "Application",
    reference: "/reg/property-transactions/determination-of-basis",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "settlement-statement",
        "Settlement Statement (Buyer's Side)",
        fields(
          ["Buyer:", "Corinne Abbott"],
          ["Property:", "Office building and land, 418 Tanager Road"],
          ["Settlement date:", "February 2, 2026"],
        ),
        table(
          ["Item", "Amount"],
          [
            ["Contract price", "$480,000"],
            ["Owner's title insurance", "2,400"],
            ["Attorney's fee for the purchase", "3,900"],
            ["Recording fees for the deed", "2,700"],
            ["Points on the new mortgage loan from Bellwood Bank", "4,500"],
            ["Reimbursement to seller of 2026 real estate taxes for the period after settlement, which the seller had already paid", "1,800"],
            ["**Total due from buyer**", "**$495,300**"],
            ["Less: new mortgage loan from Bellwood Bank (20-year term)", "(300,000)"],
            ["**Cash paid by buyer at settlement**", "**$195,300**"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        p(
          "An appraisal at the time of purchase valued the land at $130,000 and the building at $390,000. Corinne leases the building to business tenants.",
        ),
      ),
      exhibit(
        "family-property",
        "Property Received from Family",
        p("**Land from Corinne's aunt, Rosalind Abbott**"),
        ul(
          "Received as a gift in March 2026; Corinne holds it as an investment.",
          "Rosalind's adjusted basis in the land: $90,000. Fair market value at the date of the gift: $250,000.",
          "Rosalind's gift tax return shows an annual exclusion of $19,000, a taxable gift of $231,000, and gift tax paid on this gift of $92,400. She had used all of her basic exclusion amount on earlier gifts.",
        ),
        p("**Shares of Bitterroot Mills, Inc., from Corinne's uncle, Wendell Abbott**"),
        ul(
          "Received as a gift on January 20, 2026. Wendell had bought the shares in 2015.",
          "Wendell's adjusted basis: $42,000. Fair market value at the date of the gift: $30,000. No gift tax was paid.",
          "Corinne sold all of the shares on September 14, 2026, for $26,500.",
        ),
        p("**Shares of Ashgrove Utilities, Inc., from the estate of Corinne's father, Desmond Abbott**"),
        ul(
          "Desmond died on May 10, 2026. He had bought the shares in 2009 for $65,000.",
          "Fair market value: $210,000 on May 10, 2026; $184,000 on September 1, 2026, when the executor distributed the shares to Corinne; and $171,000 on November 10, 2026.",
          "The executor validly elected the alternate valuation date on the estate tax return.",
        ),
      ),
      exhibit(
        "former-home",
        "Notes on Former Home",
        ul(
          "Corinne bought her home in 2018 for $380,000, of which $80,000 was for the land.",
          "In 2021 she replaced the roof for $25,000. She made no other improvements and has claimed no depreciation or casualty losses on the home.",
          "On July 1, 2026, she moved out and began renting the home to tenants. On that date it was worth $350,000: $95,000 for the land and $255,000 for the house.",
        ),
      ),
    ],
    body: [
      p(
        "Corinne Abbott, a calendar-year individual, acquired or changed the use of several properties in 2026. The details are in the exhibits. You are preparing her 2026 Form 1040.",
      ),
      p(
        "For each item in column A, enter the amount in column B, or for the item with a list, select the answer. Enter whole numbers. Enter a loss as a negative number, with a leading minus sign. If there is no gain or loss, enter a zero.",
      ),
      grid("basis", [570, 245], [
        [head("Item"), head("Amount or answer")],
        [
          cell("Basis of the office building at 418 Tanager Road, not counting the land"),
          num(
            366750,
            "Basis is the price plus the costs of acquiring title: $480,000 + $2,400 + $3,900 + $2,700 = $489,000. Points on the loan are a cost of the loan, amortized over its term, and taxes for Corinne's own period are deducted, so neither is basis. The cost is allocated by relative value: $489,000 × $390,000 ÷ $520,000 = $366,750.",
          ),
        ],
        [
          cell("Basis of the land received from Rosalind"),
          num(
            154000,
            "A donee takes the donor's basis, increased by the gift tax on the gift's net appreciation: $92,400 × ($250,000 - $90,000) ÷ $231,000 = $64,000. The amount of the gift is the taxable gift after the annual exclusion. The basis is $90,000 + $64,000 = $154,000.",
          ),
        ],
        [
          cell("Corinne's gain or loss on the sale of the Bitterroot Mills shares for $26,500"),
          num(
            -3500,
            "The value at the gift, $30,000, was below Wendell's $42,000 basis, so the basis for a loss is the $30,000 value. The sale for $26,500 is below it: $26,500 - $30,000 = a $3,500 loss.",
          ),
        ],
        [
          cell("Character of that gain or loss"),
          pick(
            ["Short-term capital gain", "Short-term capital loss", "Long-term capital gain", "Long-term capital loss"],
            "Short-term capital loss",
            "When the value at the gift is the basis, Corinne's holding period starts on the date of the gift rather than including Wendell's. January 20 to September 14, 2026, is not more than a year, so the loss is short-term.",
          ),
        ],
        [
          cell("Corinne's gain or loss had she instead sold the Bitterroot Mills shares for $36,000"),
          num(
            0,
            "The basis for gain is Wendell's $42,000 and the basis for loss is the $30,000 value. A price of $36,000 is between them: using $42,000 gives a loss and using $30,000 gives a gain, so there is neither.",
          ),
        ],
        [
          cell("Basis of the Ashgrove Utilities shares"),
          num(
            184000,
            "With the alternate valuation date elected, property is valued six months after death, November 10, 2026, unless it is distributed or sold before then, when it is valued at that date. The shares were distributed September 1, so the basis is $184,000. Desmond's $65,000 cost does not carry over.",
          ),
        ],
        [
          cell("Basis of the former home, not counting the land, for depreciation"),
          num(
            255000,
            "Property converted from personal to rental use is depreciated from the lower of its adjusted basis and its fair market value on the date of conversion. The house's adjusted basis is $380,000 - $80,000 + $25,000 = $325,000, and its value is $255,000, so the basis for depreciation is $255,000.",
          ),
        ],
      ]),
    ],
  },
  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00009",
    title: "Reviewing a depreciation schedule: conventions, Section 179, and bonus depreciation",
    blueprint: "III-B",
    skill: "Analysis",
    reference: "/reg/property-transactions/how-to-review-a-depreciation-schedule",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "draft-schedule",
        "Draft Depreciation Schedule",
        p("**Teresa Calloway, Calloway Grounds (Schedule C)**\n2026 federal depreciation, prepared by a staff accountant"),
        table(
          ["Asset", "Placed in service", "Cost", "Class", "Section 179", "Bonus", "MACRS", "2026 total"],
          [
            ["Excavator", "April 2024", "$52,000", "7-year", "$0", "$0", "$9,095", "$9,095"],
            ["Riding mowers", "March 2026", "60,000", "7-year", "40,000", "0", "2,858", "42,858"],
            ["Pickup truck (used)", "June 2026", "36,000", "5-year", "36,000", "0", "0", "36,000"],
            ["Equipment trailer", "February 2026", "12,000", "5-year", "0", "12,000", "0", "12,000"],
            ["Skid-steer loader", "October 2026", "80,000", "7-year", "0", "80,000", "0", "80,000"],
            ["Yard paving", "November 2026", "90,000", "15-year", "0", "0", "4,500", "4,500"],
            ["**Totals**", "", "**$330,000**", "", "**$76,000**", "**$92,000**", "**$16,453**", "**$184,453**"],
          ],
          {
            widths: [null, 105, 85, 65, 80, 80, 75, 85],
            align: ["left", "left", "right", "left", "right", "right", "right", "right"],
          },
        ),
        p("Convention applied to 2026 additions: half-year."),
      ),
      exhibit(
        "client-notes",
        "Notes from Client Meeting",
        ul(
          "Calloway Grounds is Teresa's landscaping business, a sole proprietorship. Neither the Section 179 dollar limit nor its business income limit restricts any deduction she could claim for 2026.",
          "Excavator: placed in service in April 2024, with no Section 179 deduction. For 2024, the half-year convention applied to all of her additions, and she elected out of bonus depreciation for all 7-year property. She sold the excavator in August 2026.",
          "For 2026, Teresa elects out of bonus depreciation for all 7-year property. She wants bonus depreciation on every other 2026 addition that qualifies for it.",
          "She wants a Section 179 deduction of $40,000 for the riding mowers and one for the full cost of the pickup truck.",
          "She bought the pickup, used, from her father, who had driven it in his own business. Its gross vehicle weight rating is 8,200 pounds, and her mileage log shows 100% business use.",
          "She bought the equipment trailer in February 2026 and sold it in October 2026, when it proved too small.",
          "The skid-steer loader was delivered and ready for use in October 2026.",
          "The yard paving is a new asphalt surface for the lot where she parks her equipment, a land improvement completed in November 2026.",
          "Every 2026 addition except the pickup was bought new, and all were acquired after January 19, 2025. She placed no buildings or other property in service in 2026.",
        ),
      ),
      exhibit(
        "macrs-rates",
        "MACRS Rates (Excerpt)",
        table(
          ["Convention and recovery year", "5-year", "7-year", "15-year"],
          [
            ["Half-year, recovery year 1", "20.00%", "14.29%", "5.00%"],
            ["Half-year, recovery year 3", "19.20%", "17.49%", "8.55%"],
            ["Mid-quarter, recovery year 1, placed in service in quarter 1", "35.00%", "25.00%", "8.75%"],
            ["Mid-quarter, recovery year 1, placed in service in quarter 2", "25.00%", "17.85%", "6.25%"],
            ["Mid-quarter, recovery year 1, placed in service in quarter 3", "15.00%", "10.71%", "3.75%"],
            ["Mid-quarter, recovery year 1, placed in service in quarter 4", "5.00%", "3.57%", "1.25%"],
          ],
          { widths: [null, 95, 95, 95], align: ["left", "right", "right", "right"] },
        ),
        p("The rates apply to basis after any Section 179 deduction and bonus depreciation."),
      ),
    ],
    body: [
      p(
        "You are a tax senior at the CPA firm that prepares the federal income tax return of Teresa Calloway, a calendar-year individual. A staff accountant drafted the 2026 depreciation schedule for her landscaping business, and the manager has asked you to review it against the client's notes before Form 4562 is prepared.",
      ),
      p(
        "Column B shows the draft's figure for each item in column A. In column C, select the correct convention from the list, and for each other item enter the correct 2026 amount. Round to the nearest dollar. If no deduction is allowed, enter a zero.",
      ),
      grid("schedule-review", [395, 175, 245], [
        [head("Item"), head("Draft"), head("Correct")],
        [
          cell("Convention for the 2026 additions"),
          cell("Half-year"),
          pick(
            ["Half-year", "Mid-quarter", "Mid-month"],
            "Mid-quarter",
            "The 40% test counts the year's additions other than buildings, at basis after Section 179 but before bonus depreciation, and leaves out the trailer, bought and sold in 2026. The mowers ($60,000 - $40,000 = $20,000), pickup ($36,000), loader ($80,000), and paving ($90,000) total $226,000, and $170,000 of it, 75.2%, went into service in the fourth quarter. That is more than 40%.",
          ),
        ],
        [
          cell("Excavator: 2026 depreciation"),
          cell("$9,095", "right"),
          num(
            4547,
            "The excavator keeps the half-year convention it went into service under. A full third year would be $52,000 × 17.49% = $9,094.80, and in the year of disposition the half-year convention allows half of it: $4,547. The draft took a full year.",
          ),
        ],
        [
          cell("Riding mowers: MACRS depreciation, after Section 179"),
          cell("$2,858", "right"),
          num(
            5000,
            "With no bonus depreciation on 7-year property, the $20,000 left after the $40,000 Section 179 deduction is depreciated at the mid-quarter rate for the first quarter: $20,000 × 25.00% = $5,000. The draft used the half-year rate of 14.29%.",
          ),
        ],
        [
          cell("Pickup truck: total 2026 deduction"),
          cell("$36,000", "right"),
          num(
            9000,
            "Property bought from a parent, a related party, qualifies for neither Section 179 nor bonus depreciation. The pickup gets regular MACRS as 5-year property placed in service in the second quarter: $36,000 × 25.00% = $9,000. At 8,200 pounds, it is outside the passenger automobile caps.",
          ),
        ],
        [
          cell("Equipment trailer: total 2026 deduction"),
          cell("$12,000", "right"),
          num(
            0,
            "An asset placed in service and disposed of in the same year gets no depreciation, bonus depreciation included. Its full $12,000 cost is its basis for figuring gain or loss on the sale.",
          ),
        ],
        [
          cell("Skid-steer loader: total 2026 deduction"),
          cell("$80,000", "right"),
          num(
            2856,
            "Teresa elected out of bonus depreciation for all 7-year property placed in service in 2026, so the loader gets regular MACRS at the mid-quarter rate for the fourth quarter: $80,000 × 3.57% = $2,856.",
          ),
        ],
        [
          cell("Yard paving: total 2026 deduction"),
          cell("$4,500", "right"),
          num(
            90000,
            "A land improvement is 15-year property, which qualifies for bonus depreciation. Teresa elected out only for 7-year property, and the paving was acquired after January 19, 2025, so its whole $90,000 cost is deducted as 100% bonus depreciation. The draft applied the half-year rate instead.",
          ),
        ],
        [
          cell("Total Section 179 deduction"),
          cell("$76,000", "right"),
          num(
            40000,
            "Only the mowers qualify, because the pickup came from a related party. The total is $40,000, not the draft's $40,000 + $36,000 = $76,000.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00010",
    title: "Organizational, start-up, and loan costs",
    blueprint: "III-A",
    skill: "Application",
    reference: "/reg/property-transactions/determination-of-basis",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "company-facts",
        "Company Facts",
        ul(
          "Saltmarsh Cider Works, Inc., is a calendar-year C corporation that makes and sells hard cider. It was incorporated on March 9, 2026.",
          "It began business on August 1, 2026, when its tasting room opened and it made its first sales.",
          "It will deduct and amortize its organizational and start-up costs under the default rules, and it has made no election to capitalize them instead.",
        ),
      ),
      exhibit(
        "cost-ledger",
        "Cost Ledger (Excerpt)",
        table(
          ["Date", "Description", "Amount"],
          [
            ["February 2026", "Legal fees for drafting the articles of incorporation and bylaws", "$4,500"],
            ["March 2026", "State incorporation filing fee", "810"],
            ["March 2026", "Accounting fees for services incident to organizing the corporation", "1,850"],
            ["April 2026", "Commissions paid to a broker for selling Saltmarsh's common stock to investors", "12,000"],
            ["May 2026", "Market study of demand for hard cider in the region", "8,900"],
            ["June and July 2026", "Rent and utilities for the cidery building before opening", "16,800"],
            ["July 2026", "Wages paid to train employees before opening", "18,800"],
            ["July 2026", "Advertising for the grand opening", "6,400"],
            ["August 1, 2026", "Cider press and fermentation tanks, placed in service", "140,000"],
            ["September 1, 2026", "Fees to obtain a 5-year bank loan for working capital", "9,000"],
            ["October 2026", "Radio advertising", "7,200"],
          ],
          { widths: [150, null, 120], align: ["left", "left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "You are preparing the 2026 federal income tax return of Saltmarsh Cider Works, Inc. The facts and the costs it incurred in 2026 are in the exhibits.",
      ),
      p(
        "**Part 1.** For each cost in column A, select in column B how Saltmarsh treats it for federal income tax purposes. " +
          ANY_TIMES,
      ),
      grid("cost-classification", [470, 345], [
        [head("Cost"), head("Treatment")],
        [
          cell("Legal fees for drafting the articles of incorporation and bylaws, $4,500"),
          costType(
            "Organizational cost",
            "Fees for drafting the charter and bylaws are costs of creating the corporation itself, which is what organizational costs are.",
          ),
        ],
        [
          cell("Market study of demand for hard cider, $8,900"),
          costType(
            "Start-up cost",
            "Investigating whether to create or acquire a business is a start-up cost when the business is later begun.",
          ),
        ],
        [
          cell("Wages paid to train employees before opening, $18,800"),
          costType(
            "Start-up cost",
            "Wages that an operating business would deduct are start-up costs when they are paid before the business begins, as these were in July.",
          ),
        ],
        [
          cell("Commissions paid to a broker for selling Saltmarsh's stock, $12,000"),
          costType(
            "Neither deductible nor amortizable",
            "Costs of issuing or selling stock are neither organizational nor start-up costs. They reduce the proceeds of the stock and are never deducted or amortized.",
          ),
        ],
        [
          cell("Cider press and fermentation tanks, $140,000"),
          costType(
            "Capitalized as part of the basis of a depreciable asset",
            "Equipment is capitalized and recovered through depreciation. Start-up costs include only amounts an operating business could deduct, so buying equipment before opening does not make it a start-up cost.",
          ),
        ],
        [
          cell("Fees to obtain the 5-year bank loan, $9,000"),
          costType(
            "Loan cost, amortized over the term of the loan",
            "Fees paid to obtain a loan are capitalized and amortized over the term of the loan.",
          ),
        ],
        [
          cell("Radio advertising in October 2026, $7,200"),
          costType(
            "Deductible as an ordinary business expense when incurred",
            "Saltmarsh began business on August 1, so October advertising is an ordinary and necessary expense of an operating business, deducted when incurred.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each item in column A, enter the amount Saltmarsh may deduct in column B. Round to the nearest dollar.",
      ),
      grid("deductions", [570, 245], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Total 2026 deduction for organizational costs, including amortization"),
          num(
            5060,
            "Organizational costs are $4,500 + $810 + $1,850 = $7,160, not more than $50,000, so Saltmarsh deducts $5,000 and amortizes the other $2,160 over 180 months from August, the month business began: $2,160 ÷ 180 × 5 = $60. The total is $5,060.",
          ),
        ],
        [
          cell("Total 2026 deduction for start-up costs, including amortization"),
          num(
            5400,
            "Start-up costs are $8,900 + $16,800 + $18,800 + $6,400 = $50,900. The $5,000 deduction falls by the $900 above $50,000, to $4,100. The other $46,800 is amortized at $260 a month for August through December, $1,300. The total is $5,400.",
          ),
        ],
        [
          cell("2026 amortization of the loan costs"),
          num(
            600,
            "The fees are amortized over the 60-month term: $9,000 ÷ 60 = $150 a month, for September through December, $600.",
          ),
        ],
        [
          cell("2027 deduction for start-up costs"),
          num(
            3120,
            "The immediate deduction is taken only in the year business begins. In 2027, Saltmarsh takes a full year of amortization: $260 × 12 = $3,120.",
          ),
        ],
      ]),
    ],
  },
];
