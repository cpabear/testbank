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
  rul,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-REG-00031: credits ------------------------------------------------ */

const REFUNDABLE = ["Fully refundable", "Partly refundable", "Nonrefundable"];
const refundable = picker(REFUNDABLE);

/* ---- TBS-REG-00032: estimated tax ------------------------------------------ */

const SAFE_HARBOR = [
  "90% of the 2026 tax",
  "100% of the 2026 tax",
  "100% of the 2025 tax",
  "110% of the 2025 tax",
];

const DECEMBER_WITHHOLDING = [
  "No penalty, because withholding is treated as paid in equal parts on the four due dates",
  "The same penalty, because the extra amount was withheld after the third due date",
  "A penalty only on the fourth installment, because December withholding counts only toward that installment",
  "A larger penalty, because withholding is applied to the installments in the order it is withheld",
];

/* ---- TBS-REG-00033: net investment income tax ------------------------------ */

const NIIT_TREATMENT = [
  "Net investment income and MAGI",
  "MAGI only",
  "Net investment income only",
  "Neither",
];
const niit = picker(NIIT_TREATMENT);

/* ---- TBS-REG-00035: year of death ------------------------------------------ */

const DEATH_TREATMENT = [
  "Gross income on the 2026 joint return",
  "Deduction for AGI on the 2026 joint return",
  "Income of Harold's estate, as income in respect of a decedent",
  "Not income or a deduction to anyone",
];
const death = picker(DEATH_TREATMENT);

/* ---- TBS-REG-00036: Schedule C --------------------------------------------- */

const WHERE_DEDUCTED = [
  "Deduction on Schedule C",
  "Adjustment to income on Schedule 1",
  "Itemized deduction on Schedule A",
  "Short-term capital loss on Schedule D",
  "Not deductible",
];
const whereDeducted = picker(WHERE_DEDUCTED);

/* ---- TBS-REG-00037: Schedule M-1 ------------------------------------------- */

const DRD_PLACEMENT = [
  "Subtracted on Schedule M-1, line 7",
  "Subtracted on Schedule M-1, line 8",
  "Deducted after line 28 of Form 1120, as a special deduction",
  "Not allowed, because Tamsin Ridge owns less than 80% of Pinecrest",
];

/* ---- TBS-REG-00038: charitable contributions and the DRD ------------------- */

const DRD_RATE = ["0%", "50%", "65%", "100%"];
const drdRate = picker(DRD_RATE);

/* ---- TBS-REG-00040: NOL and capital loss carryovers ------------------------ */

const LAST_YEAR = ["2026", "2027", "2029", "2031", "No limit"];
const CARRYOVER_CHARACTER = ["Long-term capital loss", "Short-term capital loss", "Ordinary loss"];
const NOL_PERIOD = ["2 years back and 20 years forward", "20 years forward", "5 years forward", "Forward indefinitely"];

