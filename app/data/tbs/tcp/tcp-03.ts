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
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-TCP-00021: built-in gains tax and passive investment income ---- */

const TERMINATION = [
  "December 31, 2026",
  "January 1, 2027",
  "December 31, 2028",
  "January 1, 2029",
  "The election does not terminate",
];

const PURGE = [
  "Buy and sell more investment land to increase its gross receipts",
  "Distribute its entire accumulated adjustments account to the shareholders",
  "Make the §1368(e)(3) election and distribute at least $95,000 of cash",
  "Have its shareholders consent to close the books at each year-end",
  "Begin providing repair services to the warehouse tenant",
];

/* ---- TBS-TCP-00027: unrelated business income ---------------------------- */

const UBI = [
  "Unrelated business income",
  "Excluded: substantially related to the exempt purpose",
  "Excluded: not regularly carried on",
  "Excluded: substantially all work done by volunteers",
  "Excluded: sale of donated merchandise",
  "Excluded: passive investment income",
  "Excluded: qualified sponsorship payment",
];

/* ---- TBS-TCP-00028: nexus ------------------------------------------------ */

const NEXUS = [
  "Subject to the tax: physical presence beyond solicitation",
  "Subject to the tax: sales exceed the economic nexus threshold",
  "Not subject to the tax: protected by P.L. 86-272",
  "Not subject to the tax: no physical presence in the state",
];

/* ---- TBS-TCP-00029: consolidated return membership ---------------------- */

const MEMBERS = [
  "Member: include all of its income",
  "Member: include 85% of its income",
  "Not a member: include dividends it pays, with a DRD",
  "Not a member: exclude dividends it pays",
];

/* ---- TBS-TCP-00030: foreign tax credit ----------------------------------- */

const SOURCE = [
  "U.S. source",
  "Foreign source, general category",
  "Foreign source, passive category",
  "Foreign source, foreign branch category",
];

