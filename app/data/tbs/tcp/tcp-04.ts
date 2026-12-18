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
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

const REVIEW_INSTRUCTIONS =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-TCP-00031: Form 1065 items and capital accounts ----------------- */

const report1065 = picker([
  "Included in ordinary business income (page 1)",
  "Guaranteed payment, deducted on page 1 and reported to the partner",
  "Separately stated item on Schedule K",
  "Nondeductible expense (Schedule K, line 18c)",
  "Distribution (Schedule K, line 19a)",
  "Not reported on Form 1065",
]);

/* ---- TBS-TCP-00032: reviewing a draft Form 1120-S ------------------------ */

const diagnosticAction = picker([
  "Clear the message; no change is needed",
  "Move the amount to compensation of officers and include it in the shareholder's Form W-2 wages",
  "Remove the amount from page 1 and report it as a nondeductible expense on Schedule K, line 16c",
  "Report the amount as a distribution on Schedule K, line 16d",
  "Treat the shareholder's distributions as wages subject to payroll taxes",
]);

/* ---- TBS-TCP-00034: education credits ------------------------------------ */

const educationCredit = picker([
  "American opportunity tax credit",
  "Lifetime learning credit",
  "Neither credit",
]);

/* ---- TBS-TCP-00035: consolidated taxable income -------------------------- */

const membership = picker([
  "Member for all of 2026: include all of its income",
  "Member for part of 2026: include only its income while a member",
  "Member: include only Tamsin's ownership share of its income",
  "Not a member: include only the dividends it pays Tamsin, with a DRD",
  "Not a member: include none of its income or dividends",
]);

/* ---- TBS-TCP-00036: retirement distributions ----------------------------- */

const rmdDeadline = picker(["December 31, 2026", "April 1, 2027", "April 15, 2027", "December 31, 2027"]);

/* ---- TBS-TCP-00037: choosing an entity ----------------------------------- */

const sLossReason = picker([
  "A shareholder's guarantee of a corporate loan gives no basis; only loans the shareholder makes directly to the corporation do",
  "S corporation losses are passive to shareholders who are also employees of the corporation",
  "An S corporation cannot claim bonus depreciation in its first year",
  "An S corporation's losses can be deducted only against its own income of later years",
]);

const lowestTaxEntity = picker(["C corporation", "S corporation", "Partnership"]);

/* ---- TBS-TCP-00039: paying owners ---------------------------------------- */

const lowSalaryResult = picker([
  "The S election terminates, because distributions exceeded wages",
  "Part of the distributions is treated as wages, and Quillfeather owes payroll taxes on it, with interest and penalties",
  "The distributions are taxed to Rhea as dividends to the extent of accumulated earnings and profits",
  "Quillfeather loses its deduction for the $36,000 salary",
]);

const excessPayResult = picker([
  "A constructive dividend: Ostrow cannot deduct it, and Daniel is taxed on it as a dividend",
  "A loan to Daniel that he must repay to Ostrow with interest",
  "Wages that Ostrow deducts ratably over five years",
  "A return of capital that reduces Daniel's basis in his stock",
]);

/* ---- TBS-TCP-00040: liquidation and formation ---------------------------- */

const parentTreatment = picker([
  "No gain or loss, and a carryover of Tidewater's basis in each asset received",
  "No gain or loss, and its basis in the Tidewater stock allocated among the assets received",
  "Capital gain equal to the net value received less its basis in the Tidewater stock, and an FMV basis in the assets",
  "Dividend income equal to the net value received, less a dividends-received deduction, and an FMV basis in the assets",
]);

