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
  segment,
  table,
  ul,
} from "../build";

/**
 * FAR task-based simulations TBS-FAR-00011 to TBS-FAR-00020: not-for-profit
 * reporting and contributions, governmental measurement focus and funds,
 * special purpose frameworks, and ratios and budget variances.
 */

/* ---- TBS-FAR-00011: NFP statement of activities ------------------------- */

const ACTIVITY_LINES = [
  "Contributions without donor restrictions",
  "Contributions with donor restrictions",
  "Investment return without donor restrictions",
  "Investment return with donor restrictions",
  "Net assets released from restrictions",
  "No change in either class of net assets",
];
const activityLine = picker(ACTIVITY_LINES);

/* ---- TBS-FAR-00012: NFP contributions ------------------------------------ */

const CONTRIBUTION_ACCOUNTS = [
  "Cash",
  "Contract liability",
  "Contributions with donor restrictions",
  "Contributions without donor restrictions",
  "Due to Eastgate Food Bank",
  "Grants receivable",
  "Net assets with donor restrictions",
  "Pledges receivable",
  "Program services expense",
  "Refundable advance",
];

/* ---- TBS-FAR-00013: NFP joint costs -------------------------------------- */

const JOINT_TREATMENTS = [
  "Allocate between program services and fundraising",
  "Allocate between management and general and fundraising",
  "Report entirely as program services",
  "Report entirely as fundraising",
];
const jointTreatment = picker(JOINT_TREATMENTS);

/* ---- TBS-FAR-00014: NFP statement of cash flows -------------------------- */

const CASH_FLOW_CLASSES = [
  "Operating activities",
  "Investing activities",
  "Financing activities",
  "Noncash investing and financing activity (disclosed)",
  "Not reported in the statement of cash flows or its notes",
];
const cashFlowClass = picker(CASH_FLOW_CLASSES);

/* ---- TBS-FAR-00015: measurement focus and basis of accounting ------------ */

const FOCUS_AND_BASIS = [
  "Current financial resources; modified accrual",
  "Current financial resources; accrual",
  "Economic resources; accrual",
  "Economic resources; modified accrual",
  "No measurement focus; accrual",
];
const focusAndBasis = picker(FOCUS_AND_BASIS);

const FUND_REPORTING = [
  "Revenue",
  "Deferred inflow of resources",
  "Expenditure",
  "Expense and liability",
  "Capital asset",
  "Other financing source",
  "Not reported in the fund",
];
const fundReporting = picker(FUND_REPORTING);

/* ---- TBS-FAR-00016: purpose of funds -------------------------------------- */

const FUND_TYPES = [
  "General fund",
  "Special revenue fund",
  "Capital projects fund",
  "Debt service fund",
  "Permanent fund",
  "Enterprise fund",
  "Internal service fund",
  "Pension (and other employee benefit) trust fund",
  "Investment trust fund",
  "Private-purpose trust fund",
  "Custodial fund",
];
const fundType = picker(FUND_TYPES);

/* ---- TBS-FAR-00017: NFP liquidity note ----------------------------------- */

