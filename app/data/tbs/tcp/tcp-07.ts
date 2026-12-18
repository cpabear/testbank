import type { TbsQuestion } from "~/exam/simulation/types";
import {
  SCROLL,
  cell,
  exhibit,
  fields,
  grid,
  head,
  num,
  p,
  pick,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/**
 * TCP Areas I to IV: the 2025-2028 deductions for tips, overtime, car loan
 * interest and seniors, bunching charitable gifts, gift tax with a
 * noncitizen spouse and a 529 plan election, 2026 retirement and HSA limits,
 * C corporation NOL and capital loss carryovers, the sale of an interest in
 * a partnership with a substantial built-in loss, a trust that owns rental
 * property, formation and liquidation choices, S corporation built-in gains
 * and passive income, and a review of three nontaxable dispositions. Written
 * for this project, under the law in force for 2026 (the Code as amended by
 * H.R. 1, P.L. 119-21).
 */
const individual = "/tcp/individual-compliance-and-tax-planning";
const planning = "/tcp/entity-tax-planning";

const MONEY2: ("left" | "right")[] = ["left", "right"];
const MONEY3: ("left" | "right")[] = ["left", "right", "right"];

const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-TCP-00061: the 2025-2028 deductions ---------------------------- */

const workerDeductions: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00061",
  title: "The 2025-2028 deductions: qualified tips, qualified overtime, car loan interest and the senior deduction",
  blueprint: "I-A",
  skill: "Application",
  reference: `${individual}/health-accounts-deductions-and-estimated-tax`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "pay",
      "Projected 2026 Pay Summaries",
      p("**Fenella Vollbrecht: Tamsen Grill**\n**Projected earnings for 2026, from the pay stub of December 11 and the remaining schedule**"),
      table(
        ["Item", "Amount"],
        [
          ["Hourly wages", "$21,500"],
          ["Tips reported to the employer: cash and card tips that diners chose to leave", "22,600"],
          ["Banquet service charges: the 18% charge added to every private-event bill and paid out to the servers", "4,200"],
          ["**Projected Form W-2, box 1**", "**$48,300**"],
        ],
        { widths: [null, 140], align: MONEY2 },
      ),
      p("Tamsen Grill is a full-service restaurant. Food servers are on Treasury's list of occupations that customarily and regularly received tips before 2025."),
      p("**Benedikt Vollbrecht: Kessick Forge Works**\n**Projected earnings for 2026, from the pay stub of December 11 and the remaining schedule**"),
      table(
        ["Item", "Amount"],
        [
          ["Regular wages", "$116,600"],
          ["Overtime pay for hours over 40 in a workweek, paid at 1.5 times the regular rate as the Fair Labor Standards Act requires", "36,000"],
          ["Holiday premium under the union contract: extra pay for working on paid holidays, all in weeks of 40 hours or fewer", "2,400"],
          ["Pretax 401(k) deferrals", "(8,000)"],
          ["**Projected Form W-2, box 1**", "**$147,000**"],
        ],
        { widths: [null, 140], align: MONEY2 },
      ),
      p("Benedikt is an hourly machinist, covered by and not exempt from the overtime rules of the Fair Labor Standards Act. He also pays $900 a year of union dues, which Kessick does not reimburse."),
    ),
    exhibit(
      "organizer",
      "Client Organizer Notes",
      p("**Gartside & Lowther CPAs**\n**Vollbrecht: 2026 organizer notes, December 14, 2026**"),
      ul(
        "Fenella was born on March 8, 1960, and Benedikt on October 2, 1963. Both have valid Social Security numbers. They have always filed jointly and will do so for 2026.",
        "Investment income for 2026: taxable interest of $3,100 from Pennock Savings Bank, qualified dividends of $5,600, and $2,800 of interest on municipal bonds of their state.",
        "On February 20, 2026, they bought a new pickup truck for personal use, financed with a loan from Kessick Employees Credit Union secured by a first lien on the truck. The truck's gross vehicle weight rating is under 14,000 pounds, and the window sticker shows final assembly in the United States. Interest for 2026: $3,900. We have the vehicle identification number for the return.",
        "On May 4, 2026, they bought a used 2022 SUV for Fenella's commute, financed with a dealer loan secured by the SUV. Interest for 2026: $1,150.",
        "Their itemized deductions for 2026 (mortgage interest, state and local taxes and gifts to charity, after every limit) would total $24,700.",
        "They have no business income, no foreign income and no other adjustments to income.",
      ),
    ),
    exhibit(
      "amounts",
      "2026 Amounts",
      p("**Inflation-adjusted amounts for 2026 (Rev. Proc. 2025-32)**"),
      table(
        ["Item", "Amount"],
        [
          ["Standard deduction, married filing jointly", "$32,200"],
          ["Additional standard deduction for each spouse age 65 or older on a joint return", "1,650"],
        ],
        { widths: [null, 140], align: MONEY2 },
      ),
    ),
  ],
  body: [
    p(
      "Fenella and Benedikt Vollbrecht are married and file jointly. Fenella is a server at Tamsen Grill, and Benedikt is a machinist at Kessick Forge Works. You are a tax senior at Gartside & Lowther CPAs, and in December 2026 you are projecting their 2026 return, including the deductions for 2025 through 2028 added by H.R. 1 (the One Big Beautiful Bill Act). Assume the amounts in the exhibits are the actual amounts for the year.",
    ),
    p("**Part 1.** For each item in column A, enter the amount in column B."),
    ul("Enter whole numbers.", "If an amount is zero, enter 0."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Adjusted gross income (AGI)"),
        num(
          204000,
          "AGI is the two Forms W-2, box 1, plus the investment income: $48,300 + $147,000 + $3,100 + $5,600 = $204,000. Tips, service charges and all overtime are wages, and the 401(k) deferrals are already left out of box 1, so they are not subtracted again. The municipal bond interest is excluded, and none of the four new deductions is taken in arriving at AGI.",
        ),
      ],
      [
        cell("Modified AGI (MAGI) used for the income limits on the four deductions"),
        num(
          204000,
          "For these deductions MAGI is AGI plus income excluded under §911, §931 or §933 (foreign earned income and income from U.S. possessions). The Vollbrechts have none, so MAGI is $204,000. Tax-exempt interest is not added back, so $206,800 is wrong.",
        ),
      ],
      [
        cell("Deduction for qualified tips"),
        num(
          22600,
          "Qualified tips are cash and card tips paid voluntarily, in an occupation on Treasury's list, and reported on a Form W-2: $22,600. The banquet service charge is added to every bill whether or not the diner wants to pay it, so it is wages but not a tip. The $25,000 limit is not reached, and MAGI of $204,000 is under the $300,000 joint threshold, so nothing is phased out. Counting the service charges would give $26,800, capped at $25,000.",
        ),
      ],
      [
        cell("Deduction for qualified overtime compensation"),
        num(
          12000,
          "Only the premium the Fair Labor Standards Act requires qualifies: at 1.5 times the regular rate, the extra half is one-third of the overtime pay, $36,000 ÷ 3 = $12,000. The holiday premium is paid under the union contract, not required by the Act, so it does not qualify. The $25,000 joint limit is not reached, and MAGI is under $300,000. Half of the overtime pay ($18,000) overstates the premium.",
        ),
      ],
      [
        cell("Deduction for car loan interest"),
        num(
          3100,
          "Interest on the loan for the new, U.S.-assembled pickup qualifies: the loan was taken out after 2024, it is secured by a first lien, and the truck is for personal use. The used SUV does not qualify, because its original use did not begin with the Vollbrechts. MAGI exceeds the $200,000 joint threshold by $4,000, so the deduction falls by 4 × $200 = $800: $3,900 - $800 = $3,100.",
        ),
      ],
      [
        cell("Senior deduction"),
        num(
          2760,
          "Fenella is 65 or older at the end of 2026 (she turns 66 in March); Benedikt is 63 and does not qualify. Her $6,000 is reduced by 6% of MAGI over $150,000: 6% × ($204,000 - $150,000) = $3,240, leaving $2,760.",
        ),
      ],
      [
        cell("Taxable income"),
        num(
          129690,
          "The standard deduction is $32,200 + $1,650 for Fenella = $33,850, more than the $24,700 of itemized deductions. The four deductions are taken in addition: $204,000 - $33,850 - $22,600 - $12,000 - $3,100 - $2,760 = $129,690. Benedikt's union dues are an unreimbursed employee expense, which is no longer deductible.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("If Benedikt had also turned 65 by December 31, 2026, what would the couple's total senior deduction be?"),
        pick(
          ["$2,760", "$5,520", "$8,760", "$12,000"],
          "$5,520",
          "Each qualifying spouse's $6,000 is reduced separately by 6% of the joint MAGI over $150,000, so each would be $6,000 - $3,240 = $2,760, and the two total $5,520. Taking one $3,240 reduction from $12,000 gives $8,760, which is not how the limit works.",
        ),
      ],
      [
        cell("If Fenella and Benedikt filed separate returns for 2026, which of the four deductions could either of them still claim?"),
        pick(
          [
            "None of them",
            "Only the car loan interest deduction",
            "The car loan interest and senior deductions",
            "The tips and overtime deductions, each limited to $12,500",
            "All four, using the thresholds for single filers",
          ],
          "Only the car loan interest deduction",
          "The tips, overtime and senior deductions are allowed to a married taxpayer only on a joint return. The car loan interest deduction has no such rule, so it would survive a separate return, with the $100,000 threshold for a return that is not joint.",
        ),
      ],
      [
        cell("How do the four deductions affect AGI, and do they depend on whether the couple itemizes?"),
        pick(
          [
            "They reduce AGI, and they are allowed whether or not the couple itemizes",
            "They reduce taxable income but not AGI, and they are allowed only if the couple itemizes deductions",
            "They reduce taxable income but not AGI, and they are allowed only if the couple takes the standard deduction",
            "They reduce taxable income but not AGI, and they are allowed whether or not the couple itemizes",
          ],
          "They reduce taxable income but not AGI, and they are allowed whether or not the couple itemizes",
          "All four are deducted after AGI, in computing taxable income, and are allowed with either the standard deduction or itemized deductions. They therefore do not change the choice between the two, and they do not lower the AGI used for other limits.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00062: bunching gifts to charity --------------------------- */

const bunchingGifts: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00062",
  title: "Year-end planning: bunching gifts to charity and timing a capital gain over two years",
  blueprint: "I-A",
  skill: "Analysis",
  reference: `${individual}/year-end-tax-planning`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "email",
      "Email from Client",
      fields(
        ["From:", "Cosimo Valcourt"],
        ["To:", "Quayle Tax Advisors LLP"],
        ["Sent:", "December 3, 2026"],
        ["Subject:", "Church gifts and the fund shares"],
      ),
      p("Yusra and I pledged $24,000 to Lantern Hill Community Church's building fund, to be paid over 2026 and 2027. We have paid nothing yet this year, and we can pay the pledge on whatever schedule suits us, as long as it is all paid by the end of 2027. We have been told to compare three plans before the end of the year:"),
      ul(
        "**Plan A.** Pay $12,000 in December 2026 and $12,000 in 2027, and sell our index fund shares in January 2027.",
        "**Plan B.** Pay the whole $24,000 in December 2026 and nothing in 2027, and sell the shares in January 2027.",
        "**Plan C.** Pay the whole $24,000 in December 2026 and nothing in 2027, and sell the shares in December 2026 instead.",
      ),
      p("We need the cash from the shares for a kitchen remodel that starts in February 2027, so either sale date works. Your office already ran Plan A for us. Our income, taxes and mortgage should be the same in 2027 as in 2026. Yusra's employer also matches gifts to the church up to $1,000 a year, paid directly by the employer."),
      p("Cosimo"),
    ),
    exhibit(
      "facts",
      "Client File Facts",
      p("**Cosimo and Yusra Valcourt: facts for 2026 and 2027**"),
      table(
        ["Item", "Each year"],
        [
          ["Wages (Form W-2, box 1, both spouses)", "$128,000"],
          ["Taxable interest", "4,000"],
          ["State and local income and property taxes paid", "9,500"],
          ["Home mortgage interest (acquisition debt of $310,000)", "8,000"],
          ["Unreimbursed medical expenses", "1,800"],
        ],
        { widths: [null, 140], align: MONEY2 },
      ),
      ul(
        "Both spouses are under 65, they file jointly, and they have no dependents.",
        "The index fund shares at Fernhollow Securities were bought in 2019 for $45,000 and are worth about $75,000. Assume a sale in either month brings $75,000, a long-term capital gain of $30,000. The couple has no other capital gains or losses and no capital loss carryovers.",
        "Lantern Hill Community Church is a public charity. All gifts to it are paid in cash, and the couple will have the church's written acknowledgment for each.",
        "Ignore state income tax on the gain, the net investment income tax and all credits.",
      ),
    ),
    exhibit(
      "projection",
      "Plan A Projection",
      p("**Quayle Tax Advisors LLP**\n**Valcourt: Plan A projection, prepared November 30, 2026**"),
      table(
        ["", "2026", "2027"],
        [
          ["Wages and interest", "$132,000", "$132,000"],
          ["Long-term capital gain on the fund shares", "0", "30,000"],
          ["**Adjusted gross income**", "**$132,000**", "**$162,000**"],
          ["Standard deduction", "(32,200)", "(32,200)"],
          ["Charitable deduction for taxpayers who do not itemize", "(2,000)", "(2,000)"],
          ["**Taxable income**", "**$97,800**", "**$127,800**"],
          ["**Federal income tax**", "**$11,240**", "**$15,575**"],
        ],
        { widths: [null, 130, 130], align: MONEY3 },
      ),
      p("Itemized deductions under Plan A would be $28,840 in 2026 and $28,690 in 2027, less than the standard deduction in both years. Total federal income tax for the two years: $26,815."),
    ),
    exhibit(
      "amounts",
      "2026 Amounts",
      p("**Amounts for 2026 (Rev. Proc. 2025-32). Use them for 2027 as well.**"),
      table(
        ["Married filing jointly: taxable income over", "But not over", "Tax"],
        [
          ["$0", "$24,800", "10% of taxable income"],
          ["$24,800", "$100,800", "$2,480 plus 12% of the excess over $24,800"],
          ["$100,800", "$211,400", "$11,600 plus 22% of the excess over $100,800"],
          ["$211,400", "$403,550", "$35,932 plus 24% of the excess over $211,400"],
        ],
        { widths: [null, 140, 300] },
      ),
      ul(
        "Long-term capital gain and qualified dividends are taxed at 0% to the extent taxable income is not over $98,900, and at 15% above that up to $613,700.",
        "Standard deduction, married filing jointly: $32,200.",
        "Charitable deduction for taxpayers who do not itemize: cash gifts to public charities, up to $2,000 on a joint return.",
        "An individual who itemizes may deduct charitable gifts only to the extent they exceed 0.5% of the contribution base (AGI).",
      ),
    ),
  ],
  body: [
    p(
      "Cosimo and Yusra Valcourt are married and file jointly. You are a tax senior at Quayle Tax Advisors LLP, and they have asked you to compare the three plans in Cosimo's email. Under each plan, the couple takes the larger of the standard deduction (with the deduction for non-itemizers) and their itemized deductions in each year.",
    ),
    p("**Part 1.** For each item in column A, enter the amount in column B."),
    ul("Enter whole numbers, rounding any tax to the nearest dollar.", "If an amount is zero, enter 0."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Plan B: itemized deductions for 2026"),
        num(
          40840,
          "The 0.5% floor is 0.5% × $132,000 = $660, so $24,000 - $660 = $23,340 of the gifts counts. Itemized deductions are $9,500 + $8,000 + $23,340 = $40,840, more than the $32,200 standard deduction. Medical expenses of $1,800 are far below 7.5% of AGI. Forgetting the floor gives $41,500.",
        ),
      ],
      [
        cell("Plan B: taxable income for 2026"),
        num(91160, "AGI of $132,000 less itemized deductions of $40,840 = $91,160. The $2,000 deduction for gifts by non-itemizers is not available in a year the couple itemizes."),
      ],
      [
        cell("Plan B: total federal income tax for 2026 and 2027"),
        num(
          26423,
          "2026: $2,480 + 12% × ($91,160 - $24,800) = $10,443. 2027: AGI $162,000; with no gifts the standard deduction of $32,200 applies and there is no deduction for non-itemizers, so taxable income is $129,800. Ordinary income is $99,800, above the $98,900 top of the 0% rate, so the whole $30,000 gain is taxed at 15%: $2,480 + 12% × $75,000 + 15% × $30,000 = $15,980. Total $10,443 + $15,980 = $26,423.",
        ),
      ],
      [
        cell("Plan C: taxable income for 2026"),
        num(
          121310,
          "AGI rises to $162,000, so the floor is 0.5% × $162,000 = $810 and the gifts count for $23,190. Itemized deductions are $9,500 + $8,000 + $23,190 = $40,690, and taxable income is $162,000 - $40,690 = $121,310.",
        ),
      ],
      [
        cell("Plan C: amount of the 2026 capital gain taxed at 0%"),
        num(
          7590,
          "Ordinary taxable income is $121,310 - $30,000 = $91,310. The 0% rate applies until taxable income reaches $98,900, so $98,900 - $91,310 = $7,590 of the gain is taxed at 0%, and the other $22,410 at 15%.",
        ),
      ],
      [
        cell("Plan C: federal income tax for 2026"),
        num(
          13823,
          "Tax on ordinary income of $91,310: $2,480 + 12% × ($91,310 - $24,800) = $10,461.20. Tax on the gain: 15% × $22,410 = $3,361.50, with $7,590 at 0%. Total $13,822.70, or $13,823.",
        ),
      ],
      [
        cell("Plan C: total federal income tax for 2026 and 2027"),
        num(
          25303,
          "2027 under Plan C has no gift and no gain: $132,000 - $32,200 = $99,800 of taxable income, and tax of $2,480 + 12% × $75,000 = $11,480. Total $13,823 + $11,480 = $25,303.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Which plan gives the lowest total federal income tax for 2026 and 2027?"),
        pick(
          [
            "Plan A, because it gives the $2,000 deduction for non-itemizers in both years",
            "Plan B, saving $392 compared with Plan A",
            "Plan B, saving $4,640 compared with Plan A",
            "Plan C, saving $1,512 compared with Plan A",
            "Plan C, saving $4,490 compared with Plan A",
          ],
          "Plan C, saving $1,512 compared with Plan A",
          "Plan A totals $26,815, Plan B $26,423 and Plan C $25,303, so Plan C saves $26,815 - $25,303 = $1,512. The $4,640 and $4,490 are the extra deductions of Plans B and C over the two years, not tax.",
        ),
      ],
      [
        cell("Plan C deducts $150 less than Plan B over the two years. Why does it still produce less tax?"),
        pick(
          [
            "The bunched 2026 deduction leaves room under the $98,900 top of the 0% rate, so $7,590 of the gain is taxed at 0% instead of 15%",
            "Realizing the gain in 2026 raises the 0.5% floor, and the higher floor increases the itemized deduction for the gifts to the church",
            "Realizing the gain in 2026 lets the couple take both the $2,000 deduction for non-itemizers and their itemized deductions in that year",
            "The whole gain is taxed at 0% in Plan C, because the bunched deduction brings 2026 taxable income below the $98,900 threshold",
          ],
          "The bunched 2026 deduction leaves room under the $98,900 top of the 0% rate, so $7,590 of the gain is taxed at 0% instead of 15%",
          "In Plan B the gain falls in 2027, when ordinary income of $99,800 already fills the 0% range. In Plan C it falls in the year the $40,690 itemized deduction keeps ordinary income at $91,310, so $7,590 is taxed at 0%: a saving of 15% × $7,590 = $1,138.50, less the cost of the $150 smaller deduction at 12%. A higher floor reduces, not increases, the deduction.",
        ),
      ],
      [
        cell("Cosimo asks whether they could instead give the $24,000 in December 2026 to a donor-advised fund at Fernhollow Securities and recommend grants of $12,000 to the church in 2027 and 2028. How would that be treated?"),
        pick(
          [
            "Nothing is deductible in 2026; the couple deducts $12,000 in each of 2027 and 2028 as the fund makes its grants",
            "The $24,000 is deductible for 2026, and the grants also qualify for the $2,000 deduction for non-itemizers in each later year",
            "The $24,000 is deductible as an itemized deduction for 2026, and the grants in 2027 and 2028 give no further deduction",
            "Nothing is deductible at all, because a donor-advised fund is treated as a private foundation rather than a public charity",
          ],
          "The $24,000 is deductible as an itemized deduction for 2026, and the grants in 2027 and 2028 give no further deduction",
          "The gift is complete when made to the sponsoring organization, a public charity, so it is deductible in 2026 (subject to the same 0.5% floor). The later grants are the fund's, not the couple's. Gifts to a donor-advised fund never qualify for the deduction for non-itemizers.",
        ),
      ],
      [
        cell("A colleague suggests giving $22,000 in December 2026 and $2,000 in 2027, with the shares sold in December 2026, so that the couple can also use the deduction for non-itemizers in 2027. Compared with Plan C, the total tax for the two years would be:"),
        pick(
          ["Lower by $240", "Higher by $300", "Higher by $540", "Lower by $2,000", "Higher by $2,000"],
          "Higher by $300",
          "2026: deductions fall by $2,000, which raises ordinary income to $93,310 and pushes $2,000 more of the gain to 15%: 12% × $2,000 + 15% × $2,000 = $540 more. 2027: the $2,000 deduction for non-itemizers saves 12% × $2,000 = $240. Net, $300 more tax. Stopping at either year's effect gives $540 or $240.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00063: taxable gifts, gift splitting and a 529 election ----- */

const giftReturn: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00063",
  title: "Gift tax: a spouse who is not a citizen, gift splitting, a 529 election and the exclusions for tuition and medical care",
  blueprint: "I-C",
  skill: "Application",
  reference: "/tcp/gift-taxation/gift-taxation",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "log",
      "2026 Transfer Log",
      p("**Stellan Tregarth: transfers in 2026, from his separate accounts**"),
      table(
        ["Date", "Recipient and description", "Amount"],
        [
          ["Feb. 10", "Annelie Tregarth (wife): cash to her own brokerage account", "$230,000"],
          ["Mar. 2", "Revocable living trust (Stellan is trustee and may revoke it at any time): cash", "500,000"],
          ["Apr. 15", "Qualified tuition program (section 529) account for Niamh Tregarth (niece)", "150,000"],
          ["June 20", "Niamh Tregarth: birthday check", "10,000"],
          ["Aug. 14", "Brynmor College: fall and spring tuition for Emrys Tregarth (nephew), paid to the college", "48,000"],
          ["Aug. 14", "Brynmor College: room and board for Emrys Tregarth, paid to the college", "25,000"],
          ["Sept. 1", "Emrys Tregarth: check for books, travel and living costs", "17,000"],
          ["Oct. 8", "Beaumaris Medical Center: surgery bill of Eluned Vardy (a family friend), paid to the hospital", "22,000"],
          ["Nov. 30", "Caspian Tregarth (son): cash toward a house", "64,000"],
        ],
        { widths: [80, null, 120], align: ["left", "left", "right"] },
      ),
    ),
    exhibit(
      "memo",
      "Engagement Notes",
      p("**Gift tax engagement notes, December 9, 2026**"),
      ul(
        "Stellan is a U.S. citizen. Annelie is a citizen of Austria who has lived in the United States, and been domiciled here, since 2009. They have been married since 2011.",
        "Annelie made no gifts of her own in 2026. She has made no taxable gifts in any year.",
        "Both spouses will consent to split all gifts made by either of them to third parties during 2026.",
        "Both spouses will elect to spread the 529 contribution ratably over five years.",
        "Stellan's taxable gifts in earlier years total $3,200,000, all made in 2021. No gift tax was paid; the gifts used part of his basic exclusion amount.",
        "Niamh is 16. Emrys is a full-time student at Brynmor College, an accredited university. Neither is a grandchild or other skip person.",
        "All gifts were outright gifts of present interests, except the transfer to the revocable trust.",
      ),
    ),
    exhibit(
      "amounts",
      "2026 Amounts",
      p("**Gift tax amounts for 2026 (Rev. Proc. 2025-32)**"),
      table(
        ["Item", "Amount"],
        [
          ["Annual exclusion per donee", "$19,000"],
          ["Annual exclusion for gifts to a spouse who is not a U.S. citizen", "194,000"],
          ["Basic exclusion amount", "15,000,000"],
        ],
        { widths: [null, 150], align: MONEY2 },
      ),
    ),
  ],
  body: [
    p(
      "Stellan Tregarth made the transfers in the log during 2026. You are preparing the 2026 Forms 709 for Stellan and his wife, Annelie. Use the exhibits above.",
    ),
    p("**Part 1.** For each item in column A, enter the amount in column B."),
    ul("Enter whole numbers.", "If an amount is zero, enter 0."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Stellan: taxable gift to Annelie"),
        num(
          36000,
          "Because Annelie is not a U.S. citizen, there is no marital deduction. Instead, the annual exclusion for gifts to her is $194,000: $230,000 - $194,000 = $36,000. A gift to one's own spouse cannot be split. Allowing the marital deduction would give 0; using the ordinary $19,000 exclusion would give $211,000.",
        ),
      ],
      [
        cell("Stellan: taxable gifts to Niamh"),
        num(
          1000,
          "Split, each spouse gives $75,000 to the 529 account and $5,000 by check. Each spouse's five-year election treats $75,000 ÷ 5 = $15,000 as given in 2026 and in each of the next four years. Each spouse's 2026 gifts to Niamh are $15,000 + $5,000 = $20,000, and $20,000 - $19,000 = $1,000 is taxable. Without the election, it would be $80,000 - $19,000 = $61,000.",
        ),
      ],
      [
        cell("Stellan: taxable gifts to Emrys"),
        num(
          2000,
          "Tuition paid directly to the college is excluded without limit. Room and board are not tuition, even when paid to the college, so they are gifts with the $17,000 check: $42,000, split to $21,000 each, less the $19,000 exclusion = $2,000.",
        ),
      ],
      [
        cell("Stellan: total taxable gifts for 2026"),
        num(
          52000,
          "Annelie $36,000 + Niamh $1,000 + Emrys $2,000 + Caspian ($32,000 - $19,000) $13,000 = $52,000. The hospital bill paid directly for Eluned's care is excluded as a medical expense, and the transfer to the revocable trust is not a completed gift.",
        ),
      ],
      [
        cell("Annelie: total taxable gifts for 2026"),
        num(
          16000,
          "Annelie's half of the split gifts: Niamh $1,000 + Emrys $2,000 + Caspian $13,000 = $16,000. The gift to her from Stellan is not split.",
        ),
      ],
      [
        cell("Stellan: basic exclusion amount still available after his 2026 gifts"),
        num(
          11748000,
          "$15,000,000 - $3,200,000 of earlier taxable gifts - $52,000 in 2026 = $11,748,000.",
        ),
      ],
      [
        cell("Stellan: gift tax payable for 2026"),
        num(
          0,
          "The tentative tax on his $3,252,000 of cumulative taxable gifts is fully covered by the applicable credit on the $15,000,000 basic exclusion amount, so no gift tax is payable.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Must Annelie file her own Form 709 for 2026?"),
        pick(
          [
            "Yes, because her half of the gifts to Niamh and others exceeds $19,000 per donee and she must make her own 529 election",
            "No, because a spouse who only consents to split gifts reports her consent on the donor spouse's return",
            "No, because her half of each split gift falls within the annual exclusion",
            "Yes, because she received $230,000 from Stellan, and a spouse who is not a U.S. citizen must report a gift received over $194,000",
          ],
          "Yes, because her half of the gifts to Niamh and others exceeds $19,000 per donee and she must make her own 529 election",
          "A consenting spouse who made no gifts of her own need not file only if the total given to each third-party donee is no more than $38,000 (twice the exclusion), all in present interests. The gifts to Niamh, Emrys and Caspian each exceed that, and each spouse makes the five-year election on her or his own return. A donee never files Form 709.",
        ),
      ],
      [
        cell("If Annelie were a nonresident who is not a U.S. citizen, how would the 2026 gifts change?"),
        pick(
          [
            "Gift splitting would still be available, but the exclusion for gifts to Annelie would fall to $19,000",
            "Nothing would change, because only the donor's citizenship and residence matter for gift splitting",
            "Gift splitting would not be available, so Stellan would report all the gifts to third parties himself",
            "Gift splitting would still be available, and the $230,000 gift to Annelie could also be split between the spouses",
          ],
          "Gift splitting would not be available, so Stellan would report all the gifts to third parties himself",
          "Gift splitting requires that neither spouse be a nonresident who is not a citizen. The $194,000 exclusion for a spouse who is not a citizen applies whatever her residence, and a gift to one's own spouse can never be split.",
        ),
      ],
      [
        cell("How is the $48,000 of tuition reported on Stellan's 2026 Form 709?"),
        pick(
          [
            "It is excluded but must be listed on Schedule A",
            "It is excluded and is not reported on Form 709 at all",
            "It is a gift of $24,000 by each spouse, less the annual exclusion",
            "It is excluded only up to $19,000; the rest is a taxable gift",
          ],
          "It is excluded and is not reported on Form 709 at all",
          "Tuition paid directly to a qualifying educational organization is excluded under section 2503(e) without regard to amount, and the Form 709 instructions say not to report it. The exclusion does not cover room, board or books.",
        ),
      ],
      [
        cell("If the annual exclusion stays at $19,000 in 2027, how much more can each spouse give Niamh in 2027 without making a taxable gift?"),
        pick(
          ["$0", "$4,000 for each spouse", "$4,000 in total, shared by the spouses", "$8,000 for each spouse", "$19,000 for each spouse"],
          "$4,000 for each spouse",
          "The five-year election treats $15,000 of each spouse's 529 gift as made in each year from 2026 through 2030, so each spouse has $19,000 - $15,000 = $4,000 of exclusion left for Niamh in 2027.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00064: 2026 retirement and HSA limits ----------------------- */

const retirementLimits: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00064",
  title: "Personal financial planning: 2026 deferral and catch-up limits, the Roth catch-up rule, HSAs and IRAs",
  blueprint: "I-D",
  skill: "Application",
  reference: "/tcp/personal-financial-planning/personal-financial-planning",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "profile",
      "Client Profile",
      p("**Thibault and Linnet Strathmore: planning profile, February 2026**"),
      table(
        ["", "Thibault", "Linnet"],
        [
          ["Date of birth", "May 19, 1965", "January 7, 1974"],
          ["Employer", "Orrell Logistics Inc.", "Underhill Dental Group"],
          ["2025 Form W-2 from that employer, box 3 (social security wages)", "$176,100", "$61,400"],
          ["Active participant in an employer retirement plan in 2026", "Yes", "Yes"],
          ["Other traditional, SEP or SIMPLE IRA balances", "None", "None"],
        ],
        { widths: [null, 160, 160], align: ["left", "left", "left"] },
      ),
      ul(
        "They file jointly. Their projected 2026 modified AGI for Roth IRA purposes is $247,000. The projection reflects the elections in the next exhibit and assumes the couple contributes the most the law allows to their health savings accounts.",
        "Linnet's employer provides family coverage for both spouses under a high deductible health plan with a $5,000 deductible and a $12,000 out-of-pocket maximum. Thibault declined coverage at Orrell. Neither spouse has any other health coverage or a health flexible spending account.",
        "They also save $600 a month in a section 529 plan for their daughter, who starts college in 2029.",
      ),
    ),
    exhibit(
      "elections",
      "Benefit Elections for 2026",
      p("**Elections on file for 2026**"),
      ul(
        "**Thibault, Orrell Logistics 401(k) plan.** The plan allows designated Roth contributions and every catch-up contribution the law allows. Thibault has elected the largest total deferral the law allows him: $19,500 of his regular deferrals pretax, $5,000 of them as designated Roth contributions, and all of his catch-up contributions as designated Roth contributions. Orrell matches 50% of the first 6% of pay.",
        "**Linnet, Underhill Dental 401(k) plan.** Linnet has elected the largest total deferral the law allows her, all pretax.",
        "**Health savings accounts.** Underhill Dental contributes $1,200 to Linnet's HSA for 2026. Each spouse has an HSA, and they plan to add their own contributions in December.",
      ),
    ),
    exhibit(
      "limits",
      "2026 Limits",
      p("**Amounts for 2026 (IRS News Release IR-2025-111, Notice 2025-67 and Rev. Proc. 2025-19)**"),
      table(
        ["Item", "Amount"],
        [
          ["Elective deferral limit, 401(k) plans", "$24,500"],
          ["Catch-up contributions, age 50 or older", "8,000"],
          ["Catch-up contributions, age 60, 61, 62 or 63 at the end of the year", "11,250"],
          ["Prior-year social security wages above which catch-up contributions must be designated Roth", "150,000"],
          ["IRA contribution limit", "7,500"],
          ["IRA catch-up contribution, age 50 or older", "1,100"],
          ["Traditional IRA deduction phase-out, joint return, active participant", "129,000 to 149,000"],
          ["Traditional IRA deduction phase-out, joint return, spouse of an active participant", "242,000 to 252,000"],
          ["Roth IRA contribution phase-out, joint return", "242,000 to 252,000"],
          ["HSA contribution limit, self-only coverage", "4,400"],
          ["HSA contribution limit, family coverage", "8,750"],
          ["HDHP minimum deductible, family coverage", "3,400"],
          ["HDHP out-of-pocket maximum, family coverage", "17,000"],
        ],
        { widths: [null, 170], align: MONEY2 },
      ),
    ),
  ],
  body: [
    p(
      "Thibault and Linnet Strathmore are married and file jointly. You are a CPA financial planner reviewing their 2026 retirement and health savings, and they want to know how much they can save and whether they can still contribute to Roth IRAs.",
    ),
    p("**Part 1.** For each item in column A, enter the amount for 2026 in column B."),
    ul("Enter whole numbers.", "If an amount is zero, enter 0."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Thibault: maximum total elective deferrals, including catch-up contributions"),
        num(
          35750,
          "Thibault is 61 at the end of 2026, so his catch-up limit is the higher one for ages 60 through 63: $24,500 + $11,250 = $35,750. Using the age-50 catch-up gives $32,500.",
        ),
      ],
      [
        cell("Thibault: maximum part of his elective deferrals that may be pretax"),
        num(
          24500,
          "His 2025 social security wages from Orrell ($176,100) exceed $150,000, so all of his catch-up contributions must be designated Roth. Only the regular $24,500 may be pretax.",
        ),
      ],
      [
        cell("Linnet: maximum total elective deferrals, including catch-up contributions"),
        num(
          32500,
          "Linnet is 52, so the age-50 catch-up applies: $24,500 + $8,000 = $32,500. Her prior-year wages are under $150,000, so her catch-up may be pretax.",
        ),
      ],
      [
        cell("Maximum HSA contributions for 2026 from all sources, both spouses combined"),
        num(
          9750,
          "The family limit of $8,750 is shared by spouses with family coverage. Thibault is 55 or older and may add a $1,000 catch-up contribution to his own HSA; Linnet is not yet 55. $8,750 + $1,000 = $9,750. The plan's $5,000 deductible and $12,000 out-of-pocket maximum meet the HDHP rules.",
        ),
      ],
      [
        cell("Maximum HSA contributions the spouses may still make themselves"),
        num(
          8550,
          "Employer contributions count toward the limit: $9,750 - $1,200 = $8,550. Thibault's $1,000 catch-up must go into his own HSA; the rest may be divided between them as they agree.",
        ),
      ],
      [
        cell("Linnet: deductible contribution to a traditional IRA"),
        num(
          0,
          "Linnet is an active participant, so the $129,000 to $149,000 phase-out applies to her. Joint MAGI of $247,000 is above it, and no deduction is allowed. The $242,000 to $252,000 range is for a spouse who is not an active participant.",
        ),
      ],
      [
        cell("Thibault: maximum Roth IRA contribution"),
        num(
          4300,
          "Thibault's limit is $7,500 + $1,100 = $8,600. MAGI of $247,000 is $5,000 into the $10,000 range, so half is lost: $8,600 - $8,600 × $5,000 ÷ $10,000 = $4,300. Starting from $7,500 gives $3,750.",
        ),
      ],
      [
        cell("Reduction in modified AGI needed for each spouse to make the full Roth IRA contribution"),
        num(5000, "The full contribution is allowed if MAGI is not over $242,000: $247,000 - $242,000 = $5,000."),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Which change in elections would by itself let each spouse make the full Roth IRA contribution for 2026?"),
        pick(
          [
            "Thibault elects to make his $5,000 of designated Roth regular deferrals pretax",
            "Linnet raises her pretax 401(k) deferrals by $5,000",
            "Thibault elects to make $5,000 of his catch-up contributions pretax instead of Roth",
            "Each spouse makes a $5,000 deductible contribution to a traditional IRA, lowering MAGI to $237,000",
          ],
          "Thibault elects to make his $5,000 of designated Roth regular deferrals pretax",
          "Moving $5,000 of his regular deferrals from Roth to pretax lowers AGI and MAGI by $5,000, to $242,000. His catch-up must stay Roth because his 2025 wages exceeded $150,000; Linnet already defers the maximum; and neither spouse can deduct a traditional IRA contribution at this income.",
        ),
      ],
      [
        cell("If Thibault were 64 at the end of 2026, his maximum total elective deferrals would be:"),
        pick(["$24,500", "$32,500", "$35,750", "$36,850"], "$32,500", "The higher catch-up applies only to ages 60 through 63. At 64 he returns to the age-50 catch-up: $24,500 + $8,000 = $32,500."),
      ],
      [
        cell("If the couple's MAGI cannot be lowered, how could each spouse still fund a Roth IRA for 2026 with $8,600?"),
        pick(
          [
            "Contribute $4,300 to a Roth IRA and $4,300 to a deductible traditional IRA, then combine the accounts",
            "Roll $8,600 from their daughter's 529 plan into each spouse's Roth IRA, free of the income limit",
            "Contribute anyway, because the Roth income limits do not apply after age 50",
            "Make a nondeductible traditional IRA contribution of $8,600 and convert it to a Roth IRA",
          ],
          "Make a nondeductible traditional IRA contribution of $8,600 and convert it to a Roth IRA",
          "Anyone under the contribution limits may make a nondeductible traditional IRA contribution, and conversions to a Roth IRA have no income limit. Because neither spouse has other traditional, SEP or SIMPLE IRA balances, the conversion is almost entirely tax-free under the pro rata rule. A 529 plan may be rolled into a Roth IRA only for its own beneficiary, the daughter, not for the parents.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00065: a C corporation's NOL and capital loss carryovers ---- */

const lossCarryovers: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00065",
  title: "C corporation losses: the 80% limit on an NOL and a capital loss carried back and forward",
  blueprint: "II-A-1",
  skill: "Application",
  reference: "/tcp/entity-tax-compliance/c-corporations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "history",
      "Prior Return Data",
      p("**Mainwaring Stoneworks Corp.**\n**Summary of federal income tax returns, Form 1120 (calendar year)**"),
      table(
        ["Year", "Taxable income (loss)", "Net capital gain included", "Notes"],
        [
          ["2021", "$210,000", "$16,000", "Tax paid at 21%"],
          ["2022", "$95,000", "$0", "No capital asset sales"],
          ["2023", "($520,000)", "$12,000", "NOL from the loss of the Craigwell quarry contract"],
        ],
        { widths: [70, 160, 160, null], align: ["left", "right", "right", "left"] },
      ),
      p("The corporation had no NOLs or capital losses before 2023."),
    ),
    exhibit(
      "results",
      "Results for 2024 to 2026",
      p("**Results before any NOL deduction or capital loss carryover**"),
      table(
        ["", "2024", "2025", "2026 (projected)"],
        [
          ["Taxable income from operations", "$180,000", "$210,000", "$300,000"],
          ["Net capital gain (loss) for the year", "(50,000)", "14,000", "9,000"],
          ["Dividends paid to shareholders", "0", "40,000", "60,000"],
        ],
        { widths: [null, 120, 120, 140], align: ["left", "right", "right", "right"] },
      ),
      p("The 2024 capital loss came from selling the corporation's shares of Penfold Aggregates, an unrelated public company. The 2025 and 2026 gains are from sales of other stock held as an investment. The corporation is not a farming business or an insurance company and has no other carryovers."),
    ),
    exhibit(
      "email",
      "Email from Controller",
      fields(
        ["From:", "Controller, Mainwaring Stoneworks Corp."],
        ["To:", "Tax senior"],
        ["Sent:", "December 1, 2026"],
        ["Subject:", "Carryover schedule"],
      ),
      p("Our former preparer never gave us a carryover schedule, and we need one before you start the 2026 return. Please rebuild the NOL and capital loss carryovers from 2024 on, assuming every carryback and carryover was handled correctly on the 2024 and 2025 returns. We also want to know what will be left for 2027, and why the 2023 loss was not carried back to get a refund of our 2021 tax."),
    ),
  ],
  body: [
    p(
      "Mainwaring Stoneworks Corp. is a calendar-year C corporation. You are a tax senior at the firm that will prepare its 2026 return. Use the exhibits above. The corporation's tax rate is 21%.",
    ),
    p("**Part 1.** For each item in column A, enter the amount in column B."),
    ul("Enter whole numbers.", "If an amount is zero, enter 0."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("2024 net capital loss carried back to 2021"),
        num(
          16000,
          "A corporation's net capital loss is carried back three years, earliest first, and may offset only capital gain net income. 2021 had $16,000, so $16,000 is used there. 2022 had none.",
        ),
      ],
      [
        cell("2024 net capital loss carried forward to 2025"),
        num(
          34000,
          "Nothing can go to 2023: the carryback may not create or increase an NOL in the carryback year, and 2023 was a loss year. $50,000 - $16,000 = $34,000 is carried forward. Using 2023's $12,000 of gain would leave $22,000.",
        ),
      ],
      [
        cell("2024 NOL deduction"),
        num(
          144000,
          "An NOL arising after 2017 may offset only 80% of taxable income computed without the NOL deduction: 80% × $180,000 = $144,000. The net capital loss is not deductible against ordinary income, so it does not reduce the $180,000. Deducting the NOL in full would give $180,000.",
        ),
      ],
      [
        cell("2025 taxable income"),
        num(
          42000,
          "The $34,000 capital loss carryover offsets the $14,000 gain, leaving taxable income before the NOL of $210,000. The NOL deduction is limited to 80% × $210,000 = $168,000, so taxable income is $42,000. Dividends paid are not deductible.",
        ),
      ],
      [
        cell("2026 NOL deduction (projected)"),
        num(
          208000,
          "The NOL left is $520,000 - $144,000 - $168,000 = $208,000. The 80% limit is 80% × $300,000 = $240,000 (the remaining $20,000 capital loss carryover offsets the $9,000 gain), so the whole $208,000 is deducted. Entering the $240,000 limit overstates the deduction.",
        ),
      ],
      [
        cell("2026 taxable income (projected)"),
        num(92000, "$300,000 - $208,000 = $92,000. Tax at 21% is $19,320."),
      ],
      [
        cell("NOL carried forward to 2027"),
        num(0, "The 2023 NOL is used up in 2026: $208,000 available, $208,000 deducted."),
      ],
      [
        cell("Capital loss carried forward to 2027"),
        num(11000, "$34,000 - $14,000 used in 2025 - $9,000 used in 2026 = $11,000."),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("What is the last year to which the unused 2024 capital loss may be carried?"),
        pick(
          ["2027", "2028", "2029", "2031", "It may be carried forward until used"],
          "2029",
          "A corporation carries a net capital loss back three years and forward five, so a 2024 loss may be used through 2029, as a short-term capital loss. The unlimited carryforward is for individuals' capital losses and for NOLs arising after 2017.",
        ),
      ],
      [
        cell("Why could none of the 2024 capital loss be carried back to 2023, which included $12,000 of net capital gain?"),
        pick(
          [
            "A capital loss may be carried back only to years in which tax was paid at 21%",
            "Losses must be carried back to the earliest year first, and the loss was used up in 2021 and 2022",
            "Carrying the loss back to 2023 would increase the net operating loss for that year",
            "The corporation elected to waive the carryback period for its 2023 NOL",
          ],
          "Carrying the loss back to 2023 would increase the net operating loss for that year",
          "A capital loss carryback is allowed only to the extent it does not cause or increase an NOL in the carryback year. 2023 had a $520,000 NOL, so its $12,000 of gain could not absorb any of the loss. The loss was not used up earlier: 2021 absorbed $16,000 and 2022 none. No election is involved: a 2023 NOL has no carryback period to waive, and the limit on capital loss carrybacks applies automatically.",
        ),
      ],
      [
        cell("Why was the 2023 NOL not carried back to 2021?"),
        pick(
          [
            "The carryback was allowed but would have been limited to 80% of 2021 taxable income",
            "The corporation would have had to elect the carryback on a timely filed 2023 return, and it did not",
            "An NOL may be carried back only to a year that had no capital gain net income",
            "An NOL arising after 2020 may only be carried forward, except farming and certain insurance losses",
          ],
          "An NOL arising after 2020 may only be carried forward, except farming and certain insurance losses",
          "Since the 2017 tax act, NOLs are carried forward indefinitely and not back, except farming losses (two years) and certain insurance company losses. The five-year carryback of the CARES Act applied only to losses of 2018 through 2020.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00066: sale of a partnership interest, mandatory §743(b) ---- */

const interestSale: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00066",
  title: "Sale of an LLC interest: §751 ordinary income and a mandatory §743(b) adjustment for a substantial built-in loss",
  blueprint: "II-C-4",
  skill: "Application",
  reference: "/tcp/entity-tax-compliance/partnerships",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "balance",
      "Balance Sheet at June 30, 2026",
      p("**Tolliver Outfitters LLC**\n**Assets at the close of business on June 30, 2026**"),
      table(
        ["Asset", "Adjusted tax basis", "Fair market value"],
        [
          ["Cash", "$120,000", "$120,000"],
          ["Accounts receivable", "80,000", "80,000"],
          ["Inventory", "200,000", "320,000"],
          ["Store building (placed in service 2019)", "1,400,000", "900,000"],
          ["Land under the store", "300,000", "260,000"],
          ["**Total**", "**$2,100,000**", "**$1,680,000**"],
        ],
        { widths: [null, 160, 160], align: MONEY3 },
      ),
      p("The only liability is a $600,000 mortgage on the store, shared by the members in proportion to their interests. Tolliver is a calendar-year LLC classified as a partnership and uses the accrual method. It has never made a section 754 election."),
    ),
    exhibit(
      "sale",
      "Sale Terms and Income",
      p("**Summary of the purchase agreement**"),
      ul(
        "Seller: Ruairi Kilbride, a member since 2014, who owns a 25% interest in capital, profits and losses.",
        "Buyer: Esme Zorrilla, who is not related to Ruairi or to any other member.",
        "Closing: at the close of business on June 30, 2026. Price: $270,000 in cash. Esme also takes over Ruairi's share of the mortgage.",
        "The operating agreement allocates income for the year of a transfer by closing the books at the transfer date.",
      ),
      p("**Ordinary business income of Tolliver for 2026**"),
      table(
        ["Period", "Amount"],
        [
          ["January 1 to June 30 (books closed at June 30)", "$180,000"],
          ["July 1 to December 31 (projected)", "340,000"],
          ["**Full year (projected)**", "**$520,000**"],
        ],
        { widths: [null, 150], align: MONEY2 },
      ),
    ),
    exhibit(
      "basis",
      "Seller's Basis Record",
      p("**Ruairi Kilbride: basis in his Tolliver interest**"),
      table(
        ["Item", "Amount"],
        [
          ["Outside basis at January 1, 2026, including his $150,000 share of the mortgage", "$480,000"],
          ["Distributions to Ruairi in 2026", "0"],
          ["Ruairi's tax capital account at January 1, 2026", "330,000"],
        ],
        { widths: [null, 150], align: MONEY2 },
      ),
      p("Ruairi is in the 35% bracket. He has no other capital gains or losses in 2026."),
    ),
  ],
  body: [
    p(
      "Ruairi Kilbride sold his 25% interest in Tolliver Outfitters LLC to Esme Zorrilla. You prepare Tolliver's Form 1065 and have been asked to work out the results for the seller and the buyer. Use the exhibits above.",
    ),
    p("**Part 1.** For each item in column A, enter the amount in column B."),
    ul(
      "Enter whole numbers.",
      "Enter a loss or a downward basis adjustment as a negative number, using a leading minus sign.",
      "If an amount is zero, enter 0.",
    ),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Ruairi's share of Tolliver's 2026 ordinary business income"),
        num(
          45000,
          "With the books closed at the sale, Ruairi is allocated 25% of the income to June 30: 25% × $180,000 = $45,000. Taking 25% of the full year's $520,000 would give him income earned after he left.",
        ),
      ],
      [
        cell("Ruairi's outside basis just before the sale"),
        num(525000, "$480,000 + $45,000 of income allocated to him for 2026 = $525,000. It still includes his $150,000 share of the mortgage."),
      ],
      [
        cell("Ruairi's amount realized"),
        num(420000, "Cash of $270,000 plus relief from his 25% share of the $600,000 mortgage, $150,000: $420,000."),
      ],
      [
        cell("Ruairi's ordinary income under §751"),
        num(
          30000,
          "Ordinary income is his share of the gain if Tolliver sold its hot assets at value. Inventory: 25% × ($320,000 - $200,000) = $30,000. The receivables of an accrual-method business have basis equal to value, so they add nothing.",
        ),
      ],
      [
        cell("Ruairi's capital gain (loss)"),
        num(
          -135000,
          "Total loss is $420,000 - $525,000 = -$105,000. Of that, $30,000 is ordinary income, so the capital loss is -$105,000 - $30,000 = -$135,000, long-term because he held the interest since 2014.",
        ),
      ],
      [
        cell("Esme's outside basis at purchase"),
        num(420000, "Cash of $270,000 plus her assumed $150,000 share of the mortgage = $420,000."),
      ],
      [
        cell("Total §743(b) adjustment for Esme"),
        num(
          -105000,
          "Esme's outside basis of $420,000 less her share of Tolliver's inside basis, 25% × $2,100,000 = $525,000, gives -$105,000. The adjustment is mandatory because Tolliver has a substantial built-in loss.",
        ),
      ],
      [
        cell("Part of Esme's §743(b) adjustment allocated to inventory"),
        num(
          30000,
          "The adjustment is allocated first between ordinary income property and capital and §1231 property, based on Esme's share of the gain or loss on a sale of each at value. Inventory: 25% × $120,000 = $30,000. The cash and receivables get none. The capital class gets -$105,000 - $30,000 = -$135,000.",
        ),
      ],
      [
        cell("Part of Esme's §743(b) adjustment allocated to the store building"),
        num(
          -125000,
          "Within the capital class, the building's share of the loss is 25% × ($900,000 - $1,400,000) = -$125,000, and the land's is 25% × ($260,000 - $300,000) = -$10,000. Together, -$135,000.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Why must Tolliver adjust the basis of its property for Esme even though it has no section 754 election?"),
        pick(
          [
            "Its adjusted basis in its property exceeds the property's value by more than $250,000",
            "Esme has made a section 732(d) election for the interest she bought",
            "A basis adjustment is required whenever an interest sells for less than the seller's outside basis",
            "Its inventory is substantially appreciated, so section 751 requires the adjustment",
          ],
          "Its adjusted basis in its property exceeds the property's value by more than $250,000",
          "A §743(b) adjustment is mandatory when the partnership has a substantial built-in loss at the transfer: its basis of $2,100,000 exceeds value of $1,680,000 by $420,000, more than $250,000. A loss on the sale alone does not trigger it, and §751 governs the seller's character, not the buyer's basis.",
        ),
      ],
      [
        cell("If Tolliver sold the store building in 2027 for $900,000, what would Esme report from that sale? Ignore depreciation after June 30, 2026."),
        pick(
          [
            "A loss of $125,000, her 25% share of Tolliver's $500,000 loss on the building",
            "A loss of $250,000, her share of the loss plus her negative basis adjustment for the building",
            "No loss, because her -$125,000 adjustment for the building offsets her share of the loss",
            "A gain of $125,000, because her negative adjustment exceeds her share of the partnership's loss",
          ],
          "No loss, because her -$125,000 adjustment for the building offsets her share of the loss",
          "Tolliver's loss is $900,000 - $1,400,000 = -$500,000, and Esme's 25% share is -$125,000. Her negative adjustment for the building is used up against it, so she reports no loss. This is the point of the rule: a buyer may not deduct a loss that arose before she bought in.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00067: a complex trust with rental property ---------------- */

const rentalTrust: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00067",
  title: "Trust income and deductions: depreciation apportioned to a beneficiary, DNI and a distribution of stock",
  blueprint: "II-D-2",
  skill: "Application",
  reference: "/tcp/entity-tax-compliance/trusts",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "instrument",
      "Trust Instrument Excerpts",
      p("**Rushworth Family Trust**\n**Agreement dated April 2, 2011 (excerpts)**"),
      p("**Article 4. Distributions.** The Trustee may distribute to Henrietta Rushworth so much of the net income and principal as the Trustee in its discretion thinks fit. Income not distributed is added to principal at the end of each year."),
      p("**Article 5. Receipts and charges.** Gains from the sale or exchange of trust property are principal. The Trustee's annual fee is charged one-half to income and one-half to principal. All expenses of operating rental property, other than depreciation, are charged to income. Income taxes payable by the trust are charged to principal."),
      p("**Article 6. Depreciation.** The Trustee shall not set aside any part of income as a reserve for depreciation."),
      p("**Article 9. Trustee.** Winslade Trust Company is appointed Trustee."),
    ),
    exhibit(
      "ledger",
      "2026 Trust Accounting",
      p("**Rushworth Family Trust: receipts, disbursements and distributions for 2026**"),
      table(
        ["Item", "Amount"],
        [
          ["Rents from the Kesteven Street apartments", "$96,000"],
          ["Operating expenses of the apartments (repairs, insurance, property tax, management)", "32,000"],
          ["Depreciation on the apartment building (tax)", "20,000"],
          ["Taxable interest", "12,000"],
          ["Interest on state and municipal bonds", "12,000"],
          ["Trustee's fee", "8,000"],
          ["Long-term capital gain on sales of stock", "30,000"],
          ["Estimated federal income tax paid by the trust", "6,000"],
        ],
        { widths: [null, 140], align: MONEY2 },
      ),
      p("**Distributions to Henrietta in 2026**"),
      ul(
        "Cash of $42,000, charged to income.",
        "On December 1, 100 shares of Murchison Instruments stock, charged to principal. The trust's basis in the shares was $12,000, and their value on December 1 was $30,000. The Trustee will not elect under section 643(e)(3) to recognize gain on the distribution.",
      ),
    ),
    exhibit(
      "notes",
      "Preparer Notes",
      p("**Notes for the 2026 Form 1041**"),
      ul(
        "The trust is a complex trust. Henrietta is its only beneficiary, and no amounts were distributed in the first 65 days of 2027.",
        "The trustee's fee is allocated to tax-exempt interest in proportion to that interest's share of the trust's income other than capital gains: rents, taxable interest and tax-exempt interest.",
        "The apartments are rented through a property manager, and the trust has net rental income. Ignore the passive activity rules and the net investment income tax.",
        "The trust is not a grantor trust. Henrietta's mother, the grantor, died in 2019.",
      ),
    ),
  ],
  body: [
    p(
      "You are preparing the 2026 Form 1041 for the Rushworth Family Trust and the Schedule K-1 for its beneficiary, Henrietta Rushworth. Use the exhibits above.",
    ),
    p("**Part 1.** For each item in column A, enter the amount in column B."),
    ul("Enter whole numbers.", "If an amount is zero, enter 0."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Fiduciary accounting income"),
        num(
          84000,
          "Rents $96,000 - operating expenses $32,000 + taxable interest $12,000 + tax-exempt interest $12,000 - one-half of the fee $4,000 = $84,000. The capital gain is principal, and because the instrument forbids a reserve, depreciation does not reduce income. Deducting it would give $64,000.",
        ),
      ],
      [
        cell("Depreciation deductible by the trust"),
        num(
          10000,
          "With no reserve, depreciation is apportioned between the trust and the beneficiary on the basis of the trust income allocable to each. Henrietta received $42,000 of the $84,000 of income, so half, $10,000, is hers and half stays with the trust.",
        ),
      ],
      [
        cell("Distributable net income (DNI)"),
        num(
          70000,
          "The fee allocated to tax-exempt interest is $8,000 × $12,000 ÷ ($96,000 + $12,000 + $12,000) = $800. DNI is net rents ($96,000 - $32,000 - $10,000) $54,000 + taxable interest $12,000 + net tax-exempt interest ($12,000 - $800) $11,200 - deductible fee ($8,000 - $800) $7,200 = $70,000. The capital gain allocated to principal is left out.",
        ),
      ],
      [
        cell("Distribution deduction"),
        num(
          45360,
          "The stock counts at the lesser of its basis and value, $12,000, so distributions total $42,000 + $12,000 = $54,000, which is less than DNI. The tax-exempt part, $11,200 × $54,000 ÷ $70,000 = $8,640, is not deductible: $54,000 - $8,640 = $45,360. Counting the stock at $30,000 gives $60,480.",
        ),
      ],
      [
        cell("Trust's taxable income"),
        num(
          43340,
          "Rents $96,000 + taxable interest $12,000 + capital gain $30,000 = $138,000, less operating expenses $32,000, the trust's depreciation $10,000, the deductible fee $7,200, the distribution deduction $45,360 and the $100 exemption for a complex trust = $43,340. Estimated tax payments are not deductible.",
        ),
      ],
      [
        cell("Tax-exempt interest Henrietta receives through the trust"),
        num(8640, "Each class of income in DNI is distributed in proportion: $11,200 × $54,000 ÷ $70,000 = $8,640. It keeps its exempt character in her hands."),
      ],
      [
        cell("Depreciation Henrietta may deduct"),
        num(10000, "Her share of the apportioned depreciation, $20,000 × $42,000 ÷ $84,000 = $10,000, is reported to her on Schedule K-1 as a directly apportioned deduction."),
      ],
      [
        cell("Henrietta's basis in the Murchison Instruments shares"),
        num(12000, "Without the section 643(e)(3) election, the beneficiary takes the trust's basis, $12,000, and the trust recognizes no gain."),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Who is taxed on the $30,000 long-term capital gain?"),
        pick(
          [
            "Henrietta, because the distributions to her exceed the gain",
            "Henrietta, to the extent of the $12,000 basis of the shares she received, and the trust on the rest",
            "Neither, because the stock distribution carries the gain out to her without tax to anyone",
            "The trust, because gains allocated to principal and not distributed are excluded from DNI",
          ],
          "The trust, because gains allocated to principal and not distributed are excluded from DNI",
          "Capital gains allocated to principal and not paid, credited or required to be distributed are excluded from DNI, so the trust pays the tax. The stock was distributed in kind at its basis, which carries out DNI but not the gain on other stock.",
        ),
      ],
      [
        cell("If the Trustee made the section 643(e)(3) election for the stock distribution, what would change?"),
        pick(
          [
            "The trust would recognize $18,000 of gain, and Henrietta's basis in the shares would be $30,000",
            "Nothing, because the election applies only to distributions of cash",
            "Henrietta would recognize $18,000 of gain on receipt, and her basis in the shares would be $30,000",
            "The trust would recognize $18,000 of gain, but Henrietta's basis in the shares would stay at $12,000",
          ],
          "The trust would recognize $18,000 of gain, and Henrietta's basis in the shares would be $30,000",
          "The election treats the distribution as a sale by the trust at value: the trust recognizes $30,000 - $12,000 = $18,000, the distribution counts at $30,000, and Henrietta's basis is $30,000. The gain is the trust's, not the beneficiary's.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00068: a formation with boot and a subsidiary liquidation --- */

const formLiquidate: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00068",
  title: "Formation and liquidation: §351 with boot and §357(c), and a §331 or §332 liquidation of a subsidiary",
  blueprint: "II-A-2",
  skill: "Application",
  reference: `${planning}/formation-and-liquidation`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "formation",
      "Formation of Tavish Fabrication",
      p("**Tavish Fabrication Inc.**\n**Transfers to the corporation on June 1, 2026, in exchange for all of its common stock**"),
      table(
        ["Transferor", "Property transferred", "Adjusted basis", "Fair market value", "Received from Tavish"],
        [
          ["Corentin Sorrell", "CNC equipment (cost $260,000, depreciation allowed $210,000)", "$50,000", "$200,000", "Stock worth $170,000 and $30,000 cash"],
          ["Agathe Inglis", "Shop building, subject to a $190,000 mortgage that Tavish assumes", "140,000", "400,000", "Stock worth $210,000"],
          ["Duquesne Holdings Inc.", "Cash", "120,000", "120,000", "Stock worth $120,000"],
        ],
        { widths: [130, null, 110, 110, 170], align: ["left", "left", "right", "right", "left"] },
      ),
      p("Agathe took out the mortgage in 2019 to expand the building, and the loan proceeds were spent on the building. Corentin used the equipment in his sole proprietorship for six years. No one else holds Tavish stock."),
    ),
    exhibit(
      "merriwether",
      "Merriwether Balance Sheet",
      p("**Merriwether Coatings Inc.**\n**Assets at November 30, 2026**"),
      table(
        ["Asset", "Adjusted basis", "Fair market value"],
        [
          ["Cash", "$220,000", "$220,000"],
          ["Inventory", "180,000", "300,000"],
          ["Equipment (all gain is §1245 recapture)", "60,000", "200,000"],
          ["Land, bought in 2012", "430,000", "280,000"],
          ["**Total**", "**$890,000**", "**$1,000,000**"],
        ],
        { widths: [null, 150, 150], align: MONEY3 },
      ),
      p("Merriwether has no liabilities. It will pay its final income tax from a separate reserve account that is not shown and is ignored here. Its stock is owned 75% by Duquesne Holdings Inc. (basis $600,000, held since 2014) and 25% by Wilhelmina Cadwallader (basis $110,000, held since 2014). Neither shareholder is related to the other."),
    ),
    exhibit(
      "memo",
      "Memo from Duquesne CFO",
      fields(
        ["To:", "Tax manager"],
        ["From:", "Chief Financial Officer, Duquesne Holdings Inc."],
        ["Date:", "December 2, 2026"],
        ["Subject:", "Winding up Merriwether"],
      ),
      p("We plan to liquidate Merriwether this month. Wilhelmina wants the equipment for her own shop. Please compare two plans:"),
      ul(
        "**Plan A.** Adopt the plan of liquidation now. Merriwether distributes the inventory, the land and $170,000 of cash to Duquesne, and the equipment and $50,000 of cash to Wilhelmina.",
        "**Plan B.** Before the plan is adopted, Duquesne buys 5% of Merriwether's stock from Wilhelmina for $50,000 in cash. Merriwether then distributes the inventory, the land and all $220,000 of cash to Duquesne, and the equipment to Wilhelmina.",
      ),
      p("We would keep the inventory and the land under either plan. Our marginal federal rate is 21%."),
    ),
  ],
  body: [
    p(
      "You are a tax manager advising Duquesne Holdings Inc. Duquesne joined in forming Tavish Fabrication Inc. earlier this year and now plans to liquidate its subsidiary, Merriwether Coatings Inc. Use the exhibits above.",
    ),
    p("**Part 1.** For each item in column A, enter the amount in column B."),
    ul("Enter whole numbers.", "If an amount is zero, enter 0."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Gain recognized by Corentin on the formation"),
        num(
          30000,
          "The transferors together own all of Tavish's stock, so §351 applies. Corentin realizes $200,000 - $50,000 = $150,000 and recognizes it to the extent of the $30,000 of cash boot.",
        ),
      ],
      [
        cell("Corentin's basis in his Tavish stock"),
        num(50000, "Basis of property $50,000 - cash received $30,000 + gain recognized $30,000 = $50,000. Taking the stock's $170,000 value as basis is wrong."),
      ],
      [
        cell("Gain recognized by Agathe on the formation"),
        num(
          50000,
          "Assumed liabilities are not boot when there is a business purpose, but under §357(c) she recognizes gain to the extent they exceed her basis: $190,000 - $140,000 = $50,000. Her stock basis is $140,000 - $190,000 + $50,000 = $0.",
        ),
      ],
      [
        cell("Tavish's basis in the shop building"),
        num(190000, "Agathe's basis of $140,000 plus the $50,000 of gain she recognized = $190,000. The value of $400,000 is not used."),
      ],
      [
        cell("Plan A: Merriwether's net recognized gain on the liquidation"),
        num(
          260000,
          "Under §336 Merriwether recognizes gain as if it sold its property at value: inventory $120,000 + equipment $140,000 = $260,000. The $150,000 loss on the land is disallowed under §336(d)(1), because the land goes to Duquesne, a related person owning more than 50%, in a distribution that is not pro rata. Allowing the loss gives $110,000.",
        ),
      ],
      [
        cell("Plan A: Duquesne's recognized gain"),
        num(
          150000,
          "Duquesne owns only 75%, so §332 does not apply and it recognizes gain under §331: property worth $300,000 + $280,000 + $170,000 = $750,000 less its stock basis of $600,000 = $150,000.",
        ),
      ],
      [
        cell("Plan B: Merriwether's net recognized gain on the liquidation"),
        num(
          140000,
          "With 80%, Duquesne liquidates Merriwether under §332, and §337 gives Merriwether no gain or loss on what it distributes to Duquesne. It still recognizes gain on property distributed to a minority shareholder: the equipment, $200,000 - $60,000 = $140,000.",
        ),
      ],
      [
        cell("Plan B: Duquesne's basis in the land"),
        num(
          430000,
          "In a §332 liquidation the parent takes the subsidiary's basis under §334(b), so the land keeps its $430,000 basis and its built-in loss. Its $280,000 value would be the basis under Plan A.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("What is the character of Corentin's recognized gain?"),
        pick(
          [
            "Long-term capital gain, because he received stock in exchange for the equipment",
            "Section 1231 gain, because the equipment was used in his business for more than a year",
            "Ordinary income, because it is depreciation recapture under §1245",
            "Unrecaptured §1250 gain, taxed at a maximum rate of 25%",
          ],
          "Ordinary income, because it is depreciation recapture under §1245",
          "Gain recognized on a §351 transfer takes the character of the property. The equipment had $210,000 of depreciation, more than the $30,000 recognized, so all of it is §1245 recapture, which is ordinary income.",
        ),
      ],
      [
        cell("If Agathe had borrowed the $190,000 against the building a week before the transfer and used the cash to pay personal debts, how much gain would she recognize?"),
        pick(
          ["$0", "$50,000", "$140,000", "$190,000", "$260,000"],
          "$190,000",
          "Under §357(b), a liability assumed with a tax avoidance purpose or no business purpose is treated as money received, so all $190,000 is boot. She recognizes the lesser of the boot and her realized gain of $400,000 - $140,000 = $260,000, or $190,000; §357(c) does not then apply.",
        ),
      ],
      [
        cell("Which plan should Duquesne adopt?"),
        pick(
          [
            "Plan B, because Merriwether recognizes $120,000 less gain and Duquesne recognizes no gain on its stock",
            "Plan A, because §331 gives Duquesne a basis in the land equal to its value",
            "Plan A, because under Plan B the $150,000 loss on the land would be disallowed to Merriwether and lost forever",
            "Plan B, because Wilhelmina's gain on the equipment is excluded under §332 when Duquesne owns at least 80% of the stock",
          ],
          "Plan B, because Merriwether recognizes $120,000 less gain and Duquesne recognizes no gain on its stock",
          "Plan B cuts Merriwether's gain from $260,000 to $140,000 and avoids Duquesne's $150,000 gain. Duquesne takes carryover bases, keeping the land's $150,000 built-in loss for a later sale. Wilhelmina's result does not change: she recognizes $140,000 either way ($28,000 on the sale and $112,000 in the liquidation under Plan B).",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00069: built-in gains and passive income of an S corporation */

const builtInGains: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00069",
  title: "S corporation planning: the built-in gains tax, excess net passive income, reasonable compensation and terminating events",
  blueprint: "III-C",
  skill: "Application",
  reference: `${planning}/tax-planning-for-s-corporations`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "appraisal",
      "Conversion Appraisal",
      p("**Blakemore Press Inc.**\n**Assets at January 1, 2023, the effective date of the S election**"),
      table(
        ["Asset", "Adjusted basis", "Fair market value"],
        [
          ["Cash", "$90,000", "$90,000"],
          ["Accounts receivable", "140,000", "140,000"],
          ["Inventory", "230,000", "260,000"],
          ["Land under the warehouse", "80,000", "200,000"],
          ["Warehouse building", "300,000", "380,000"],
          ["Delivery trucks", "95,000", "60,000"],
          ["Patent on a binding process", "40,000", "250,000"],
        ],
        { widths: [null, 150, 150], align: MONEY3 },
      ),
      p("Blakemore was a C corporation from 1998 through 2022 and uses the accrual method. All of the January 1, 2023 inventory was sold in 2023, and the 2023 return reported, and paid tax on, $30,000 of recognized built-in gain. No other built-in gain or loss was recognized in 2023 through 2025."),
    ),
    exhibit(
      "results",
      "2026 Results",
      p("**Blakemore Press Inc.: 2026 results as if it were a C corporation (no NOL or dividends received deduction)**"),
      table(
        ["Item", "Amount"],
        [
          ["Sales of printing services", "$230,000"],
          ["Rent from equipment leased with operators and maintenance supplied by Blakemore", "70,000"],
          ["Operating expenses", "(600,000)"],
          ["Rent from a building leased to a tenant on a net lease (no services)", "180,000"],
          ["Interest", "30,000"],
          ["Dividends", "40,000"],
          ["Expenses directly connected with the net-lease rent, interest and dividends", "(50,000)"],
          ["Gain on sale of the patent (price $290,000, adjusted basis $25,000)", "265,000"],
          ["Loss on sale of the delivery trucks (price $30,000, adjusted basis $50,000)", "(20,000)"],
          ["**Taxable income**", "**$145,000**"],
        ],
        { widths: [null, 140], align: MONEY2 },
      ),
      ul(
        "Gross receipts for the passive investment income rules, as computed by the controller: $870,000.",
        "Accumulated earnings and profits from the C corporation years at December 31, 2026: $310,000.",
        "Passive investment income was less than 25% of gross receipts in 2024 and 2025.",
      ),
    ),
    exhibit(
      "email",
      "Email from CEO",
      fields(
        ["From:", "Theron Blakemore, CEO"],
        ["To:", "Tax advisor"],
        ["Sent:", "December 4, 2026"],
        ["Subject:", "Warehouse, my pay and new owners"],
      ),
      p("1. We have an offer of $760,000 for the warehouse land and building, and the buyer will close in either December 2027 or January 2028. The land and building will have an adjusted basis of $340,000 at either date. We project $60,000 of taxable income for 2027 before any sale, figured as for the results we sent you."),
      p("2. I work full time running the company but took no salary in 2026. Instead the company distributed $240,000 to me. Our accumulated adjustments account was well above that."),
      p("3. For 2027 we are considering selling 10% of the shares to Sackville Partners LLC, a business partner that is taxed as a partnership, or issuing nonvoting common shares to three key employees with the same rights to distributions and liquidation proceeds as the voting shares."),
      p("Theron"),
    ),
  ],
  body: [
    p(
      "Blakemore Press Inc. is a calendar-year S corporation. Its S election took effect on January 1, 2023. You are its tax advisor. Use the exhibits above and a 21% rate for the corporate-level taxes.",
    ),
    p("**Part 1.** For each item in column A, enter the amount in column B."),
    ul("Enter whole numbers.", "If an amount is zero, enter 0."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Net unrealized built-in gain at January 1, 2023"),
        num(
          405000,
          "Net of all built-in gains and losses at conversion: inventory $30,000 + land $120,000 + building $80,000 + patent $210,000 - trucks $35,000 = $405,000. Cash and receivables have none. Ignoring the trucks' built-in loss gives $440,000.",
        ),
      ],
      [
        cell("Recognized built-in gain on the 2026 sale of the patent"),
        num(
          210000,
          "Recognized gain is $265,000, but recognized built-in gain is limited to the gain built in at January 1, 2023: $250,000 - $40,000 = $210,000. The rest arose while Blakemore was an S corporation.",
        ),
      ],
      [
        cell("2026 net recognized built-in gain"),
        num(
          145000,
          "Before the limits: patent $210,000 less the trucks' recognized built-in loss of $20,000 (the actual loss, which is less than the $35,000 built in) = $190,000. That is limited to taxable income of $145,000 and to the $405,000 - $30,000 = $375,000 of NUBIG not yet used. The smallest is $145,000.",
        ),
      ],
      [
        cell("2026 built-in gains tax"),
        num(30450, "21% × $145,000 = $30,450."),
      ],
      [
        cell("Recognized built-in gain carried to 2027 because of the taxable income limit"),
        num(45000, "$190,000 - $145,000 = $45,000 is treated as recognized built-in gain in 2027, the last year of the recognition period."),
      ],
      [
        cell("2026 excess net passive income"),
        num(
          26000,
          "Passive investment income is the net-lease rent, interest and dividends: $250,000. Equipment rent with significant services is not passive. Net passive income is $250,000 - $50,000 = $200,000. Passive income over 25% of gross receipts is $250,000 - 25% × $870,000 = $32,500. Excess net passive income is $200,000 × $32,500 ÷ $250,000 = $26,000, which is under the taxable income limit.",
        ),
      ],
      [
        cell("2026 tax on excess net passive income"),
        num(5460, "21% × $26,000 = $5,460. The tax applies because Blakemore has C corporation earnings and profits at year end."),
      ],
      [
        cell("Built-in gains tax for 2027 if the warehouse sale closes in December 2027"),
        num(
          48300,
          "Built-in gain on the land and building is $120,000 + $80,000 = $200,000, plus the $45,000 carried from 2026 = $245,000. Taxable income would be $60,000 + ($760,000 - $340,000) = $480,000, but the NUBIG left is $375,000 - $145,000 = $230,000. Net recognized built-in gain is $230,000, and the tax is 21% × $230,000 = $48,300.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("If the warehouse sale closes in January 2028 instead, how does Blakemore's built-in gains tax change?"),
        pick(
          [
            "It falls by $48,300, because no built-in gains tax is due for 2027 once the sale moves out of the year",
            "It falls by $25,200, because only the land's $120,000 of built-in gain escapes the tax",
            "It falls by $38,850, because only the $45,000 carryover is taxed in 2027 and the 2028 sale is outside the period",
            "It does not change, because gain built in at conversion is taxed whenever the property is sold, even after the period ends",
          ],
          "It falls by $38,850, because only the $45,000 carryover is taxed in 2027 and the 2028 sale is outside the period",
          "In 2027 the $45,000 carryover is still taxed, within the $60,000 of taxable income: 21% × $45,000 = $9,450. A sale after December 31, 2027 is outside the recognition period. The saving is $48,300 - $9,450 = $38,850.",
        ),
      ],
      [
        cell("What is the main tax risk of Theron's taking no salary and $240,000 of distributions in 2026?"),
        pick(
          [
            "The distributions are self-employment income that Theron must report on Schedule SE",
            "Blakemore's S election terminates because the distributions were not matched by a salary",
            "The distributions are taxable dividends because Blakemore has accumulated earnings and profits from C corporation years",
            "The IRS may treat part of the distributions as wages for his services, subject to employment taxes",
          ],
          "The IRS may treat part of the distributions as wages for his services, subject to employment taxes",
          "A shareholder-employee who provides substantial services must be paid reasonable compensation. The IRS can recharacterize distributions as wages subject to FICA and withholding. Distributions are paid first out of the accumulated adjustments account, which here exceeded $240,000, so they are not dividends; and S corporation income is not self-employment income.",
        ),
      ],
      [
        cell("Which of Theron's proposals for 2027 would terminate the S election?"),
        pick(
          [
            "The issue of nonvoting common shares to the employees",
            "The sale of 10% of the shares to Sackville Partners LLC",
            "Both, because each would change ownership by more than 5%",
            "Neither, because there would still be fewer than 100 shareholders",
          ],
          "The sale of 10% of the shares to Sackville Partners LLC",
          "A partnership is not an eligible shareholder, so a sale to Sackville would terminate the election on that day. Shares that differ only in voting rights do not create a second class of stock, so the nonvoting shares are allowed.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00070: review of a memo on three property transactions ----- */

const propertyMemo: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00070",
  title: "Review of a draft memo: a like-kind exchange with boot and mortgages, an involuntary conversion and a home with nonqualified use",
  blueprint: "IV-A",
  skill: "Analysis",
  reference: "/tcp/property-transactions/nontaxable-disposition-of-assets",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "exchange",
      "Exchange Closing Summary",
      p("**Exchange of real property, closed June 12, 2026**\n**Iolanthe Merrick and Craddock Retail Holdings LLC (unrelated)**"),
      table(
        ["", "Given up by Iolanthe", "Received by Iolanthe"],
        [
          ["Property", "Duplex on Arden Road, held for rent", "Retail building on Bellhouse Street, to be held for rent"],
          ["Fair market value", "$640,000", "$560,000"],
          ["Mortgage on the property, assumed by the other party", "$250,000", "$200,000"],
          ["Other property", "None", "$10,000 cash and a delivery van worth $20,000"],
        ],
        { widths: [null, 220, 240] },
      ),
      p("Iolanthe bought the duplex in 2012 for $500,000 and claimed $190,000 of straight-line depreciation on it, leaving an adjusted basis of $310,000. All closing costs were paid by Craddock. The retail building is leased to a bakery for $4,000 a month."),
    ),
    exhibit(
      "fire",
      "Warehouse Fire File",
      ul(
        "Iolanthe's warehouse on Quay Street, which she used in her wholesale flooring business, was destroyed by fire on August 22, 2026. Its adjusted basis was $180,000.",
        "Her insurer paid $450,000 on October 9, 2026.",
        "On March 3, 2027, she bought a replacement warehouse for her flooring business on Dockside Avenue for $520,000, paying the balance with a bank loan.",
        "She files on the calendar year. The fire was not a condemnation or a threat of condemnation.",
      ),
    ),
    exhibit(
      "home",
      "House Sale Notes",
      p("**Linden Cove house: ownership and use**"),
      table(
        ["Period", "Use"],
        [
          ["January 2017 to December 2021", "Vacation home; never rented and never depreciated"],
          ["January 2022 to December 2026", "Iolanthe's principal residence"],
        ],
        { widths: [260, null] },
      ),
      p("Iolanthe sold the house on December 15, 2026 for $920,000. Her basis, including improvements, was $520,000, so her gain is $400,000. She has not excluded gain on any other home sale. She files as single."),
    ),
  ],
  body: [
    p(
      "Iolanthe Merrick had three property transactions in 2026. A staff accountant at Coldharbour & Ellerby CPAs drafted the memo below to explain their tax effects, and the engagement manager has asked you to review it against the exhibits before it is sent.",
    ),
    p(REVISE),
    review(
      "memo",
      rfields(
        ["To:", "Iolanthe Merrick"],
        ["From:", "Coldharbour & Ellerby CPAs"],
        ["Date:", "December 18, 2026"],
        ["Subject:", "Your 2026 property transactions (DRAFT)"],
      ),
      rp("You asked how your three property transactions this year will be taxed. Our comments follow."),
      rp(
        "**Exchange of the duplex.** The duplex and the retail building are both real property held for investment or rental, so the exchange qualifies under section 1031. ",
        segment(
          "realized",
          "You realized a gain of $330,000 on the exchange",
          [
            "You realized a gain of $280,000 on the exchange",
            "You realized a gain of $250,000 on the exchange",
            "You realized a gain of $380,000 on the exchange",
          ],
          "original",
          "Amount realized is the building $560,000 + cash $10,000 + van $20,000 + the $250,000 mortgage taken over by Craddock - the $200,000 mortgage Iolanthe took on = $640,000; less basis of $310,000 = $330,000. $280,000 leaves out the mortgages, and $250,000 is the gain deferred.",
        ),
        " ",
        segment(
          "recognized",
          "and must recognize $30,000 of it, the cash and the van you received.",
          [
            "and must recognize $280,000 of it, because being relieved of the $250,000 mortgage counts as cash, and the new mortgage is disregarded.",
            "and recognizes none of it, because the van is also used in a business and so is like-kind property along with the building.",
            "and must recognize $80,000 of it: the cash, the van and the $50,000 by which the mortgage you gave up exceeds the one you took on.",
          ],
          "and must recognize $80,000 of it: the cash, the van and the $50,000 by which the mortgage you gave up exceeds the one you took on.",
          "Liabilities given up and taken on are netted, and the net relief of $250,000 - $200,000 = $50,000 is boot. With the $10,000 of cash and the $20,000 van, boot is $80,000, which is less than the $330,000 realized. Since 2018 only real property can be like-kind, so the van is boot.",
        ),
        " ",
        segment(
          "character",
          "That gain is ordinary income under the depreciation recapture rules of section 1245.",
          [
            "That gain is ordinary income up to the $190,000 of depreciation you claimed on the duplex, under the recapture rules of section 1250.",
            "That gain is long-term capital gain taxed at 15% or 20%, because you held the duplex for more than one year before the exchange.",
            "That gain is unrecaptured section 1250 gain, taxed at no more than 25%, because it does not exceed the $190,000 of depreciation.",
          ],
          "That gain is unrecaptured section 1250 gain, taxed at no more than 25%, because it does not exceed the $190,000 of depreciation.",
          "A building is section 1250 property, and straight-line depreciation produces no ordinary recapture. Gain up to the depreciation taken is unrecaptured section 1250 gain, a long-term gain taxed at no more than 25%. All $80,000 falls within the $190,000 of depreciation.",
        ),
      ),
      rp(
        segment(
          "basis-building",
          "Your basis in the retail building is $560,000, its fair market value,",
          [
            "Your basis in the retail building is $230,000, the old basis less all of the boot,",
            "Your basis in the retail building is $310,000, its value less the deferred gain,",
            "Your basis in the retail building is $390,000, the old basis plus the gain recognized,",
          ],
          "Your basis in the retail building is $310,000, its value less the deferred gain,",
          "Basis is $560,000 - $250,000 of deferred gain = $310,000. Built up: old basis $310,000 + gain $80,000 + mortgage taken on $200,000 - mortgage given up $250,000 - cash $10,000 - van $20,000 = $310,000.",
        ),
        " and your basis in the van is $20,000, its fair market value when you received it. ",
        segment(
          "related",
          "Because Craddock is unrelated to you, you must also keep the retail building for at least two years, or the deferred gain will be taxed.",
          [
            "Because Craddock is unrelated to you, you must also keep the retail building for at least one year, or the deferred gain will be taxed.",
            "Because Craddock is unrelated to you, Craddock must also keep the duplex for at least two years, or your deferred gain will be taxed.",
          ],
          "delete",
          "The two-year holding rule of section 1031(f) applies only to exchanges between related persons. Craddock is unrelated, so no holding period is required, and each alternative states a rule that does not exist. The sentence should be removed.",
        ),
      ),
      rp(
        "**Warehouse fire.** ",
        segment(
          "ic-gain",
          "Because you reinvested all $450,000 of the insurance proceeds in a replacement warehouse costing $520,000, you may elect to recognize none of your $270,000 gain under section 1033.",
          [
            "Because you reinvested all $450,000 of the insurance proceeds in a replacement warehouse costing $520,000, you must still recognize $270,000 of gain, as the fire was not a condemnation.",
            "Because you reinvested all $450,000 of the insurance proceeds in a replacement warehouse costing $520,000, you must recognize $70,000, the excess of its cost over the proceeds.",
          ],
          "original",
          "Realized gain is $450,000 - $180,000 = $270,000. Section 1033 applies to destruction by fire as well as to condemnation. Gain is recognized only to the extent the proceeds exceed the cost of the replacement, and the full $450,000 was reinvested, so none is recognized.",
        ),
        " ",
        segment(
          "ic-basis",
          "Your basis in the new warehouse will be $520,000, its cost.",
          [
            "Your basis in the new warehouse will be $450,000, the amount of the insurance proceeds you received.",
            "Your basis in the new warehouse will be $250,000, its cost less the gain that was not recognized.",
            "Your basis in the new warehouse will be $180,000, carried over from the warehouse that was destroyed.",
          ],
          "Your basis in the new warehouse will be $250,000, its cost less the gain that was not recognized.",
          "The replacement's basis is its cost reduced by the gain not recognized: $520,000 - $270,000 = $250,000. This is the same as the old basis of $180,000 plus the $70,000 of additional money invested.",
        ),
        " ",
        segment(
          "ic-period",
          "To qualify, the replacement had to be like-kind real property bought by December 31, 2029, three years after the end of the year of the fire.",
          [
            "To qualify, the replacement had to be similar or related in service or use and bought by August 22, 2028, two years after the date on which the fire occurred.",
            "To qualify, the replacement had to be similar or related in service or use and bought by December 31, 2028, two years after the end of the year of the gain.",
            "To qualify, the replacement had to be like-kind real property bought by October 9, 2028, two years after the date your insurer paid the proceeds of the claim.",
          ],
          "To qualify, the replacement had to be similar or related in service or use and bought by December 31, 2028, two years after the end of the year of the gain.",
          "For property destroyed by fire, the replacement must be similar or related in service or use: for an owner-user, a warehouse used in the same way qualifies. The period ends two years after the close of the first year in which any gain is realized, 2026, so December 31, 2028. The like-kind standard and the three-year period apply only to condemned business or investment real property.",
        ),
      ),
      rp(
        "**Sale of the Linden Cove house.** ",
        segment(
          "home-exclusion",
          "Because you owned the house and lived in it as your main home for at least two of the five years before the sale, you may exclude the full $250,000, and only $150,000 of the gain is taxable.",
          [
            "Although you meet the ownership and use tests, the five years of vacation use before 2022 are nonqualified use, so you may exclude only $200,000, and $200,000 of the gain is taxable.",
            "Because you used the house as a vacation home for five of the ten years you owned it, the exclusion is not available, and the whole $400,000 gain is taxable.",
            "Because the house was your main home for the full five years before the sale, you may exclude all $400,000 of the gain, and none of it is taxable.",
          ],
          "Although you meet the ownership and use tests, the five years of vacation use before 2022 are nonqualified use, so you may exclude only $200,000, and $200,000 of the gain is taxable.",
          "She meets the two-year tests, but gain allocated to periods of nonqualified use after 2008 is not excludable. Five of ten years were vacation use: $400,000 × 5 ÷ 10 = $200,000 is taxable as long-term capital gain. The other $200,000 is within the $250,000 limit and is excluded.",
        ),
        " ",
        segment(
          "home-recapture",
          "We will also report $60,000 of depreciation recapture on the house for the years it was a vacation home.",
          [
            "We will also report $30,000 of depreciation recapture on the house for the years it was a vacation home.",
            "We will also report the depreciation recapture on the house as section 1245 ordinary income.",
          ],
          "delete",
          "A vacation home that was never rented is personal-use property, and no depreciation was allowed or claimed on it, so there is nothing to recapture. Every version of the sentence is wrong, and it should be removed.",
        ),
      ),
      rp("Please call us if you have questions."),
    ),
  ],
};

export const simulations: TbsQuestion[] = [
  workerDeductions,
  bunchingGifts,
  giftReturn,
  retirementLimits,
  lossCarryovers,
  interestSale,
  rentalTrust,
  formLiquidate,
  builtInGains,
  propertyMemo,
];