const controlReason = picker([
  "Yes, because Larkin and Odell, who transfer property, together own 90% of the stock, at least the 80% needed for control",
  "Yes, because Pruitt's services count as property, so the three transferors together own 100% of the stock",
  "Yes, because Larkin alone owns more than 50% of the stock",
  "No, because Pruitt receives more than 5% of the stock for services",
]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-TCP-00031",
    title: "Partnership compliance: Form 1065 items and partner capital accounts",
    blueprint: "II-C-3",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/partnerships",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "income-statement",
        "Statement of Income",
        p("**Fernbrook Paddle Co.**\n**Statement of income (income tax basis)**\n**Year ended December 31, 2026**"),
        table(
          ["Account", "Amount ($)"],
          [
            ["Sales, net of returns", "1,120,000"],
            ["Cost of goods sold", "(610,000)"],
            ["**Gross profit**", "**510,000**"],
            ["Interest income, business savings account", "2,500"],
            ["Qualified dividends, Larchmere Corp. stock", "3,500"],
            ["Interest on Ridgeview County general obligation bonds", "2,000"],
            ["Gain on sale of delivery van", "11,000"],
            ["Gain on sale of parking lot", "24,000"],
            ["Gain on sale of Larchmere Corp. stock", "8,000"],
            ["Salaries and wages, employees", "(142,000)"],
            ["Partner salary, Marisol Vega", "(66,000)"],
            ["Health insurance premiums", "(28,000)"],
            ["Rent", "(48,000)"],
            ["Depreciation (MACRS, including bonus depreciation)", "(37,000)"],
            ["Section 179 expense", "(25,000)"],
            ["Interest expense, bank loan", "(9,000)"],
            ["Meals with customers", "(6,000)"],
            ["Fine, county zoning violation", "(1,500)"],
            ["Contribution to Clearwater River Conservancy", "(4,000)"],
            ["Utilities, insurance, and other operating expenses", "(29,500)"],
            ["**Net income**", "**165,000**"],
          ],
          { widths: [null, 140], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "bookkeeper-notes",
        "Bookkeeper's Notes",
        fields(
          ["From:", "Hollis Grant, bookkeeper"],
          ["To:", "Tax senior"],
          ["Date:", "February 9, 2027"],
          ["Subject:", "Fernbrook 2026 year-end items"],
        ),
        p("Here is the background you asked for on the 2026 income statement."),
        ul(
          "**Delivery van.** Bought in May 2023 for $38,000. We deducted $30,000 of depreciation on it before selling it on August 12, 2026, for $19,000.",
          "**Parking lot.** A vacant parcel of land, with no paving or other improvements, bought in 2020 for $46,000 and used for customer parking until we sold it on March 3, 2026, for $70,000.",
          "**Larchmere Corp. stock.** Bought in 2022 to invest idle cash and sold in October 2026.",
          "**Health insurance.** $20,000 of the premiums is for employees under our group plan. The other $8,000 is for Marisol Vega and her family. Marisol is a partner, not an employee.",
          "**Partner salary.** Under the partnership agreement, Marisol is paid $5,500 a month for managing the business, whatever Fernbrook earns.",
          "**Contribution.** Clearwater River Conservancy is a public charity. We paid it in cash.",
          "**Equipment.** Depreciation on the statement is our MACRS depreciation, including bonus depreciation. The section 179 expense is for kayak racks placed in service in 2026.",
        ),
        p("Hollis"),
      ),
      exhibit(
        "partner-data",
        "Partner Data",
        p("**Fernbrook Paddle Co.**\n**Partner information for 2026**"),
        table(
          ["Item", "Marisol Vega", "Dev Anand"],
          [
            ["Share of profits, losses, and capital", "60%", "40%"],
            ["Tax-basis capital account, January 1, 2026", "$130,000", "$88,000"],
            [
              "Contribution during 2026",
              "None",
              "April 1: a riverfront lot (FMV $30,000, adjusted basis $18,000, no liabilities)",
            ],
            ["Cash distributions during 2026, not counting the partner salary", "$70,000", "$45,000"],
            ["Share of partnership liabilities, December 31, 2026 (item K1)", "$114,000", "$76,000"],
          ],
          { widths: [null, 150, 200], align: ["left", "right", "right"] },
        ),
        p(
          "Fernbrook's liabilities at December 31, 2026, are a $150,000 bank loan and $40,000 of trade payables. Each partner acquired his or her entire interest by contributing to Fernbrook, and neither has losses suspended under the basis limit. The lot Anand contributed is being held as a future launch site; it was not sold or depreciated in 2026.",
        ),
      ),
    ],
    body: [
      p(
        "Fernbrook Paddle Co., a general partnership, sells paddling equipment and leads guided river trips. It uses the calendar year and the accrual method, and its books follow the income tax basis. Its partners are Marisol Vega, who manages the business, and Dev Anand, both individuals. Your firm is preparing Fernbrook's 2026 Form 1065 and the partners' Schedules K-1.",
      ),
      p(
        "**Part 1.** For each item in column A, select in column B how Fernbrook reports it on its 2026 Form 1065. " +
          ANY_TIMES,
      ),
      grid("reporting", [470, 345], [
        [head("Item"), head("Reporting on Form 1065")],
        [
          cell("The $11,000 gain on the sale of the delivery van"),
          report1065(
            "Included in ordinary business income (page 1)",
            "The van is depreciable property used in the business, so its gain is §1245 recapture up to the $30,000 of depreciation taken. The whole gain, $19,000 - $8,000 adjusted basis = $11,000, is less than that, so it is ordinary income from Form 4797, Part II, which flows into ordinary business income. It is not separately stated as §1231 gain.",
          ),
        ],
        [
          cell("The $24,000 gain on the sale of the parking lot"),
          report1065(
            "Separately stated item on Schedule K",
            "Land used in the business for more than one year is §1231 property, and land is not depreciated, so there is no recapture. Net §1231 gain is separately stated on Schedule K because each partner nets it with his or her own §1231 gains and losses.",
          ),
        ],
        [
          cell("The $25,000 section 179 expense"),
          report1065(
            "Separately stated item on Schedule K",
            "The §179 dollar limit and business income limit apply again at the partner level, so the deduction is separately stated on Schedule K. Bonus depreciation, by contrast, stays in ordinary business income with regular MACRS depreciation.",
          ),
        ],
        [
          cell("The $8,000 of health insurance premiums for Marisol Vega and her family"),
          report1065(
            "Guaranteed payment, deducted on page 1 and reported to the partner",
            "Premiums a partnership pays for a partner's health insurance are guaranteed payments under §707(c). Fernbrook deducts them on page 1 and reports them to Vega with her $66,000 partner salary, $74,000 of guaranteed payments in all. They are not distributions, and Vega is not an employee whose benefits could be excluded.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the information in the exhibits, enter in column B the amount for each item in column A. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("amounts", [560, 255], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Ordinary business income (Form 1065, page 1)"),
          num(
            158500,
            "Gross profit $510,000 + $11,000 van gain - $142,000 wages - $74,000 guaranteed payments ($66,000 + $8,000) - $20,000 employee health insurance - $48,000 rent - $37,000 depreciation - $9,000 interest - $3,000 deductible half of the meals - $29,500 other expenses = $158,500. The interest, dividends, stock and land gains, tax-exempt interest, §179 expense, contribution and fine are left out.",
          ),
        ],
        [
          cell("Nondeductible expenses (Schedule K, line 18c)"),
          num(
            4500,
            "The nondeductible half of the $6,000 of customer meals, $3,000, plus the $1,500 fine paid to a government, which §162(f) disallows: $4,500. Nondeductible expenses still reduce the partners' capital accounts and outside bases.",
          ),
        ],
        [
          cell("Marisol Vega's tax-basis capital account at December 31, 2026 (Schedule K-1, item L)"),
          num(
            159000,
            "The year's net income on the tax basis is $158,500 + $2,500 interest + $3,500 dividends + $8,000 capital gain + $24,000 §1231 gain + $2,000 tax-exempt interest - $25,000 §179 - $4,000 contribution - $4,500 nondeductible expenses = $165,000. Vega's 60% share is $99,000, so $130,000 + $99,000 - $70,000 distributions = $159,000. Her guaranteed payments are neither credited to capital nor treated as distributions.",
          ),
        ],
        [
          cell("Dev Anand's tax-basis capital account at December 31, 2026 (Schedule K-1, item L)"),
          num(
            127000,
            "$88,000 + $18,000 for the lot (its adjusted basis, not its $30,000 FMV) + 40% × $165,000 = $66,000 - $45,000 distributions = $127,000.",
          ),
        ],
        [
          cell("Marisol Vega's outside basis in her partnership interest at December 31, 2026"),
          num(
            273000,
            "Outside basis moves with the same items as the tax capital account and also includes the partner's share of partnership liabilities. Vega contributed for her interest and has no suspended losses, so her basis is her $159,000 capital account plus her $114,000 share of liabilities: $273,000.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-TCP-00032",
    title: "S corporation compliance: reviewing a draft Form 1120-S",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/s-corporations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "ledger",
        "General Ledger Summary",
        p("**Marrowstone Ceramics Inc.**\n**General ledger summary, year ended December 31, 2026**"),
        table(
          ["Account", "Amount ($)", "Notes"],
          [
            ["Gross receipts", "1,480,000", ""],
            ["Cost of goods sold", "690,000", ""],
            ["Officer salary, Liv Sorensen", "95,000", "Reported on her Form W-2"],
            ["Salaries and wages, other employees", "260,000", ""],
            ["Group health insurance, employees", "25,400", ""],
            [
              "Health insurance, Liv Sorensen and family",
              "15,600",
              "Paid to the insurer by Marrowstone; not included on her Form W-2",
            ],
            ["Rent", "72,000", ""],
            ["Payroll and property taxes", "38,000", ""],
            ["Depreciation, MACRS including bonus", "54,000", ""],
            ["Section 179 expense", "36,000", "New kiln placed in service in June 2026"],
            ["Advertising", "18,000", ""],
            ["General liability insurance", "12,000", ""],
            [
              "Premiums on term life policy",
              "3,200",
              "$1,000,000 policy on Liv Sorensen's life; Marrowstone is the beneficiary",
            ],
            ["Contribution to Sound Arts Council", "7,500", "Cash; a public charity"],
            ["Meals with customers", "4,000", ""],
            ["Interest income, business money market account", "4,200", ""],
            ["Interest on Harbor District municipal bonds", "2,600", "Tax-exempt"],
            ["Distributions to shareholders", "120,000", "Sorensen $90,000; Banks $30,000"],
          ],
          { widths: [260, 110, null], align: ["left", "right", "left"] },
        ),
      ),
      exhibit(
        "draft-return",
        "Draft Form 1120-S",
        p("**Marrowstone Ceramics Inc.**\n**Draft 2026 Form 1120-S, prepared by staff**"),
        p("__Page 1__"),
        table(
          ["Item", "Draft amount ($)"],
          [
            ["Gross receipts", "1,480,000"],
            ["Cost of goods sold", "690,000"],
            ["Gross profit", "790,000"],
            ["Other income (interest)", "6,800"],
            ["**Total income**", "**796,800**"],
            ["Compensation of officers", "95,000"],
            ["Salaries and wages", "260,000"],
            ["Rents", "72,000"],
            ["Taxes and licenses", "38,000"],
            ["Depreciation", "90,000"],
            ["Advertising", "18,000"],
            ["Employee benefit programs", "41,000"],
            ["Other deductions (statement: insurance $15,200; contributions $7,500; meals $2,000)", "24,700"],
            ["**Total deductions**", "**638,700**"],
            ["**Ordinary business income**", "**158,100**"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        p("__Schedule K (selected lines)__"),
        table(
          ["Line", "Item", "Draft amount ($)"],
          [
            ["1", "Ordinary business income", "158,100"],
            ["4", "Interest income", "0"],
            ["11", "Section 179 deduction", "0"],
            ["12a", "Charitable contributions", "0"],
            ["16a", "Tax-exempt interest income", "0"],
            ["16c", "Nondeductible expenses", "2,000"],
            ["16d", "Distributions", "120,000"],
          ],
          { widths: [60, null, 150], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "messages",
        "Software Messages",
        p("**Messages raised when the draft return was calculated**"),
        table(
          ["No.", "Message"],
          [
            [
              "1",
              "Employee benefit programs include $15,600 of premiums paid for a shareholder who owns more than 2% of the stock.",
            ],
            ["2", "Shareholder Ezra Banks received distributions but no compensation."],
          ],
          { widths: [60, null], align: ["left", "left"] },
        ),
      ),
    ],
    body: [
      p(
        "Marrowstone Ceramics Inc. makes and sells stoneware. It has been an S corporation since it was formed in 2017, uses the calendar year and the accrual method, and has never had accumulated earnings and profits. Liv Sorensen owns 75% of its only class of stock and works full time as its president. Ezra Banks owns the other 25%; he is an investor and performs no services for Marrowstone. Both are U.S. citizens.",
      ),
      p(
        "A staff member has prepared the draft 2026 Form 1120-S shown in the exhibits from the general ledger, and the tax software has raised two messages. You are reviewing the draft before it goes to the client.",
      ),
      p(
        "**Part 1.** Enter in column B the amount that each item in column A should show once the return is corrected. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("corrected", [560, 255], [
        [head("Item on the corrected return"), head("Corrected amount ($)")],
        [
          cell("Ordinary business income (page 1 and Schedule K, line 1)"),
          num(
            198000,
            "Start from the draft's $158,100 and reverse the errors: take the $6,800 of interest off page 1 (-$6,800), take the $36,000 of §179 expense out of depreciation (+$36,000), and take the $3,200 of life insurance premiums (+$3,200) and the $7,500 contribution (+$7,500) out of other deductions: $158,100 + $39,900 = $198,000. Moving Sorensen's premiums to compensation of officers changes no total.",
          ),
        ],
        [
          cell("Interest income (Schedule K, line 4)"),
          num(
            4200,
            "Interest on the business money market account is portfolio income, separately stated on line 4: $4,200. The $2,600 of municipal bond interest is tax-exempt and belongs on line 16a. Neither belongs in page 1 income.",
          ),
        ],
        [
          cell("Section 179 deduction (Schedule K, line 11)"),
          num(
            36000,
            "The §179 dollar and business income limits apply again at the shareholder level, so the $36,000 is separately stated. The $54,000 of MACRS and bonus depreciation stays on page 1.",
          ),
        ],
        [
          cell("Charitable contributions (Schedule K, line 12a)"),
          num(
            7500,
            "An S corporation takes no charitable deduction of its own. The $7,500 cash gift to a public charity passes through on line 12a, and each shareholder applies the individual limits.",
          ),
        ],
        [
          cell("Nondeductible expenses (Schedule K, line 16c)"),
          num(
            5200,
            "The disallowed half of the $4,000 of customer meals, $2,000, which the draft already reports, plus the $3,200 of premiums on a life policy of which Marrowstone is the beneficiary, which §264(a)(1) disallows: $5,200.",
          ),
        ],
        [
          cell("Ordinary business income on Liv Sorensen's Schedule K-1"),
          num(
            148500,
            "S corporation items pass through in proportion to stock ownership: 75% × $198,000 = $148,500. Her health insurance premiums reach her as Form W-2 wages, not as a special allocation, which an S corporation cannot make.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each software message in column A, select in column B the action the reviewer should take. " +
          ANY_TIMES,
      ),
      grid("messages", [470, 345], [
        [head("Software message"), head("Action")],
        [
          cell(
            "1. Employee benefit programs include $15,600 of premiums paid for a shareholder who owns more than 2% of the stock.",
          ),
          diagnosticAction(
            "Move the amount to compensation of officers and include it in the shareholder's Form W-2 wages",
            "Premiums an S corporation pays for a more-than-2% shareholder-employee are treated like a partner's guaranteed payments: Marrowstone deducts them as Sorensen's compensation, and they are included in her Form W-2 wages. Compensation of officers becomes $95,000 + $15,600 = $110,600, and ordinary business income does not change.",
          ),
        ],
        [
          cell("2. Shareholder Ezra Banks received distributions but no compensation."),
          diagnosticAction(
            "Clear the message; no change is needed",
            "Reasonable compensation is required only of a shareholder who performs services for the corporation. Banks is an investor who does no work for Marrowstone, and his $30,000 is 25% of the $120,000 distributed, in proportion to his stock, so nothing needs to change.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-TCP-00033",
    title: "Trusts: reviewing a Form 1041 memo on classification, income and deductions",
    blueprint: "II-D-2",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/trusts",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "instrument",
        "Trust Instrument Excerpt",
        p("**Ashgrove Family Trust Agreement**\n**Dated May 14, 2014 (excerpt)**"),
        ol(
          "**Trust property.** Harold Ashgrove transfers to Northvale Trust Company, as trustee, the securities listed in Schedule A, to be held under this agreement, which Harold may not revoke or amend. No part of the income or principal may be paid to Harold or his spouse.",
          "**Income.** During the life of Celia Ashgrove, the trustee shall pay to Celia so much of the net income as the trustee, in its sole discretion, considers advisable, and shall add any income not paid to principal.",
          "**Principal.** Capital gains are principal. At Celia's death, the trustee shall distribute the principal to her then-living children in equal shares.",
          "**Expenses.** The trustee's compensation shall be charged one-half to income and one-half to principal. Fees for tax returns shall be charged to income. Fees of investment advisers shall be charged to principal.",
        ),
      ),
      exhibit(
        "accounting",
        "2026 Trust Accounting Summary",
        p("**Ashgrove Family Trust**\n**Summary of receipts and disbursements, calendar year 2026**"),
        table(
          ["Item", "Amount ($)", "Charged to"],
          [
            ["Taxable interest", "40,000", "Income"],
            ["Qualified dividends", "30,000", "Income"],
            ["Tax-exempt interest, municipal bonds", "10,000", "Income"],
            ["Long-term capital gain on sale of stock", "25,000", "Principal"],
            ["Northvale Trust Company, trustee's fee", "(8,000)", "One-half each"],
            ["Fee for preparing the trust's 2025 Form 1041, paid March 2026", "(2,000)", "Income"],
            ["Ridgeway Advisors, investment advisory fee", "(3,000)", "Principal"],
            ["Distributions to Celia Ashgrove", "(45,000)", "Income"],
          ],
          { widths: [null, 120, 140], align: ["left", "right", "left"] },
        ),
        p(
          "Northvale's fee is for fiduciary administration only. Northvale gives no investment advice; the trust buys it from Ridgeway Advisors under a separate agreement. Ridgeway charges the trust its standard fee for individual clients with portfolios of the same size, and the trust has no unusual investment objective. The trust's tax adviser allocates 12.5% of the trustee's fee and of the return preparation fee to the tax-exempt interest, its share of the trust's $80,000 of interest and dividends. The trust made no charitable contributions and distributed no principal in 2026, and Northvale has never treated capital gains as part of a distribution. Celia is a U.S. citizen.",
        ),
      ),
      exhibit(
        "email",
        "Email from Trust Officer",
        fields(
          ["From:", "Wendell Park, Trust Officer, Northvale Trust Company"],
          ["To:", "Tax manager"],
          ["Sent:", "January 15, 2027"],
          ["Subject:", "Ashgrove Family Trust 2026 return"],
        ),
        p(
          "Please send us your memo on the 2026 Form 1041 for the Ashgrove trust. Celia has asked for another distribution, and we may pay her about $10,000 in late February. If there is a way for that payment to count for 2026, please tell us the deadline.",
        ),
        p("We also expect to need an extension again this year. Thanks, Wendell"),
      ),
    ],
    body: [
      p(
        "Northvale Trust Company is the trustee of the Ashgrove Family Trust, an irrevocable trust that uses the calendar year. Your firm prepares the trust's returns. A staff accountant has drafted the memo below on the trust's 2026 Form 1041, and you are reviewing it against the exhibits before it goes to Northvale.",
      ),
      p(REVIEW_INSTRUCTIONS),
      review(
        "memo",
        rfields(
          ["To:", "Wendell Park, Northvale Trust Company"],
          ["From:", "Staff accountant"],
          ["Date:", "January 22, 2027"],
          ["Subject:", "Ashgrove Family Trust: 2026 Form 1041 (DRAFT)"],
        ),
        rp(
          "This memo summarizes how the trust's 2026 items will be reported on its Form 1041. The trust is not a grantor trust, because Harold Ashgrove kept no power or interest that would make him its owner for income tax purposes.",
        ),
        rp(
          "**Classification.** ",
          segment(
            "classification",
            "The trust is a simple trust for 2026, because it made no charitable contributions and distributed no principal.",
            [
              "The trust is a complex trust for 2026, because its instrument lets the trustee accumulate income.",
              "The trust is a grantor trust, because Harold Ashgrove created and funded it.",
              "The trust is a simple trust for 2026, because Celia is its only income beneficiary.",
            ],
            "The trust is a complex trust for 2026, because its instrument lets the trustee accumulate income.",
            "A trust is simple only if its instrument requires all accounting income to be distributed currently, and it makes no charitable contribution and distributes no principal. Paragraph 2 lets Northvale accumulate income in its discretion, so the trust is complex whatever it distributes. Harold kept no powers, so it is not a grantor trust.",
          ),
          " ",
          segment(
            "exemption",
            "It therefore deducts a $300 exemption.",
            [
              "It therefore deducts a $100 exemption.",
              "It therefore deducts a $600 exemption.",
              "It therefore deducts no exemption, because it distributed income.",
            ],
            "It therefore deducts a $100 exemption.",
            "The exemption is fixed in the Code: $300 for a trust required to distribute all of its income currently, $100 for any other trust, and $600 for an estate. A complex trust deducts $100.",
          ),
        ),
        rp(
          "**Accounting income.** ",
          segment(
            "accounting-income",
            "The trust's accounting income for 2026 is $74,000, the amount available to Celia under the trust instrument.",
            [
              "The trust's accounting income for 2026 is $80,000, the amount available to Celia under the trust instrument.",
              "The trust's accounting income for 2026 is $70,000, the amount available to Celia under the trust instrument.",
              "The trust's accounting income for 2026 is $99,000, the amount available to Celia under the trust instrument.",
            ],
            "original",
            "Accounting income follows the instrument: $40,000 + $30,000 + $10,000 of interest and dividends, including tax-exempt interest, less the half of the trustee's fee charged to income ($4,000) and the return preparation fee ($2,000) = $74,000. The capital gain and the advisory fee belong to principal.",
          ),
        ),
        rp(
          "**Capital gain.** ",
          segment(
            "capital-gain",
            "The $25,000 capital gain is carried out to Celia on her Schedule K-1, because she received distributions during the year.",
            [
              "The $25,000 capital gain is taxed to the trust, because the instrument adds it to principal and none of it was paid to Celia.",
              "The $25,000 capital gain is not taxed until the trust ends and distributes its principal.",
              "The $25,000 capital gain is split between the trust and Celia in proportion to the income each keeps.",
            ],
            "The $25,000 capital gain is taxed to the trust, because the instrument adds it to principal and none of it was paid to Celia.",
            "Capital gains allocated to principal are left out of distributable net income unless they are distributed, required to be distributed, or consistently treated as part of a distribution. None of that happened, so the trust is taxed on the gain in 2026 and Celia's distributions do not carry it out.",
          ),
        ),
        rp(
          "**Deductions.** ",
          segment(
            "trustee-fee",
            "Only the $4,000 of Northvale's fee that is charged to income is deductible.",
            [
              "$7,000 of Northvale's $8,000 fee is deductible; the $1,000 allocable to tax-exempt interest is not.",
              "All $8,000 of Northvale's fee is deductible, whether it is charged to income or to principal.",
              "None of Northvale's fee is deductible, because miscellaneous itemized deductions are no longer allowed.",
            ],
            "$7,000 of Northvale's $8,000 fee is deductible; the $1,000 allocable to tax-exempt interest is not.",
            "A fiduciary fee for administering the trust is a cost incurred only because property is held in trust, so §67(e) allows it, and the permanent repeal of miscellaneous itemized deductions does not reach it. It is deductible whether charged to income or principal, but §265 disallows the part allocable to tax-exempt income: 12.5% × $8,000 = $1,000, leaving $7,000.",
          ),
          " ",
          segment(
            "preparation-fee",
            "The $2,000 fee for preparing the 2025 Form 1041 is a miscellaneous itemized deduction and is not deductible.",
            [
              "$1,750 of the $2,000 fee for preparing the 2025 Form 1041 is deductible, because the cost arises only from holding property in trust.",
              "All $2,000 of the fee for preparing the 2025 Form 1041 is deductible, because tax return fees are never allocated to tax-exempt income.",
              "The $2,000 fee for preparing the 2025 Form 1041 is deductible only on the trust's 2025 return.",
            ],
            "$1,750 of the $2,000 fee for preparing the 2025 Form 1041 is deductible, because the cost arises only from holding property in trust.",
            "An individual never files a fiduciary income tax return, so the cost of preparing one is a §67(e) deduction, not a miscellaneous itemized deduction. It is deducted in 2026, when paid, less the 12.5% allocable to tax-exempt interest: $2,000 - $250 = $1,750.",
          ),
          " ",
          segment(
            "advisory-fee",
            "Ridgeway Advisors' $3,000 fee is deductible in full under §67(e).",
            [
              "Ridgeway Advisors' $3,000 fee is not deductible, because an individual holding the same investments would commonly pay it.",
              "Ridgeway Advisors' $3,000 fee is deductible to the extent it exceeds 2% of the trust's adjusted gross income.",
              "Ridgeway Advisors' $3,000 fee is deductible by Celia rather than by the trust.",
            ],
            "Ridgeway Advisors' $3,000 fee is not deductible, because an individual holding the same investments would commonly pay it.",
            "Section 67(e) covers only costs that would not commonly be incurred if the property were held by an individual. Investment advice is such a cost, so the fee is a miscellaneous itemized deduction, which the law no longer allows at all. Only an incremental fee charged because of the trust's unusual investment objective could escape that rule, and Ridgeway charges the trust its standard individual fee. The old 2% floor no longer applies, and the fee is the trust's expense, not Celia's.",
          ),
        ),
        rp(
          "**Distributions after year end.** ",
          segment(
            "sixty-five-day",
            "Because the trust is complex, Northvale may elect to treat a distribution paid to Celia by March 6, 2027, as paid on December 31, 2026.",
            [
              "Because the trust is complex, Northvale may elect to treat a distribution paid to Celia by March 15, 2027, as paid on December 31, 2026.",
              "Because the trust is complex, Northvale may elect to treat a distribution paid to Celia by April 15, 2027, as paid on December 31, 2026.",
            ],
            "original",
            "A complex trust may elect to treat a distribution made within the first 65 days of the next year as made on the last day of the current year. In 2027, January has 31 days and February 28, so the 65th day is March 6. A late-February payment can count for 2026.",
          ),
        ),
        rp(
          "**Filing.** ",
          segment(
            "due-date",
            "Northvale must file Form 1041 by April 15, 2027, or by October 15, 2027, if it requests the automatic extension.",
            [
              "Northvale must file Form 1041 by April 15, 2027, or by September 30, 2027, if it requests the automatic extension.",
              "Northvale must file Form 1041 by March 15, 2027, or by September 15, 2027, if it requests the automatic extension.",
              "Northvale must file Form 1041 by April 15, 2027; no extension is available for a trust's return.",
            ],
            "Northvale must file Form 1041 by April 15, 2027, or by September 30, 2027, if it requests the automatic extension.",
            "Form 1041 is due on the 15th day of the 4th month after the year ends, April 15, 2027, for a calendar-year trust. The automatic extension is 5½ months, to September 30, 2027, not the 6 months an individual gets.",
          ),
          " Celia will receive a Schedule K-1 (Form 1041) showing her share of each class of the trust's income. ",
          segment(
            "form-7203",
            "She must also attach Form 7203 to her 2026 Form 1040 to show her basis in the trust.",
            [
              "She must also attach Form 6198 to her 2026 Form 1040 to show her amount at risk in the trust.",
              "She must also attach Form 8582 to her 2026 Form 1040 to report a passive activity loss from the trust.",
            ],
            "delete",
            "Form 7203 is the basis computation of an S corporation shareholder. A trust beneficiary has no basis, at-risk amount or passive activity in the trust to report; she reports the income her K-1 shows. The sentence does not belong in the memo.",
          ),
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-TCP-00034",
    title: "Individual planning: education credits and the student loan interest deduction",
    blueprint: "I-A",
    skill: "Application",
    reference: "/tcp/personal-financial-planning/personal-financial-planning",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "client-info",
        "Client Information Sheet",
        p("**Emeka and Ngozi Okafor**\n**2026 tax organizer summary**"),
        fields(
          ["Filing status:", "Married filing jointly"],
          ["Wages, Emeka (Form W-2, box 1):", "$96,000"],
          ["Wages, Ngozi (Form W-2, box 1):", "$74,500"],
          ["Other income and adjustments:", "None, apart from any student loan interest deduction"],
        ),
        table(
          ["Family member", "Age at end of 2026", "Education in 2026"],
          [
            [
              "Ada",
              "19",
              "Full-time sophomore at Brookhaven State University, working toward a bachelor's degree. The Okafors first claimed the American opportunity tax credit for her on their 2025 return.",
            ],
            [
              "Kwame",
              "22",
              "Full-time fifth-year student in Brookhaven State's five-year architecture degree program. The Okafors claimed the American opportunity tax credit for him on their 2022, 2023, 2024, and 2025 returns.",
            ],
            ["Ngozi", "47", "One graduate course in logistics analytics at Lakeside College, to improve her skills at work."],
          ],
          { widths: [110, 100, null], align: ["left", "center", "left"] },
        ),
        p(
          "The Okafors claim Ada and Kwame as dependents. Neither child has income. Every family member has a valid Social Security number, no one has a felony drug conviction, and both schools are eligible educational institutions.",
        ),
      ),
      exhibit(
        "expenses",
        "Education Costs for 2026",
        table(
          ["Student", "Item", "Amount ($)", "Paid by"],
          [
            ["Ada", "Tuition and required fees, spring and fall 2026 terms", "9,400", "The Okafors"],
            ["Ada", "Textbooks required for her courses, bought from an online bookseller", "800", "The Okafors"],
            ["Ada", "Room and board in university housing", "11,000", "The Okafors"],
            ["Ada", "Brookhaven Merit Scholarship, which must be used for tuition", "(3,000)", "Brookhaven State"],
            ["Kwame", "Tuition and required fees, spring and fall 2026 terms", "7,500", "The Okafors"],
            ["Ngozi", "Tuition for her course", "2,400", "Ridgeline Freight, her employer"],
          ],
          { widths: [80, null, 100, 150], align: ["left", "left", "right", "left"] },
        ),
        p(
          "The scholarship is tax-free. Ridgeline Freight paid Ngozi's tuition under its qualified educational assistance program (§127) and gave her no other educational assistance in 2026, so the payment is not in her Form W-2 wages.",
        ),
      ),
      exhibit(
        "loan-and-bill",
        "Loan Statement and Tuition Bill",
        p("__Form 1098-E, Student Loan Interest Statement (summary)__"),
        fields(
          ["Lender:", "U.S. Department of Education"],
          ["Borrower:", "Emeka Okafor"],
          ["Loan:", "Direct PLUS loan for parents, taken out in 2022 to pay Kwame's qualified education expenses"],
          ["Student loan interest received by lender in 2026:", "$2,800"],
        ),
        p("__Brookhaven State University: statement for Kwame Okafor__"),
        fields(
          ["Term:", "Spring 2027; classes begin January 11, 2027"],
          ["Tuition and required fees:", "$3,800"],
          ["Due date:", "January 8, 2027"],
          ["Status at December 15, 2026:", "Not yet paid"],
        ),
      ),
      exhibit(
        "limits",
        "Amounts for 2026",
        table(
          ["Item", "Married filing jointly"],
          [
            ["Student loan interest deduction: maximum", "$2,500"],
            ["Student loan interest deduction: modified AGI phase-out range", "$175,000 to $205,000"],
            [
              "American opportunity tax credit and lifetime learning credit: modified AGI phase-out range",
              "$160,000 to $180,000",
            ],
          ],
          { widths: [null, 200], align: ["left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Emeka and Ngozi Okafor are married, file jointly, and use the cash method and the calendar year. Your firm is preparing their 2026 Form 1040. On December 15, 2026, Ngozi asked whether the family's college costs give them any tax benefits for 2026, and whether paying anything before year end would help.",
      ),
      p(
        "**Part 1.** For each family member in column A, select in column B the education credit, if any, that the Okafors can claim for that person's 2026 expenses. " +
          ANY_TIMES,
      ),
      grid("credits", [470, 345], [
        [head("Family member"), head("Education credit")],
        [
          cell("Ada"),
          educationCredit(
            "American opportunity tax credit",
            "Ada is enrolled at least half-time in her first four years of postsecondary education, has no drug conviction, and has had the AOTC claimed for her only once before. The AOTC is worth up to $2,500 per student, 40% of it refundable, so it beats the lifetime learning credit for her.",
          ),
        ],
        [
          cell("Kwame"),
          educationCredit(
            "Lifetime learning credit",
            "The AOTC can be claimed for a student for no more than four tax years, and the Okafors used all four for Kwame in 2022 through 2025; he is also past his first four years of college. The lifetime learning credit has no limit on years, so his 2026 tuition qualifies for it.",
          ),
        ],
        [
          cell("Ngozi"),
          educationCredit(
            "Neither credit",
            "Qualified expenses are reduced by tax-free educational assistance, including payments excluded under an employer's §127 program. Ridgeline paid all $2,400 of her tuition tax-free, so the Okafors paid no expenses for her that could support either credit.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter in column B the amount for each item in column A. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("amounts", [560, 255], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Student loan interest deduction for 2026"),
          num(
            2500,
            "Interest on a PLUS loan a parent took out to pay a dependent's qualified education expenses is qualified student loan interest. Modified AGI for this deduction is figured before the deduction itself: $96,000 + $74,500 = $170,500, below the $175,000 start of the phase-out, so the deduction is the $2,500 maximum, not the $2,800 paid.",
          ),
        ],
        [
          cell("Ada's qualified education expenses for the American opportunity tax credit"),
          num(
            7200,
            "$9,400 of tuition and fees + $800 of required course materials, which count for the AOTC wherever they are bought - the $3,000 tax-free scholarship = $7,200. Room and board never counts for the credit.",
          ),
        ],
        [
          cell("American opportunity tax credit for Ada, after the phase-out"),
          num(
            1500,
            "The tentative credit is 100% of the first $2,000 of expenses + 25% of the next $2,000 = $2,500. Modified AGI is $170,500 - $2,500 = $168,000, so the credit is reduced by ($168,000 - $160,000) ÷ $20,000 = 40%: $2,500 × 60% = $1,500.",
          ),
        ],
        [
          cell("Refundable part of the American opportunity tax credit"),
          num(
            600,
            "40% of the AOTC allowed is refundable: 40% × $1,500 = $600. The other $900 is nonrefundable. The 40% applies to the credit after the phase-out, not to the $2,500 maximum.",
          ),
        ],
        [
          cell("Lifetime learning credit for 2026, after the phase-out"),
          num(
            900,
            "The credit is 20% of up to $10,000 of qualified expenses per return. Only Kwame's $7,500 counts: Ada's expenses support the AOTC, and Ngozi's were paid tax-free by her employer. 20% × $7,500 = $1,500, reduced to 60% by the phase-out: $900.",
          ),
        ],
        [
          cell(
            "Increase in the 2026 lifetime learning credit if the Okafors pay Kwame's spring 2027 bill on December 28, 2026",
          ),
          num(
            300,
            "Expenses paid in 2026 for an academic period that begins in the first three months of 2027 count for 2026. The expenses become $7,500 + $3,800 = $11,300, capped at $10,000: 20% × $10,000 × 60% = $1,200, or $300 more than $900. Only $2,500 of the $3,800 adds to the credit because of the cap.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-TCP-00035",
    title: "Consolidated return: a member acquired midyear, intercompany items and the CNOL deduction",
    blueprint: "II-A-3",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/consolidated-returns",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "structure",
        "Group Structure",
        p("**Tamsin Robotics Inc. and related corporations**\n**Stock ownership during 2026**"),
        table(
          ["Corporation", "Owners", "Since"],
          [
            ["Tamsin Robotics Inc. (common parent)", "Individual shareholders; no shareholder owns more than 30%", ""],
            ["Kerrow Precision Parts Inc.", "Tamsin, 100%", "2019"],
            ["Quillon Sensor Corp.", "Tamsin, 60%; Kerrow, 25%; an unrelated individual, 15% (one class of stock)", "2020"],
            ["Marrow Creek Freight Inc.", "Tamsin, 100%, bought from the company's two founders for $3,900,000 at the end of the day on June 30, 2026", "June 30, 2026"],
            ["Ashgrove Coatings Inc.", "Tamsin, stock with 85% of the voting power and 75% of the value; unrelated investors own the rest, including all of a class of nonvoting common stock", "2018"],
          ],
          { widths: [200, null, 110], align: ["left", "left", "left"] },
        ),
        p(
          "All five are domestic C corporations with calendar tax years. Tamsin has filed consolidated returns since 2019, and its group includes every corporation eligible to join it.",
        ),
      ),
      exhibit(
        "separate",
        "Separate Taxable Income Worksheet",
        p("**Tamsin Robotics Inc. group: 2026 taxable income computed as if each corporation filed its own return**"),
        table(
          ["Corporation", "Taxable income ($)"],
          [
            ["Tamsin Robotics Inc.", "1,046,000"],
            ["Kerrow Precision Parts Inc.", "310,000"],
            ["Quillon Sensor Corp.", "95,000"],
            ["Marrow Creek Freight Inc., January 1 through December 31, 2026", "352,000"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        ul(
          "Each figure leaves out capital gains and losses, the dividends-received deduction and any NOL deduction, and is before any consolidated return adjustment. It includes every other item for 2026, including each intercompany item described in the controller's email when it occurred.",
          "Tamsin's figure includes the $230,000 of dividends it received in 2026, with no dividends-received deduction.",
          "Marrow Creek closed its books at the end of the day on June 30, 2026: its taxable income for January 1 through June 30 was $138,000. No election will be made to allocate its 2026 items ratably.",
        ),
      ),
      exhibit(
        "controller-email",
        "Email from Group Controller",
        fields(
          ["From:", "Group Controller, Tamsin Robotics Inc."],
          ["To:", "Tax senior"],
          ["Sent:", "March 2, 2027"],
          ["Subject:", "Items for the 2026 consolidated return"],
        ),
        ol(
          "**Components.** On the 2025 consolidated return, $52,000 of Kerrow's profit on components still in Tamsin's inventory at December 31, 2025, was deferred. Those components were all used in robots sold to customers in 2026. During 2026, Kerrow sold Tamsin components for $640,000 that cost Kerrow $480,000. At December 31, 2026, components bought from Kerrow in 2026 for $160,000 were still in Tamsin's inventory, as parts or in unsold robots.",
          "**Freight.** Marrow Creek has delivered Tamsin's robots to customers since 2022 for $8,000 a month. Tamsin paid it $96,000 for 2026, $48,000 in each half of the year, and deducts the charges as a selling expense.",
          "**Dividends.** Kerrow paid Tamsin a $120,000 dividend in June 2026. Marrow Creek paid its founders a $30,000 dividend in May 2026 and paid Tamsin a $50,000 dividend in November 2026. Ashgrove paid Tamsin a $60,000 dividend in September 2026.",
          "**Land.** In April 2026, Tamsin sold Quillon a parcel of land it had held as an investment since 2016, for $310,000. Tamsin's basis was $390,000. Quillon still holds the land as an investment.",
          "**Stock sales.** Tamsin sold stock of an unrelated public company that it had held for four years at a $60,000 long-term capital gain. Quillon sold stock of another unrelated company that it had held for two years at a $25,000 long-term capital loss. In March 2026, Marrow Creek sold investment land at a $20,000 long-term capital gain.",
          "**Losses carried forward.** The group's 2023 consolidated net operating loss has $1,400,000 left to carry to 2026. None of it is attributable to Marrow Creek, which has no losses of its own to carry forward. The group has no capital loss carryovers.",
        ),
      ),
    ],
    body: [
      p(
        "Tamsin Robotics Inc. is the common parent of an affiliated group that files a consolidated federal income tax return. You are the tax senior preparing the group's 2026 Form 1120. The facts are in the exhibits above.",
      ),
      p(
        "**Part 1.** For each corporation in column A, select in column B how it is treated on the group's 2026 consolidated return. " +
          ANY_TIMES,
      ),
      grid("members", [330, 490], [
        [head("Corporation"), head("Treatment")],
        [
          cell("Quillon Sensor Corp."),
          membership(
            "Member for all of 2026: include all of its income",
            "A corporation is a member if members of the group together own stock with at least 80% of its voting power and value. Tamsin's 60% and Kerrow's 25% are combined, because Kerrow is itself a member, for 85%. A member's income is included in full; the 15% outside owner does not reduce it.",
          ),
        ],
        [
          cell("Marrow Creek Freight Inc."),
          membership(
            "Member for part of 2026: include only its income while a member",
            "Tamsin bought all of Marrow Creek's stock at the end of the day on June 30, so Marrow Creek became a member then and its tax year ended. Its income for January 1 through June 30 goes on its own short-year return, and its income from July 1 on goes on the group's return.",
          ),
        ],
        [
          cell("Ashgrove Coatings Inc."),
          membership(
            "Not a member: include only the dividends it pays Tamsin, with a DRD",
            "Membership needs 80% of the value as well as 80% of the voting power. Tamsin's 75% of the value falls short, and nonvoting common stock is not the plain preferred stock that is left out of the count. Ashgrove files its own return, and its dividend to Tamsin is income from outside the group, eligible for a DRD.",
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the amount of each item in the group's 2026 consolidated taxable income."),
      ul(
        "Enter whole numbers.",
        "Enter an adjustment that reduces taxable income as a negative number, using a leading minus sign. Enter the dividends-received deduction and the net operating loss deduction as positive amounts.",
        "If an amount is zero, enter a zero.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Marrow Creek's taxable income included in the consolidated return"),
          num(
            214000,
            "Marrow Creek closed its books, so the group includes its actual income from July 1 through December 31: $352,000 - $138,000 = $214,000. Including the whole $352,000 would reach back before it joined; a ratable split, 184/365 × $352,000 = $177,447, applies only if elected.",
          ),
        ],
        [
          cell("Adjustment for Kerrow's intercompany sales of components"),
          num(
            12000,
            "Kerrow's 2026 gross profit rate is ($640,000 - $480,000) ÷ $640,000 = 25%, so the profit on the $160,000 of components still in Tamsin's inventory, 25% × $160,000 = $40,000, is deferred. The $52,000 deferred from 2025 is taken into account now, because Tamsin sold those components outside the group in 2026: $52,000 - $40,000 = $12,000. Deferring only this year's profit would give -$40,000.",
          ),
        ],
        [
          cell("Adjustment for the freight Marrow Creek charged Tamsin"),
          num(
            0,
            "For July through December, Tamsin's $48,000 deduction and Marrow Creek's $48,000 of income are both in the group's income and offset. For January through June, Marrow Creek was not a member: its income is on its own return, and Tamsin's deduction for a payment to an outsider stays. Neither half needs an adjustment.",
          ),
        ],
        [
          cell("Adjustment for intercompany dividends"),
          num(
            -170000,
            "A distribution from one member to another is excluded from the recipient's income: Kerrow's $120,000 and Marrow Creek's November dividend of $50,000, paid while it was a member, for -$170,000. Ashgrove's $60,000 comes from outside the group and stays in income, and the $30,000 Marrow Creek paid its founders never reached the group.",
          ),
        ],
        [
          cell("Consolidated capital gain net income"),
          num(
            35000,
            "Capital gains and losses are netted on group totals: Tamsin's $60,000 gain less Quillon's $25,000 loss = $35,000. Tamsin's $80,000 loss on the land ($310,000 - $390,000) is deferred while Quillon, a member, holds the land, and Marrow Creek's March gain is on its separate return for the months before it joined.",
          ),
        ],
        [
          cell("Dividends-received deduction"),
          num(
            39000,
            "Only Ashgrove's dividend is eligible. Tamsin owns at least 20% of Ashgrove, so the deduction is 65% × $60,000 = $39,000, well under 65% of the group's taxable income. Ashgrove is not in Tamsin's affiliated group, so the 100% deduction is not available.",
          ),
        ],
        [
          cell("Consolidated net operating loss deduction"),
          num(
            1202400,
            "CTI before the NOL deduction is $1,046,000 + $310,000 + $95,000 + $214,000 + $12,000 + $0 - $170,000 + $35,000 - $39,000 = $1,503,000. A CNOL arising after 2017 is deductible only up to 80% of that amount: 80% × $1,503,000 = $1,202,400, less than the $1,400,000 available.",
          ),
        ],
        [
          cell("Consolidated taxable income"),
          num(
            300600,
            "$1,503,000 - $1,202,400 = $300,600, taxed at 21% for a consolidated tax of $63,126. The other $1,400,000 - $1,202,400 = $197,600 of the CNOL carries forward to 2027.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-TCP-00036",
    title: "Retirement planning: required minimum distributions and early withdrawals",
    blueprint: "I-D",
    skill: "Application",
    reference: "/tcp/personal-financial-planning/personal-financial-planning",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "walter",
        "Walter Brennan: IRA Statement Summary",
        fields(
          ["Owner:", "Walter Brennan, born March 3, 1952"],
          ["Account:", "Traditional IRA at Ferrisport Investments (no nondeductible contributions)"],
          ["Beneficiaries:", "Owen Brennan and Clara Brennan, his children from his first marriage, in equal shares"],
          ["Balance, December 31, 2025:", "$612,000"],
          ["Balance, December 31, 2026:", "$598,000"],
        ),
        table(
          ["Date", "Distribution"],
          [
            ["December 10, 2025", "His full required minimum distribution for 2025"],
            ["July 15, 2026", "$15,000"],
            ["February 12, 2027", "$9,000"],
          ],
          { widths: [200, null], align: ["left", "left"] },
        ),
        p(
          "Walter took the February 2027 distribution to make up what he missed for 2026, and he will file Form 5329 with his 2026 return in April 2027. He will not ask the IRS to waive the tax. The IRS has not contacted him about his 2026 distributions.",
        ),
      ),
      exhibit(
        "uniform-table",
        "Uniform Lifetime Table (Excerpt)",
        table(
          ["Age of IRA owner", "Distribution period (years)"],
          [
            ["72", "27.4"],
            ["73", "26.5"],
            ["74", "25.5"],
            ["75", "24.6"],
            ["76", "23.7"],
            ["77", "22.9"],
          ],
          { widths: [200, 200], align: ["center", "center"] },
        ),
      ),
      exhibit(
        "june",
        "June Brennan: 2026 Distributions",
        fields(["Owner:", "June Brennan, born August 21, 1969"]),
        p(
          "June retired from Halden Logistics on September 30, 2025. She has never made nondeductible contributions to a traditional IRA or after-tax contributions to an employer plan, and she has never converted an amount to a Roth IRA. In 2026 she received the distributions below. None was rolled over.",
        ),
        table(
          ["Account", "Amount ($)", "Notes"],
          [
            [
              "Halden Logistics 401(k) plan",
              "40,000",
              "Paid to her in May 2026. The plan withheld $8,000 of federal income tax.",
            ],
            [
              "Rollover IRA, funded in 2018 from an earlier employer's 401(k) plan",
              "25,000",
              "She used $18,000 of it in 2026 to pay her son's tuition and required fees at Lakemont College, where he is a full-time student with no scholarships, and the rest to replace her roof.",
            ],
            [
              "Roth IRA",
              "12,000",
              "Her first contribution was for 2019. Her contributions total $9,000, and the account was worth $16,500 just before the withdrawal. She used the money to buy a car.",
            ],
          ],
          { widths: [200, 100, null], align: ["left", "right", "left"] },
        ),
      ),
    ],
    body: [
      p(
        "Walter Brennan and his wife, June, file jointly. Walter retired years ago; June retired in 2025. You are preparing their 2026 Form 1040 and reviewing their retirement distributions. June is not a beneficiary of Walter's IRA.",
      ),
      p(
        "**Part 1.** For each item in column A about Walter's traditional IRA, enter the amount or select the answer in column B. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("walter-rmd", [470, 345], [
        [head("Item"), head("Response")],
        [
          cell("Walter's required minimum distribution for 2026 ($)"),
          num(
            24000,
            "Walter, born in 1952, has an applicable age of 73. His 2026 RMD is the December 31, 2025, balance divided by the Uniform Lifetime Table factor for his age at the end of 2026, 74: $612,000 ÷ 25.5 = $24,000. June is more than 10 years younger, but the joint life table is used only when the spouse is the sole beneficiary, and Walter's children are his beneficiaries.",
          ),
        ],
        [
          cell("The date by which Walter had to take his 2026 required minimum distribution"),
          rmdDeadline(
            "December 31, 2026",
            "Only the first RMD, for the year the owner reaches the applicable age, may wait until April 1 of the next year. Walter reached 73 in 2025 and took that RMD in 2025, so his 2026 RMD was due by December 31, 2026. April 15, 2027, is the return's due date, not a distribution deadline.",
          ),
        ],
        [
          cell("Excise tax on Walter's missed 2026 distribution ($)"),
          num(
            900,
            "The shortfall is $24,000 - $15,000 = $9,000. The excise tax is 25% of a shortfall, reduced to 10% when the owner takes the missed amount and reports the tax on Form 5329 within the correction window, which Walter does before any IRS notice: 10% × $9,000 = $900. He does not ask for a waiver for reasonable error, so the tax is not $0. The February 2027 withdrawal is 2027 income.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each of June's 2026 distributions in column A, enter in column B the amount included in the Brennans' 2026 gross income, and in column C the 10% additional tax on early distributions. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("june-distributions", [330, 240, 245], [
        [head("Distribution"), head("Included in gross income ($)"), head("Additional tax ($)")],
        [
          cell("$40,000 from the Halden Logistics 401(k) plan"),
          num(
            40000,
            "June made no after-tax contributions, so the whole $40,000 is ordinary income. The $8,000 withheld is a credit against the Brennans' tax; it does not reduce the amount included.",
          ),
          num(
            0,
            "June left Halden in 2025, the year she turned 56, so distributions from Halden's plan are exempt from the 10% additional tax under the exception for employees who separate from service in or after the year they reach 55. The exception covers only that employer's plan.",
          ),
        ],
        [
          cell("$25,000 from the rollover IRA"),
          num(
            25000,
            "June has no basis in the IRA, so all $25,000 is ordinary income, whatever it paid for. The education exception waives only the additional tax.",
          ),
          num(
            700,
            "The age-55 exception does not apply to IRAs. The education exception covers the $18,000 she paid for her son's qualified higher education expenses in 2026, so the 10% applies only to the other $7,000: $700.",
          ),
        ],
        [
          cell("$12,000 from the Roth IRA"),
          num(
            3000,
            "June is under 59½, so this is not a qualified distribution, even though her first Roth contribution was more than five years ago. Under the ordering rules her $9,000 of contributions comes out first, tax-free, and the other $3,000 is earnings, which are ordinary income.",
          ),
          num(
            300,
            "The $3,000 of earnings is taxable, June is under 59½, and no exception applies to buying a car, so the additional tax is 10% × $3,000 = $300. The $9,000 of contributions bears no additional tax.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-TCP-00037",
    title: "Entity planning: choosing among a C corporation, an S corporation, and a partnership",
    blueprint: "III-A",
    skill: "Analysis",
    reference: "/tcp/entity-tax-planning/formation-and-liquidation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "business-plan",
        "Business Plan Summary",
        p("**Brightwater Brewing**\n**Summary prepared for the founders' meeting, January 2026**"),
        ul(
          "**Owners.** Ines Calder and Rafael Moreau, both U.S. citizens, will each own 50% and contribute $50,000 of cash for it. Both will work full time in the business.",
          "**Financing.** The business will borrow $400,000 from Harbor State Bank to buy brewing equipment. Ines and Rafael will each personally guarantee $200,000 of the loan, with no right to be repaid by the other. No owner will lend money to the business.",
          "**Form.** The business will be a state-law LLC, taxed as a partnership unless it elects to be taxed as a C corporation or an S corporation. It is eligible for any of the three.",
          "**First year, 2026.** Because of 100% bonus depreciation on the equipment, the business expects a tax loss of $260,000 before any pay to the owners. It will pay the owners nothing in 2026.",
        ),
      ),
      exhibit(
        "projection",
        "Projection for a Profitable Year",
        p("**Brightwater Brewing**\n**Projected results for 2028, under 2026 law**"),
        table(
          ["Item", "Assumption"],
          [
            ["Profit before any pay to the owners and before payroll taxes on it", "$360,000"],
            ["Pay to owners: C or S corporation", "A salary of $80,000 to each owner, which is reasonable for the work"],
            ["Pay to owners: partnership", "No guaranteed payments; each partner's share of ordinary income is $180,000"],
            ["Distributions: C corporation", "All of its income after corporate tax is paid out as dividends in 2028"],
            ["Corporate income tax rate", "21%"],
            ["Each owner's tax rate on salary and ordinary business income", "32%"],
            ["Each owner's tax rate on qualified dividends, including the net investment income tax", "18.8%"],
            [
              "Qualified business income deduction",
              "20% of qualified business income from an S corporation or partnership, with no other limit",
            ],
            ["FICA", "7.65% each for the employer and the employee"],
            ["Self-employment tax", "15.3% of 92.35% of a partner's share of ordinary income"],
          ],
          { widths: [null, 340], align: ["left", "left"] },
        ),
        p(
          "Every amount is below the Social Security wage base. In figuring income tax, ignore the employer's share of FICA: it does not reduce either corporation's taxable income or ordinary business income, or the C corporation's dividends. Also ignore the deduction for one-half of self-employment tax, state taxes, and the time value of money.",
        ),
      ),
    ],
    body: [
      p(
        "Ines Calder and Rafael Moreau are forming Brightwater Brewing and have asked your firm to compare the tax results of the three forms it could take. Both owners materially participate, and neither the passive activity rules nor the excess business loss limit would restrict their deductions.",
      ),
      p(
        "**Part 1.** For each tax classification in column A, enter in column B the amount of the 2026 loss that each owner can deduct on his or her own 2026 return. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("first-year", [560, 255], [
        [head("Tax classification"), head("Loss each owner deducts for 2026 ($)")],
        [
          cell("Partnership"),
          num(
            130000,
            "Each partner's share of the loss is 50% × $260,000 = $130,000. A partner's basis includes his or her share of partnership debt, and each owner bears the economic risk of loss for the $200,000 he or she guarantees, so outside basis and the amount at risk are $50,000 + $200,000 = $250,000. The whole $130,000 is deductible.",
          ),
        ],
        [
          cell("S corporation"),
          num(
            50000,
            "Each shareholder's share is $130,000, but losses are limited to stock basis plus debt basis. Stock basis is the $50,000 contributed, and there is no debt basis, because guaranteeing a bank loan to the corporation creates none until the shareholder actually pays on it. $50,000 is deductible and $80,000 is suspended.",
          ),
        ],
        [
          cell("C corporation"),
          num(
            0,
            "A C corporation's loss stays in the corporation as a net operating loss, carried forward to offset up to 80% of its later taxable income. The owners deduct nothing.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the 2028 projection, enter in column B each total for both owners combined. Round to the nearest dollar.",
      ),
      grid("profit-year", [560, 255], [
        [head("Item, for 2028"), head("Amount ($)")],
        [
          cell("C corporation: corporate income tax plus the owners' income tax on their salaries and dividends"),
          num(
            122904,
            "Corporate taxable income is $360,000 - $160,000 of salaries = $200,000, and its tax is 21% × $200,000 = $42,000. The $158,000 left is paid out as dividends, taxed at 18.8%: $29,704. The salaries are taxed at 32%: $51,200. Total $42,000 + $29,704 + $51,200 = $122,904. Neither salaries nor C corporation dividends are qualified business income.",
          ),
        ],
        [
          cell("S corporation: the owners' income tax on their salaries and ordinary business income"),
          num(
            102400,
            "Ordinary business income of $360,000 - $160,000 = $200,000 passes through, less a QBI deduction of 20% × $200,000 = $40,000. Taxable amounts are $160,000 of salaries + $160,000 = $320,000, × 32% = $102,400. There is no corporate-level tax.",
          ),
        ],
        [
          cell("Partnership: the owners' income tax on their shares of ordinary income"),
          num(
            92160,
            "All $360,000 passes through as qualified business income, so the QBI deduction is 20% × $360,000 = $72,000 and the taxable amount is $288,000, × 32% = $92,160. A partnership pays no salaries to its partners, so none of the income is shut out of the QBI deduction.",
          ),
        ],
        [
          cell("Partnership: the owners' self-employment tax"),
          num(
            50866,
            "Both owners work full time in the business, so, like general partners, their shares of ordinary income are net earnings from self-employment: $180,000 × 92.35% = $166,230, × 15.3% = $25,433. For both owners, $50,866. In the corporations, only the $160,000 of salaries bears FICA: 15.3% × $160,000 = $24,480.",
          ),
        ],
      ]),
      p("**Part 3.** For each question in column A, select the answer in column B."),
      grid("conclusions", [400, 415], [
        [head("Question"), head("Answer")],
        [
          cell("Why can S corporation shareholders deduct less of the 2026 loss than partners can?"),
          sLossReason(
            "A shareholder's guarantee of a corporate loan gives no basis; only loans the shareholder makes directly to the corporation do",
            "Partnership debt is shared among the partners and added to their outside basis, but S corporation debt never adds to a shareholder's basis, even if the shareholder guarantees it. Both owners materially participate, so their losses are not passive, and an S corporation may take bonus depreciation like any other business.",
          ),
        ],
        [
          cell("Which classification gives the lowest total of income tax, FICA, and self-employment tax for 2028?"),
          lowestTaxEntity(
            "S corporation",
            "Adding payroll taxes: the C corporation totals $122,904 + $24,480 = $147,384; the S corporation $102,400 + $24,480 = $126,880; the partnership $92,160 + $50,866 = $143,026. The partnership has the lowest income tax, but self-employment tax on all of the partners' income more than uses up the advantage, so the S corporation is lowest in a profitable year, while the partnership gives the largest deduction for the 2026 loss.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-TCP-00038",
    title: "Entity planning: reviewing a memo on converting an LLC to an S corporation",
    blueprint: "III-C",
    skill: "Analysis",
    reference: "/tcp/entity-tax-planning/formation-and-liquidation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "background",
        "Client Background",
        p("**Juniper Ridge Landscape LLC**\n**Engagement notes**"),
        ul(
          "State-law limited liability company formed in 2019. It has never filed Form 8832 or Form 2553 and files Form 1065 as a partnership. Calendar year, accrual method.",
          "Members: Tomas Herrera (60%) and Ava Lindgren (40%), both U.S. citizens who work full time in the business. The members share every item of income, loss, and capital 60/40.",
          "The members want Juniper Ridge to be taxed as an S corporation beginning January 1, 2027, to cut their self-employment tax. They do not want to form a new company or move any assets.",
          "All of the LLC's liabilities arose in the ordinary course of its business.",
        ),
      ),
      exhibit(
        "balance-sheet",
        "Projected Balance Sheet",
        p("**Juniper Ridge Landscape LLC**\n**Projected balance sheet, December 31, 2026**"),
        table(
          ["Item", "Tax basis ($)", "Fair market value ($)"],
          [
            ["Cash and receivables", "150,000", "150,000"],
            ["Equipment and vehicles, net of depreciation", "210,000", "340,000"],
            ["**Total assets**", "**360,000**", "**490,000**"],
            ["Bank loan and payables", "180,000", "180,000"],
            ["Capital, Tomas Herrera (60%)", "108,000", "186,000"],
            ["Capital, Ava Lindgren (40%)", "72,000", "124,000"],
            ["**Total liabilities and capital**", "**360,000**", "**490,000**"],
          ],
          { widths: [null, 150, 170], align: ["left", "right", "right"] },
        ),
        p(
          "Tomas's outside basis in his LLC interest is projected to be $216,000 at December 31, 2026: his $108,000 tax-basis capital plus his $108,000 share of the LLC's liabilities. The members acquired their interests only by contributing to the LLC.",
        ),
      ),
      exhibit(
        "email",
        "Email from Tomas Herrera",
        fields(
          ["From:", "Tomas Herrera"],
          ["To:", "Tax manager"],
          ["Sent:", "November 9, 2026"],
          ["Subject:", "Plans for 2027"],
        ),
        p(
          "Two more things for your memo. Next year I want to give some nonvoting shares to my two kids, who are 20 and 23 and U.S. citizens. Their shares would have the same rights to distributions and liquidation proceeds as ours, just no vote.",
        ),
        p(
          "Also, Ava has been talking to Larkspur Capital LP, a private equity partnership, about selling it half of her shares in mid-2027. All of Larkspur's partners are U.S. individuals.",
        ),
        p("Tomas"),
      ),
    ],
    body: [
      p(
        "Your firm advises Juniper Ridge Landscape LLC and its members. A staff accountant has drafted the memo below on the members' plan to have the LLC taxed as an S corporation. You are reviewing it against the exhibits before it goes to the client.",
      ),
      p(REVIEW_INSTRUCTIONS),
      review(
        "memo",
        rfields(
          ["To:", "Tomas Herrera and Ava Lindgren"],
          ["From:", "Staff accountant"],
          ["Date:", "November 16, 2026"],
          ["Subject:", "Taxing Juniper Ridge as an S corporation from 2027 (DRAFT)"],
        ),
        rp(
          "**Making the election.** Juniper Ridge can be taxed as an S corporation from January 1, 2027, without forming a new company or transferring any assets. ",
          segment(
            "deadline",
            "The LLC must file Form 2553 by December 31, 2026, the last day before the election is to take effect.",
            [
              "The LLC must file Form 2553 by March 15, 2027, or at any time during 2026.",
              "The LLC must file Form 2553 by April 15, 2027, or at any time during 2026.",
              "The LLC must file Form 2553 by September 15, 2027, if it extends its final partnership return.",
            ],
            "The LLC must file Form 2553 by March 15, 2027, or at any time during 2026.",
            "An S election takes effect for a tax year if it is filed during the preceding year or no later than 2 months and 15 days after the year begins, which for a calendar year is March 15. Filing in 2026 works, but so does filing by March 15, 2027; the due dates of the LLC's returns play no part.",
          ),
          " ",
          segment(
            "form-8832",
            "Because Juniper Ridge is an LLC, it must also file Form 8832 to elect to be taxed as a corporation before the S election can take effect.",
            [
              "Because Juniper Ridge is an LLC, it must also file Form 8832 within 75 days after it files Form 2553.",
              "Because Juniper Ridge is an LLC, it must first reorganize as a state-law corporation.",
            ],
            "delete",
            "An eligible entity that files a timely Form 2553 is treated as also electing to be taxed as a corporation, so Form 8832 is not needed, and no state-law change is required. The sentence is wrong and should come out.",
          ),
          " ",
          segment(
            "consent",
            "As the holder of more than 50% of the LLC, Tomas may sign the shareholder consent on Form 2553 for both members.",
            [
              "Both Tomas and Ava must sign the shareholder consent on Form 2553.",
              "No shareholder consent is needed, because the LLC's operating agreement lets the managing member make tax elections.",
              "Members holding at least two-thirds of the LLC must sign the shareholder consent on Form 2553.",
            ],
            "Both Tomas and Ava must sign the shareholder consent on Form 2553.",
            "Every person who is a shareholder when the election is made must consent to it. A majority owner cannot consent for the others, and an operating agreement cannot replace the consents.",
          ),
        ),
        rp(
          "**Tax effect of the change.** ",
          segment(
            "deemed-transfer",
            "The change will be treated as a sale of the LLC's assets at fair market value, so you will be taxed on your shares of the $130,000 of appreciation in the equipment.",
            [
              "The LLC will be treated as contributing all of its assets and liabilities to a new corporation for its stock and then distributing the stock to you, which is tax-free because the liabilities do not exceed the assets' basis.",
              "The LLC will recognize $180,000 of gain, equal to the liabilities the corporation is treated as taking over.",
              "You will recognize gain to the extent your shares of the LLC's liabilities exceed your capital accounts.",
            ],
            "The LLC will be treated as contributing all of its assets and liabilities to a new corporation for its stock and then distributing the stock to you, which is tax-free because the liabilities do not exceed the assets' basis.",
            "A partnership that becomes taxable as a corporation is treated as contributing its assets and liabilities to a new corporation for stock and distributing the stock to its partners. The LLC controls the corporation, so §351 applies, and its $180,000 of liabilities is less than the $360,000 basis of its assets, so §357(c) creates no gain.",
          ),
          " ",
          segment(
            "stock-basis",
            "Tomas's basis in his stock will be $216,000, the same as his outside basis in the LLC.",
            [
              "Tomas's basis in his stock will be $108,000: his $216,000 outside basis less his $108,000 share of the liabilities the corporation takes over.",
              "Tomas's basis in his stock will be $186,000, his share of the fair market value of the LLC's net assets.",
              "Tomas's basis in his stock will be $294,000, his share of the fair market value of the LLC's assets.",
            ],
            "Tomas's basis in his stock will be $108,000: his $216,000 outside basis less his $108,000 share of the liabilities the corporation takes over.",
            "When the corporation takes over the LLC's debts, Tomas's share of them, $108,000, is treated as a distribution of money that reduces his outside basis to $108,000, and the stock he receives in the deemed liquidation takes that basis. It equals 60% of the $180,000 net basis of the LLC's assets. A shareholder's stock basis never includes corporate debt, and the transfer is not at fair market value.",
          ),
          " ",
          segment(
            "big-tax",
            "Because the equipment is worth $130,000 more than its basis, the corporation will owe the built-in gains tax if it sells the equipment within five years.",
            [
              "The built-in gains tax will not apply, because Juniper Ridge will never have been a C corporation.",
              "The corporation will owe the built-in gains tax only if it sells the equipment within one year.",
              "You, rather than the corporation, will owe the built-in gains tax if the corporation sells the equipment within five years.",
            ],
            "The built-in gains tax will not apply, because Juniper Ridge will never have been a C corporation.",
            "The built-in gains tax reaches only appreciation in assets an S corporation held while it was a C corporation, or acquired from a C corporation with a carryover basis. Juniper Ridge goes straight from a partnership to an S corporation, so its appreciation is taxed once, to the shareholders, when realized.",
          ),
        ),
        rp(
          "**Keeping the election.** ",
          segment(
            "compensation",
            "Because you both work full time in the business, the corporation must pay each of you a reasonable salary, subject to payroll taxes, before it makes distributions to you.",
            [
              "Because you are shareholders, the corporation may pay you distributions instead of wages, since a shareholder cannot also be an employee.",
              "Because you both work full time in the business, the corporation must pay each of you guaranteed payments subject to self-employment tax.",
            ],
            "original",
            "Shareholders who perform services for an S corporation are its employees and must be paid reasonable compensation as wages, subject to FICA. Distributions paid in place of a reasonable salary can be treated as wages. Guaranteed payments are a partnership concept.",
          ),
          " ",
          segment(
            "nonvoting",
            "Tomas's plan to give nonvoting shares to his children would create a second class of stock and end the election.",
            [
              "Tomas's plan to give nonvoting shares to his children would not create a second class of stock, because shares that differ only in voting rights are treated as one class.",
              "Tomas's plan to give nonvoting shares to his children would end the election, because shares received by gift cannot be held by an S corporation shareholder.",
              "Tomas's plan to give nonvoting shares to his children would be allowed only if the children had also signed the original election.",
            ],
            "Tomas's plan to give nonvoting shares to his children would not create a second class of stock, because shares that differ only in voting rights are treated as one class.",
            "An S corporation may have only one class of stock, but differences in voting rights alone are disregarded. The nonvoting shares carry the same distribution and liquidation rights, and adult U.S. citizens are eligible shareholders. New shareholders need not consent to an election already in effect.",
          ),
          " ",
          segment(
            "larkspur",
            "Ava's planned sale of half of her shares to Larkspur Capital LP would not affect the election, because all of Larkspur's partners are U.S. individuals.",
            [
              "Ava's planned sale of half of her shares to Larkspur Capital LP would end the election on the day of the sale, because a partnership cannot be an S corporation shareholder.",
              "Ava's planned sale of half of her shares to Larkspur Capital LP would end the election as of January 1, 2027.",
              "Ava's planned sale of half of her shares to Larkspur Capital LP would not affect the election, because the corporation would still have fewer than 100 shareholders.",
            ],
            "Ava's planned sale of half of her shares to Larkspur Capital LP would end the election on the day of the sale, because a partnership cannot be an S corporation shareholder.",
            "Shareholders must be individuals (other than nonresident aliens), estates, and certain trusts and exempt organizations. A partnership is not eligible whoever its partners are, so the sale would terminate the election on the date it occurs, and the corporation would be a C corporation from that day.",
          ),
          " ",
          segment(
            "tax-year",
            "Juniper Ridge must keep the calendar year as an S corporation unless it shows a business purpose for a different year.",
            [
              "Juniper Ridge may adopt any fiscal year it chooses when it becomes an S corporation.",
              "Juniper Ridge must change to a June 30 year end when it becomes an S corporation.",
            ],
            "original",
            "An S corporation must use a permitted year: the calendar year, a year for which it establishes a business purpose, or a year allowed under a §444 election. Staying on the calendar year needs nothing more.",
          ),
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-TCP-00039",
    title: "Entity planning: compensation and distributions for owner-employees",
    blueprint: "III-C",
    skill: "Analysis",
    reference: "/tcp/entity-tax-planning/tax-planning-for-s-corporations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "quillfeather",
        "Quillfeather Studio Inc.: Salary Options",
        p("**Quillfeather Studio Inc.**\n**Owner compensation options for 2026, prepared October 2026**"),
        ul(
          "Quillfeather designs and builds custom furniture. It has been an S corporation since it was formed in 2018 and has no accumulated earnings and profits.",
          "Rhea Castellanos owns all of its stock and works about 50 hours a week as its president, lead designer, and only manager.",
          "Quillfeather expects $300,000 of profit for 2026 before any pay to Rhea and before the employer's payroll taxes on that pay. It has no other items. Whatever it does not pay Rhea as salary, it will distribute to her.",
        ),
        table(
          ["Option", "Rhea's 2026 salary", "Support"],
          [
            ["Plan A", "$36,000", "Rhea's preference; no study"],
            [
              "Plan B",
              "$110,000",
              "Median pay for a full-time owner-manager doing similar work at furniture makers of similar size in the region, from an independent compensation study",
            ],
          ],
          { widths: [90, 150, null], align: ["left", "right", "left"] },
        ),
        p(
          "FICA is 7.65% each for the employer and the employee, and Rhea's salary is below the Social Security wage base under either plan. Rhea and her spouse file jointly. Their taxable income is below the threshold at which the W-2 wage limit on the qualified business income deduction begins, and 20% of their taxable income exceeds 20% of Quillfeather's qualified business income.",
        ),
      ),
      exhibit(
        "ostrow",
        "Ostrow Fabrication Inc.: Meeting Notes",
        p("**Ostrow Fabrication Inc.**\n**Notes from the year-end planning meeting, December 21, 2026**"),
        ul(
          "Ostrow is a C corporation that uses the calendar year and the accrual method. It has ample earnings and profits.",
          "Daniel Ostrow owns all of its stock and is its full-time chief executive. His 2026 pay, including the bonus below, is reasonable for his work.",
          "On December 18, 2026, the board approved 2026 bonuses, fixed in amount, of $60,000 for Daniel and $25,000 for Felipe Ruiz, the sales manager, both to be paid on March 1, 2027. Felipe is Daniel's nephew, the son of Daniel's sister. Neither Felipe nor his parents own any stock. Both employees use the cash method.",
          "To avoid the tax on dividends, Daniel proposes raising his salary for 2027 to $700,000 and paying no dividends. The firm's compensation study shows that $450,000 is reasonable pay for his work in 2027.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm advises two owner-managed corporations on how to pay their owners. Use the exhibits to answer the questions about each. Use 2026 law and rates for 2027.",
      ),
      p(
        "**Part 1.** For each item in column A about Quillfeather Studio Inc., enter the amount or select the answer in column B. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("quillfeather-pay", [470, 345], [
        [head("Item"), head("Response")],
        [
          cell("Total FICA, the employer and employee shares combined, on Rhea's salary under Plan A ($)"),
          num(
            5508,
            "Salary bears FICA of 7.65% from Quillfeather and 7.65% from Rhea: 15.3% × $36,000 = $5,508. The rest of the profit reaches Rhea as pass-through income and distributions, which bear no payroll or self-employment tax.",
          ),
        ],
        [
          cell("Total FICA, the employer and employee shares combined, on Rhea's salary under Plan B ($)"),
          num(
            16830,
            "15.3% × $110,000 = $16,830, or $11,322 more than under Plan A. That is the cost of a salary the compensation study supports.",
          ),
        ],
        [
          cell("Quillfeather's ordinary business income under Plan B ($)"),
          num(
            181585,
            "Quillfeather deducts the salary and its own 7.65% share of FICA, 7.65% × $110,000 = $8,415: $300,000 - $110,000 - $8,415 = $181,585. Rhea's share of FICA is withheld from her salary and is not Quillfeather's expense.",
          ),
        ],
        [
          cell("Rhea's qualified business income deduction under Plan B ($)"),
          num(
            36317,
            "Wages paid to a shareholder are not qualified business income, so QBI is the $181,585 of ordinary business income, and the deduction is 20% × $181,585 = $36,317. Below the threshold the W-2 wage limit does not apply, and the taxable income limit does not bind.",
          ),
        ],
        [
          cell("If Quillfeather adopts Plan A and the IRS examines its 2026 return, the most likely result"),
          lowSalaryResult(
            "Part of the distributions is treated as wages, and Quillfeather owes payroll taxes on it, with interest and penalties",
            "A shareholder who works in the business must be paid reasonable compensation before distributions. Rhea runs Quillfeather full time and the study puts her pay at $110,000, so the IRS can treat part of the distributions as wages. Low pay does not end the election, Quillfeather has no AE&P from which a dividend could come, and the salary it paid stays deductible.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each item in column A about Ostrow Fabrication Inc., select the answer or enter the amount in column B. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("ostrow-pay", [470, 345], [
        [head("Item"), head("Response")],
        [
          cell(
            "If the IRS finds Daniel's proposed 2027 salary unreasonable, the $250,000 paid above reasonable pay is treated as",
          ),
          excessPayResult(
            "A constructive dividend: Ostrow cannot deduct it, and Daniel is taxed on it as a dividend",
            "Pay above a reasonable amount for the services is not an ordinary and necessary business expense. Paid by a corporation with earnings and profits to its shareholder, the excess is a constructive dividend: Ostrow loses the deduction, and Daniel reports dividend income instead of wages, so the second level of tax the plan was meant to avoid comes back.",
          ),
        ],
        [
          cell("Additional corporate income tax Ostrow would owe for 2027 if the $250,000 is disallowed ($)"),
          num(
            52500,
            "Ostrow would lose a deduction of $700,000 - $450,000 = $250,000, so its taxable income would rise by $250,000 and its tax by 21% × $250,000 = $52,500. The $450,000 of reasonable pay stays deductible.",
          ),
        ],
        [
          cell("Ostrow's 2026 deduction for the two year-end bonuses ($)"),
          num(
            25000,
            "An accrual-method corporation deducts a bonus fixed by year end in the year accrued if it is paid within 2½ months after year end, as both are. But §267(a)(2) defers the deduction for an amount owed to a related cash-method payee, such as a more-than-50% shareholder, until the payee includes it, so Daniel's $60,000 is deducted in 2027. Nephews are not family under the §267 attribution rules, and Felipe owns no stock, so his $25,000 is deductible for 2026.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-TCP-00040",
    title: "Entity planning: a subsidiary liquidation and forming a new entity",
    blueprint: "III-A",
    skill: "Analysis",
    reference: "/tcp/entity-tax-planning/formation-and-liquidation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "liquidation",
        "Tidewater Supply Inc.: Liquidation",
        p("**Tidewater Supply Inc.**\n**Summary of liquidating distributions, March 31, 2026**"),
        p(
          "Tidewater adopted a plan of complete liquidation on January 15, 2026, and distributed all of its assets on March 31, 2026, in proportion to stock ownership. Its only liability was the mortgage.",
        ),
        table(
          ["Asset", "Tidewater's adjusted basis ($)", "Fair market value ($)", "Distributed to"],
          [
            ["Warehouse (building and land), subject to a $600,000 mortgage", "480,000", "1,200,000", "Larkin Holdings Inc."],
            ["Warehouse equipment", "120,000", "300,000", "Larkin Holdings Inc."],
            ["Vacant land", "40,000", "100,000", "Eva Strand"],
          ],
          { widths: [null, 140, 140, 160], align: ["left", "right", "right", "left"] },
        ),
        table(
          ["Shareholder", "Share of Tidewater's only class of stock", "Basis in Tidewater stock ($)"],
          [
            ["Larkin Holdings Inc., a C corporation, owner since 2015", "90%", "350,000"],
            ["Eva Strand, an individual", "10%", "25,000"],
          ],
          { widths: [null, 180, 180], align: ["left", "right", "right"] },
        ),
        p(
          "The mortgage was taken out in 2019 to pay for an addition to the warehouse. Larkin took the warehouse subject to it.",
        ),
      ),
      exhibit(
        "proposal",
        "Proposal for Harborline Logistics",
        p("**Harborline Logistics**\n**Formation proposal, October 2026**"),
        ul(
          "**Larkin Holdings Inc.** would contribute the warehouse it received from Tidewater, still worth $1,200,000 and still subject to the $600,000 mortgage, which the new entity would take the warehouse subject to. Ignore depreciation since March 31, 2026.",
          "**Mara Odell**, an individual, would contribute $300,000 of cash.",
          "**Glen Pruitt**, an individual, would manage the business. He would contribute no property.",
          "After the formation, the entity's only assets would be the warehouse and the cash, and its only liability the mortgage.",
        ),
        table(
          ["Owner", "Option 1: Harborline Logistics Inc., a C corporation", "Option 2: Harborline Logistics LLC, taxed as a partnership"],
          [
            ["Larkin", "60% of the only class of stock", "Two-thirds of capital; 60% of profits and losses"],
            ["Odell", "30% of the stock", "One-third of capital; 30% of profits and losses"],
            [
              "Pruitt",
              "10% of the stock, fully vested, for his services",
              "A 10% interest in future profits only, for his services, that meets the IRS safe harbor for profits interests",
            ],
          ],
          { widths: [90, null, null], align: ["left", "left", "left"] },
        ),
        p(
          "No owner would guarantee the mortgage, so in Option 2 it would be a nonrecourse liability. The LLC's tax adviser has determined that Larkin's share of the mortgage under the §752 regulations would be $408,000.",
        ),
      ),
    ],
    body: [
      p(
        "Larkin Holdings Inc. is a calendar-year C corporation. In March 2026 it completed the liquidation of its subsidiary, Tidewater Supply Inc. It now plans to join two individuals in a new logistics business and is deciding whether the business should be a corporation or an LLC. You are advising Larkin.",
      ),
      p(
        "**Part 1.** For each item in column A about the Tidewater liquidation, enter the amount or select the answer in column B. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("liquidation-results", [470, 345], [
        [head("Item"), head("Response")],
        [
          cell("Gain Tidewater recognizes on its liquidating distributions ($)"),
          num(
            60000,
            "In a §332 liquidation, the subsidiary recognizes no gain or loss on property it distributes to its 80% parent (§337), so the warehouse and equipment produce no gain. Property distributed to a minority shareholder is treated as sold: the land produces $100,000 - $40,000 = $60,000 of gain (a loss would not have been allowed).",
          ),
        ],
        [
          cell("How Larkin is taxed on the liquidation, and its basis in the assets it receives"),
          parentTreatment(
            "No gain or loss, and a carryover of Tidewater's basis in each asset received",
            "Larkin has owned at least 80% of Tidewater's vote and value since 2015, so §332 applies: Larkin recognizes no gain or loss, even though the $900,000 of net assets it receives ($1,500,000 - $600,000) exceeds its $350,000 stock basis, and under §334(b) it takes Tidewater's basis in each asset. Its basis in the Tidewater stock simply disappears.",
          ),
        ],
        [
          cell("Larkin's basis in the warehouse after the liquidation ($)"),
          num(
            480000,
            "Carryover basis: Tidewater's $480,000 adjusted basis. Neither the $1,200,000 FMV nor Larkin's $350,000 stock basis plays any part.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each item in column A, enter in column B the result if Harborline is formed as a corporation (Option 1) and in column C the result if it is formed as an LLC (Option 2). Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("formation-results", [330, 240, 245], [
        [head("Item"), head("Option 1: corporation ($)"), head("Option 2: LLC ($)")],
        [
          cell("Gain Larkin recognizes on contributing the warehouse"),
          num(
            120000,
            "The exchange qualifies under §351, so gain is recognized only for boot or for liabilities in excess of basis. The $600,000 mortgage exceeds the warehouse's $480,000 basis by $120,000, which is gain under §357(c). The mortgage had a business purpose, so §357(b) does not make all of it boot.",
          ),
          num(
            0,
            "Section 721 lets a partner contribute property tax-free with no control test. Larkin is relieved of the $600,000 mortgage but takes on a $408,000 share of it, a net decrease of $192,000 treated as a distribution of money. That is less than its $480,000 basis, so there is no gain.",
          ),
        ],
        [
          cell("Larkin's basis in its Harborline stock or LLC interest"),
          num(
            0,
            "$480,000 basis of the warehouse - $600,000 of liabilities taken over + $120,000 of gain recognized = $0.",
          ),
          num(
            288000,
            "$480,000 basis of the warehouse - $600,000 of liabilities relieved + $408,000 share of the mortgage = $288,000. A partner, unlike a shareholder, keeps a share of the entity's debt in basis.",
          ),
        ],
        [
          cell("Ordinary income Pruitt recognizes on receiving his interest"),
          num(
            90000,
            "Stock received for services is ordinary income at its FMV. The corporation's net assets would be $1,200,000 + $300,000 - $600,000 = $900,000, so Pruitt's 10% is worth $90,000.",
          ),
          num(
            0,
            "A profits interest that meets the IRS safe harbor is not taxed on receipt. Pruitt would get nothing if the LLC liquidated at once, and he is taxed instead on his share of profits as they are earned.",
          ),
        ],
      ]),
      p("**Part 3.** Select the answer to the question in column A."),
      grid("control", [400, 415], [
        [head("Question"), head("Answer")],
        [
          cell("Does §351 apply to the formation of Harborline Logistics Inc. in Option 1?"),
          controlReason(
            "Yes, because Larkin and Odell, who transfer property, together own 90% of the stock, at least the 80% needed for control",
            "Control means the transferors of property own at least 80% of the voting stock and of each other class right after the exchange. Larkin and Odell, who transfer property together, own 60% + 30% = 90%. Pruitt contributes only services, which are not property, so his 10% does not count toward control, but it does not spoil the exchange either.",
          ),
        ],
      ]),
    ],
  },
];
