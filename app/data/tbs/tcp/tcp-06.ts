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

/**
 * TCP Areas I to IV: a vacation home rented part of the year, material
 * participation and real estate professionals, S corporation debt basis,
 * partnership elections, types of trusts, exempt organizations, the
 * accumulated earnings and personal holding company taxes, partnership
 * allocations and payments to a service partner, §1244 and worthless stock,
 * and related party loans and sales. Written for this project, under the law
 * in force for 2026.
 */
const passive = "/tcp/passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations";
const compliance = "/tcp/entity-tax-compliance";
const planning = "/tcp/entity-tax-planning";
const property = "/tcp/property-transactions";

const MONEY2: ("left" | "right")[] = ["left", "right"];

const REVIEW_INSTRUCTIONS =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-TCP-00051: a vacation home rented part of the year ------------- */

const homeTreatment = picker([
  "Rented fewer than 15 days: the rent is excluded from gross income, no rental expenses are deductible, and the interest and taxes remain itemized deductions",
  "Used as a residence and rented 15 days or more: rental expenses are deductible only up to the rental income, and the excess carries forward",
  "Not used as a residence: the rental share of the expenses is deductible in full, and a loss is subject to the passive activity rules",
  "Personal-use property: the rent is taxable, but no rental expenses are deductible",
]);