export const simulations: TbsQuestion[] = [
  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00031",
    title: "Child tax credit, American opportunity credit and earned income credit",
    blueprint: "IV-F",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/tax-computation-and-credits",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "organizer",
        "Client Organizer",
        p("**Renata Okafor**\n**2026 client organizer: household**"),
        table(
          ["Name", "Relationship", "Age on 12/31/2026", "Notes"],
          [
            ["Milo Okafor", "Son", "9", "Lived with Renata all year."],
            [
              "Tessa Okafor",
              "Daughter",
              "19",
              "Full-time first-year student in a bachelor's degree program since August 2026. Lived with Renata all year apart from temporary absences at college. No felony drug conviction.",
            ],
            [
              "Grace Adeyemi",
              "Mother",
              "68",
              "Lived with Renata all year. Renata provides over half of her support, and she has no gross income.",
            ],
          ],
          { widths: [130, 100, 110, null] },
        ),
        p(
          "Renata is 41, unmarried, and files as head of household. She, Milo, Tessa and Grace each have a social security number valid for employment, issued before the return's due date. All three are Renata's dependents for 2026, and no one else can claim any of them.",
        ),
      ),
      exhibit(
        "income",
        "Income Documents and Draft Return",
        table(
          ["Document", "Item", "Amount ($)"],
          [
            ["Form W-2, Brookhaven Medical Group", "Wages", "31,000"],
            ["Form W-2, Brookhaven Medical Group", "Federal income tax withheld", "1,150"],
            ["Form 1099-INT, Hearthstone Credit Union", "Interest income", "300"],
          ],
          { widths: [290, null, 120], align: ["left", "left", "right"] },
        ),
        p("Draft 2026 Form 1040, prepared by the staff accountant:"),
        table(
          ["Line", "Amount ($)"],
          [
            ["Adjusted gross income (also modified AGI for every credit)", "31,300"],
            ["Taxable income", "7,150"],
            ["Tax before credits", "715"],
          ],
          { widths: [null, 120], align: ["left", "right"] },
        ),
        p("Renata has no other income, adjustments, or credits."),
      ),
      exhibit(
        "college",
        "Tessa's College Costs",
        p("**Larchmont State University**\n**Form 1098-T for Tessa Okafor, 2026, and Renata's records**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Form 1098-T, box 1: payments received for qualified tuition and related expenses", "6,800"],
            ["Form 1098-T, box 5: scholarships or grants (a federal Pell grant applied to tuition)", "3,600"],
            ["Room and board in a university residence hall", "7,000"],
            ["Textbooks required for Tessa's courses, bought at an off-campus bookstore", "500"],
            ["Campus parking permit", "150"],
          ],
          { widths: [null, 120], align: ["left", "right"] },
        ),
        p(
          "The Pell grant is excluded from Tessa's gross income, and no part of it is to be included. Renata paid all of the remaining costs in 2026 from her savings. This is the first year Tessa has attended any college.",
        ),
      ),
      exhibit(
        "amounts",
        "2026 Credit Amounts",
        p("**Amounts to use for 2026** (from the firm's tax research file)"),
        table(
          ["Credit", "Amounts for 2026"],
          [
            [
              "Child tax credit",
              "$2,200 for each qualifying child under age 17 at year-end. Refundable portion (additional child tax credit): up to $1,700 for each qualifying child, limited to 15% of earned income above $2,500. Phase-out begins at modified AGI of $200,000 for a head of household.",
            ],
            ["Credit for other dependents", "$500 for each dependent who is not a qualifying child for the child tax credit. Nonrefundable."],
            [
              "American opportunity credit",
              "100% of the first $2,000 of qualified expenses plus 25% of the next $2,000, per eligible student. 40% of the credit is refundable. Phase-out from modified AGI of $80,000 to $90,000 (head of household).",
            ],
            [
              "Earned income credit, one qualifying child",
              "34% of earned income up to $13,020 (maximum $4,427), reduced by 15.98% of the greater of AGI or earned income above $23,890.",
            ],
            [
              "Earned income credit, two qualifying children",
              "40% of earned income up to $18,290 (maximum $7,316), reduced by 21.06% of the greater of AGI or earned income above $23,890.",
            ],
            ["Earned income credit, all taxpayers", "No credit if investment income exceeds $12,200."],
          ],
          { widths: [190, null] },
        ),
      ),
    ],
    body: [
      p(
        "Renata Okafor is a client of your firm. The staff accountant has drafted her 2026 Form 1040 but has not yet computed her credits. Use the exhibits to compute the credits and the refund.",
      ),
      p(
        "For each credit in column A, enter in column B the amount of the credit Renata is entitled to for 2026, before it is applied against her tax and before any limit based on tax. In column C, select how the credit is treated once it is applied. Compute the earned income credit with the amounts in the *2026 Credit Amounts* exhibit, not the IRS table, and round it to the nearest dollar. Enter whole numbers, and enter 0 if Renata is entitled to none of a credit. " +
          ANY_TIMES,
      ),
      grid("credits", [250, 190, 220], [
        [head("Credit"), head("Credit amount ($)"), head("Treatment")],
        [
          cell("Child tax credit"),
          num(
            2200,
            "Only Milo is a qualifying child for the child tax credit, because the child must be under 17 at year-end and Tessa is 19. The credit is 1 × $2,200 = $2,200, with no phase-out at modified AGI of $31,300.",
          ),
          refundable(
            "Partly refundable",
            "The child tax credit is nonrefundable except for the additional child tax credit, which is refundable up to $1,700 for each qualifying child, limited to 15% of earned income above $2,500.",
          ),
        ],
        [
          cell("Credit for other dependents"),
          num(
            1000,
            "Tessa (19, a full-time student) and Grace (a dependent parent) are dependents who are not qualifying children for the child tax credit, so each gives $500: 2 × $500 = $1,000. Milo does not count here, because he gives the child tax credit instead.",
          ),
          refundable(
            "Nonrefundable",
            "The credit for other dependents has no refundable portion. It can reduce tax to zero, and any excess is lost.",
          ),
        ],
        [
          cell("American opportunity credit"),
          num(
            2425,
            "Qualified expenses are tuition of $6,800, less the tax-free Pell grant of $3,600, plus the $500 of required textbooks, which count even though they were bought off campus: $3,700. Room and board and parking do not qualify. The credit is $2,000 + 25% × ($3,700 - $2,000) = $2,425.",
          ),
          refundable(
            "Partly refundable",
            "Forty percent of the American opportunity credit is refundable and 60% is nonrefundable.",
          ),
        ],
        [
          cell("Earned income credit"),
          num(
            5755,
            "Milo and Tessa are both qualifying children for the earned income credit: Tessa is under 24 and a full-time student. Investment income of $300 is under $12,200. With two qualifying children, $7,316 - 21.06% × ($31,300 - $23,890) = $7,316 - $1,561 = $5,755. The phase-out uses AGI of $31,300 because it is greater than earned income of $31,000.",
          ),
          refundable(
            "Fully refundable",
            "The earned income credit is refundable in full: it is treated like a payment of tax, and any amount above the tax is paid to Renata.",
          ),
        ],
      ]),
      p(
        "The draft return applies the nonrefundable part of the American opportunity credit against the tax before the child tax credit and the credit for other dependents, as the credit limit worksheet for Schedule 8812 does. Enter the following amounts for Renata's 2026 return. Enter whole numbers.",
      ),
      grid("return", [440, 220], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Additional child tax credit (refundable)"),
          num(
            1700,
            "The $1,455 nonrefundable part of the American opportunity credit (60% × $2,425) reduces the $715 tax to zero, so none of the $3,200 of child tax credit and credit for other dependents is used against tax. The refundable part is the least of the unused child tax credit ($2,200), $1,700 for each qualifying child under 17 (1 × $1,700 = $1,700), and 15% × ($31,000 - $2,500) = $4,275: $1,700. The credit for other dependents has no refundable part.",
          ),
        ],
        [
          cell("Refund"),
          num(
            9575,
            "Tax after nonrefundable credits is $0. Refundable credits and payments are the refundable American opportunity credit of $970 (40% × $2,425), the additional child tax credit of $1,700, the earned income credit of $5,755, and withholding of $1,150: $9,575, all refunded.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00032",
    title: "Estimated tax: safe harbors and the underpayment penalty",
    blueprint: "IV-F",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/other-individual-taxes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "prior",
        "2025 Return Summary",
        p("**Theo and Mia Laurent**\n**2025 Form 1040, married filing jointly (filed April 10, 2026)**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Adjusted gross income", "172,000"],
            ["Taxable income", "139,800"],
            ["Total tax", "30,000"],
            ["Federal income tax withheld", "10,800"],
            ["Estimated tax payments", "19,000"],
          ],
          { widths: [null, 140], align: ["left", "right"] },
        ),
        p("The 2025 return covered a full 12-month tax year."),
      ),
      exhibit(
        "draft",
        "2026 Draft Return Summary",
        p("**Theo and Mia Laurent**\n**Draft 2026 Form 1040, married filing jointly**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Adjusted gross income", "214,500"],
            ["Total tax, including self-employment tax", "38,400"],
            ["Refundable credits", "0"],
            ["Federal income tax withheld from Mia's wages", "12,000"],
            ["Estimated tax payments", "23,000"],
            ["Balance due with the return", "3,400"],
          ],
          { widths: [null, 140], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "payments",
        "Record of 2026 Payments",
        table(
          ["Payment", "Date", "Amount ($)"],
          [
            ["Estimated tax, first installment", "4/15/2026", "4,000"],
            ["Estimated tax, second installment", "6/15/2026", "4,000"],
            ["Estimated tax, third installment", "9/15/2026", "6,000"],
            ["Estimated tax, fourth installment", "1/15/2027", "9,000"],
          ],
          { widths: [null, 120, 120], align: ["left", "left", "right"] },
        ),
        p(
          "Mia's employer withheld $7,000 from her paychecks from January through November and $5,000 from her December paychecks, after she filed a new Form W-4 in late November. The Laurents have not elected to treat any withholding as paid on the dates it was actually withheld.",
        ),
      ),
      exhibit(
        "email",
        "Email from Theo Laurent",
        fields(
          ["From:", "Theo Laurent"],
          ["To:", "Your firm"],
          ["Sent:", "February 9, 2027"],
          ["Subject:", "Estimated tax"],
        ),
        p(
          "My landscape design practice had a much better year than we expected, so I sent a larger payment in January. Since our payments and Mia's withholding came to more than last year's tax, I assume there is no penalty. We expect 2027 income to drop back to the 2025 level, so please tell us what to pay each quarter next year as well.",
        ),
        p("Theo"),
      ),
    ],
    body: [
      p(
        "Theo and Mia Laurent, clients of your firm, file jointly. Theo is a self-employed landscape architect, and Mia is an employee. You are completing Form 2210 for their 2026 return to determine whether they owe a penalty for underpaying estimated tax.",
      ),
      p(
        "Use the regular method of Form 2210, not the annualized income installment method. Apply each payment first to any underpayment of an earlier installment, then to the current installment. Assume an underpayment rate of 7% a year for every period and a 365-day year. The number of days from each due date to the next is as follows: April 15 to June 15, 2026, 61 days; June 15 to September 15, 2026, 92 days; September 15, 2026 to January 15, 2027, 122 days.",
      ),
      p("Select the amount on which the Laurents' required annual payment is based."),
      grid("basis", [440, 260], [
        [head("Item"), head("Basis of the required annual payment")],
        [
          cell("The Laurents' required annual payment for 2026 is the lesser of two amounts. The lesser amount is"),
          pick(
            SAFE_HARBOR,
            "110% of the 2025 tax",
            "The required annual payment is the lesser of 90% of the 2026 tax (90% × $38,400 = $34,560) and the prior-year amount. Because 2025 AGI of $172,000 exceeded $150,000, the prior-year amount is 110% of the 2025 tax, $33,000, which is the lesser.",
          ),
        ],
      ]),
      p("Enter the following amounts. Enter whole numbers, and enter 0 if there is no underpayment."),
      grid("amounts", [440, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Required annual payment"),
          num(
            33000,
            "The lesser of 90% × $38,400 = $34,560 and 110% × $30,000 = $33,000. The 110% rule applies because 2025 AGI exceeded $150,000, and the 2025 return covered a full 12-month year.",
          ),
        ],
        [
          cell("Required installment for each due date"),
          num(8250, "Each required installment is 25% of the required annual payment: $33,000 ÷ 4 = $8,250."),
        ],
        [
          cell("Underpayment of the installment due April 15, 2026"),
          num(
            1250,
            "Withholding of $12,000 is treated as paid in equal parts on the four due dates, $3,000 each, whenever it was actually withheld. Paid by April 15: $3,000 + $4,000 = $7,000, against $8,250 required, an underpayment of $1,250.",
          ),
        ],
        [
          cell("Underpayment of the installment due June 15, 2026"),
          num(
            2500,
            "The June payments of $7,000 ($3,000 of withholding and $4,000 of estimated tax) first cure the $1,250 April underpayment, leaving $5,750 for the June installment: $8,250 - $5,750 = $2,500. Cumulatively, $16,500 was required and $14,000 paid.",
          ),
        ],
        [
          cell("Underpayment of the installment due September 15, 2026"),
          num(
            1750,
            "The September payments of $9,000 ($3,000 + $6,000) first cure the $2,500 June underpayment, leaving $6,500: $8,250 - $6,500 = $1,750. Cumulatively, $24,750 was required and $23,000 paid.",
          ),
        ],
        [
          cell("Underpayment of the installment due January 15, 2027"),
          num(
            0,
            "The January payments of $12,000 ($3,000 of withholding and the $9,000 payment) cure the $1,750 September underpayment and cover the $8,250 installment, with $2,000 to spare. A large final payment does not go back to cure the earlier installments, which were underpaid for the periods before it.",
          ),
        ],
        [
          cell("Total underpayment penalty, rounded to the nearest dollar"),
          num(
            100,
            "Each underpayment runs until the next payment cures it: $1,250 × 7% × 61/365 = $15, $2,500 × 7% × 92/365 = $44, and $1,750 × 7% × 122/365 = $41, for $100. The penalty applies even though total payments of $35,000 exceed the required $33,000, because the penalty is figured installment by installment.",
          ),
        ],
      ]),
      p(
        "Suppose instead that the Laurents had made no January payment, and Mia had arranged for $9,000 more to be withheld from her December paychecks (total withholding of $21,000). Select the result.",
      ),
      grid("alternative", [300, 400], [
        [head("Item"), head("Result")],
        [
          cell("Underpayment penalty for 2026 under these facts"),
          pick(
            DECEMBER_WITHHOLDING,
            DECEMBER_WITHHOLDING[0],
            "Unless the taxpayer elects otherwise, withholding is treated as paid in equal parts on the due dates. $21,000 ÷ 4 = $5,250 a date, so payments are $9,250 by April 15, $9,250 by June 15, $11,250 by September 15 and $5,250 by January 15. Each date's cumulative payments ($9,250, $18,500, $29,750, $35,000) cover the cumulative required amount ($8,250, $16,500, $24,750, $33,000), so there is no penalty.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00033",
    title: "Net investment income tax: net investment income, MAGI and the tax",
    blueprint: "IV-F",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/other-individual-taxes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "documents",
        "Summary of 2026 Tax Documents",
        p("**Daniel and Ines Marchetti**\n**Information returns received for 2026**"),
        table(
          ["Document", "Payer or entity", "Item", "Amount ($)"],
          [
            ["Form W-2", "Corvid Logistics LLC", "Daniel's wages", "172,000"],
            ["Form 1099-INT", "Harbor National Bank", "Taxable interest", "3,400"],
            ["Form 1099-INT", "Fairlane Securities", "Tax-exempt interest on municipal bonds (box 8)", "5,200"],
            ["Form 1099-DIV", "Fairlane Securities", "Ordinary dividends, all qualified", "8,600"],
            ["Form 1099-B", "Fairlane Securities", "Net long-term capital gain on sales of stock", "12,500"],
            ["Form 1099-R", "Westmark IRA Custodian", "Taxable distribution from Ines's traditional IRA", "20,000"],
            [
              "Schedule K-1 (Form 1120-S)",
              "Marchetti Garden Studio, Inc.",
              "Ines's share of ordinary business income",
              "46,000",
            ],
            ["Form 5498-SA", "Harbor National Bank", "Contribution to Daniel's health savings account", "8,000"],
          ],
          { widths: [150, 170, null, 100], align: ["left", "left", "left", "right"] },
        ),
      ),
      exhibit(
        "notes",
        "Notes from Client Meeting",
        p("**Daniel and Ines Marchetti, 2026 return**\n**Notes from meeting of February 18, 2027**"),
        ul(
          "Ines owns all of the stock of Marchetti Garden Studio, Inc., an S corporation that designs and installs gardens. She works in the business full time, about 1,900 hours in 2026. It is not a business of trading in financial instruments or commodities.",
          "The couple owns a condominium rented to unrelated tenants all year. A management company runs it, and neither spouse materially participates. Net rental income after expenses and depreciation is $9,500.",
          "On May 20, 2026, they sold the home they had owned and lived in as their principal residence for 11 years, at a gain of $565,000. They qualify for the full $500,000 exclusion for a joint return.",
          "In August, Daniel received $100,000 of proceeds from a life insurance policy on his late father's life.",
          "The health savings account contribution is deductible in full as an adjustment to income. The couple has no other adjustments and no foreign income.",
        ),
      ),
    ],
    body: [
      p(
        "Daniel and Ines Marchetti file a joint return for 2026. You are preparing their Form 8960, *Net Investment Income Tax*, from the documents summarized in the exhibits.",
      ),
      p(
        "For each item in column A, select in column B whether it is included in net investment income, in modified adjusted gross income (MAGI) for the net investment income tax, in both, or in neither. " +
          ANY_TIMES,
      ),
      grid("items", [400, 300], [
        [head("Item"), head("Included in")],
        [
          cell("Tax-exempt interest on municipal bonds, $5,200"),
          niit(
            "Neither",
            "Tax-exempt interest is excluded from gross income, so it is not in AGI or in MAGI for this tax, and net investment income does not include it.",
          ),
        ],
        [
          cell("Net long-term capital gain on sales of stock, $12,500"),
          niit(
            "Net investment income and MAGI",
            "Net gain from the sale of property held for investment, such as stock, is net investment income, and it is part of AGI.",
          ),
        ],
        [
          cell("Taxable distribution from a traditional IRA, $20,000"),
          niit(
            "MAGI only",
            "Distributions from IRAs and qualified retirement plans are excluded from net investment income, but the taxable amount is in AGI, so it raises MAGI and can push other income over the threshold.",
          ),
        ],
        [
          cell("S corporation ordinary business income, $46,000"),
          niit(
            "MAGI only",
            "Income from a trade or business in which the taxpayer materially participates is not net investment income. Ines works in the business full time, so her share is included only in AGI.",
          ),
        ],
        [
          cell("Net income from the rented condominium, $9,500"),
          niit(
            "Net investment income and MAGI",
            "Rents are net investment income, and they are passive here because neither spouse materially participates. The net rental income is also in AGI.",
          ),
        ],
        [
          cell("Taxable part of the gain on the sale of the residence, $65,000"),
          niit(
            "Net investment income and MAGI",
            "Gain on a home above the $500,000 exclusion is a taxable capital gain: $565,000 - $500,000 = $65,000. Gain on property held for personal use is net investment income to the extent it is included in gross income.",
          ),
        ],
        [
          cell("Excluded part of the gain on the sale of the residence, $500,000"),
          niit(
            "Neither",
            "Gain excluded under §121 is not in gross income, so it is neither net investment income nor part of MAGI.",
          ),
        ],
      ]),
      p("Enter the following amounts for 2026. Enter whole numbers, rounded to the nearest dollar."),
      grid("tax", [400, 300], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Net investment income"),
          num(
            99000,
            "Taxable interest $3,400 + dividends $8,600 + capital gain on stock $12,500 + net rental income $9,500 + taxable gain on the home $65,000 = $99,000. Wages, the S corporation income, the IRA distribution, tax-exempt interest and the life insurance proceeds are not included.",
          ),
        ],
        [
          cell("Modified adjusted gross income"),
          num(
            329000,
            "AGI is $172,000 + $3,400 + $8,600 + $12,500 + $20,000 + $46,000 + $9,500 + $65,000 = $337,000, less the $8,000 health savings account deduction: $329,000. With no foreign earned income excluded, MAGI equals AGI. Tax-exempt interest and life insurance proceeds are not included.",
          ),
        ],
        [
          cell("Net investment income tax"),
          num(
            3002,
            "The tax is 3.8% of the lesser of net investment income ($99,000) or MAGI above the $250,000 threshold for a joint return ($329,000 - $250,000 = $79,000): 3.8% × $79,000 = $3,002. Applying the rate to net investment income would give $3,762.",
          ),
        ],
      ]),
    ],
  },
  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00034",
    title: "Hobby activity and personal casualty gains and losses: reviewing a client memo",
    blueprint: "IV-D",
    skill: "Analysis",
    reference: "/reg/taxation-of-individuals/loss-limitations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "activity",
        "Woodworking Activity Results",
        p("**Corinne Vale**\n**Furniture making: results by year, from Corinne's records**"),
        table(
          ["Year", "Sales ($)", "Expenses ($)", "Profit (loss) ($)"],
          [
            ["2022", "6,200", "5,400", "800"],
            ["2023", "7,900", "11,300", "(3,400)"],
            ["2024", "9,100", "8,700", "400"],
            ["2025", "8,800", "12,600", "(3,800)"],
            ["2026", "14,500", "18,000", "(3,500)"],
          ],
          { align: ["left", "right", "right", "right"] },
        ),
        p("2026 expenses in detail:"),
        table(
          ["Expense", "Amount ($)"],
          [
            ["Lumber, hardware and finishes in the pieces sold", "4,200"],
            ["Tools", "6,900"],
            ["Craft show booth fees", "2,700"],
            ["Travel to craft shows", "1,900"],
            ["Electricity for the garage workshop", "2,300"],
            ["Total", "18,000"],
          ],
          { widths: [null, 120], align: ["left", "right"] },
        ),
        p(
          "Corinne began making and selling furniture in 2022. She works on it on weekends, keeps no separate bank account or business plan, and says she does it because she enjoys it. After weighing the factors in the regulations under §183, the engagement partner concluded that the activity is not engaged in for profit.",
        ),
      ),
      exhibit(
        "claims",
        "Insurance Claim Summaries",
        p("**Corinne Vale: 2026 insurance claims**"),
        table(
          ["", "Claim 1: theft", "Claim 2: collision"],
          [
            ["Date of loss", "March 14, 2026", "August 22, 2026"],
            ["Event", "Burglary of Corinne's home", "Another driver struck Corinne's car on a highway"],
            ["Declared disaster area?", "No", "No"],
            ["Property", "Oil painting, bought in 2015, held for personal enjoyment", "Car, bought in 2023, used only for personal purposes"],
            ["Cost basis", "$3,000", "$26,000"],
            ["Fair market value before the event", "$11,000", "$17,500"],
            ["Fair market value after the event", "$0", "$9,000"],
            ["Insurance received in 2026", "$9,500", "$5,000"],
          ],
          { widths: [190, null, null] },
        ),
        p(
          "Corinne filed both claims promptly. She does not plan to replace the painting. Her only other income for 2026 is $92,000 of wages as a hospital pharmacist.",
        ),
      ),
    ],
    body: [
      p(
        "Corinne Vale, a single taxpayer, is a client of your firm. She asked how her furniture-making activity and two insurance claims affect her 2026 federal income tax return. A staff accountant drafted the memo below to answer her, and you have been asked to review it against the exhibits.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "memo",
        rfields(
          ["To:", "Corinne Vale"],
          ["From:", "Staff accountant"],
          ["Date:", "February 26, 2027"],
          ["Subject:", "Your furniture making and your 2026 insurance claims (DRAFT)"],
        ),
        rp("Corinne:"),
        rp(
          "**Furniture making.** ",
          segment(
            "presumption",
            "Because the activity showed a profit in two of the last five years, it is presumed to be engaged in for profit, and its 2026 loss of $3,500 can be deducted on Schedule C.",
            [
              "Because the activity showed a profit in only two of the last five years, it is not presumed to be engaged in for profit, and on the other facts we reviewed we will treat it as an activity not engaged in for profit.",
              "Because the activity showed a profit in two of the last seven years, it meets the test for the presumption that it is engaged in for profit, and its 2026 loss of $3,500 can be deducted on Schedule C.",
              "Because the activity showed a loss in three of the last five years, it is presumed not to be engaged in for profit, and no other facts may be considered.",
            ],
            "Because the activity showed a profit in only two of the last five years, it is not presumed to be engaged in for profit, and on the other facts we reviewed we will treat it as an activity not engaged in for profit.",
            "The presumption of a profit motive requires a profit in 3 of the 5 years ending with the current year. Corinne had profits only in 2022 and 2024. The 2-of-7 test applies only to activities with horses, and missing the presumption creates no presumption the other way: the activity is judged on all the facts, which the partner weighed.",
          ),
          " ",
          segment(
            "income",
            "You will report $10,300 of other income on Schedule 1: your sales of $14,500 less the $4,200 cost of the lumber, hardware and finishes in the pieces you sold.",
            [
              "You will report all $14,500 of your sales as other income on Schedule 1, with no reduction for the cost of the pieces you sold.",
              "You will report none of your sales, because the activity's expenses of $18,000 exceed its sales.",
              "You will report a loss of $3,500 on Schedule 1, which will reduce your other income.",
            ],
            "original",
            "Income from an activity not engaged in for profit is included in gross income as other income. For an activity that sells goods, gross income is sales less the cost of the goods sold, which reduces gross receipts rather than being deducted: $14,500 - $4,200 = $10,300.",
          ),
          " ",
          segment(
            "expenses",
            "Your other expenses of $13,800 for tools, booth fees, travel and electricity are deductible as itemized deductions to the extent they exceed 2% of your AGI.",
            [
              "Your other expenses of $13,800 for tools, booth fees, travel and electricity are not deductible.",
              "Your other expenses of $13,800 for tools, booth fees, travel and electricity are deductible up to the $10,300 of income from the activity.",
              "Your other expenses of $13,800 for tools, booth fees, travel and electricity carry forward to offset the activity's income in later years.",
            ],
            "Your other expenses of $13,800 for tools, booth fees, travel and electricity are not deductible.",
            "Hobby expenses other than the cost of goods sold are not deductible at all. They were miscellaneous itemized deductions subject to the 2% floor before 2018; that category was suspended for 2018 through 2025, and OBBBA eliminated it permanently. Nothing limits them to the activity's income or carries them forward.",
          ),
          " ",
          segment(
            "setax",
            "The $10,300 is also subject to self-employment tax, which we will compute on Schedule SE.",
            [
              "The $10,300 also qualifies for the deduction for qualified business income.",
              "The $10,300 is also subject to self-employment tax, after a reduction for the cost of your tools.",
            ],
            "delete",
            "An activity not engaged in for profit is not a trade or business. Its income is not net earnings from self-employment, so no self-employment tax applies, and it is not qualified business income. The sentence should be removed, and neither alternative is right.",
          ),
        ),
        rp(
          "**Theft and collision.** ",
          segment(
            "theft",
            "The theft of your painting produced a personal casualty gain of $6,500: the $9,500 your insurer paid less your $3,000 basis.",
            [
              "The theft of your painting produced a personal casualty gain of $8,000: the painting's $11,000 value less your $3,000 basis.",
              "The theft of your painting produced no gain, because insurance paid for stolen personal property is not taxable.",
              "The theft of your painting produced a personal casualty gain of $6,400: the $9,500 your insurer paid less your $3,000 basis and the $100 floor.",
            ],
            "original",
            "Gain on an involuntary conversion is the amount realized (the $9,500 of insurance) less the adjusted basis ($3,000): $6,500. The painting's value does not measure the gain, insurance proceeds above basis are taxable unless the gain is deferred by replacing the property, which Corinne will not do, and the $100 floor reduces losses, not gains.",
          ),
          " ",
          segment(
            "collision",
            "Because the collision did not occur in a federally declared disaster area, the damage to your car is not deductible at all.",
            [
              "Although the collision did not occur in a declared disaster area, the loss on your car can offset your personal casualty gain. The loss is the $8,500 decline in the car's value, less the $5,000 insurance payment and the $100 floor, or $3,400.",
              "Although the collision did not occur in a declared disaster area, the loss on your car can offset your personal casualty gain. The loss is your $26,000 basis, less the $5,000 insurance payment and the $100 floor, or $20,900.",
              "Although the collision did not occur in a declared disaster area, the loss on your car can offset your personal casualty gain. The loss is the $8,500 decline in the car's value, less the $5,000 insurance payment, or $3,500.",
            ],
            "Although the collision did not occur in a declared disaster area, the loss on your car can offset your personal casualty gain. The loss is the $8,500 decline in the car's value, less the $5,000 insurance payment and the $100 floor, or $3,400.",
            "A personal casualty loss outside a declared disaster is still allowed to the extent of personal casualty gains. The loss is the lesser of the decline in value ($17,500 - $9,000 = $8,500) or the $26,000 basis, less the $5,000 of insurance and the $100 floor for the event: $3,400.",
          ),
          " ",
          segment(
            "netting",
            "Because your casualty gain exceeds your casualty loss, the net $3,100 is reported as a long-term capital gain, and the 10%-of-AGI floor does not apply.",
            [
              "Because your casualty gain exceeds your casualty loss, the net $3,100 is taxed as ordinary income.",
              "Your casualty loss is first reduced by 10% of your AGI, which eliminates it, so the full $6,500 gain is taxable.",
              "Your casualty gain and loss are reported separately: the $6,500 gain is taxable, and the $3,400 loss is an itemized deduction.",
            ],
            "original",
            "When personal casualty gains exceed personal casualty losses, all of them are treated as capital gains and losses, and the 10%-of-AGI floor does not apply. Both assets were held more than a year, so the net $6,500 - $3,400 = $3,100 is a long-term capital gain. Because the painting is a collectible, that gain is taxed at no more than 28%, but it is still long-term capital gain.",
          ),
        ),
        rp("Please call me with any questions."),
      ),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00035",
    title: "Income in the year of death, alimony and child support",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/gross-income",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "estate",
        "Estate Information",
        fields(
          ["Decedent:", "Harold Brandt"],
          ["Date of death:", "August 12, 2026"],
          ["Accounting method:", "Cash method, calendar year"],
          ["Surviving spouse:", "Lise Brandt, who has not remarried"],
          ["Executor:", "Lise Brandt"],
        ),
        p(
          "Lise will file a joint 2026 Form 1040 for herself and Harold. Harold's estate will file Form 1041 for its first tax year.",
        ),
      ),
      exhibit(
        "receipts",
        "Receipts and Payments in 2026",
        table(
          ["Date", "Item", "Amount ($)"],
          [
            ["Jan. 1 to Aug. 7", "Harold's salary from Ostrander Engineering, received before his death", "96,000"],
            ["June 30", "Dividends on stock in Harold's name, received by Harold", "3,100"],
            ["Sept. 1", "Harold's final paycheck, for work through August 12, paid to his estate", "7,400"],
            ["Sept. 20", "Proceeds of a policy on Harold's life, paid to Lise as beneficiary", "250,000"],
            ["Oct. 31", "Interest on Harold's certificate of deposit, credited to his estate; all of it accrued before August 12", "900"],
            ["Jan. 1 to Dec. 31", "Lise's wages from Corliss Dental Group", "58,000"],
            ["Jan. 1 to Aug. 1", "Alimony Harold paid to his former spouse, Joan (8 payments of $2,500)", "20,000"],
            ["Jan. 1 to Aug. 1", "Child support Harold paid to Joan (8 payments of $600)", "4,800"],
            ["Jan. 1 to Dec. 1", "Alimony Lise received from her former spouse, Mark (12 payments of $1,500)", "18,000"],
          ],
          { widths: [130, null, 110], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "decrees",
        "Divorce Decrees",
        p("**Harold and Joan Brandt**"),
        ul(
          "Decree entered June 8, 2015. It required alimony of $3,000 a month, paid in cash, ending at the death of either Harold or Joan, and separately designated child support of $600 a month.",
          "Modified October 3, 2022, to reduce the alimony to $2,500 a month. The modification says nothing about the tax treatment of the payments.",
          "Harold and Joan lived in separate households after the divorce.",
        ),
        p("**Lise and Mark Holloway**"),
        ul(
          "Decree entered March 15, 2021. It requires alimony of $1,500 a month, paid in cash, ending at Lise's death or remarriage.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm is preparing the 2026 joint Form 1040 of Harold Brandt, who died on August 12, 2026, and his surviving spouse, Lise. Lise has asked which items belong on the joint return and which belong to Harold's estate.",
      ),
      p(
        "For each item in column A, select in column B how it is treated for federal income tax purposes. " + ANY_TIMES,
      ),
      grid("items", [400, 320], [
        [head("Item"), head("Treatment")],
        [
          cell("Harold's salary received before his death, $96,000"),
          death(
            "Gross income on the 2026 joint return",
            "A cash-method decedent's final return covers January 1 through the date of death and includes the income he actually received in that period. The joint return reports it with Lise's income for the whole year.",
          ),
        ],
        [
          cell("Harold's final paycheck, paid to his estate, $7,400"),
          death(
            "Income of Harold's estate, as income in respect of a decedent",
            "Harold earned the pay but did not receive it before he died, and he used the cash method, so it is income in respect of a decedent, taxed to the estate that received it, with the character it would have had to Harold.",
          ),
        ],
        [
          cell("Interest on the certificate of deposit, credited to the estate, $900"),
          death(
            "Income of Harold's estate, as income in respect of a decedent",
            "The interest accrued before Harold's death but was credited after it, so a cash-method decedent never received it. It is income in respect of a decedent, taxed to the estate.",
          ),
        ],
        [
          cell("Life insurance proceeds paid to Lise, $250,000"),
          death(
            "Not income or a deduction to anyone",
            "Proceeds of life insurance paid because of the insured's death are excluded from gross income under §101.",
          ),
        ],
        [
          cell("Alimony Harold paid to Joan, $20,000"),
          death(
            "Deduction for AGI on the 2026 joint return",
            "The decree was executed in 2015, before 2019, so alimony under it is deductible by the payer. The 2022 modification changed only the amount and did not expressly adopt the new rules, so the old treatment continues. The payments were in cash, the former spouses lived apart, and the obligation ends no later than Joan's death.",
          ),
        ],
        [
          cell("Child support Harold paid to Joan, $4,800"),
          death(
            "Not income or a deduction to anyone",
            "Child support is never deductible by the payer or included in the recipient's income, whenever the instrument was executed.",
          ),
        ],
        [
          cell("Alimony Lise received from Mark, $18,000"),
          death(
            "Not income or a deduction to anyone",
            "Lise's decree was executed in 2021. Alimony under an instrument executed after 2018 is not included in the recipient's income and is not deductible by the payer.",
          ),
        ],
      ]),
      p("Enter the following amounts. Enter whole numbers."),
      grid("amounts", [400, 320], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Gross income on the 2026 joint return"),
          num(
            157100,
            "Harold's salary of $96,000 and dividends of $3,100, received before his death, plus Lise's wages of $58,000 for the whole year: $157,100. The final paycheck and interest belong to the estate, and the life insurance and the alimony from Mark are excluded.",
          ),
        ],
        [
          cell("Adjusted gross income on the 2026 joint return"),
          num(
            137100,
            "Gross income of $157,100 less the $20,000 of alimony Harold paid under his pre-2019 decree: $137,100. The child support is not deductible.",
          ),
        ],
        [
          cell("Income in respect of a decedent that Harold's estate reports"),
          num(
            8300,
            "The final paycheck of $7,400 and the $900 of interest that accrued before death: $8,300. Neither was received by Harold, a cash-method taxpayer, before he died.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00036",
    title: "Sole proprietor: deductible expenses on Schedule C",
    blueprint: "IV-C",
    skill: "Application",
    reference: "/reg/taxation-of-entities/sole-proprietorship",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "ledger",
        "General Ledger Expense Detail",
        p("**Haddad Interiors (Noor Haddad, sole proprietor)**\n**Selected expense accounts, year ended December 31, 2026**"),
        table(
          ["Account", "Detail", "Amount ($)"],
          [
            ["Meals and entertainment", "Meals with clients at restaurants, Noor present", "4,600"],
            ["", "Concert tickets for clients", "1,200"],
            ["", "Holiday dinner at a restaurant for Noor's two employees", "900"],
            ["Gifts", "Holiday baskets for 15 clients, $45 each", "675"],
            ["", "Shipping for the baskets, $7 each", "105"],
            ["", "200 pens imprinted with the studio's name, $2 each, handed out at a home show", "400"],
            ["Car and truck", "Gasoline, insurance and repairs", "4,300"],
            ["", "Parking fees and tolls on trips to clients", "260"],
            ["", "Parking ticket received during a client visit", "85"],
            ["Insurance", "Business liability insurance", "2,100"],
            ["", "Health insurance policy covering Noor", "7,200"],
            ["", "Term life insurance on Noor's life, her husband as beneficiary", "1,100"],
            ["Taxes and licenses", "Employer's share of social security and Medicare taxes on employees' wages", "3,825"],
            ["", "City business license", "250"],
            ["", "Federal estimated income tax payments", "14,000"],
            ["", "Penalty for a late payroll tax deposit", "310"],
            ["Bad debts", "Design fee billed to a client in 2025, never collected", "3,800"],
            ["", "Cash advanced in 2025 to a furniture workshop that supplies the studio; it closed in 2026 and will repay nothing", "2,000"],
            ["Contributions", "Cash given to Riverside Food Bank, a public charity", "1,000"],
            ["Loans receivable", "Cash Noor lent her brother-in-law in 2024 under a signed note, to buy a car; wholly worthless in 2026", "1,500"],
          ],
          { widths: [150, null, 110], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "notes",
        "Notes from Noor Haddad",
        ul(
          "I use the cash method. Gross income from the studio is far more than its expenses.",
          "My mileage log, kept as I drove, shows 5,800 business miles to clients and suppliers and 1,900 personal miles in 2026. I have used the standard mileage rate for this car since I first used it in the business in 2023, and I own it outright.",
          "My office is 360 of the 2,400 square feet of my home. I use it regularly and only for the business, and it is my principal place of business. I want to use the simplified method again this year. In 2026 I paid $14,200 of mortgage interest and $6,800 of real estate taxes on the home.",
          "Neither my husband nor I was eligible for an employer's health plan in 2026.",
          "I itemize my deductions. I have receipts and records for everything listed.",
        ),
      ),
      exhibit(
        "rates",
        "2026 Rates and Limits",
        table(
          ["Item", "Amount for 2026"],
          [
            ["Business standard mileage rate", "72.5 cents per mile"],
            ["Home office, simplified method", "$5 per square foot of office space, up to 300 square feet"],
          ],
          { widths: [260, null] },
        ),
      ),
    ],
    body: [
      p(
        "Noor Haddad operates Haddad Interiors, an interior design business, as a sole proprietorship. You are preparing her 2026 Schedule C, *Profit or Loss From Business*, from her general ledger and notes.",
      ),
      p(
        "For each Schedule C category in column A, enter in column B the amount Noor may deduct on Schedule C for 2026. Enter whole numbers, rounded to the nearest dollar, and enter 0 if nothing is deductible on Schedule C.",
      ),
      grid("schedule-c", [420, 280], [
        [head("Schedule C category"), head("Deductible amount ($)")],
        [
          cell("Meals and entertainment"),
          num(
            3200,
            "Client meals are 50% deductible: 50% × $4,600 = $2,300. A holiday dinner for all employees is fully deductible: $900. Entertainment, such as concert tickets, is not deductible. Total $3,200.",
          ),
        ],
        [
          cell("Gifts"),
          num(
            880,
            "Gifts are deductible up to $25 per recipient per year: 15 × $25 = $375. Shipping is an incidental cost outside the limit: $105. Imprinted items costing $4 or less and handed out widely are not gifts and are fully deductible: $400. Total $880.",
          ),
        ],
        [
          cell("Car and truck expenses"),
          num(
            4465,
            "Under the standard mileage rate, 5,800 × $0.725 = $4,205 takes the place of gasoline, insurance and repairs, but business parking fees and tolls are deductible in addition: $260. The parking ticket is a fine and is not deductible. Total $4,465.",
          ),
        ],
        [
          cell("Insurance (other than health)"),
          num(
            2100,
            "Business liability insurance is deductible: $2,100. Life insurance on the owner, payable to her family, is a personal expense, and the owner's health insurance is not a Schedule C expense.",
          ),
        ],
        [
          cell("Taxes and licenses"),
          num(
            4075,
            "The employer's share of payroll taxes on employees' wages ($3,825) and the business license ($250) are deductible: $4,075. Federal income tax on the business's profit is not deductible, and a penalty paid to a government is disallowed on public policy grounds.",
          ),
        ],
        [
          cell("Bad debts"),
          num(
            2000,
            "A cash-method taxpayer never included the uncollected $3,800 fee in income, so it has no basis and no deduction. Cash advanced to a supplier for a business reason has a basis, so its worthlessness is a business bad debt: $2,000.",
          ),
        ],
        [
          cell("Business use of home (simplified method)"),
          num(
            1500,
            "The simplified method allows $5 per square foot, up to 300 square feet: 300 × $5 = $1,500, though the office is 360 square feet. The mortgage interest and real estate taxes stay on Schedule A.",
          ),
        ],
      ]),
      p(
        "For each payment in column A, select in column B where, if anywhere, Noor deducts it on her 2026 return. " + ANY_TIMES,
      ),
      grid("elsewhere", [420, 280], [
        [head("Payment"), head("Where deducted")],
        [
          cell("Health insurance policy covering Noor, $7,200"),
          whereDeducted(
            "Adjustment to income on Schedule 1",
            "A self-employed individual who is not eligible for an employer's subsidized plan deducts health insurance premiums as an adjustment to income, up to the business's net profit, not on Schedule C. They do not reduce self-employment income.",
          ),
        ],
        [
          cell("Cash given to Riverside Food Bank, $1,000"),
          whereDeducted(
            "Itemized deduction on Schedule A",
            "A sole proprietor's charitable contributions are personal, not business, deductions. Noor itemizes, so the gift is an itemized deduction (subject to the 0.5%-of-AGI floor that starts in 2026).",
          ),
        ],
        [
          cell("Loan to Noor's brother-in-law, wholly worthless, $1,500"),
          whereDeducted(
            "Short-term capital loss on Schedule D",
            "A personal loan that becomes wholly worthless is a nonbusiness bad debt, deductible only as a short-term capital loss, never on Schedule C.",
          ),
        ],
      ]),
    ],
  },
  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00037",
    title: "Schedule M-1: reviewing a draft reconciliation of book and taxable income",
    blueprint: "V-A",
    skill: "Analysis",
    reference: "/reg/taxation-of-entities/book-tax-differences",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "income-statement",
        "Income Statement",
        p("**Tamsin Ridge Manufacturing, Inc.**\n**Income Statement**\n**Year ended December 31, 2026**", "center"),
        table(
          ["", "Amount ($)"],
          [
            ["Net sales", "6,480,000"],
            ["Cost of goods sold", "(4,212,000)"],
            ["**Gross profit**", "**2,268,000**"],
            ["Dividend income", "40,000"],
            ["Interest income on municipal bonds", "9,600"],
            ["Rent income", "48,000"],
            ["Net loss on sales of investments", "(11,000)"],
            ["Salaries and wages", "(1,050,000)"],
            ["Depreciation", "(142,000)"],
            ["Bad debt expense", "(31,000)"],
            ["Warranty expense", "(26,000)"],
            ["Meals with customers", "(18,000)"],
            ["Customer golf outing", "(6,500)"],
            ["Fine paid to state environmental agency", "(7,500)"],
            ["Premiums on officers' life insurance", "(4,800)"],
            ["State income tax expense", "(38,000)"],
            ["Interest expense", "(24,000)"],
            ["Other operating expenses", "(312,000)"],
            ["**Income before federal income tax**", "**694,800**"],
            ["Federal income tax expense: current", "(140,805)"],
            ["Federal income tax expense: deferred", "(3,465)"],
            ["**Net income**", "**550,530**"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "notes",
        "Controller's Notes on Book-Tax Items",
        p("**Tamsin Ridge Manufacturing, Inc.: notes for the 2026 Form 1120**"),
        ol(
          "Tamsin Ridge is an accrual-method, calendar-year C corporation. Its total assets were $7,800,000 on December 31, 2026, and its average annual gross receipts are well below the threshold for the business interest limitation.",
          "The dividends came from Pinecrest Fabrication Corp., a domestic corporation in which Tamsin Ridge has owned 25% of the stock for six years.",
          "Tamsin Ridge subleases part of its plant for $4,000 a month. On December 20, 2026, the tenant paid $24,000 of rent for January through June 2027, which was recorded as unearned rent, a liability. The tenant had never paid in advance before.",
          "Investments: stock of Arlo Corp. was sold at a loss of $18,000, and stock of Benning Corp. at a gain of $7,000. There were no other capital gains or losses in 2026.",
          "Tax depreciation under MACRS, including bonus depreciation, is $210,000.",
          "Bad debt expense is the provision for credit losses added to the allowance during 2026. Specific accounts written off in 2026 totaled $19,000, and nothing was recovered.",
          "Warranty claims paid in 2026 totaled $21,500.",
          "Tamsin Ridge is the beneficiary of the life insurance policies on its officers.",
          "Tamsin Ridge made no charitable contributions in 2026 and has no carryovers from earlier years.",
        ),
      ),
      exhibit(
        "draft",
        "Draft Schedule M-1",
        p("**Tamsin Ridge Manufacturing, Inc.: 2026 Form 1120, Schedule M-1 (draft prepared by staff)**"),
        table(
          ["Line", "Description", "Amount ($)"],
          [
            ["1", "Net income (loss) per books", "550,530"],
            ["2", "Federal income tax per books", "140,805"],
            ["3", "Excess of capital losses over capital gains", "0"],
            ["4", "Income subject to tax not recorded on books this year", "0"],
            ["5a", "Expenses recorded on books this year not deducted on this return: depreciation", "68,000"],
            ["5c", "Expenses recorded on books this year not deducted on this return: travel and entertainment (50% of meals)", "9,000"],
            ["5", "Other expenses not deducted: fine $7,500, officers' life insurance $4,800, state income tax $38,000", "50,300"],
            ["6", "Add lines 1 through 5", "818,635"],
            ["7", "Income recorded on books this year not included on this return: tax-exempt interest $9,600, dividends-received deduction $26,000", "35,600"],
            ["8", "Deductions on this return not charged against book income this year", "0"],
            ["9", "Add lines 7 and 8", "35,600"],
            ["10", "Income (Form 1120, page 1, line 28): line 6 less line 9", "783,035"],
          ],
          { widths: [60, null, 120], align: ["left", "left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm prepares the federal income tax return of Tamsin Ridge Manufacturing, Inc. A staff accountant has drafted the 2026 Schedule M-1, *Reconciliation of Income (Loss) per Books With Income per Return*, and you have been asked to review it against the income statement and the controller's notes.",
      ),
      p(
        "For each line in column A, enter in column C the correct amount. Column B shows the draft amount, which may or may not be right. Enter whole numbers, and enter 0 if nothing belongs on the line. Line 5 (other) means every amount on line 5 other than depreciation and travel and entertainment.",
      ),
      grid("m1", [380, 140, 180], [
        [head("Schedule M-1 line"), head("Draft amount ($)"), head("Correct amount ($)")],
        [
          cell("Line 2: Federal income tax per books"),
          cell("140,805", "right"),
          num(
            144270,
            "Line 2 adds back all of the federal income tax expense that reduced book income, current and deferred: $140,805 + $3,465 = $144,270. The draft left out the deferred part.",
          ),
        ],
        [
          cell("Line 3: Excess of capital losses over capital gains"),
          cell("0", "right"),
          num(
            11000,
            "The books deducted a net capital loss of $18,000 - $7,000 = $11,000. A corporation may deduct capital losses only against capital gains, so the net loss is added back; it carries back 3 years and forward 5.",
          ),
        ],
        [
          cell("Line 4: Income subject to tax not recorded on books this year"),
          cell("0", "right"),
          num(
            24000,
            "Rent received in advance is taxable when received, even by an accrual-method taxpayer, and the deferral method for advance payments does not apply to rent. The $24,000 received in December is taxable in 2026 but is not yet book income.",
          ),
        ],
        [
          cell("Line 5a: Depreciation"),
          cell("68,000", "right"),
          num(
            0,
            "Line 5a is for book depreciation in excess of tax depreciation. Here tax depreciation ($210,000) exceeds book depreciation ($142,000), so the $68,000 difference is a subtraction on line 8a, not an addition.",
          ),
        ],
        [
          cell("Line 5c: Travel and entertainment"),
          cell("9,000", "right"),
          num(
            15500,
            "The nondeductible half of the customer meals, 50% × $18,000 = $9,000, plus the entire $6,500 golf outing, because entertainment is not deductible: $15,500.",
          ),
        ],
        [
          cell("Line 5 (other)"),
          cell("50,300", "right"),
          num(
            28800,
            "Fine $7,500 + officers' life insurance premiums $4,800 + bad debt expense in excess of write-offs ($31,000 - $19,000 = $12,000) + warranty expense in excess of claims paid ($26,000 - $21,500 = $4,500) = $28,800. State income tax is deductible on the return, so it is not an addition.",
          ),
        ],
        [
          cell("Line 7: Income recorded on books not included on this return"),
          cell("35,600", "right"),
          num(
            9600,
            "Only the $9,600 of tax-exempt municipal bond interest belongs here. The dividends are taxable income on the return as well as book income; the dividends-received deduction is taken after line 28 and never appears on Schedule M-1.",
          ),
        ],
        [
          cell("Line 8: Deductions on this return not charged against book income"),
          cell("0", "right"),
          num(
            68000,
            "Tax depreciation exceeds book depreciation by $210,000 - $142,000 = $68,000, a deduction on the return beyond what the books charged. It goes on line 8a.",
          ),
        ],
        [
          cell("Line 10: Income (Form 1120, page 1, line 28)"),
          cell("783,035", "right"),
          num(
            696500,
            "Line 6: $550,530 + $144,270 + $11,000 + $24,000 + ($15,500 + $28,800) = $774,100. Line 9: $9,600 + $68,000 = $77,600. Line 10: $774,100 - $77,600 = $696,500.",
          ),
        ],
      ]),
      p("Select how the dividends-received deduction for the Pinecrest dividends is reported on the corrected return."),
      grid("drd", [380, 320], [
        [head("Item"), head("Treatment")],
        [
          cell("Dividends-received deduction of $26,000 (65% × $40,000)"),
          pick(
            DRD_PLACEMENT,
            "Deducted after line 28 of Form 1120, as a special deduction",
            "Schedule M-1 reconciles book income to taxable income before the NOL deduction and special deductions (line 28). The dividends-received deduction is a special deduction taken after line 28, so it is not on Schedule M-1. A 25% shareholder deducts 65% of qualifying dividends.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00038",
    title: "C corporation: charitable contribution limits and the dividends-received deduction",
    blueprint: "V-B-1",
    skill: "Application",
    reference: "/reg/taxation-of-entities/c-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "workpaper",
        "Income and Dividends Workpaper",
        p("**Calloway Outfitters, Inc.**\n**2026 tax workpaper: income and expenses**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Gross profit on sales of outdoor clothing", "1,240,000"],
            ["Deductible operating expenses, other than charitable contributions", "(1,270,000)"],
          ],
          { widths: [null, 140], align: ["left", "right"] },
        ),
        p("Dividends received in 2026:"),
        table(
          ["Payer", "Calloway's ownership", "Holding of the shares", "Amount ($)"],
          [
            ["Brightwater Mills, Inc., a domestic corporation", "30%", "Owned since 2017", "200,000"],
            ["Summit Lodging Trust, a real estate investment trust", "Less than 1%", "Owned since 2021", "15,000"],
            [
              "Torvald Corp., a domestic corporation",
              "Less than 1%",
              "Bought 12 days before the ex-dividend date and sold 18 days after it",
              "5,000",
            ],
          ],
          { widths: [null, 110, 190, 100], align: ["left", "left", "left", "right"] },
        ),
        p(
          "Calloway paid $60,000 of dividends to its own shareholders in 2026. It has no capital gains or losses for 2026 and no NOL or charitable contribution carryovers from earlier years.",
        ),
      ),
      exhibit(
        "contributions",
        "Charitable Contributions Schedule",
        p("**Calloway Outfitters, Inc.**\n**Charitable contributions, year ended December 31, 2026**"),
        table(
          ["Date", "Description", "Amount ($)"],
          [
            ["Various dates in 2026", "Cash paid to public charities", "7,000"],
            ["December 15, 2026", "Board authorized a cash gift to Hillcrest Youth League, a public charity; paid March 20, 2027", "4,500"],
            ["December 18, 2026", "Board authorized a cash gift to the county library foundation, a public charity; paid May 10, 2027", "3,000"],
            [
              "November 2, 2026",
              "New winter jackets from inventory given to Northgate Shelter, a public charity that gives them to homeless people. Calloway received the shelter's written statement of that use. Basis $2,400; fair market value $6,400.",
              "See description",
            ],
          ],
          { widths: [150, null, 110], align: ["left", "left", "right"] },
        ),
        p(
          "All contributions were recorded on Calloway's books as 2026 expenses. The cost of the donated jackets is not included in the cost of goods sold.",
        ),
      ),
    ],
    body: [
      p(
        "Calloway Outfitters, Inc., an accrual-method, calendar-year C corporation, sells outdoor clothing. You are computing its 2026 taxable income from the workpapers in the exhibits.",
      ),
      p(
        "For each dividend in column A, select in column B the percentage of the dividend that Calloway may deduct as a dividends-received deduction, before any taxable income limit. " +
          ANY_TIMES,
      ),
      grid("dividends", [440, 220], [
        [head("Dividend"), head("Deduction percentage")],
        [
          cell("Brightwater Mills, Inc., $200,000"),
          drdRate(
            "65%",
            "A corporation that owns at least 20% but less than 80% of a domestic payer deducts 65% of the dividends, subject to the taxable income limit. Calloway owns 30% and has held the stock for years.",
          ),
        ],
        [
          cell("Summit Lodging Trust, $15,000"),
          drdRate(
            "0%",
            "A real estate investment trust deducts the dividends it pays, so its dividends never qualify for the dividends-received deduction.",
          ),
        ],
        [
          cell("Torvald Corp., $5,000"),
          drdRate(
            "0%",
            "Stock must be held more than 45 days during the 91-day period that begins 45 days before the ex-dividend date. Calloway held the Torvald shares about 30 days, so the dividend is fully taxable.",
          ),
        ],
      ]),
      p("Enter the following amounts for 2026. Enter whole numbers, and enter 0 if the amount is nil."),
      grid("amounts", [440, 220], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Taxable income before the charitable contributions deduction and the dividends-received deduction"),
          num(
            190000,
            "Gross profit $1,240,000 - operating expenses $1,270,000 + all dividends received $220,000 ($200,000 + $15,000 + $5,000) = $190,000. Dividends Calloway paid to its own shareholders are not deductible.",
          ),
        ],
        [
          cell("Charitable contributions for 2026, before the 1% floor and the 10% limit"),
          num(
            15900,
            "Cash paid in 2026, $7,000, plus the $4,500 authorized by the board in 2026 and paid by April 15, 2027 (the 15th day of the 4th month after year-end), plus the jackets at the enhanced amount: basis $2,400 + ½ × ($6,400 - $2,400) = $4,400, under twice basis of $4,800. The $3,000 paid in May 2027 is a 2027 contribution. Total $15,900.",
          ),
        ],
        [
          cell("Charitable contributions deduction"),
          num(
            14000,
            "The floor is 1% × $190,000 = $1,900, and the limit is 10% × $190,000 = $19,000. Contributions of $15,900 are below the limit, so the deduction is $15,900 - $1,900 = $14,000.",
          ),
        ],
        [
          cell("Charitable contributions carried forward to 2027"),
          num(
            0,
            "Only contributions above the 10% limit carry forward, along with the amount below the 1% floor in a year in which the limit is also exceeded. Calloway's $15,900 is under the $19,000 limit, so the $1,900 below the floor is lost and nothing carries forward. The $3,000 paid in May 2027 is simply a 2027 contribution.",
          ),
        ],
        [
          cell("Dividends-received deduction"),
          num(
            114400,
            "The tentative deduction is 65% × $200,000 = $130,000. It is limited to 65% of taxable income before the deduction, computed after the charitable deduction: 65% × ($190,000 - $14,000) = 65% × $176,000 = $114,400. A full $130,000 deduction would leave $46,000 of taxable income rather than create an NOL, so the limit applies.",
          ),
        ],
        [
          cell("Taxable income"),
          num(
            61600,
            "$190,000 - $14,000 charitable deduction - $114,400 dividends-received deduction = $61,600.",
          ),
        ],
      ]),
    ],
  },
  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00039",
    title: "C corporation distributions: current and accumulated E&P and the shareholders' tax treatment",
    blueprint: "V-B-1",
    skill: "Application",
    reference: "/reg/taxation-of-entities/c-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "stock",
        "Stock Records",
        p("**Halvorsen Brewing Co.**\n**Shareholders of record, 2026 (1,000 shares of common stock outstanding)**"),
        table(
          ["Shareholder", "Shares", "Acquired", "Basis ($)"],
          [
            ["Ana Ruiz", "600", "At the corporation's formation in 2011", "15,000"],
            ["Ben Osei", "400", "Bought from a former shareholder in 2019; sold to Cora Lindqvist on July 1, 2026", "50,000"],
            ["Cora Lindqvist", "400", "Bought from Ben Osei on July 1, 2026, for $210,000", "210,000"],
          ],
          { widths: [130, 70, null, 110], align: ["left", "right", "left", "right"] },
        ),
        p("Basis is shown before any 2026 distributions."),
      ),
      exhibit(
        "distributions",
        "Distributions and E&P",
        p("**Halvorsen Brewing Co.**\n**Cash distributions in 2026**"),
        table(
          ["Date", "Per share ($)", "Paid to", "Amount ($)"],
          [
            ["March 31, 2026", "60", "Ana Ruiz", "36,000"],
            ["March 31, 2026", "60", "Ben Osei", "24,000"],
            ["October 31, 2026", "100", "Ana Ruiz", "60,000"],
            ["October 31, 2026", "100", "Cora Lindqvist", "40,000"],
            ["Total", "", "", "160,000"],
          ],
          { widths: [150, 110, null, 120], align: ["left", "right", "left", "right"] },
        ),
        p("**Earnings and profits (from the controller's reviewed E&P worksheet)**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Accumulated E&P, January 1, 2026", "36,000"],
            ["Current E&P for 2026", "80,000"],
          ],
          { widths: [null, 120], align: ["left", "right"] },
        ),
        p("Halvorsen is a calendar-year C corporation and made no other distributions in 2026."),
      ),
      exhibit(
        "research",
        "Research Note",
        p("**Summary of IRC §§301, 312 and 316 and Treas. Reg. §1.316-2, from the firm's research file**"),
        ol(
          "A distribution of cash by a corporation to its shareholders with respect to their stock is a dividend to the extent of the corporation's current E&P and then its accumulated E&P.",
          "If the distributions during the year exceed current E&P, current E&P is allocated to each distribution in proportion to its amount, and accumulated E&P is then applied to the distributions in the order in which they were made.",
          "A distribution's dividend portion is divided among the shareholders who received it in proportion to their shares of that distribution.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm prepares the federal tax returns of Halvorsen Brewing Co. A staff accountant has drafted the letter below to Halvorsen's controller, who will use it to prepare the shareholders' 2026 Forms 1099-DIV. You have been asked to review the draft against the exhibits.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "letter",
        rfields(
          ["To:", "Petra Lund, Controller, Halvorsen Brewing Co."],
          ["From:", "Staff accountant"],
          ["Date:", "January 11, 2027"],
          ["Subject:", "Tax character of 2026 distributions (DRAFT)"],
        ),
        rp(
          "Halvorsen distributed $160,000 in 2026: $60,000 on March 31 and $100,000 on October 31. Its current E&P for 2026 is $80,000, and its accumulated E&P on January 1, 2026, was $36,000. ",
          segment(
            "current",
            "Because the distributions exceed current E&P, current E&P is allocated to them in proportion to their amounts: $30,000 to the March 31 distribution and $50,000 to the October 31 distribution.",
            [
              "Because the distributions exceed current E&P, current E&P is applied to them in date order: $60,000 to the March 31 distribution and $20,000 to the October 31 distribution.",
              "Because the distributions exceed current E&P, current E&P is divided equally between them: $40,000 to each distribution.",
            ],
            "original",
            "Current E&P is allocated pro rata to all of the year's distributions: $80,000 × $60,000/$160,000 = $30,000 to March 31 and $80,000 × $100,000/$160,000 = $50,000 to October 31.",
          ),
          " ",
          segment(
            "accumulated",
            "Accumulated E&P is also allocated in proportion to the distributions: $13,500 to the March 31 distribution and $22,500 to the October 31 distribution.",
            [
              "Accumulated E&P is then applied in date order: $30,000 to the March 31 distribution, which it covers in full, and the remaining $6,000 to the October 31 distribution.",
              "Accumulated E&P is not available for 2026 distributions, because current E&P is positive.",
              "Accumulated E&P is applied first to the most recent distribution: all $36,000 to the October 31 distribution.",
            ],
            "Accumulated E&P is then applied in date order: $30,000 to the March 31 distribution, which it covers in full, and the remaining $6,000 to the October 31 distribution.",
            "Accumulated E&P is applied to distributions in the order they were made. The March 31 distribution has $60,000 - $30,000 = $30,000 not covered by current E&P, so it takes $30,000 of the $36,000, and the remaining $6,000 goes to October 31. Accumulated E&P is available whenever current E&P does not cover a distribution.",
          ),
        ),
        rp("Treatment by shareholder:"),
        rul(
          [
            "**Ben Osei** (March 31, $24,000): ",
            segment(
              "ben",
              "$17,400 is a dividend, and $6,600 is a nondividend distribution that reduces his stock basis.",
              [
                "The entire $24,000 is a dividend.",
                "$12,000 is a dividend, and $12,000 is a nondividend distribution that reduces his stock basis.",
                "$24,000 is a nondividend distribution, because he sold his shares before the end of the year.",
              ],
              "The entire $24,000 is a dividend.",
              "The whole $60,000 March 31 distribution is a dividend ($30,000 of current E&P and $30,000 of accumulated E&P), so Ben's 40% share, $24,000, is entirely a dividend. Selling his shares later in the year does not change the character of a distribution he received while he owned them.",
            ),
          ],
          [
            "**Ana Ruiz** (March 31, $36,000, and October 31, $60,000): ",
            segment(
              "ana-dividend",
              "Her dividends total $69,600: $36,000 from March 31 and $33,600 from October 31.",
              [
                "Her dividends total $96,000, because a majority shareholder's distributions are all dividends.",
                "Her dividends total $48,000, her 60% share of current E&P.",
              ],
              "original",
              "Ana receives 60% of each distribution: 60% × $60,000 = $36,000 of the March dividend and 60% × $56,000 = $33,600 of the October dividend, $69,600 in all. A distribution is a dividend only to the extent of E&P, whoever receives it.",
            ),
            " ",
            segment(
              "ana-excess",
              "The remaining $26,400 of her October 31 distribution is a nondividend distribution that reduces her stock basis.",
              [
                "Of the remaining $26,400 of her October 31 distribution, $15,000 reduces her stock basis to zero, and $11,400 is a long-term capital gain.",
                "The remaining $26,400 of her October 31 distribution is a long-term capital gain, because her basis was used up by the March 31 dividend.",
                "The remaining $26,400 of her October 31 distribution is also a dividend, because Halvorsen will have E&P in later years.",
              ],
              "Of the remaining $26,400 of her October 31 distribution, $15,000 reduces her stock basis to zero, and $11,400 is a long-term capital gain.",
              "The part of a distribution that is not a dividend is a tax-free return of capital up to the shareholder's basis and gain beyond it. Ana's nondividend amount is $60,000 - $33,600 = $26,400 and her basis is $15,000 (a dividend does not reduce basis), so $11,400 is capital gain, long-term because she has held the stock since 2011.",
            ),
          ],
          [
            "**Cora Lindqvist** (October 31, $40,000): ",
            segment(
              "cora",
              "$22,400 is a dividend, and $17,600 is a nondividend distribution that reduces her stock basis from $210,000 to $192,400.",
              [
                "$29,000 is a dividend, and $11,000 is a nondividend distribution that reduces her stock basis from $210,000 to $199,000.",
                "$22,400 is a dividend, and $17,600 is a short-term capital gain, because she has held her shares for less than one year.",
              ],
              "original",
              "Cora receives 40% of the October 31 distribution: 40% × $56,000 = $22,400 is a dividend, and the other $17,600 is a return of capital that reduces her $210,000 basis to $192,400. A return of capital within basis is not gain, however long the shares have been held.",
            ),
          ],
        ),
        rp(
          segment(
            "deduction",
            "Halvorsen may deduct the $116,000 of dividends it paid in computing its 2026 taxable income.",
            [
              "Halvorsen may deduct 50% of the dividends it paid in computing its 2026 taxable income.",
              "Halvorsen may deduct the dividends it paid to the extent of its current E&P.",
            ],
            "delete",
            "A C corporation cannot deduct dividends it pays to its shareholders, which is the source of the double tax on corporate income. Each alternative is also wrong, so the sentence should be removed. The 50% figure belongs to the dividends-received deduction of a corporate recipient.",
          ),
          " ",
          segment(
            "rollforward",
            "Because its distributions exceeded its E&P by $44,000, Halvorsen will begin 2027 with an accumulated E&P deficit of $44,000.",
            [
              "Because distributions reduce E&P only to the extent of E&P, Halvorsen will begin 2027 with accumulated E&P of $0.",
              "Because distributions reduce only current E&P, Halvorsen will begin 2027 with accumulated E&P of $36,000.",
              "Because the nondividend distributions reduce E&P first, Halvorsen will begin 2027 with accumulated E&P of $72,000.",
            ],
            "Because distributions reduce E&P only to the extent of E&P, Halvorsen will begin 2027 with accumulated E&P of $0.",
            "Distributions reduce E&P only by the dividends they carry, never below zero. Accumulated E&P on January 1, 2027, is $36,000 + $80,000 - $116,000 = $0. The $44,000 of nondividend distributions does not create a deficit.",
          ),
        ),
      ),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-REG-00040",
    title: "C corporation: NOL and capital loss carryovers",
    blueprint: "V-B-1",
    skill: "Application",
    reference: "/reg/taxation-of-entities/c-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "carryovers",
        "Carryover Schedule from the 2025 Return",
        p("**Brannock Instruments, Inc.**\n**Carryovers to 2026, from the statements attached to the 2025 Form 1120**"),
        p("Net operating losses:"),
        table(
          ["Year the loss arose", "Original NOL ($)", "Used through 2025 ($)", "Remaining at 1/1/2026 ($)"],
          [
            ["2017", "185,000", "145,000", "40,000"],
            ["2025", "310,000", "0", "310,000"],
          ],
          { align: ["left", "right", "right", "right"] },
        ),
        p("Net capital losses:"),
        table(
          ["Year the loss arose", "Net capital loss ($)", "Used through 2025 ($)", "Remaining at 1/1/2026 ($)"],
          [
            ["2021", "22,000", "13,000", "9,000"],
            ["2024", "12,000", "0", "12,000"],
          ],
          { align: ["left", "right", "right", "right"] },
        ),
        p(
          "Brannock has always been a calendar-year C corporation. The 2021 loss was used against capital gains of 2018 through 2020. Brannock had no capital gains from 2021 through 2025.",
        ),
      ),
      exhibit(
        "results",
        "2026 Results",
        p("**Brannock Instruments, Inc.**\n**2026 tax workpaper (before carryovers)**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Taxable income from operations, before the NOL deduction and excluding capital gains and losses", "230,000"],
            ["Gain on sale of land held as an investment for six years", "10,000"],
            ["Loss on sale of stock held as an investment for five months", "(4,000)"],
          ],
          { widths: [null, 140], align: ["left", "right"] },
        ),
        p(
          "Brannock received no dividends, made no charitable contributions, and has no tax credits for 2026. Its board expects 2027 taxable income to be about the same as 2026's.",
        ),
      ),
    ],
    body: [
      p(
        "Brannock Instruments, Inc., is a calendar-year C corporation. You are preparing its 2026 Form 1120 and the statements of carryovers to 2027, using the exhibits.",
      ),
      p(
        "Enter the following amounts. Enter whole numbers, and enter 0 if the amount is nil.",
      ),
      grid("amounts", [460, 220], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Part of the 2021 net capital loss that expires unused at the end of 2026"),
          num(
            3000,
            "Capital losses carried to a year are used in the order of the years they arose. 2026 has a net capital gain of $10,000 - $4,000 = $6,000, which absorbs $6,000 of the $9,000 left from 2021. A corporation's net capital loss carries forward only 5 years, so 2026 is the last year for the 2021 loss, and its remaining $3,000 expires.",
          ),
        ],
        [
          cell("Capital loss carried forward to 2027"),
          num(
            12000,
            "The 2021 loss uses up all of the 2026 net capital gain, so none of the $12,000 left from 2024 is used. It carries forward to 2027.",
          ),
        ],
        [
          cell("Taxable income before the NOL deduction"),
          num(
            230000,
            "The $6,000 net capital gain is fully offset by the 2021 capital loss carryover, so taxable income before the NOL deduction is the $230,000 from operations. A capital loss never offsets ordinary income, so the rest of the carryovers do not reduce it.",
          ),
        ],
        [
          cell("NOL deduction"),
          num(
            192000,
            "The 2017 NOL arose before 2018, so it is deducted first and in full: $40,000. The 2025 NOL is limited to 80% of taxable income after that deduction: 80% × ($230,000 - $40,000) = $152,000. The deduction is $40,000 + $152,000 = $192,000. Applying 80% to the whole $230,000 would give $184,000.",
          ),
        ],
        [
          cell("Taxable income"),
          num(38000, "$230,000 - $192,000 = $38,000, taxed at 21% for a tax of $7,980."),
        ],
        [
          cell("NOL carried forward to 2027"),
          num(
            158000,
            "The 2017 NOL is used up. Of the 2025 NOL, $310,000 - $152,000 = $158,000 remains to carry forward.",
          ),
        ],
      ]),
      p("For each item in column A, select the correct answer in column B."),
      grid("rules", [460, 220], [
        [head("Item"), head("Answer")],
        [
          cell("The last tax year in which the capital loss that arose in 2024 can be used"),
          pick(
            LAST_YEAR,
            "2029",
            "A corporation's net capital loss carries back 3 years and forward 5 years. The 2024 loss can be used through 2024 + 5 = 2029.",
          ),
        ],
        [
          cell("Character of the capital loss carryover in 2027"),
          pick(
            CARRYOVER_CHARACTER,
            "Short-term capital loss",
            "A corporation's capital loss carryback or carryover is treated as a short-term capital loss in the year to which it is carried, whatever its original character. It can offset only capital gains, never ordinary income.",
          ),
        ],
        [
          cell("Carryover period of the NOL that arose in 2025"),
          pick(
            NOL_PERIOD,
            "Forward indefinitely",
            "An NOL that arises in a tax year beginning after 2017 cannot be carried back (except for farming losses and certain insurance company losses) and carries forward indefinitely, limited each year to 80% of taxable income. The 2-back, 20-forward period applies to NOLs from before 2018.",
          ),
        ],
      ]),
    ],
  },
];