const TREATMENT = [
  "Credit, subject to the limitation",
  "Deduct as a business expense",
  "Neither credit nor deduct",
];

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-TCP-00021",
    title: "S corporation: built-in gains tax and passive investment income",
    blueprint: "III-C",
    skill: "Analysis",
    reference: "/tcp/entity-tax-planning/tax-planning-for-s-corporations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "appraisal",
        "Conversion-Date Appraisal",
        p("**Harrow Ridge Equipment Inc.**\n**Assets held on January 1, 2024, the first day of its first S corporation year**"),
        table(
          ["Asset", "Fair market value", "Adjusted basis"],
          [
            ["Cash", "$140,000", "$140,000"],
            ["Accounts receivable", "210,000", "210,000"],
            ["Inventory of equipment held for sale", "330,000", "290,000"],
            ["Land held for investment, Parcel 1 (Mill Street)", "520,000", "210,000"],
            ["Land held for investment, Parcel 2 (Route 40)", "150,000", "240,000"],
            ["Rental equipment and vehicles", "160,000", "180,000"],
            ["**Total**", "**$1,510,000**", "**$1,270,000**"],
          ],
          { align: ["left", "right", "right"] },
        ),
        p(
          "Harrow Ridge has always used the accrual method, so it had no income earned but not yet reported, and no expenses incurred but not yet deducted, on January 1, 2024. It has no net operating loss, capital loss, or business credit carryforwards from its C corporation years.",
        ),
      ),
      exhibit(
        "sales",
        "2026 Land Sales",
        p("**Harrow Ridge Equipment Inc.**\n**Sales of land, year ended December 31, 2026**"),
        table(
          ["Parcel", "Acquired", "Date sold", "Sale price", "Adjusted basis", "Gain (loss)"],
          [
            ["Parcel 1 (Mill Street)", "June 2009", "October 14, 2026", "$600,000", "$210,000", "$390,000"],
            ["Parcel 2 (Route 40)", "April 2016", "November 2, 2026", "130,000", "240,000", "(110,000)"],
            ["Parcel 3 (Quarry Lane)", "March 2025", "December 1, 2026", "200,000", "180,000", "20,000"],
          ],
          { align: ["left", "left", "left", "right", "right", "right"] },
        ),
        p(
          "All three parcels were held for investment, and each is a capital asset in Harrow Ridge's hands. No improvements were made to any of them, so the adjusted bases of Parcels 1 and 2 are unchanged since January 1, 2024.",
        ),
      ),
      exhibit(
        "email",
        "Email from Controller",
        fields(
          ["From:", "Renata Solis, Controller, Harrow Ridge Equipment Inc."],
          ["To:", "Tax senior"],
          ["Sent:", "February 5, 2027"],
          ["Subject:", "2026 Form 1120-S: corporate-level taxes"],
        ),
        p("Here is the information you asked for."),
        ul(
          "Our crews deliver, set up, and service all of our rental equipment on customers' job sites. Equipment rents for 2026 were $250,000.",
          "The Kiln Road warehouse has been net-leased to Coastal Freight since 2024. The tenant pays the property taxes, insurance, and all repairs, and we provide no services. Rent for 2026 was $170,000.",
          "We earned $50,000 of interest on Treasury notes and bank deposits and $30,000 of dividends on our stock portfolio.",
          "Apart from the land sales, the equipment rents, warehouse rent, interest, and dividends above were our only receipts for 2026.",
          "Expenses directly connected with the warehouse rent, the interest, and the dividends were $30,000: $26,000 of depreciation on the warehouse and $4,000 of investment advisory fees.",
          "Our 2026 taxable income, computed as if we were still a C corporation, is $612,000.",
          "Accumulated earnings and profits from our C corporation years were $95,000 at December 31, 2026.",
          "In 2024 we sold all of the inventory we held at conversion, recognized $40,000 of built-in gain, and paid the built-in gains tax on it. We recognized no built-in gain or loss in 2025.",
          "Passive investment income was 9% of gross receipts in 2024 and 13% in 2025.",
        ),
        p(
          "Our three shareholders want to know whether passive income will become a problem now that we have stopped selling equipment and kept only the rental business.",
        ),
        p("Renata"),
      ),
    ],
    body: [
      p(
        "Harrow Ridge Equipment Inc., a calendar-year corporation, was a C corporation for many years. Its election to be an S corporation took effect on January 1, 2024. Your firm prepares its returns, and you are computing the corporate-level taxes for its 2026 Form 1120-S and advising the shareholders on what comes next.",
      ),
      p("**Part 1.** Using the exhibits above, enter in column B the amount for each item of the built-in gains tax computation for 2026."),
      ul(
        "Enter whole numbers.",
        "Enter a recognized built-in loss as a positive amount.",
        "If an amount is zero, enter 0.",
      ),
      grid("big", [520, 300], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Net unrealized built-in gain on January 1, 2024"),
          num(
            240000,
            "Net unrealized built-in gain (NUBIG) nets every asset held on the first day of the first S year: FMV of $1,510,000 - adjusted basis of $1,270,000 = $240,000. The built-in losses on Parcel 2 ($90,000) and the rental equipment ($20,000) reduce it; counting only the appreciated assets ($40,000 + $310,000 = $350,000) overstates it. The cash and the accrual-method receivables have no built-in gain.",
          ),
        ],
        [
          cell("Recognized built-in gain on the sale of Parcel 1"),
          num(
            310000,
            "The gain is $600,000 - $210,000 = $390,000, but recognized built-in gain is limited to the parcel's built-in gain on January 1, 2024: $520,000 - $210,000 = $310,000. The other $80,000 is appreciation after conversion and is not subject to the tax.",
          ),
        ],
        [
          cell("Recognized built-in loss on the sale of Parcel 2"),
          num(
            90000,
            "The $110,000 loss is a recognized built-in loss only up to the excess of the parcel's basis over its FMV on January 1, 2024: $240,000 - $150,000 = $90,000. The other $20,000 of the loss arose after conversion and offsets no built-in gain.",
          ),
        ],
        [
          cell("Recognized built-in gain on the sale of Parcel 3"),
          num(
            0,
            "Only assets held on the first day of the first S year produce recognized built-in gain. Harrow Ridge bought Parcel 3 in March 2025, so its $20,000 gain passes through to the shareholders with no corporate-level tax.",
          ),
        ],
        [
          cell("Net recognized built-in gain subject to tax for 2026"),
          num(
            200000,
            "Before the limits, net recognized built-in gain is $310,000 - $90,000 = $220,000, which is less than the $612,000 of taxable income computed as if Harrow Ridge were a C corporation. Total built-in gain taxed over the recognition period cannot exceed NUBIG, and $40,000 was recognized in 2024, so only $240,000 - $40,000 = $200,000 remains. The other $20,000 is never taxed.",
          ),
        ],
        [
          cell("Built-in gains tax for 2026"),
          num(
            42000,
            "The sales fall within the recognition period (2024 through 2028), and Harrow Ridge has no C year carryforwards to offset the gain: 21% × $200,000 = $42,000. The tax passes through to the shareholders as a loss of the same character as the taxed gain, here a long-term capital loss, because Parcel 1 was a capital asset.",
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the amount for each item of the excess net passive income tax computation for 2026. Enter whole numbers."),
      grid("passive", [520, 300], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Gross receipts for the passive investment income test"),
          num(
            800000,
            "Gross receipts are the $250,000 of equipment rents, the $170,000 of warehouse rent, the $50,000 of interest, the $30,000 of dividends, and the land sales. Receipts from selling capital assets other than stock and securities count only to the extent of capital gain net income: $390,000 - $110,000 + $20,000 = $300,000, not the $930,000 of sale prices. Total: $800,000.",
          ),
        ],
        [
          cell("Excess net passive income"),
          num(
            44000,
            "Passive investment income is the net-lease rent, interest, and dividends: $250,000. The equipment rents are not passive, because Harrow Ridge's employees provide significant services. The excess over 25% × $800,000 = $200,000 is $50,000. Net passive income is $250,000 - $30,000 of directly connected expenses = $220,000, and excess net passive income is $220,000 × $50,000 ÷ $250,000 = $44,000, less than the $612,000 taxable income limit.",
          ),
        ],
        [
          cell("Excess net passive income tax (§1375) for 2026"),
          num(
            9240,
            "21% × $44,000 = $9,240. The tax applies in any year an S corporation with accumulated E&P at year-end has passive investment income above 25% of gross receipts; it does not wait for three such years. Taxing the $50,000 excess instead ($10,500) skips the net passive income fraction.",
          ),
        ],
      ]),
      p("**Part 3.** For each question, select the best answer from the list provided."),
      grid("planning", [470, 350], [
        [head("Question"), head("Answer")],
        [
          cell(
            "If passive investment income again exceeds 25% of gross receipts in 2027 and 2028, and Harrow Ridge still has accumulated E&P at the end of each year, on what date does its S election terminate?",
          ),
          pick(
            TERMINATION,
            "January 1, 2029",
            "An election ends when passive investment income exceeds 25% of gross receipts for three consecutive years and the corporation has accumulated E&P at the end of each. 2024 and 2025 were under 25%, so 2026, 2027 and 2028 would be the three years, and the election would end on the first day of the next year, January 1, 2029.",
          ),
        ],
        [
          cell(
            "Which step, taken in 2027, would by itself keep Harrow Ridge from owing the §1375 tax in later years, whatever its passive investment income?",
          ),
          pick(
            PURGE,
            "Make the §1368(e)(3) election and distribute at least $95,000 of cash",
            "The §1375 tax and the termination rule apply only to an S corporation with accumulated E&P. With the consent of the shareholders who receive distributions, the §1368(e)(3) election takes distributions out of AE&P first, so distributing at least $95,000 eliminates it. A distribution of AAA leaves AE&P in place, and closing the books changes nothing. Land sales add only their net gain to gross receipts, and services to the tenant could make its rent nonpassive; either might help the 25% test in a given year, but neither ends the exposure while AE&P remains.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-TCP-00022",
    title: "S corporation: shareholder basis, AAA, and distributions",
    blueprint: "II-B-2",
    skill: "Analysis",
    reference: "/tcp/entity-tax-compliance/s-corporations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "k",
        "Schedule K Summary",
        p("**Copperline Signworks Inc.**\n**Form 1120-S, Schedule K items, year ended December 31, 2026 (reviewed and correct)**"),
        table(
          ["Item", "Amount"],
          [
            ["Ordinary business income", "$90,000"],
            ["Interest income", "5,000"],
            ["Net long-term capital gain", "10,000"],
            ["Tax-exempt interest income", "5,000"],
            ["Charitable contributions (cash)", "6,000"],
            ["Nondeductible expenses: penalties ($2,000) and the nondeductible half of business meals ($1,000)", "3,000"],
            ["Cash distributions on December 15, 2026: Nadia Ferreira $90,000, Owen Lutz $60,000", "150,000"],
          ],
          { widths: [560, null], align: ["left", "right"] },
        ),
        p(
          "Nadia Ferreira owns 60% and Owen Lutz owns 40% of Copperline's only class of stock, and their ownership did not change during 2026. No expenses relate to the tax-exempt interest.",
        ),
      ),
      exhibit(
        "worksheet",
        "Draft Distribution Worksheet",
        p("**Copperline Signworks Inc.**\n**Accumulated adjustments account and distributions, 2026 (prepared by staff, not reviewed)**"),
        table(
          ["Line", "AAA", "OAA", "Accumulated E&P"],
          [
            ["Balance, January 1, 2026", "$25,000", "$3,000", "$40,000"],
            ["Ordinary business income", "90,000", "", ""],
            ["Interest, capital gain, and tax-exempt interest", "20,000", "", ""],
            ["Capital contributed by Owen Lutz on March 2, 2026", "20,000", "", ""],
            ["Available for distributions", "155,000", "3,000", "40,000"],
            ["Distributions", "(150,000)", "", "0"],
            ["Charitable contributions and nondeductible expenses", "(9,000)", "", ""],
            ["**Balance, December 31, 2026**", "**(4,000)**", "**3,000**", "**40,000**"],
          ],
          { align: ["left", "right", "right", "right"] },
        ),
        p("Staff note: the whole distribution came out of AAA, so no part of it is a dividend."),
      ),
      exhibit(
        "basis",
        "Draft Basis Worksheet",
        p("**Copperline Signworks Inc.**\n**Shareholder stock basis, Nadia Ferreira (60%), 2026 (prepared by staff, not reviewed)**"),
        table(
          ["Line", "Amount"],
          [
            ["Stock basis, January 1, 2026", "$42,000"],
            ["Share of income items (60% × $110,000)", "66,000"],
            ["Distribution received", "(90,000)"],
            ["Share of nondeductible expenses (60% × $3,000)", "(1,800)"],
            ["Share of charitable contributions (60% × $6,000)", "(3,600)"],
            ["**Stock basis, December 31, 2026**", "**$12,600**"],
            ["Dividend income from the distribution", "$0"],
            ["Capital gain from the distribution", "$0"],
          ],
          { widths: [460, null], align: ["left", "right"] },
        ),
        p("Nadia has made no loans to Copperline."),
      ),
      exhibit(
        "manager",
        "Email from Tax Manager",
        fields(
          ["From:", "Imani Brooks, Tax Manager"],
          ["To:", "Tax senior"],
          ["Sent:", "February 23, 2027"],
          ["Subject:", "Copperline: review before the K-1s go out"],
        ),
        p(
          "Copperline was a C corporation until its S election took effect on January 1, 2019, and the $40,000 of accumulated E&P on the worksheet is left over from those years; it has not changed except by distributions. Copperline did not make any election to change the order of its distributions for 2026.",
        ),
        p(
          "Please review the staff's worksheets before we send the K-1s and the Form 1099-DIV. Nadia's adviser has also asked what she would have reported if Copperline had elected to distribute its accumulated E&P first.",
        ),
        p("Imani"),
      ),
    ],
    body: [
      p(
        "Copperline Signworks Inc., a calendar-year S corporation, has two individual shareholders. Its 2026 Schedule K items have been reviewed and are correct, but a staff member's worksheets for its accumulated adjustments account (AAA), other adjustments account (OAA), and accumulated earnings and profits (E&P), and for Nadia Ferreira's stock basis, have not. You have been asked to review them.",
      ),
      p(
        "**Part 1.** For each item in column A, the staff's draft amount is shown in column B. Enter the correct amount in column C.",
      ),
      ul(
        "Enter whole numbers.",
        "If the draft amount is correct, enter it again in column C.",
        "If an amount is zero, enter 0. Enter a negative balance as a negative number, using a leading minus sign.",
      ),
      grid("review", [420, 150, 250], [
        [head("Item"), head("Draft amount"), head("Correct amount ($)")],
        [
          cell("AAA available for the 2026 distributions"),
          cell("155,000", "right"),
          num(
            121000,
            "In a year whose adjustments net to an increase, AAA is increased by the taxable income items and reduced by the deductions and nondeductible expenses before distributions are applied: $25,000 + $90,000 + $5,000 + $10,000 - $6,000 - $3,000 = $121,000. Tax-exempt interest goes to OAA, and Owen's $20,000 contribution increases his stock basis but never AAA.",
          ),
        ],
        [
          cell("Distributions charged to AAA"),
          cell("150,000", "right"),
          num(
            121000,
            "The $150,000 of distributions exceeds the $121,000 of AAA, so $121,000 comes from AAA (shared 60% and 40% in proportion to the distributions) and the next $29,000 comes from accumulated E&P as a dividend.",
          ),
        ],
        [
          cell("AAA at December 31, 2026"),
          cell("(4,000)", "right"),
          num(
            0,
            "Distributions cannot reduce AAA below zero: $121,000 - $121,000 = $0. The draft's negative balance came from applying the distributions before the deductions and nondeductible expenses.",
          ),
        ],
        [
          cell("OAA at December 31, 2026"),
          cell("3,000", "right"),
          num(
            8000,
            "Tax-exempt income, and the expenses related to it, go to the other adjustments account: $3,000 + $5,000 = $8,000. No part of the distribution came out of OAA, because AAA and accumulated E&P covered all of it.",
          ),
        ],
        [
          cell("Accumulated E&P at December 31, 2026"),
          cell("40,000", "right"),
          num(
            11000,
            "The $29,000 of distributions in excess of AAA came out of accumulated E&P: $40,000 - $29,000 = $11,000.",
          ),
        ],
        [
          cell("Nadia's dividend income from the distribution"),
          cell("0", "right"),
          num(
            17400,
            "Nadia's $90,000 is 60% of the total distribution, so it carries 60% of each layer: $72,600 from AAA and 60% × $29,000 = $17,400 from accumulated E&P, which is a dividend.",
          ),
        ],
        [
          cell("Nadia's capital gain from the distribution"),
          cell("0", "right"),
          num(
            0,
            "The $72,600 from AAA is tax-free to the extent of her stock basis when it is applied: $42,000 + $66,000 of income items (including tax-exempt interest) = $108,000. Basis covers it, so there is no capital gain, and the draft amount is right.",
          ),
        ],
        [
          cell("Nadia's stock basis at December 31, 2026"),
          cell("12,600", "right"),
          num(
            30000,
            "Basis is $108,000 after the income items, $35,400 after the $72,600 from AAA, and $30,000 after her shares of nondeductible expenses ($1,800) and the charitable contributions ($3,600). The $17,400 dividend out of accumulated E&P does not reduce basis; the draft subtracted the whole $90,000.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter the amount of dividend income Nadia would have reported for 2026 if Copperline, with the consent of both shareholders, had made the §1368(e)(3) election to distribute accumulated E&P first. Enter a whole number.",
      ),
      grid("election", [570, 250], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Nadia's dividend income with the §1368(e)(3) election"),
          num(
            24000,
            "With the election, the first $40,000 of the $150,000 of distributions comes out of accumulated E&P and is a dividend, and the other $110,000 comes out of AAA. Nadia's 60% share of the dividend is $24,000, $6,600 more than without the election, and Copperline would have no accumulated E&P left.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-TCP-00023",
    title: "Partnership: partner basis, liability shares, and the basis limit on losses",
    blueprint: "II-C-1",
    skill: "Analysis",
    reference: "/tcp/entity-tax-compliance/how-to-review-basis-schedules",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Operating Agreement Excerpts",
        p("**Tamsin Ridge Equipment Partners LLC**\n**Operating agreement dated January 5, 2026 (excerpts)**"),
        ol(
          "**4.1 Contributions.** On January 5, 2026, Elena Varga contributes $375,000 in cash. Marcus Hale contributes a two-acre storage yard on Ferris Lane, which he has held for investment since 2015. The yard has a fair market value of $250,000 and an adjusted basis to Hale of $30,000, and it is not subject to any liability. The Company will use it to store its equipment.",
          "**5.2 Capital accounts.** Each member's capital account is credited with the cash and the fair market value of the property the member contributes: $375,000 for Varga and $250,000 for Hale.",
          "**5.4 Allocations.** Every item of income, gain, loss, deduction, and credit is allocated 60% to Varga and 40% to Hale.",
          "**5.5 Liabilities.** The members share the Company's nonrecourse liabilities in the same ratio, 60% to Varga and 40% to Hale.",
          "**7.3 Deficits.** No member is obligated to restore a deficit in his or her capital account.",
        ),
      ),
      exhibit(
        "results",
        "2026 Financial Summary",
        p("**Tamsin Ridge Equipment Partners LLC**\n**Summary of 2026 results (tax and book amounts are the same for every item)**"),
        table(
          ["Item", "Amount"],
          [
            ["Equipment rental revenue", "$260,000"],
            ["Cash operating expenses", "(110,000)"],
            ["Interest on the bank note", "(35,000)"],
            ["Depreciation of equipment bought and placed in service on February 2, 2026 (100% bonus depreciation)", "(800,000)"],
            ["**Ordinary business loss**", "**$(685,000)**"],
            ["Tax-exempt interest on municipal bonds (separately stated)", "$5,000"],
          ],
          { widths: [560, null], align: ["left", "right"] },
        ),
        p(
          "On February 2, 2026, the LLC bought the equipment for $800,000, paying $300,000 in cash and borrowing $500,000 from Coastline Bank on a note secured only by the equipment. No member guaranteed the note or is otherwise liable for it. The LLC repaid $40,000 of principal during 2026, so the note's balance at December 31, 2026, was $460,000, and the LLC had no other liabilities. Every expense above is deductible for 2026, and the LLC made no distributions in 2026.",
        ),
      ),
      exhibit(
        "partner",
        "Email from Tax Partner",
        fields(
          ["From:", "Hollis Grant, Tax Partner"],
          ["To:", "Tax senior"],
          ["Sent:", "February 18, 2027"],
          ["Subject:", "Tamsin Ridge: Marcus Hale's loss"],
        ),
        p(
          "Marcus's adviser expects him to deduct his whole share of the 2026 loss, because his capital account was credited with $250,000 for the yard and he also has a share of the bank note. Elena is in the 37% bracket and Marcus in the 24% bracket.",
        ),
        p(
          "The allocations in the operating agreement are respected under §704(b). The members will apply the at-risk, passive activity, and excess business loss rules on their own returns, so ignore those limits here. Please work out the amounts and review the staff accountant's memo before I call Marcus's adviser.",
        ),
        p("Hollis"),
      ),
    ],
    body: [
      p(
        "Tamsin Ridge Equipment Partners LLC, a calendar-year limited liability company taxed as a partnership, was formed on January 5, 2026, to buy construction equipment and rent it to contractors. Its two members are Elena Varga and Marcus Hale, both individuals. Your firm is preparing its 2026 Form 1065 and the members' Schedules K-1.",
      ),
      p("**Part 1.** Using the exhibits above, enter in column B the amount for each item."),
      ul(
        "Enter whole numbers.",
        "Enter a loss as a positive amount.",
        "Enter a capital account deficit as a negative number, using a leading minus sign.",
        "If an amount is zero, enter 0.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Marcus's outside basis immediately after his contribution on January 5, 2026"),
          num(
            30000,
            "A partner who contributes property takes the property's adjusted basis as the basis of the interest (§722): $30,000. The yard's $250,000 value is credited to his capital account on the LLC's books, but its $220,000 of built-in gain is not taxed on the contribution (§721), so it never enters his basis. The LLC had no liabilities until it borrowed on February 2.",
          ),
        ],
        [
          cell("Marcus's share of the LLC's liabilities at December 31, 2026"),
          num(
            184000,
            "No member guaranteed the note or is liable for it, and LLC members are not liable for its debts under state law, so the note is a nonrecourse liability, shared 40% to Marcus under the agreement. The share is measured at year-end: 40% × $460,000 = $184,000. Using the note's original $500,000 balance ($200,000) ignores the $40,000 of principal repaid.",
          ),
        ],
        [
          cell("Ordinary loss Marcus may deduct for 2026 under the basis limit of §704(d)"),
          num(
            216000,
            "Increases come before losses: $30,000 + $2,000 (40% of the $5,000 of tax-exempt interest) + $184,000 share of the note = $216,000 of outside basis. His distributive share of the loss is 40% × $685,000 = $274,000, so the basis limit allows $216,000, and his basis falls to zero.",
          ),
        ],
        [
          cell("Ordinary loss suspended under §704(d) and carried forward by Marcus"),
          num(
            58000,
            "$274,000 - $216,000 = $58,000. It carries forward indefinitely as a loss of the next year, deductible once his basis is restored, for example by a contribution, his share of LLC income, or an increase in his share of LLC liabilities. The $250,000 credited to his capital account does not count, because outside basis follows the yard's $30,000 tax basis.",
          ),
        ],
        [
          cell("Marcus's tax-basis capital account at December 31, 2026 (Schedule K-1, item L)"),
          num(
            -242000,
            "A tax-basis capital account starts with the cash and the adjusted basis of property contributed and is reduced by the partner's full share of loss, including any part suspended on his own return: $30,000 + $2,000 - $274,000 = -$242,000. Unlike outside basis, it can go below zero, and it leaves out his share of liabilities. Starting from the yard's $250,000 value gives his book capital account, -$22,000, not tax capital.",
          ),
        ],
        [
          cell("Elena's outside basis at December 31, 2026"),
          num(
            243000,
            "$375,000 of cash + $3,000 (60% of the tax-exempt interest) + $276,000 (60% × $460,000 of the note) = $654,000 before the loss, enough to absorb her whole $411,000 share (60% × $685,000): $654,000 - $411,000 = $243,000. As a check, her tax capital of $375,000 + $3,000 - $411,000 = -$33,000 plus her $276,000 share of liabilities is also $243,000.",
          ),
        ],
      ]),
      p(
        "**Part 2.** The staff accountant drafted the memo below for the tax partner. Review it against the exhibits and the rules for a partner's basis.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "memo",
        rfields(
          ["To:", "Hollis Grant, Tax Partner"],
          ["From:", "Staff Accountant"],
          ["Date:", "February 16, 2027"],
          ["Subject:", "Tamsin Ridge Equipment Partners LLC, 2026 loss and member basis (DRAFT)"],
        ),
        rp(
          "Tamsin Ridge's operating agreement allocates every item 60% to Elena Varga and 40% to Marcus Hale, so Marcus's distributive share of the $685,000 ordinary business loss is $274,000. ",
          segment(
            "share",
            "That is the amount the LLC reports on his Schedule K-1, whether or not his outside basis is large enough for him to deduct all of it.",
            [
              "If part of that amount exceeds his outside basis, the LLC reports on his Schedule K-1 only the part his basis can absorb.",
              "Because he contributed property rather than cash, the LLC reports on his Schedule K-1 only his share of the loss funded by cash contributions.",
            ],
            "original",
            "The LLC reports each member's distributive share as the agreement allocates it (§704(a)), and the allocations are respected, so Marcus's K-1 shows $274,000. The basis limit of §704(d) is applied by the member on his own return; it does not change the share the LLC reports.",
          ),
        ),
        rp(
          segment(
            "704c",
            "Because Marcus contributed the yard with a built-in gain, §704(c) requires the LLC to allocate the bonus depreciation on the equipment to Elena first.",
            [
              "Because Marcus contributed the yard with a built-in gain, §704(c) requires the LLC to allocate him the first $220,000 of the 2026 loss.",
              "Because Marcus contributed the yard with a built-in gain, §704(c) requires the LLC to allocate the depreciation in proportion to the members' tax bases.",
            ],
            "delete",
            "Section 704(c) governs the items of contributed property: when the LLC sells the yard, its $220,000 built-in gain goes to Marcus. The LLC bought the equipment with its own cash and borrowing, and the yard produced no items in 2026, so §704(c) has nothing to say about the depreciation, and the sentence should be removed.",
          ),
        ),
        rp(
          "Marcus recognized no gain when he contributed the yard, ",
          segment(
            "holding",
            "and his holding period for his interest begins on January 5, 2026, the date of the contribution.",
            [
              "and his holding period for his interest includes the time he held the yard, because the yard was a capital asset in his hands.",
              "and his holding period for his interest begins on February 2, 2026, when the LLC began its rental business.",
            ],
            "and his holding period for his interest includes the time he held the yard, because the yard was a capital asset in his hands.",
            "A partner who receives an interest in exchange for a capital asset or §1231 property tacks the property's holding period (§1223(1)). Marcus held the yard for investment since 2015, so his interest is treated as held since then.",
          ),
        ),
        rp(
          "The LLC's only liability at December 31, 2026, is its $460,000 note to Coastline Bank. ",
          segment(
            "note",
            "Because no member guaranteed the note or is otherwise liable for it, it is a nonrecourse liability, and each member's share of it under the operating agreement increases that member's outside basis.",
            [
              "Because no member of an LLC is liable for its debts, the note is left out of the members' outside bases.",
              "Because Elena contributed the cash used for the down payment, the note is allocated entirely to her.",
              "Because the note is secured only by the equipment, it increases each member's outside basis and amount at risk by his or her share of it.",
            ],
            "original",
            "A liability for which no member bears the economic risk of loss is nonrecourse, and a member's share of it is treated as a contribution of money that increases outside basis (§752(a)). LLC members are not personally liable under state law, so an LLC note is nonrecourse unless a member guarantees it, and this one is shared 60% and 40% as the agreement provides. Nonrecourse debt secured by equipment is not qualified nonrecourse financing, so it does not add to the amount at risk.",
          ),
        ),
        rp(
          "For any member whose share of the loss exceeds outside basis, ",
          segment(
            "suspended",
            "the excess is suspended under §704(d) and carried forward indefinitely, to be deducted in a later year when the member's outside basis is restored.",
            [
              "the excess is reallocated to the other member, whose outside basis can absorb it.",
              "the excess is lost, because a partner cannot carry forward a loss that exceeds outside basis.",
              "the excess may be carried back two years and deducted against the member's earlier income.",
            ],
            "original",
            "Section 704(d) allows a partner's share of loss only to the extent of outside basis at the end of the year. The excess is neither lost nor moved to another partner: it is treated as a loss of the next year and is allowed when basis is restored.",
          ),
        ),
        rp(
          "Marcus's adviser asked whether Marcus could have spread his deduction over several years. ",
          segment(
            "bonus",
            "Marcus may elect out of bonus depreciation on his own 2026 return for his share of the equipment.",
            [
              "The election out of bonus depreciation is made by the LLC, for all of its members and a whole class of property, and the LLC did not make it for 2026.",
              "Marcus may elect out of bonus depreciation on his own 2026 return if Elena consents.",
              "Marcus may elect on his own 2026 return to deduct only the part of the bonus depreciation that his basis covers.",
            ],
            "The election out of bonus depreciation is made by the LLC, for all of its members and a whole class of property, and the LLC did not make it for 2026.",
            "Elections that affect the computation of a partnership's taxable income, including the election out of bonus depreciation for a class of property, are made by the partnership, not by each partner (§703(b)). The LLC claimed 100% bonus depreciation for 2026, so each member's share includes it.",
          ),
        ),
        rp(
          "To use any suspended loss sooner, ",
          segment(
            "guarantee",
            "Marcus could personally guarantee part of the bank note, but the guaranteed part would still be shared 60% and 40%, because the LLC is the borrower.",
            [
              "Marcus could personally guarantee part of the bank note, with no right to be repaid by Elena, and the guaranteed part would then be allocated to him alone, increasing his outside basis.",
              "Marcus could ask the LLC to allocate him a smaller share of its 2027 loss, which would release the suspended loss.",
              "Marcus could sell his interest, because a sale releases a loss suspended under §704(d).",
            ],
            "Marcus could personally guarantee part of the bank note, with no right to be repaid by Elena, and the guaranteed part would then be allocated to him alone, increasing his outside basis.",
            "A member who personally guarantees an LLC loan, with no right to be reimbursed by the other member, bears the economic risk of loss on the guaranteed part, so that part becomes a recourse liability allocated to him alone (Reg. §1.752-2). The increase in his share of liabilities is treated as a contribution of money and adds to his outside basis. A smaller allocation of later losses creates no basis, and a sale does not release a loss suspended under §704(d).",
          ),
        ),
        rp("Recommendation: report each member's full distributive share on the Schedules K-1 and send Marcus's adviser a basis worksheet with this memo."),
      ),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-TCP-00024",
    title: "Partnership: liquidating distribution and partner basis",
    blueprint: "II-C-3",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/partnerships",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "balance",
        "Balance Sheet",
        p("**Halcyon Mill Partners**\n**Tax basis and fair market value of assets, June 30, 2026, immediately before the distribution**"),
        table(
          ["Asset", "Adjusted basis", "Fair market value"],
          [
            ["Cash", "$160,000", "$160,000"],
            ["Accounts receivable", "96,000", "96,000"],
            ["Inventory", "144,000", "180,000"],
            ["Land A (held for investment since 2011)", "30,000", "70,000"],
            ["Land B (held for investment since 2017)", "24,000", "32,000"],
            ["Plant (building, depreciated straight-line)", "426,000", "450,000"],
            ["**Total assets**", "**$880,000**", "**$988,000**"],
            ["Bank loan (recourse)", "$240,000", "$240,000"],
          ],
          { align: ["left", "right", "right"] },
        ),
        p(
          "Halcyon uses the accrual method, so its receivables have a basis equal to their face amount. It leases all of its machinery, and the plant is the only depreciable property it owns. No partner has ever contributed property other than cash.",
        ),
      ),
      exhibit(
        "agreement",
        "Redemption Agreement Excerpt",
        p("**Halcyon Mill Partners**\n**Agreement for the redemption of the interest of Teresa Albrecht (excerpt)**"),
        p(
          "**2.1** On June 30, 2026, the Partnership distributes to Teresa Albrecht the following property in complete liquidation of her 25% interest:",
        ),
        table(
          ["Property distributed", "Partnership's adjusted basis", "Fair market value"],
          [
            ["Cash", "$16,000", "$16,000"],
            ["Accounts receivable", "24,000", "24,000"],
            ["Inventory (one-quarter of each product line)", "36,000", "45,000"],
            ["Land A", "30,000", "70,000"],
            ["Land B", "24,000", "32,000"],
            ["**Total**", "**$130,000**", "**$187,000**"],
          ],
          { align: ["left", "right", "right"] },
        ),
        p(
          "**2.2** The remaining partners release Teresa Albrecht from any obligation for the Partnership's bank loan, and the Partnership remains liable for all of it.",
        ),
      ),
      exhibit(
        "manager",
        "Email from Tax Manager",
        fields(
          ["From:", "Dmitri Okafor, Tax Manager"],
          ["To:", "Tax senior"],
          ["Sent:", "August 4, 2026"],
          ["Subject:", "Halcyon Mill: Teresa Albrecht's redemption"],
        ),
        ul(
          "Teresa's basis in her interest on January 1, 2026, was $196,000, which includes her 25% share of the bank loan, $60,000. Her share of the loan was still $60,000 on June 30.",
          "Her distributive share of Halcyon's items from January 1 through June 30, 2026, was $22,000 of ordinary business income and $2,000 of tax-exempt interest. She received no other distributions in 2026.",
          "Teresa receives exactly one-quarter of the partnership's receivables and inventory, so §751(b) does not apply to the distribution.",
          "Halcyon has had a §754 election in effect since 2015.",
        ),
        p(
          "Teresa plans to hold the land for investment and sell the inventory to a former customer in 2029. Please work out her results and Halcyon's basis adjustment.",
        ),
        p("Dmitri"),
      ),
    ],
    body: [
      p(
        "Halcyon Mill Partners, a calendar-year partnership, manufactures milled lumber products. On June 30, 2026, it redeemed the entire 25% interest of Teresa Albrecht, a partner since 2014, by distributing property to her. The partnership continues in business with its other partners.",
      ),
      p("**Part 1.** Using the exhibits above, enter in column B the amount for each item."),
      ul(
        "Enter whole numbers.",
        "Enter a decrease as a negative number, using a leading minus sign.",
        "If an amount is zero, enter 0.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Teresa's basis in her partnership interest immediately before the distribution"),
          num(
            220000,
            "A partner's basis is adjusted for her distributive share of the year's items up to the date of a liquidating distribution: $196,000 + $22,000 of ordinary income + $2,000 of tax-exempt interest = $220,000. Tax-exempt income increases basis even though it is never taxed.",
          ),
        ],
        [
          cell("Money treated as distributed to Teresa"),
          num(
            76000,
            "The $16,000 of cash plus the $60,000 decrease in her share of partnership liabilities, which §752(b) treats as a distribution of money: $76,000. Counting only the cash ($16,000) leaves out the liability relief.",
          ),
        ],
        [
          cell("Gain recognized by Teresa on the distribution"),
          num(
            0,
            "A partner recognizes gain on a distribution only when money (including liability relief) exceeds her basis (§731(a)(1)). $76,000 is less than $220,000. She recognizes no loss either, because she received property other than money, receivables, and inventory.",
          ),
        ],
        [
          cell("Teresa's basis in the accounts receivable"),
          num(
            24000,
            "In a liquidating distribution, receivables and inventory take the partnership's basis, never more, as long as basis is left after money: $24,000. Her basis after money is $220,000 - $76,000 = $144,000.",
          ),
        ],
        [
          cell("Teresa's basis in the inventory"),
          num(
            36000,
            "Inventory takes the partnership's $36,000 basis, not its $45,000 value. That leaves $144,000 - $24,000 - $36,000 = $84,000 of basis for the land.",
          ),
        ],
        [
          cell("Teresa's basis in Land A"),
          num(
            55000,
            "The land takes all of the remaining $84,000 of basis. Each parcel first takes the partnership's basis ($30,000 and $24,000 = $54,000), and the $30,000 increase is allocated first to parcels with unrealized appreciation, in proportion to it: Land A has $40,000 and Land B $8,000, so Land A gets $30,000 × $40,000 ÷ $48,000 = $25,000, for $30,000 + $25,000 = $55,000. Allocating the $84,000 by fair market value gives a different answer, which §732(c) does not allow.",
          ),
        ],
        [
          cell("Teresa's basis in Land B"),
          num(
            29000,
            "Land B gets the rest of the increase, $30,000 × $8,000 ÷ $48,000 = $5,000, for $24,000 + $5,000 = $29,000. Together the land has $55,000 + $29,000 = $84,000, so Teresa's whole $220,000 of basis carries over to the money and property she received.",
          ),
        ],
        [
          cell("Halcyon's basis adjustment to its remaining property under §734(b)"),
          num(
            -30000,
            "With a §754 election in effect, when a distributee's basis in distributed property exceeds the partnership's basis in it, the partnership decreases the basis of its remaining property by the excess: Teresa takes the land at $84,000 against Halcyon's $54,000, a decrease of $30,000. The receivables and inventory carry over at the partnership's basis and cause no adjustment.",
          ),
        ],
      ]),
      p("**Part 2.** For each question, select the best answer from the list provided."),
      grid("character", [470, 350], [
        [head("Question"), head("Answer")],
        [
          cell("To which of Halcyon's remaining assets is the §734(b) adjustment allocated?"),
          pick(
            ["Cash", "Accounts receivable", "Inventory", "Plant (building)", "No asset: it reduces the basis of the land Teresa received"],
            "Plant (building)",
            "An adjustment that arises from a change in the basis of distributed capital gain property is allocated only to remaining property of the same class (§755). The land is capital gain property, and the plant, a §1231 asset, is Halcyon's only remaining capital gain property, so its basis falls from $426,000 to $396,000. A §734(b) adjustment never changes the distributee's own basis.",
          ),
        ],
        [
          cell("If Teresa sells the distributed inventory to the former customer in 2029, what is the character of her gain?"),
          pick(
            ["Ordinary income", "Long-term capital gain", "§1231 gain", "Ordinary income only for the gain that arose while the partnership held it"],
            "Ordinary income",
            "Under §735(a)(2), gain or loss on the sale of inventory items received in a distribution is ordinary if the partner sells them within five years of the distribution, whatever their character in her hands. A sale in 2029 is within five years of June 30, 2026, so all of the gain is ordinary.",
          ),
        ],
        [
          cell("How is Teresa's holding period for Land A determined?"),
          pick(
            [
              "It includes the partnership's holding period",
              "It begins on June 30, 2026, the date of the distribution",
              "It begins when Teresa became a partner",
            ],
            "It includes the partnership's holding period",
            "Under §735(b), a partner's holding period for property received in a distribution includes the partnership's holding period, so Teresa's runs from Halcyon's purchase in 2011, and a sale of Land A at any time gives long-term results.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-TCP-00025",
    title: "Sale of a partnership interest: hot assets and the section 743(b) adjustment",
    blueprint: "II-C-4",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/partnerships",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "balance",
        "Balance Sheet",
        p("**Westbrook Survey Partners**\n**Tax basis and fair market value, September 30, 2026**"),
        table(
          ["Item", "Adjusted basis", "Fair market value"],
          [
            ["Cash", "$100,000", "$100,000"],
            ["Accounts receivable", "0", "140,000"],
            ["Survey equipment (cost $260,000, accumulated depreciation $180,000)", "80,000", "120,000"],
            ["Land held for investment (bought in 2018)", "220,000", "340,000"],
            ["**Total assets**", "**$400,000**", "**$700,000**"],
            ["Note payable to bank (recourse)", "$100,000", "$100,000"],
          ],
          { widths: [440, null, null], align: ["left", "right", "right"] },
        ),
        p(
          "Westbrook uses the cash method of accounting. Each of its four partners has a 25% interest in capital, profits, and losses and bears 25% of the note payable.",
        ),
      ),
      exhibit(
        "sale",
        "Purchase Agreement Excerpt",
        p("**Agreement for the purchase of a partnership interest in Westbrook Survey Partners (excerpt)**"),
        ol(
          "**Parties.** Graham Oduya (Seller) and Priya Natarajan (Buyer).",
          "**Interest sold.** Seller's entire 25% interest in Westbrook Survey Partners, effective at the close of business on September 30, 2026.",
          "**Price.** Buyer pays Seller $150,000 in cash at closing. Buyer takes Seller's place as to Seller's 25% share of the Partnership's liabilities.",
          "**Consent.** The other partners consent to the sale and admit Buyer as a partner.",
        ),
      ),
      exhibit(
        "manager",
        "Email from Tax Manager",
        fields(
          ["From:", "Lucia Ferrante, Tax Manager"],
          ["To:", "Tax senior"],
          ["Sent:", "October 12, 2026"],
          ["Subject:", "Westbrook: Oduya sale"],
        ),
        ul(
          "Graham has been a partner since the partnership was formed in 2015. His basis in his interest on September 30, 2026, after his share of income through that date, was $100,000, including his $25,000 share of the note.",
          "Any gain on the equipment would be ordinary income under §1245.",
          "Westbrook has had a §754 election in effect since 2019.",
          "Westbrook expects to sell the land in March 2027 for $360,000.",
        ),
        p("Please work out Graham's gain and Priya's basis adjustment before our call with Priya."),
        p("Lucia"),
      ),
    ],
    body: [
      p(
        "Westbrook Survey Partners, a calendar-year partnership, provides land surveying services. On September 30, 2026, Graham Oduya sold his 25% interest to Priya Natarajan, an unrelated individual. You are advising both the partnership and Priya.",
      ),
      p("**Part 1.** Using the exhibits above, enter in column B the amount for each item."),
      ul("Enter whole numbers.", "If an amount is zero, enter 0."),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Graham's amount realized on the sale"),
          num(
            175000,
            "The amount realized is the $150,000 of cash plus the $25,000 share of partnership liabilities he is relieved of: $175,000. His total gain is $175,000 - $100,000 = $75,000.",
          ),
        ],
        [
          cell("Graham's ordinary income under §751(a)"),
          num(
            45000,
            "Gain attributable to hot assets is ordinary. Graham's share is 25% of the $140,000 of zero-basis receivables of a cash-method partnership ($35,000) plus 25% of the $40,000 of §1245 recapture on the equipment ($10,000): $45,000. Recapture is an unrealized receivable for this purpose.",
          ),
        ],
        [
          cell("Graham's capital gain on the sale"),
          num(
            30000,
            "The rest of the $75,000 gain is capital gain from the sale of a partnership interest, long-term because he held it since 2015: $75,000 - $45,000 = $30,000. It matches his 25% share of the land's $120,000 of appreciation.",
          ),
        ],
        [
          cell("Priya's basis in her partnership interest"),
          num(
            175000,
            "A purchaser's basis is her cost: the $150,000 of cash plus the $25,000 share of partnership liabilities she takes on, which is treated as a contribution of money under §752(a). Using the cash alone ($150,000) leaves out her share of the note.",
          ),
        ],
        [
          cell("Total §743(b) adjustment for Priya"),
          num(
            75000,
            "With a §754 election in effect, the partnership adjusts the basis of its property for Priya alone by the difference between her outside basis and her share of the partnership's inside basis: $175,000 - (25% × $400,000 = $100,000) = $75,000.",
          ),
        ],
        [
          cell("§743(b) adjustment allocated to the accounts receivable"),
          num(
            35000,
            "Under §755, the adjustment is allocated to each asset by the gain Priya would be allocated if the partnership sold it for fair market value right after the purchase: 25% × ($140,000 - $0) = $35,000. Collecting the receivables then gives Priya no income from her share of them.",
          ),
        ],
        [
          cell("§743(b) adjustment allocated to the survey equipment"),
          num(
            10000,
            "25% × ($120,000 - $80,000) = $10,000. Priya recovers it through depreciation as if she had bought newly purchased property.",
          ),
        ],
        [
          cell("§743(b) adjustment allocated to the land"),
          num(
            30000,
            "25% × ($340,000 - $220,000) = $30,000. The three amounts total $35,000 + $10,000 + $30,000 = $75,000, the whole adjustment.",
          ),
        ],
        [
          cell("Priya's net gain from the partnership's March 2027 sale of the land for $360,000"),
          num(
            5000,
            "The partnership's gain is $360,000 - $220,000 = $140,000, and Priya's 25% share is $35,000. Her $30,000 §743(b) adjustment for the land reduces it to $5,000, the appreciation since she bought in. Without the adjustment she would be taxed on $35,000, mostly gain she paid for.",
          ),
        ],
      ]),
      p("**Part 2.** Select the best answer from the list provided."),
      grid("election", [470, 350], [
        [head("Question"), head("Answer")],
        [
          cell("If Westbrook had no §754 election in effect, what basis adjustment would be made for Priya when she buys the interest?"),
          pick(
            [
              "None, because the partnership has no substantial built-in loss",
              "A $75,000 increase, because every transfer of an interest requires one",
              "A $35,000 increase to the receivables only, because they are hot assets",
              "A decrease, because Priya paid more than her share of inside basis",
            ],
            "None, because the partnership has no substantial built-in loss",
            "Without a §754 election, §743(b) requires an adjustment only when the partnership has a substantial built-in loss, such as an adjusted basis in its property more than $250,000 above the property's fair market value. Westbrook's property is worth $300,000 more than its basis, so Priya would get no adjustment and would be taxed on her share of the gain built in when she bought.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-TCP-00026",
    title: "Complex trust: distributable net income and the distribution deduction",
    blueprint: "II-D-2",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/trusts",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "instrument",
        "Trust Instrument Excerpts",
        p("**Calloway Family Trust**\n**Agreement dated March 3, 2016 (excerpts)**"),
        ol(
          "**Article 4.1** Each year the Trustee shall distribute one-half of the trust accounting income to Lena Calloway.",
          "**Article 4.2** The Trustee may distribute to Theo Calloway as much of the remaining income or of the principal as the Trustee decides in the Trustee's sole discretion.",
          "**Article 6.1** Gains on the sale of trust assets are allocated to principal and are not distributed.",
          "**Article 6.2** Trustee's fees are charged one-half to income and one-half to principal. All other administration expenses, including the cost of preparing tax returns, are charged to income.",
        ),
      ),
      exhibit(
        "accounting",
        "Fiduciary Accounting Summary",
        p("**Calloway Family Trust**\n**Receipts, disbursements, and distributions, year ended December 31, 2026**"),
        table(
          ["Item", "Amount"],
          [
            ["Taxable interest on corporate bonds", "$34,000"],
            ["Qualified dividends", "38,000"],
            ["Tax-exempt interest on municipal bonds", "18,000"],
            ["Long-term capital gain on the sale of stock", "30,000"],
            ["Trustee's fees", "(8,000)"],
            ["Fiduciary tax return preparation fee", "(2,000)"],
            ["Distribution to Lena Calloway, December 31 (her one-half of accounting income, paid in full)", "See Article 4.1"],
            ["Distribution to Theo Calloway, December 31", "(50,000)"],
          ],
          { widths: [560, null], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "notes",
        "Preparer's Notes",
        p("**Calloway Family Trust: notes for the 2026 Form 1041**"),
        ul(
          "The trust is a complex trust and made no charitable gifts.",
          "Both the trustee's fees and the return preparation fee are deductible costs of administering a trust. Of the $10,000 of fees, $2,000 is allocable to the tax-exempt interest and is not deductible.",
          "The trustee allocates the $8,000 of deductible fees entirely to the taxable interest.",
          "The trustee did not elect to treat any 2027 distribution as made in 2026.",
        ),
      ),
    ],
    body: [
      p(
        "The Calloway Family Trust is a calendar-year trust with two beneficiaries, Lena Calloway and Theo Calloway. You are preparing its 2026 Form 1041 and the beneficiaries' Schedules K-1.",
      ),
      p("**Part 1.** Using the exhibits above, enter in column B the amount for each item."),
      ul("Enter whole numbers.", "If an amount is zero, enter 0."),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Trust accounting income"),
          num(
            84000,
            "Accounting income follows the trust instrument: $34,000 + $38,000 + $18,000 of income receipts - $4,000 (half of the trustee's fees) - $2,000 (the preparation fee) = $84,000. The capital gain belongs to principal, and so does the other half of the trustee's fees. Lena's required distribution is half: $42,000.",
          ),
        ],
        [
          cell("Distributable net income (DNI)"),
          num(
            80000,
            "DNI is taxable income before the distribution deduction and the exemption, plus net tax-exempt interest, minus the capital gain allocated to principal: taxable interest $34,000 - $8,000 of deductible fees = $26,000, plus $38,000 of dividends, plus $18,000 - $2,000 = $16,000 of net tax-exempt interest, totals $80,000.",
          ),
        ],
        [
          cell("DNI carried out to Theo"),
          num(
            38000,
            "Lena's $42,000 is required to be distributed currently, so it is a first-tier distribution and carries out DNI first. Theo's discretionary $50,000 is second tier and carries out only the $80,000 - $42,000 = $38,000 that remains. The other $12,000 he received is a tax-free distribution of principal.",
          ),
        ],
        [
          cell("Income distribution deduction"),
          num(
            64000,
            "The deduction is the lesser of the distributions ($42,000 + $50,000 = $92,000) and DNI ($80,000), less the tax-exempt interest included in DNI ($16,000): $64,000. Deducting $80,000 would deduct tax-exempt income the trust never had to report.",
          ),
        ],
        [
          cell("Trust's taxable income"),
          num(
            29900,
            "Taxable income before the distribution deduction is $34,000 + $38,000 + $30,000 - $8,000 of deductible fees - $100 exemption for a complex trust = $93,900. Less the $64,000 deduction, the trust is taxed on $29,900: the capital gain kept in principal, less the exemption.",
          ),
        ],
        [
          cell("Qualified dividends reported to Lena"),
          num(
            19950,
            "Each beneficiary's share of DNI keeps the character of the items in DNI, in proportion: Lena's $42,000 is 52.5% of the $80,000 of DNI, so she reports 52.5% × $38,000 = $19,950 of qualified dividends.",
          ),
        ],
        [
          cell("Tax-exempt interest reported to Lena"),
          num(
            8400,
            "52.5% × $16,000 of net tax-exempt interest = $8,400. It stays tax-exempt in her hands. Her remaining $13,650 is taxable interest.",
          ),
        ],
        [
          cell("Taxable interest reported to Theo"),
          num(
            12350,
            "Theo's $38,000 is 47.5% of DNI: 47.5% × $26,000 of net taxable interest = $12,350. The trustee's allocation of the deductible fees to interest reduces the interest in DNI, not the dividends.",
          ),
        ],
      ]),
      p("**Part 2.** Select the best answer from the list provided."),
      grid("gain", [470, 350], [
        [head("Question"), head("Answer")],
        [
          cell("Who is taxed on the $30,000 long-term capital gain for 2026?"),
          pick(
            [
              "The trust",
              "Lena and Theo, in proportion to their distributions",
              "Theo alone, because he received principal",
              "No one, because the gain was allocated to principal",
            ],
            "The trust",
            "Capital gains allocated to principal and not distributed, or required to be distributed, are left out of DNI, so no distribution carries them out. The trust is taxed on them, which is why its taxable income is the gain less the $100 exemption. Theo's $12,000 of principal is not gain; it is tax-free because DNI is used up.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-TCP-00027",
    title: "Tax-exempt organization: unrelated business taxable income",
    blueprint: "II-E-2",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/tax-exempt-organizations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "activities",
        "Statement of Activities Excerpt",
        p("**Saltmarsh Nature Center**\n**Selected revenue and expenses, year ended December 31, 2026**"),
        table(
          ["Activity or source", "Gross receipts", "Directly connected expenses"],
          [
            ["Visitor center shop: field guides, trail maps, and bird identification books", "$84,000", "$50,000"],
            ["Visitor center shop: T-shirts, mugs, and novelty items bearing the Center's logo", "60,000", "41,000"],
            ["Harbor Street parking garage", "150,000", "98,000"],
            ["Advertising in *Tidelines*, the Center's quarterly magazine", "36,000", "44,000"],
            ["Marsh Lights gala dinner", "70,000", "30,000"],
            ["Native plant shop", "25,000", "6,000"],
            ["Interest on a loan to Saltmarsh Services Inc.", "12,000", "0"],
            ["Royalties for licensing the Center's name and logo", "15,000", "0"],
            ["Interest on U.S. Treasury notes", "18,000", "0"],
            ["Payment from Harborview Credit Union", "20,000", "0"],
            ["General and administrative expenses", "", "310,000"],
          ],
          { widths: [440, null, null], align: ["left", "right", "right"] },
        ),
      ),
      exhibit(
        "notes",
        "Notes from the Executive Director",
        fields(
          ["From:", "Wendell Ashby, Executive Director"],
          ["To:", "Tax senior"],
          ["Sent:", "March 9, 2027"],
          ["Subject:", "Background for our 2026 Form 990-T"],
        ),
        ul(
          "**Shop.** The shop is open every day with paid staff. The field guides, maps, and identification books are used on our trails and in our classes. The T-shirts, mugs, and novelty items carry our logo but have no educational content.",
          "**Parking garage.** The garage is two blocks from our entrance, in the town's business district. It is open to the public every day, and most of its customers are commuters and shoppers. Our employees run it and collect the fees.",
          "**Tidelines.** The magazine goes free to members and has no subscription income. Our staff sells the advertising. The $44,000 is the direct cost of selling the ads and printing the advertising pages.",
          "**Gala.** The Marsh Lights dinner is held for one evening each October. Guests buy tickets, and a paid caterer runs the event.",
          "**Native plant shop.** The plant shop is open every weekend from April through October. Unpaid volunteers do all of the work. We buy the plants from wholesale nurseries.",
          "**Saltmarsh Services Inc.** We own 80% of this taxable corporation, which provides consulting on wetland restoration. It deducted the $12,000 of interest in computing its taxable income.",
          "**Royalties.** A publisher designs, prints, and sells a calendar with our name and logo. We only approve its use of them.",
          "**Harborview Credit Union.** Its name and logo appear on our trail signs with the words \"Trail maintenance supported by Harborview Credit Union.\" The signs mention none of its products or rates, and the payment does not depend on attendance.",
          "**General and administrative expenses** support our exempt programs. None of them relates to the activities above.",
        ),
        p(
          "We have no unrelated business losses carried over from earlier years, and none of our property is debt-financed. Our exempt purpose is environmental education and the conservation of the tidal marsh.",
        ),
      ),
    ],
    body: [
      p(
        "Saltmarsh Nature Center, a nonprofit corporation, is exempt from tax under §501(c)(3) and uses the calendar year. You are preparing its 2026 Form 990-T.",
      ),
      p(
        "**Part 1.** For each item, select from the option list whether it is unrelated business income or, if it is excluded, the reason it is excluded.",
      ),
      p(ANY_TIMES),
      grid("items", [470, 350], [
        [head("Item"), head("Treatment")],
        [
          cell("Sales of field guides, trail maps, and bird identification books"),
          pick(
            UBI,
            "Excluded: substantially related to the exempt purpose",
            "Items whose sale contributes importantly to the Center's educational purpose are substantially related, so their sales are excluded even though the shop is a business regularly carried on. Each line of merchandise is tested on its own.",
          ),
        ],
        [
          cell("Sales of T-shirts, mugs, and novelty items"),
          pick(
            UBI,
            "Unrelated business income",
            "Selling logo merchandise with no educational content is a trade or business, regularly carried on in a shop open every day, that is not substantially related to the exempt purpose. Using the profits for exempt programs does not make it related. Net income is $60,000 - $41,000 = $19,000.",
          ),
        ],
        [
          cell("Parking garage fees"),
          pick(
            UBI,
            "Unrelated business income",
            "A garage open to the general public and run by the Center's employees is an unrelated business, not a lease of real property, so the exclusion for real property rent does not apply. The convenience exclusion covers only members, students, patients, officers, and employees, not commuters and shoppers. Net income is $150,000 - $98,000 = $52,000.",
          ),
        ],
        [
          cell("Marsh Lights gala dinner"),
          pick(
            UBI,
            "Excluded: not regularly carried on",
            "An event held for one evening a year is not regularly carried on, so its income is excluded even though a paid caterer runs it.",
          ),
        ],
        [
          cell("Native plant shop sales"),
          pick(
            UBI,
            "Excluded: substantially all work done by volunteers",
            "The shop is open every weekend for seven months, so it is regularly carried on, and selling purchased plants is a business. It is excluded because unpaid volunteers do substantially all of the work. The plants are bought, not donated, so the donated-merchandise exclusion does not apply.",
          ),
        ],
        [
          cell("Interest on the loan to Saltmarsh Services Inc."),
          pick(
            UBI,
            "Unrelated business income",
            "Interest is normally excluded passive income, but interest, rents, royalties, and annuities from a controlled entity, one the Center owns more than 50% of, are unrelated business income to the extent they reduce the controlled entity's taxable income. Saltmarsh Services deducted all $12,000.",
          ),
        ],
        [
          cell("Royalties for licensing the Center's name and logo"),
          pick(
            UBI,
            "Excluded: passive investment income",
            "Royalties are excluded passive income when the organization only licenses the use of its name and logo and performs no services. The publisher is not a controlled entity.",
          ),
        ],
        [
          cell("Payment from Harborview Credit Union"),
          pick(
            UBI,
            "Excluded: qualified sponsorship payment",
            "The signs acknowledge the credit union by name and logo, with no qualitative or comparative language and no inducement to buy, and the payment does not depend on attendance, so the credit union receives no substantial return benefit and the payment is a qualified sponsorship payment.",
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the amount for each item. Enter whole numbers. If an amount is zero, enter 0."),
      grid("amounts", [570, 250], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Unrelated business taxable income for 2026"),
          num(
            82000,
            "Each unrelated business is computed separately (§512(a)(6)), and a business with a loss counts as zero: logo merchandise $19,000 + parking $52,000 + controlled-entity interest $12,000 = $83,000, less the $1,000 specific deduction = $82,000. The $8,000 advertising loss cannot offset the others, and the general and administrative expenses are not directly connected with any of them.",
          ),
        ],
        [
          cell("Tax on unrelated business taxable income"),
          num(
            17220,
            "The Center is a corporation, so its UBTI is taxed at 21%: 21% × $82,000 = $17,220. Netting the advertising loss would give 21% × $74,000 = $15,540.",
          ),
        ],
        [
          cell("Net operating loss carried forward from the advertising business"),
          num(
            8000,
            "Magazine advertising is an unrelated business regularly carried on, and its direct costs exceed its income by $44,000 - $36,000 = $8,000. That loss carries forward and can offset only future income from the same business.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-TCP-00028",
    title: "Multistate tax planning: nexus, apportionment, and allocation",
    blueprint: "III-B",
    skill: "Analysis",
    reference: "/tcp/entity-tax-planning/tax-planning-for-c-corporations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "states",
        "State Tax Summary",
        p("**Corporate income tax rules of the three states where Ardent Valve Corp. sells**"),
        table(
          ["Rule", "State M", "State N", "State P"],
          [
            ["Corporate net income tax rate", "7%", "6%", "9%"],
            ["Apportionment of business income", "Single sales factor", "Three factors, equally weighted", "Single sales factor"],
            ["Throwback rule", "Yes (see note 2)", "No", "No"],
            ["Nexus for the net income tax", "Physical presence", "Physical presence", "Physical presence, or sales into the state above $500,000"],
            ["Other taxes on businesses", "None", "None", "Gross receipts tax on any business with more than $500,000 of sales into the state"],
          ],
          { align: ["left", "left", "left", "left"] },
        ),
        ol(
          "All three states follow UDITPA. Sales of tangible personal property are assigned to the state where the goods are delivered. Owned property is valued at original cost, and rented property at eight times its annual rent. Nonbusiness income is allocated, not apportioned: rent from real property to the state where the property is located, and dividends to the state of commercial domicile.",
          "State M assigns to State M any sale delivered to a customer in a state that does not subject the seller to a corporate net income tax.",
        ),
      ),
      exhibit(
        "data",
        "Apportionment Data",
        p("**Ardent Valve Corp.**\n**Factor data, year ended December 31, 2026**"),
        table(
          ["Item", "State M", "State N", "State P", "Total"],
          [
            ["Sales delivered to customers", "$6,000,000", "$8,000,000", "$6,000,000", "$20,000,000"],
            ["Payroll", "3,000,000", "1,000,000", "0", "4,000,000"],
            ["Owned property used in the business, original cost", "9,000,000", "1,000,000", "0", "10,000,000"],
            ["Owned property used in the business, net book value", "5,500,000", "600,000", "0", "6,100,000"],
            ["Annual rent of the leased warehouse", "0", "250,000", "0", "250,000"],
            ["Office building held for investment, original cost", "0", "2,500,000", "0", "2,500,000"],
          ],
          { widths: [300, null, null, null, null], align: ["left", "right", "right", "right", "right"] },
        ),
      ),
      exhibit(
        "income",
        "Income Summary",
        p("**Ardent Valve Corp.**\n**Income before apportionment and allocation, 2026**"),
        table(
          ["Item", "Amount"],
          [
            ["Business income from manufacturing and selling valves", "$5,000,000"],
            ["Dividends on a portfolio of public company stock (nonbusiness income)", "200,000"],
            ["Net rent from the office building held for investment in State N (nonbusiness income)", "300,000"],
            ["**Total**", "**$5,500,000**"],
          ],
          { widths: [520, null], align: ["left", "right"] },
        ),
        p("The office building is leased to unrelated tenants. Ardent does not use it in its business."),
      ),
      exhibit(
        "cfo",
        "Email from Chief Financial Officer",
        fields(
          ["From:", "Corinne Abara, CFO, Ardent Valve Corp."],
          ["To:", "Tax senior"],
          ["Sent:", "November 30, 2026"],
          ["Subject:", "State taxes and the proposed service team"],
        ),
        p(
          "Ardent is incorporated in State M, where it has its headquarters and its only plant. It owns equipment and leases a warehouse in State N, where 12 of our employees work. In State P, our only activity is two salespeople based in State M who travel there to solicit orders for valves. Orders are approved at headquarters and shipped from State M by common carrier.",
        ),
        p(
          "We are considering moving eight of our field technicians, with $600,000 of payroll, from State M to State P, where they would install and repair valves at our customers' plants. They would use their own vehicles, and we would own or rent no property in State P. Our sales and total payroll would not change, and neither would our gross receipts tax.",
        ),
        p("Please show me our 2026 state income taxes, and what they would have been with the service team in State P."),
        p("Corinne"),
      ),
    ],
    body: [
      p(
        "Ardent Valve Corp., a calendar-year C corporation, manufactures industrial valves and sells them to customers in States M, N, and P. You are helping its CFO evaluate a proposal to station a service team in State P.",
      ),
      p("**Part 1.** For each tax, select from the option list whether Ardent is subject to it and why."),
      p(ANY_TIMES),
      grid("nexus", [420, 400], [
        [head("Tax"), head("Answer")],
        [
          cell("State N corporate net income tax, as Ardent operates now"),
          pick(
            NEXUS,
            "Subject to the tax: physical presence beyond solicitation",
            "Ardent owns equipment, leases a warehouse, and has employees in State N, activities far beyond soliciting orders, so P.L. 86-272 does not protect it.",
          ),
        ],
        [
          cell("State P corporate net income tax, as Ardent operates now"),
          pick(
            NEXUS,
            "Not subject to the tax: protected by P.L. 86-272",
            "Ardent's sales into State P exceed the $500,000 economic nexus threshold, but P.L. 86-272 bars a state from imposing a net income tax on a seller of tangible personal property whose only activity there is soliciting orders that are approved and shipped from outside the state. That federal protection overrides the state's nexus standard.",
          ),
        ],
        [
          cell("State P gross receipts tax, as Ardent operates now"),
          pick(
            NEXUS,
            "Subject to the tax: sales exceed the economic nexus threshold",
            "P.L. 86-272 protects only against taxes on net income. A gross receipts tax is not one, and since Wayfair a state may use an economic nexus threshold, so Ardent's $6,000,000 of sales into State P make it subject to the tax.",
          ),
        ],
        [
          cell("State P corporate net income tax, with the service team in State P"),
          pick(
            NEXUS,
            "Subject to the tax: physical presence beyond solicitation",
            "Installing and repairing valves is not solicitation, or an activity ancillary to it, so employees doing it in State P end the P.L. 86-272 protection, and State P can tax Ardent's apportioned income.",
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the amount for each item as Ardent operates now."),
      ul(
        "Enter whole numbers for dollar amounts.",
        "Enter the percentage to two decimal places, without the percent sign: for 12.5%, enter 12.50.",
      ),
      grid("current", [560, 260], [
        [head("Item"), head("Amount")],
        [
          cell("State M taxable income ($)"),
          num(
            3200000,
            "Ardent is not subject to State P's net income tax, so State M throws back its $6,000,000 of State P sales: ($6,000,000 + $6,000,000) ÷ $20,000,000 = 60%. Apportioned business income is 60% × $5,000,000 = $3,000,000, plus the $200,000 of nonbusiness dividends allocated to State M, the commercial domicile: $3,200,000. The rent goes to State N, where the building is.",
          ),
        ],
        [
          cell("State N apportionment percentage (%)"),
          num(
            30,
            "Sales $8,000,000 ÷ $20,000,000 = 40%; payroll $1,000,000 ÷ $4,000,000 = 25%; property ($1,000,000 + 8 × $250,000) ÷ ($10,000,000 + $2,000,000) = 25%, at original cost and leaving out the investment building, which produces nonbusiness income. The average is (40% + 25% + 25%) ÷ 3 = 30.00%. Using net book value or including the building gives a different property factor.",
            decimals(2),
          ),
        ],
        [
          cell("State N taxable income ($)"),
          num(
            1800000,
            "30% × $5,000,000 of business income = $1,500,000, plus the $300,000 of nonbusiness rent allocated to State N, where the building is located: $1,800,000. The tax is 6% × $1,800,000 = $108,000, and State M's is 7% × $3,200,000 = $224,000, for $332,000 in all.",
          ),
        ],
      ]),
      p("**Part 3.** Enter in column B the amount for each item, assuming the service team had been in State P for all of 2026."),
      ul(
        "Enter whole numbers.",
        "Enter a decrease as a negative number, using a leading minus sign.",
      ),
      grid("proposed", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("State M corporate income tax"),
          num(
            119000,
            "Once Ardent is subject to State P's net income tax, State P sales are no longer thrown back, and State M's factor drops to $6,000,000 ÷ $20,000,000 = 30%. State M taxable income is 30% × $5,000,000 + $200,000 = $1,700,000, and the tax is 7% × $1,700,000 = $119,000. Moving payroll does not matter to State M, which uses only sales.",
          ),
        ],
        [
          cell("State P corporate income tax"),
          num(
            135000,
            "State P's single sales factor is $6,000,000 ÷ $20,000,000 = 30%: 30% × $5,000,000 = $1,500,000, taxed at 9% = $135,000. Nonbusiness income is allocated to States M and N, not apportioned to State P.",
          ),
        ],
        [
          cell("Net change in Ardent's total state corporate income taxes"),
          num(
            30000,
            "State N's tax stays $108,000: total payroll, property, and sales do not change, and neither does State N's share of them. Proposed total $119,000 + $108,000 + $135,000 = $362,000, against $332,000 now, an increase of $30,000. Income that was taxed at State M's 7% through throwback would be taxed at State P's 9% instead, so the plan costs Ardent state income tax.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-TCP-00029",
    title: "Consolidated return: intercompany transactions and consolidated taxable income",
    blueprint: "II-A-3",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/intercompany-transactions-in-consolidated-returns",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "structure",
        "Group Structure",
        p("**Bramblewood Holdings Inc. and affiliates**\n**Ownership at all times during 2026**"),
        table(
          ["Corporation", "Owned by Holdings", "Other owners"],
          [
            ["Bramblewood Holdings Inc. (parent)", "", "Public shareholders"],
            ["Bramblewood Foods Inc.", "100%", "None"],
            ["Riverbend Logistics Inc.", "85% of its only class of stock", "An unrelated individual, 15%"],
            ["Tidewater Packaging Corp.", "70% of its only class of stock", "Unrelated investors, 30%"],
          ],
          { align: ["left", "left", "left"] },
        ),
        p(
          "All four are domestic calendar-year C corporations, and Holdings has owned its stakes since 2018. Holdings files a consolidated return that includes every corporation eligible to join it.",
        ),
      ),
      exhibit(
        "separate",
        "Separate Taxable Income",
        p("**Separate taxable income of each member, 2026, before any consolidated return adjustments**"),
        table(
          ["Member", "Separate taxable income"],
          [
            ["Bramblewood Holdings Inc.", "$902,000"],
            ["Bramblewood Foods Inc.", "420,000"],
            ["Riverbend Logistics Inc.", "160,000"],
          ],
          { align: ["left", "right"] },
        ),
        p(
          "Separate taxable income leaves out capital gains and losses, charitable contributions, and the dividends-received deduction, which are listed in the memo. It includes every other item of each member's income and deduction for 2026, including the intercompany items described in the memo.",
        ),
      ),
      exhibit(
        "memo",
        "Intercompany Transactions Memo",
        fields(
          ["From:", "Group Tax Accountant"],
          ["To:", "Tax senior"],
          ["Date:", "February 26, 2027"],
          ["Subject:", "2026 consolidated return: items to review"],
        ),
        ol(
          "**Inventory.** During 2026, Foods sold goods that cost it $300,000 to Holdings for $400,000. At December 31, 2026, 30% of those goods were still in Holdings' inventory; Holdings sold the rest to outside customers.",
          "**Equipment.** On January 1, 2026, Holdings sold equipment to Riverbend for $100,000. Holdings had bought it for $120,000, and its adjusted basis was $60,000, so its $40,000 gain is ordinary income under §1245. Riverbend depreciates the $40,000 by which its cost exceeds Holdings' basis straight-line over five years, $8,000 for 2026, and no bonus depreciation applies.",
          "**Interest.** Riverbend paid Holdings $20,000 of interest on an intercompany loan during 2026.",
          "**Dividends.** Foods paid Holdings a $150,000 dividend, and Tidewater paid Holdings an $80,000 dividend. Holdings' separate taxable income includes both.",
          "**Land.** In 2025, Riverbend sold land it had held as an investment since 2015 to Holdings for $210,000. Its basis was $160,000, and the $50,000 gain was deferred on the 2025 consolidated return. In October 2026, Holdings sold the land, which it also held as an investment, to an unrelated buyer for $240,000.",
          "**Stock sale.** Foods sold stock of an unrelated public company that it had held for three years, at a $20,000 long-term capital loss. The group has no other capital gains or losses and no carryovers.",
          "**Charitable contributions.** Holdings gave $30,000 and Foods gave $25,000 in cash to public charities.",
        ),
      ),
    ],
    body: [
      p(
        "Bramblewood Holdings Inc. is the common parent of an affiliated group that files a consolidated federal income tax return. You are preparing the group's 2026 consolidated taxable income.",
      ),
      p("**Part 1.** For each corporation, select from the option list how it is treated on the 2026 consolidated return."),
      p(ANY_TIMES),
      grid("members", [420, 400], [
        [head("Corporation"), head("Treatment")],
        [
          cell("Riverbend Logistics Inc."),
          pick(
            MEMBERS,
            "Member: include all of its income",
            "An includible corporation is a member of the affiliated group when the parent owns at least 80% of its voting power and 80% of its value. Holdings owns 85% of both, so Riverbend is a member, and all of its income and deductions are included, not 85% of them. The 15% minority owner does not change that.",
          ),
        ],
        [
          cell("Tidewater Packaging Corp."),
          pick(
            MEMBERS,
            "Not a member: include dividends it pays, with a DRD",
            "Holdings owns only 70% of Tidewater, below the 80% test, so Tidewater files its own return. The $80,000 it pays Holdings is an ordinary dividend from outside the group, included in income with a dividends-received deduction.",
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the amount for each item of the group's 2026 consolidated taxable income."),
      ul(
        "Enter whole numbers.",
        "Enter an adjustment that reduces separate taxable income as a negative number, using a leading minus sign.",
        "If an amount is zero, enter 0.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Adjustment for Foods' intercompany inventory sales"),
          num(
            -30000,
            "An intercompany gain is taken into account when the buying member's corresponding item occurs, here when Holdings sells the goods outside the group. Holdings sold 70%, so 70% × $100,000 = $70,000 of Foods' profit stays in income, and the other 30% × $100,000 = $30,000 is deferred. Deferring the whole $100,000 ignores the goods already sold.",
          ),
        ],
        [
          cell("Adjustment for Holdings' sale of equipment to Riverbend"),
          num(
            -32000,
            "Under the matching rule, Holdings takes its $40,000 gain into account as Riverbend's extra depreciation from the higher basis comes into income: $8,000 for 2026. The remaining $40,000 - $8,000 = $32,000 is deferred. Riverbend's $8,000 deduction and Holdings' $8,000 of gain offset, as if one company still owned the equipment.",
          ),
        ],
        [
          cell("Adjustment for Riverbend's intercompany interest"),
          num(
            0,
            "Holdings' $20,000 of interest income and Riverbend's $20,000 deduction are both in 2026 separate taxable income and offset each other, so no adjustment is needed. Removing only one side would misstate the group's income.",
          ),
        ],
        [
          cell("Adjustment for the dividend Foods paid Holdings"),
          num(
            -150000,
            "A distribution from one member to another is excluded from the recipient's gross income, so the $150,000 comes out of Holdings' separate taxable income. No dividends-received deduction is claimed on it.",
          ),
        ],
        [
          cell("Consolidated net capital gain"),
          num(
            60000,
            "Holdings' sale of the land outside the group triggers Riverbend's deferred $50,000 gain, which keeps its character as Riverbend's long-term capital gain. Holdings has its own $30,000 gain ($240,000 - $210,000). Less Foods' $20,000 long-term capital loss, the group nets $50,000 + $30,000 - $20,000 = $60,000. Capital gains and losses are netted on group totals.",
          ),
        ],
        [
          cell("Consolidated charitable contribution deduction"),
          num(
            41700,
            "Adjusted CTI, before the charitable deduction and the DRD, is $902,000 + $420,000 + $160,000 - $30,000 - $32,000 - $150,000 + $60,000 = $1,330,000. The members' $55,000 of contributions are deductible above a 1% floor of $13,300 and up to a 10% cap of $133,000: $55,000 - $13,300 = $41,700.",
          ),
        ],
        [
          cell("Dividends-received deduction"),
          num(
            52000,
            "Holdings owns at least 20% but less than 80% of Tidewater, so the deduction is 65% × $80,000 = $52,000, far less than the 65%-of-taxable-income limit. A 100% deduction applies only to dividends within an affiliated group, and Tidewater is not affiliated.",
          ),
        ],
        [
          cell("Consolidated taxable income"),
          num(
            1236300,
            "$1,330,000 - $41,700 charitable deduction - $52,000 DRD = $1,236,300, taxed at 21% for a consolidated tax of $259,623.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-TCP-00030",
    title: "International tax: foreign tax credit limitation by category",
    blueprint: "II-A-4",
    skill: "Application",
    reference: "/tcp/entity-tax-compliance/c-corporations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "income",
        "Gross Income Schedule",
        p("**Kestrel Instruments Inc.**\n**Gross income (sales less cost of goods sold), year ended December 31, 2026**"),
        table(
          ["Source of income", "Gross income"],
          [
            ["Sales of instruments made at its Ohio plant to U.S. customers", "$3,000,000"],
            ["Sales of instruments made at its Ohio plant to German customers, title passing in Germany", "800,000"],
            ["Resales of components bought from U.S. suppliers to Canadian distributors, title passing in Canada", "400,000"],
            ["Engineering services performed in Mexico by Kestrel's U.S.-based engineers", "600,000"],
            ["Interest on U.S. Treasury notes held by a custodian bank in London", "100,000"],
            ["Interest on bonds issued by a French corporation", "200,000"],
            ["Dividend from Lindqvist AB, a Swedish corporation Kestrel has owned 30% of since 2020", "300,000"],
            ["**Total**", "**$5,400,000**"],
          ],
          { widths: [560, null], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "deductions",
        "Deductions Schedule",
        p("**Kestrel Instruments Inc.**\n**Deductions, 2026**"),
        table(
          ["Deduction", "Amount"],
          [
            ["Selling and other expenses definitely related to the sales of instruments made in Ohio", "$1,800,000"],
            ["Travel and local staff costs of the engineering services in Mexico", "250,000"],
            ["Mexican value added tax on the engineering services (not recoverable)", "20,000"],
            ["Selling expenses of the Canadian resales", "60,000"],
            ["General and administrative overhead, not definitely related to any item of income", "510,000"],
            ["Dividends-received deduction under §245A for the Lindqvist AB dividend", "300,000"],
          ],
          { widths: [560, null], align: ["left", "right"] },
        ),
        p(
          "Kestrel apportions its overhead in proportion to gross income other than the dividend. It has no interest expense and no research and experimental expenditures.",
        ),
      ),
      exhibit(
        "taxes",
        "Foreign Taxes and Tax Department Notes",
        p("**Kestrel Instruments Inc.**\n**Foreign taxes paid, 2026**"),
        table(
          ["Tax", "Amount"],
          [
            ["Mexican income tax on the engineering services", "$150,000"],
            ["Mexican value added tax on the engineering services", "20,000"],
            ["French withholding tax on the bond interest", "20,000"],
            ["Swedish withholding tax on the Lindqvist AB dividend", "15,000"],
          ],
          { align: ["left", "right"] },
        ),
        ul(
          "Kestrel elects to credit foreign income taxes for 2026.",
          "The Mexican income tax and the French and Swedish withholding taxes are foreign income taxes that meet the requirements for creditability. The value added tax is not an income tax.",
          "Kestrel has no office or other fixed place of business outside the United States, so it has no foreign branch, and it has no controlled foreign corporations.",
          "Kestrel has no foreign tax credit carryovers from earlier years.",
          "For this task, ignore the §250 deduction for foreign-derived deduction eligible income.",
        ),
      ),
    ],
    body: [
      p(
        "Kestrel Instruments Inc., a calendar-year C corporation, manufactures instruments in Ohio and sells them and related engineering services in several countries. You are preparing its 2026 Form 1118 and the foreign tax credit on its Form 1120.",
      ),
      p("**Part 1.** For each item of gross income, select from the option list its source and, if it is foreign source, its foreign tax credit category."),
      p(ANY_TIMES),
      grid("source", [470, 350], [
        [head("Income"), head("Source and category")],
        [
          cell("Sales of Ohio-made instruments to German customers"),
          pick(
            SOURCE,
            "U.S. source",
            "Income from selling inventory the taxpayer produced is sourced entirely by where the production takes place (§863(b)). The instruments are made in Ohio, so the income is U.S. source wherever title passes.",
          ),
        ],
        [
          cell("Resales of purchased components to Canadian distributors"),
          pick(
            SOURCE,
            "Foreign source, general category",
            "Income from reselling inventory the taxpayer bought is sourced where title passes, here Canada. It is active business income earned without a foreign branch, so it is general category income.",
          ),
        ],
        [
          cell("Interest on U.S. Treasury notes held in London"),
          pick(
            SOURCE,
            "U.S. source",
            "Interest is sourced by the residence of the payer. The U.S. Treasury is the payer, so the interest is U.S. source; where the notes are held does not matter.",
          ),
        ],
        [
          cell("Interest on the French corporate bonds"),
          pick(
            SOURCE,
            "Foreign source, passive category",
            "Interest paid by a foreign corporation is foreign source, and interest is passive category income. The high-taxed income exception does not move it to the general category: the $20,000 French tax is 11.1% of the $180,000 of passive income after its share of overhead, not more than 21%, the highest U.S. corporate rate.",
          ),
        ],
      ]),
      p("**Part 2.** For each tax, select from the option list how Kestrel treats it for 2026."),
      p(ANY_TIMES),
      grid("taxes", [470, 350], [
        [head("Tax"), head("Treatment")],
        [
          cell("Mexican value added tax on the engineering services"),
          pick(
            TREATMENT,
            "Deduct as a business expense",
            "Only foreign income taxes are creditable. A value added tax is not an income tax, so it is an ordinary business expense, deductible even though Kestrel elects to credit its foreign income taxes. It is allocated to the Mexican services income.",
          ),
        ],
        [
          cell("French withholding tax on the bond interest"),
          pick(
            TREATMENT,
            "Credit, subject to the limitation",
            "A withholding tax on interest is a foreign income tax, and Kestrel elects to credit its foreign income taxes, so the $20,000 is a credit, limited by the passive category limitation.",
          ),
        ],
        [
          cell("Swedish withholding tax on the Lindqvist AB dividend"),
          pick(
            TREATMENT,
            "Neither credit nor deduct",
            "Kestrel owns at least 10% of Lindqvist AB and deducts the whole dividend under §245A. Section 245A(d) denies both a credit and a deduction for foreign taxes paid on a dividend that qualifies for that deduction.",
          ),
        ],
      ]),
      p("**Part 3.** Enter in column B the amount for each item. Enter whole numbers. If an amount is zero, enter 0."),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Foreign-source taxable income in the general category"),
          num(
            570000,
            "Gross income: $400,000 from the Canadian resales + $600,000 from the Mexican services = $1,000,000. Less directly related expenses of $250,000 + $20,000 of value added tax + $60,000, and overhead of $510,000 × $1,000,000 ÷ $5,100,000 = $100,000: $570,000. The German sales are U.S. source and bring no income to the category.",
          ),
        ],
        [
          cell("U.S. income tax before credits"),
          num(
            516600,
            "Taxable income is $5,400,000 of gross income - $2,640,000 of expenses - $300,000 §245A deduction = $2,460,000, and the tax is 21% × $2,460,000 = $516,600.",
          ),
        ],
        [
          cell("Foreign tax credit limitation for the general category"),
          num(
            119700,
            "The limitation is U.S. tax × category foreign-source taxable income ÷ worldwide taxable income: $516,600 × $570,000 ÷ $2,460,000 = $119,700. The §245A dividend and the deduction for it are left out of both foreign-source and worldwide taxable income, so they do not change the fraction.",
          ),
        ],
        [
          cell("Total foreign tax credit for 2026"),
          num(
            139700,
            "General category: the $150,000 of Mexican income tax, limited to $119,700. Passive category: the limitation is $516,600 × ($200,000 - overhead of $20,000 = $180,000) ÷ $2,460,000 = $37,800, so all $20,000 of French tax is credited. Each category is limited separately, so the passive category's unused $17,800 cannot absorb the Mexican excess: $119,700 + $20,000 = $139,700.",
          ),
        ],
        [
          cell("Excess general category foreign taxes available to carry back or forward"),
          num(
            30300,
            "$150,000 - $119,700 = $30,300 of Mexican tax is carried back one year and then forward up to ten years, to be used within the general category limitation of those years. The Swedish tax is not part of any carryover, because §245A(d) disallows it.",
          ),
        ],
      ]),
    ],
  },
];