const vacationHome: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00051",
  title: "Vacation home rented part of the year: the residence test, allocating expenses and the deduction limit",
  blueprint: "I-A",
  skill: "Application",
  reference: passive,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "use",
      "Cabin Use Summary",
      p("**Loonwater Lake cabin, 2026**\n**Summary of days, prepared from the booking calendar and the owners' notes**"),
      table(
        ["Use during 2026", "Days"],
        [
          ["Rented at a fair rental to unrelated guests (38 bookings through Lakeside Stays)", "160"],
          ["Used by Bastian, Lena and their children", "28"],
          ["Used by Lena's sister, Margit, and her family, who paid nothing", "12"],
          ["Bastian at the cabin working full time repairing the deck and dock (rotted boards and loose railings); no one else stayed", "6"],
          ["Vacant", "159"],
          ["**Total**", "**365**"],
        ],
        { widths: [null, 90], align: MONEY2 },
      ),
      p("Guests stayed an average of 4.2 nights. The nightly rate is the going rate for comparable cabins on the lake. Lakeside Stays collects its service fee from the guests, so the Marquardts received all of the $22,000 of rent paid for 2026."),
    ),
    exhibit(
      "expenses",
      "Cabin Expenses for 2026",
      p("**Loonwater Lake cabin: expenses for the whole year, before any allocation**"),
      table(
        ["Expense", "Amount ($)"],
        [
          ["Mortgage interest (Form 1098; the loan was used to buy the cabin and is secured by it)", "10,000"],
          ["Real estate taxes", "5,000"],
          ["Utilities", "4,500"],
          ["Insurance", "2,100"],
          ["Repairs and maintenance, including lumber for the deck", "3,400"],
          ["Depreciation for a full year of rental use (building cost $343,750, straight-line over 27.5 years)", "12,500"],
        ],
        { widths: [null, 120], align: MONEY2 },
      ),
      p("The Marquardts bought the cabin in 2019 for $412,500, of which $68,750 was for the land. A realtor recently estimated its value at about $560,000."),
    ),
    exhibit(
      "email",
      "Email from Lena Marquardt",
      fields(
        ["From:", "Lena Marquardt"],
        ["To:", "Tax senior"],
        ["Sent:", "January 19, 2027"],
        ["Subject:", "The cabin"],
      ),
      p("We started renting out the cabin in 2023, and until this year the rent covered all of the rental expenses, so nothing is carried over from earlier years. A friend told me we can deduct up to $25,000 of rental losses because we approve every booking ourselves. Is that right for the cabin?"),
      p("For the rest of the return: we will itemize again. The balance of our home mortgage is $310,000 and the cabin mortgage is $205,000; both loans were used to buy the homes that secure them. We paid $9,600 of state income tax and $6,200 of property tax on our home. Our modified AGI will be about $214,000, and you told us the 2026 limit on the deduction for state and local taxes is $40,400 for anyone with modified AGI under $505,000."),
      p("Lena"),
    ),
  ],
  body: [
    p("Bastian and Lena Marquardt, who file a joint return, own a cabin on Loonwater Lake that they use themselves and rent to vacationers. You are the tax senior preparing their 2026 return, and you are working on the cabin. Use the exhibits above."),
    p("Allocate every expense of the cabin, including mortgage interest and real estate taxes, between rental and personal use by the ratio of the days rented at a fair rental to the total days the cabin was rented at a fair rental or used personally."),
    p("**Part 1.** For each item in column A, enter the number described in column B. Enter whole numbers, and enter the percentage without the percent sign: for 75%, enter 75."),
    grid("days", [560, 250], [
      [head("Item"), head("Answer")],
      [
        cell("Days of personal use of the cabin in 2026"),
        num(
          40,
          "Personal use includes every day the owners or a member of their family use the home, whatever they pay, so Margit's days count: 28 + 12 = 40. The 6 days Bastian spent working full time repairing the deck and dock are not personal use, and vacant days are not use of any kind.",
        ),
      ],
      [
        cell("Percentage of the cabin's expenses allocated to the rental (%)"),
        num(
          80,
          "Rental days ÷ (rental days + personal days) = 160 ÷ (160 + 40) = 80%. The repair days and vacant days are left out. Counting the repair days as personal use gives 160 ÷ 206, and leaving out Margit's days gives 160 ÷ 188.",
        ),
      ],
    ]),
    p("**Part 2.** For each item in column A, enter the amount in column B. Enter whole numbers. If an amount is zero, enter a zero."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Mortgage interest and real estate taxes deducted as rental expenses"),
        num(
          12000,
          "80% × ($10,000 + $5,000) = $12,000. The rental share of interest and taxes comes off the rent first and in full, because it would be deductible anyway. It leaves $22,000 - $12,000 = $10,000 of rent for the other expenses.",
        ),
      ],
      [
        cell("Utilities, insurance, and repairs and maintenance deducted as rental expenses"),
        num(
          8000,
          "80% × ($4,500 + $2,100 + $3,400) = 80% × $10,000 = $8,000. Operating expenses come second, and the $10,000 of rent left after interest and taxes covers all of them, leaving $2,000.",
        ),
      ],
      [
        cell("Depreciation deducted"),
        num(
          2000,
          "Depreciation comes last. The rental share is 80% × $12,500 = $10,000, but only the $2,000 of rent left after the interest, taxes and operating expenses can absorb it. Deducting all $10,000 would create a rental loss, which §280A(c)(5) does not allow for a home used as a residence.",
        ),
      ],
      [
        cell("Rental expenses carried forward to 2027"),
        num(
          8000,
          "The $10,000 - $2,000 = $8,000 of depreciation that the limit disallows carries forward to 2027, when it will again be deductible only up to the cabin's rental income. The net rental income for 2026 is $22,000 - $12,000 - $8,000 - $2,000 = $0.",
        ),
      ],
      [
        cell("Personal share of the mortgage interest and real estate taxes deductible as itemized deductions"),
        num(
          3000,
          "The personal 20% of the interest, $2,000, is qualified residence interest: the cabin is a residence because personal use exceeded the greater of 14 days or 10% of the rental days, and the $515,000 of acquisition debt on the two homes is under $750,000. The personal 20% of the taxes, $1,000, joins the $15,800 of other state and local taxes, a total of $16,800, under the $40,400 limit. $2,000 + $1,000 = $3,000.",
        ),
      ],
    ]),
    p("**Part 3.** For each question in column A, select the best answer in column B. " + ANY_TIMES),
    grid("treatment", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("How does §280A treat the cabin for 2026?"),
        homeTreatment(
          "Used as a residence and rented 15 days or more: rental expenses are deductible only up to the rental income, and the excess carries forward",
          "The owners used the cabin as a residence because their 40 days of personal use exceed the greater of 14 days or 10% of the 160 days rented (16 days). They rented it for 15 days or more, so the rent is taxable and the rental expenses are deductible only up to it.",
        ),
      ],
      [
        cell("Suppose instead that Margit had not used the cabin and the Marquardts had used it for 16 days, with the same 160 days of rental. How would §280A treat it?"),
        homeTreatment(
          "Not used as a residence: the rental share of the expenses is deductible in full, and a loss is subject to the passive activity rules",
          "The test is personal use of more than the greater of 14 days or 10% of the rental days. Sixteen days is not more than 16, so the cabin would not be a residence. The rental share of the expenses would be deductible without the income limit, and a loss would go through the passive activity rules. Because guests stay 7 days or less on average, the cabin would not be a rental activity under those rules, so the material participation tests would decide whether a loss is passive.",
        ),
      ],
    ]),
    p("Select the answer to Lena's question about the $25,000 allowance."),
    grid("allowance", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("How do the passive activity rules, including the $25,000 allowance, apply to the cabin for 2026?"),
        pick(
          [
            "The cabin is a rental in which the Marquardts actively participate, so the $25,000 allowance applies, reduced because their modified AGI exceeds $100,000",
            "The passive activity rules do not apply; §280A alone limits the deductions, and the excess carries forward",
            "The cabin is not a rental activity because the average guest stay is 7 days or less, so the material participation tests decide whether it is passive",
            "The cabin is a passive activity, and the excess expenses are suspended until the Marquardts have passive income",
          ],
          "The passive activity rules do not apply; §280A alone limits the deductions, and the excess carries forward",
          "Section 469(j)(10) keeps the passive activity rules away from a dwelling unit the owner used as a residence during the year, because §280A(c)(5) already limits its deductions. The $25,000 allowance, the average-stay rule and the Marquardts' modified AGI therefore change nothing.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00052: material participation and real estate professionals */

const activityClass = picker([
  "Nonpassive: test 1, more than 500 hours",
  "Nonpassive: test 3, more than 100 hours and not less than any other individual",
  "Nonpassive: test 5, material participation in 5 of the 10 preceding years",
  "Nonpassive: test 6, material participation in a personal service activity in any 3 preceding years",
  "Nonpassive: a real estate professional who materially participates",
  "Passive: rental activity eligible for the $25,000 allowance",
  "Passive: no material participation test is met",
]);

const materialParticipation: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00052",
  title: "Material participation and real estate professionals: classifying activities and releasing suspended losses",
  blueprint: "I-B",
  skill: "Analysis",
  reference: passive,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "hours",
      "Time Records Summary",
      p("**Anselm and Brigitte Vandermeer: hours of work in 2026, from their logs**"),
      table(
        ["Activity", "Anselm", "Brigitte", "Others who worked in it"],
        [
          ["Halvern Engineering Inc., Anselm's employer (he owns none of its stock)", "1,900", "0", "Not applicable"],
          ["Vandermeer Realty Group Inc., Brigitte's real estate brokerage (she owns 100% and is its employee)", "0", "1,400", "Three agents"],
          ["Rental houses on Birch, Cedar and Alder Streets", "400", "300", "None"],
          ["Coppergate Taproom LP (Anselm is a limited partner)", "520", "0", "The manager, about 1,900"],
          ["Saffron Wheel Food Truck LLC (Anselm owns 50% and is a managing member)", "140", "0", "The co-owner, 90; a part-time cook, 120"],
          ["Harbor Lane Bakery LLC (Brigitte owns 30%)", "0", "0", "Several employees"],
          ["Tamarisk Bend Vineyard LLC (Brigitte owns 25%)", "0", "60", "The vineyard manager, about 1,500"],
          ["Driftpine Freight Logistics LP (Anselm was a limited partner until September 30, 2026)", "0", "0", "Not applicable"],
        ],
        { widths: [null, 80, 80, 170], align: ["left", "right", "right", "left"] },
      ),
      ul(
        "Brigitte has owned her 30% interest in Harbor Lane Bakery since it opened in 2014. She worked there full time from March 2014 through December 2020, when she left to open her brokerage, and has done no work there since. The bakery is not a personal service activity.",
        "Brigitte bought her 25% interest in Tamarisk Bend Vineyard in 2024. She did no work there before 2026.",
        "In 2021 the Vandermeers elected to treat all of their interests in rental real estate as a single rental real estate activity. The three houses are their only rental real estate, and they have no other groupings.",
        "Anselm's taproom hours were evenings and weekends, recorded in a daily log.",
      ),
    ),
    exhibit(
      "results",
      "2026 Activity Results",
      p("**Income (loss) by activity, from Schedules K-1 and Schedule E**"),
      table(
        ["Activity", "2026 income (loss) ($)"],
        [
          ["Rental houses (three, after depreciation)", "(62,000)"],
          ["Coppergate Taproom LP", "14,000"],
          ["Saffron Wheel Food Truck LLC", "(9,000)"],
          ["Harbor Lane Bakery LLC", "20,000"],
          ["Tamarisk Bend Vineyard LLC", "(22,000)"],
          ["Driftpine Freight Logistics LP, January 1 to September 30", "(5,000)"],
        ],
        { widths: [null, 170], align: MONEY2 },
      ),
      p("**Sale of Driftpine.** On September 30, 2026, Anselm sold his entire interest in Driftpine Freight Logistics LP to Cardenal Freight Inc., which is not related to the Vandermeers, for $96,000 in cash. His gain on the sale is $18,000. Driftpine is a trucking business, not a rental activity."),
      p("**Carryovers.** The Vandermeers' 2025 return shows $40,000 of suspended passive losses from Driftpine and no suspended losses from any other activity."),
      p("**Other income.** Anselm's wages are $180,000. Brigitte's salary from her brokerage is $60,000, and her share of its ordinary income is $95,000."),
    ),
    exhibit(
      "draft",
      "Draft Classification Worksheet",
      p("**Prepared by tax staff for the 2026 joint return of Anselm and Brigitte Vandermeer**"),
      table(
        ["Activity", "Draft classification and treatment"],
        [
          ["Rental houses", "Passive rental. Neither spouse is a real estate professional, because Anselm works full time as an engineer. Modified AGI is far above $150,000, so the $25,000 allowance is $0, and the $62,000 loss is suspended."],
          ["Coppergate Taproom LP", "Passive. A limited partner cannot materially participate."],
          ["Saffron Wheel Food Truck LLC", "Passive. Anselm worked fewer than 500 hours."],
          ["Harbor Lane Bakery LLC", "Passive. Brigitte did no work in 2026."],
          ["Tamarisk Bend Vineyard LLC", "Passive. Brigitte's 60 hours meet no test."],
          ["Driftpine Freight Logistics LP", "Passive. The sale releases suspended losses only up to the $18,000 gain; the other $27,000 stays suspended."],
        ],
        { widths: [200, null] },
      ),
    ),
  ],
  body: [
    p("Anselm and Brigitte Vandermeer file a joint return for 2026. A staff accountant has prepared the draft worksheet in the exhibits, which classifies their activities under the passive activity rules. You are reviewing it. The basis, at-risk and excess business loss limits do not restrict any of their losses."),
    p("**Part 1.** For each activity in column A, select in column C its correct classification for 2026 and the reason for it, whether or not it agrees with the draft. " + ANY_TIMES),
    grid("classification", [190, 230, 395], [
      [head("Activity"), head("Draft"), head("Correct classification")],
      [
        cell("Rental houses"),
        cell("Passive rental; allowance of $0"),
        activityClass(
          "Nonpassive: a real estate professional who materially participates",
          "Brigitte is a real estate professional: her brokerage (which she owns more than 5% of, so her employee hours count) and the rentals give her 1,700 hours in real property businesses, more than 750 and about 97% of her 1,760 hours of work. Under the 2021 election the houses are one activity, and the couple's combined 700 hours exceed 500, so she materially participates; a spouse's hours count for that test. The rentals are nonpassive, and the allowance never comes into it.",
        ),
      ],
      [
        cell("Coppergate Taproom LP"),
        cell("Passive"),
        activityClass(
          "Nonpassive: test 1, more than 500 hours",
          "A limited partner can materially participate under test 1, 5 or 6. Anselm's 520 hours exceed 500, so test 1 is met even though the manager works more. The draft treats limited partners as unable to qualify at all.",
        ),
      ],
      [
        cell("Saffron Wheel Food Truck LLC"),
        cell("Passive"),
        activityClass(
          "Nonpassive: test 3, more than 100 hours and not less than any other individual",
          "Anselm worked 140 hours, more than 100, and no other individual worked more (the cook 120, the co-owner 90), so test 3 is met. The 500 hours is test 1, not a requirement of every test.",
        ),
      ],
      [
        cell("Harbor Lane Bakery LLC"),
        cell("Passive"),
        activityClass(
          "Nonpassive: test 5, material participation in 5 of the 10 preceding years",
          "Test 5 looks at the 10 years before 2026, 2016 through 2025. Brigitte worked full time in 2016, 2017, 2018, 2019 and 2020, five of them, while she owned her interest, so the bakery is nonpassive for 2026 although she did no work in it. Test 6 does not apply, because the bakery is not a personal service activity.",
        ),
      ],
      [
        cell("Tamarisk Bend Vineyard LLC"),
        cell("Passive"),
        activityClass(
          "Passive: no material participation test is met",
          "Brigitte's 60 hours are under 100, the manager works about 1,500, and she has owned her interest only since 2024 and did no work there before 2026, so she has no history of material participation and no test is met. Her status as a real estate professional matters only for rental real estate, so it does not reach a vineyard, which is a farming business. The draft is right.",
        ),
      ],
      [
        cell("Driftpine Freight Logistics LP"),
        cell("Passive"),
        activityClass(
          "Passive: no material participation test is met",
          "Anselm, a limited partner, spent no time in Driftpine and has no history of material participation in it, so it was passive until he sold it. The classification is right; what the draft gets wrong is the effect of the sale.",
        ),
      ],
    ]),
    p("**Part 2.** Select the best answer from the list provided."),
    grid("professional", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Which of the Vandermeers qualifies as a real estate professional for 2026?"),
        pick(
          ["Anselm only", "Brigitte only", "Both of them", "Neither of them"],
          "Brigitte only",
          "Each test is applied to one spouse alone, even on a joint return. Brigitte meets both: 1,700 hours in real property businesses, more than 750 and more than half of her 1,760 hours. Anselm's 400 rental hours are under 750 and only about 14% of his 2,960 hours of work, which include his 1,900 hours as an employee of a company he does not own. One qualifying spouse is enough for the couple's rentals.",
        ),
      ],
    ]),
    p("**Part 3.** For each item in column A, enter the amount in column B. Enter whole numbers, as positive amounts. If an amount is zero, enter a zero."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Loss from the rental houses deducted in 2026"),
        num(
          62000,
          "The rentals are nonpassive, so the whole $62,000 loss offsets the couple's wages and other income. The draft suspended it by applying the $25,000 allowance, which matters only for a rental that is passive.",
        ),
      ],
      [
        cell("Net amount by which the Driftpine items for 2026 (the year's loss, the suspended losses and the gain on the sale) reduce the couple's adjusted gross income"),
        num(
          27000,
          "A fully taxable sale of the entire interest to an unrelated buyer releases all of the activity's losses: the $5,000 loss for 2026 and the $40,000 suspended from earlier years, $45,000. They first offset the $18,000 gain, leaving $27,000. Their only other passive activity, Tamarisk Bend, has a loss, not net income, so the whole $27,000 is a nonpassive loss that offsets any income.",
        ),
      ],
      [
        cell("Passive loss suspended at the end of 2026 and carried to 2027"),
        num(
          22000,
          "Tamarisk Bend's $22,000 loss is the couple's only passive loss left. Coppergate and Harbor Lane are nonpassive, so their income cannot absorb it, and Driftpine's released losses are allowed in full on their own. The whole $22,000 is suspended and allocated to Tamarisk Bend.",
        ),
      ],
    ]),
    p("**Part 4.** Select the best answer from the list provided."),
    grid("related", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Suppose Anselm had sold his Driftpine interest to his brother instead, on the same terms. How would the $40,000 of suspended losses be treated?"),
        pick(
          [
            "All of them are released in 2026, as on a sale to an unrelated buyer, because the sale is fully taxable and Anselm disposes of his entire interest in Driftpine",
            "They are not released: they offset only passive income, such as the gain on the sale, until the brother disposes of the interest to an unrelated person",
            "They are added to the brother's basis in the interest, as suspended losses are when an interest in a passive activity is given away",
            "They are lost permanently",
          ],
          "They are not released: they offset only passive income, such as the gain on the sale, until the brother disposes of the interest to an unrelated person",
          "Suspended losses are released only by a fully taxable disposition of the entire interest to an unrelated party. A brother is related, so under §469(g)(1)(B) Anselm keeps the losses suspended, usable only against passive income, until his brother sells the interest to someone unrelated. Adding suspended losses to basis is the rule for a gift.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00053: S corporation stock and debt basis ------------------ */

const repaymentCharacter = picker([
  "Long-term capital gain",
  "Short-term capital gain",
  "Ordinary income",
  "Section 1231 gain",
  "No income: a repayment of loan principal is a return of capital",
]);

const debtBasis: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00053",
  title: "S corporation: stock and debt basis, restoring reduced debt basis and repaying a shareholder note",
  blueprint: "II-B-1",
  skill: "Analysis",
  reference: `${compliance}/s-corporations`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "loan",
      "Shareholder Loan Documents",
      p("**Ravelstone Signworks Inc.**\n**Promissory note (summary of terms)**"),
      ol(
        "**Date and parties.** February 3, 2024. Ravelstone Signworks Inc. promises to pay Talia Rensberg $24,000, the amount she lent it in cash on that date.",
        "**Interest.** 6% a year on the unpaid principal, paid each February 3.",
        "**Principal.** Due February 3, 2029. Ravelstone may prepay any part of the principal without penalty.",
      ),
      p("**Bank guarantee.** In 2023 Talia personally guaranteed Ravelstone's $75,000 line of credit with Pell County Bank. Ravelstone has never missed a payment to the bank, and Talia has paid nothing under the guarantee."),
      p("**Repayment.** On December 14, 2026, Ravelstone paid Talia $12,000 of the note's principal. The balance of the note is now $12,000."),
    ),
    exhibit(
      "k1",
      "Schedule K-1 Summary",
      p("**Ravelstone Signworks Inc., an S corporation since 2021, owned 100% by Talia Rensberg**"),
      table(
        ["Item", "2025 ($)", "2026 ($)"],
        [
          ["Ordinary business income (loss)", "(30,000)", "12,600"],
          ["Tax-exempt interest income", "2,000", "900"],
          ["Nondeductible expenses (tax penalties)", "1,000", "0"],
          ["Distributions of cash (paid in March 2025)", "6,000", "0"],
        ],
        { widths: [null, 120, 120], align: ["left", "right", "right"] },
      ),
      p("Ravelstone has no accumulated earnings and profits. It paid Talia the interest due on the note in each year, $1,440, which it deducted and she reported as interest income."),
      p("Talia's stock basis on January 1, 2025, was $14,000. She had no losses suspended from earlier years and has never elected to apply losses before nondeductible expenses."),
    ),
    exhibit(
      "draft",
      "Draft Basis Schedule",
      p("**Talia Rensberg: stock and debt basis in Ravelstone Signworks Inc.**\n**Draft prepared by tax staff**"),
      table(
        ["Line", "Description", "Draft ($)"],
        [
          ["1", "Stock basis, January 1, 2025", "14,000"],
          ["2", "2025: stock basis available for the loss (after the tax-exempt interest and nondeductible expenses; the loss is taken before the distribution)", "15,000"],
          ["3", "2025: capital gain on the distribution, which exceeded the stock basis left after the loss", "6,000"],
          ["4", "2025: debt basis available for the loss (the $24,000 note and the $75,000 guarantee)", "99,000"],
          ["5", "2025: loss deducted under the basis limitation ($15,000 from stock and $15,000 from debt)", "30,000"],
          ["6", "Debt basis, December 31, 2025", "84,000"],
          ["7", "2026: increase in basis applied to restore debt basis (the income is added to stock basis)", "0"],
          ["8", "Stock basis, December 31, 2026", "13,500"],
          ["9", "2026: gain on the $12,000 repayment of principal (debt basis exceeds the repayment)", "0"],
          ["10", "Debt basis, December 31, 2026", "72,000"],
        ],
        { widths: [45, null, 100], align: ["left", "left", "right"] },
      ),
    ),
  ],
  body: [
    p("Talia Rensberg owns all of the stock of Ravelstone Signworks Inc., a calendar-year S corporation that makes commercial signs. She has lent Ravelstone money and guaranteed its bank line. A staff accountant has drafted the schedule of her stock and debt basis for 2025 and 2026 shown in the exhibits, and you are reviewing it before her 2026 return is filed."),
    p("**Part 1.** For each line in column A, enter in column C the correct amount, whether or not it differs from the draft. Enter whole numbers. If an amount is zero, enter a zero."),
    grid("schedule", [420, 150, 245], [
      [head("Line"), head("Draft ($)"), head("Correct amount ($)")],
      [
        cell("2. 2025: stock basis available for the loss"),
        cell("15,000", "right"),
        num(
          9000,
          "Stock basis is adjusted in a fixed order: income items first, then distributions, then nondeductible expenses, then losses. $14,000 + $2,000 tax-exempt interest - $6,000 distribution - $1,000 penalties = $9,000. The draft took the loss before the distribution.",
        ),
      ],
      [
        cell("3. 2025: gain on the distribution"),
        cell("6,000", "right"),
        num(
          0,
          "Because distributions reduce basis before losses, the $6,000 distribution is measured against $16,000 of stock basis and is tax-free. Ravelstone has no earnings and profits, so nothing is a dividend either.",
        ),
      ],
      [
        cell("4. 2025: debt basis available for the loss"),
        cell("99,000", "right"),
        num(
          24000,
          "Only a loan the shareholder makes directly to the S corporation gives debt basis. The $24,000 note counts; the guarantee of the bank line gives no basis until Talia actually pays the bank, and she has paid nothing.",
        ),
      ],
      [
        cell("5. 2025: loss deducted under the basis limitation"),
        cell("30,000", "right"),
        num(
          30000,
          "The loss reduces stock basis to zero, $9,000, and then debt basis, $21,000. Talia's $9,000 + $24,000 = $33,000 of basis covers the whole $30,000, so the draft's total is right although its pieces are wrong.",
        ),
      ],
      [
        cell("6. Debt basis, December 31, 2025"),
        cell("84,000", "right"),
        num(3000, "$24,000 - ($30,000 - $9,000) = $24,000 - $21,000 = $3,000. Leave the guarantee out entirely."),
      ],
      [
        cell("7. 2026: increase in basis applied to restore debt basis"),
        cell("0", "right"),
        num(
          13500,
          "When debt basis has been reduced, the year's net increase in basis ($12,600 of income + $900 of tax-exempt interest = $13,500, with no distributions or losses) restores debt basis first, up to the $21,000 of earlier reductions. All $13,500 goes to the note, and because the note is repaid during the year, the restoration takes effect immediately before the repayment.",
        ),
      ],
      [
        cell("8. Stock basis, December 31, 2026"),
        cell("13,500", "right"),
        num(0, "The whole net increase went to restore debt basis, so none was left for stock basis, which stays at zero. The draft added the income to stock basis first."),
      ],
      [
        cell("9. 2026: gain on the $12,000 repayment of principal"),
        cell("0", "right"),
        num(
          3750,
          "Before the repayment the note has a basis of $3,000 + $13,500 = $16,500 against a face of $24,000. Each dollar repaid carries the same share of basis: $12,000 × $16,500 ÷ $24,000 = $8,250 of basis, so the gain is $12,000 - $8,250 = $3,750. Repaying reduced-basis debt produces gain even though the shareholder gets back only what she lent.",
        ),
      ],
      [
        cell("10. Debt basis, December 31, 2026"),
        cell("72,000", "right"),
        num(8250, "$16,500 - $8,250 of basis recovered on the repayment = $8,250, against the $12,000 still owed. A later net increase in basis will restore up to $3,750 more before any increase goes to stock basis."),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B. " + ANY_TIMES),
    grid("character", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("What is the character of Talia's gain on the 2026 repayment?"),
        repaymentCharacter(
          "Long-term capital gain",
          "Repayment of a debt evidenced by a note is treated as an exchange of the note, a capital asset in Talia's hands. She has held it since February 3, 2024, more than one year, so the gain is long-term capital gain.",
        ),
      ],
      [
        cell("Suppose instead that Talia had advanced the $24,000 on open account, with no note or other written instrument, and everything else were the same. What would be the character of her gain on the 2026 repayment?"),
        repaymentCharacter(
          "Ordinary income",
          "An advance with no separate written instrument is open account debt while the shareholder's total open account advances are $25,000 or less at the end of the corporation's year, as $24,000 is. Its repayment is not a sale or exchange, so the same $3,750 would be ordinary income.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00054: partnership and partner elections ------------------- */

const electionMaker = picker([
  "The partnership",
  "Each partner separately",
  "The partner who owns the largest interest",
  "The partners who together own more than 50% of profits and capital",
]);

const partnershipElections: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00054",
  title: "Partnership elections: required tax year, organization and start-up costs, and the §754 election on a distribution",
  blueprint: "II-C-2",
  skill: "Application",
  reference: `${compliance}/partnerships`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "members",
      "Quillmont Ownership Summary",
      p("**Quillmont Cold Storage LLC**\n**Members, interests and tax years**"),
      table(
        ["Member", "Share of profits and capital", "Member's tax year ends"],
        [
          ["Dunmere Holdings Inc.", "35%", "March 31"],
          ["Corbray Foods Corp.", "30%", "September 30"],
          ["Elena Vukovic", "30%", "December 31"],
          ["Five employees, 1% each", "5%", "December 31"],
        ],
        { widths: [null, 190, 190], align: ["left", "right", "left"] },
      ),
      p("Quillmont, an LLC classified as a partnership, was organized on January 12, 2026, and opened its refrigerated warehouse and began business on April 1, 2026. The members' interests have not changed since formation. Quillmont has no natural business year or other business purpose for a particular tax year, and it will not make a §444 election."),
    ),
    exhibit(
      "costs",
      "Costs Paid Before Opening",
      p("**Quillmont Cold Storage LLC**\n**Costs paid January 12 through March 31, 2026**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Legal fees for drafting the operating agreement", "16,500"],
          ["State filing fee to organize the LLC", "1,200"],
          ["Accounting fees for services incident to organizing the LLC", "5,300"],
          ["Legal and printing costs of the offering memorandum used to sell units to the five employees", "4,000"],
          ["Market and site study", "18,000"],
          ["Wages of warehouse staff during training before opening", "21,400"],
          ["Advertising for the opening", "13,000"],
          ["Refrigeration equipment, placed in service April 1, 2026", "1,150,000"],
        ],
        { widths: [null, 130], align: MONEY2 },
      ),
      p("Quillmont will not elect to capitalize its organization or start-up costs instead of deducting them."),
    ),
    exhibit(
      "email",
      "Email from Dunmere's Tax Director",
      fields(
        ["From:", "Priya Raman, Tax Director, Dunmere Holdings Inc."],
        ["To:", "Tax manager"],
        ["Sent:", "December 2, 2026"],
        ["Subject:", "Quillmont and Ashby Creek"],
      ),
      p("Two partnership questions. First, Quillmont needs to settle its tax year and how it treats its start-up spending before its first return is due."),
      p("Second, Dunmere also owns an interest in Ashby Creek Land Partners, a calendar-year partnership that holds undeveloped land for investment. Ashby Creek has no liabilities, no receivables and no inventory, and it has never made a §754 election. On November 20, 2026, in a distribution that reduced Dunmere's interest from 25% to 15%, Ashby Creek distributed to us $55,000 of cash and Parcel C, which Ashby Creek bought in 2018 for $30,000 and which is now worth $70,000. Just before the distribution, Dunmere's basis in its Ashby Creek interest was $40,000. Dunmere has contributed no property to Ashby Creek since it joined in 2012."),
      p("The other partners have asked whether Ashby Creek should make a §754 election for 2026 and what it would do."),
      p("Priya"),
    ),
  ],
  body: [
    p("Your firm advises Dunmere Holdings Inc., a C corporation, on its partnership investments. Its tax director has asked about two partnerships, Quillmont Cold Storage LLC and Ashby Creek Land Partners. Use the exhibits above."),
    p("**Part 1.** Measure deferral in months from the end of the partnership's tax year to the end of each member's tax year, weighted by the member's share of profits. Enter the aggregate deferral to two decimal places: for 4.5, enter 4.50. Then select Quillmont's required tax year."),
    grid("year", [470, 345], [
      [head("Item"), head("Answer")],
      [
        cell("Aggregate deferral if Quillmont used a tax year ending December 31"),
        num(
          3.75,
          "Each member's deferral is the months from December 31 to the end of its own year: Dunmere 3 months × 35% = 1.05; Corbray 9 × 30% = 2.70; the December members 0. Total 3.75. A September 30 year gives Dunmere 6 × 35% = 2.10 and the December members 3 × 35% = 1.05, a total of 3.15; a March 31 year gives 9 × 35% + 6 × 30% = 4.95.",
          decimals(2),
        ),
      ],
      [
        cell("Quillmont's required tax year"),
        pick(
          [
            "December 31, under the majority interest test",
            "March 31, under the principal partners test",
            "December 31, under the least aggregate deferral test",
            "September 30, under the least aggregate deferral test",
            "March 31, the tax year of its largest member, Dunmere Holdings Inc.",
          ],
          "September 30, under the least aggregate deferral test",
          "No group of members with the same year owns more than 50% (the December members own 35%), so there is no majority interest year. The principal partners, those with 5% or more, have three different years. The least aggregate deferral test then picks the year with the smallest total: September 30, at 3.15, against 3.75 for December 31 and 4.95 for March 31.",
        ),
      ],
    ]),
    p("**Part 2.** For each item in column A, enter the amount in column B for Quillmont's first tax year, which ends on the date of its required tax year. Enter whole numbers. If an amount is zero, enter a zero."),
    grid("costs", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Deduction for organization costs"),
        num(
          5600,
          "Organization costs are the legal fees for the operating agreement, the filing fee and the accounting fees incident to organizing the LLC: $16,500 + $1,200 + $5,300 = $23,000. That is under $50,000, so $5,000 is deducted at once, and the other $18,000 is amortized over 180 months from April, when business began. The first year ends September 30, 2026, six months: $18,000 × 6 ÷ 180 = $600. $5,000 + $600 = $5,600. The offering memorandum is a syndication cost, never deducted or amortized.",
        ),
      ],
      [
        cell("Deduction for start-up costs"),
        num(
          4260,
          "Start-up costs are the study, the training wages and the opening advertising: $18,000 + $21,400 + $13,000 = $52,400. The $5,000 immediate deduction is reduced by the $2,400 by which they exceed $50,000, to $2,600, and the other $49,800 is amortized: $49,800 × 6 ÷ 180 = $1,660. $2,600 + $1,660 = $4,260. The equipment is depreciated, not a start-up cost.",
        ),
      ],
    ]),
    p("**Part 3.** For each item in column A, enter the amount in column B, assuming Ashby Creek makes a §754 election for 2026. Enter whole numbers. If an amount is zero, enter a zero."),
    grid("distribution", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Gain Dunmere recognizes on the distribution"),
        num(
          15000,
          "Cash is applied against outside basis first: $55,000 - $40,000 = $15,000 of gain. A partner recognizes gain on a distribution only when money exceeds outside basis. Ashby Creek holds no hot assets, and Parcel C was not contributed property, so no other rule applies.",
        ),
      ],
      [
        cell("Dunmere's basis in Parcel C"),
        num(
          0,
          "In a distribution that does not end the interest, property takes the lesser of the partnership's basis ($30,000) or the outside basis left after the cash. The cash used all $40,000, so Dunmere's basis in Parcel C is $0, and its outside basis is also $0.",
        ),
      ],
      [
        cell("Increase in the basis of Ashby Creek's remaining property under §734(b)"),
        num(
          45000,
          "With a §754 election in effect, the partnership increases the basis of its remaining property by the gain the distributee recognizes, $15,000, plus the excess of its basis in the distributed property over the distributee's basis in it, $30,000 - $0 = $30,000. $15,000 + $30,000 = $45,000. The election itself is no help to Dunmere; it benefits the partnership's remaining property.",
        ),
      ],
    ]),
    p("**Part 4.** Select the best answer for each question."),
    grid("allocation", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("To what property does Ashby Creek assign the §734(b) increase?"),
        pick(
          [
            "To its remaining land parcels, which are capital gain property",
            "To Parcel C, increasing Dunmere's basis in it",
            "Only to Dunmere's share of Ashby Creek's remaining property, as an adjustment that benefits Dunmere alone",
            "To its cash",
          ],
          "To its remaining land parcels, which are capital gain property",
          "Under §755, an adjustment for gain the distributee recognizes goes to capital gain property, and one for a difference in the basis of distributed property goes to remaining property of the same class as the property distributed. Parcel C is land held for investment, so both parts go to the remaining parcels. Cash cannot be adjusted, and unlike a §743(b) adjustment, a §734(b) adjustment belongs to the partnership as a whole.",
        ),
      ],
    ]),
    p("For each election in column A, select in column B who makes it. " + ANY_TIMES),
    grid("who", [470, 345], [
      [head("Election"), head("Made by")],
      [
        cell("The §754 election to adjust the basis of partnership property, made in a statement with a timely return for the year of the distribution"),
        electionMaker(
          "The partnership",
          "Elections that affect the computation of partnership income are made by the partnership (§703(b)). Ashby Creek makes the §754 election with its timely filed 2026 Form 1065, including extensions, and it then applies to all later distributions and transfers.",
        ),
      ],
      [
        cell("The choice to deduct foreign income taxes paid by the partnership instead of claiming a credit"),
        electionMaker(
          "Each partner separately",
          "Section 703(b) leaves a few elections to the partners, among them the choice between deducting and crediting foreign taxes (§901). Each partner decides on its own return.",
        ),
      ],
      [
        cell("The election to capitalize organization costs instead of deducting $5,000 and amortizing the rest"),
        electionMaker(
          "The partnership",
          "The §709(b) treatment of organization costs is a partnership election, deemed made unless the partnership elects on a timely return to capitalize them. Quillmont makes it once, for all of its members.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00055: types of trusts and a simple trust's income ---------- */

const trustType = picker([
  "Grantor trust: the grantor may revoke it (§676)",
  "Grantor trust: income may be paid to, or accumulated for, the grantor's spouse (§677)",
  "Grantor trust: the grantor controls who enjoys the income or corpus (§674)",
  "Grantor trust: the grantor holds a reversionary interest worth more than 5% of the trust's value (§673)",
  "Simple trust",
  "Complex trust",
]);

const filing = picker([
  "Required: the trust has taxable income",
  "Required: the trust has gross income of $600 or more",
  "Required: every trust that receives income must file",
  "Not required: the trust has no taxable income, its gross income is under $600, and no beneficiary is a nonresident alien",
  "Not required: a trust that distributes income to a beneficiary never files",
]);

const trustTypes: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00055",
  title: "Types of trusts: grantor trust powers, simple and complex trusts, a simple trust's DNI and the Form 1041 filing test",
  blueprint: "II-D-2",
  skill: "Application",
  reference: `${compliance}/trusts`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "trusts",
      "Summary of Trust Instruments",
      p("**Trusts created by Eleanor Fairweather**\n**Prepared from the trust instruments by the client's attorney**"),
      ol(
        "**The Eleanor Fairweather Living Trust** (2015). Eleanor is the trustee and the beneficiary during her life, and she may amend or revoke the trust at any time.",
        "**The Everett Fairweather Support Trust** (2020), irrevocable. Corriveau Trust Company, an independent trustee, may pay the income to Eleanor's husband, Everett, or add it to the trust for later distribution to him. At Everett's death the corpus passes to Eleanor's daughter, Maren.",
        "**The Maren Fairweather Trust** (2019), irrevocable. Corriveau Trust Company must pay all of the trust's accounting income to Maren at least quarterly. At Maren's death the corpus passes to her children. The trust instrument allocates capital gains to corpus and charges half of the trustee's fee to income and half to corpus.",
        "**The Fairweather Family Trust** (2022), irrevocable. Eleanor is the trustee and may decide each year which of her nieces and nephews receives the income and corpus, and in what shares. Eleanor and Everett are not beneficiaries.",
        "**The Fairweather Education Trust** (2025), irrevocable. Corriveau Trust Company may pay income and corpus for the education of Eleanor's grandchildren, in any shares it chooses, or add income to the corpus. Eleanor has no power over the trust and cannot remove or replace the trustee.",
      ),
      p("Eleanor and Everett have no reversionary interest in any of the irrevocable trusts. Corriveau Trust Company is not related or subordinate to Eleanor or Everett. No trust has a beneficiary who is a nonresident alien, and none made a charitable contribution in 2026."),
    ),
    exhibit(
      "maren",
      "Maren Fairweather Trust: 2026 Activity",
      p("**The Maren Fairweather Trust**\n**Receipts and disbursements for 2026, calendar year**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Taxable interest", "42,000"],
          ["Qualified dividends", "18,000"],
          ["Tax-exempt interest on state bonds", "12,000"],
          ["Long-term capital gain on the sale of stock, allocated to corpus", "20,000"],
          ["Trustee's fee", "7,200"],
        ],
        { widths: [null, 130], align: MONEY2 },
      ),
      p("Of the trustee's fee, $1,200 is allocable to the tax-exempt interest. The fee is a cost of administering the trust that would not have been incurred if the property were not held in trust."),
      p("During 2026 Corriveau paid Maren all of the trust's accounting income for the year and distributed no corpus."),
    ),
    exhibit(
      "education",
      "Fairweather Education Trust: 2026 Activity",
      p("**Email from Corriveau Trust Company**"),
      fields(
        ["From:", "Trust administrator, Corriveau Trust Company"],
        ["To:", "Tax manager"],
        ["Sent:", "December 9, 2026"],
        ["Subject:", "Fairweather Education Trust"],
      ),
      p("Eleanor funded the Education Trust with cash late in 2025, so 2026 is its first full year. Its only income for 2026 will be $560 of taxable interest. We have paid $420 of that to a college for a grandchild's tuition and will keep the other $140 in the trust. We are not charging a fee for 2026. Does the trust need to file a Form 1041 for 2026?"),
    ),
  ],
  body: [
    p("Eleanor Fairweather has created the five trusts summarized in the exhibits. You are reviewing them to decide who reports each trust's income for 2026, and you are preparing the 2026 return of the Maren Fairweather Trust."),
    p("**Part 1.** For each trust in column A, select in column B how it is treated for federal income tax purposes for 2026. If a grantor trust rule applies, select it. " + ANY_TIMES),
    grid("types", [330, 485], [
      [head("Trust"), head("Treatment for 2026")],
      [
        cell("Eleanor Fairweather Living Trust"),
        trustType(
          "Grantor trust: the grantor may revoke it (§676)",
          "Eleanor can revoke the trust at any time, so she is treated as owning its assets under §676 and reports all of its income on her own return.",
        ),
      ],
      [
        cell("Everett Fairweather Support Trust"),
        trustType(
          "Grantor trust: income may be paid to, or accumulated for, the grantor's spouse (§677)",
          "A grantor is treated as the owner of any part of a trust whose income may, without an adverse party's consent, be paid to or accumulated for the grantor's spouse. Corriveau is independent, not an adverse party, and may pay the income to Everett or hold it for him, so Eleanor reports the income under §677.",
        ),
      ],
      [
        cell("Maren Fairweather Trust"),
        trustType(
          "Simple trust",
          "Eleanor keeps no power or interest, so the trust is a separate taxpayer. It must distribute all of its accounting income currently, and in 2026 it made no charitable contribution and distributed no corpus, so it is a simple trust for 2026. Keeping the capital gain in corpus is not a distribution of corpus.",
        ),
      ],
      [
        cell("Fairweather Family Trust"),
        trustType(
          "Grantor trust: the grantor controls who enjoys the income or corpus (§674)",
          "As trustee, Eleanor decides which nieces and nephews receive the income and corpus. A power in the grantor to control beneficial enjoyment makes her the owner under §674, even though neither she nor Everett can benefit.",
        ),
      ],
      [
        cell("Fairweather Education Trust"),
        trustType(
          "Complex trust",
          "The power to sprinkle income among the grandchildren is held by an independent trustee, not by Eleanor, and neither she nor Everett can benefit or get the property back, so no grantor trust rule applies. Because Corriveau may add income to corpus, the trust is not required to distribute all of its income, so it is a complex trust.",
        ),
      ],
    ]),
    p("**Part 2.** For each item in column A, enter the 2026 amount for the Maren Fairweather Trust in column B. Enter whole numbers."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Trust accounting income"),
        num(
          68400,
          "Accounting income is what the instrument makes available to Maren: $42,000 + $18,000 + $12,000 of tax-exempt interest - $3,600, the half of the $7,200 fee charged to income = $68,400. The capital gain and the other half of the fee belong to corpus.",
        ),
      ],
      [
        cell("Distributable net income (DNI)"),
        num(
          64800,
          "Taxable interest and dividends of $60,000, plus the tax-exempt interest net of its $1,200 share of the fee, $10,800, less the $6,000 deductible part of the fee: $60,000 + $10,800 - $6,000 = $64,800. The whole deductible fee reduces DNI, including the half charged to corpus, and the capital gain allocated to corpus stays out.",
        ),
      ],
      [
        cell("Income distribution deduction"),
        num(
          54000,
          "The trust distributed $68,400, more than DNI, so the deduction is limited to DNI, $64,800, less the $10,800 of net tax-exempt interest it contains: $54,000. A trust gets no deduction for distributing tax-exempt income.",
        ),
      ],
      [
        cell("Taxable income of the trust"),
        num(
          19700,
          "Gross income is $42,000 + $18,000 + $20,000 = $80,000. Subtract the $6,000 deductible fee, the $54,000 distribution deduction and the $300 exemption of a simple trust: $19,700. The trust pays tax on the capital gain it kept, less its exemption.",
        ),
      ],
    ]),
    p("**Part 3.** For each situation in column A, select in column B whether the Fairweather Education Trust must file Form 1041 for 2026 and why. " + ANY_TIMES),
    grid("filing", [330, 485], [
      [head("Situation"), head("Form 1041 for 2026")],
      [
        cell("The facts in the Corriveau email"),
        filing(
          "Required: the trust has taxable income",
          "A trust must file if it has any taxable income, gross income of $600 or more, or a nonresident alien beneficiary. Gross income is $560, under $600, but taxable income is $560 - $420 distribution deduction - $100 exemption of a complex trust = $40. Any taxable income requires a return.",
        ),
      ],
      [
        cell("Suppose instead that the trust had $640 of taxable interest, paid all $640 for tuition, and kept nothing"),
        filing(
          "Required: the trust has gross income of $600 or more",
          "The $640 distribution deduction leaves no taxable income, but gross income of $600 or more requires a return whether or not any tax is due.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00056: exempt organizations memo review --------------------- */

const exemptMemo: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00056",
  title: "Exempt organizations: applying for exemption, choosing the annual return, the public support test and the private foundation excise tax",
  blueprint: "II-E-1",
  skill: "Application",
  reference: `${compliance}/tax-exempt-organizations`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "clients",
      "Client Facts",
      p("**Exempt organization clients: facts gathered for the 2026 filings**"),
      ul(
        "**Meadowsweet Pollinator Project** was incorporated as a nonprofit on August 19, 2026, to teach the public about pollinators and to plant habitat on public land. It projects gross receipts of $18,000 for 2026, $34,000 for 2027 and $46,000 for 2028, and it has $12,000 of assets. It has not yet applied for recognition of exemption under §501(c)(3).",
        "**Ospreyfield Youth Robotics League** was incorporated as a nonprofit on February 9, 2026, to run educational robotics competitions for students. It projects gross receipts of $41,000 for 2026, $68,000 for 2027 and $95,000 for 2028, and it has $30,000 of assets. It has not yet applied for recognition of exemption under §501(c)(3).",
        "**Kettle River Food Collaborative** has been recognized as exempt under §501(c)(3) since 2018. Its 2026 gross receipts were $186,000, and its total assets were $540,000 on December 31, 2026.",
        "**Wilder Commons Garden Club** has been exempt since 2015. Its gross receipts were $38,000 in 2024, $52,000 in 2025 and $44,000 in 2026, and its total assets are $70,000.",
        "**Hollander Family Foundation** is a private foundation, funded by the Hollander family. Its 2026 activity is in the next exhibit.",
      ),
      p("All of the organizations use the calendar year. Neither Meadowsweet nor Ospreyfield is a type of organization that is barred from using Form 1023-EZ."),
    ),
    exhibit(
      "support",
      "Kettle River Support, 2022-2026",
      p("**Kettle River Food Collaborative**\n**Sources of support for the five years 2022 through 2026**"),
      table(
        ["Source", "Total ($)"],
        [
          ["Contributions from Margaret Ilunga, the founder", "300,000"],
          ["Grants from Hollander Family Foundation, a private foundation", "150,000"],
          ["Grant from Ashwin County", "90,000"],
          ["Contributions from about 1,100 individuals, none of whom gave more than $6,000 in total", "210,000"],
          ["Interest and dividends", "50,000"],
          ["Gain on the sale of donated stock", "60,000"],
        ],
        { widths: [null, 130], align: MONEY2 },
      ),
      p("Kettle River received no unusual grants and has no other support. The Hollander grants include $30,000 received in 2026."),
    ),
    exhibit(
      "hollander",
      "Hollander Family Foundation: 2026",
      table(
        ["Item", "Amount ($)"],
        [
          ["Contributions received from the Hollander family", "400,000"],
          ["Dividends", "90,000"],
          ["Taxable interest", "28,000"],
          ["Gain on sales of stock held for investment", "30,000"],
          ["Loss on sales of stock held for investment", "(10,000)"],
          ["Investment management fees", "18,000"],
          ["Grants paid to public charities, including $30,000 to Kettle River", "150,000"],
        ],
        { widths: [null, 130], align: MONEY2 },
      ),
    ),
    exhibit(
      "rules",
      "Filing Thresholds and Rates",
      p("**Research notes: thresholds and rates to use for 2026**"),
      ul(
        "**Form 1023-EZ.** An organization may use the streamlined application only if its actual gross receipts did not exceed $50,000 in any of the past three years, its projected gross receipts will not exceed $50,000 in any of the current and next two years, and its total assets do not exceed $250,000.",
        "**Timing.** An organization that applies within 27 months after the end of the month in which it was formed is recognized as exempt from the date it was formed.",
        "**Form 990-N.** An organization may file the e-postcard if its gross receipts are normally $50,000 or less. For an organization that has existed for at least three years, gross receipts are normally $50,000 or less if their average for the year of the return and the two years before it is $50,000 or less.",
        "**Form 990-EZ.** An organization may file Form 990-EZ if its gross receipts for the year are less than $200,000 and its total assets at the end of the year are less than $500,000. Otherwise it files Form 990. A private foundation files Form 990-PF.",
        "**Public support test.** A charity that normally receives at least 33⅓% of its total support from the public is a publicly supported charity, not a private foundation. Support from governmental units and other publicly supported charities counts in full. Contributions from any other person, including a private foundation, count only up to 2% of total support for the five-year period. Total support includes gifts, grants, contributions and investment income, but not gains from selling capital assets.",
        "**Excise tax on net investment income.** A private foundation pays 1.39% of its net investment income: interest, dividends, rents and royalties, plus capital gains net of capital losses (a net capital loss is not deductible), less the expenses of earning that income. Contributions received are not investment income, and grants paid are not deductible.",
      ),
    ),
  ],
  body: [
    p("Your firm advises the exempt organizations described in the exhibits. A staff accountant drafted the memo below, which sets out each organization's 2026 filings, and you are reviewing it before it goes to the partner."),
    p(REVIEW_INSTRUCTIONS),
    review(
      "memo",
      rfields(
        ["To:", "Engagement partner"],
        ["From:", "Staff accountant"],
        ["Date:", "January 12, 2027"],
        ["Subject:", "2026 filings for exempt organization clients (DRAFT)"],
      ),
      rp(
        "**Meadowsweet Pollinator Project.** ",
        segment(
          "meadowsweet",
          "Meadowsweet may apply for recognition of exemption on Form 1023-EZ, because its projected gross receipts do not exceed $50,000 in any of its first three years and its assets do not exceed $250,000.",
          [
            "Meadowsweet must apply on the full Form 1023, because an organization with no history of gross receipts cannot use Form 1023-EZ.",
            "Meadowsweet must apply on the full Form 1023, because its projected gross receipts for 2026 through 2028 total $98,000, more than the $50,000 that the streamlined form allows over its first three years.",
            "Meadowsweet should apply on Form 1024, the application used by organizations that are not charities.",
          ],
          "original",
          "Form 1023-EZ is available when projected gross receipts do not exceed $50,000 in any of the current and next two years and assets do not exceed $250,000. Meadowsweet's highest projected year is $46,000 and its assets are $12,000. The test is applied year by year, not to the three-year total, and Meadowsweet has no past years to test. The passage is right as written.",
        ),
      ),
      rp(
        "**Ospreyfield Youth Robotics League.** ",
        segment(
          "ospreyfield",
          "Ospreyfield may also use Form 1023-EZ, because its gross receipts for 2026 are projected to be under $50,000.",
          [
            "Ospreyfield must use the full Form 1023, because its projected gross receipts exceed $50,000 in 2027 and 2028.",
            "Ospreyfield must use the full Form 1023, because its assets of $30,000 exceed the $25,000 asset limit for the streamlined application.",
            "Ospreyfield need not apply, because an organization is exempt from the date it is formed.",
          ],
          "Ospreyfield must use the full Form 1023, because its projected gross receipts exceed $50,000 in 2027 and 2028.",
          "The streamlined form requires projected gross receipts of $50,000 or less in each of the current and next two years. Ospreyfield's 2026 projection qualifies, but $68,000 for 2027 and $95,000 for 2028 do not, so it must file Form 1023. Its $30,000 of assets is under the $250,000 limit, and a §501(c)(3) organization must apply to be recognized.",
        ),
        " ",
        segment(
          "deadline",
          "To be recognized as exempt from the date it was formed, Ospreyfield must file its application by May 9, 2028, 27 months after the date it was formed.",
          [
            "To be recognized as exempt from the date it was formed, Ospreyfield must file its application by May 31, 2028, 27 months after the end of the month in which it was formed.",
            "To be recognized as exempt from the date it was formed, Ospreyfield must file its application by February 9, 2027, one year after the date it was formed.",
            "To be recognized as exempt from the date it was formed, Ospreyfield must file its application by May 15, 2027, the due date of the annual information return for its first tax year, 2026.",
          ],
          "To be recognized as exempt from the date it was formed, Ospreyfield must file its application by May 31, 2028, 27 months after the end of the month in which it was formed.",
          "The 27 months run from the end of the month of formation, not from the formation date. Ospreyfield was formed in February 2026, so the period runs from February 28, 2026, to May 31, 2028.",
        ),
      ),
      rp(
        "**Kettle River Food Collaborative.** ",
        segment(
          "kettle-form",
          "Kettle River will file Form 990-EZ for 2026, because its gross receipts were under $200,000.",
          [
            "Kettle River must file Form 990 for 2026, because its total assets at the end of the year were $500,000 or more.",
            "Kettle River may file Form 990-N for 2026, because its gross receipts averaged under $200,000 for the year of the return and the two years before it.",
            "Kettle River must file Form 990-PF for 2026, because part of its support came from a private foundation.",
          ],
          "Kettle River must file Form 990 for 2026, because its total assets at the end of the year were $500,000 or more.",
          "Form 990-EZ requires both gross receipts under $200,000 and year-end assets under $500,000. Kettle River's receipts of $186,000 pass, but its $540,000 of assets do not, so it files Form 990. Form 990-N is limited to receipts normally of $50,000 or less, and Form 990-PF is for private foundations.",
        ),
        " ",
        segment(
          "percentage",
          "Kettle River's public support percentage for the five years 2022 through 2026 is 58.25%.",
          [
            "Kettle River's public support percentage for the five years 2022 through 2026 is 41.50%.",
            "Kettle River's public support percentage for the five years 2022 through 2026 is 38.88%.",
            "Kettle River's public support percentage for the five years 2022 through 2026 is 32.25%.",
          ],
          "Kettle River's public support percentage for the five years 2022 through 2026 is 41.50%.",
          "Total support excludes the $60,000 gain: $300,000 + $150,000 + $90,000 + $210,000 + $50,000 = $800,000, and 2% of it is $16,000. Public support counts the county grant in full, $90,000, the individual gifts in full because none exceeds $16,000, $210,000, and only $16,000 each from the founder and from the private foundation: $332,000 ÷ $800,000 = 41.50%. The draft counted the foundation's grants in full (58.25%); including the gain gives 38.88%, and capping the county grant gives 32.25%.",
        ),
        " ",
        segment(
          "status",
          "Because this is at least 33⅓%, Kettle River meets the public support test and is a public charity, not a private foundation, for 2026.",
          [
            "Because this is less than 50%, Kettle River fails the public support test and is a private foundation for 2026.",
            "Because more than 2% of its support came from its founder, Kettle River is a private foundation for 2026.",
            "Because its investment income is less than one-third of its support, Kettle River meets the public support test for 2026 whatever its other support.",
          ],
          "original",
          "A charity that normally receives at least 33⅓% of its support from the public is publicly supported. At 41.50%, Kettle River passes. Large gifts from one donor do not disqualify it; they simply count as public support only up to 2% of total support. The passage is right as written.",
        ),
      ),
      rp(
        "**Wilder Commons Garden Club.** ",
        segment(
          "wilder",
          "Wilder Commons must file Form 990-EZ for 2026, because its gross receipts exceeded $50,000 in 2025.",
          [
            "Wilder Commons may file Form 990-N for 2026, because its gross receipts for 2024 through 2026 averaged $44,667, so they are normally $50,000 or less.",
            "Wilder Commons must file Form 990 for 2026, because it has been exempt for more than ten years.",
            "Wilder Commons need not file any return for 2026, because its gross receipts for 2024 through 2026 averaged $44,667, so they are normally $50,000 or less.",
          ],
          "Wilder Commons may file Form 990-N for 2026, because its gross receipts for 2024 through 2026 averaged $44,667, so they are normally $50,000 or less.",
          "The 990-N test looks at gross receipts that are normally $50,000 or less: for an organization that has existed three years or more, the average of the return year and the two years before it. ($38,000 + $52,000 + $44,000) ÷ 3 = $44,667, so one year over $50,000 does not disqualify it. Gross receipts that are normally $50,000 or less excuse an organization from Forms 990 and 990-EZ, not from filing: it must still submit Form 990-N each year.",
        ),
      ),
      rp(
        "**Hollander Family Foundation.** ",
        segment(
          "excise",
          "Hollander's excise tax on net investment income for 2026 is $1,918.",
          [
            "Hollander's excise tax on net investment income for 2026 is $1,668.",
            "Hollander's excise tax on net investment income for 2026 is $1,807.",
            "Hollander's excise tax on net investment income for 2026 is $7,228.",
          ],
          "Hollander's excise tax on net investment income for 2026 is $1,668.",
          "Net investment income is $90,000 of dividends + $28,000 of interest + ($30,000 - $10,000) of net gain - $18,000 of investment fees = $120,000, and 1.39% of it is $1,668. The draft left out the fees ($138,000 × 1.39% = $1,918). Ignoring the loss gives $1,807, and adding the contributions gives $7,228; contributions are not investment income, and grants paid are not deducted.",
        ),
        " ",
        segment(
          "grantee",
          "Kettle River must also pay the 1.39% tax on the $30,000 it received from Hollander in 2026, because the grant came from a private foundation.",
          [
            "Hollander may deduct its $30,000 grant to Kettle River in computing its net investment income, which reduces its excise tax by $417.",
            "Kettle River must pay the 1.39% tax on its own investment income for 2026, because part of its support came from a private foundation.",
          ],
          "delete",
          "The excise tax on net investment income is imposed only on private foundations, on their own investment income. Kettle River is a public charity, and a grant it receives is neither investment income nor taxable to it. Grants paid are not deductible in computing Hollander's net investment income. Every version of the sentence is wrong, so it should be deleted.",
        ),
      ),
    ),
  ],
};

/* ---- TBS-TCP-00057: accumulated earnings and personal holding company taxes */

const businessNeed = picker([
  "Counts as a reasonable need of the business",
  "Does not count as a reasonable need of the business",
]);

const penaltyTaxes: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00057",
  title: "Accumulated earnings tax and personal holding company tax: reasonable needs, the credit and undistributed income",
  blueprint: "III-B",
  skill: "Application",
  reference: `${planning}/tax-planning-for-c-corporations`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "ridge",
      "Kestner Ridge Fabrication: 2026",
      p("**Kestner Ridge Fabrication Inc.**\n**Summary prepared by the controller**"),
      p("Kestner Ridge, a calendar-year C corporation, fabricates steel components for farm equipment. Martin Kestner owns 60% of its stock and his sister, Ruth Kestner-Ng, owns 40%."),
      table(
        ["Item", "Amount ($)"],
        [
          ["Taxable income for 2026 (after a $20,000 dividends received deduction)", "780,000"],
          ["Federal income tax for 2026, at 21%", "163,800"],
          ["Current earnings and profits for 2026", "636,200"],
          ["Accumulated earnings and profits, January 1, 2026", "1,900,000"],
          ["Cash dividends paid to shareholders during 2026", "120,000"],
        ],
        { widths: [null, 130], align: MONEY2 },
      ),
      p("**Uses of retained earnings identified by the CFO, as of December 31, 2026**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Purchase of the building Kestner Ridge now leases, under a signed agreement closing in March 2027", "900,000"],
          ["Working capital for one operating cycle, from a Bardahl computation", "650,000"],
          ["Repayment of the equipment loan that matures in June 2027", "250,000"],
          ["Reserve for product liability suits now pending, at counsel's estimate of the likely settlements", "260,000"],
          ["Loan to Martin Kestner to buy a vacation home", "300,000"],
          ["Portfolio of stock in public utilities unrelated to the business", "400,000"],
          ["Fund for buying a competitor someday; no company has been identified and no plan has been made", "500,000"],
        ],
        { widths: [null, 130], align: MONEY2 },
      ),
    ),
    exhibit(
      "holdings",
      "Kestner Investment Holdings: 2026",
      p("**Kestner Investment Holdings Inc.**\n**Summary prepared by the controller**"),
      p("Kestner Investment Holdings, a calendar-year C corporation, holds investments and also runs a small retail hardware store. All year its stock has been owned by Martin Kestner (40%), his son Paul Kestner (20%) and eight unrelated individuals (5% each)."),
      table(
        ["Item", "Amount ($)"],
        [
          ["Dividends from domestic corporations (each less than 20% owned)", "180,000"],
          ["Interest on corporate bonds", "60,000"],
          ["Gross profit of the hardware store", "90,000"],
          ["Long-term capital gain on the sale of stock", "70,000"],
          ["Operating expenses of the store and the corporation", "(40,000)"],
          ["Dividends received deduction", "(90,000)"],
          ["Taxable income for 2026", "270,000"],
          ["Federal income tax for 2026, at 21%", "56,700"],
          ["Pro rata cash dividends paid to shareholders during 2026", "30,000"],
        ],
        { widths: [null, 130], align: MONEY2 },
      ),
      p("Holdings has no capital losses, rents, royalties or charitable contributions, and it will not pay any consent or deficiency dividends."),
    ),
    exhibit(
      "notes",
      "Research Notes",
      p("**Research notes: the accumulated earnings and personal holding company taxes**\nPrepared by the tax senior from the Code and regulations, December 2026"),
      p("**Accumulated earnings tax (§§531-537).** The tax is 20% of accumulated taxable income. Accumulated taxable income is taxable income, plus the dividends received deduction, minus federal income tax, the dividends paid deduction and the accumulated earnings credit. For an operating company, the credit is the greater of (1) the reasonable needs of the business at the end of the year minus accumulated earnings and profits at the end of the prior year, but not more than the current year's earnings and profits minus the dividends paid deduction, or (2) $250,000 minus accumulated earnings and profits at the end of the prior year ($150,000 for a corporation whose principal function is performing services in health, law, engineering, architecture, accounting, actuarial science, performing arts or consulting). A mere holding or investment company gets only the minimum credit."),
      p("**Reasonable needs (Reg. §1.537-2).** Needs include specific, definite and feasible plans for the business, such as buying or expanding business property, working capital for an operating cycle, retiring bona fide business debt, and reasonably anticipated product liability losses. Loans to shareholders, spending for a shareholder's personal benefit, investments in property or securities unrelated to the business, and vague or uncertain plans indicate an accumulation beyond reasonable needs."),
      p("**Personal holding company (§§541-547).** A corporation is a personal holding company if (1) at any time in the last half of the year more than 50% in value of its stock is owned, directly or indirectly, by five or fewer individuals, and (2) at least 60% of its adjusted ordinary gross income is personal holding company income, such as dividends, interest and royalties. Ordinary gross income is gross income minus capital gains and §1231 gains; with no rents or royalties, adjusted ordinary gross income equals ordinary gross income. The tax is 20% of undistributed personal holding company income: taxable income, plus the dividends received deduction, minus federal income tax, net capital gain minus the tax attributable to it, and the dividends paid deduction. The tax attributable to net capital gain is the federal income tax minus the tax figured on taxable income without the net capital gain. A personal holding company is not subject to the accumulated earnings tax."),
    ),
  ],
  body: [
    p("Martin Kestner controls two C corporations, Kestner Ridge Fabrication Inc. and Kestner Investment Holdings Inc. Neither has distributed much of its earnings, and you are estimating their exposure to the accumulated earnings tax and the personal holding company tax for 2026. Use the research notes in the exhibits."),
    p("**Part 1.** For each use of retained earnings in column A, select in column B whether it counts as a reasonable need of Kestner Ridge's business. " + ANY_TIMES),
    grid("needs", [470, 345], [
      [head("Use of retained earnings"), head("Reasonable need?")],
      [
        cell("Reserve for pending product liability suits, $260,000"),
        businessNeed(
          "Counts as a reasonable need of the business",
          "A reserve for reasonably anticipated product liability losses is a recognized business need. The suits are pending, and the amount is counsel's estimate of the likely settlements, not a speculative figure.",
        ),
      ],
      [
        cell("Repayment of the equipment loan, $250,000"),
        businessNeed(
          "Counts as a reasonable need of the business",
          "Retiring bona fide debt created in connection with the business is a reasonable need, and this loan matures in June 2027.",
        ),
      ],
      [
        cell("Loan to Martin Kestner for a vacation home, $300,000"),
        businessNeed(
          "Does not count as a reasonable need of the business",
          "Loans to shareholders and spending for a shareholder's personal benefit point to an accumulation beyond the needs of the business. A vacation home serves Martin, not the fabrication business.",
        ),
      ],
      [
        cell("Portfolio of public utility stocks, $400,000"),
        businessNeed(
          "Does not count as a reasonable need of the business",
          "Investments in securities unrelated to the corporation's business indicate an unreasonable accumulation. Holding them does not serve the fabrication business.",
        ),
      ],
      [
        cell("Fund for buying a competitor someday, $500,000"),
        businessNeed(
          "Does not count as a reasonable need of the business",
          "Plans must be specific, definite and feasible. No target has been identified and no plan has been made, so the fund is a vague and uncertain plan that does not count. The building purchase, by contrast, rests on a signed agreement.",
        ),
      ],
    ]),
    p("**Part 2.** For each item in column A, enter the 2026 amount for Kestner Ridge in column B. Enter whole numbers. Assume that Kestner Ridge is subject to the accumulated earnings tax to the extent it has accumulated taxable income."),
    grid("aet", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Accumulated earnings credit"),
        num(
          160000,
          "Reasonable needs are the building, $900,000, working capital, $650,000, the loan repayment, $250,000, and the product liability reserve, $260,000: $2,060,000. Minus accumulated E&P at the end of 2025, $1,900,000, the credit is $160,000. That is less than current E&P minus dividends paid, $636,200 - $120,000 = $516,200, so the limit does not bind. The $250,000 minimum credit gives nothing, because accumulated E&P already exceeds $250,000.",
        ),
      ],
      [
        cell("Accumulated taxable income"),
        num(
          356200,
          "$780,000 taxable income + $20,000 dividends received deduction - $163,800 federal income tax - $120,000 dividends paid - $160,000 credit = $356,200.",
        ),
      ],
      [
        cell("Accumulated earnings tax"),
        num(71240, "20% × $356,200 = $71,240. The tax is in addition to the regular income tax."),
      ],
    ]),
    p("**Part 3.** Complete the personal holding company analysis for Kestner Investment Holdings for 2026. Enter the percentage to two decimal places, without the percent sign: for 12.5%, enter 12.50. Enter amounts as whole numbers."),
    grid("phc", [470, 345], [
      [head("Item"), head("Answer")],
      [
        cell("Stock ownership test"),
        pick(
          [
            "Met: five or fewer individuals own more than 50% of the stock in value",
            "Not met: no single individual owns more than 50% of the stock",
            "Not met: Holdings has ten shareholders, and the test applies only to a corporation with five or fewer",
            "Not met: the test counts only shareholders who own 10% or more",
          ],
          "Met: five or fewer individuals own more than 50% of the stock in value",
          "Martin (40%), Paul (20%) and any three of the 5% holders own 75%, more than 50%. The test looks at the five largest individual holdings together, so having ten shareholders does not avoid it. Attributing Paul's shares to his father would only make the result clearer.",
        ),
      ],
      [
        cell("Personal holding company income as a percentage of adjusted ordinary gross income"),
        num(
          72.73,
          "Gross income is $180,000 + $60,000 + $90,000 + $70,000 = $400,000. Ordinary gross income leaves out the $70,000 capital gain, giving $330,000, which is also adjusted ordinary gross income. Personal holding company income is the dividends and interest, $240,000: $240,000 ÷ $330,000 = 72.73%, at least 60%, so the income test is met and Holdings is a personal holding company.",
          decimals(2),
        ),
      ],
      [
        cell("Undistributed personal holding company income ($)"),
        num(
          218000,
          "The tax attributable to the net capital gain is $56,700 - 21% × ($270,000 - $70,000) = $56,700 - $42,000 = $14,700, so the gain adjustment is $70,000 - $14,700 = $55,300. $270,000 + $90,000 dividends received deduction - $56,700 tax - $55,300 - $30,000 dividends paid = $218,000.",
        ),
      ],
      [
        cell("Personal holding company tax ($)"),
        num(43600, "20% × $218,000 = $43,600. Because Holdings is a personal holding company, it is not also subject to the accumulated earnings tax."),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00058: special allocations and payments to a service partner */

const servicePartner: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00058",
  title: "Partnership planning: guaranteed payment or larger profit share, special allocations and substantial economic effect",
  blueprint: "III-D",
  skill: "Application",
  reference: `${planning}/tax-planning-for-partnerships`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "agreement",
      "Partnership Agreement Summary",
      p("**Lumenfold Studio LP**\n**Summary of the limited partnership agreement**"),
      ul(
        "**Business.** Lumenfold, a calendar-year limited partnership, designs and manufactures custom architectural lighting fixtures. It is not a specified service trade or business.",
        "**Ione Etxeberria**, the general partner, holds a 20% interest and runs the business full time.",
        "**Bertrand Achterberg**, the limited partner, holds an 80% interest. He contributed most of the capital and performs no services for Lumenfold.",
        "**Capital accounts** are kept under the §704(b) regulations, and on liquidation the partners receive distributions in line with their positive capital account balances.",
        "**Deficits.** Ione must restore any deficit in her capital account when her interest is liquidated. Bertrand has no obligation to restore a deficit, but the agreement contains a qualified income offset.",
        "**Allocations.** Unless the agreement provides otherwise, every item of income, gain, loss and deduction is allocated 20% to Ione and 80% to Bertrand.",
      ),
    ),
    exhibit(
      "email",
      "Email from Ione Etxeberria",
      fields(
        ["From:", "Ione Etxeberria"],
        ["To:", "Tax manager"],
        ["Sent:", "December 4, 2026"],
        ["Subject:", "Changes to the Lumenfold agreement"],
      ),
      p("Bertrand and I are amending the agreement for next year and want to understand the tax results before we sign. Please apply the rules in effect for 2026."),
      ol(
        "**My compensation.** In a typical year we expect $300,000 of ordinary business income before any payment to me. Plan A pays me a guaranteed payment of $120,000 a year, fixed without regard to Lumenfold's income, and splits the rest 20/80. Plan B pays me no guaranteed payment and splits ordinary business income 50/50. Under Plan A, what happens in a bad year, say one with only $80,000 of ordinary business income before my payment?",
        "**Interest.** Our cash reserves will earn $20,000 of tax-exempt interest and $20,000 of taxable interest next year; the amounts are fixed by the bonds we hold. Bertrand is in the top bracket and I am not, so he proposes allocating all of the tax-exempt interest and $12,000 of the taxable interest to himself, and the other $8,000 of taxable interest to me.",
        "**Depreciation.** In 2028 we plan to buy equipment for cash, with $240,000 of depreciation for that year, and Bertrand wants all of it allocated to him. We project that his capital account at the end of 2028, before that depreciation, will be $210,000, after every adjustment the regulations require. No distributions are planned.",
      ),
      p("Ione"),
    ),
    exhibit(
      "notes",
      "Research Notes",
      p("**Research notes: allocations under §704(b) and Reg. §1.704-1(b)**"),
      ol(
        "An allocation is respected if it has **substantial economic effect**. Otherwise the item is reallocated according to the partners' interests in the partnership.",
        "**Economic effect.** An allocation has economic effect if the agreement (a) keeps capital accounts under the regulations, (b) makes liquidating distributions according to positive capital account balances, and (c) requires a partner with a deficit to restore it.",
        "**Alternate test.** If a partner has no obligation to restore a deficit, but the agreement meets (a) and (b) and contains a qualified income offset, an allocation to that partner has economic effect to the extent it does not create or increase a deficit in the partner's capital account. A qualified income offset requires that, if an unexpected adjustment, allocation or distribution creates a deficit, the partner be allocated income and gain as quickly as possible to eliminate it.",
        "**Substantiality.** Economic effect is not substantial if, when the allocation is agreed, there is a strong likelihood that the partners' capital accounts will end up about the same as they would without the allocation, while the partners' total tax is reduced (a shifting allocation).",
      ),
    ),
  ],
  body: [
    p("Ione Etxeberria and Bertrand Achterberg, the partners of Lumenfold Studio LP, are amending their partnership agreement. Ione has asked about the effects of the changes they are considering. Assume that the basis, at-risk and passive activity rules do not limit any loss. Use the exhibits above."),
    p("**Part 1.** For each item in column A, enter the amount in column B for one year under the plan stated. Enter whole numbers. Enter a loss as a negative number, using a leading minus sign. Report self-employment earnings before the 92.35% adjustment, and if an amount is zero, enter a zero."),
    grid("plans", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Plan A, typical year: Ione's net earnings from self-employment from Lumenfold"),
        num(
          156000,
          "Ordinary business income after the guaranteed payment is $300,000 - $120,000 = $180,000, of which Ione's 20% is $36,000. A general partner's self-employment earnings include both her guaranteed payment for services and her distributive share: $120,000 + $36,000 = $156,000.",
        ),
      ],
      [
        cell("Plan A, typical year: Bertrand's distributive share of ordinary business income"),
        num(144000, "80% × ($300,000 - $120,000) = $144,000. The guaranteed payment is deductible by Lumenfold, so it reduces the income both partners share."),
      ],
      [
        cell("Plan A, typical year: Bertrand's net earnings from self-employment from Lumenfold"),
        num(
          0,
          "A limited partner's self-employment income is limited to guaranteed payments for services. Bertrand performs no services and receives no guaranteed payment, so his $144,000 distributive share is taxable income but not self-employment income.",
        ),
      ],
      [
        cell("Plan B, typical year: Ione's net earnings from self-employment from Lumenfold"),
        num(150000, "With no guaranteed payment, Ione's self-employment earnings are her 50% distributive share as general partner: 50% × $300,000 = $150,000."),
      ],
      [
        cell("Plan A, the $80,000 year: Bertrand's distributive share of ordinary business income (loss)"),
        num(
          -32000,
          "The guaranteed payment is fixed without regard to income, so Lumenfold still deducts $120,000, leaving an ordinary loss of $80,000 - $120,000 = -$40,000. Bertrand's 80% share is -$32,000.",
        ),
      ],
      [
        cell("Plan A, the $80,000 year: Ione's total ordinary income from Lumenfold, the guaranteed payment and her distributive share together"),
        num(
          112000,
          "Ione reports the full $120,000 guaranteed payment as ordinary income and separately takes her 20% share of the $40,000 loss, $8,000: $120,000 - $8,000 = $112,000. The guaranteed payment is taxed to her in full even though Lumenfold has a loss for the year.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select or enter the best answer in column B. Enter the amount as a whole number."),
    grid("allocations", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Under which plan is Ione's qualified business income from Lumenfold larger?"),
        pick(
          [
            "Plan A, because the guaranteed payment is qualified business income",
            "Plan B, because a guaranteed payment is not qualified business income",
            "Neither: her total income from Lumenfold, and so her qualified business income, is about the same under both plans",
            "Neither: a general partner's income from the partnership is never qualified business income",
          ],
          "Plan B, because a guaranteed payment is not qualified business income",
          "Qualified business income excludes guaranteed payments. Under Plan A only Ione's $36,000 distributive share is qualified business income; under Plan B all of her $150,000 share is.",
        ),
      ],
      [
        cell("Will the proposed allocation of interest be respected?"),
        pick(
          [
            "Yes: the allocations have economic effect, because they increase Bertrand's capital account and cannot create a deficit in it, so they must be respected",
            "Yes: allocations of investment income are not tested under §704(b)",
            "No: the capital accounts will end up the same as under the 20/80 split while the partners' total tax falls, so the economic effect is not substantial",
            "No: a limited partner cannot receive a special allocation of income",
          ],
          "No: the capital accounts will end up the same as under the 20/80 split while the partners' total tax falls, so the economic effect is not substantial",
          "Under the 20/80 split Bertrand would receive $16,000 + $16,000 = $32,000 of interest and Ione $8,000. Under the proposal Bertrand receives $20,000 + $12,000 = $32,000 and Ione $8,000, so the capital accounts are the same, and the amounts are certain. Only the tax changes, because the tax-exempt interest goes to the partner in the higher bracket. That is a shifting allocation: the allocations have economic effect, but it is not substantial, so the interest is allocated 20/80.",
        ),
      ],
      [
        cell("What does the qualified income offset in the agreement require?"),
        pick(
          [
            "If an unexpected adjustment, allocation or distribution creates a deficit in Bertrand's capital account, he must be allocated income and gain as quickly as possible to eliminate it",
            "Bertrand must contribute cash to restore any deficit in his capital account when his interest is liquidated, by the end of that tax year or within 90 days after the liquidation, if later",
            "Ione must be allocated income equal to any losses allocated to Bertrand",
            "Bertrand's share of losses each year is limited to his outside basis",
          ],
          "If an unexpected adjustment, allocation or distribution creates a deficit in Bertrand's capital account, he must be allocated income and gain as quickly as possible to eliminate it",
          "A qualified income offset is the substitute for a deficit restoration obligation under the alternate test. It does not require Bertrand to contribute anything; it requires future income and gain to be allocated to him to eliminate an unexpected deficit.",
        ),
      ],
      [
        cell("Of the $240,000 of 2028 depreciation allocated to Bertrand, what amount has economic effect? ($)"),
        num(
          210000,
          "Bertrand has no deficit restoration obligation, but the agreement keeps capital accounts properly, liquidates by positive balances and contains a qualified income offset, so the alternate test applies. The allocation has economic effect to the extent it does not create a deficit: his projected $210,000 capital account. The other $30,000 is reallocated according to the partners' interests in the partnership.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00059: §1244 stock, worthless securities and netting -------- */

const smallBusinessStock: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00059",
  title: "Section 1244 stock, worthless securities and capital loss netting on a joint return",
  blueprint: "IV-B",
  skill: "Application",
  reference: `${property}/gains-and-losses-on-asset-disposition`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "stocks",
      "Closely Held Stock",
      p("**Oskar and Sunniva Rautio**\n**Notes on closely held stock, prepared from the clients' records**"),
      ol(
        "**Tidepool Robotics Inc.** In March 2021 Oskar paid $120,000 cash for shares newly issued to him by Tidepool, a domestic C corporation. Including his payment, Tidepool had received $750,000 in total for its stock. In each of its five years before it failed, more than half of Tidepool's gross receipts came from selling the robots it built. In August 2026 Tidepool's lender foreclosed on all of its assets, and its shares became worthless.",
        "**Brightfern Analytics Inc.** In June 2023 Brightfern issued shares to Sunniva for consulting services, and she included their $15,000 value in income. Brightfern met every requirement for §1244 stock when it issued them. In April 2026 Sunniva sold the shares for $2,000.",
        "**Cobble Hill Ceramics Inc.** On November 10, 2025, Oskar bought shares from Cobble Hill's founder for $30,000. In February 2026 Cobble Hill closed, its creditors took all of its assets, and its shares became worthless.",
        "**Gullwing Marine Inc.** Oskar bought shares of Gullwing, a listed company, in 2022 for $25,000. They were worth $3,000 on December 31, 2026. They are still traded, and Oskar still owns them.",
      ),
    ),
    exhibit(
      "brokerage",
      "Other 2026 Capital Items",
      table(
        ["Item", "Amount ($)"],
        [
          ["Gain on listed stock bought April 10, 2026, and sold September 22, 2026", "12,000"],
          ["Gain on mutual fund shares bought in 2019 and sold in 2026", "9,000"],
          ["Capital gain distributions from a mutual fund (Form 1099-DIV)", "4,000"],
          ["Short-term capital loss carryover from 2025", "(2,000)"],
        ],
        { widths: [null, 130], align: MONEY2 },
      ),
      p("The Rautios have no long-term capital loss carryover, no §1231 gains or losses and no other capital transactions for 2026. They file a joint return."),
    ),
  ],
  body: [
    p("Oskar and Sunniva Rautio have invested in several closely held corporations, and some of the investments failed in 2026. You are preparing their 2026 joint return. Use the exhibits above."),
    p("**Part 1.** For each stock in column A, enter in columns B and C the ordinary loss and the capital loss the Rautios recognize for 2026. Enter losses as positive whole numbers. If an amount is zero, enter a zero."),
    grid("losses", [330, 240, 245], [
      [head("Stock"), head("Ordinary loss ($)"), head("Capital loss ($)")],
      [
        cell("Tidepool Robotics Inc."),
        num(
          100000,
          "Oskar bought the shares from Tidepool for cash, Tidepool had received no more than $1,000,000 for its stock, and it drew most of its receipts from an operating business, so the shares are §1244 stock. The loss is ordinary up to $100,000 a year on a joint return.",
        ),
        num(20000, "The $120,000 loss is ordinary only up to the $100,000 joint limit. The other $20,000 is a capital loss, long-term because Oskar held the shares since 2021."),
      ],
      [
        cell("Brightfern Analytics Inc."),
        num(
          0,
          "Section 1244 covers only stock issued for money or other property. Shares issued for services do not qualify, even though Brightfern otherwise met the requirements.",
        ),
        num(
          13000,
          "Sunniva's basis is the $15,000 she included in income. $15,000 - $2,000 = $13,000, a long-term capital loss because she held the shares from June 2023 to April 2026.",
        ),
      ],
      [
        cell("Cobble Hill Ceramics Inc."),
        num(0, "Only the original holder who bought the shares from the corporation gets an ordinary loss under §1244. Oskar bought his shares from the founder."),
        num(30000, "Shares that become completely worthless are treated as sold for $0, so Oskar's whole $30,000 basis is a capital loss."),
      ],
      [
        cell("Gullwing Marine Inc."),
        num(0, "A decline in value is not deductible while the shares still have value and are unsold. Oskar recognizes no loss on Gullwing for 2026."),
        num(0, "The $22,000 decline will be recognized only when Oskar sells the shares or they become completely worthless."),
      ],
    ]),
    p("**Part 2.** Select the holding period of the Cobble Hill loss."),
    grid("holding", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Is the Cobble Hill loss short-term or long-term, and why?"),
        pick(
          [
            "Short-term, because the shares became worthless in February 2026, less than one year after Oskar bought them on November 10, 2025",
            "Long-term, because worthless stock is treated as sold on the last day of the year in which it becomes worthless",
            "Long-term, because Oskar's holding period includes the founder's holding period",
            "Short-term, because a loss on stock bought from another shareholder is always short-term",
          ],
          "Long-term, because worthless stock is treated as sold on the last day of the year in which it becomes worthless",
          "The deemed sale date also sets the holding period: Oskar is treated as selling the shares on December 31, 2026, more than one year after he bought them on November 10, 2025. A purchase for cash does not take the seller's holding period.",
        ),
      ],
    ]),
    p("**Part 3.** For each item in column A, enter the 2026 amount in column B. Enter whole numbers. Enter a net loss in the first two rows as a negative number, using a leading minus sign, and enter the deduction and the carryover as positive amounts."),
    grid("netting", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Net short-term capital gain (loss)"),
        num(10000, "The $12,000 gain on stock held five months, less the $2,000 short-term carryover from 2025: $10,000."),
      ],
      [
        cell("Net long-term capital gain (loss)"),
        num(
          -50000,
          "Long-term gains are the $9,000 mutual fund gain and the $4,000 of capital gain distributions, $13,000. Long-term losses are $20,000 (Tidepool, above the §1244 limit) + $13,000 (Brightfern) + $30,000 (Cobble Hill) = $63,000. $13,000 - $63,000 = -$50,000.",
        ),
      ],
      [
        cell("Capital loss deducted against ordinary income"),
        num(3000, "Netting the two groups gives a net capital loss of $10,000 - $50,000 = -$40,000. A joint return deducts up to $3,000 of it against ordinary income. The $100,000 §1244 loss is ordinary and is deducted in full, outside this limit."),
      ],
      [
        cell("Long-term capital loss carried over to 2027"),
        num(
          37000,
          "The $10,000 net short-term gain absorbs part of the long-term loss, leaving $40,000, all long-term. The $3,000 deducted comes out of it, so $37,000 carries over to 2027 as a long-term capital loss, with no short-term carryover.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00060: gift loans and a sale to a controlled corporation ---- */

const characterPicker = picker([
  "All ordinary income under §1239",
  "Section 1231 gain, of which $130,000 is unrecaptured §1250 gain",
  "Ordinary income of $130,000 under §1250 and §1231 gain of $20,000",
  "Long-term capital gain, all taxed at 15% or 20%",
]);

const familyLoans: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00060",
  title: "Related parties: gift loans under §7872 and a sale of depreciable property to a controlled corporation under §1239",
  blueprint: "IV-C",
  skill: "Application",
  reference: `${property}/related-party-transactions`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "loans",
      "Family Loans",
      p("**Walter Brisbane**\n**Interest-free loans outstanding for all of 2026**"),
      table(
        ["Borrower", "Relationship", "Amount ($)", "Use of the money"],
        [
          ["Calvin Brisbane", "Son", "8,000", "Bought a car"],
          ["Calvin Brisbane", "Son", "90,000", "Down payment on a home"],
          ["Petronella Brisbane", "Daughter", "9,500", "Bought dividend-paying stock"],
          ["Lucan Brisbane", "Nephew", "150,000", "Started a landscaping business"],
        ],
        { widths: [190, 130, 120, null], align: ["left", "left", "right", "left"] },
      ),
      p("Net investment income for 2026: Calvin $800, Petronella $1,400 and Lucan $2,500."),
      p("Each loan is a demand loan made as a gift, with no interest charged. Walter has no other loans to these borrowers, and tax avoidance was not a principal purpose of any loan. Use a short-term applicable federal rate of 4% for all of 2026, and ignore compounding."),
    ),
    exhibit(
      "sale",
      "Sale to Brisbane Millwork",
      p("**Brisbane Millwork Inc.**"),
      p("Brisbane Millwork, a C corporation, makes custom cabinetry. Its stock is owned by Walter (30%), his son Calvin (25%) and unrelated investors (45%)."),
      p("On October 1, 2026, Walter retired from the cabinet repair shop he had run for many years as a sole proprietorship and sold its real estate and equipment to Brisbane Millwork for cash at fair market value. Brisbane Millwork will use all of the property in its business."),
      table(
        ["Asset", "Cost ($)", "Depreciation taken ($)", "Sale price ($)"],
        [
          ["Building (straight-line depreciation)", "400,000", "130,000", "420,000"],
          ["Land under the building", "80,000", "0", "110,000"],
          ["Woodworking equipment", "90,000", "90,000", "50,000"],
        ],
        { widths: [null, 120, 150, 120], align: ["left", "right", "right", "right"] },
      ),
      p("Walter bought all of the assets more than one year ago and used them only in his shop."),
    ),
  ],
  body: [
    p("Walter Brisbane, a widower, has made interest-free loans to members of his family and has sold the assets of his business to a corporation in which he and his son own stock. You are preparing his 2026 return and his 2026 gift tax analysis. Use the exhibits above."),
    p("**Part 1.** For each borrower in column A, enter in column B the interest income Walter reports for 2026 under §7872 and in column C the amount of his gift to the borrower from forgone interest. Enter whole numbers. If an amount is zero, enter a zero."),
    grid("loans", [270, 270, 275], [
      [head("Borrower"), head("Walter's interest income ($)"), head("Gift from forgone interest ($)")],
      [
        cell("Calvin (both loans)"),
        num(
          0,
          "Walter's loans to Calvin total $98,000, so the $10,000 de minimis exception is not available, but they do not exceed $100,000. For income tax, imputed interest is then limited to Calvin's net investment income, and because that is $1,000 or less ($800), it is treated as zero.",
        ),
        num(3920, "The net investment income limit applies only for income tax. For gift tax, Walter gives Calvin the full forgone interest: $98,000 × 4% = $3,920."),
      ],
      [
        cell("Petronella"),
        num(
          380,
          "The $10,000 de minimis exception does not cover a loan used to buy income-producing assets, and Petronella bought stock. Forgone interest is $9,500 × 4% = $380. The $100,000 limit caps it at her net investment income, $1,400, which is more than $1,000 and more than $380, so Walter reports all $380.",
        ),
        num(380, "Petronella is treated as receiving a gift of the forgone interest, $380, and paying it back to Walter as interest."),
      ],
      [
        cell("Lucan"),
        num(
          6000,
          "Gift loans to a borrower that total more than $100,000 get no net investment income limit, so all of the forgone interest is imputed: $150,000 × 4% = $6,000. A nephew is treated the same as any other donee.",
        ),
        num(6000, "Walter is treated as giving Lucan $6,000, the forgone interest, which Lucan is treated as paying back as interest."),
      ],
    ]),
    p("**Part 2.** For each asset in column A, enter in columns B and C Walter's ordinary income and §1231 gain on the sale to Brisbane Millwork. Enter whole numbers. If an amount is zero, enter a zero."),
    grid("sale", [330, 240, 245], [
      [head("Asset"), head("Ordinary income ($)"), head("Section 1231 gain ($)")],
      [
        cell("Building"),
        num(
          150000,
          "Adjusted basis is $400,000 - $130,000 = $270,000, so the gain is $420,000 - $270,000 = $150,000. Walter is related to Brisbane Millwork under §1239, and the building is depreciable in its hands, so all of the gain, not just the depreciation, is ordinary income.",
        ),
        num(0, "Section 1239 makes the entire building gain ordinary, so none of it is §1231 gain."),
      ],
      [
        cell("Land"),
        num(0, "Section 1239 applies only to property that is depreciable in the buyer's hands. Land is not depreciable."),
        num(30000, "$110,000 - $80,000 = $30,000. The land was used in Walter's business and held more than one year, so the gain is §1231 gain."),
      ],
      [
        cell("Equipment"),
        num(50000, "The equipment's adjusted basis is $0, so the gain is $50,000, less than the $90,000 of depreciation taken. Section 1245 recapture alone makes it ordinary, and §1239 gives the same result."),
        num(0, "The whole equipment gain is ordinary, so none of it is §1231 gain."),
      ],
    ]),
    p("**Part 3.** Select the best answer for each question. " + ANY_TIMES),
    grid("related", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Why are Walter and Brisbane Millwork related persons under §1239?"),
        pick(
          [
            "Walter owns 30% directly and is treated as owning Calvin's 25%, so he owns more than 50% of the stock in value",
            "Walter is an officer of the corporation, and any officer is related to his corporation",
            "Walter owns 30% of the stock directly, which is more than the 20% ownership threshold for §1239, so no attribution is needed",
            "They are not related, because Walter owns only 30% of the stock directly",
          ],
          "Walter owns 30% directly and is treated as owning Calvin's 25%, so he owns more than 50% of the stock in value",
          "A person and an entity are related under §1239 when the person owns more than 50% of the value of the corporation's stock, counting stock owned by family members under the §267(c) rules. A parent is treated as owning a child's shares: 30% + 25% = 55%. There is no 20% threshold in §1239, and 30% alone would not be enough.",
        ),
      ],
      [
        cell("What is the character of the actual $150,000 gain on the building?"),
        characterPicker(
          "All ordinary income under §1239",
          "Because Walter and the corporation are related and the building is depreciable by the buyer, §1239 overrides the usual §1231 and §1250 treatment and makes the whole gain ordinary.",
        ),
      ],
      [
        cell("Suppose instead that the 25% held by Calvin were owned by an unrelated business associate. What would be the character of the $150,000 gain on the building?"),
        characterPicker(
          "Section 1231 gain, of which $130,000 is unrecaptured §1250 gain",
          "Walter would own only 30%, so §1239 would not apply. An individual's building depreciated on the straight-line method has no §1250 recapture as ordinary income. The whole gain is §1231 gain, and the part equal to the $130,000 of depreciation is unrecaptured §1250 gain, taxed at up to 25% if it ends up as long-term capital gain.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  vacationHome,
  materialParticipation,
  debtBasis,
  partnershipElections,
  trustTypes,
  exemptMemo,
  penaltyTaxes,
  servicePartner,
  smallBusinessStock,
  familyLoans,
];