const LIQUIDITY_TREATMENTS = [
  "Included as available for general expenditures",
  "Included in financial assets, then subtracted as not available",
  "Left out of the table: not a financial asset",
  "Left out of the table: described only in the qualitative information",
];
const liquidityTreatment = picker(LIQUIDITY_TREATMENTS);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-FAR-00011",
    title: "NFP statement of activities: contributions, investment return, and releases by net asset class",
    blueprint: "I-B-2",
    skill: "Application",
    reference: "/far/specialized-reporting/not-for-profit-accounting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "gift-log",
        "Gift Log",
        p("**Marlow Creek Nature Preserve**\n**Development office gift log, Year 2 (selected entries)**"),
        table(
          ["Date", "Donor", "Terms", "Amount ($)"],
          [
            [
              "Feb. 20, Year 2",
              "Daniel Heller",
              "Payment of the pledge made in November, Year 1, to support general operations in Year 2",
              "45,000",
            ],
            [
              "Mar. 4, Year 2",
              "Tamsin Fund",
              "Cash gift restricted to trail maintenance. All of it was spent on trail repairs by October, Year 2.",
              "30,000",
            ],
            [
              "Oct. 15, Year 2",
              "Ruth Okafor",
              "Unconditional written pledge for general operations, payable April 30, Year 3. Collection in full is expected.",
              "75,000",
            ],
            [
              "Various",
              "Annual appeal and other donors",
              "Cash gifts with no donor restrictions, other than the entries above",
              "512,000",
            ],
          ],
          { widths: [120, 150, null, 110], align: ["left", "left", "left", "right"] },
        ),
        p(
          "Volunteers gave 1,200 hours leading nature walks for visitors, after a two-hour orientation. The development office values volunteer time at $30 per hour in its annual report to donors.",
        ),
      ),
      exhibit(
        "investments",
        "Investment Summary",
        p("**Marlow Creek Nature Preserve**\n**Investment summary, year ended December 31, Year 2**"),
        table(
          ["", "Whitcomb Endowment ($)", "Land Acquisition Reserve ($)"],
          [
            ["Balance, January 1, Year 2", "511,000", "0"],
            ["Transferred from operating cash, June 9", "0", "150,000"],
            ["Interest and dividends", "17,500", "0"],
            ["Net unrealized gains", "8,500", "14,000"],
            ["Appropriated and spent on education programs", "(19,000)", "0"],
            ["**Balance, December 31, Year 2**", "**518,000**", "**164,000**"],
          ],
          { widths: [null, 190, 210], align: ["left", "right", "right"] },
        ),
        p(
          "The Whitcomb Endowment was created in Year 1 by a gift of $500,000 that the donor required to be held in perpetuity. Under the gift agreement, all of its investment return, including gains, must be used for environmental education programs. Its January 1, Year 2, balance is the $500,000 gift and $11,000 of accumulated return.",
        ),
      ),
      exhibit(
        "minutes",
        "Board Minutes",
        p("**Marlow Creek Nature Preserve**\n**Excerpts from the minutes of the board of trustees, Year 2**"),
        ul(
          "**June 9.** The board designated $150,000 of cash without donor restrictions as a reserve for future land acquisition, to be invested in a balanced mutual fund. The board may lift the designation by a vote.",
          "**June 9.** The board appropriated $19,000 of the Whitcomb Endowment's accumulated return for the summer environmental education camp.",
          "**September 15.** The director reported that the solar array for the visitor center was placed in service on August 12 at a cost of $64,000. It was paid for with the $60,000 gift received in Year 1 from the Greenleaf Trust, which the donor restricted to buying the array, and $4,000 of operating cash. The Greenleaf gift agreement says nothing about how long the array must be used.",
          "**December 8.** The board approved an operating budget of $820,000 for Year 3.",
        ),
      ),
      exhibit(
        "operating",
        "Operating Summary",
        p("**Marlow Creek Nature Preserve**\n**Other Year 2 amounts from the general ledger**"),
        table(
          ["Account", "Amount ($)"],
          [
            ["Program service fees (admissions and camp tuition)", "138,000"],
            ["Program services expense", "596,000"],
            ["Management and general expense", "121,000"],
            ["Fundraising expense", "64,000"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "The expenses include the $19,000 spent on the education camp, the $30,000 of trail repairs, and depreciation of the solar array from August 12.",
        ),
        p(
          "Net assets with donor restrictions at January 1, Year 2, were $616,000: the Whitcomb Endowment, $511,000; the Greenleaf Trust gift for the solar array, $60,000; and the Heller pledge receivable, $45,000.",
        ),
      ),
    ],
    body: [
      p(
        "Marlow Creek Nature Preserve is a nongovernmental not-for-profit entity that runs a nature preserve and environmental education programs. Its fiscal year ends December 31. You are a senior accountant at the CPA firm that prepares Marlow Creek's financial statements, and you are drafting its statement of activities for the year ended December 31, Year 2.",
      ),
      p(
        "Marlow Creek has not elected to report donor-restricted contributions whose restrictions are met in the year they are received as contributions without donor restrictions.",
      ),
      p(
        "**Part 1.** Using the information in the exhibits, select in column B how Marlow Creek should report each item in column A in its statement of activities for Year 2. " +
          ANY_TIMES,
      ),
      grid("classification", [470, 345], [
        [head("Item"), head("Reported in the Year 2 statement of activities as")],
        [
          cell("The pledge from Ruth Okafor received on October 15, Year 2"),
          activityLine(
            "Contributions with donor restrictions",
            "An unconditional promise is revenue when it is made. The pledge is for general operations, but it is payable on April 30, Year 3, a later period, so it carries an implied time restriction: $75,000 of contributions with donor restrictions, released when it is collected.",
          ),
        ],
        [
          cell("Interest, dividends, and net unrealized gains on the Whitcomb Endowment for Year 2"),
          activityLine(
            "Investment return with donor restrictions",
            "The gift agreement restricts all of the endowment's return to environmental education. The Year 2 return of $17,500 + $8,500 = $26,000, gains included, increases net assets with donor restrictions until it is spent for that purpose.",
          ),
        ],
        [
          cell("Spending of the Whitcomb Endowment's accumulated return on the summer education camp"),
          activityLine(
            "Net assets released from restrictions",
            "Spending the appropriated return on an education program satisfies the donor's purpose restriction. The $19,000 is reclassified to net assets without donor restrictions, the class in which the camp's expenses are reported.",
          ),
        ],
        [
          cell("The board's designation of $150,000 of cash as a land acquisition reserve"),
          activityLine(
            "No change in either class of net assets",
            "Only a donor or the law can restrict net assets. A board designation is an internal decision the board can reverse, so the $150,000 stays in net assets without donor restrictions. It is not revenue, a gain, or a release, though it may be shown as board-designated within that class.",
          ),
        ],
        [
          cell("Unrealized gains on the investments of the land acquisition reserve"),
          activityLine(
            "Investment return without donor restrictions",
            "The reserve is designated by the board, not restricted by a donor, so its $14,000 of unrealized gains is investment return without donor restrictions. An NFP has no other comprehensive income: unrealized gains go through the statement of activities.",
          ),
        ],
        [
          cell("Placing the solar array in service on August 12, Year 2"),
          activityLine(
            "Net assets released from restrictions",
            "A gift restricted to buying a long-lived asset is released when the asset is placed in service, unless the donor says how long it must be used. The release is the $60,000 restricted gift, not the $64,000 cost; the other $4,000 came from resources without donor restrictions.",
          ),
        ],
        [
          cell("The gift from the Tamsin Fund received on March 4, Year 2"),
          activityLine(
            "Contributions with donor restrictions",
            "The gift was restricted to trail maintenance. Because Marlow Creek has not elected to report same-year restricted gifts as unrestricted, the $30,000 is a contribution with donor restrictions when received, and spending it on trail repairs later in Year 2 is a $30,000 release.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using your answers in Part 1 and the exhibits, enter in column B each amount for Year 2 that Marlow Creek will report in its statement of activities.",
      ),
      ul(
        "Enter whole numbers.",
        "Enter a decrease as a negative number, using a leading minus sign.",
      ),
      grid("totals", [520, 300], [
        [head("Year 2 amount"), head("Amount ($)")],
        [
          cell("Net assets released from restrictions"),
          num(
            154000,
            "Education camp $19,000 + solar array placed in service $60,000 + trail repairs $30,000 + the Heller pledge, given for Year 2 operations, whose time restriction ended in Year 2, $45,000 = $154,000.",
          ),
        ],
        [
          cell("Change in net assets with donor restrictions"),
          num(
            -23000,
            "Increases: Okafor pledge $75,000 + Whitcomb return $26,000 + Tamsin gift $30,000 = $131,000. Less releases of $154,000: $131,000 - $154,000 = -$23,000. The board designation and the reserve's gains do not touch this class.",
          ),
        ],
        [
          cell("Change in net assets without donor restrictions"),
          num(
            37000,
            "Other contributions $512,000 + program fees $138,000 + reserve gains $14,000 + releases $154,000 = $818,000, less expenses of $596,000 + $121,000 + $64,000 = $781,000: $37,000. The nature-walk volunteers' time is not recognized, because it needs no specialized skills.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00012",
    title: "NFP contributions: promises to give, conditional grants, agency transfers, and contributed services",
    blueprint: "III-C",
    skill: "Application",
    reference: "/far/specialized-reporting/not-for-profit-accounting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "documents",
        "Gift and Grant Documents",
        p("**Harbor Lantern Family Services**\n**Summary of gift and grant documents, fiscal year ended June 30, Year 2**"),
        ul(
          "**Ostrander pledge (letter dated June 30, Year 2).** \"I unconditionally pledge $150,000 to support Harbor Lantern's general operations, payable $50,000 on each June 30 of Year 3, Year 4, and Year 5.\"",
          "**Kessler Foundation (letter dated January 15, Year 2).** The Foundation will give $60,000 for general operations if Harbor Lantern raises at least $60,000 in gifts from new donors between January 15 and May 31, Year 2; if it does not, the Foundation is released from its promise. Harbor Lantern passed $60,000 of new-donor gifts on May 20, Year 2, and raised $64,000 in all. The Foundation paid $20,000 on June 15, Year 2, and will pay the other $40,000 on September 30, Year 2.",
          "**Linwood Foundation (letter dated February 1, Year 2).** The Foundation will give $80,000 for general operations if Harbor Lantern is accredited by the National Council on Family Service Standards by December 31, Year 2. It advanced $30,000 on March 10, Year 2, which must be returned if accreditation is not granted by that date. The Council's site visit is scheduled for September, Year 2.",
          "**Rhee family (letter dated April 22, Year 2).** A gift of $12,000 \"for the youth counseling program.\" None of it had been spent by June 30, Year 2.",
          "**Gianna Ferrante (letter dated May 28, Year 2).** \"Please pass this $25,000 gift on to Eastgate Food Bank for its weekend meals program.\" The letter gives Harbor Lantern no power to redirect the gift, and Harbor Lantern and Eastgate, an unrelated charity, are not financially interrelated. Harbor Lantern sent the money to Eastgate on July 8, Year 2.",
          "**State Department of Labor workforce grant.** The state reimburses allowable costs of Harbor Lantern's job training program, up to $200,000, for July 1, Year 1, through June 30, Year 3, and receives no goods or services in return. Allowable costs incurred through June 30, Year 2: $140,000. Reimbursements received through June 30, Year 2: $100,000. The other $40,000 was billed to the state on June 30, Year 2.",
        ),
      ),
      exhibit(
        "services",
        "Donated Services Log",
        p("**Harbor Lantern Family Services**\n**Donated services, fiscal year ended June 30, Year 2**"),
        table(
          ["Volunteer", "Work performed", "Hours", "Value per hour ($)"],
          [
            [
              "Hollis Vance, licensed electrician",
              "Wired the shelter's new addition, which a contractor is building and Harbor Lantern is capitalizing",
              "80",
              "90",
            ],
            [
              "Mira Castellano, attorney",
              "Reviewed and negotiated two office leases. Harbor Lantern would otherwise have hired outside counsel.",
              "24",
              "350",
            ],
            ["Meal service volunteers", "Prepared and served evening meals at the shelter", "3,000", "15"],
          ],
          { widths: [190, null, 80, 130], align: ["left", "left", "right", "right"] },
        ),
        p(
          "Values are the volunteers' normal billing rates and, for meal service, the rate Harbor Lantern uses in its volunteer report.",
        ),
      ),
      exhibit(
        "entries",
        "Bookkeeper's Entries",
        p("**Harbor Lantern Family Services**\n**Entries recorded for selected receipts, fiscal year ended June 30, Year 2**"),
        table(
          ["Date", "Receipt", "Debit", "Credit", "Amount ($)"],
          [
            ["Mar. 10, Year 2", "Advance from Linwood Foundation", "Cash", "Contributions without donor restrictions", "30,000"],
            ["Apr. 22, Year 2", "Gift from the Rhee family", "Cash", "Contributions with donor restrictions", "12,000"],
            ["May 28, Year 2", "Gift from Gianna Ferrante", "Cash", "Contributions with donor restrictions", "25,000"],
            [
              "Various",
              "State workforce grant reimbursements",
              "Cash",
              "Contributions without donor restrictions",
              "100,000",
            ],
          ],
          { widths: [120, null, 70, 210, 100], align: ["left", "left", "left", "left", "right"] },
        ),
        p("No other entries have been recorded for these receipts or for the state grant."),
      ),
      exhibit(
        "controller",
        "Controller's Notes",
        p("**Harbor Lantern Family Services**\n**Notes for the year-end review of contributions**"),
        ul(
          "Harbor Lantern expects to collect 96% of each installment of the Ostrander pledge. Multi-year pledges are measured at the present value of expected collections, discounted at 6%.",
          "Present value of $1 at 6%: 1 year, 0.9434; 2 years, 0.8900; 3 years, 0.8396.",
          "Harbor Lantern has elected, and discloses, a policy of reporting conditional contributions whose donor restrictions are met in the same year the condition is met as contributions without donor restrictions.",
          "All amounts due from the Kessler Foundation and the state are expected to be collected in full.",
        ),
      ),
    ],
    body: [
      p(
        "Harbor Lantern Family Services is a nongovernmental not-for-profit entity that runs a family shelter, counseling services, and a job training program. Its fiscal year ends June 30. You are a senior accountant on Harbor Lantern's finance staff, reviewing contributions before the books for the fiscal year ended June 30, Year 2, are closed.",
      ),
      p(
        "**Part 1.** For each item in column A, enter in columns B and C the contribution revenue that Harbor Lantern should recognize for the year ended June 30, Year 2, by class of net assets. Use the information in the exhibits.",
      ),
      ul(
        "Enter whole numbers, rounded to the nearest dollar.",
        "If no contribution revenue of a class should be recognized, enter a zero.",
      ),
      grid("revenue", [330, 245, 245], [
        [
          head("Item"),
          head("Without donor restrictions ($)"),
          head("With donor restrictions ($)"),
        ],
        [
          cell("Ostrander pledge"),
          num(
            0,
            "None of the pledge is without donor restrictions at June 30, Year 2. Every installment is due in a later year, so the whole pledge carries an implied time restriction, even though it supports general operations.",
          ),
          num(
            128304,
            "Expected collections are 96% × $50,000 = $48,000 a year, and their present value is $48,000 × (0.9434 + 0.8900 + 0.8396) = $48,000 × 2.6730 = $128,304. Recording the $150,000 face amount, or $144,000 without discounting, overstates the contribution.",
          ),
        ],
        [
          cell("Kessler Foundation challenge grant"),
          num(
            20000,
            "The barrier, $60,000 of new-donor gifts by May 31, was overcome on May 20, so the whole $60,000 promise became unconditional and is revenue of this year. The $20,000 paid on June 15 for general operations is without donor restrictions.",
          ),
          num(
            40000,
            "The other $40,000 is not due until September 30, Year 2, in the next fiscal year, and nothing in the letter ties it to this year's activities. Like any promise payable in a later period, it carries an implied time restriction until it is collected: $40,000 with donor restrictions.",
          ),
        ],
        [
          cell("Donated services"),
          num(
            15600,
            "The electrician's work enhances a nonfinancial asset, the shelter addition: 80 × $90 = $7,200. The attorney's work needs specialized skills that she has and that Harbor Lantern would otherwise buy: 24 × $350 = $8,400. Total $15,600. The meal volunteers meet neither test, so their 3,000 hours are not recognized.",
          ),
          num(
            0,
            "Contributed services carry no donor restriction. They are used as they are received, or capitalized in the shelter addition, so none of the revenue is with donor restrictions.",
          ),
        ],
      ]),
      p(
        "**Part 2.** The bookkeeper recorded the four receipts listed in the *Bookkeeper's Entries* exhibit as shown there. For each receipt, prepare the journal entry, if any, needed to correct Harbor Lantern's accounts at June 30, Year 2.",
      ),
      ul(
        "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
        "Enter whole numbers.",
        "If no correcting entry is needed, check the No Entry Required box above the table.",
      ),
      p("**1.** The $30,000 advance from the Linwood Foundation, received March 10, Year 2."),
      journal(
        "linwood",
        CONTRIBUTION_ACCOUNTS,
        [
          dr("Contributions without donor restrictions", 30000),
          cr("Refundable advance", 30000),
        ],
        [
          "The Linwood promise has a barrier, accreditation by December 31, Year 2, and a right of return of the advance, so it is conditional. At June 30, Year 2, the barrier has not been overcome.",
          "Cash received before the barrier is overcome is a refundable advance, a liability. The entry removes the $30,000 from contribution revenue and records the liability. The unpaid $50,000 is not recorded; Harbor Lantern discloses it as a conditional promise.",
        ],
      ),
      p("**2.** The $12,000 gift from the Rhee family, received April 22, Year 2."),
      journal("rhee", CONTRIBUTION_ACCOUNTS, "none", [
        "A gift restricted to the youth counseling program is an unconditional contribution with donor restrictions when it is received. None of it was spent by June 30, Year 2, so it remains in that class. The bookkeeper's entry is right, and no correction is needed.",
      ]),
      p("**3.** The $25,000 gift from Gianna Ferrante, received May 28, Year 2."),
      journal(
        "ferrante",
        CONTRIBUTION_ACCOUNTS,
        [
          dr("Contributions with donor restrictions", 25000),
          cr("Due to Eastgate Food Bank", 25000),
        ],
        [
          "Ms. Ferrante named Eastgate Food Bank as the beneficiary and gave Harbor Lantern no variance power, and the two entities are not financially interrelated. Harbor Lantern is only an agent, so the $25,000 is a liability to Eastgate, not a contribution to Harbor Lantern in either class.",
          "The entry reverses the $25,000 of contributions with donor restrictions and records the amount due to Eastgate, which was paid on July 8, Year 2.",
        ],
      ),
      p("**4.** The state workforce grant."),
      journal(
        "workforce",
        CONTRIBUTION_ACCOUNTS,
        [
          dr("Grants receivable", 40000),
          cr("Contributions without donor restrictions", 40000),
        ],
        [
          "The grant is a contribution, because the state receives nothing of equal value, and incurring allowable costs is its barrier. Revenue is recognized as the costs are incurred, $140,000 through June 30, Year 2, not as reimbursements arrive, $100,000.",
          "The program restriction is met as the costs are incurred, so under Harbor Lantern's policy the revenue is without donor restrictions. The $40,000 still to be received carries no implied time restriction, because it reimburses costs of the current year, unlike the Kessler installment for general operations in a later period. The entry records the $40,000 receivable and the rest of the revenue: $140,000 - $100,000 = $40,000.",
        ],
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00013",
    title: "NFP expenses by nature and function: joint costs of activities with a fundraising appeal",
    blueprint: "I-B-2",
    skill: "Application",
    reference: "/far/specialized-reporting/not-for-profit-accounting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "memo",
        "Memo from Director of Development",
        fields(
          ["To:", "Controller"],
          ["From:", "Director of Development"],
          ["Date:", "January 12, Year 3"],
          ["Subject:", "Year 2 activities that included an appeal for gifts"],
        ),
        p("You asked for a description of each activity in Year 2 that combined an appeal for gifts with other content."),
        p(
          "**Read Together mailing.** In April we mailed 40,000 Read Together packets to households with children under age 8 in the six zip codes where third-grade reading scores are lowest. The addresses came from school district enrollment data and public library card records; we did not use our donor list. Each packet has a calendar and tips that ask parents to read with their child for 20 minutes every day, a card to request free books, and a one-page appeal with a donation envelope. We mail the same calendar and tips, without the appeal, every fall. The April packets cost $90,000 to print and mail and brought in $36,000 of gifts and 2,100 book requests.",
        ),
        p(
          "**Spring Appeal letter.** In May we mailed the Spring Appeal letter to the 12,000 people who have given $100 or more in the last three years. It describes adult literacy rates in the county and what our tutors achieved last year, and it asks for a gift. It cost $40,000 to print and mail.",
        ),
        p(
          "**Telephone campaign.** In October, Dialpoint Outreach called parents in the same six zip codes. The script invited them to enroll their children in our free summer reading program and asked for a gift. Dialpoint is paid 30% of the contributions it raises and nothing else. The campaign raised $80,000, so its fee was $24,000.",
        ),
      ),
      exhibit(
        "criteria",
        "Joint Cost Policy",
        p("**Brightwater Literacy Alliance**\n**Accounting manual, section 7: Joint activities**"),
        p(
          "A joint activity combines fundraising with a program or management and general component. Under ASC 958-720, its costs are allocated among functions only if all three criteria below are met. If any criterion is not met, all costs of the activity are reported as fundraising, except the cost of goods or services given to donors in exchange.",
        ),
        ul(
          "**Purpose.** The activity's purpose includes accomplishing program or management and general functions. A program component must call for specific action by the audience that will help accomplish the mission. The criterion is not met if a majority of the compensation or fees of any party performing any part of the activity depends on the contributions raised.",
          "**Audience.** The audience is selected because it needs, or can take, the action the program component calls for. The criterion is presumed not met if the audience was selected from prior donors or otherwise for its ability or likelihood to give.",
          "**Content.** The activity supports program or management and general functions. A program component calls for specific action that will help accomplish the mission.",
        ),
        p(
          "Brightwater allocates the joint costs of an activity that meets all three criteria by the physical units method, based on each component's share of the content. In the Read Together packet, the program component is 65% of the content and the appeal 35%.",
        ),
      ),
      exhibit(
        "detail",
        "Expense Detail",
        p(
          "**Brightwater Literacy Alliance**\n**Printing and postage, and professional fees, year ended December 31, Year 2**",
        ),
        table(
          ["Account", "Vendor or item", "Amount ($)"],
          [
            ["Printing and postage", "Read Together packets (April)", "90,000"],
            ["Printing and postage", "Spring Appeal letter (May)", "40,000"],
            ["Printing and postage", "Tutor workbooks and classroom materials", "35,000"],
            ["Printing and postage", "Board meeting packets and printed copies of the audited financial statements", "10,000"],
            ["**Total printing and postage**", "", "**175,000**"],
            ["Professional fees", "Dialpoint Outreach, telephone campaign", "24,000"],
            ["Professional fees", "Fenwick & Ames LLP, annual audit", "18,000"],
            ["Professional fees", "Dr. Lena Ortiz, design of the adult literacy curriculum", "15,000"],
            ["Professional fees", "PayRight, payroll processing", "7,000"],
            ["**Total professional fees**", "", "**64,000**"],
          ],
          { widths: [200, null, 120], align: ["left", "left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Brightwater Literacy Alliance is a nongovernmental not-for-profit entity that teaches adults to read and promotes early childhood literacy. Its fiscal year ends December 31. You are a staff accountant at Brightwater, and the controller has asked you to finish the analysis of expenses by nature and function for the year ended December 31, Year 2.",
      ),
      p(
        "**Part 1.** Each activity in column A combined an appeal for gifts with other content. Using the exhibits, select in column B how Brightwater should report the costs of each activity. " +
          ANY_TIMES,
      ),
      grid("joint", [400, 415], [
        [head("Activity"), head("Reporting of the activity's costs")],
        [
          cell("Read Together mailing (April)"),
          jointTreatment(
            "Allocate between program services and fundraising",
            "All three criteria are met. Purpose and content: the packet calls for a specific action that furthers the mission, reading with a child 20 minutes a day, and Brightwater mails the same tips without an appeal each fall. Audience: households chosen from school and library records for their need, not from the donor list. The costs are allocated.",
          ),
        ],
        [
          cell("Spring Appeal letter (May)"),
          jointTreatment(
            "Report entirely as fundraising",
            "The audience was drawn from past donors who gave $100 or more, and the letter asks for nothing but a gift, so the audience, content, and purpose criteria all fail. When any criterion fails, all of the activity's costs are fundraising.",
          ),
        ],
        [
          cell("Telephone campaign (October)"),
          jointTreatment(
            "Report entirely as fundraising",
            "All of Dialpoint's fee depends on the contributions raised, so the purpose criterion fails under the compensation test, even though the audience and the call to enroll would satisfy the other two. All of the cost is fundraising.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each natural classification in column A, enter in columns B, C, and D the amount to report under each function in Brightwater's analysis of expenses by nature and function.",
      ),
      ul("Enter whole numbers.", "If none of an expense belongs to a function, enter a zero."),
      grid("functions", [260, 185, 185, 185], [
        [
          head("Natural classification"),
          head("Program services ($)"),
          head("Management and general ($)"),
          head("Fundraising ($)"),
        ],
        [
          cell("Printing and postage"),
          num(
            93500,
            "Tutor workbooks and classroom materials, $35,000, plus the program share of the Read Together packets, 65% × $90,000 = $58,500: $93,500.",
          ),
          num(
            10000,
            "Board meeting packets and copies of the audited statements serve governance and the oversight of the organization as a whole: $10,000.",
          ),
          num(
            71500,
            "The fundraising share of Read Together, 35% × $90,000 = $31,500, plus all of the Spring Appeal, $40,000: $71,500. None of the Spring Appeal is program, because that activity fails the criteria.",
          ),
        ],
        [
          cell("Professional fees"),
          num(
            15000,
            "Designing the adult literacy curriculum is part of the program itself: $15,000.",
          ),
          num(
            25000,
            "The audit fee, $18,000, and payroll processing, $7,000, support the organization as a whole: $25,000.",
          ),
          num(
            24000,
            "Dialpoint's fee, 30% × $80,000 = $24,000, is fundraising in full, because the telephone campaign fails the purpose criterion.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00014",
    title: "NFP statement of cash flows and cash in the statement of financial position",
    blueprint: "I-B-3",
    skill: "Application",
    reference: "/far/specialized-reporting/not-for-profit-accounting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "activities",
        "Statement of Activities",
        p("**Juniper Ridge Music Conservatory**\n**Statement of activities (condensed), year ended December 31, Year 2**"),
        table(
          ["", "Without donor restrictions ($)", "With donor restrictions ($)", "Total ($)"],
          [
            ["Tuition and fees", "1,640,000", "0", "1,640,000"],
            ["Contributions of cash and other financial assets", "420,000", "410,000", "830,000"],
            ["Contributions of nonfinancial assets", "600,000", "0", "600,000"],
            ["Investment return, net", "104,000", "0", "104,000"],
            ["Net assets released from restrictions", "95,000", "(95,000)", "0"],
            ["Program services", "(1,560,000)", "0", "(1,560,000)"],
            ["Management and general", "(310,000)", "0", "(310,000)"],
            ["Fundraising", "(124,000)", "0", "(124,000)"],
            ["**Change in net assets**", "**865,000**", "**315,000**", "**1,180,000**"],
          ],
          { widths: [null, 175, 165, 120], align: ["left", "right", "right", "right"] },
        ),
        p(
          "Investment return is interest and dividends received in cash, $24,000, a realized gain of $18,000, and net unrealized gains of $62,000. Expenses include depreciation of $145,000 and mortgage interest of $58,000, paid in cash.",
        ),
      ),
      exhibit(
        "notes",
        "Controller's Notes",
        p("**Juniper Ridge Music Conservatory**\n**Notes on Year 2 transactions for the statement of cash flows**"),
        ul(
          "**March 2.** The Ellery Foundation gave $120,000 in cash, restricted by the Foundation to buying grand pianos. On September 14, two pianos were bought for $95,000 and placed in service. The other $25,000 is held in cash for a third piano to be bought in Year 3.",
          "**April 18.** Tobias Hargrove gave $100,000 in cash with no restrictions. The board voted to set it aside for a future expansion of the recital hall.",
          "**May 5.** The Corliss family donated an annex building next to the campus, with a fair value of $600,000. The gift has no donor stipulations.",
          "**June 11.** A donor gave shares of a listed company, with a fair value of $30,000, with no restrictions. Under Juniper Ridge's policy, which places no limits on selling donated securities, the shares were sold for $30,000 three days later.",
          "**August 20.** Investments with a carrying amount of $162,000 were sold for $180,000. Purchases of investments during Year 2 were $310,000.",
          "**September 30.** The Whitley Trust gave $40,000 in cash, restricted to the youth orchestra's Year 3 season. None has been spent.",
          "**December 28.** Ada Lindgren gave $250,000 in cash to create a permanent endowment for scholarships. The cash is in a separate bank account and has not yet been invested.",
          "Principal payments on the mortgage note were $80,000. Juniper Ridge borrowed nothing during Year 2.",
        ),
      ),
      exhibit(
        "balances",
        "Selected Balances",
        p("**Juniper Ridge Music Conservatory**\n**Selected balances from the general ledger**"),
        table(
          ["Account", "Dec. 31, Year 2 ($)", "Dec. 31, Year 1 ($)"],
          [
            ["Cash in all bank accounts", "750,000", "410,000"],
            ["Tuition receivable", "85,000", "60,000"],
            ["Prepaid expenses", "26,000", "30,000"],
            ["Investments, at fair value", "1,450,000", "1,240,000"],
            ["Land, buildings, and equipment, net", "3,450,000", "2,900,000"],
            ["Accounts payable", "74,000", "62,000"],
            ["Tuition received in advance", "131,000", "122,000"],
            ["Mortgage note payable", "920,000", "1,000,000"],
          ],
          { widths: [null, 170, 170], align: ["left", "right", "right"] },
        ),
        p("No cash at December 31, Year 1, was restricted by donors. Juniper Ridge has no other cash equivalents."),
      ),
    ],
    body: [
      p(
        "Juniper Ridge Music Conservatory is a nongovernmental not-for-profit entity whose fiscal year ends December 31. You are a senior accountant at the CPA firm that prepares its financial statements. Juniper Ridge presents its statement of cash flows by the indirect method, and its statement of financial position reports cash that donors have restricted to long-term purposes apart from cash and cash equivalents available for current use.",
      ),
      p(
        "**Part 1.** Using the exhibits, select in column B how each item in column A is reported in Juniper Ridge's statement of cash flows for the year ended December 31, Year 2. " +
          ANY_TIMES,
      ),
      grid("classification", [470, 345], [
        [head("Item"), head("Classification")],
        [
          cell("Cash received from Ada Lindgren on December 28"),
          cashFlowClass(
            "Financing activities",
            "Contributions that donors restrict to establishing or increasing an endowment are financing inflows, like other long-term financing, not operating inflows.",
          ),
        ],
        [
          cell("Cash received from the Whitley Trust on September 30"),
          cashFlowClass(
            "Operating activities",
            "The gift is restricted to a program, the Year 3 season, not to a long-term purpose such as an endowment or a long-lived asset, so it is an operating inflow like other contributions.",
          ),
        ],
        [
          cell("Cash received from the Ellery Foundation on March 2"),
          cashFlowClass(
            "Financing activities",
            "A contribution that the donor restricts to buying long-lived assets, here pianos, is a financing inflow, whether or not the assets have been bought yet.",
          ),
        ],
        [
          cell("Purchase of the two pianos on September 14"),
          cashFlowClass(
            "Investing activities",
            "Buying equipment is an investing outflow of $95,000. That a restricted gift paid for it does not change its class; the gift itself was a financing inflow.",
          ),
        ],
        [
          cell("Cash received from Tobias Hargrove on April 18"),
          cashFlowClass(
            "Operating activities",
            "The gift has no donor restriction. The board's decision to set it aside for the recital hall is an internal designation, so the $100,000 remains an operating inflow.",
          ),
        ],
        [
          cell("Annex building donated by the Corliss family"),
          cashFlowClass(
            "Noncash investing and financing activity (disclosed)",
            "Receiving a building as a gift involves no cash. It is disclosed as a noncash investing and financing activity, and its $600,000 is subtracted from the change in net assets in the operating section.",
          ),
        ],
        [
          cell("Proceeds from selling the donated shares on June 14"),
          cashFlowClass(
            "Operating activities",
            "Donated securities with no donor restriction that the NFP converts to cash nearly immediately, with no limits of its own on selling them, produce cash classified as if the gift had been cash: an operating inflow, not an investing one.",
          ),
        ],
      ]),
      p("**Part 2.** Using the exhibits, enter the following amounts for Year 2."),
      ul(
        "Enter whole numbers.",
        "Enter a net cash outflow as a negative number, using a leading minus sign.",
      ),
      grid("amounts", [560, 260], [
        [head("Amount"), head("Amount ($)")],
        [
          cell("Net cash provided by (used in) operating activities"),
          num(
            275000,
            "$1,180,000 change in net assets + $145,000 depreciation - $62,000 unrealized gains - $18,000 realized gain - $250,000 endowment gift - $120,000 piano gift - $600,000 donated building - $25,000 increase in tuition receivable + $12,000 increase in payables + $4,000 decrease in prepaids + $9,000 increase in tuition received in advance = $275,000. The donated shares need no adjustment: their $30,000 of revenue came in as $30,000 of operating cash.",
          ),
        ],
        [
          cell("Net cash provided by (used in) financing activities"),
          num(
            290000,
            "Endowment gift $250,000 + piano gift $120,000 - mortgage principal $80,000 = $290,000. Interest paid is an operating outflow.",
          ),
        ],
        [
          cell(
            "Cash and cash equivalents in the statement of financial position at December 31, Year 2 (excluding cash restricted by donors to long-term purposes)",
          ),
          num(
            475000,
            "Cash of $750,000 less the $250,000 endowment gift and the $25,000 left from the piano gift, both restricted to long-term purposes: $475,000. The Whitley gift is restricted to next year's program, not to a long-term purpose, and the Hargrove gift is only board-designated, so both stay in cash and cash equivalents.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00015",
    title: "Governmental funds: measurement focus and basis of accounting by fund type",
    blueprint: "I-C-2",
    skill: "Application",
    reference: "/far/specialized-reporting/governmental-accounting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "funds",
        "Fund Descriptions",
        fields(
          ["To:", "New staff accountants"],
          ["From:", "Finance Director, City of Ashford Falls"],
          ["Date:", "January 6, Year 3"],
          ["Subject:", "The city's funds"],
        ),
        p("Here is a short description of each fund you will work with this year."),
        ul(
          "**General Fund.** Police, fire, parks, and administration, financed mainly by property and sales taxes.",
          "**Motor Fuel Tax Fund.** The city's share of the state motor fuel tax, which state law requires to be spent on street maintenance.",
          "**Cemetery Perpetual Care Fund.** Gifts from families whose gift terms require the money to be invested permanently. Only the earnings may be spent, to maintain the city-owned cemetery.",
          "**Fleet Services Fund.** The city garage, which maintains the vehicles of all city departments and bills each department at cost.",
          "**County Tax Collections Fund.** Property taxes the city collects for Ashford County under an intergovernmental agreement and remits to the county each month.",
          "**Water Utility Fund.** Sells water to residents and businesses at rates set to recover all costs, including depreciation and debt service.",
        ),
      ),
      exhibit(
        "transactions",
        "Year 2 Transactions",
        p("**City of Ashford Falls**\n**Selected transactions, year ended December 31, Year 2**"),
        ol(
          "On July 1, Year 2, the General Fund bought police radios for $80,000 in cash, and the Water Utility Fund bought meter-reading equipment for $80,000 in cash. Both have five-year useful lives.",
          "Employees of both funds earned vacation leave in Year 2 that they are expected to use in Year 3: $46,000 in the General Fund and $12,000 in the Water Utility Fund. No employee left the city in Year 2, and none of the leave was due and payable at December 31, Year 2.",
          "In December, Year 2, the General Fund billed $38,000 of ambulance fees and the Water Utility Fund billed $210,000 of water charges. Both amounts are expected to be collected in April, Year 3.",
        ),
        p(
          "The city's availability period is 60 days after year-end for property taxes and for all other revenues of its governmental funds.",
        ),
      ),
    ],
    body: [
      p(
        "The City of Ashford Falls has a December 31 fiscal year-end. You are a staff accountant in the city's finance department, preparing to draft the Year 2 fund financial statements.",
      ),
      p(
        "**Part 1.** Using the *Fund Descriptions* exhibit, select in column B the measurement focus and basis of accounting that each fund in column A uses in the city's fund financial statements. " +
          ANY_TIMES,
      ),
      grid("focus", [470, 345], [
        [head("Fund"), head("Measurement focus; basis of accounting")],
        [
          cell("Motor Fuel Tax Fund"),
          focusAndBasis(
            "Current financial resources; modified accrual",
            "A tax that state law restricts to street maintenance is accounted for in a special revenue fund, a governmental fund. Governmental funds use the current financial resources focus and the modified accrual basis.",
          ),
        ],
        [
          cell("Cemetery Perpetual Care Fund"),
          focusAndBasis(
            "Current financial resources; modified accrual",
            "Resources whose earnings, but not principal, may be spent for the city's own program are a permanent fund. A permanent fund is a governmental fund, even though it holds an endowment, so it uses the current financial resources focus and modified accrual.",
          ),
        ],
        [
          cell("Fleet Services Fund"),
          focusAndBasis(
            "Economic resources; accrual",
            "A garage that serves other city departments at cost is an internal service fund, a proprietary fund. Proprietary funds use the economic resources focus and the accrual basis, like a business.",
          ),
        ],
        [
          cell("County Tax Collections Fund"),
          focusAndBasis(
            "Economic resources; accrual",
            "Taxes collected for another government and not held in a trust are a custodial fund, a fiduciary fund. Fiduciary funds, custodial funds included, use the economic resources focus and the accrual basis. \"No measurement focus\" described the former agency funds.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each transaction in the *Year 2 Transactions* exhibit, select in columns B and C how each fund reports its part of the transaction in its Year 2 fund financial statements. For transaction 3, each fund records a receivable; select how it reports the other side of the entry. " +
          ANY_TIMES,
      ),
      grid("reporting", [330, 245, 245], [
        [head("Transaction"), head("General Fund"), head("Water Utility Fund")],
        [
          cell("1. Equipment bought for cash on July 1, Year 2"),
          fundReporting(
            "Expenditure",
            "Under the current financial resources focus, the General Fund reports the $80,000 spent on radios as a capital outlay expenditure. It reports no capital asset and records no depreciation.",
          ),
          fundReporting(
            "Capital asset",
            "Under the economic resources focus, the Water Utility Fund capitalizes the $80,000 of equipment and depreciates it over five years, as a business would.",
          ),
        ],
        [
          cell("2. Vacation leave earned in Year 2, to be used in Year 3"),
          fundReporting(
            "Not reported in the fund",
            "A governmental fund reports a liability and expenditure for compensated absences only when they mature, that is, come due for payment. None of the $46,000 had matured at year-end, so the General Fund reports nothing; the liability appears only in the government-wide statements.",
          ),
          fundReporting(
            "Expense and liability",
            "On the accrual basis, leave is an expense, and a liability, when employees earn it and are expected to use it. The Water Utility Fund reports $12,000 of expense and a $12,000 liability.",
          ),
        ],
        [
          cell("3. Charges billed in December, Year 2, to be collected in April, Year 3"),
          fundReporting(
            "Deferred inflow of resources",
            "Modified accrual revenue must be measurable and available. Collection in April falls outside the 60-day availability period, so the General Fund records the $38,000 receivable with a deferred inflow of resources, recognizing the revenue when it becomes available.",
          ),
          fundReporting(
            "Revenue",
            "On the accrual basis there is no availability test. The water was delivered in Year 2, so the Water Utility Fund reports the $210,000 as revenue of Year 2, whenever it is collected.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00016",
    title: "Purpose of funds: selecting the fund that reports each activity",
    blueprint: "I-C-2",
    skill: "Application",
    reference: "/far/specialized-reporting/governmental-accounting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "memo",
        "Memo from Finance Director",
        fields(
          ["To:", "Fund accounting consultant"],
          ["From:", "Finance Director, City of Larkhaven"],
          ["Date:", "May 4, Year 2"],
          ["Subject:", "Activities that begin in fiscal Year 3"],
        ),
        p(
          "The city will take on several new activities when fiscal Year 3 begins on July 1, Year 2. Please recommend the fund in which each should be reported. Excerpts from the documents behind them are in the other exhibit.",
        ),
        ul(
          "**Motor fuel tax.** Under a new state program, the city will receive about $2,400,000 a year of state motor fuel tax, which makes up nearly all of the resources for street maintenance.",
          "**Westside branch library.** Construction of a new branch library, financed by $6,000,000 of general obligation bonds and a $1,000,000 state grant.",
          "**Golf course.** The city is buying the Fox Hollow golf course from a private owner and will run it as a public course.",
          "**Fleet garage.** The city garage will repair vehicles of all city departments, at cost. Two neighboring towns have also signed up; their work is expected to be about 25% of the garage's total.",
          "**Investment pool.** The city will invest the cash of the Larkhaven School District and the Larkhaven Library District, separate governments, alongside its own, in one pool. The pool will be held under a trust agreement: the city is not a beneficiary of the districts' shares, which may be used only for the districts and are legally protected from the city's creditors.",
          "The city's general operating budget for fiscal Year 3 is $48,000,000.",
        ),
      ),
      exhibit(
        "excerpts",
        "Document Excerpts",
        p("**City of Larkhaven**\n**Excerpts from ordinances, agreements, and gift instruments**"),
        ol(
          "**State Motor Fuel Tax Act, section 14.** \"Amounts distributed to a municipality under this Act shall be used only for the construction, maintenance, and repair of public streets.\"",
          "**Ordinance 22-41 (golf course).** \"Green fees and other charges of the Fox Hollow golf course shall be set each year at amounts sufficient to recover the course's operating costs, depreciation, and debt service.\"",
          "**Will of Eleanor Marsh.** \"I leave $2,000,000 to the City of Larkhaven. The principal shall be invested and never spent, and the income shall be used only to maintain the city-owned Marsh Botanical Garden.\"",
          "**Ordinance 22-37 (Westside library bonds), section 8.** \"A property tax shall be levied each year at a rate sufficient to pay the principal of and interest on the bonds as they come due. The proceeds of the tax shall be kept in a separate fund of the City and used for no other purpose.\"",
          "**Linden Avenue Special Assessment District.** The district's bondholders will be repaid solely from assessments levied on the property owners on Linden Avenue who benefit from the new sidewalks. The city will collect the assessments and pay them to the bondholders. State law bars the city from paying the bonds from any other source, and the city is not obligated for them in any manner.",
        ),
      ),
    ],
    body: [
      p(
        "The City of Larkhaven has a June 30 fiscal year-end. You are a consultant helping the city's finance director set up its funds for fiscal Year 3.",
      ),
      p(
        "Using the information in the exhibits, select in column B the fund in which the city should report each activity in column A. " +
          ANY_TIMES,
      ),
      grid("funds", [470, 345], [
        [head("Activity"), head("Fund")],
        [
          cell("Receipts of the state motor fuel tax and their use for street maintenance"),
          fundType(
            "Special revenue fund",
            "The motor fuel tax is a specific revenue source restricted by state law to a purpose other than debt service or capital projects, and it is most of what the street program spends. A special revenue fund reports it.",
          ),
        ],
        [
          cell("Construction of the Westside branch library"),
          fundType(
            "Capital projects fund",
            "Bond proceeds and a grant restricted to building a general capital facility are reported in a capital projects fund. Repaying the bonds later belongs in a debt service fund, and the library itself appears only in the government-wide statements.",
          ),
        ],
        [
          cell("Operation of the Fox Hollow golf course"),
          fundType(
            "Enterprise fund",
            "The course charges the public, and Ordinance 22-41 sets its fees to recover its costs, including depreciation and debt service. An activity whose pricing policy recovers its capital costs must be an enterprise fund.",
          ),
        ],
        [
          cell("Operation of the fleet garage"),
          fundType(
            "Internal service fund",
            "The garage serves city departments at cost. Outside towns may use an internal service fund as long as the city remains the predominant participant; at about 75% of the work, it does, so an enterprise fund is not required.",
          ),
        ],
        [
          cell("The Marsh bequest for the botanical garden"),
          fundType(
            "Permanent fund",
            "Principal that must be kept intact, with only its earnings spent on the government's own program (a city-owned garden), is reported in a permanent fund, a governmental fund.",
          ),
        ],
        [
          cell("The property tax levied to pay the Westside library bonds"),
          fundType(
            "Debt service fund",
            "Ordinance 22-37 restricts the tax to paying the principal and interest of the city's general obligation bonds and requires a separate fund, so it is reported in a debt service fund. A special revenue fund is for restricted revenues spent on purposes other than debt service or capital projects.",
          ),
        ],
        [
          cell("Collection of the Linden Avenue assessments and payment of the bondholders"),
          fundType(
            "Custodial fund",
            "Because the city is not obligated in any manner for the special assessment debt, it only collects the assessments and passes them to the bondholders, as an agent. A custodial fund reports the debt service; a debt service fund would be used if the city were obligated in some manner.",
          ),
        ],
        [
          cell("The school district's and library district's shares of the investment pool"),
          fundType(
            "Investment trust fund",
            "The external portion of an investment pool that a government sponsors for other, legally separate governments is reported in an investment trust fund when, as here, it is held in a qualifying trust; without one, it would be a custodial fund. The city's own share stays in its own funds.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00017",
    title: "NFP notes: liquidity and availability of financial assets within one year",
    blueprint: "I-B-4",
    skill: "Application",
    reference: "/far/specialized-reporting/nfp-statement-of-financial-position",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "position",
        "Statement of Financial Position",
        p("**Fernhill Community Health Clinic**\n**Statement of financial position, June 30, Year 3**"),
        table(
          ["", "Amount ($)"],
          [
            ["**Assets**", ""],
            ["Cash and cash equivalents", "640,000"],
            ["Cash restricted for building project", "120,000"],
            ["Patient accounts receivable, net", "185,000"],
            ["Grants receivable", "90,000"],
            ["Pledges receivable, net", "310,000"],
            ["Prepaid expenses", "22,000"],
            ["Inventory of medical supplies", "48,000"],
            ["Investments, at fair value", "1,650,000"],
            ["Beneficial interest in perpetual trust", "400,000"],
            ["Land, buildings, and equipment, net", "2,100,000"],
            ["**Total assets**", "**5,565,000**"],
            ["**Liabilities**", ""],
            ["Accounts payable and accrued expenses", "310,000"],
            ["Note payable", "600,000"],
            ["**Total liabilities**", "**910,000**"],
            ["**Net assets**", ""],
            ["Without donor restrictions (including $300,000 designated by the board)", "2,925,000"],
            ["With donor restrictions", "1,730,000"],
            ["**Total net assets**", "**4,655,000**"],
            ["**Total liabilities and net assets**", "**5,565,000**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "notes",
        "Controller's Notes",
        p("**Fernhill Community Health Clinic**\n**Notes for the liquidity disclosure, June 30, Year 3**"),
        ul(
          "**Pledges receivable, net.** $70,000 is due from donors by March 31, Year 4, for general operations. The other $240,000, net of the allowance and the discount, is restricted by donors to the new clinic building and is due in fiscal Years 5 through 7.",
          "**Cash restricted for building project.** Gifts that donors restricted to building the new clinic, on which construction will begin in fiscal Year 5.",
          "**Grants receivable.** Billed under a state cost-reimbursement grant for costs already incurred; collected within 60 days.",
          "**Investments.** A perpetual endowment of $900,000 (the donors' original gifts of $750,000 and $150,000 of accumulated return that the board has not appropriated); a board-designated operating reserve of $300,000, which the board's policy allows to be used only in a financial emergency, by a vote of the board; and $450,000 of other marketable securities with no restrictions, which can be sold within a few days.",
          "**Beneficial interest in perpetual trust.** The Ravel family trust, held and managed by Second National Bank, pays its income to Fernhill forever. Fernhill will never receive the trust's principal.",
          "**Line of credit.** Fernhill has an unused $250,000 line of credit with Second National Bank, available through June 30, Year 5.",
          "**Expenses.** Operating expenses are about $4,380,000 a year. The board's goal is to keep financial assets available equal to at least 90 days of expenses.",
        ),
      ),
      exhibit(
        "policy",
        "Liquidity Policy",
        p("**Fernhill Community Health Clinic**\n**Board policy on liquidity reporting (excerpt)**"),
        p(
          "Financial assets available to meet cash needs for general expenditures within one year are the clinic's financial assets at the date of the statement of financial position, less amounts that are not available because they (1) will not be converted to cash within one year, (2) are restricted by donors to long-term purposes or to be held in perpetuity, or (3) are designated by the board for a specific purpose. General expenditures include the costs of the clinic's ongoing programs and its support services.",
        ),
      ),
    ],
    body: [
      p(
        "Fernhill Community Health Clinic is a nongovernmental not-for-profit entity whose fiscal year ends June 30. You are a senior accountant at the CPA firm that prepares Fernhill's financial statements, and you are drafting the note on liquidity and the availability of financial assets for the year ended June 30, Year 3.",
      ),
      p(
        "**Part 1.** Using the exhibits, select in column B how each item in column A is treated in the quantitative information in the liquidity note: the table of financial assets available for general expenditures within one year of June 30, Year 3. " +
          ANY_TIMES,
      ),
      grid("treatment", [400, 415], [
        [head("Item"), head("Treatment in the table")],
        [
          cell("The unused $250,000 line of credit"),
          liquidityTreatment(
            "Left out of the table: described only in the qualitative information",
            "An unused line of credit is not an asset at all, only the bank's promise to lend, and drawing on it would bring an equal liability. It belongs in the qualitative description of how Fernhill manages its liquidity, not in the total of available financial assets.",
          ),
        ],
        [
          cell("Inventory of medical supplies"),
          liquidityTreatment(
            "Left out of the table: not a financial asset",
            "The table starts from financial assets: cash, receivables, and investments. Supplies, like prepaid expenses and property, will be used rather than converted to cash, so they never enter the table.",
          ),
        ],
        [
          cell("Pledges of $70,000 for general operations, due by March 31, Year 4"),
          liquidityTreatment(
            "Included as available for general expenditures",
            "The pledges carry an implied time restriction, but it ends when they are collected within the year, and the donors set no purpose other than general operations. Under the policy they are available, even though they are in net assets with donor restrictions today.",
          ),
        ],
        [
          cell("Beneficial interest in the Ravel family trust"),
          liquidityTreatment(
            "Included in financial assets, then subtracted as not available",
            "The beneficial interest is a financial asset, a right to cash flows, so it is part of total financial assets. Fernhill will never receive the trust's principal, which is held in perpetuity, so the whole $400,000 is subtracted.",
          ),
        ],
        [
          cell("Board-designated operating reserve"),
          liquidityTreatment(
            "Included in financial assets, then subtracted as not available",
            "The reserve is invested in financial assets, which are counted, but the board has set them aside for emergencies. A board designation is an internal limit, so the $300,000 is subtracted, even though it remains in net assets without donor restrictions.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Complete the table that Fernhill will present in the note. Enter whole numbers, and enter every amount, including the amounts subtracted, as a positive number.",
      ),
      grid("table", [560, 260], [
        [head("June 30, Year 3"), head("Amount ($)")],
        [
          cell("Total financial assets"),
          num(
            3395000,
            "Cash $640,000 + restricted cash $120,000 + patient receivables $185,000 + grants receivable $90,000 + pledges $310,000 + investments $1,650,000 + beneficial interest $400,000 = $3,395,000. Prepaid expenses, supplies, and property are not financial assets.",
          ),
        ],
        [
          cell("Less: amounts not available because of donor restrictions"),
          num(
            1660000,
            "Cash restricted for the building $120,000 + building pledges $240,000 + perpetual endowment $900,000 + beneficial interest $400,000 = $1,660,000. Subtracting all $1,730,000 of net assets with donor restrictions would wrongly include the $70,000 of pledges for general operations that will be collected within the year.",
          ),
        ],
        [
          cell("Less: amounts designated by the board"),
          num(
            300000,
            "The operating reserve of $300,000 can be spent only by a vote of the board in an emergency, so it is subtracted as an internal limit.",
          ),
        ],
        [
          cell("Financial assets available for general expenditures within one year"),
          num(
            1435000,
            "$3,395,000 - $1,660,000 - $300,000 = $1,435,000. The unused line of credit is not added; it is described in the qualitative information.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00018",
    title: "Special purpose frameworks: converting cash basis records to the accrual basis",
    blueprint: "I-E",
    skill: "Application",
    reference: "/far/specialized-reporting/modified-cash-basis",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "cash",
        "Cash Receipts and Disbursements",
        p("**Calloway & Reyes Design Studio, LLC**\n**Summary of cash receipts and disbursements, year ended December 31, Year 2**"),
        table(
          ["", "Amount ($)"],
          [
            ["**Receipts**", ""],
            ["Collections of design fees from clients", "1,284,000"],
            ["Proceeds of bank loan, July 1", "150,000"],
            ["**Total receipts**", "**1,434,000**"],
            ["**Disbursements**", ""],
            ["Salaries and wages", "612,000"],
            ["Office and printing supplies (payments to suppliers)", "96,000"],
            ["Office rent", "85,500"],
            ["Plotter and workstations, April 1", "90,000"],
            ["Distributions to members", "200,000"],
            ["**Total disbursements**", "**1,083,500**"],
            ["**Excess of receipts over disbursements**", "**350,500**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "balances",
        "Year-End Balances",
        p("**Calloway & Reyes Design Studio, LLC**\n**Balances gathered for the accrual-basis income statement**"),
        table(
          ["", "Dec. 31, Year 1 ($)", "Dec. 31, Year 2 ($)"],
          [
            ["Client accounts receivable (gross)", "96,000", "118,000"],
            ["Allowance for credit losses", "6,000", "7,500"],
            ["Client retainers (fees collected before the work is done)", "22,000", "15,000"],
            ["Accounts payable to suppliers of office and printing supplies", "8,000", "11,500"],
            ["Office and printing supplies on hand", "14,000", "12,000"],
            ["Accrued salaries and wages", "18,000", "21,000"],
            ["Prepaid rent", "14,000", "15,000"],
          ],
          { widths: [null, 160, 160], align: ["left", "right", "right"] },
        ),
      ),
      exhibit(
        "info",
        "Additional Information",
        p("**Calloway & Reyes Design Studio, LLC**\n**Notes from the office manager**"),
        ul(
          "Client accounts of $9,000 were written off as uncollectible during Year 2. No written-off accounts were recovered. The allowance balances are the studio's estimates of expected credit losses on the receivables at each date.",
          "Depreciation for Year 2 on the equipment owned all year is $30,000. The plotter and workstations bought on April 1, Year 2, have a five-year useful life and no salvage value; the studio depreciates equipment straight-line.",
          "The bank loan of $150,000, received July 1, Year 2, bears interest at 8% a year. Interest is payable each June 30, beginning June 30, Year 3, and the principal is due June 30, Year 6.",
          "The studio files its federal return as a partnership, on the cash method. It completed 410 client projects in Year 2.",
        ),
      ),
    ],
    body: [
      p(
        "Calloway & Reyes Design Studio, LLC, is an interior design firm with a December 31 year-end. It keeps its books on the cash basis. Its bank has asked for an income statement for Year 2 on the accrual basis under U.S. GAAP, and you, a senior accountant at the studio's CPA firm, are converting the studio's records.",
      ),
      p(
        "Using the information in the exhibits, enter in column B each amount for Year 2 on the accrual basis. Enter whole numbers.",
      ),
      grid("accrual", [560, 260], [
        [head("Year 2, accrual basis"), head("Amount ($)")],
        [
          cell("Design fee revenue"),
          num(
            1322000,
            "Collections $1,284,000 + ending receivables $118,000 - beginning receivables $96,000 + accounts written off $9,000 + beginning retainers $22,000 - ending retainers $15,000 = $1,322,000. The written-off accounts were revenue when the work was billed but never reached cash or ending receivables. The loan proceeds are not revenue.",
          ),
        ],
        [
          cell("Credit loss expense"),
          num(
            10500,
            "The expense brings the allowance to its required balance: write-offs $9,000 + the increase in the allowance, $7,500 - $6,000 = $1,500, gives $10,500. The write-offs alone, $9,000, are not the expense.",
          ),
        ],
        [
          cell("Office and printing supplies expense"),
          num(
            101500,
            "Purchases are $96,000 paid + $11,500 ending payables - $8,000 beginning payables = $99,500. Supplies used are $14,000 on hand at the start + $99,500 - $12,000 on hand at the end = $101,500.",
          ),
        ],
        [
          cell("Salaries and wages expense"),
          num(
            615000,
            "$612,000 paid + $21,000 accrued at the end - $18,000 accrued at the start, which was paid in Year 2 for Year 1 work = $615,000.",
          ),
        ],
        [
          cell("Rent expense"),
          num(
            84500,
            "$85,500 paid + $14,000 prepaid at the start, used in Year 2, - $15,000 prepaid at the end, for Year 3 = $84,500.",
          ),
        ],
        [
          cell("Depreciation expense"),
          num(
            43500,
            "The $90,000 equipment purchase is capitalized, not expensed: $90,000 ÷ 5 × 9/12 = $13,500 for April through December, plus $30,000 on the older equipment = $43,500.",
          ),
        ],
        [
          cell("Interest expense"),
          num(
            6000,
            "Nothing was paid in Year 2, but six months of interest accrued: $150,000 × 8% × 6/12 = $6,000.",
          ),
        ],
        [
          cell("Net income"),
          num(
            461000,
            "$1,322,000 - $10,500 - $101,500 - $615,000 - $84,500 - $43,500 - $6,000 = $461,000. Distributions to members reduce members' equity, not income, and the loan proceeds are a liability.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00019",
    title: "Income tax basis statements: statement titles and differences from GAAP",
    blueprint: "I-E",
    skill: "Application",
    reference: "/far/specialized-reporting/modified-cash-basis",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "email",
        "Email from Controller",
        fields(
          ["From:", "Dana Whitlock, Controller, Halberd Machine Works, Inc."],
          ["To:", "Engagement senior"],
          ["Sent:", "February 9, Year 3"],
          ["Subject:", "Draft Note 1 for the Year 2 statements"],
        ),
        p(
          "Attached is my draft of Note 1. Our new loan agreement with Keystone Valley Bank lets us give the bank statements prepared on the basis we use for our federal income tax return instead of GAAP statements, and we will do that for Year 2. Some facts you asked for:",
        ),
        ul(
          "We are a C corporation and file Form 1120 on the accrual method.",
          "We depreciate equipment by MACRS, and we took bonus depreciation on our Year 2 additions, as on the return.",
          "We deduct bad debts when specific accounts are written off, and we keep no allowance for credit losses.",
          "Warranty costs are deducted when we pay them.",
          "In Year 2 we earned $6,200 of interest on municipal bonds and paid a $1,500 penalty for a late environmental filing.",
          "The package will have three statements and the notes. We do not plan to include a statement of cash flows.",
        ),
        p("Dana"),
      ),
      exhibit(
        "loan",
        "Loan Agreement Excerpt",
        p("**Loan agreement between Keystone Valley Bank and Halberd Machine Works, Inc. (excerpt)**"),
        p(
          "**Section 6.1(a) Annual financial statements.** Within 120 days after the end of each fiscal year, the Borrower shall deliver to the Bank its annual financial statements, prepared either in accordance with accounting principles generally accepted in the United States of America or on the basis of accounting the Borrower uses for its federal income tax return, and reviewed by an independent certified public accountant.",
        ),
      ),
      exhibit(
        "return",
        "Tax Return Data",
        p("**Halberd Machine Works, Inc.**\n**Form 1120 for Year 2, selected items**"),
        table(
          ["Item", "Return"],
          [
            ["Method of accounting (page 1 checkbox)", "Accrual"],
            ["Depreciation (Form 4562), including bonus depreciation", "$412,000"],
            ["Bad debts deducted (specific charge-offs)", "$18,400"],
            ["Schedule M-1: tax-exempt interest recorded on books not included on this return", "$6,200"],
            ["Schedule M-1: fines and penalties recorded on books not deducted on this return", "$1,500"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Halberd Machine Works, Inc., a nonissuer, makes precision parts. Its fiscal year ends December 31. Your firm will review Halberd's financial statements for the year ended December 31, Year 2, which Halberd will prepare on the income tax basis, a special purpose framework. The controller has drafted the summary of significant accounting policies below, and you have been asked to review it against the exhibits.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "note",
        rp("**Halberd Machine Works, Inc.**\n**Notes to the Financial Statements, December 31, Year 2 (DRAFT)**"),
        rp("**Note 1. Summary of significant accounting policies**"),
        rp(
          "**Basis of presentation.** The Company's financial statements consist of the ",
          segment(
            "balance-sheet",
            "balance sheet",
            [
              "statement of assets, liabilities, and stockholders' equity (income tax basis)",
              "statement of financial position",
              "statement of assets and liabilities arising from cash transactions",
            ],
            "statement of assets, liabilities, and stockholders' equity (income tax basis)",
            "Statements on a special purpose framework must not look like GAAP statements, so titles such as \"balance sheet\" and \"statement of financial position\" are avoided. The title names the basis. \"Arising from cash transactions\" describes a cash basis statement.",
          ),
          ", the related ",
          segment(
            "income-statement",
            "income statement",
            [
              "statement of revenues and expenses (income tax basis)",
              "statement of cash receipts and disbursements",
              "statement of comprehensive income",
            ],
            "statement of revenues and expenses (income tax basis)",
            "The income statement equivalent on the income tax basis is a statement of revenues and expenses (income tax basis). A statement of cash receipts and disbursements is the cash basis title, and \"comprehensive income\" is a GAAP concept.",
          ),
          ", and the statement of retained earnings (income tax basis). They have been prepared on ",
          segment(
            "method",
            "the cash method of accounting that the Company uses for federal income tax purposes",
            [
              "the accrual method of accounting that the Company uses for federal income tax purposes",
              "the modified cash basis of accounting, which the Company uses for federal income tax purposes",
              "accounting principles generally accepted in the United States of America, adjusted to the Company's federal income tax return",
            ],
            "the accrual method of accounting that the Company uses for federal income tax purposes",
            "The controller's email and the Form 1120 show that Halberd files on the accrual method, and income tax basis statements follow the method used on the return. GAAP adjusted to the return is not a recognized basis.",
          ),
          ", ",
          segment(
            "framework",
            "which is a basis of accounting other than accounting principles generally accepted in the United States of America",
            [
              "which is a comprehensive basis of accounting that conforms with accounting principles generally accepted in the United States of America",
              "which is the basis of accounting the Internal Revenue Service requires for financial statements given to lenders",
            ],
            "original",
            "The income tax basis is a special purpose framework, a basis other than GAAP, and the note must say so. It does not conform with GAAP, and the IRS sets no requirement for statements given to lenders; the loan agreement is what permits this basis.",
          ),
          ". ",
          segment(
            "cash-flows",
            "A statement of cash flows is required under this basis and is presented.",
            [
              "A statement of cash flows is not required under this basis and is not presented.",
              "A statement of cash receipts and disbursements is required under this basis and is presented in place of a statement of cash flows.",
              "A statement of cash flows is required because the statements will be given to a lender, and it is presented.",
            ],
            "A statement of cash flows is not required under this basis and is not presented.",
            "Special purpose framework statements must present the equivalents of a balance sheet and an income statement and explain changes in equity, but a statement of cash flows is not required. The controller's email says none will be included.",
          ),
        ),
        rp(
          "**Property and equipment.** Property and equipment are recorded at cost. ",
          segment(
            "depreciation",
            "Depreciation is computed by the straight-line method over the estimated useful lives of the assets, 5 to 39 years.",
            [
              "Depreciation is computed using the methods and recovery periods allowed for federal income tax purposes, including bonus depreciation.",
              "Depreciation is computed by the straight-line method over the assets' useful lives, and the difference from tax depreciation is reported as a deferred tax liability.",
              "Property and equipment are expensed when purchased, as they would be under the cash basis.",
            ],
            "Depreciation is computed using the methods and recovery periods allowed for federal income tax purposes, including bonus depreciation.",
            "On the income tax basis, depreciation is the tax depreciation on the return: MACRS with bonus depreciation, $412,000 for Year 2. Straight-line over useful lives is the GAAP method, and assets are capitalized, not expensed, under tax rules.",
          ),
        ),
        rp(
          "**Receivables.** ",
          segment(
            "receivables",
            "Accounts receivable are reported net of an allowance for credit losses, estimated from an aging of the accounts and forecasts of economic conditions.",
            [
              "Bad debts are deducted when specific accounts are determined to be uncollectible and are written off; no allowance is recorded.",
              "Accounts receivable are not reported, because revenue is recognized only when cash is collected.",
              "Accounts receivable are reported net of an allowance equal to 2% of credit sales, as permitted for tax purposes.",
            ],
            "Bad debts are deducted when specific accounts are determined to be uncollectible and are written off; no allowance is recorded.",
            "Tax law allows a deduction for bad debts only when specific accounts are written off, $18,400 on Halberd's return. The expected credit loss allowance is the GAAP model. Halberd uses the accrual method, so its receivables are reported.",
          ),
        ),
        rp("**Warranty costs.** Warranty costs are deducted when paid."),
        rp(
          "**Income taxes.** The Company is a C corporation. Income tax expense is the federal and state income tax currently payable for the year. ",
          segment(
            "deferred",
            "Deferred income tax assets and liabilities are recognized for temporary differences between the financial statement and tax bases of assets and liabilities.",
            [
              "Deferred income tax liabilities are recognized for temporary differences, but deferred income tax assets are not.",
              "Deferred income taxes are recognized only for differences expected to reverse within one year.",
            ],
            "delete",
            "Statements on the income tax basis measure items as the return does, so there are no temporary differences between book and tax amounts, and no deferred taxes of any kind. The preceding sentence already describes the tax expense correctly, so the sentence should be removed.",
          ),
        ),
        rp(
          "**Tax-exempt income and nondeductible expenses.** ",
          segment(
            "exempt",
            "Interest on municipal bonds is left out of revenues, and fines and penalties are left out of expenses, because neither affects taxable income.",
            [
              "Interest on municipal bonds is included in revenues, and fines and penalties are included in expenses, although neither affects taxable income.",
              "Interest on municipal bonds and fines and penalties are reported as direct adjustments of retained earnings, because neither affects taxable income.",
              "Interest on municipal bonds is included in revenues, but fines and penalties are left out of expenses, because they are not deductible.",
            ],
            "Interest on municipal bonds is included in revenues, and fines and penalties are included in expenses, although neither affects taxable income.",
            "Income tax basis statements still reflect every transaction. The $6,200 of tax-exempt interest and the $1,500 penalty are reported in the statement of revenues and expenses, often on separate lines or disclosed, even though they never reach taxable income.",
          ),
        ),
        rp(
          "**Differences from GAAP.** The income tax basis differs from accounting principles generally accepted in the United States of America mainly in the timing of depreciation, credit losses, and warranty costs. ",
          segment(
            "quantified",
            "The effects of these differences on the financial statements have not been quantified.",
            [
              "The effect of each difference on net income and stockholders' equity must be quantified and is shown in a reconciliation to GAAP that follows.",
              "Because the effects of these differences have not been quantified, the statements are not a complete presentation on the income tax basis.",
            ],
            "original",
            "The notes must describe the basis and how it differs from GAAP, but the effects of the differences need not be quantified. The sentence is accurate as written.",
          ),
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00020",
    title: "Financial statement ratios and budget-to-actual variances",
    blueprint: "I-F",
    skill: "Application",
    reference: "/far/specialized-reporting/financial-ratio-analysis",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "balance",
        "Comparative Balance Sheets",
        p("**Copperleaf Outdoor Supply Co.**\n**Balance sheets, December 31**"),
        table(
          ["", "Year 2 ($)", "Year 1 ($)"],
          [
            ["Cash", "64,000", "92,000"],
            ["Accounts receivable, net", "186,000", "154,000"],
            ["Inventory", "412,000", "298,000"],
            ["Prepaid expenses", "18,000", "16,000"],
            ["**Total current assets**", "**680,000**", "**560,000**"],
            ["Property and equipment, net", "920,000", "880,000"],
            ["**Total assets**", "**1,600,000**", "**1,440,000**"],
            ["Accounts payable", "214,000", "170,000"],
            ["Accrued liabilities", "66,000", "65,000"],
            ["Current portion of long-term debt", "45,000", "45,000"],
            ["**Total current liabilities**", "**325,000**", "**280,000**"],
            ["Long-term debt, less current portion", "455,000", "420,000"],
            ["Common stock and additional paid-in capital", "300,000", "300,000"],
            ["Retained earnings", "520,000", "440,000"],
            ["**Total liabilities and stockholders' equity**", "**1,600,000**", "**1,440,000**"],
          ],
          { widths: [null, 150, 150], align: ["left", "right", "right"] },
        ),
      ),
      exhibit(
        "budget",
        "Budget and Actual Results",
        p("**Copperleaf Outdoor Supply Co.**\n**Budget and actual results, year ended December 31, Year 2**"),
        table(
          ["", "Budget ($)", "Actual ($)"],
          [
            ["Units sold", "50,000", "46,000"],
            ["Sales revenue", "2,000,000", "1,840,000"],
            ["Cost of goods sold", "1,200,000", "1,104,000"],
            ["**Gross profit**", "**800,000**", "**736,000**"],
            ["Operating expenses", "520,000", "548,000"],
            ["**Operating income**", "**280,000**", "**188,000**"],
            ["Interest expense", "40,000", "40,000"],
            ["**Income before income taxes**", "**240,000**", "**148,000**"],
            ["Income tax expense (25%)", "60,000", "37,000"],
            ["**Net income**", "**180,000**", "**111,000**"],
          ],
          { widths: [null, 150, 150], align: ["left", "right", "right"] },
        ),
        p("Copperleaf declared and paid dividends of $31,000 in Year 2. It has no other income or expense."),
      ),
      exhibit(
        "email",
        "Email from CFO",
        fields(
          ["From:", "Owen Pryce, CFO, Copperleaf Outdoor Supply Co."],
          ["To:", "Financial analyst"],
          ["Sent:", "February 2, Year 3"],
          ["Subject:", "Ratios and variances for the board package"],
        ),
        p(
          "Please compute the ratios and budget variances for the board package. For comparison, at December 31, Year 1, our current ratio was 2.00 and our quick ratio was 0.88. We hold no marketable securities, so quick assets are cash and net receivables. Use average balances where a ratio compares an income statement amount with a balance sheet amount.",
        ),
        p(
          "The board will ask why gross profit missed the budget and what happened to liquidity while we built up inventory for the new camping line, which launches in March.",
        ),
      ),
    ],
    body: [
      p(
        "Copperleaf Outdoor Supply Co., a nonissuer, distributes outdoor equipment to retailers. Its fiscal year ends December 31. You are a financial analyst at Copperleaf, preparing ratios and a budget comparison for the board of directors' meeting on the Year 2 results.",
      ),
      p("**Part 1.** Using the exhibits, enter in column B each ratio for Year 2. Round each ratio to two decimal places."),
      grid("ratios", [560, 260], [
        [head("Ratio for Year 2"), head("Ratio")],
        [
          cell("Current ratio at December 31, Year 2"),
          num(
            2.09,
            "Current assets ÷ current liabilities = $680,000 ÷ $325,000 = 2.09. The current portion of long-term debt is a current liability.",
            decimals(2),
          ),
        ],
        [
          cell("Quick ratio at December 31, Year 2"),
          num(
            0.77,
            "(Cash + net receivables) ÷ current liabilities = ($64,000 + $186,000) ÷ $325,000 = $250,000 ÷ $325,000 = 0.77. Inventory and prepaid expenses are left out.",
            decimals(2),
          ),
        ],
        [
          cell("Inventory turnover"),
          num(
            3.11,
            "Cost of goods sold ÷ average inventory = $1,104,000 ÷ [($412,000 + $298,000) ÷ 2] = $1,104,000 ÷ $355,000 = 3.11. Using ending inventory alone gives 2.68.",
            decimals(2),
          ),
        ],
        [
          cell("Times interest earned"),
          num(
            4.7,
            "Earnings before interest and taxes ÷ interest expense = $188,000 ÷ $40,000 = 4.70. Using income before taxes, $148,000, leaves interest out of the numerator and gives 3.70.",
            decimals(2),
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the variance between actual and budgeted results for each line in column A."),
      ul(
        "Enter whole numbers.",
        "Enter a favorable variance as a positive number and an unfavorable variance as a negative number, using a leading minus sign.",
      ),
      grid("variances", [560, 260], [
        [head("Year 2 line item"), head("Variance ($)")],
        [
          cell("Sales revenue"),
          num(
            -160000,
            "Actual $1,840,000 - budget $2,000,000 = $160,000 below budget. Revenue below budget lowers income, so the variance is unfavorable: -160,000.",
          ),
        ],
        [
          cell("Cost of goods sold"),
          num(
            96000,
            "Actual $1,104,000 is $96,000 below the $1,200,000 budget. A cost below budget raises income, so the variance is favorable: 96,000.",
          ),
        ],
        [
          cell("Operating income"),
          num(
            -92000,
            "Actual $188,000 - budget $280,000 = -$92,000, unfavorable. It is the sum of the line variances: -$160,000 sales + $96,000 cost of goods sold - $28,000 operating expenses.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Select in column B the statement that best answers each of the board's questions in column A.",
      ),
      grid("interpretation", [330, 490], [
        [head("Question"), head("Best answer")],
        [
          cell("What best explains the favorable variance in cost of goods sold?"),
          pick(
            [
              "Suppliers charged lower unit costs than budgeted",
              "Fewer units were sold than budgeted",
              "The gross profit percentage was higher than budgeted",
              "Selling prices were lower than budgeted",
            ],
            "Fewer units were sold than budgeted",
            "Cost per unit was $1,200,000 ÷ 50,000 = $24 in the budget and $1,104,000 ÷ 46,000 = $24 actual, and the gross profit percentage was 40% in both. The whole $96,000 is 4,000 fewer units × $24, so the favorable variance reflects lower volume, not better cost control.",
          ),
        ],
        [
          cell("How did liquidity change from December 31, Year 1, to December 31, Year 2?"),
          pick(
            [
              "Both ratios rose, as current assets grew faster than current liabilities",
              "Current ratio rose and quick ratio fell, as the growth was mostly inventory",
              "Both ratios fell, as current liabilities grew faster than current assets",
              "Current ratio fell and quick ratio rose, as receivables grew faster than inventory",
            ],
            "Current ratio rose and quick ratio fell, as the growth was mostly inventory",
            "The current ratio rose from 2.00 to 2.09, but the quick ratio fell from 0.88 to 0.77. Current assets grew $120,000, of which $114,000 was inventory, which the quick ratio leaves out, while cash fell $28,000 and current liabilities grew $45,000.",
          ),
        ],
      ]),
    ],
  },
];
