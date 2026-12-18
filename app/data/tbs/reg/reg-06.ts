import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  decimals,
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

/* ---- TBS-REG-00051 ------------------------------------------------------- */

const REGULATORS = [
  "State M Board of Accountancy",
  "State N Board of Accountancy",
  "Both the State M and State N boards",
  "AICPA",
  "State M Society of CPAs",
  "IRS Office of Professional Responsibility",
  "SEC",
  "PCAOB",
  "National Association of State Boards of Accountancy",
  "None of these bodies",
];
const regulator = picker(REGULATORS);

/* ---- TBS-REG-00052 ------------------------------------------------------- */

const SUSTAINED = [
  "Deduction allowed in full; no adjustment",
  "Deduction allowed in part, based on a reasonable estimate",
  "Deduction allowed in part, up to the $5,000 appraisal threshold",
  "Deduction disallowed; 20% penalty applies",
  "Deduction disallowed; no penalty",
  "Deduction disallowed; 75% civil fraud penalty applies",
];
const sustained = picker(SUSTAINED);

/* ---- TBS-REG-00053 ------------------------------------------------------- */

const WORKER = [
  "Employee: withhold income tax and FICA; Form W-2",
  "Statutory employee: withhold income tax and FICA; Form W-2",
  "Statutory employee: withhold FICA but not income tax; Form W-2",
  "Independent contractor: no withholding; Form 1099-NEC",
  "Independent contractor: no withholding; no Form 1099-NEC required",
  "Statutory nonemployee: no withholding; Form 1099-NEC",
  "Statutory nonemployee: no withholding; no Form 1099-NEC is required",
];
const worker = picker(WORKER);

const FCPA = [
  "Violates the anti-bribery provisions",
  "Permitted: a facilitating payment for routine governmental action",
  "Outside the anti-bribery provisions: the recipient is not a foreign official",
  "Outside the anti-bribery provisions: the payment was made by a foreign sales agent",
  "Defense: lawful under the written laws of the foreign country",
  "Defense: reasonable and bona fide promotional expenditure",
];
const fcpa = picker(FCPA);

/* ---- TBS-REG-00056 ------------------------------------------------------- */

const WHERE = [
  "Schedule E, Part II",
  "Schedule B, with taxable interest and dividends",
  "Schedule D",
  "Schedule A",
  "Form 4562, then Schedule E",
  "Form 1040, line 2a, as tax-exempt interest",
  "Not reported as income",
];
const where = picker(WHERE);

/* ---- TBS-REG-00058 ------------------------------------------------------- */

const NEXUS = [
  "Not taxable: protected by P.L. 86-272",
  "Taxable: in-state activities go beyond soliciting orders",
  "Taxable: orders are filled from inside the state",
  "Taxable: P.L. 86-272 does not cover what is sold",
  "Not taxable: sales are below the state's economic nexus threshold",
];
const nexus = picker(NEXUS);

/* ---- TBS-REG-00059 ------------------------------------------------------- */

const CLASSIFICATION = [
  "Disregarded entity; reported on the owner's Form 1040, Schedule C",
  "Disregarded entity; reported on the owner's Form 1040, Schedule E, Part I",
  "Disregarded entity; reported on the owner's Form 1120",
  "Disregarded entity; reported on the owner's Form 1120-S",
  "Partnership; files Form 1065",
  "C corporation; files Form 1120",
  "S corporation; files Form 1120-S",
];
const classified = picker(CLASSIFICATION);

/* ---- TBS-REG-00060 ------------------------------------------------------- */

const EXEMPT_TYPE = [
  "Section 501(c)(3) public charity",
  "Section 501(c)(3) private foundation",
  "Section 501(c)(4) social welfare organization",
  "Section 501(c)(5) labor or agricultural organization",
  "Section 501(c)(6) business league",
  "Section 501(c)(7) social club",
  "Section 527 political organization",
];
const exemptType = picker(EXEMPT_TYPE);

