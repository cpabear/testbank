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

/** The instructions for every document review in this file. */
const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-REG-00062 ------------------------------------------------------- */

const ACCURACY = [
  "Subject to the 20% accuracy-related penalty",
  "Removed from the understatement: substantial authority",
  "Subject to the 75% civil fraud penalty instead",
  "Removed from the understatement: reasonable cause and good faith",
  "No penalty: reasonable cause and good faith",
  "Removed from the understatement: disclosed, reasonable basis",
];
const accuracy = picker(ACCURACY);

const ESTIMATED = [
  "No penalty: the tax owed after withholding is less than $1,000",
  "No penalty: a full 12-month prior year with no tax liability",
  "No penalty: withholding is treated as paid evenly through the year",
  "Penalty applies to each installment that was underpaid",
  "Penalty applies only to installments due after income was earned",
];
const estimated = picker(ESTIMATED);

/* ---- TBS-REG-00063 ------------------------------------------------------- */

const ATTACH_DATES = ["January 8, 2026", "January 20, 2026", "March 9, 2026", "March 16, 2026"];
const attachDate = picker(ATTACH_DATES);

const PERFECTION = [
  "Filing a financing statement",
  "Possession of the collateral",
  "Not perfected: no filing was made",
  "Control of the collateral",
  "Automatic on attachment",
];
const perfection = picker(PERFECTION);

const PRIORITY = [
  "Westerly Bank",
  "Yamada Equipment Finance",
  "Fitch Boatworks",
  "Norrland Instruments",
  "Dr. Basu, the buyer",
];
const priority = picker(PRIORITY);

/* ---- TBS-REG-00064 ------------------------------------------------------- */

const HOLDING = [
  "Short-term: a donee never adds the donor's holding period",
  "Long-term: the donor's holding period is added",
  "Short-term: the holding period starts on the gift date",
  "Long-term, whatever the holding period",
  "Short-term: the holding period starts on the date of death",
];
const holding = picker(HOLDING);

/* ---- TBS-REG-00066 ------------------------------------------------------- */

const STATUS = [
  "Single",
  "Married filing jointly",
  "Married filing separately",
  "Head of household",
  "Qualifying surviving spouse",
];
const status = picker(STATUS);

const CREDIT = [
  "Child tax credit, $2,200",
  "Child tax credit, refundable $1,700 only",
  "Credit for other dependents, $500",
  "Neither credit",
];
const credit = picker(CREDIT);

/* ---- TBS-REG-00067 ------------------------------------------------------- */

const SAFE_HARBOR = ["90% of the 2027 tax", "100% of the 2026 tax", "110% of the 2026 tax", "100% of the 2027 tax"];

/* ---- TBS-REG-00068 ------------------------------------------------------- */

const FLOOR_TREATMENT = [
  "Carried forward 5 years, like an excess over 10%",
  "Deducted in 2027 when the floor is recomputed",
  "Disallowed permanently; never carried to another year",
  "Carried back 3 years and forward 5 years",
];

/* ---- TBS-REG-00069 ------------------------------------------------------- */

const S_CLASS = [
  "Separately stated on Schedule K",
  "Deducted only by the shareholder",
  "Ordinary business income (loss)",
  "Not reported on Form 1120-S",
  "Nondeductible expense",
];
const sClass = picker(S_CLASS);