const RETURN_990 = ["Form 990-N", "Form 990-EZ", "Form 990", "Form 990-PF", "Form 990-T", "Form 1120-POL", "Not required"];
const return990 = picker(RETURN_990);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-REG-00051",
    title: "Licensing and disciplinary systems: which body can sanction a CPA",
    blueprint: "I-B",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/licensing-and-disciplinary-systems",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "matters-log",
        "Regulatory Matters Log",
        p("**Hollis & Varga LLP**\n**Regulatory matters log: open items**\nPrepared by the Office of General Counsel, November 30, 2026"),
        table(
          ["No.", "Person", "Matter"],
          [
            [
              "1",
              "Lena Park, tax manager",
              "Convicted in federal district court in September 2026 of willfully filing a false personal income tax return for 2022, a felony. Lena signs returns and represents firm clients in IRS examinations. Sentencing is set for January 2027.",
            ],
            [
              "2",
              "Tomas Reyes, audit senior manager",
              "In 2026 performed a review engagement for Cedar Point Marine, Inc., a nonissuer whose home office is in State N, under State N's practice privilege. Cedar Point's lender has complained to the State N board that the engagement was grossly negligent.",
            ],
            [
              "3",
              "Ana Cho, audit partner",
              "Engagement partner on the 2025 audit of Harlow Industries, Inc., an issuer. The PCAOB's inspection found that the firm did not obtain sufficient evidence for Harlow's revenue, and the SEC's enforcement staff have opened an investigation of the audit. The audit fee was $1,400,000.",
            ],
            [
              "4",
              "Owen Kraft, senior associate",
              "Passed the last section of the CPA Exam in October 2025 but will not complete the experience State M requires until mid-2027. His website, LinkedIn profile and business cards read \"Owen Kraft, CPA.\"",
            ],
            [
              "5",
              "Priya Natarajan, tax senior",
              "Completed 52 of the 80 CPE hours State M required for the two-year reporting period ended December 31, 2025, and has not made up the shortfall. Her license is up for renewal.",
            ],
            [
              "6",
              "Kenji Mori, audit manager",
              "The AICPA's Professional Ethics Division has found that Kenji violated the independence rule of the AICPA Code of Professional Conduct on a nonissuer audit and has referred the matter for a hearing that may expel him.",
            ],
          ],
          { widths: [50, 190, null], align: ["left", "left", "left"] },
        ),
      ),
      exhibit(
        "licensing-records",
        "Licensing and Membership Records",
        p("**Hollis & Varga LLP**\n**Licenses and memberships of the people in the matters log**"),
        table(
          ["Person", "CPA license", "Principal place of business", "AICPA member", "State M Society of CPAs member"],
          [
            ["Lena Park", "State M", "State M", "Yes", "Yes"],
            ["Tomas Reyes", "State M", "State M", "Yes", "No"],
            ["Ana Cho", "State M", "State M", "Yes", "Yes"],
            ["Owen Kraft", "None", "State M", "No", "No"],
            ["Priya Natarajan", "State M", "State M", "No", "Yes"],
            ["Kenji Mori", "State M", "State M", "Yes", "No"],
          ],
          { align: ["left", "left", "left", "left", "left"] },
        ),
        p(
          "Hollis & Varga LLP holds a State M firm permit, is registered with the PCAOB, and audits three issuers and about forty nonissuers. All of its offices are in State M. States M and N have both adopted accountancy laws based on the Uniform Accountancy Act, including its practice privilege (mobility) provisions, and Tomas Reyes meets State N's conditions for the privilege. The firm's most recent peer review, a system review in 2025, was rated pass.",
        ),
      ),
      exhibit(
        "partner-email",
        "Email from Managing Partner",
        fields(
          ["From:", "Dana Hollis, Managing Partner"],
          ["To:", "Tax senior"],
          ["Sent:", "December 2, 2026"],
          ["Subject:", "Who can do what?"],
        ),
        p(
          "Before Thursday's partners' meeting, I want a clear picture of which regulator can take each of the actions our lawyers have mentioned. Please also answer two questions people have asked me:",
        ),
        ul(
          "Ana has agreed to move to State N next spring to open our first office there, and that office will be her principal place of business. She asked whether her State M license and the practice privilege are enough for her to keep practicing as a CPA once she moves.",
          "Kenji wants to know what an AICPA expulsion would do to his State M license.",
        ),
        p("Dana"),
      ),
    ],
    body: [
      p(
        "You are a tax senior at Hollis & Varga LLP, a CPA firm. The firm's general counsel keeps a log of regulatory matters involving its people, and the managing partner has asked you to sort out which body has the power to take each action under discussion. The facts are in the exhibits.",
      ),
      p(
        "**Part 1.** For each action in column A, select in column B the body or bodies with the authority to take it. " +
          ANY_TIMES,
      ),
      grid("actions", [470, 350], [
        [head("Action"), head("Body with authority")],
        [
          cell("Revoke Lena Park's CPA license because of her felony conviction"),
          regulator(
            "State M Board of Accountancy",
            "Only the board that issued a license can suspend or revoke it, and Lena is licensed only in State M. Conviction of a felony, or of a crime involving dishonesty, is a ground for discipline after notice and a hearing. The AICPA and the State M Society can end her memberships but cannot touch her license.",
          ),
        ],
        [
          cell("Disbar Lena Park from practice before the IRS"),
          regulator(
            "IRS Office of Professional Responsibility",
            "Circular 230 governs everyone who practices before the IRS, and its sanctions, from censure to suspension or disbarment, are imposed through the IRS Office of Professional Responsibility. A conviction for a criminal offense under the federal tax laws is disreputable conduct under Circular 230. No state board or professional association administers Circular 230.",
          ),
        ],
        [
          cell("Discipline Tomas Reyes for the Cedar Point Marine review engagement"),
          regulator(
            "Both the State M and State N boards",
            "A CPA who serves a client in another state under the practice privilege consents to the jurisdiction of that state's board, so the State N board may act on the lender's complaint. The State M board, which issued his license, may also discipline him for gross negligence in performing professional services. He answers to both.",
          ),
        ],
        [
          cell("Bar Ana Cho from appearing or practicing before the SEC"),
          regulator(
            "SEC",
            "Under Rule 102(e) of its Rules of Practice, the SEC may suspend or bar an accountant from practicing before it, which includes auditing an issuer's financial statements. The PCAOB regulates registered firms and their audits, but the privilege of practicing before the SEC is the SEC's to deny.",
          ),
        ],
        [
          cell("Revoke Hollis & Varga's registration to audit issuers"),
          regulator(
            "PCAOB",
            "A firm that audits issuers must register with the PCAOB, which inspects registered firms, sets the auditing standards for public company audits, and can sanction a firm up to revoking its registration. The State M board controls the firm's state permit, not its PCAOB registration.",
          ),
        ],
        [
          cell("Ask a court to stop Owen Kraft from using the CPA title"),
          regulator(
            "State M Board of Accountancy",
            "Only a licensee may use the title \"CPA\"; passing the exam is not enough. A board can enforce that limit even against a person it never licensed, for example by asking a court for an injunction. Choosing \"None of these bodies\" because Owen holds no license misses that power.",
          ),
        ],
        [
          cell("Refuse to renew Priya Natarajan's license until she completes the missing CPE"),
          regulator(
            "State M Board of Accountancy",
            "The board that licenses a CPA sets the CPE requirement and renews the license, so it can decline to renew, or suspend, a license for a CPE shortfall. Priya's membership in the State M Society, and her not belonging to the AICPA, change nothing: the board's rules bind every licensee.",
          ),
        ],
        [
          cell("Expel Kenji Mori from membership because of the independence violation"),
          regulator(
            "AICPA",
            "The AICPA's Code of Professional Conduct binds only its members, and the AICPA enforces it with sanctions up to expulsion from membership. Kenji is an AICPA member. He does not belong to the State M Society, so the society has no membership to take away.",
          ),
        ],
      ]),
      p("**Part 2.** For each question in column A, select the best answer in column B."),
      grid("questions", [330, 490], [
        [head("Question"), head("Answer")],
        [
          cell("What must Ana Cho do to keep practicing as a CPA after she moves to State N?"),
          pick(
            [
              "Nothing more: the practice privilege lets her keep practicing in State N on her State M license",
              "Obtain a State N license, usually by reciprocity, without retaking the CPA Exam",
              "Pass the CPA Exam again under State N's rules",
              "Give the State N board notice and pay a fee to use the practice privilege",
            ],
            "Obtain a State N license, usually by reciprocity, without retaking the CPA Exam",
            "The practice privilege covers practice in states other than the one where the CPA's principal place of business is. Once Ana's principal place of business is in State N, the privilege no longer covers her there, so she needs a State N license. Boards grant one by reciprocity, on the strength of the license she holds, without a new exam. Under the UAA approach, the privilege itself requires no notice or fee.",
          ),
        ],
        [
          cell("What would an AICPA expulsion do to Kenji Mori's State M license?"),
          pick(
            [
              "The license would be revoked automatically",
              "The license would be suspended until the AICPA readmits him",
              "The license would continue, but the State M board could open its own investigation",
              "The license would continue, and the State M board could not consider the expulsion in any proceeding",
            ],
            "The license would continue, but the State M board could open its own investigation",
            "The AICPA is a voluntary association and has no power over a license. Kenji's license stands unless the State M board acts, but the expulsion may lead the board to investigate and, after notice and a hearing, discipline him under its own rules.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00052",
    title: "Substantiation, Form 8275 disclosure and the period for assessment",
    blueprint: "I-C-2",
    skill: "Application",
    reference: "/reg/ethics-and-federal-tax-procedures/federal-tax-procedures",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agent-report",
        "Revenue Agent's Proposed Adjustments",
        fields(
          ["Taxpayer:", "Odile Marchetti"],
          ["Return examined:", "2024 Form 1040"],
          ["Date:", "December 4, 2026"],
        ),
        table(
          ["No.", "Item", "Amount disallowed", "Tax effect", "Agent's note"],
          [
            [
              "1",
              "Car and truck expenses, Schedule C",
              "$9,600",
              "$2,765",
              "No mileage log or other record of business use. The deduction rests on Odile's estimate that her car was used 85% for business. A Form 8275 attached to the return explains that the percentage was estimated.",
            ],
            [
              "2",
              "Cash contributions to St. Anselm Church, Schedule A",
              "1,800",
              "432",
              "Twelve checks of $150, one each month. Canceled checks provided; no written acknowledgment from the church.",
            ],
            [
              "3",
              "Cash contribution to Eastside Food Bank, Schedule A",
              "2,000",
              "480",
              "One check dated December 18, 2024. Canceled check provided; no written acknowledgment from the food bank.",
            ],
            [
              "4",
              "Antique armoire given to Hearth House Thrift, a public charity, Schedule A",
              "6,800",
              "1,630",
              "The value is Odile's own estimate. No appraisal was obtained.",
            ],
            [
              "5",
              "Legal settlement paid to a former client, Schedule C",
              "12,000",
              "3,840",
              "Disclosed on Form 8275. The position has a reasonable basis but not substantial authority.",
            ],
            ["", "**Total**", "**$32,200**", "**$9,147**", ""],
          ],
          { widths: [45, 190, 105, 85, null], align: ["left", "left", "right", "right", "left"] },
        ),
        p(
          "**Penalty.** The agent proposes the 20% accuracy-related penalty under §6662 on the underpayment from all five adjustments. The agent found no negligence in the settlement deduction (item 5), and none of the items is a tax shelter or a reportable transaction.",
        ),
      ),
      exhibit(
        "filing-history",
        "Return Filing History",
        p("**Odile Marchetti: federal income tax returns**"),
        table(
          ["Tax year", "Due date", "Extension", "Date filed", "Notes"],
          [
            ["2021", "April 18, 2022", "None", "Not filed", "Odile had $38,000 of net profit from her design business."],
            [
              "2023",
              "April 15, 2024",
              "None",
              "February 26, 2024",
              "Reported gross receipts of $240,000 and interest income of $4,000. A $70,000 retainer received in December 2023 was not included in income; a statement attached to the return described the retainer, gave its amount, and explained that Odile treated it as a customer deposit.",
            ],
            [
              "2024",
              "April 15, 2025",
              "To October 15, 2025",
              "October 6, 2025",
              "Under examination. The agent proposes no change to the income reported.",
            ],
            ["2025", "April 15, 2026", "None", "June 11, 2026", "Filed late; the balance due was paid with the return."],
          ],
          { widths: [70, 115, 120, 130, null], align: ["left", "left", "left", "left", "left"] },
        ),
        p(
          "None of the returns was fraudulent, and Odile has not signed any agreement extending the time to assess tax for any year.",
        ),
      ),
      exhibit(
        "client-email",
        "Email from Odile Marchetti",
        fields(
          ["From:", "Odile Marchetti"],
          ["To:", "Tax senior"],
          ["Sent:", "December 8, 2026"],
          ["Subject:", "The IRS audit"],
        ),
        p(
          "I'm upset about the agent's report. I give $150 to St. Anselm every month by check and have for years, and the food bank gift was real too; I just never asked anyone for a letter. The armoire was worth every bit of $6,800. I'm a designer, and I know furniture.",
        ),
        p(
          "My old preparer told me that attaching Form 8275 protects anything it describes, so I shouldn't owe a penalty on the car or the settlement. I've decided not to fight the settlement adjustment itself. I really did use the car mostly for client visits.",
        ),
        p(
          "The agent also asked whether I filed for 2021 (I didn't; it was a hectic year) and about the December 2023 retainer. How long can the IRS keep coming after me for each year? I'm also thinking of moving my business into an LLC next year, if that matters.",
        ),
        p("Odile"),
      ),
    ],
    body: [
      p(
        "Your firm has just been engaged to represent Odile Marchetti, a calendar-year individual who runs an interior design business as a sole proprietor and itemizes her deductions, in the IRS's examination of her 2024 return. Odile has no reasonable cause defense for any item. Today is December 10, 2026. The facts are in the exhibits.",
      ),
      p(
        "**Part 1.** For each adjustment in column A, select in column B the result that should be sustained. " +
          ANY_TIMES,
      ),
      grid("adjustments", [430, 390], [
        [head("Adjustment"), head("Result")],
        [
          cell("1. Car and truck expenses, $9,600"),
          sustained(
            "Deduction disallowed; 20% penalty applies",
            "A car is listed property, and §274(d) requires adequate records or sufficient evidence of its business use; an estimate is not enough, so none of the deduction survives. Failing to keep records is negligence, and disclosure on Form 8275 does not protect an item the taxpayer failed to substantiate or keep records for, so the penalty applies despite the attached form.",
          ),
        ],
        [
          cell("2. Cash contributions to St. Anselm Church, $1,800"),
          sustained(
            "Deduction allowed in full; no adjustment",
            "A contemporaneous written acknowledgment is required for a single contribution of $250 or more. Each $150 monthly check is a separate contribution under $250, and a canceled check is a bank record that substantiates a cash gift of that size, so the deduction stands even though the year's total is $1,800.",
          ),
        ],
        [
          cell("3. Cash contribution to Eastside Food Bank, $2,000"),
          sustained(
            "Deduction disallowed; 20% penalty applies",
            "A single gift of $250 or more needs a contemporaneous written acknowledgment from the charity; a canceled check does not meet the requirement. The $2,000 is disallowed, and the failure to substantiate the item properly is negligence, so the penalty applies.",
          ),
        ],
        [
          cell("4. Antique armoire, $6,800"),
          sustained(
            "Deduction disallowed; 20% penalty applies",
            "A noncash gift claimed at more than $5,000, other than publicly traded securities, needs a qualified appraisal. Odile's own estimate is not one, however expert she is, and without it no part of the deduction is allowed, not even the first $5,000. The failure to substantiate draws the penalty.",
          ),
        ],
        [
          cell("5. Legal settlement, $12,000"),
          sustained(
            "Deduction disallowed; no penalty",
            "Odile has conceded the deduction. A position adequately disclosed on Form 8275 that has a reasonable basis is left out of the understatement for the substantial understatement penalty, and the agent found no negligence, so no penalty applies to its $3,840 of tax.",
          ),
        ],
      ]),
      p("**Part 2.** Enter the accuracy-related penalty that should be sustained for 2024. Round to the nearest dollar, and ignore interest."),
      grid("penalty", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Accuracy-related penalty for 2024"),
          num(
            975,
            "20% of the underpayment from the three adjustments that carry the penalty: ($2,765 + $480 + $1,630) × 20% = $4,875 × 20% = $975. The church adjustment falls away, and the disclosed settlement bears no penalty. Penalizing all five adjustments, as the agent proposed, would give $9,147 × 20% = $1,829; trusting the Form 8275 on the car would give $422.",
          ),
        ],
      ]),
      p("**Part 3.** For each return in column A, select in column B the last day on which the IRS may assess additional tax, as the facts stand today."),
      grid("limitations", [300, 520], [
        [head("Return"), head("Last day to assess")],
        [
          cell("2021 Form 1040"),
          pick(
            [
              "April 18, 2025",
              "April 18, 2032",
              "3 years after the IRS prepares a substitute return for her",
              "No limit, because no return has been filed",
            ],
            "No limit, because no return has been filed",
            "When no return is filed, the tax may be assessed at any time; the assessment period starts only when the taxpayer files a return. Adding 3 years to the April 18, 2022 due date gives April 18, 2025, but that period runs only from a filed return. A substitute return the IRS prepares does not start the period either, and 10 years is the period for collecting tax after it is assessed.",
          ),
        ],
        [
          cell("2023 Form 1040"),
          pick(
            ["February 26, 2027", "April 15, 2027", "April 15, 2030", "No limit, because gross income was omitted"],
            "April 15, 2027",
            "The $70,000 left out is 28.7% of the $244,000 of gross income stated on the return ($240,000 + $4,000), which would bring the 6-year period. But an amount disclosed in a statement attached to the return, in a way that tells the IRS its nature and amount, is not counted as omitted, so the 3-year period applies. A return filed early is treated as filed on its due date, April 15, 2024, so the period ends April 15, 2027.",
          ),
        ],
        [
          cell("2024 Form 1040"),
          pick(["April 15, 2028", "October 6, 2028", "October 15, 2028", "October 6, 2031"], "October 6, 2028", "The adjustments disallow deductions, and overstated deductions are not an omission of gross income, so the 6-year period does not apply. The return was filed after its April 15, 2025 due date, on October 6, 2025, so the 3 years run from that date, not from the due date or the extended due date."),
        ],
        [
          cell("2025 Form 1040"),
          pick(
            ["April 15, 2029", "June 11, 2029", "June 11, 2032", "No limit, because the return was filed late"],
            "June 11, 2029",
            "A late return starts the 3-year period on the day it is actually filed, June 11, 2026. Filing late brings penalties but does not lengthen the period; only a substantial omission of gross income, fraud, a missing return or an agreement does.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00053",
    title: "Worker classification and the anti-bribery provisions of the FCPA",
    blueprint: "II-D",
    skill: "Application",
    reference: "/reg/business-law/government-regulation-of-business",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "workers",
        "Worker Profiles",
        p("**Kestrel Trail Gear, Inc.**\n**People paid in 2026 outside the regular payroll**\nPrepared by the human resources manager, November 20, 2026"),
        table(
          ["Worker", "Work", "Terms and facts", "Paid in 2026"],
          [
            [
              "Marisol Ortega",
              "Warehouse shift supervisor",
              "Signed an \"independent contractor agreement\" in January 2026. Works the 7 a.m. to 3 p.m. shift Kestrel sets, was trained in Kestrel's inventory procedures, uses Kestrel's scanners and forklifts, and is paid $28 an hour. The arrangement has no end date.",
              "$52,000",
            ],
            [
              "Devin Albright",
              "Product photographer",
              "Hired for a one-day catalog shoot in May 2026. Used his own studio and equipment, chose the lighting and shots, and works for many other businesses. Paid a flat fee; this was his only work for Kestrel in 2026.",
              "$1,500",
            ],
            [
              "Harper Quinlan",
              "Software developer",
              "Fixed-fee contract to build an inventory app, delivered in September 2026. Worked from her own office on her own equipment and schedule, paid her own expenses, and has other clients.",
              "$18,000",
            ],
            [
              "Rafael Benitez",
              "Traveling sales representative",
              "Works full time for Kestrel only, visiting outdoor retailers in three states to take orders for Kestrel products, which the retailers resell. Sets his own routes and schedule, and Kestrel does not direct how he sells. Does the work personally, drives his own car, has no other investment in the business, and has worked for Kestrel since 2019. Paid commissions only.",
              "$64,000",
            ],
            [
              "Tanya Brooks",
              "Direct seller",
              "Sells Kestrel cookware at parties in customers' homes. Paid commissions based only on her sales, under a written contract stating that she will not be treated as an employee for federal tax purposes.",
              "$9,400",
            ],
          ],
          { widths: [120, 130, null, 95], align: ["left", "left", "left", "right"] },
        ),
      ),
      exhibit(
        "payments-memo",
        "Internal Audit Memo",
        fields(
          ["To:", "Chief Financial Officer"],
          ["From:", "Internal Audit"],
          ["Date:", "December 1, 2026"],
          ["Subject:", "Payments by the international sales team, 2026"],
        ),
        p(
          "Kestrel Trail Gear, Inc. is a privately held Delaware corporation; none of its securities is registered with the SEC or required to file reports with it. Our review of the international sales team's expense records found the following 2026 payments:",
        ),
        ol(
          "$60 to a customs clerk in Country X to stamp and process, on the day they were presented, the import papers for a shipment of stoves that met every requirement for release.",
          "$25,000 paid through Kestrel's sales agent in Country Y, a citizen of that country, to the procurement director of Petrovia National Energy, an oil company owned and controlled by the government of Country Y, to win a contract to supply 4,000 camp stoves for its field crews. Kestrel's regional manager approved the payment knowing the agent would pass it on.",
          "$8,000 to the purchasing manager of Alpenhaus Outdoor GmbH, a privately owned retail chain in Country Z, to keep Kestrel's products on its shelves.",
          "Economy airfare and three nights' hotel for two engineers of Country W's Ministry of Forests to visit Kestrel's plant in Colorado for a demonstration of its stoves before the ministry decides on a purchase. The trip had no side excursions, no family members and no cash allowances.",
          "$4,000 to an official of Country V's Trade Ministry to award Kestrel one of the few camp-stove import licenses the ministry issues each year, which the official grants at the official's discretion among competing applicants. Kestrel's local counsel says such payments are customary and widely tolerated in Country V, but no written law of Country V permits them.",
        ),
        p("Kestrel's international sales were $3,200,000 in 2026, about 14% of total sales."),
      ),
    ],
    body: [
      p(
        "Kestrel Trail Gear, Inc. designs and sells camping cookware and stoves. It sells to outdoor retailers in the United States, through direct sellers at home parties, and abroad. You are a senior at the CPA firm that prepares Kestrel's tax returns, and the CFO has asked for help with two matters described in the exhibits: workers paid outside the payroll, and payments by the international sales team.",
      ),
      p(
        "**Part 1.** For each worker in column A, select in column B the worker's status for federal employment tax purposes and what Kestrel must do for 2026. For payments made in 2026, Form 1099-NEC is required for nonemployee compensation of $2,000 or more paid to a person in the course of the business. " +
          ANY_TIMES,
      ),
      grid("workers", [260, 560], [
        [head("Worker"), head("Status and Kestrel's obligations")],
        [
          cell("Marisol Ortega"),
          worker(
            "Employee: withhold income tax and FICA; Form W-2",
            "Kestrel controls what she does and how: it sets her shift, trained her in its methods, supplies the equipment, pays by the hour, and the relationship has no end date. Under the common law control test she is an employee, and a contract calling her an independent contractor does not change that. Kestrel must withhold, pay its share of FICA and FUTA, and issue a Form W-2.",
          ),
        ],
        [
          cell("Devin Albright"),
          worker(
            "Independent contractor: no withholding; no Form 1099-NEC required",
            "Devin controls his own methods, uses his own studio and equipment, serves many businesses and was hired for a single job, so he is an independent contractor. His $1,500 is below the $2,000 threshold that applies to payments made after 2025, so no Form 1099-NEC is required.",
          ),
        ],
        [
          cell("Harper Quinlan"),
          worker(
            "Independent contractor: no withholding; Form 1099-NEC",
            "A fixed-fee contract for a defined project, her own office, equipment and schedule, her own expenses and other clients all point to an independent contractor. Kestrel withholds nothing, and because it paid her $18,000, at least $2,000, it reports the payments on Form 1099-NEC.",
          ),
        ],
        [
          cell("Rafael Benitez"),
          worker(
            "Statutory employee: withhold FICA but not income tax; Form W-2",
            "Kestrel does not control how he works, so he is not a common law employee, but a full-time traveling salesperson who takes orders from retailers for goods they resell, works personally, has no substantial investment other than his car, and has a continuing relationship is a statutory employee. Kestrel withholds and pays FICA but not income tax and issues a Form W-2 with the statutory employee box checked.",
          ),
        ],
        [
          cell("Tanya Brooks"),
          worker(
            "Statutory nonemployee: no withholding; Form 1099-NEC",
            "A direct seller of consumer products in homes, paid on her sales rather than her hours, under a written contract saying she will not be treated as an employee, is a statutory nonemployee: self-employed whatever the control test would say. Kestrel withholds nothing and owes no FICA or FUTA, but her $9,400 of commissions is reported on Form 1099-NEC.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each payment in the *Internal Audit Memo*, select in column B how it is treated under the Foreign Corrupt Practices Act (FCPA). " +
          ANY_TIMES,
      ),
      grid("payments", [300, 520], [
        [head("Payment"), head("Treatment under the FCPA")],
        [
          cell("1. $60 to the customs clerk in Country X"),
          fcpa(
            "Permitted: a facilitating payment for routine governmental action",
            "A small payment to speed up a routine, nondiscretionary action the official must take anyway, such as processing papers for a shipment that already qualifies for release, is a facilitating payment, not a bribe. The clerk is a foreign official, but the payment influences no decision whether to award or continue business, so the routine governmental action exception applies.",
          ),
        ],
        [
          cell("2. $25,000 to the procurement director of Petrovia National Energy"),
          fcpa(
            "Violates the anti-bribery provisions",
            "A government-owned and controlled oil company is an instrumentality of the foreign government, so its employees are foreign officials. Paying one to win a contract is a bribe, and Kestrel, a domestic concern, cannot avoid the prohibition by routing the money through a foreign agent when its manager knew the money would be passed on.",
          ),
        ],
        [
          cell("3. $8,000 to the purchasing manager of Alpenhaus Outdoor GmbH"),
          fcpa(
            "Outside the anti-bribery provisions: the recipient is not a foreign official",
            "The anti-bribery provisions reach payments to foreign officials, foreign political parties and candidates. An employee of a privately owned foreign company is none of these, so this commercial kickback falls outside them, though it may violate other laws.",
          ),
        ],
        [
          cell("4. Travel for two engineers of Country W's Ministry of Forests"),
          fcpa(
            "Defense: reasonable and bona fide promotional expenditure",
            "The engineers are foreign officials, but reasonable and bona fide expenditures, such as travel and lodging, directly related to demonstrating products are an affirmative defense. Economy fares, a plant demonstration and no side trips, family members or cash keep the expense within it.",
          ),
        ],
        [
          cell("5. $4,000 to the Trade Ministry official in Country V"),
          fcpa(
            "Violates the anti-bribery provisions",
            "The official decides, with discretion, which competing applicants receive the few licenses, so the payment buys a decision that favors Kestrel over its competitors. That is preferential treatment, not a facilitating payment, which covers only speeding up routine, nondiscretionary actions. The written-law defense requires that the payment be lawful under the foreign country's written laws; custom and tolerance do not count, and here no written law permits it.",
          ),
        ],
      ]),
      p("**Part 3.** Select the best answer."),
      grid("accounting", [330, 490], [
        [head("Question"), head("Answer")],
        [
          cell("Is Kestrel subject to the FCPA's books and records and internal control provisions?"),
          pick(
            [
              "Yes, because they apply to every U.S. company that does business abroad",
              "Yes, because Kestrel made a payment that violates the anti-bribery provisions",
              "No, because they apply only to issuers",
              "No, because they apply only to foreign companies whose shares trade in the United States",
            ],
            "No, because they apply only to issuers",
            "The accounting provisions apply to issuers, companies with securities registered with the SEC or required to file reports with it, whether or not they do business abroad. Kestrel is privately held, so only the anti-bribery provisions apply to it.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00054",
    title: "Rights and duties of owners and managers: reviewing a letter to a shareholder",
    blueprint: "II-E-2",
    skill: "Application",
    reference: "/reg/business-law/business-structures",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "client-email",
        "Email from Teresa Alvarez",
        fields(
          ["From:", "Teresa Alvarez"],
          ["To:", "Marcus Lindqvist, CPA"],
          ["Sent:", "December 1, 2026"],
          ["Subject:", "Juniper Ridge and the orchard"],
        ),
        p(
          "Marcus, I have owned 3% of the shares of Juniper Ridge Foods, Inc. since 2018, and I am a partner in Greer & Alvarez Orchards. I need your help with several things:",
        ),
        ol(
          "The board's 2025 purchase of Copper Creek Bakery has lost about $1,200,000. Can I hold the directors liable?",
          "Lyle Benning, one of our directors, bought the cold-storage building next to our plant through his own company and now rents it to Fresh Valley Produce, our biggest competitor. Was he allowed to do that? If I sue him and win, do I get the money?",
          "On October 12, I wrote to the CEO asking to see the board minutes and accounting records on the Copper Creek purchase, because I think it was mismanaged. He refused, saying I own too few shares.",
          "In June the board declared a dividend of $2 a share, and Juniper Ridge paid every shareholder except me. A clerk deleted my account by mistake, and the company still has not paid.",
          "Tomas Greer, who owns 20% of Juniper Ridge Distribution LLC, signed a three-year contract with Redline Freight in the LLC's name. Is the LLC stuck with it?",
          "Ben Okoye joined our orchard partnership on March 1, 2026. Is he on the hook for the partnership's debts?",
        ),
        p("Thanks. I'm out of the country until January, so a letter is best. Teresa"),
      ),
      exhibit(
        "minutes",
        "Board Minutes (Excerpts)",
        p("**Juniper Ridge Foods, Inc.**\n**Minutes of the board of directors (excerpts)**"),
        p(
          "**April 8 and April 22, 2025.** All five directors present. The board reviewed the due diligence report on Copper Creek Bakery prepared by Harrow Advisory and a valuation by an independent appraisal firm, questioned management and the advisers at both meetings, and confirmed that no director has any interest in Copper Creek or its owners. On April 22 the board approved the purchase, 5 to 0.",
        ),
        p(
          "**May 13, 2025.** All five directors present, including Lyle Benning. The chief operating officer reported that the company urgently needs cold storage near the plant and that the owner of the building at 40 Mill Road, next to the plant, plans to list it for sale in June. The board directed management to prepare an offer.",
        ),
        p(
          "**July 15, 2025.** Management reported that 40 Mill Road was sold on June 30, 2025, to Benning Holdings LLC, a company owned by Lyle Benning, before Juniper Ridge made an offer. Mr. Benning had not told the board of his interest before the purchase.",
        ),
        p("Juniper Ridge Foods, Inc. is incorporated in a state that has adopted the Revised Model Business Corporation Act. It has 42 shareholders."),
      ),
      exhibit(
        "entity-records",
        "Entity Records",
        p("**Juniper Ridge Distribution LLC: operating agreement (excerpt)**"),
        p(
          "**3.1 Management.** The Company is manager-managed. Its managers are Elena Vasquez and Grant Whitfield, who alone may sign contracts for the Company or otherwise bind it.\n**3.2 Members.** Juniper Ridge Foods, Inc. holds 80% of the membership interests and Tomas Greer holds 20%. Tomas Greer is not a manager.",
        ),
        p("**Greer & Alvarez Orchards: partnership facts**"),
        ul(
          "A general partnership governed by the Revised Uniform Partnership Act. The partners are Teresa Alvarez and Hal Greer, and, from March 1, 2026, Ben Okoye, who contributed $50,000 when he was admitted.",
          "The partnership owes First Valley Bank $120,000 on a loan made in May 2024, and Orchard Supply Co. $30,000 for irrigation equipment bought on credit in July 2026.",
          "The partners share profits and losses equally.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm prepares the tax returns of Teresa Alvarez and of the businesses she invests in. She has sent the engagement partner, Marcus Lindqvist, CPA, the questions in the exhibits, and a staff accountant has drafted the letter below. Marcus has asked you to review it against the exhibits before it goes out.",
      ),
      p(REVISE),
      review(
        "letter",
        rfields(
          ["To:", "Teresa Alvarez"],
          ["From:", "Marcus Lindqvist, CPA"],
          ["Date:", "December 14, 2026"],
          ["Subject:", "Your questions about Juniper Ridge and the orchard partnership (DRAFT)"],
        ),
        rp("Dear Teresa:"),
        rp(
          "You asked about your rights as a shareholder of Juniper Ridge Foods, Inc., about Juniper Ridge Distribution LLC, and about Greer & Alvarez Orchards. Our answers follow; please confirm them with your attorney before you act on them.",
        ),
        rp(
          "**The Copper Creek purchase.** ",
          segment(
            "bjr",
            "Because the board reviewed a due diligence report and an independent valuation over two meetings, and no director had an interest in Copper Creek, the business judgment rule protects the directors even though the purchase lost money.",
            [
              "Because the purchase has lost about $1,200,000, the directors breached their duty of care and are personally liable for the loss.",
              "The business judgment rule protects the directors only if the shareholders also voted to approve the purchase, and Juniper Ridge's shareholders never voted on it, so the directors may be held personally liable for the $1,200,000 loss.",
              "Because Juniper Ridge's directors are not paid for their service, they owe the corporation no fiduciary duties.",
            ],
            "original",
            "The business judgment rule protects a decision made in good faith, on an informed basis and without a conflict of interest, even when it turns out badly. The minutes show two meetings, a due diligence report, an independent valuation and no interested director, so a loss alone is no breach. Shareholder approval is not needed for the rule to apply, and unpaid directors owe the same duties.",
          ),
        ),
        rp(
          "**Lyle Benning and 40 Mill Road.** ",
          segment(
            "opportunity",
            "Lyle acted properly, because he bought the building through his own company at a fair price, and the business judgment rule protects his decision.",
            [
              "Lyle likely breached his duty of loyalty: he learned at a board meeting that Juniper Ridge needed the building, and he took the opportunity for himself without first offering it to the corporation.",
              "Lyle likely breached his duty of care, but not his duty of loyalty, because he paid the seller a fair price for the building and Juniper Ridge had not yet made its own offer for the building when he bought it.",
              "Lyle acted properly, because a director may buy any property that is offered for sale to the public.",
            ],
            "Lyle likely breached his duty of loyalty: he learned at a board meeting that Juniper Ridge needed the building, and he took the opportunity for himself without first offering it to the corporation.",
            "The duty of loyalty forbids a director to take for himself a business opportunity that belongs to the corporation. Lyle heard at the May 13 meeting that Juniper Ridge urgently needed cold storage and that the building next door would be sold, then bought it without telling the board. The business judgment rule does not protect a director with a personal interest, and a fair price paid to the seller does not cure taking the opportunity.",
          ),
        ),
        rp(
          "**Your request to see records.** ",
          segment(
            "inspection",
            "Because you own only 3% of the shares, Juniper Ridge may refuse to let you inspect its records.",
            [
              "Because your written request was made in good faith for a proper purpose, investigating possible mismanagement of the Copper Creek purchase, you are entitled to inspect the board minutes and accounting records on that purchase.",
              "You may inspect any of Juniper Ridge's records at any time, without making a request or stating a purpose.",
              "You may inspect the board minutes and accounting records on the Copper Creek purchase only after a court finds that the directors mismanaged it, because suspecting mismanagement is not a proper purpose for a shareholder's inspection demand.",
            ],
            "Because your written request was made in good faith for a proper purpose, investigating possible mismanagement of the Copper Creek purchase, you are entitled to inspect the board minutes and accounting records on that purchase.",
            "A shareholder may inspect corporate records for a proper purpose, and the right does not depend on how many shares she owns. Teresa asked in writing, stated her purpose, and asked only for the records connected with it. Investigating possible mismanagement is a recognized proper purpose, and the right does not wait for proof of wrongdoing, but it is not unconditional either.",
          ),
          " ",
          segment(
            "holding-period",
            "You must also have held your shares for at least six months before you may inspect the records.",
            [
              "You must also obtain the approval of a majority of the board before you may inspect the records.",
              "You must also obtain the consent of shareholders holding a majority of the shares before you may inspect the records.",
            ],
            "delete",
            "Under the RMBCA, the inspection right has no holding period and needs no approval from the board or the other shareholders, which would defeat its purpose of letting a shareholder check on management. The sentence and both versions of it add a condition that does not exist, so it should be removed.",
          ),
        ),
        rp(
          "**A suit against Lyle.** A claim that Lyle harmed Juniper Ridge belongs to the corporation, so you would bring it as a derivative suit. ",
          segment(
            "demand",
            "Before suing, you must make a written demand that the board take suitable action and then wait 90 days, unless the board rejects your demand sooner or waiting would cause irreparable injury to Juniper Ridge.",
            [
              "You may sue at once, without making a demand on the board, because you are a shareholder.",
              "Before suing, you must obtain the written consent of the holders of at least 10% of the shares, then make a written demand that the board take suitable action, and you may sue only if the board rejects your demand.",
            ],
            "original",
            "Under the RMBCA, a shareholder must make a written demand and wait 90 days before filing a derivative suit, unless the corporation rejects the demand sooner or waiting would cause irreparable injury. No other shareholders need consent, and the suit does not depend on the board rejecting the demand. Teresa also meets the requirement of owning shares when the wrong occurred: she has held them since 2018.",
          ),
          " ",
          segment(
            "recovery",
            "If you win, the judgment will be paid to you, because you brought the suit.",
            [
              "If you win, any recovery will be paid to Juniper Ridge, not to you, although the court may order Juniper Ridge to pay your reasonable expenses, including attorney's fees.",
              "If you win, the judgment will be divided among all the shareholders in proportion to their shares.",
              "If you win, you will receive 3% of the judgment, your share of the corporation's loss, and Juniper Ridge will receive the rest after paying your reasonable expenses, including attorney's fees.",
            ],
            "If you win, any recovery will be paid to Juniper Ridge, not to you, although the court may order Juniper Ridge to pay your reasonable expenses, including attorney's fees.",
            "Because the claim belongs to the corporation, a derivative recovery goes to the corporation, and the shareholder benefits only through the value of her shares. If the suit brings the corporation a substantial benefit, the court may order it to pay her reasonable expenses, including attorney's fees.",
          ),
        ),
        rp(
          "**The June dividend.** ",
          segment(
            "dividend",
            "Your claim for the unpaid June dividend must also be brought as a derivative suit, after a demand on the board.",
            [
              "You may sue Juniper Ridge directly for the unpaid June dividend, because the board declared it and the injury is to you personally.",
              "You have no claim for the June dividend, because a shareholder has no right to a dividend, and the board may decide not to pay one to any particular shareholder.",
              "You may recover the June dividend only from the clerk who deleted your account.",
            ],
            "You may sue Juniper Ridge directly for the unpaid June dividend, because the board declared it and the injury is to you personally.",
            "The test is who was injured. Once the board declared the dividend, each shareholder had a right to be paid, and the failure to pay Teresa harmed her alone, so she sues directly, with no demand requirement. A shareholder has no right to a dividend before the board declares one, but this one was declared.",
          ),
        ),
        rp(
          "**Juniper Ridge Distribution LLC.** ",
          segment(
            "llc",
            "The LLC is bound by the contract that Tomas Greer signed with Redline Freight, because every member of an LLC is an agent of the LLC and can bind it in the ordinary course of business.",
            [
              "The LLC is not bound by the Redline Freight contract merely because Tomas Greer signed it: in a manager-managed LLC, a member who is not a manager has no authority to bind the LLC.",
              "The LLC is bound by the Redline Freight contract, because Tomas Greer owns 20% of the LLC.",
              "The LLC is not bound by the Redline Freight contract, and Tomas Greer is personally liable for all of the LLC's debts because he signed it.",
            ],
            "The LLC is not bound by the Redline Freight contract merely because Tomas Greer signed it: in a manager-managed LLC, a member who is not a manager has no authority to bind the LLC.",
            "In a member-managed LLC every member can bind the LLC, but the operating agreement makes this one manager-managed, with Elena Vasquez and Grant Whitfield as its only managers. Tomas is a member, not a manager, so his signature alone does not bind it. Members have limited liability, so signing does not make him liable for all of the LLC's debts.",
          ),
        ),
        rp(
          "**Greer & Alvarez Orchards.** ",
          segment(
            "new-partner",
            "Ben Okoye is personally liable, jointly and severally with you and Hal, for the partnership's 2024 loan from First Valley Bank.",
            [
              "Ben Okoye is not personally liable for the 2024 loan from First Valley Bank, which arose before he joined, although his $50,000 capital contribution may be used to pay it.",
              "Ben Okoye is personally liable for one-third of the 2024 loan from First Valley Bank, or $40,000, his share of partnership losses, even though the loan arose before he joined.",
              "Ben Okoye has no exposure at all to the 2024 loan from First Valley Bank, not even through his capital contribution.",
            ],
            "Ben Okoye is not personally liable for the 2024 loan from First Valley Bank, which arose before he joined, although his $50,000 capital contribution may be used to pay it.",
            "A person admitted to an existing partnership is not personally liable for obligations the partnership incurred before he joined. The loan dates from May 2024 and Ben joined on March 1, 2026, so only his investment in the partnership, the $50,000 he contributed, is at risk for it.",
          ),
          " ",
          segment(
            "later-debt",
            "For the $30,000 owed to Orchard Supply Co. for equipment bought in July 2026, Orchard Supply must generally look first to the partnership's assets; if they are not enough, each partner, including Ben, is personally liable for the full unpaid amount.",
            [
              "For the $30,000 owed to Orchard Supply Co. for equipment bought in July 2026, each partner, including Ben, is personally liable only for one-third, or $10,000, and Orchard Supply may collect that share from each partner without first looking to the partnership's assets.",
              "For the $30,000 owed to Orchard Supply Co., only the partners who approved the purchase are personally liable.",
            ],
            "original",
            "The July 2026 debt arose after Ben was admitted, so he shares the general partners' joint and several liability for it. Under RUPA a creditor generally must pursue the partnership's assets first and may then collect the full balance from any partner, who can seek contribution from the others. Liability is not split by profit shares or limited to partners who approved the purchase.",
          ),
        ),
        rp("Please call me with any questions."),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00055",
    title: "Listed property: business use, passenger automobile limits, ADS and recapture",
    blueprint: "III-B",
    skill: "Application",
    reference: "/reg/property-transactions/cost-recovery-depreciation-and-amortization",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "vehicle-records",
        "Vehicle Records",
        p("**Callaway Landscape Studio**\n**Fixed asset records: vehicles**"),
        table(
          ["", "Vehicle A: sedan", "Vehicle B: sedan", "Vehicle C: sport utility vehicle"],
          [
            ["Bought new and placed in service", "May 20, 2025", "February 9, 2026", "August 3, 2026"],
            ["Cost, including sales tax", "$36,000", "$52,000", "$60,000"],
            ["Gross vehicle weight rating", "4,300 pounds", "4,700 pounds", "7,200 pounds"],
            ["Business use in 2025, from the mileage log", "80%", "Not applicable", "Not applicable"],
            ["Depreciation claimed for 2025", "$16,160", "Not applicable", "Not applicable"],
          ],
          { widths: [null, 150, 150, 170], align: ["left", "right", "right", "right"] },
        ),
        p(
          "For 2025, Wren claimed bonus depreciation on Vehicle A, limited by the first-year cap for passenger automobiles. For 2026, she has not elected out of bonus depreciation for any class of property, makes no Section 179 election, and placed no depreciable property in service other than Vehicles B and C. All three vehicles were bought from unrelated dealers, and Wren pays interest on a loan she used to buy Vehicle C.",
        ),
      ),
      exhibit(
        "mileage-logs",
        "2026 Mileage Logs",
        p("**Wren Callaway: summary of 2026 mileage logs**"),
        table(
          ["Vehicle", "Business miles", "Commuting miles", "Personal miles", "Total miles"],
          [
            ["A", "3,500", "0", "6,500", "10,000"],
            ["B", "12,600", "2,700", "2,700", "18,000"],
            ["C", "4,600", "1,400", "4,000", "10,000"],
          ],
          { align: ["left", "right", "right", "right", "right"] },
        ),
        p(
          "Business miles are trips from the studio to client sites, nurseries and suppliers. Commuting miles are trips between Wren's home and the studio, her regular place of business. Since Vehicle B arrived, Wren's spouse has used Vehicle A for personal errands on most days.",
        ),
      ),
      exhibit(
        "limits",
        "Depreciation Limits and Rates",
        p(
          "**Annual depreciation limits for passenger automobiles** (Rev. Proc. 2025-16 and Rev. Proc. 2026-15). Each limit is for a vehicle used 100% for business; multiply it by the business-use percentage.",
        ),
        table(
          [
            "Year of the recovery period",
            "Placed in service in 2025, bonus claimed",
            "Placed in service in 2025, no bonus",
            "Placed in service in 2026, bonus claimed",
            "Placed in service in 2026, no bonus",
          ],
          [
            ["1st", "$20,200", "$12,200", "$20,300", "$12,300"],
            ["2nd", "19,600", "19,600", "19,800", "19,800"],
            ["3rd", "11,800", "11,800", "11,900", "11,900"],
            ["Each later year", "7,060", "7,060", "7,160", "7,160"],
          ],
          { align: ["left", "right", "right", "right", "right"] },
        ),
        p(
          "A passenger automobile is a four-wheeled vehicle made mainly for use on public streets and rated at 6,000 pounds gross vehicle weight or less. The limits above do not apply to a sport utility vehicle rated above 6,000 pounds, though its Section 179 deduction may not exceed $32,000 for 2026.",
        ),
        p("**Depreciation rates for 5-year property, half-year convention** (automobiles are 5-year property under both systems)"),
        table(
          ["Year", "MACRS (GDS), 200% declining balance", "ADS, straight-line"],
          [
            ["1", "20.00%", "10.00%"],
            ["2", "32.00%", "20.00%"],
            ["3", "19.20%", "20.00%"],
            ["4", "11.52%", "20.00%"],
            ["5", "11.52%", "20.00%"],
            ["6", "5.76%", "10.00%"],
          ],
          { align: ["left", "right", "right"] },
        ),
        p("Bonus depreciation is 100% for property acquired after January 19, 2025."),
      ),
    ],
    body: [
      p(
        "Wren Callaway is a landscape architect who runs her practice as a sole proprietorship, reported on Schedule C. Her studio in town is her regular place of business, and she uses three vehicles in the practice. You are preparing her 2026 return from the exhibits.",
      ),
      p(
        "**Part 1.** For each vehicle, enter in column B its 2026 business-use percentage and in column C its 2026 depreciation deduction. Enter percentages as whole numbers (for example, 55 for 55%) and amounts in whole dollars.",
      ),
      grid("vehicles", [300, 240, 280], [
        [head("Vehicle"), head("Business use (%)"), head("2026 depreciation ($)")],
        [
          cell("Vehicle A: sedan placed in service in 2025"),
          num(
            35,
            "Business miles over total miles: 3,500 ÷ 10,000 = 35%. Errands by Wren's spouse are personal use.",
          ),
          num(
            2520,
            "At 35%, business use is no longer more than 50%, so from 2026 Vehicle A is depreciated under ADS straight-line. 2026 is the second year of its recovery period: $36,000 × 35% × 20% = $2,520, which is below the reduced second-year limit of $19,600 × 35% = $6,860.",
          ),
        ],
        [
          cell("Vehicle B: sedan placed in service in 2026"),
          num(
            70,
            "Commuting between home and a regular place of business is personal, so only the 12,600 miles driven from the studio count: 12,600 ÷ 18,000 = 70%. Counting commuting as business use would give 85%.",
          ),
          num(
            14210,
            "Qualified business use of 70% is more than 50%, so 100% bonus depreciation applies to the business portion: $52,000 × 70% = $36,400. A passenger automobile's deduction is capped, and the cap is multiplied by the business-use percentage: $20,300 × 70% = $14,210, the smaller amount. The rest of the business basis is recovered in later years, subject to the later caps.",
          ),
        ],
        [
          cell("Vehicle C: SUV placed in service in 2026"),
          num(
            46,
            "4,600 ÷ 10,000 = 46%. The 1,400 commuting miles are personal; counting them would give 60% and make the SUV look eligible for bonus depreciation.",
          ),
          num(
            2760,
            "An SUV rated above 6,000 pounds is not a passenger automobile, so the dollar caps do not apply, but it is still listed property. At 46% business use it fails the more-than-50% test, so it gets neither bonus depreciation nor a Section 179 deduction and must use ADS: $60,000 × 46% × 10% = $2,760.",
          ),
        ],
      ]),
      p("**Part 2.** Answer the questions below. Enter amounts in whole dollars."),
      grid("recapture", [420, 400], [
        [head("Question"), head("Answer")],
        [
          cell("Amount Wren must include in her 2026 income because of the change in Vehicle A's business use ($)"),
          num(
            13280,
            "When business use of listed property falls to 50% or less, the depreciation claimed in earlier years in excess of what ADS would have allowed is recaptured. ADS for 2025 would have been $36,000 × 80% × 10% = $2,880, so the excess is $16,160 - $2,880 = $13,280.",
          ),
        ],
        [
          cell("Character of the amount included in income because of Vehicle A"),
          pick(
            [
              "Ordinary income",
              "Section 1231 gain",
              "Long-term capital gain",
              "Not income: it reduces Vehicle A's future depreciation",
            ],
            "Ordinary income",
            "Recaptured excess depreciation is ordinary income in the first year business use is 50% or less, here 2026, reported as other income on Schedule C, where the depreciation was deducted. It is added to the vehicle's basis. No sale has occurred, so it cannot be a §1231 or capital gain.",
          ),
        ],
        [
          cell("Depreciation method Wren must use for Vehicle C"),
          pick(
            [
              "MACRS 200% declining balance with 100% bonus depreciation",
              "MACRS 200% declining balance, without bonus depreciation",
              "ADS straight-line",
              "Section 179 expensing up to $32,000, then MACRS",
            ],
            "ADS straight-line",
            "Listed property used 50% or less in a trade or business must be depreciated under ADS straight-line, with no bonus depreciation and no Section 179 deduction. That the SUV escapes the passenger automobile caps does not take it out of the listed property rules.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00056",
    title: "Reporting a partner's Schedule K-1 on Form 1040: self-employment tax, Section 179 and portfolio items",
    blueprint: "IV-B",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/pass-through-entity-reporting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "k1",
        "Schedule K-1 (Form 1065)",
        p(
          "**Schedule K-1 (Form 1065), 2026**\n**Partnership:** Tallgrass Engineering Partners, a general partnership\n**Partner:** Gideon Marsh, general partner; 40% of profit, loss and capital",
        ),
        table(
          ["Box", "Item", "Amount ($)"],
          [
            ["1", "Ordinary business income (loss)", "96,000"],
            ["4a", "Guaranteed payments for services", "60,000"],
            ["5", "Interest income", "1,832"],
            ["6a", "Ordinary dividends", "2,400"],
            ["6b", "Qualified dividends", "2,000"],
            ["9a", "Net long-term capital gain (loss)", "5,600"],
            ["12", "Section 179 deduction", "14,000"],
            ["13, code A", "Cash contributions (60%)", "3,000"],
            ["14, code A", "Net earnings (loss) from self-employment", "156,000"],
            ["18, code A", "Tax-exempt interest income", "900"],
            ["19, code A", "Distributions: cash and marketable securities", "70,000"],
            ["20, code Z", "Section 199A information", "See statement"],
          ],
          { widths: [100, null, 140], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "instructions",
        "Partner's Instructions (Excerpt)",
        p("**Partner's Instructions for Schedule K-1 (Form 1065): excerpts, paraphrased**"),
        ul(
          "**Box 4a.** Guaranteed payments for services are generally not passive income. Report them in column (k) of Schedule E (Form 1040), line 28.",
          "**Box 12.** Use this amount, with the cost of any other Section 179 property you placed in service, to complete Part I of Form 4562. If the deduction is not a passive activity deduction, report the amount allowed on Form 4562 in column (j) of Schedule E, line 28.",
          "**Box 14, code A.** If you are a general partner, reduce this amount by any Section 179 expense deduction claimed before entering it on Schedule SE (Form 1040).",
          "**Box 19.** Distributions are not income. They reduce the basis of your interest, and they produce gain only to the extent cash distributed exceeds that basis.",
        ),
      ),
      exhibit(
        "meeting-notes",
        "Notes from Client Meeting",
        fields(
          ["Client:", "Gideon Marsh"],
          ["Prepared by:", "Tax senior"],
          ["Date:", "February 18, 2027"],
        ),
        ul(
          "Gideon files as single. He works full time in Tallgrass's business and materially participates in it. Tallgrass is not a publicly traded partnership.",
          "His only income for 2026 is what the K-1 shows. He has no wages and no other business, and his only adjustment to income is the deduction for one-half of self-employment tax.",
          "His basis in his Tallgrass interest was $205,000 at the start of 2026, before any 2026 items.",
          "He placed no Section 179 property in service in 2026 other than through Tallgrass. The 2026 Section 179 limit is $2,560,000, reduced dollar for dollar once property placed in service exceeds $4,090,000.",
          "He will itemize deductions for 2026: state income tax of $7,400 and home mortgage interest of $11,600, plus the contributions from the K-1.",
          "The 2026 Social Security wage base is $184,500.",
          "Gideon may sell part of his interest to a new partner in 2027.",
        ),
      ),
    ],
    body: [
      p(
        "Gideon Marsh is a general partner in Tallgrass Engineering Partners, a calendar-year general partnership that provides engineering services. You are preparing his 2026 Form 1040 from the Schedule K-1 and the other exhibits.",
      ),
      p("**Part 1.** For each K-1 item in column A, select in column B where it is reported on Gideon's 2026 return. " + ANY_TIMES),
      grid("placement", [400, 420], [
        [head("K-1 item"), head("Where reported")],
        [
          cell("Box 9a: net long-term capital gain of $5,600"),
          where(
            "Schedule D",
            "A partnership's capital gains are separately stated so that each partner nets them with his own capital gains and losses and applies the preferential rates. Gideon reports his share on Schedule D.",
          ),
        ],
        [
          cell("Box 12: Section 179 deduction of $14,000"),
          where(
            "Form 4562, then Schedule E",
            "The Section 179 deduction is separately stated because its dollar and business income limits apply again at the partner level. Gideon applies them on Form 4562 and reports the allowed amount on Schedule E, Part II, where it reduces his income from Tallgrass. His business income from Tallgrass, $156,000 before the deduction, easily covers it.",
          ),
        ],
        [
          cell("Box 13: cash contributions of $3,000"),
          where(
            "Schedule A",
            "Charitable contributions pass through separately because each partner's deduction depends on his own AGI. Gideon itemizes, so his share is deducted on Schedule A, subject to the 0.5% floor and the AGI limits.",
          ),
        ],
        [
          cell("Box 18: tax-exempt interest of $900"),
          where(
            "Form 1040, line 2a, as tax-exempt interest",
            "Tax-exempt interest keeps its character when it passes through: it is reported on Form 1040, line 2a, but not taxed, and it increases Gideon's basis in his interest.",
          ),
        ],
        [
          cell("Box 19: distributions of $70,000"),
          where(
            "Not reported as income",
            "A partner is taxed on his share of partnership income whether or not it is distributed. A distribution only reduces basis, and Gideon's $205,000 starting basis is far more than $70,000, so no gain results.",
          ),
        ],
      ]),
      p("**Part 2.** Enter the amounts below. Round each to the nearest dollar."),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Net income from Tallgrass reported on Schedule E, Part II"),
          num(
            142000,
            "Ordinary business income of $96,000 and guaranteed payments of $60,000 are both nonpassive income on Schedule E, and the $14,000 Section 179 deduction is reported there too: $96,000 + $60,000 - $14,000 = $142,000. Interest, dividends and capital gain go to their own schedules.",
          ),
        ],
        [
          cell("Net earnings from self-employment (Schedule SE, after the 92.35% factor)"),
          num(
            131137,
            "A general partner's self-employment income is his share of ordinary business income plus guaranteed payments for services, $156,000 on the K-1, which he reduces by the Section 179 deduction he claims: $156,000 - $14,000 = $142,000. Then $142,000 × 92.35% = $131,137. Interest, dividends and capital gain are never self-employment income.",
          ),
        ],
        [
          cell("Self-employment tax"),
          num(
            20064,
            "Net earnings of $131,137 are below the $184,500 wage base, so the full 15.3% applies: $131,137 × 15.3% = $20,064 (12.4% Social Security, $16,261, plus 2.9% Medicare, $3,803). No additional Medicare tax applies below $200,000.",
          ),
        ],
        [
          cell("Adjusted gross income"),
          num(
            141800,
            "Schedule E income of $142,000, interest of $1,832, ordinary dividends of $2,400 (the qualified dividends are part of them) and the $5,600 capital gain, less one-half of self-employment tax, $10,032: $151,832 - $10,032 = $141,800. Tax-exempt interest and distributions are not included.",
          ),
        ],
        [
          cell("Charitable contribution deduction on Schedule A"),
          num(
            2291,
            "From 2026, itemized charitable deductions are allowed only above 0.5% of AGI: $141,800 × 0.5% = $709, so $3,000 - $709 = $2,291. Cash to public charities is far below the 60%-of-AGI limit.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00057",
    title: "Reviewing draft Forms 1040: the SALT phase-down, grandfathered mortgage debt and standard versus itemized deductions",
    blueprint: "IV-C",
    skill: "Analysis",
    reference: "/reg/taxation-of-individuals/adjustments-and-deductions",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "drafts",
        "Draft Return Summaries",
        p("**2026 Forms 1040: deduction section as drafted by the staff accountant**"),
        table(
          ["Line", "Okafor (joint)", "Silva (single)"],
          [
            ["Adjusted gross income (reviewed; correct)", "$585,000", "$64,000"],
            ["Schedule A: medical and dental expenses", "0", "22,290"],
            ["Schedule A: taxes", "40,400", "6,000"],
            ["Schedule A: interest", "30,000", "5,200"],
            ["Schedule A: gifts to charity", "7,075", "1,500"],
            ["Schedule A: total itemized deductions", "77,475", "34,990"],
            ["Deduction claimed (standard or itemized)", "77,475", "34,990"],
            ["Charitable deduction for taxpayers who do not itemize", "0", "0"],
            ["Taxable income", "507,525", "29,010"],
          ],
          { widths: [null, 150, 150], align: ["left", "right", "right"] },
        ),
        p("**Staff accountant's notes**"),
        ul(
          "Okafor taxes: limited to the 2026 cap of $40,400.",
          "Okafor interest: the mortgage balance is over $750,000, so I prorated: $35,200 × $750,000 ÷ $880,000 = $30,000.",
          "Silva medical: all of her medical receipts, $27,090, less 7.5% of AGI, $4,800.",
          "Silva interest: I left out the mortgage insurance premiums, since that deduction expired after 2021.",
          "Silva: itemized deductions are more than the $16,100 standard deduction, so she itemizes.",
        ),
      ),
      exhibit(
        "okafor",
        "Okafor Source Documents",
        p("**Malik and Renata Okafor: 2026 deduction items** (both are under age 65)"),
        table(
          ["Item", "Amount ($)"],
          [
            ["State income tax withheld from wages during 2026", "31,000"],
            ["Fourth-quarter 2026 state estimated tax, paid January 14, 2027", "3,000"],
            ["Real property tax on the main home, paid in 2026", "14,600"],
            ["Real property tax on the lake cabin they use personally, paid in 2026", "5,400"],
            ["Federal income tax withheld from wages during 2026", "118,000"],
            ["Mortgage interest on the main home (Form 1098)", "35,200"],
            ["Cash to Bellmont University, with a written acknowledgment", "10,000"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
        p(
          "**Form 1098 details.** The Okafors borrowed $1,000,000 on June 10, 2016, to buy their main home, which secures the loan. They have not refinanced it. Its average balance in 2026 was $880,000. They have no other debt secured by either home. Their modified AGI equals their AGI.",
        ),
      ),
      exhibit(
        "silva",
        "Silva Source Documents",
        p("**Marta Silva: 2026 deduction items** (age 52, no dependents)"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Elevator installed in her two-story home on her cardiologist's advice (see note)", "24,000"],
            ["Hotel near a hospital in another city during 3 nights of outpatient heart treatment, $160 a night, one room shared with her sister (see note)", "480"],
            ["Meals during the trip", "210"],
            ["Hospital and surgeon, not reimbursed", "2,000"],
            ["Prescription drugs", "400"],
            ["State income tax withheld, $2,900, and real property tax on her home, $3,100", "6,000"],
            ["Mortgage interest on her home (Form 1098)", "5,200"],
            ["Mortgage insurance premiums on the same loan (Form 1098)", "900"],
            ["Cash to St. Columba Church, with a written acknowledgment", "1,500"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
        p(
          "**Notes.** An appraiser found that the elevator added $19,500 to the value of Marta's home. Her cardiologist required that an adult go with her to each treatment, and her sister did. Marta borrowed the mortgage loan in 2021 to buy the home that secures it. The medical receipts total $27,090.",
        ),
      ),
      exhibit(
        "reference",
        "Reviewer's Reference: 2026 Amounts",
        ul(
          "Standard deduction: $32,200 joint; $16,100 single.",
          "Medical and dental expenses: deductible above 7.5% of AGI. Lodging away from home for medical care in a hospital counts up to $50 a night for each person, including a person who must go with the patient; meals do not count.",
          "State and local taxes: capped at $40,400 (joint or single), reduced by 30% of modified AGI above $505,000, but not below $10,000.",
          "Qualified residence interest: interest on acquisition debt of up to $750,000; debt incurred on or before December 15, 2017, keeps the $1,000,000 limit. Mortgage insurance premiums on acquisition debt are qualified residence interest for 2026, reduced by 10% for each $1,000 (or part) of AGI above $100,000.",
          "Charitable contributions: itemized deductions for gifts are allowed only above 0.5% of AGI. A taxpayer who does not itemize may deduct cash gifts to public charities up to $1,000 ($2,000 joint).",
          "The 37% bracket for a joint return begins at taxable income of $768,700.",
        ),
      ),
    ],
    body: [
      p(
        "You are the reviewer on two 2026 individual returns drafted by a staff accountant at your CPA firm: a joint return for Malik and Renata Okafor and a single return for Marta Silva. Each client's AGI has already been reviewed and is correct, and neither client has a qualified business income deduction or any other deduction from AGI besides those in the exhibits. Review the deduction section of each draft against the source documents.",
      ),
      p(
        "For each line in column A, enter in column C the correct amount. Enter whole dollars. If the correct amount is zero, enter a zero.",
      ),
      p("**Part 1. Okafor joint return**"),
      grid("okafor", [430, 170, 220], [
        [head("Line"), head("Draft ($)"), head("Correct amount ($)")],
        [
          cell("Schedule A: taxes"),
          cell("40,400", "right"),
          num(
            16400,
            "Deductible taxes paid in 2026 are $31,000 + $14,600 + $5,400 = $51,000; the January 2027 estimate is a 2027 payment, and federal income tax is never deductible. With modified AGI above $505,000, the cap phases down: $40,400 - 30% × ($585,000 - $505,000) = $40,400 - $24,000 = $16,400, still above the $10,000 floor. The draft ignored the phase-down.",
          ),
        ],
        [
          cell("Schedule A: interest"),
          cell("30,000", "right"),
          num(
            35200,
            "The loan was taken out in June 2016 to buy the main home, so it is grandfathered debt incurred before December 16, 2017, subject to the $1,000,000 limit. Its $880,000 average balance is under that limit, so all $35,200 is deductible. Prorating by $750,000 applies only to newer debt.",
          ),
        ],
        [
          cell("Schedule A: total itemized deductions"),
          cell("77,475", "right"),
          num(
            58675,
            "$16,400 of taxes + $35,200 of interest + $7,075 of gifts, which the draft computed correctly ($10,000 - 0.5% × $585,000 = $7,075) = $58,675. That is well above the $32,200 standard deduction. The overall limit on itemized deductions applies only to taxable income, counted before itemized deductions, above the $768,700 start of the 37% bracket; the Okafors' $585,000 is below it, so the limit does not apply.",
          ),
        ],
      ]),
      p("**Part 2. Silva single return**"),
      grid("silva", [430, 170, 220], [
        [head("Line"), head("Draft ($)"), head("Correct amount ($)")],
        [
          cell("Schedule A: medical and dental expenses"),
          cell("22,290", "right"),
          num(
            2400,
            "The elevator counts only to the extent its cost exceeds the increase in the home's value: $24,000 - $19,500 = $4,500. Lodging counts at $50 a night for Marta and for her sister, who had to go with her: 3 × $50 × 2 = $300; meals do not count. Qualifying expenses are $4,500 + $300 + $2,000 + $400 = $7,200, and the floor is 7.5% × $64,000 = $4,800, leaving $2,400.",
          ),
        ],
        [
          cell("Schedule A: interest"),
          cell("5,200", "right"),
          num(
            6100,
            "Starting in 2026, mortgage insurance premiums on acquisition debt are again treated as qualified residence interest. The phase-out begins only above $100,000 of AGI, and Marta's is $64,000, so all $900 counts: $5,200 + $900 = $6,100.",
          ),
        ],
        [
          cell("Schedule A: gifts to charity"),
          cell("1,500", "right"),
          num(
            1180,
            "From 2026, itemized charitable deductions are allowed only above 0.5% of AGI: $1,500 - 0.5% × $64,000 = $1,500 - $320 = $1,180.",
          ),
        ],
        [
          cell("Schedule A: total itemized deductions"),
          cell("34,990", "right"),
          num(
            15680,
            "$2,400 of medical expenses + $6,000 of taxes, which the draft had right + $6,100 of interest + $1,180 of gifts = $15,680.",
          ),
        ],
        [
          cell("Deduction claimed (standard or itemized)"),
          cell("34,990", "right"),
          num(
            16100,
            "Once corrected, itemized deductions of $15,680 are less than the $16,100 standard deduction, so Marta should take the standard deduction. Taking it also opens the deduction for non-itemizers' cash gifts, which makes it better still.",
          ),
        ],
        [
          cell("Charitable deduction for taxpayers who do not itemize"),
          cell("0", "right"),
          num(
            1000,
            "A single taxpayer who takes the standard deduction may deduct up to $1,000 of cash gifts to public charities from 2026. Marta gave $1,500 to her church, so she deducts the $1,000 maximum.",
          ),
        ],
        [
          cell("Taxable income"),
          cell("29,010", "right"),
          num(
            46900,
            "$64,000 - $16,100 standard deduction - $1,000 charitable deduction for non-itemizers = $46,900. Itemizing would give $64,000 - $15,680 = $48,320, which is higher.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00058",
    title: "Multistate income tax: nexus, P.L. 86-272, throwback and weighted apportionment",
    blueprint: "V-B-2",
    skill: "Application",
    reference: "/reg/taxation-of-entities/state-and-local-taxation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "operations",
        "Operations by State",
        p("**Brightwater Pumps, Inc.**\n**Memo from the tax director: activities outside State A in 2026**"),
        p(
          "Brightwater is a calendar-year C corporation incorporated in State A. Its headquarters, its commercial domicile and its only factory are in State A. It sells industrial pumps, and its engineers in State A also sell pump-system design services. Every pump order is sent to headquarters in State A for credit approval and is shipped from the State A factory by common carrier, unless noted below.",
        ),
        ul(
          "**State B.** One sales representative, who lives in State A, travels into State B to show catalogs and take orders from industrial customers, who use the pumps in their plants. She has no authority to approve orders or credit. Brightwater has no property in State B.",
          "**State C.** Two sales representatives and one service technician live in State C and are Brightwater employees. Besides soliciting orders, the representatives collect past-due accounts from State C customers. The technician repairs pumps for customers, working from a service shop that Brightwater rents. Brightwater also owns undeveloped land in State C that it holds as an investment and rents to a farmer.",
          "**State D.** Brightwater has no employees or property in State D. It pays a 6% commission to Ridgeline Sales Agency, an independent manufacturers' representative that keeps an office in State D and solicits orders for Brightwater and four other manufacturers. Ridgeline sends every order to State A for approval.",
          "**State E.** Brightwater sells only design services in State E. Its engineers do the work in State A and send the drawings to customers' plants in State E, where the customers use them. No employee has visited State E.",
        ),
        p(
          "Brightwater's federal income tax for 2026 was $1,052,100. Next year it plans to open a sales office in State B.",
        ),
      ),
      exhibit(
        "factors",
        "Factor and Income Data",
        p("**Brightwater Pumps, Inc.: 2026 factor data** (property at original cost; average of the beginning and end of the year)"),
        table(
          ["", "State A", "State B", "State C", "State D", "State E", "Total"],
          [
            ["Owned property: factory, equipment and vehicles ($)", "7,680,000", "0", "80,000", "0", "0", "7,760,000"],
            ["Owned investment land ($)", "0", "0", "300,000", "0", "0", "300,000"],
            ["Annual rent for the service shop ($)", "0", "0", "30,000", "0", "0", "30,000"],
            ["Wages and salaries of employees ($)", "3,600,000", "0", "400,000", "0", "0", "4,000,000"],
            ["Commissions paid to Ridgeline ($)", "0", "0", "0", "84,000", "0", "84,000"],
            ["Sales of pumps, by state of delivery ($)", "5,000,000", "2,000,000", "4,800,000", "1,400,000", "0", "13,200,000"],
            ["Design services, by state where the customer uses them ($)", "0", "0", "0", "0", "800,000", "800,000"],
          ],
          { widths: [null, 90, 80, 80, 80, 80, 90], align: ["left", "right", "right", "right", "right", "right", "right"] },
        ),
        p(
          "**Income.** Federal taxable income is $5,010,000. It includes $150,000 of interest on corporate bonds held as an investment and $60,000 of net rent from the State C land. The tax department has concluded that both are nonbusiness income under State A law, and that all of Brightwater's other income is business income. No other State A modifications apply.",
        ),
      ),
      exhibit(
        "law",
        "Statutes and State Rules",
        p("**Public Law 86-272 (15 U.S.C. § 381), excerpt**"),
        p(
          "\"(a) No State ... shall have power to impose ... a net income tax on the income derived within such State by any person from interstate commerce if the only business activities within such State by or on behalf of such person during such taxable year are either, or both, of the following: (1) the solicitation of orders by such person, or his representative, in such State for sales of tangible personal property, which orders are sent outside the State for approval or rejection, and, if approved, are filled by shipment or delivery from a point outside the State; and (2) the solicitation of orders by such person, or his representative, in such State in the name of or for the benefit of a prospective customer of such person, if orders by such customer to such person to enable such customer to fill orders resulting from such solicitation are orders described in paragraph (1).\"",
        ),
        p(
          "\"(b) The provisions of subsection (a) shall not apply to the imposition of a net income tax by any State ... with respect to (1) any corporation which is incorporated under the laws of such State ...\"",
        ),
        p(
          "\"(c) For purposes of subsection (a), a person shall not be considered to have engaged in business activities within a State during any taxable year merely by reason of sales in such State, or the solicitation of orders for sales in such State, of tangible personal property on behalf of such person by one or more independent contractors, or by reason of the maintenance, of an office in such State by one or more independent contractors whose activities on behalf of such person in such State consist solely of making sales, or soliciting orders for sales, of tangible personal property.\" An independent contractor is a commission agent, broker or other independent contractor who sells, or solicits orders, for more than one principal and holds itself out as doing so.",
        ),
        p("**Nexus standards in States B, C, D and E**"),
        ul(
          "Each state imposes a corporate net income tax on any corporation that has more than $500,000 of sales in the state, to the extent federal law, including P.L. 86-272, allows.",
          "Each state imposes a sales tax, and requires a seller with no physical presence in the state to register and collect it once the seller's sales into the state exceed $100,000 a year. State B exempts sales for resale but not sales to manufacturers of equipment they use in their plants.",
          "Activities that go beyond the solicitation of orders include collecting accounts, repairing or installing property, approving orders or credit, and keeping inventory or an office in the state (other than an independent contractor's office).",
        ),
        p("**State A apportionment rules**"),
        ul(
          "Business income is apportioned by a formula that weights the property factor 25%, the payroll factor 25% and the sales factor 50%. Nonbusiness interest is allocated to the state of commercial domicile, and nonbusiness rent from real property to the state where the property is located.",
          "Property factor: property used to produce business income, owned property at original cost, and rented property at 8 times its annual rent.",
          "Payroll factor: compensation paid to employees.",
          "Sales factor: sales of tangible personal property are assigned to the state of delivery, but a sale shipped from State A to a state in which the taxpayer is not taxable is thrown back to State A. Sales of services are assigned to the state where the customer receives the benefit of the service.",
        ),
      ),
    ],
    body: [
      p(
        "Brightwater Pumps, Inc., a manufacturer based in State A, has asked your CPA firm to determine where it must file state returns for 2026 and to compute its State A taxable income. The exhibits describe its activities, its factor data and the rules that apply.",
      ),
      p(
        "**Part 1.** For each state in column A, select from the option list whether that state may impose its net income tax on Brightwater for 2026, and the reason. " +
          ANY_TIMES,
      ),
      grid("nexus", [260, 560], [
        [head("State"), head("Net income tax")],
        [
          cell("State B"),
          nexus(
            "Not taxable: protected by P.L. 86-272",
            "Brightwater's $2,000,000 of State B sales exceed the $500,000 threshold, so State B has nexus, but P.L. 86-272 still controls. The representative only solicits orders for pumps, which are tangible personal property, and every order is approved in State A and shipped from State A, so State B cannot impose its net income tax. Subsection (b) does not take the protection away, because Brightwater is incorporated in State A.",
          ),
        ],
        [
          cell("State C"),
          nexus(
            "Taxable: in-state activities go beyond soliciting orders",
            "Collecting past-due accounts and repairing pumps from a rented shop are not the solicitation of orders, so P.L. 86-272 does not protect Brightwater in State C. Its $4,800,000 of State C sales also exceed the $500,000 threshold, and it has employees and property there.",
          ),
        ],
        [
          cell("State D"),
          nexus(
            "Not taxable: protected by P.L. 86-272",
            "Ridgeline is an independent contractor: it earns commissions and solicits for five manufacturers. Under subsection (c), solicitation by an independent contractor, and the contractor's own office in the state, do not count as Brightwater's business activities. Orders are approved and filled from State A, so State D cannot tax Brightwater's net income even though its $1,400,000 of sales exceed the threshold.",
          ),
        ],
        [
          cell("State E"),
          nexus(
            "Taxable: P.L. 86-272 does not cover what is sold",
            "Brightwater has no physical presence in State E, but its $800,000 of design-service receipts exceed the $500,000 economic nexus threshold. P.L. 86-272 protects only the solicitation of orders for tangible personal property, and design services are services, so nothing blocks State E's net income tax.",
          ),
        ],
      ]),
      p("**Part 2.** Select from the option list Brightwater's State B sales tax obligation for 2026."),
      grid("sales-tax", [260, 560], [
        [head("Tax"), head("Obligation")],
        [
          cell("State B sales tax"),
          pick(
            [
              "Must register and collect State B sales tax",
              "Need not collect: protected by P.L. 86-272",
              "Need not collect: it has no physical presence in State B",
              "Need not collect: the sales are for resale",
            ],
            "Must register and collect State B sales tax",
            "Since South Dakota v. Wayfair, a state may require a remote seller to collect its sales tax once its sales pass an economic threshold. Brightwater's $2,000,000 of State B sales exceed $100,000, and its customers use the pumps in their plants, so the sales are not for resale. P.L. 86-272 limits only net income taxes, so it gives no relief from sales tax.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Calculate each amount for Brightwater's 2026 State A return. Enter percentages to two decimal places (for example, enter 12.34% as 12.34) and dollar amounts in whole dollars.",
      ),
      grid("state-a", [560, 260], [
        [head("Item"), head("Amount")],
        [
          cell("State A property factor (%)"),
          num(
            96,
            "Rented property is valued at 8 times its annual rent: 8 × $30,000 = $240,000 for the State C shop. The investment land produces nonbusiness income, so it is left out. Everywhere: $7,760,000 + $240,000 = $8,000,000. State A: $7,680,000 ÷ $8,000,000 = 96.00%.",
            decimals(2),
          ),
        ],
        [
          cell("State A sales factor (%)"),
          num(
            60,
            "Total sales are $13,200,000 + $800,000 = $14,000,000. State A's numerator is its own $5,000,000 of deliveries plus the pumps shipped from State A to States B ($2,000,000) and D ($1,400,000), where Brightwater is not taxable, which are thrown back: $8,400,000 ÷ $14,000,000 = 60.00%. Without the throwback it would be 35.71%. The design services go to State E, where customers receive the benefit.",
            decimals(2),
          ),
        ],
        [
          cell("State A apportionment percentage (%)"),
          num(
            76.5,
            "The payroll factor is $3,600,000 ÷ $4,000,000 = 90%; Ridgeline's commissions are not compensation to employees, so they stay out. Weighted: (25% × 96%) + (25% × 90%) + (50% × 60%) = 24.00% + 22.50% + 30.00% = 76.50%.",
            decimals(2),
          ),
        ],
        [
          cell("Business income apportioned to State A ($)"),
          num(
            3672000,
            "Business income is federal taxable income less nonbusiness income: $5,010,000 - $150,000 - $60,000 = $4,800,000. Apportioned: 76.5% × $4,800,000 = $3,672,000.",
          ),
        ],
        [
          cell("State A taxable income ($)"),
          num(
            3822000,
            "$3,672,000 of apportioned business income + $150,000 of nonbusiness bond interest, allocated to State A as the commercial domicile = $3,822,000. The $60,000 of land rent is allocated to State C, where the land is.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00059",
    title: "LLC classification: default rules, Forms 8832 and 2553, the 60-month limit and a change to disregarded status",
    blueprint: "V-E",
    skill: "Application",
    reference: "/reg/taxation-of-entities/limited-liability-company",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "entities",
        "Entity Chart",
        p("**Corrine Delacroix: business entities at December 31, 2026**"),
        p(
          "Corrine is a U.S. citizen. Every entity below is a domestic LLC with a calendar tax year, and each has a single class of membership interests with identical rights to distributions and liquidation proceeds.",
        ),
        table(
          ["LLC", "Members", "Formed", "Elections filed"],
          [
            ["Delacroix Ceramics LLC", "Corrine alone", "2017", "None"],
            [
              "Kiln Supply LLC",
              "Delacroix Holdings, Inc., a C corporation owned entirely by Corrine",
              "2020",
              "None",
            ],
            [
              "Glaze & Fire Studios LLC",
              "Corrine (60%) and Lucie Ward (40%), a U.S. citizen",
              "2022",
              "Form 2553, filed on time, effective January 1, 2025",
            ],
            [
              "Tidewater Kilns LLC",
              "Corrine alone since July 1, 2026 (see note)",
              "2019",
              "Form 8832 electing to be taxed as a corporation, filed February 10, 2023, effective March 1, 2023",
            ],
            [
              "Harborview Pottery LLC",
              "Corrine alone",
              "June 1, 2026",
              "Form 8832 electing to be taxed as a corporation, filed August 10, 2026, effective June 1, 2026",
            ],
            [
              "Saltgrass Glassworks LLC",
              "Corrine (50%) and Henrik Lund (50%), a citizen and resident of Denmark who has never lived in the United States",
              "March 2026",
              "None",
            ],
          ],
          { widths: [170, 270, 100, null] },
        ),
        p(
          "**Note.** Corrine and Paul Ostrander each owned 50% of Tidewater Kilns from its formation until July 1, 2026, when Corrine bought Paul's interest. Delacroix Ceramics earned net profit of $148,000 in 2026, and Kiln Supply earned $92,000.",
        ),
      ),
      exhibit(
        "rules",
        "Classification Rules",
        p("**Summary of the entity classification regulations and the instructions for Forms 8832 and 2553**"),
        ul(
          "**Default classification.** A domestic LLC that makes no election is a partnership if it has two or more members, and is disregarded as an entity separate from its owner if it has one member. A disregarded entity's activities are reported as if conducted by its owner.",
          "**Form 8832.** An LLC may elect to be classified as an association taxable as a corporation. An election may take effect no more than 75 days before the date it is filed and no more than 12 months after that date.",
          "**60-month limit.** An entity that changes its classification by election generally may not change it again by election during the 60 months after the effective date of the earlier election. An election by a newly formed entity that is effective on the date it is formed is not a change in classification. The IRS may permit an earlier change if more than 50% of the interests are owned by persons who owned no interest on the filing date or the effective date of the earlier election.",
          "**Form 2553.** An eligible LLC that files a timely Form 2553 is treated as having also elected to be classified as an association, so it need not file Form 8832. Every member is treated as a shareholder and must be an individual who is a U.S. citizen or resident, an estate, or an eligible trust or exempt organization.",
          "**Effect of an elected change.** If an LLC classified as an association elects to be disregarded, the association is treated as distributing all of its assets and liabilities to its single owner in liquidation. If an LLC classified as a partnership elects to be an association, the partnership is treated as contributing its assets to the association for stock and then distributing the stock to its partners.",
        ),
      ),
      exhibit(
        "email",
        "Client Email",
        fields(
          ["From:", "Corrine Delacroix"],
          ["To:", "Your CPA firm"],
          ["Sent:", "December 18, 2026"],
          ["Subject:", "My LLCs"],
        ),
        p(
          "Now that I own all of Tidewater Kilns, I'd like it to stop filing its own corporate return and have its income show up on my Form 1040, starting as soon as possible. I also want to understand what happens tax-wise when that switch takes effect. I may want to undo the corporate election for Harborview Pottery too; does it face the same waiting period? Finally, Henrik and I would like Saltgrass Glassworks taxed as an S corporation, as Glaze & Fire is, so that our profits are not taxed twice. Can we file Form 2553?",
        ),
        p("Corrine"),
      ),
    ],
    body: [
      p(
        "Corrine Delacroix, a client of your CPA firm, owns interests in six domestic LLCs. You are preparing a memo on how each LLC is classified for federal income tax purposes for 2026 and answering the questions in her email.",
      ),
      p(
        "**Part 1.** For each LLC in column A, select from the option list its federal tax classification at December 31, 2026, and how its 2026 income is reported. " +
          ANY_TIMES,
      ),
      grid("classification", [300, 520], [
        [head("LLC"), head("Classification and return")],
        [
          cell("Delacroix Ceramics LLC"),
          classified(
            "Disregarded entity; reported on the owner's Form 1040, Schedule C",
            "A single-member domestic LLC with no election is disregarded by default. Its owner is Corrine, an individual, so its $148,000 of business profit goes on her Schedule C, and she owes self-employment tax on it. Schedule E, Part I is for rental real estate and royalties, not an operating business.",
          ),
        ],
        [
          cell("Kiln Supply LLC"),
          classified(
            "Disregarded entity; reported on the owner's Form 1120",
            "Kiln Supply has one member and no election, so it is disregarded. Its only member is Delacroix Holdings, Inc., not Corrine, so its income is reported on Holdings' Form 1120 as if Kiln Supply were a division of Holdings. Corrine's ownership of Holdings does not make her the member.",
          ),
        ],
        [
          cell("Glaze & Fire Studios LLC"),
          classified(
            "S corporation; files Form 1120-S",
            "A timely Form 2553 by an eligible LLC is treated as also electing corporate classification, so no Form 8832 was needed. Both members are U.S. citizens and the LLC has one class of interests, so it is an S corporation and files Form 1120-S.",
          ),
        ],
        [
          cell("Tidewater Kilns LLC"),
          classified(
            "C corporation; files Form 1120",
            "Tidewater elected to be taxed as a corporation from March 1, 2023. Only the default classification depends on the number of members; an elected classification does not, so Tidewater stays a C corporation after Corrine becomes its only member on July 1, 2026, and files Form 1120 for all of 2026.",
          ),
        ],
        [
          cell("Harborview Pottery LLC"),
          classified(
            "C corporation; files Form 1120",
            "The Form 8832 filed on August 10, 2026, took effect on June 1, 2026, 70 days before it was filed, within the 75-day limit. Harborview has therefore been a C corporation since it was formed, even though it has one member, and it files Form 1120.",
          ),
        ],
        [
          cell("Saltgrass Glassworks LLC"),
          classified(
            "Partnership; files Form 1065",
            "Saltgrass has two members and has made no election, so it is a partnership by default and files Form 1065, issuing Schedules K-1 to Corrine and Henrik.",
          ),
        ],
      ]),
      p("**Part 2.** For each question from Corrine's email in column A, select from the option list in column B the best answer."),
      grid("questions", [300, 520], [
        [head("Question"), head("Answer")],
        [
          cell("What is the earliest effective date for an election to treat Tidewater Kilns as a disregarded entity?"),
          pick(
            ["July 1, 2026", "January 1, 2027", "March 1, 2028", "July 1, 2031"],
            "March 1, 2028",
            "Tidewater changed its classification by election effective March 1, 2023, so it may not change again by election for 60 months after that date: the earliest effective date is March 1, 2028. Becoming the only member on July 1, 2026, neither changes the classification nor restarts the 60 months. The IRS exception does not help, because Corrine already owned 50% when the earlier election was filed.",
          ),
        ],
        [
          cell("What happens for tax purposes when Tidewater's election to be disregarded takes effect?"),
          pick(
            [
              "Nothing: a change in classification is not a taxable event",
              "Tidewater is treated as liquidating into Corrine, which can produce taxable gain for both",
              "Corrine is treated as contributing Tidewater's assets to a new entity, tax-free under Section 351",
              "Corrine is treated as selling her interest, taxed as capital gain to her alone",
            ],
            "Tidewater is treated as liquidating into Corrine, which can produce taxable gain for both",
            "When an association elects to be disregarded, it is treated as distributing all of its assets and liabilities to its owner in complete liquidation. The corporation recognizes gain on appreciated assets as if it sold them, and Corrine recognizes capital gain or loss on the difference between what she is treated as receiving and her basis in her interest. The contribution rule applies when a partnership becomes an association, not the reverse.",
          ),
        ],
        [
          cell("Does the 60-month limit apply to Harborview Pottery?"),
          pick(
            [
              "Yes: it may not elect to be disregarded before June 1, 2031, 60 months after its election took effect",
              "Yes: it may not elect to be disregarded before August 10, 2031",
              "No: its election took effect on the date it was formed, so it was not a change",
              "No: the limit applies only to an entity with two or more members",
            ],
            "No: its election took effect on the date it was formed, so it was not a change",
            "An election by a new entity that is effective on its formation date is not a change in classification, so it does not start the 60 months. Harborview may elect to be disregarded whenever it chooses, subject only to the 75-day and 12-month effective-date limits, though the change would be a taxable liquidation like Tidewater's. The limit itself applies to single-member entities too.",
          ),
        ],
        [
          cell("May Saltgrass Glassworks elect S corporation status by filing Form 2553?"),
          pick(
            [
              "Yes: it may file Form 2553 alone",
              "Yes, but only after first filing Form 8832 to elect to be taxed as an association",
              "No: an LLC cannot be taxed as an S corporation",
              "No: Henrik is a nonresident alien, so he is not an eligible shareholder",
            ],
            "No: Henrik is a nonresident alien, so he is not an eligible shareholder",
            "Each member of an LLC that elects S status is treated as a shareholder, and a nonresident alien may not own S corporation stock. Henrik is a citizen and resident of Denmark who has never lived in the United States, so an S election would be invalid. An LLC with only eligible members, like Glaze & Fire, may elect with Form 2553 alone.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00060",
    title: "Exempt organizations: types of exemption, the Form 990 series, the private foundation excise tax and donors' deductions",
    blueprint: "V-F",
    skill: "Application",
    reference: "/reg/taxation-of-entities/tax-exempt-organizations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "organizations",
        "Client Organizations",
        p(
          "**Exempt organization clients in Pinecrest County.** Each organization is recognized by the IRS as exempt under Section 501(c), uses the calendar year, and has existed for more than five years.",
        ),
        table(
          ["Organization", "Purpose and activities", "Main sources of support"],
          [
            [
              "Larkhaven Literacy Project",
              "Free reading tutoring for adults; sells donated used books at an annual fair",
              "Small gifts from about 900 donors and a grant from the county",
            ],
            [
              "Orsini Family Foundation",
              "Makes grants to public schools; runs no programs of its own",
              "Gifts from Dante and Gina Orsini, and investment income",
            ],
            [
              "Bayside Neighbors Alliance",
              "Promotes neighborhood safety; its main activity is lobbying the city council for park and street improvements",
              "Members' contributions",
            ],
            [
              "Tri-County Roofing Contractors Association",
              "Trade association that sets industry standards and runs training seminars for roofing businesses; spends 20% of its dues on lobbying",
              "Members' dues and seminar fees",
            ],
            [
              "Pinecrest Racquet Club",
              "Tennis courts and a clubhouse for the recreation of its members; also rents courts to nonmembers",
              "Members' dues",
            ],
            [
              "Grace Fellowship Church",
              "Weekly worship services and a youth ministry",
              "Offerings from its congregation",
            ],
          ],
          { widths: [190, null, 230] },
        ),
      ),
      exhibit(
        "financials",
        "2026 Financial Data",
        table(
          ["Organization", "Gross receipts, 2024 ($)", "Gross receipts, 2025 ($)", "Gross receipts, 2026 ($)", "Total assets, Dec. 31, 2026 ($)"],
          [
            ["Larkhaven Literacy Project", "151,000", "158,000", "164,000", "410,000"],
            ["Orsini Family Foundation", "92,000", "104,000", "116,500", "460,000"],
            ["Bayside Neighbors Alliance", "38,000", "44,000", "57,000", "26,000"],
            ["Tri-County Roofing Contractors Association", "602,000", "618,000", "640,000", "380,000"],
            ["Pinecrest Racquet Club", "176,000", "181,000", "185,000", "1,900,000"],
            ["Grace Fellowship Church", "388,000", "396,000", "410,000", "1,250,000"],
          ],
          { widths: [null, 110, 110, 110, 130], align: ["left", "right", "right", "right", "right"] },
        ),
        p("**Orsini Family Foundation: 2026 activity**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Contributions received from Dante and Gina Orsini", "60,000"],
            ["Interest", "7,500"],
            ["Dividends", "11,000"],
            ["Net capital gain on securities sold (gross proceeds $38,000)", "4,500"],
            ["Investment management fees", "3,000"],
            ["Grants paid to public schools", "41,000"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "filing-rules",
        "Annual Return Requirements",
        p("**Summary of the IRS filing requirements for exempt organizations**"),
        ul(
          "**Form 990-N (e-Postcard):** may be filed by an organization, other than a private foundation, whose annual gross receipts are normally $50,000 or less. For an organization in existence at least three years, gross receipts are normally $50,000 or less if their average for the three years ending with the current year is $50,000 or less.",
          "**Form 990-EZ:** may be filed by an organization, other than a private foundation, with gross receipts of less than $200,000 for the year and total assets of less than $500,000 at the end of the year.",
          "**Form 990:** required of any other organization exempt under Section 501(c), other than a private foundation.",
          "**Form 990-PF:** required of every private foundation, whatever its size.",
          "**Churches** and their integrated auxiliaries are not required to file an annual information return.",
          "**Form 990-T:** required of any exempt organization with $1,000 or more of gross income from an unrelated trade or business.",
          "Each return is due by the 15th day of the 5th month after the end of the tax year.",
        ),
        p("**Other 2026 amounts**"),
        ul(
          "Excise tax on a private foundation's net investment income: 1.39%.",
          "An individual's itemized charitable deduction is allowed only to the extent contributions exceed 0.5% of AGI. Cash given to a private nonoperating foundation is deductible up to 30% of AGI, and cash given to a public charity up to 60% of AGI.",
        ),
      ),
      exhibit(
        "orsini-payments",
        "Orsini Payments",
        p("**Dante and Gina Orsini: payments in 2026** (married filing jointly; AGI $900,000; they itemize)"),
        table(
          ["Payment", "Amount ($)"],
          [
            ["Cash to the Orsini Family Foundation", "60,000"],
            ["Cash to Larkhaven Literacy Project", "5,000"],
            ["Two tickets to Larkhaven's fundraising dinner; Larkhaven's receipt states that the dinner was worth $90 a person", "500"],
            ["Weekly offerings to Grace Fellowship Church, with a year-end written acknowledgment", "3,000"],
            ["Annual dues to Pinecrest Racquet Club", "4,200"],
            ["Contribution to Bayside Neighbors Alliance", "750"],
            ["Dues to Tri-County Roofing Contractors Association, paid by Dante's roofing business (Schedule C)", "2,400"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
        p(
          "Gina also tutored at Larkhaven for 120 hours during 2026. Her usual rate as a private tutor is $50 an hour.",
        ),
      ),
    ],
    body: [
      p(
        "Your CPA firm prepares annual returns for six exempt organizations and the 2026 Form 1040 for Dante and Gina Orsini, who created the Orsini Family Foundation. Use the exhibits to classify the organizations and compute the amounts below.",
      ),
      p(
        "**Part 1.** For each organization in column A, select from the option lists the type of exempt organization it is (column B) and the simplest annual information return it may file for 2026 (column C). " +
          ANY_TIMES,
      ),
      grid("organizations", [280, 290, 250], [
        [head("Organization"), head("Type of exempt organization"), head("Annual return for 2026")],
        [
          cell("Larkhaven Literacy Project"),
          exemptType(
            "Section 501(c)(3) public charity",
            "Larkhaven has an educational purpose, so it is a Section 501(c)(3) organization. It is supported by gifts from about 900 donors and a government grant, so it has the broad public support that makes it a public charity rather than a private foundation.",
          ),
          return990(
            "Form 990-EZ",
            "Gross receipts of $164,000 are less than $200,000, and total assets of $410,000 are less than $500,000, so Larkhaven may file Form 990-EZ. It cannot file Form 990-N, because its gross receipts are far above $50,000.",
          ),
        ],
        [
          cell("Orsini Family Foundation"),
          exemptType(
            "Section 501(c)(3) private foundation",
            "The foundation has a charitable purpose, but it is funded and controlled by one family and makes grants rather than running programs, so it lacks the public support of a public charity and is a private foundation.",
          ),
          return990(
            "Form 990-PF",
            "Every private foundation files Form 990-PF, whatever its size. Its gross receipts of $116,500 and total assets of $460,000 would qualify a public charity for Form 990-EZ, but the size tests do not apply to private foundations.",
          ),
        ],
        [
          cell("Bayside Neighbors Alliance"),
          exemptType(
            "Section 501(c)(4) social welfare organization",
            "Bayside promotes the welfare of the community, and its main activity is lobbying. Lobbying may be only an insubstantial part of a Section 501(c)(3) organization's activities, but a social welfare organization under Section 501(c)(4) may lobby without limit. It does not support candidates, so it is not a Section 527 political organization.",
          ),
          return990(
            "Form 990-N",
            "Its 2026 gross receipts of $57,000 are above $50,000, but the test uses the three-year average including the current year: ($38,000 + $44,000 + $57,000) ÷ 3 = $46,333, which is $50,000 or less. Bayside may file the Form 990-N e-Postcard.",
          ),
        ],
        [
          cell("Tri-County Roofing Contractors Association"),
          exemptType(
            "Section 501(c)(6) business league",
            "A trade association that promotes the common business interests of an industry, such as setting standards and training, is a business league exempt under Section 501(c)(6). Section 501(c)(5) covers labor, agricultural and horticultural organizations, not associations of businesses. Its lobbying does not affect its exemption, though it limits what members may deduct as dues.",
          ),
          return990(
            "Form 990",
            "Gross receipts of $640,000 are $200,000 or more, so the association cannot use Form 990-EZ and must file Form 990.",
          ),
        ],
        [
          cell("Pinecrest Racquet Club"),
          exemptType(
            "Section 501(c)(7) social club",
            "A club organized for the pleasure and recreation of its members is a social club exempt under Section 501(c)(7). Its rentals to nonmembers are unrelated business income, which it reports on Form 990-T if gross income from them is $1,000 or more.",
          ),
          return990(
            "Form 990",
            "Gross receipts of $185,000 are less than $200,000, but Form 990-EZ also requires total assets of less than $500,000, and the club's courts and clubhouse bring its assets to $1,900,000. It must file Form 990. Form 990-T, for its unrelated business income, is a separate tax return, not a substitute for the information return.",
          ),
        ],
        [
          cell("Grace Fellowship Church"),
          exemptType(
            "Section 501(c)(3) public charity",
            "A church is a Section 501(c)(3) organization, and churches are public charities by definition, without having to meet a public support test.",
          ),
          return990(
            "Not required",
            "Churches are not required to file an annual information return, whatever their gross receipts or assets, so the $410,000 of receipts does not matter.",
          ),
        ],
      ]),
      p("**Part 2.** Calculate each amount. Enter whole dollars."),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Orsini Family Foundation: 2026 excise tax on net investment income"),
          num(
            278,
            "Net investment income is interest $7,500 + dividends $11,000 + net capital gain $4,500 - investment management fees $3,000 = $20,000, and the tax is 1.39% × $20,000 = $278. Contributions received are not investment income, gross proceeds from sales are not income, and grants paid are not investment expenses.",
          ),
        ],
        [
          cell("Orsinis: 2026 charitable contribution deduction on Schedule A, before any overall limit on itemized deductions"),
          num(
            63820,
            "Gifts to Section 501(c)(3) organizations count: $60,000 to the foundation + $5,000 to Larkhaven + the dinner tickets less the value received, $500 - (2 × $90) = $320 + $3,000 to the church = $68,320. Club dues are personal, a gift to a Section 501(c)(4) group is not a charitable contribution, the trade association dues are a business expense of Dante's business, and the value of Gina's services is never deductible. Neither the 30% limit ($270,000) nor the 60% limit is reached, and the floor is 0.5% × $900,000 = $4,500: $68,320 - $4,500 = $63,820.",
          ),
        ],
      ]),
    ],
  },
];