export const simulations: TbsQuestion[] = [
  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00061",
    title: "Circular 230: reviewing a firm's draft memo on tax practice procedures",
    blueprint: "I-A-1",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "partner-email",
        "Email from Managing Partner",
        fields(
          ["From:", "Rosamund Marchbanks, Managing Partner, Marchbanks & Dace CPAs"],
          ["To:", "Tax senior"],
          ["Sent:", "January 11, 2027"],
          ["Subject:", "Draft procedures memo"],
        ),
        p(
          "Ewan Ilsley, our new practice manager, has drafted the attached memo on our tax practice procedures. It will go to all nine of our practitioners, so please check it against Circular 230 before it does. A few facts you will need:",
        ),
        ul(
          "I have principal authority and responsibility for overseeing the firm's tax practice.",
          "Our state's accountancy law does not allow a CPA to keep a client's records because a fee is unpaid.",
          "The client matters the memo mentions are summarized in the *Pending Matters* exhibit.",
          "We move to our new office on Osgood Lane in March. Ewan is handling the move separately, so the memo does not cover it.",
        ),
        p("Rosamund"),
      ),
      exhibit(
        "matters",
        "Pending Matters",
        p("**Marchbanks & Dace CPAs**\n**Pending matters referred to in the procedures memo, January 2027**"),
        ol(
          "**Ambrey Bakery Co.** On October 30, 2026, Ambrey received written notice that the IRS will examine its original 2025 Form 1120. Our review found a credit that the return overlooked. Ambrey wants us to prepare an amended 2025 return claiming the credit, which we can file by February 10, 2027, and to pay us 20% of the refund it produces.",
          "**Varnum Freight LLC and Nils Petrakis.** Both have been clients for years. Nils was Varnum's chief financial officer until June 2026. The IRS is examining Varnum's 2025 return and has questioned a $90,000 payment to Nils, which Varnum deducted as severance pay and Nils reported as a nontaxable reimbursement. Each wants us to represent him or it. The engagement partner believes we can represent each of them competently and diligently, and no law prohibits it.",
          "**Tullis Dental Group.** Tullis ended our engagement in December 2026 and has not paid the $6,400 it owes for the amended 2025 return we prepared in November, which we have not delivered. It has asked for the bank statements and payroll reports it gave us, and for the depreciation schedules we prepared and gave it with its 2023 to 2025 returns, which it needs to prepare its 2026 return.",
          "**Estate of Winifred Rook.** The executor has asked us to prepare the estate's Form 706. Joss Kincaid, the staff CPA assigned to the estate, has never prepared an estate tax return.",
          "**Bram Teague.** Bram, an enrolled agent on our staff until November 2026, deposited $18,000 that two clients gave him for their estimated tax payments into his own bank account. We reported him, and the IRS Office of Professional Responsibility (OPR) has begun a proceeding against him.",
        ),
      ),
    ],
    body: [
      p(
        "Marchbanks & Dace CPAs is a CPA firm whose practitioners prepare returns and represent clients before the IRS. You are a tax senior. The managing partner has asked you to review the practice manager's draft memo on the firm's procedures under Treasury Department Circular 230, using the facts in the exhibits.",
      ),
      p(REVISE),
      review(
        "memo",
        rfields(
          ["To:", "All practitioners"],
          ["From:", "Ewan Ilsley, Practice Manager"],
          ["Date:", "January 8, 2027"],
          ["Subject:", "Tax practice procedures under Circular 230 (DRAFT)"],
        ),
        rp(
          "This memo sets out the procedures every practitioner at Marchbanks & Dace CPAs follows in practice before the IRS, and applies them to matters now pending.",
        ),
        rp(
          "**Client information.** ",
          segment(
            "reliance",
            "You may rely in good faith on a client's information without verifying it, but must ask more when it seems incorrect, inconsistent, or incomplete.",
            [
              "You must check every amount a client gives you against invoices, bank statements, or other source documents before you use it on a return or in advice.",
              "You may rely on any information a client gives you without asking questions, because the client signs the return under penalties of perjury and is responsible for it.",
              "You may rely on information a client gives you only after the client confirms it in a signed representation letter for the year.",
            ],
            "original",
            "Under Circular 230, a practitioner may generally rely in good faith on information a client furnishes, without verifying it. The practitioner may not ignore what the information implies and must make reasonable inquiries when it appears incorrect, inconsistent with other facts, or incomplete. Circular 230 does not require verification against documents or a representation letter, and the client's signature does not excuse obvious problems.",
          ),
        ),
        rp(
          "**Written advice.** Written advice must rest on reasonable factual and legal assumptions, consider all the relevant facts, and relate the law to those facts. ",
          segment(
            "audit-chance",
            "In written advice, you may take into account the chance that the IRS will not examine the return or will not raise the issue.",
            [
              "In written advice, you may take into account the chance that the IRS will not raise the issue, but not the chance that it will not examine the return at all.",
              "In written advice, you must state, as a percentage, the chance that the IRS will examine the client's return.",
            ],
            "delete",
            "Circular 230 forbids a practitioner giving written advice to take into account the possibility that a return will not be audited or that an issue will not be raised on audit. Both halves of the sentence are prohibited, and nothing requires an estimate of the audit odds, so the passage should be removed rather than revised.",
          ),
        ),
        rp(
          "**Conflicts of interest.** Representing both Varnum Freight and Nils Petrakis in the examination is a conflict of interest, because their positions on the $90,000 payment are directly adverse. ",
          segment(
            "conflict",
            "Because both are long-standing clients, we may represent both once each of them agrees orally, and the engagement partner will note the consents in the file.",
            [
              "We may represent both only if the IRS Office of Professional Responsibility approves the dual representation in advance and each client waives any claim against the firm.",
              "We may represent both if we reasonably believe we can represent each competently and diligently, no law prohibits it, and each gives informed consent, confirmed in writing within 30 days.",
              "We must withdraw from representing either of them, because a conflict of interest between two clients can never be cured by their consent.",
            ],
            "We may represent both if we reasonably believe we can represent each competently and diligently, no law prohibits it, and each gives informed consent, confirmed in writing within 30 days.",
            "Under §10.29, a practitioner may represent clients with a conflict of interest if the practitioner reasonably believes it can represent each competently and diligently, the representation is not prohibited by law, and each affected client waives the conflict by informed consent, confirmed in writing within a reasonable time and no later than 30 days after the consent. Oral consent noted in the file is not enough, and OPR plays no part in approving it.",
          ),
          " ",
          segment(
            "retention",
            "We will keep each written confirmation for at least 36 months after the representation ends and give it to the IRS on request.",
            [
              "We will keep each written confirmation until the examination is closed and then destroy it, along with the rest of the engagement file.",
              "We will send each written confirmation to the revenue agent within 30 days after it is signed, and need not keep a copy once the agent has it.",
              "We will keep each written confirmation for at least 12 months after the client signs it.",
            ],
            "original",
            "Section 10.29 requires the practitioner to retain copies of the written consents for at least 36 months from the date the representation ends and to provide them to any IRS officer or employee on request. The consents are kept by the firm, not filed with the revenue agent, and closing the examination does not end the retention period.",
          ),
        ),
        rp(
          "**Contingent fees.** We will never charge a fee based on the refund shown on an original return we prepare. ",
          segment(
            "contingent",
            "We will not charge Ambrey Bakery a contingent fee for its amended 2025 return, because Circular 230 never permits a contingent fee for an amended return.",
            [
              "We may charge Ambrey Bakery 20% of the refund, because Circular 230 permits a contingent fee for preparing any amended return or claim for refund, whenever it is filed and whether or not an examination is under way.",
              "We may charge Ambrey Bakery 20% of the refund only if the IRS agrees to the fee arrangement before we file the amended return.",
              "We may charge Ambrey Bakery 20% of the refund, because its amended return will be filed within 120 days after it received written notice of the examination.",
            ],
            "We may charge Ambrey Bakery 20% of the refund, because its amended return will be filed within 120 days after it received written notice of the examination.",
            "Section 10.27 generally bars contingent fees, but allows one for services on an amended return or claim for refund filed within 120 days after the taxpayer receives written notice of the examination of its original return. Ambrey received the notice on October 30, 2026, and 120 days later is February 27, 2027, so an amended return filed by February 10 qualifies. The exception does not reach every amended return, and the IRS does not approve fee arrangements.",
          ),
        ),
        rp(
          "**Client records.** ",
          segment(
            "records",
            "Until Tullis Dental Group pays the $6,400 it owes, we will give it only the documents it must attach to its return and will let it review and copy the rest at our office.",
            [
              "We may keep all of Tullis's records until it pays, because the depreciation schedules and the amended return are our own work product.",
              "We will promptly return Tullis's bank statements, payroll reports and prior-year depreciation schedules, keeping copies, but may hold the amended 2025 return until Tullis pays for it.",
              "We will promptly return all of Tullis's records, including the amended 2025 return we prepared, because a fee dispute never lets a practitioner withhold any document.",
            ],
            "We will promptly return Tullis's bank statements, payroll reports and prior-year depreciation schedules, keeping copies, but may hold the amended 2025 return until Tullis pays for it.",
            "Under §10.28, a practitioner must promptly return a client's records on request, even during a fee dispute, and may keep copies. Records include what the client provided and documents the practitioner prepared and gave the client in a prior engagement that the client needs for its current obligations, such as the depreciation schedules. A return the practitioner prepared and is holding until it is paid for is not a client record. The narrower attach-only rule applies only where state law allows records to be kept, and this state's law does not.",
          ),
        ),
        rp(
          "**Competence.** The executor of the Estate of Winifred Rook has asked us to prepare the estate's Form 706. ",
          segment(
            "competence",
            "Joss Kincaid may prepare the estate's Form 706 once he becomes competent in the estate tax rules through study or consultation.",
            [
              "Joss Kincaid may not prepare the estate's Form 706, because a practitioner may accept only work of a kind he has done before.",
              "Joss Kincaid may prepare the estate's Form 706 as soon as the executor signs a written waiver acknowledging that Joss has never prepared an estate tax return.",
            ],
            "original",
            "Section 10.35 requires competence, meaning the knowledge, skill, thoroughness, and preparation the matter requires. A practitioner who lacks it may become competent through study or by consulting a practitioner who is competent. Inexperience does not bar the work, and a client's waiver cannot substitute for competence.",
          ),
        ),
        rp(
          "**Best practices.** ",
          segment(
            "best-practices",
            "The best practices in §10.33 are mandatory, and OPR will discipline any practitioner who fails to follow one of them.",
            [
              "The best practices in §10.33 apply only to written advice; for returns and examinations, practitioners follow the standards in §10.34 instead of any best practices.",
              "The best practices in §10.33 are aspirational: failing to follow them does not by itself lead to discipline, but we expect every practitioner to follow them.",
              "The best practices in §10.33 bind only the managing partner, who is disciplined for any practitioner's failure to follow them, whether or not she knew of the failure.",
            ],
            "The best practices in §10.33 are aspirational: failing to follow them does not by itself lead to discipline, but we expect every practitioner to follow them.",
            "Section 10.33 describes best practices for tax advisors, such as communicating the terms of the engagement and establishing the facts, which every practitioner should follow. They are aspirations, so a failure to follow them is not, by itself, a ground for discipline. The managing partner's enforceable duty is the separate one in §10.36 to keep adequate procedures for complying with Circular 230.",
          ),
        ),
        rp(
          "**Sanctions.** ",
          segment(
            "sanctions",
            "Because Bram Teague no longer works for the firm, the most OPR can do in his case is send him a private letter of warning.",
            [
              "Misappropriating client funds is disreputable conduct, but the most that may be imposed on Bram is a monetary penalty of $1,000 for each client affected, and he may not also be suspended or disbarred.",
              "Misappropriating client funds is a crime, so only a court may sanction Bram, and OPR has no authority over an enrolled agent after he leaves a firm.",
              "Misappropriating client funds is disreputable conduct, for which Bram may be censured, suspended, or disbarred, and a monetary penalty may also be imposed, alone or with another sanction.",
            ],
            "Misappropriating client funds is disreputable conduct, for which Bram may be censured, suspended, or disbarred, and a monetary penalty may also be imposed, alone or with another sanction.",
            "Circular 230 §10.51 lists misappropriating funds a client gave a practitioner to pay its tax as disreputable conduct. Under §10.50, a practitioner may be censured, suspended, or disbarred for it, after OPR brings a proceeding, and a monetary penalty, limited to the gross income derived from the conduct, may be imposed alone or in addition to another sanction. Leaving the firm does not end OPR's authority over an enrolled agent, and no $1,000 cap applies.",
          ),
        ),
        rp("Please send me any questions about these procedures."),
      ),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00062",
    title: "Taxpayer penalties: combined late-filing and late-payment rates, the substantial understatement test and estimated tax exceptions",
    blueprint: "I-C-3",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/federal-tax-procedures",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "wexler",
        "Filing and Payment Record",
        p("**Cyprian Wexler**\n**2026 Form 1040, single (from the firm's filing log)**"),
        table(
          ["Item", "Detail"],
          [
            ["Original due date", "April 15, 2027"],
            ["Extension requested", "None"],
            ["Return filed", "November 9, 2027"],
            ["Total tax shown on the return", "$54,000"],
            ["Federal income tax withheld from wages", "$18,000"],
            ["Estimated tax payments", "None"],
            ["Paid with the return", "$36,000"],
            ["Adjusted gross income", "$212,000"],
          ],
          { widths: [null, 220], align: ["left", "right"] },
        ),
        p(
          "Cyprian says he was too busy with a home renovation to file, which is not reasonable cause. The IRS has not issued a notice of intent to levy, and he has no installment agreement.",
        ),
      ),
      exhibit(
        "exam",
        "Examination Report Summary",
        p("**Henrike Moravec, 2026 Form 1040**\n**Summary of the revenue agent's report, agreed by the taxpayer**"),
        table(
          ["Item", "Tax ($)"],
          [
            ["Tax shown on the return, filed on time", "64,000"],
            ["Correct tax, as determined in the examination", "91,000"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        table(
          ["Adjustment", "Facts", "Tax effect ($)"],
          [
            [
              "(a) Gain on sale of land",
              "Henrike sold land she held as an investment and left the gain off the return. She says she forgot about the sale. Nothing was disclosed.",
              "14,000",
            ],
            [
              "(b) Home office deduction",
              "Disclosed on Form 8275. The position has a reasonable basis but not substantial authority.",
              "5,000",
            ],
            [
              "(c) Deduction for legal fees",
              "Not disclosed. A Tax Court decision on nearly identical facts supports the deduction, and the agent agrees the position has substantial authority, though the IRS does not follow that decision.",
              "3,000",
            ],
            [
              "(d) Exclusion of a settlement payment",
              "Henrike gave her CPA, a competent tax adviser, all the facts and followed the CPA's written advice that the payment was excludable. The agent agrees that she acted with reasonable cause and in good faith.",
              "5,000",
            ],
          ],
          { widths: [190, null, 110], align: ["left", "left", "right"] },
        ),
        ul(
          "Henrike is an employee and did not claim the qualified business income deduction.",
          "No adjustment involves a tax shelter or a reportable transaction, and the agent does not assert fraud.",
          "Henrike's adjusted gross income as corrected is $384,000.",
        ),
      ),
      exhibit(
        "estimated",
        "Notes on Estimated Tax",
        p("**Notes from client calls, February 2027: underpayment of 2026 estimated tax**"),
        ol(
          "**Wilmer Ostergaard.** Total tax on his 2026 return is $9,800. His employer withheld $8,810 of federal income tax, and he made no estimated tax payments. His 2025 return, for a full 12-month year, showed total tax of $9,600 and adjusted gross income of $88,000.",
          "**Saoirse Gallard.** Saoirse, a U.S. citizen, was a full-time graduate student in 2025 and filed a 2025 return for the full calendar year showing no tax liability. In 2026 she started a consulting business. Her 2026 return shows total tax of $6,400. Nothing was withheld, and she made no estimated tax payments.",
        ),
      ),
    ],
    body: [
      p(
        "You are a tax senior at a CPA firm. Three individual clients have penalty questions about their 2026 federal income tax returns, and a partner has asked you to resolve them before meeting with each client. The facts are in the exhibits above.",
      ),
      p(
        "**Part 1.** Using the *Filing and Payment Record* exhibit, enter Cyprian Wexler's penalties. Enter whole numbers and ignore interest. The failure-to-file penalty in this case exceeds the minimum penalty for a return filed more than 60 days late.",
      ),
      grid("filing", [520, 300], [
        [head("Penalty"), head("Amount ($)")],
        [
          cell("Failure-to-file penalty"),
          num(
            8100,
            "April 15 to November 9 is 6 months and 25 days, which counts as 7 months. The failure-to-file penalty is 5% a month on the $36,000 unpaid at the due date ($54,000 - $18,000), but it stops at 25% after 5 months, and for each month both penalties apply it is reduced by the 0.5% failure-to-pay penalty: (5% - 0.5%) × 5 × $36,000 = $8,100. Without the reduction it would be $9,000.",
          ),
        ],
        [
          cell("Failure-to-pay penalty"),
          num(
            1260,
            "The failure-to-pay penalty is 0.5% a month, or part of a month, on the $36,000 unpaid, for all 7 months until he paid with the return: 0.5% × 7 × $36,000 = $1,260. It is figured on the unpaid tax, not the $54,000 shown. With the failure-to-file penalty, the total is $9,360: a combined 5% a month for the first 5 months, then 0.5%.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each adjustment in Henrike Moravec's *Examination Report Summary*, select in column B how it is treated in determining her accuracy-related penalty under §6662. " +
          ANY_TIMES,
      ),
      grid("accuracy", [330, 490], [
        [head("Adjustment"), head("Treatment")],
        [
          cell("(a) Gain on sale of land, tax effect $14,000"),
          accuracy(
            "Subject to the 20% accuracy-related penalty",
            "The omitted gain was not disclosed and has no authority behind it, and forgetting a sale is not reasonable cause, so the underpayment it causes stays in the understatement and bears the 20% penalty. Nothing in the facts shows the intent to evade that the 75% fraud penalty requires, and the agent does not assert it.",
          ),
        ],
        [
          cell("(b) Home office deduction, tax effect $5,000"),
          accuracy(
            "Removed from the understatement: disclosed, reasonable basis",
            "An item adequately disclosed on Form 8275 that has a reasonable basis is taken out of the understatement (§6662(d)(2)(B)), even though it lacks substantial authority, so no penalty applies to it.",
          ),
        ],
        [
          cell("(c) Deduction for legal fees, tax effect $3,000"),
          accuracy(
            "Removed from the understatement: substantial authority",
            "An item supported by substantial authority is taken out of the understatement whether or not it was disclosed. A Tax Court decision on nearly identical facts is substantial authority, even though the IRS does not follow it.",
          ),
        ],
        [
          cell("(d) Exclusion of a settlement payment, tax effect $5,000"),
          accuracy(
            "No penalty: reasonable cause and good faith",
            "No accuracy-related penalty applies to any part of an underpayment for which the taxpayer had reasonable cause and acted in good faith (§6664(c)). Reasonable reliance on a competent adviser who had all the facts is the classic example, and the agent agrees it applies.",
          ),
        ],
      ]),
      p("Enter the following amounts for Henrike Moravec. Enter whole numbers."),
      grid("penalty", [520, 300], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Amount the understatement must exceed to be substantial"),
          num(
            9100,
            "For an individual who does not claim the qualified business income deduction, an understatement is substantial if it exceeds the greater of 10% of the tax required to be shown or $5,000: 10% × $91,000 = $9,100, which is greater than $5,000. AGI plays no part in the test.",
          ),
        ],
        [
          cell("Accuracy-related penalty"),
          num(
            2800,
            "The understatement of $27,000 is reduced by the substantial authority item ($3,000) and the disclosed item ($5,000) to $19,000, which exceeds $9,100 (as would $14,000 without item d), so it is substantial. The 20% penalty applies to the whole underpayment it covers, not just the excess over $9,100, but not to the $5,000 protected by reasonable cause: 20% × $14,000 = $2,800.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each client in column A, select in column B whether a penalty for underpaying 2026 estimated tax applies, and why. " +
          ANY_TIMES,
      ),
      grid("estimated-tax", [330, 490], [
        [head("Client"), head("Underpayment of estimated tax")],
        [
          cell("Wilmer Ostergaard"),
          estimated(
            "No penalty: the tax owed after withholding is less than $1,000",
            "No penalty applies if the tax shown on the return, less withholding, is under $1,000: $9,800 - $8,810 = $990. None of the safe harbors would have saved him: withholding was less than 90% of the 2026 tax ($8,820) and less than 100% of the 2025 tax ($9,600). Withholding is treated as paid evenly, but that does not cure a shortfall.",
          ),
        ],
        [
          cell("Saoirse Gallard"),
          estimated(
            "No penalty: a full 12-month prior year with no tax liability",
            "No penalty applies to a U.S. citizen or resident whose prior tax year was a full 12-month year with no tax liability (§6654(e)(2)). Her 2025 return covered the full year and showed none, so the penalty does not apply even though she owes $6,400 and paid nothing during 2026.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00063",
    title: "Secured transactions: attachment, perfection and priority contests over a boat dealer's collateral",
    blueprint: "II-C",
    skill: "Application",
    reference: "/reg/business-law/debtor-creditor-relationships",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "record",
        "Secured Financing Record",
        p("**Lowmoor Marine Sales, Inc.**\n**Financing and purchase record, 2026 (from Westerly Bank's loan file and a search of the state's UCC filings)**"),
        table(
          ["Date", "Event"],
          [
            [
              "January 8",
              "Westerly Bank files a financing statement naming Lowmoor as debtor and covering \"all inventory and equipment, now owned or later acquired, and their proceeds.\" Westerly has not agreed to lend.",
            ],
            [
              "January 20",
              "Yamada Equipment Finance lends Lowmoor $80,000. Lowmoor signs a security agreement giving Yamada a security interest in its two boat lifts and its forklift, which Lowmoor has owned since 2023. Yamada files a financing statement the same day.",
            ],
            [
              "March 9",
              "Lowmoor signs Westerly's security agreement, covering all inventory and equipment, now owned or later acquired, and their proceeds, and applies for a $450,000 line of credit.",
            ],
            [
              "March 16",
              "Westerly approves the line of credit and advances $450,000. Westerly had made no commitment to lend before this day.",
            ],
            ["March 30", "Fitch Boatworks files a financing statement covering boats it sells to Lowmoor."],
            [
              "April 1",
              "Fitch delivers eight boats to Lowmoor on credit for $320,000. Lowmoor signs a security agreement giving Fitch a security interest in the eight boats to secure their price.",
            ],
            ["April 10", "Westerly receives Fitch's signed notice that Fitch holds a purchase money security interest in the eight boats."],
            [
              "May 4",
              "Norrland Instruments delivers an engine diagnostic system to Lowmoor's service shop on credit for $45,000. Lowmoor signs a security agreement giving Norrland a security interest in the system to secure its price.",
            ],
            ["May 21", "Norrland files a financing statement covering the diagnostic system."],
            [
              "June 3",
              "Cove Point Credit Union lends Lowmoor $25,000. As collateral, Lowmoor hands the credit union a $30,000 negotiable promissory note signed by a customer. No security agreement is signed, and no financing statement is filed.",
            ],
          ],
          { widths: [110, null] },
        ),
      ),
      exhibit(
        "notes",
        "Notes from Collateral Review",
        p("**Westerly Bank: notes on Lowmoor Marine Sales, Inc., September 15, 2026**"),
        ul(
          "Lowmoor sells new boats from its showroom and services boats in its shop. The Fitch boats are held for sale. The boat lifts, the forklift and the diagnostic system are used in the service shop.",
          "On June 15, Dr. Anika Basu, a dentist, bought one of the Fitch boats from Lowmoor's showroom for $52,000, for family weekends at the lake, and paid by check. A sign in the showroom reads \"Inventory financing provided by Westerly Bank,\" and she had read it.",
          "On July 10, Liesel Lowmoor, the company's president and sole shareholder, bought a kayak for her family from Inglenook Outfitters for $2,400 on credit and signed a security agreement giving Inglenook a security interest in it. Inglenook did not file a financing statement.",
          "On September 1, Lowmoor defaulted on its debts to Westerly, Yamada, Fitch and Norrland. The seven Fitch boats not yet sold remain in the showroom.",
          "Lowmoor's 2025 sales were $4,100,000, and it owes Westerly $430,000 on the line of credit.",
        ),
      ),
    ],
    body: [
      p(
        "Lowmoor Marine Sales, Inc., a boat dealer, has defaulted on several secured debts. Westerly Bank, which extended Lowmoor a $450,000 line of credit, has engaged your firm to analyze its position under Article 9 of the Uniform Commercial Code before it decides how to collect. All dates are in 2026.",
      ),
      p(
        "**Part 1.** For Westerly Bank's security interest in the two boat lifts and the forklift, select in column B the date on which the event in column A occurred. " +
          ANY_TIMES,
      ),
      grid("dates", [520, 300], [
        [head("Event"), head("Date")],
        [
          cell("Westerly's security interest attached"),
          attachDate(
            "March 16, 2026",
            "An interest attaches when the secured party has given value, the debtor has rights in the collateral, and the debtor has signed a security agreement. Lowmoor owned the equipment and signed on March 9, but Westerly gave value only on March 16, when it first committed to lend and advanced the money.",
          ),
        ],
        [
          cell("Westerly's security interest was perfected"),
          attachDate(
            "March 16, 2026",
            "A financing statement may be filed before the interest attaches, but perfection can never come before attachment. Westerly filed on January 8, so its interest was perfected the moment it attached, on March 16. The January 8 filing still matters for priority.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each security interest in column A, select in column B how it was perfected, if it was. " + ANY_TIMES,
      ),
      grid("perfection", [520, 300], [
        [head("Security interest"), head("Perfected by")],
        [
          cell("Cove Point Credit Union's interest in the customer's promissory note"),
          perfection(
            "Possession of the collateral",
            "A security interest attaches without a signed agreement when the secured party takes possession of the collateral under the debtor's agreement, and possession also perfects an interest in an instrument such as a negotiable note. No filing is needed while the credit union holds the note.",
          ),
        ],
        [
          cell("Inglenook Outfitters' interest in Liesel Lowmoor's kayak"),
          perfection(
            "Automatic on attachment",
            "Liesel bought the kayak for her family, so it is consumer goods, and Inglenook's interest secures the price, making it a purchase money security interest. A PMSI in consumer goods is perfected automatically when it attaches, without a filing.",
          ),
        ],
        [
          cell("Norrland Instruments' interest in the diagnostic system"),
          perfection(
            "Filing a financing statement",
            "The system is equipment in Lowmoor's hands, and a PMSI in equipment, unlike one in consumer goods, is not perfected automatically. Norrland perfected by filing on May 21.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Select in column B the party whose claim to each item of collateral in column A had first priority on September 1. If a buyer owns the item free of every security interest, select the buyer. " +
          ANY_TIMES,
      ),
      grid("priority", [440, 380], [
        [head("Collateral"), head("First priority")],
        [
          cell("The two boat lifts and the forklift"),
          priority(
            "Westerly Bank",
            "Between two perfected interests, the first to file or perfect wins. Westerly filed on January 8, before Yamada filed and perfected on January 20, so Westerly has priority even though Yamada's interest attached and was perfected first. Neither interest is a purchase money interest.",
          ),
        ],
        [
          cell("The seven Fitch boats in the showroom"),
          priority(
            "Westerly Bank",
            "A PMSI in inventory beats an earlier-filed interest only if it is perfected when the debtor receives the goods and the earlier secured party receives notice before then. Fitch filed in time, but Westerly received the notice on April 10, after the April 1 delivery, so the first-to-file rule gives Westerly priority.",
          ),
        ],
        [
          cell("The diagnostic system"),
          priority(
            "Norrland Instruments",
            "Westerly's after-acquired property clause reached the system, but a PMSI in equipment beats an earlier-filed interest if it is perfected within 20 days after the debtor receives the goods. Norrland filed on May 21, 17 days after delivery on May 4. No notice is required for equipment.",
          ),
        ],
        [
          cell("The boat Dr. Basu bought on June 15"),
          priority(
            "Dr. Basu, the buyer",
            "A buyer in the ordinary course of business takes free of a security interest created by the seller, even a perfected one, and even if the buyer knows of it. Knowing that Westerly financed the inventory does not defeat her; only knowing the sale violated a security agreement would. Westerly's interest continues in the $52,000 check as proceeds.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00064",
    title: "Basis of gifted and inherited property: reviewing a draft Form 8949",
    blueprint: "IV-A",
    skill: "Analysis",
    reference: "/reg/property-transactions/determination-of-basis",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "draft",
        "Draft Form 8949 Summary",
        p("**Philippa Arkwright, 2026 Form 1040 (single)**\n**Draft sales of capital assets, prepared by staff accountant Cosmo Feeney**"),
        table(
          ["Line", "Property", "Acquired", "Sold", "Proceeds ($)", "Basis ($)", "Gain or (loss) ($)", "Part"],
          [
            ["1", "Tenwick Corp., 400 shares", "05/01/2025", "02/10/2026", "34,000", "30,000", "4,000", "Short-term"],
            ["2", "Ossian Labs, Inc., 900 shares", "06/14/2016", "03/18/2026", "41,000", "50,000", "(9,000)", "Long-term"],
            ["3", "Delmore Systems, 250 shares", "10/02/2018", "08/03/2026", "14,000", "25,000", "(11,000)", "Long-term"],
            ["4", "Land, Kestwick County", "11/20/2025", "09/25/2026", "215,000", "90,000", "125,000", "Short-term"],
            ["5", "Pellworth Mining, 1,000 shares", "07/22/2019", "10/06/2026", "28,000", "40,000", "(12,000)", "Long-term"],
          ],
          { widths: [44, null, 86, 86, 90, 80, 100, 90], align: ["left", "left", "left", "left", "right", "right", "right", "left"] },
        ),
        table(
          ["Schedule D", "Draft ($)"],
          [
            ["Net short-term capital gain (loss)", "129,000"],
            ["Net long-term capital gain (loss)", "(32,000)"],
            ["Line 16: net capital gain (loss)", "97,000"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        p(
          "Preparer's note: \"I left off the sale of Philippa's house, because she lived in it for more than two years, and the sale of her car, because it was a personal-use asset. Proceeds are net of selling costs.\"",
        ),
      ),
      exhibit(
        "transfers",
        "Gift and Estate Records",
        p("**Records Philippa provided for property she received as gifts or by inheritance**"),
        table(
          ["Property", "From", "Date of gift", "Donor bought it", "Donor's basis ($)", "Value at date of gift ($)"],
          [
            ["Tenwick Corp., 400 shares", "Her aunt, as a birthday gift", "May 1, 2025", "March 2012", "18,000", "30,000"],
            ["Ossian Labs, Inc., 900 shares", "Her uncle", "September 15, 2025", "June 14, 2016", "50,000", "36,000"],
            ["Delmore Systems, 250 shares", "Her uncle", "September 15, 2025", "October 2, 2018", "25,000", "20,000"],
          ],
          { widths: [null, 150, 120, 110, 100, 110], align: ["left", "left", "left", "left", "right", "right"] },
        ),
        p("Neither donor paid any gift tax. The shares were transferred to Philippa's brokerage account on the date of each gift."),
        p(
          "**Letter from the executor of her father's estate:** \"Your father, who died on November 20, 2025, bought the Kestwick County land in 1999 for $90,000. The appraisal at the date of death values it at $210,000. The estate was too small to require an estate tax return, and no alternate valuation date was elected. Title passed to you on March 3, 2026.\" Philippa sold the land on September 25, 2026 for $228,000 and paid $13,000 of commissions and closing costs.",
        ),
      ),
      exhibit(
        "questionnaire",
        "Client Questionnaire",
        p("**Philippa Arkwright: 2026 questionnaire, selected answers**"),
        table(
          ["Question", "Answer"],
          [
            [
              "Did you sell your home?",
              "Yes. I bought it in May 2018 for $360,000 and lived in it as my main home until I sold it on June 12, 2026 for $705,000. I paid $35,000 of commissions and closing costs. I made no improvements and never rented it out or used it for business, and I have never excluded gain on another home.",
            ],
            [
              "Did you sell anything to a relative?",
              "Yes. On October 6, 2026 I sold my 1,000 Pellworth Mining shares to my brother, Leandro, for $28,000, their market value that day. I had paid $40,000 for them in July 2019.",
            ],
            [
              "Did you sell a vehicle?",
              "Yes, the car I drove to work and on errands. I bought it for $24,000 in 2022 and sold it for $15,000 in April 2026.",
            ],
            ["Wages", "$148,000 from Gannet Ridge Hospital, with $27,400 of federal income tax withheld."],
            ["Other", "I gave my niece $19,000 of cash in December 2026."],
          ],
          { widths: [200, null] },
        ),
      ),
    ],
    body: [
      p(
        "You are a tax senior at a CPA firm. A staff accountant has drafted the sales of capital assets for Philippa Arkwright's 2026 Form 1040 (*Draft Form 8949 Summary*). Before the return goes to the partner, you must review the draft against the records in the other exhibits.",
      ),
      p(
        "**Part 1.** Enter in column B the correct gain or loss Philippa recognizes on each line of the draft in column A. Enter whole numbers. Enter a loss with a leading minus sign, for example -2,500. If she recognizes no gain or loss, enter 0.",
      ),
      grid("lines", [520, 300], [
        [head("Line"), head("Recognized gain or (loss) ($)")],
        [
          cell("Line 1: Tenwick Corp."),
          num(
            16000,
            "For property sold at a gain, a donee's basis is the donor's basis, $18,000. The value at the date of the gift ($30,000) is used only to measure a loss. Gain is $34,000 - $18,000 = $16,000, not the $4,000 in the draft.",
          ),
        ],
        [
          cell("Line 2: Ossian Labs, Inc."),
          num(
            0,
            "The uncle's basis ($50,000) exceeded the value at the gift ($36,000), so the dual basis rule applies. For gain, basis is $50,000, and $41,000 is not a gain. For loss, basis is $36,000, and $41,000 is not a loss. A sale between the two bases produces no gain or loss, so enter 0, not the $(9,000) in the draft.",
          ),
        ],
        [
          cell("Line 3: Delmore Systems"),
          num(
            -6000,
            "The uncle's basis ($25,000) exceeded the value at the gift ($20,000), and the shares were sold for less than that value, so the basis for loss is the $20,000 value: $14,000 - $20,000 = $(6,000). The draft used the uncle's $25,000 basis and reported $(11,000).",
          ),
        ],
        [
          cell("Line 4: Kestwick County land"),
          num(
            5000,
            "Inherited property takes a basis equal to its fair market value at the date of death, $210,000, not the decedent's $90,000 cost. The amount realized is $228,000 - $13,000 of selling costs = $215,000, so the gain is $215,000 - $210,000 = $5,000. The draft used the father's cost and reported $125,000.",
          ),
        ],
        [
          cell("Line 5: Pellworth Mining"),
          num(
            0,
            "Philippa realized a $(12,000) loss ($28,000 - $40,000), but a loss on a sale to a related person, which includes a brother or sister, is not deductible. She recognizes no loss. Leandro takes a $28,000 basis and may use the disallowed $12,000 to reduce any gain when he sells.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Select in column B the holding period of each sale in column A and the reason for it. " + ANY_TIMES,
      ),
      grid("holding", [300, 520], [
        [head("Sale"), head("Holding period")],
        [
          cell("Line 1: Tenwick Corp."),
          holding(
            "Long-term: the donor's holding period is added",
            "When a donee's basis is figured from the donor's basis, as it is for a sale at a gain, the donor's holding period is added to the donee's. The aunt bought in March 2012, so the shares were long-term, even though Philippa held them only 285 days. A donee starts a new holding period only when the loss basis (the value at the gift) is used.",
          ),
        ],
        [
          cell("Line 3: Delmore Systems"),
          holding(
            "Short-term: the holding period starts on the gift date",
            "The loss was measured from the $20,000 value at the date of the gift, not the donor's basis, so the donor's holding period is not added. The holding period runs from September 15, 2025 to August 3, 2026, which is 322 days, so the loss is short-term.",
          ),
        ],
        [
          cell("Line 4: Kestwick County land"),
          holding(
            "Long-term, whatever the holding period",
            "Property acquired from a decedent whose basis is its value at the date of death is treated as held for more than one year, even though Philippa held the land only from November 20, 2025, and title passed in March 2026.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Enter the following amounts. Enter whole numbers. Enter a loss with a leading minus sign.",
      ),
      grid("totals", [520, 300], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Gain Philippa must recognize on the sale of her house"),
          num(
            60000,
            "The amount realized is $705,000 - $35,000 = $670,000, and the realized gain is $670,000 - $360,000 = $310,000. She owned and used the house as her main home for at least two of the five years before the sale, so she may exclude up to $250,000 as a single taxpayer, but not all of it: $310,000 - $250,000 = $60,000, a long-term gain the draft left off.",
          ),
        ],
        [
          cell("Schedule D line 16: net capital gain (loss)"),
          num(
            75000,
            "Long-term: $16,000 (Tenwick) + $0 (Ossian) + $5,000 (land) + $0 (Pellworth) + $60,000 (house) = $81,000. Short-term: $(6,000) (Delmore). Net: $81,000 - $6,000 = $75,000. The $9,000 loss on the personal car is not deductible, so the draft was right to leave it off.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00065",
    title: "Itemized deductions: medical expenses, investment interest, a casualty loss outside a declared disaster and charitable limits with the 0.5% floor",
    blueprint: "IV-C",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/adjustments-and-deductions",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "income",
        "Income and Investment Summary",
        p("**Alaric and Maeve Kettering, 2026 (married filing jointly)**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Wages (both spouses)", "166,500"],
            ["Taxable interest", "2,400"],
            ["Ordinary dividends that are not qualified dividends", "1,100"],
            ["Qualified dividends", "4,000"],
            ["Net long-term capital gain", "6,000"],
            ["Adjusted gross income", "180,000"],
            ["Interest paid on a brokerage margin loan used to buy stocks", "9,000"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        ul(
          "The couple will not elect to treat any qualified dividends or net capital gain as investment income.",
          "They had no other investment expenses and have no carryovers from earlier years of any kind.",
          "Both spouses are under 65, and neither is blind.",
        ),
      ),
      exhibit(
        "medical",
        "Medical Expense Log",
        p("**Kettering household: medical, dental and health costs paid in 2026**"),
        table(
          ["Item", "Paid ($)"],
          [
            ["Physicians and hospital (Maeve's knee surgery)", "12,700"],
            ["Reimbursed by insurance in 2026 for the knee surgery", "(1,500)"],
            ["Prescription drugs", "1,300"],
            ["Dental fillings and crowns", "2,600"],
            ["Orthodontic braces for their son", "5,400"],
            ["Health insurance premiums paid through Alaric's employer's cafeteria plan, excluded from his wages", "6,000"],
            ["Teeth whitening", "700"],
            ["Gym membership, for general health", "900"],
            ["Nonprescription pain relievers and vitamins", "250"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "other",
        "Other Deduction Records",
        p("**Notes from the tax organizer**"),
        ol(
          "**State and local taxes and mortgage interest.** The partner has confirmed that the couple's deductible state and local taxes are $15,200 (state income tax $8,900 and real property tax $6,300) and their deductible home mortgage interest is $14,800.",
          "**Tornado damage.** On May 18, 2026, a tornado damaged the couple's main home. The damage in the area was limited, and neither the President nor the governor declared a disaster. An appraiser valued the home at $520,000 just before the tornado and $474,000 just after it. The home's adjusted basis was $410,000. Insurance paid $15,000. The couple had no other casualties or thefts in 2026.",
          "**Charitable gifts.** The couple gave $6,000 of cash to their church, and on November 2, 2026 gave Merriwick University, a public charity, stock they had held for four years. The stock was worth $60,000 and had a basis of $15,000. They have written acknowledgments for both gifts and a qualified appraisal is not needed for the stock, which is publicly traded.",
          "**Volunteer work.** Maeve worked 120 hours for a food bank. Her usual billing rate as a consultant is $95 an hour.",
        ),
      ),
    ],
    body: [
      p(
        "Alaric and Maeve Kettering will file a joint 2026 Form 1040 and itemize their deductions. Using the exhibits, compute the amounts below. The 2026 standard deduction for a joint return is $32,200.",
      ),
      p("Enter whole numbers. If an amount is zero, enter 0."),
      grid("itemized", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Medical and dental expense deduction"),
          num(
            7000,
            "Qualifying costs are $12,700 - $1,500 reimbursed + $1,300 + $2,600 + $5,400 = $20,500. Premiums paid with pretax cafeteria plan dollars, cosmetic whitening, a gym for general health, and nonprescription drugs do not qualify. The floor is 7.5% × $180,000 = $13,500, so the deduction is $20,500 - $13,500 = $7,000.",
          ),
        ],
        [
          cell("Investment interest expense deduction"),
          num(
            3500,
            "Investment interest is deductible only up to net investment income. Without the election, qualified dividends and net capital gain are left out, so net investment income is $2,400 of interest + $1,100 of nonqualified dividends = $3,500. The deduction is the lesser of $9,000 or $3,500.",
          ),
        ],
        [
          cell("Investment interest carried forward to 2027"),
          num(
            5500,
            "Investment interest that exceeds net investment income carries forward indefinitely: $9,000 - $3,500 = $5,500.",
          ),
        ],
        [
          cell("Casualty loss deduction"),
          num(
            0,
            "A personal casualty loss is deductible only to the extent it is attributable to a federally declared disaster or a state declared disaster, or to the extent of personal casualty gains. No disaster was declared for this tornado, and the couple had no casualty gains, so none of the $31,000 loss (the $46,000 decline in value, less $15,000 of insurance) is deductible. The $100 and 10%-of-AGI reductions apply only to a loss that is deductible in the first place.",
          ),
        ],
        [
          cell("Charitable contribution deduction"),
          num(
            59100,
            "Long-term capital gain stock given to a public charity is deducted at its $60,000 value but limited to 30% of AGI, $54,000. The $6,000 of cash is within the 60% limit. The amount otherwise allowable is $6,000 + $54,000 = $60,000. It is allowed only to the extent it exceeds 0.5% of AGI, 0.5% × $180,000 = $900: $60,000 - $900 = $59,100. Volunteer time is not a contribution.",
          ),
        ],
        [
          cell("Charitable contribution carried forward to 2027"),
          num(
            6900,
            "The stock over the 30% limit, $60,000 - $54,000 = $6,000, carries forward for five years. The 0.5% floor applies first to contributions of capital gain property under the 30% limit, and because that limit was exceeded this year, the $900 disallowed by the floor is added to the carryover: $6,000 + $900 = $6,900.",
          ),
        ],
        [
          cell("Total itemized deductions"),
          num(
            99600,
            "$7,000 medical + $15,200 state and local taxes + $14,800 mortgage interest + $3,500 investment interest + $0 casualty + $59,100 charitable = $99,600, which exceeds the $32,200 standard deduction.",
          ),
        ],
        [
          cell("Taxable income"),
          num(
            80400,
            "$180,000 AGI - $99,600 itemized deductions = $80,400.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00066",
    title: "Filing status, the tie-breaker for a qualifying child, and the child tax credit with its SSN rules and phase-out",
    blueprint: "IV-F",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/filing-status",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "farrow",
        "Farrow Household Notes",
        p("**Notes from the meeting with Barnaby Farrow and his daughter, Lucinda, January 2027**"),
        ul(
          "Barnaby, 68, has been unmarried since his wife died in 2019. He owns the house the family lives in and paid all its 2026 costs: mortgage interest, property tax, insurance, utilities and repairs. His adjusted gross income for 2026 was $96,000, mostly from his pension.",
          "Lucinda, 27, has never married. She works as a dental hygienist, and her adjusted gross income for 2026 was $41,000. She and her two children lived in Barnaby's house all year and paid no rent.",
          "Lucinda's children are Rafe, 6, and Posy, 12. Barnaby, Lucinda and both children are U.S. citizens with Social Security numbers valid for employment. Neither child provided any of his or her own support.",
          "Lucinda has agreed that Barnaby may claim both children for 2026.",
          "Lucinda bought a new car in 2026 for $31,000.",
        ),
      ),
      exhibit(
        "quintero",
        "Quintero Household Notes",
        p("**Marco and Beatriz Quintero: information for their 2026 joint return**"),
        table(
          ["Person", "Age at end of 2026", "Taxpayer identification number"],
          [
            ["Marco", "41", "Social Security number"],
            ["Beatriz", "39", "Individual taxpayer identification number (ITIN)"],
            ["Nico, their son", "4", "Social Security number"],
            ["Sofia, their daughter", "9", "ITIN"],
            ["Luca, their son", "17", "Social Security number"],
          ],
          { widths: [200, 150, null] },
        ),
        ul(
          "All three children lived with Marco and Beatriz all year, are U.S. residents, and are their dependents.",
          "Every identification number was issued before the return's due date. Each Social Security number is valid for employment.",
          "The couple's modified adjusted gross income for 2026 is $412,500.",
          "Marco's employer contributed $5,000 to his dependent care assistance account.",
        ),
      ),
      exhibit(
        "oyelowo",
        "Oyelowo Household Notes",
        p("**Hester Oyelowo**"),
        ul(
          "Hester's husband died in June 2023, and she has not remarried.",
          "Her son, Jude, 15, lived with her all year in the home she owns, and she paid all its costs. Jude is her dependent.",
          "Hester filed a joint return for 2023 and returns as a qualifying surviving spouse for 2024 and 2025.",
        ),
      ),
    ],
    body: [
      p(
        "You are preparing 2026 individual returns for the clients in the exhibits. For 2026, the child tax credit is $2,200 for each qualifying child, the credit for other dependents is $500 for each other dependent, and the combined credits are reduced by $50 for each $1,000, or fraction of $1,000, by which modified adjusted gross income exceeds $400,000 on a joint return or $200,000 on any other return. Assume each taxpayer's tax liability is large enough to use any nonrefundable credit in full.",
      ),
      p("**Part 1.** Select in column B each person's filing status for 2026. " + ANY_TIMES),
      grid("status", [420, 400], [
        [head("Taxpayer"), head("2026 filing status")],
        [
          cell("Barnaby Farrow"),
          status(
            "Head of household",
            "Barnaby is unmarried and paid more than half the cost of keeping up the home in which his grandchildren, his qualifying children and dependents, lived all year. A grandparent may claim a child whose parent does not claim the child only if the grandparent's AGI is higher than the parent's, and $96,000 exceeds Lucinda's $41,000. He cannot be a qualifying surviving spouse, because his wife died in 2019 and he has no dependent child.",
          ),
        ],
        [
          cell("Lucinda Farrow"),
          status(
            "Single",
            "Lucinda is unmarried, but head of household status requires paying more than half the cost of keeping up the home, and Barnaby paid all of it. With no spouse and no household of her own, she files as single.",
          ),
        ],
        [
          cell("Hester Oyelowo"),
          status(
            "Head of household",
            "Qualifying surviving spouse status lasts only for the two years after the year of death, here 2024 and 2025. In 2026 she is unmarried and keeps up a home for Jude, her qualifying child and dependent, so she files as head of household.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Select in column B the credit Marco and Beatriz Quintero may claim for each child in column A, before any phase-out. " +
          ANY_TIMES,
      ),
      grid("children", [420, 400], [
        [head("Child"), head("Credit")],
        [
          cell("Nico"),
          credit(
            "Child tax credit, $2,200",
            "Nico is under 17 and has a Social Security number valid for employment, and at least one spouse on a joint return (Marco) has one. That is all the child tax credit requires, so Beatriz's ITIN does not prevent it.",
          ),
        ],
        [
          cell("Sofia"),
          credit(
            "Credit for other dependents, $500",
            "The child tax credit requires the child to have a Social Security number. Sofia has only an ITIN, so she does not qualify, but a dependent with an ITIN who is a U.S. resident qualifies for the $500 credit for other dependents.",
          ),
        ],
        [
          cell("Luca"),
          credit(
            "Credit for other dependents, $500",
            "A qualifying child for the child tax credit must be under 17 at the end of the year. Luca is 17, so only the credit for other dependents applies. The refundable portion is part of the child tax credit, not a separate credit.",
          ),
        ],
      ]),
      p("**Part 3.** Enter the following amounts. Enter whole numbers."),
      grid("credits", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Barnaby Farrow's child tax credit"),
          num(
            4400,
            "Rafe and Posy are both under 17 with valid Social Security numbers and are Barnaby's qualifying children, and Barnaby has a valid Social Security number himself: 2 × $2,200 = $4,400. His $96,000 AGI is below the $200,000 threshold, so there is no phase-out.",
          ),
        ],
        [
          cell("Marco and Beatriz Quintero's total child tax credit and credit for other dependents, after the phase-out"),
          num(
            2550,
            "Before the phase-out: $2,200 + $500 + $500 = $3,200. MAGI exceeds $400,000 by $12,500, which counts as 13 increments of $1,000 because a fraction counts as a whole one: 13 × $50 = $650. Credit: $3,200 - $650 = $2,550.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00067",
    title: "Additional Medicare Tax, the net investment income tax and the 110% estimated tax safe harbor",
    blueprint: "IV-F",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/other-individual-taxes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "earnings",
        "Wage and Business Income",
        p("**Soren and Ottilie Nyberg, 2026 (married filing jointly)**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Soren: wages and Medicare wages from Halberg Robotics, Inc. (Form W-2, boxes 1 and 5)", "215,000"],
            ["Soren: Medicare tax withheld (Form W-2, box 6)", "3,252.50"],
            ["Ottilie: net profit from her architecture practice (Schedule C)", "60,000"],
            ["Ottilie: net earnings from self-employment (92.35% of net profit)", "55,410"],
            ["Ottilie: self-employment tax (Schedule SE)", "8,478"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        p(
          "Halberg Robotics withholds Medicare tax at 1.45% on all wages and Additional Medicare Tax at 0.9% on wages over $200,000 paid to an employee in the calendar year, as the law requires.",
        ),
      ),
      exhibit(
        "investments",
        "Investment Income",
        p("**Nyberg household: investment and rental income, 2026**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Interest on bank deposits and corporate bonds", "3,880"],
            ["Interest on municipal bonds", "3,500"],
            ["Qualified dividends", "9,000"],
            ["Long-term capital gain on the sale of mutual fund shares", "22,000"],
            ["Net rental income from a duplex (Schedule E)", "11,000"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        ul(
          "The couple hired a management company to run the duplex and do not materially participate in it. Neither spouse is a real estate professional.",
          "They had no investment expenses and no investment interest.",
          "Their adjusted gross income for 2026 is $316,641, and they have no foreign income to add back in computing modified adjusted gross income.",
        ),
      ),
      exhibit(
        "planning",
        "2027 Planning Notes",
        p("**Notes from the February 2027 planning meeting**"),
        ul(
          "The completed 2026 Form 1040 shows total tax of $58,400, including the self-employment tax, Additional Medicare Tax and net investment income tax. The couple filed it on time.",
          "For 2027, the couple projects total tax of $76,000, because Ottilie expects a large new contract.",
          "Halberg Robotics expects to withhold $30,000 of federal income tax from Soren's 2027 wages, spread evenly over the year.",
          "The couple wants to pay the smallest estimated tax that avoids any penalty for underpaying 2027 estimated tax, in four equal installments.",
          "Ottilie plans to open a solo 401(k) plan in 2027.",
        ),
      ),
    ],
    body: [
      p(
        "Soren and Ottilie Nyberg have asked your firm to check the other taxes on their 2026 joint return and to plan their 2027 estimated tax payments. For 2026, the Additional Medicare Tax and the net investment income tax thresholds for a joint return are both $250,000.",
      ),
      p(
        "**Part 1.** Enter the following 2026 amounts. Enter whole numbers, rounded to the nearest dollar. If an amount is zero, enter 0.",
      ),
      grid("other-taxes", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Additional Medicare Tax on Soren's wages"),
          num(
            0,
            "On a joint return the 0.9% tax applies to the couple's combined wages over $250,000. Soren's $215,000 is the only wage income, so no Additional Medicare Tax is due on wages, even though his employer had to withhold on the part over $200,000.",
          ),
        ],
        [
          cell("Additional Medicare Tax on Ottilie's self-employment income"),
          num(
            184,
            "The $250,000 threshold for self-employment income is reduced, but not below zero, by the wages: $250,000 - $215,000 = $35,000. The tax is 0.9% × ($55,410 - $35,000) = 0.9% × $20,410 = $183.69, or $184. It is figured on net earnings from self-employment, not on the $60,000 net profit.",
          ),
        ],
        [
          cell("Additional Medicare Tax withheld that the couple claims as a payment"),
          num(
            135,
            "Box 6 is $3,117.50 of regular Medicare tax (1.45% × $215,000) plus $135 of Additional Medicare Tax withheld on the wages over $200,000: 0.9% × ($215,000 - $200,000) = $135, and $3,252.50 - $3,117.50 = $135. It is claimed as a payment with income tax withheld, even though the tax on wages turned out to be zero, and it offsets part of the $184 due.",
          ),
        ],
        [
          cell("Net investment income"),
          num(
            45880,
            "$3,880 taxable interest + $9,000 qualified dividends + $22,000 capital gain + $11,000 passive rental income = $45,880. Municipal bond interest is excluded from gross income, and Ottilie's business income is earned in an active trade or business, so neither is net investment income.",
          ),
        ],
        [
          cell("Net investment income tax"),
          num(
            1743,
            "The 3.8% tax applies to the lesser of net investment income ($45,880) or MAGI over the threshold ($316,641 - $250,000 = $66,641): 3.8% × $45,880 = $1,743.44, or $1,743.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Select in column B the basis for the smallest required annual payment of 2027 estimated tax, and enter the amounts in the rows that follow. Enter whole numbers.",
      ),
      grid("estimates", [560, 260], [
        [head("Item"), head("Answer")],
        [
          cell("Basis for the required annual payment"),
          pick(
            SAFE_HARBOR,
            "110% of the 2026 tax",
            "The required annual payment is the lesser of 90% of the 2027 tax or 100% of the 2026 tax, but 110% replaces 100% when the prior year's AGI exceeded $150,000 on a joint return. AGI was $316,641, so the choice is between 90% × $76,000 = $68,400 and 110% × $58,400 = $64,240, and the smaller is 110% of the 2026 tax.",
          ),
        ],
        [
          cell("Required annual payment for 2027 ($)"),
          num(
            64240,
            "110% × $58,400 = $64,240, which is less than 90% of the projected 2027 tax ($68,400).",
          ),
        ],
        [
          cell("Estimated tax payment due each quarter ($)"),
          num(
            8560,
            "Withholding counts toward the required annual payment and is treated as paid evenly through the year, unless the taxpayer shows otherwise. The balance is $64,240 - $30,000 = $34,240, so each of the four installments is $34,240 ÷ 4 = $8,560.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00068",
    title: "Book to tax reconciliation: Schedule M-1 adjustments and the corporate charitable deduction with the 1% floor",
    blueprint: "V-A",
    skill: "Analysis",
    reference: "/reg/taxation-of-entities/book-tax-differences",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "trial-balance",
        "Income Statement Accounts",
        p("**Fernmoor Optics, Inc.**\n**Trial balance, income statement accounts, year ended December 31, 2026 (book basis)**"),
        table(
          ["Account", "Debit ($)", "Credit ($)"],
          [
            ["Sales", "", "6,400,000"],
            ["Interest income: municipal bonds", "", "22,000"],
            ["Interest income: corporate bonds", "", "8,000"],
            ["Proceeds of life insurance", "", "300,000"],
            ["Cost of goods sold", "3,900,000", ""],
            ["Salaries and wages", "1,150,000", ""],
            ["Depreciation", "180,000", ""],
            ["Meals with customers", "36,000", ""],
            ["Insurance", "95,000", ""],
            ["Professional fees and other expenses", "61,000", ""],
            ["Charitable contributions", "30,000", ""],
            ["State income tax", "48,000", ""],
            ["Interest expense", "40,000", ""],
            ["Loss on sale of investment securities", "34,000", ""],
            ["Rent", "120,000", ""],
            ["Federal income tax expense", "167,878", ""],
            ["Totals", "5,861,878", "6,730,000"],
          ],
          { widths: [null, 140, 140], align: ["left", "right", "right"] },
        ),
        p("Net income per books: $6,730,000 - $5,861,878 = $868,122."),
      ),
      exhibit(
        "controller",
        "Controller's Notes",
        p("**Notes from Fernmoor's controller on the 2026 accounts**"),
        ol(
          "Insurance includes $14,000 of premiums on key-person life insurance policies on the company's officers, of which Fernmoor is the beneficiary.",
          "The life insurance proceeds were paid to Fernmoor under a key-person policy on a vice president who died in August 2026, while still employed. Before buying the policy in 2019, Fernmoor gave him written notice and obtained his written consent, as the rules for employer-owned life insurance require.",
          "Professional fees and other expenses include a $12,000 fine paid to the state for an air quality violation.",
          "Meals are business meals with customers, with the employee present. None were provided at an entertainment event.",
          "The loss on investment securities is a capital loss. Fernmoor had no capital gains in 2026.",
          "Depreciation for tax purposes is $260,000.",
          "Charitable contributions are cash gifts paid in 2026 to public charities. Fernmoor has no contribution carryovers.",
          "Fernmoor's average annual gross receipts for the three prior years were $6,100,000, below the threshold for the business interest limitation, so all interest expense is deductible.",
          "Fernmoor paid $200,000 of cash dividends to its shareholders in 2026, charged directly to retained earnings.",
        ),
      ),
    ],
    body: [
      p(
        "You are reviewing the 2026 Form 1120 of Fernmoor Optics, Inc., a calendar-year C corporation. Analyze the trial balance and the controller's notes, then complete the reconciliation of book net income to taxable income. Fernmoor has no net operating loss and no dividends received deduction.",
      ),
      p(
        "**Part 1.** Enter in column B the adjustment, if any, that each item in column A requires in reconciling net income per books to taxable income before the charitable contribution deduction. Enter an amount that increases taxable income as a positive number and an amount that decreases it with a leading minus sign, for example -5,000. If no adjustment is needed, enter 0. Enter whole numbers.",
      ),
      grid("m1", [560, 260], [
        [head("Item"), head("Adjustment ($)")],
        [
          cell("Federal income tax expense"),
          num(167878, "Federal income tax is deducted in arriving at book net income but is never deductible for tax, so the whole $167,878 expense, current and deferred, is added back."),
        ],
        [
          cell("Loss on sale of investment securities"),
          num(34000, "A corporation may deduct capital losses only against capital gains. Fernmoor had none, so the $34,000 loss is added back and carried back three years and forward five."),
        ],
        [
          cell("Meals with customers"),
          num(18000, "Business meals are only 50% deductible: 50% × $36,000 = $18,000 is added back."),
        ],
        [
          cell("Insurance"),
          num(14000, "Premiums on life insurance on officers are not deductible when the corporation is the beneficiary, so the $14,000 is added back. The rest of the insurance account is deductible."),
        ],
        [
          cell("Professional fees and other expenses"),
          num(12000, "A fine paid to a government for violating a law is not deductible, so the $12,000 is added back."),
        ],
        [
          cell("State income tax"),
          num(0, "State income taxes are deductible in computing federal taxable income, so book and tax agree. Only federal income tax is added back."),
        ],
        [
          cell("Interest income: municipal bonds"),
          num(-22000, "Municipal bond interest is income on the books but excluded from gross income, so it is subtracted."),
        ],
        [
          cell("Proceeds of life insurance"),
          num(-300000, "Life insurance proceeds received because of the insured's death are excluded from gross income, so the $300,000 is subtracted. The insured was an employee when he died and Fernmoor met the notice and consent requirements for employer-owned policies, so the exclusion is not limited to the premiums paid."),
        ],
        [
          cell("Depreciation"),
          num(-80000, "Tax depreciation of $260,000 exceeds book depreciation of $180,000, so the $80,000 difference is subtracted."),
        ],
      ]),
      p("**Part 2.** Enter the following amounts. Enter whole numbers."),
      grid("taxable-income", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Charitable contribution deduction"),
          num(
            22580,
            "Taxable income before the charitable deduction is $868,122 + $167,878 + $34,000 + $18,000 + $14,000 + $12,000 - $22,000 - $300,000 - $80,000 + $30,000 of book contributions = $742,000. Contributions are allowed only to the extent they exceed 1% of that, $7,420, and up to 10%, $74,200: $30,000 - $7,420 = $22,580.",
          ),
        ],
        [
          cell("Taxable income"),
          num(719420, "$742,000 - $22,580 = $719,420."),
        ],
      ]),
      p("**Part 3.** Select in column B how the $7,420 of contributions disallowed by the 1% floor is treated."),
      grid("floor", [400, 420], [
        [head("Item"), head("Treatment")],
        [
          cell("Contributions disallowed by the 1% floor"),
          pick(
            FLOOR_TREATMENT,
            "Disallowed permanently; never carried to another year",
            "Contributions below the 1% floor carry forward only from a year in which contributions also exceed the 10% limit. Fernmoor's $30,000 is well under $74,200, so the $7,420 is permanently disallowed.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00069",
    title: "S corporation: classifying items, per-share-per-day allocation after a mid-year sale, and the accumulated adjustments account",
    blueprint: "V-C-2",
    skill: "Application",
    reference: "/reg/taxation-of-entities/s-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "shareholders",
        "Shareholder Records",
        p("**Ashgill Kiln Works, Inc.: an S corporation since its formation in 2014, calendar year**"),
        ul(
          "Ashgill has 1,000 shares of one class of stock outstanding.",
          "Until April 30, 2026, Clementine Haverford owned 600 shares and Jonas Penrose owned 400 shares.",
          "On April 30, 2026, Clementine sold 200 of her shares to Kaia Sundqvist for $210,000. Clementine is treated as owning the shares on the day of the sale. The shareholders did not elect to close the books on the date of the sale.",
          "Jonas's 400 shares did not change hands during 2026.",
          "Clementine is Ashgill's president and works full time in the business. Kaia and Jonas are not employees.",
        ),
      ),
      exhibit(
        "income",
        "Income and Expense Summary",
        p("**Ashgill Kiln Works, Inc.: 2026 items (tax basis)**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Gross receipts", "1,480,000"],
            ["Cost of goods sold", "610,000"],
            ["Salaries and wages, including Clementine's $95,000 salary", "385,000"],
            ["Health insurance premiums for Clementine, included in the wages on her Form W-2", "12,000"],
            ["Rent", "60,000"],
            ["Depreciation (MACRS)", "45,000"],
            ["Section 179 expense", "29,200"],
            ["Business meals", "6,000"],
            ["Fine paid to the county for a permit violation", "2,000"],
            ["Charitable contributions (cash)", "8,030"],
            ["Interest income on a savings account", "3,650"],
            ["Qualified dividends", "2,190"],
            ["Long-term capital gain on the sale of stock", "7,300"],
            ["Section 1231 gain on the sale of a kiln", "10,950"],
            ["Interest on municipal bonds", "1,825"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "equity",
        "Equity Accounts",
        p("**Ashgill Kiln Works, Inc.: equity records**"),
        ul(
          "Accumulated adjustments account at January 1, 2026: $120,000.",
          "Ashgill has no accumulated earnings and profits.",
          "Cash distributions to shareholders during 2026, in proportion to their shareholdings: $90,000.",
          "Ashgill's other adjustments account is used to track tax-exempt income.",
        ),
      ),
    ],
    body: [
      p(
        "You are preparing the 2026 Form 1120-S of Ashgill Kiln Works, Inc. and the shareholders' Schedules K-1. Use the exhibits to complete the following.",
      ),
      p(
        "**Part 1.** Select in column B how each item in column A is reported on Form 1120-S. " + ANY_TIMES,
      ),
      grid("classify", [440, 380], [
        [head("Item"), head("Reporting")],
        [
          cell("Health insurance premiums for Clementine"),
          sClass(
            "Ordinary business income (loss)",
            "Premiums an S corporation pays for a more-than-2% shareholder-employee are treated as compensation: included in her W-2 wages and deducted by the corporation in computing ordinary business income. Clementine then may take the self-employed health insurance deduction on her own return.",
          ),
        ],
        [
          cell("Section 1231 gain on the sale of the kiln"),
          sClass(
            "Separately stated on Schedule K",
            "Section 1231 gains and losses are netted at the shareholder level with the shareholder's other §1231 items, so they are separately stated rather than included in ordinary business income. They increase the accumulated adjustments account like any other taxable income.",
          ),
        ],
        [
          cell("The part of business meals that is not deductible"),
          sClass(
            "Nondeductible expense",
            "Only 50% of the $6,000 of meals is deductible in computing ordinary business income. The other $3,000 is a nondeductible expense: reported on Schedule K, line 16c, and a reduction of shareholder basis and the accumulated adjustments account.",
          ),
        ],
      ]),
      p("**Part 2.** Enter the following amounts. Enter whole numbers."),
      grid("allocation", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Ordinary business income"),
          num(
            365000,
            "$1,480,000 - $610,000 - $385,000 - $12,000 premiums - $60,000 - $45,000 - $3,000 deductible meals = $365,000. Section 179 expense, contributions, portfolio income, capital and §1231 gains, the fine and municipal interest are all left out.",
          ),
        ],
        [
          cell("Kaia Sundqvist's share of ordinary business income"),
          num(
            49000,
            "Items are allocated per share, per day. Total share-days are 1,000 × 365 = 365,000, so each share-day carries $365,000 ÷ 365,000 = $1. Kaia held 200 shares from May 1 through December 31, 245 days: 200 × 245 = 49,000 share-days, or $49,000.",
          ),
        ],
        [
          cell("Clementine Haverford's share of ordinary business income"),
          num(
            170000,
            "January 1 through April 30 is 120 days, and she is treated as owning the shares on the day of the sale: 600 × 120 = 72,000 share-days, plus 400 × 245 = 98,000 for the rest of the year, a total of 170,000 share-days, or $170,000.",
          ),
        ],
        [
          cell("Kaia Sundqvist's share of the long-term capital gain"),
          num(
            980,
            "Separately stated items are allocated the same way: $7,300 × 49,000 ÷ 365,000 = $980.",
          ),
        ],
        [
          cell("Accumulated adjustments account at December 31, 2026"),
          num(
            376860,
            "$120,000 + $365,000 ordinary income + $3,650 interest + $2,190 dividends + $7,300 capital gain + $10,950 §1231 gain - $29,200 §179 - $8,030 contributions - $3,000 meals - $2,000 fine = $466,860, less $90,000 of distributions = $376,860. Municipal interest goes to the other adjustments account, not the AAA.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00070",
    title: "Partnership: reviewing a draft Form 1065 for guaranteed payments, separately stated items and self-employment earnings",
    blueprint: "V-D-1",
    skill: "Analysis",
    reference: "/reg/taxation-of-entities/general-partnership",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Partnership Agreement Excerpts",
        p("**Hollowstone Surveying LP: limited partnership agreement, as amended January 1, 2026**"),
        ol(
          "**Partners.** Hana Brekke, general partner, 45%. Stefan Vrabel, general partner, 45%. Lorna Abernethy, limited partner, 10%. Profits and losses are shared in these percentages.",
          "**Services.** Hana and Stefan work full time in the business. For their services, the partnership pays Hana $72,000 and Stefan $48,000 a year, whether or not it has income.",
          "**Health insurance.** The partnership pays the premiums on Hana's health insurance policy, $14,000 for 2026, whether or not it has income.",
          "**Return on capital.** Lorna takes no part in managing the business. Each year the partnership pays her 6% of her $100,000 capital contribution, whether or not it has income.",
          "**Distributions.** The general partners decide the amount and timing of distributions of profits.",
        ),
      ),
      exhibit(
        "ledger",
        "General Ledger Summary",
        p("**Hollowstone Surveying LP: 2026 accounts (tax basis)**"),
        table(
          ["Account", "Amount ($)"],
          [
            ["Gross receipts from surveying services", "1,240,000"],
            ["Interest income on a business savings account", "3,200"],
            ["Long-term capital gain on the sale of stock held as an investment", "9,000"],
            ["Loss on the sale of a survey truck used in the business for four years", "(4,000)"],
            ["Wages paid to employees", "410,000"],
            ["Payments to Hana and Stefan for services", "120,000"],
            ["Health insurance premium paid for Hana", "14,000"],
            ["Payment to Lorna under the return-on-capital clause", "6,000"],
            ["Rent", "66,000"],
            ["Depreciation (MACRS)", "38,000"],
            ["Business meals with clients", "8,000"],
            ["Fine paid to the state for an expired license", "2,500"],
            ["Charitable contribution (cash) to a public charity", "5,000"],
            ["Distributions of profits to partners", "150,000"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        p("The partnership has 11 employees. Its average annual gross receipts are below the threshold for the business interest limitation, and it has no interest expense."),
      ),
      exhibit(
        "draft",
        "Draft Form 1065 Summary",
        p("**Draft 2026 Form 1065 and Schedule K-1, prepared by staff accountant Teodor Wrayburn**"),
        table(
          ["Line", "Draft ($)"],
          [
            ["Page 1, line 7: Other income (interest and capital gain)", "12,200"],
            ["Page 1, line 10: Guaranteed payments to partners", "120,000"],
            ["Page 1, line 19: Employee benefit programs (Hana's health insurance)", "14,000"],
            ["Page 1, line 21: Other deductions (meals, fine, contribution and truck loss)", "19,500"],
            ["Page 1, line 23: Ordinary business income", "584,700"],
            ["Schedule K, line 4a: Guaranteed payments for services", "120,000"],
            ["Schedule K, line 4b: Guaranteed payments for capital", "0"],
            ["Schedule K, line 13a: Cash contributions", "0"],
            ["Schedule K, line 14a: Net earnings (loss) from self-employment", "704,700"],
            ["Schedule K, line 18c: Nondeductible expenses", "0"],
            ["Schedule K, line 19a: Distributions of cash", "156,000"],
            ["Hana Brekke's Schedule K-1, box 1: Ordinary business income", "263,115"],
            ["Hana Brekke's Schedule K-1, box 14A: Net earnings from self-employment", "335,115"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        p("**Software diagnostics**"),
        ul(
          "Warning: Schedule K, line 19a ($156,000) does not agree with the general ledger account for distributions ($150,000). Preparer's note: \"The $6,000 paid to Lorna is a distribution of her capital, so I added it.\"",
          "Informational: Schedule K, line 14a includes amounts for a partner coded as a limited partner. Preparer's note: \"Lorna's share is self-employment income because the partnership's business is surveying.\"",
          "Informational: Total receipts exceed $250,000, so Schedules L, M-1 and M-2 must be completed.",
        ),
      ),
    ],
    body: [
      p(
        "You are the senior on the 2026 Form 1065 engagement for Hollowstone Surveying LP, a calendar-year limited partnership. Review the staff accountant's draft against the partnership agreement and the general ledger, and enter the correct amount for each line below.",
      ),
      p("Enter whole numbers. If an amount is zero, enter 0."),
      grid("form-1065", [560, 260], [
        [head("Line"), head("Correct amount ($)")],
        [
          cell("Page 1, line 23: Ordinary business income"),
          num(
            582000,
            "$1,240,000 - $410,000 wages - $120,000 and $14,000 guaranteed payments for services - $6,000 guaranteed payment for capital - $66,000 rent - $38,000 depreciation - $4,000 deductible meals (50% of $8,000) = $582,000. Interest, capital gain, the §1231 truck loss and the contribution are separately stated, and the fine is not deductible.",
          ),
        ],
        [
          cell("Schedule K, line 4a: Guaranteed payments for services"),
          num(
            134000,
            "Payments for services fixed without regard to income are guaranteed payments: $72,000 + $48,000 = $120,000. Health insurance premiums a partnership pays for a partner are also guaranteed payments for services, not an employee benefit: $120,000 + $14,000 = $134,000.",
          ),
        ],
        [
          cell("Schedule K, line 4b: Guaranteed payments for capital"),
          num(
            6000,
            "A payment for the use of capital fixed without regard to the partnership's income, 6% × $100,000 = $6,000, is a guaranteed payment for capital. It is deductible and income to Lorna, not a distribution.",
          ),
        ],
        [
          cell("Schedule K, line 13a: Cash contributions"),
          num(5000, "A partnership may not deduct charitable contributions. The $5,000 passes through to the partners as a separately stated item, which each may deduct as an itemized deduction."),
        ],
        [
          cell("Schedule K, line 14a: Net earnings (loss) from self-employment"),
          num(
            657800,
            "General partners' shares of ordinary business income, 90% × $582,000 = $523,800, plus guaranteed payments for services, $134,000 = $657,800. A limited partner's share of income is not self-employment income, and her guaranteed payment for capital is not a payment for services.",
          ),
        ],
        [
          cell("Schedule K, line 18c: Nondeductible expenses"),
          num(6500, "The nondeductible half of meals, $4,000, plus the $2,500 fine = $6,500. They reduce the partners' bases."),
        ],
        [
          cell("Schedule K, line 19a: Distributions of cash"),
          num(150000, "Only the $150,000 of profit distributions. Lorna's $6,000 is a guaranteed payment, so adding it to distributions is wrong."),
        ],
        [
          cell("Hana Brekke's Schedule K-1, box 1: Ordinary business income"),
          num(261900, "45% × $582,000 = $261,900. Her guaranteed payments are reported separately in box 4a."),
        ],
        [
          cell("Hana Brekke's Schedule K-1, box 14A: Net earnings from self-employment"),
          num(
            347900,
            "Her share of ordinary business income, $261,900, plus her guaranteed payments for services, $72,000 + $14,000 = $86,000: $261,900 + $86,000 = $347,900.",
          ),
        ],
      ]),
    ],
  },
];
