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
  p,
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/**
 * FAR task-based simulations TBS-FAR-00001 to TBS-FAR-00010: Area I,
 * financial reporting for business entities (the statement of cash flows,
 * the income statement, comprehensive income, the balance sheet,
 * consolidation, notes, changes in equity) and earnings per share.
 */

const CASH_FLOW_CLASS = [
  "Operating activities",
  "Investing activities",
  "Financing activities",
  "Noncash investing and financing activity (disclosed)",
  "Not reported or disclosed",
];
const cashFlowClass = picker(CASH_FLOW_CLASS);

const INCOME_PLACEMENT = [
  "Income from continuing operations",
  "Discontinued operations",
  "Extraordinary items, net of income tax",
  "Other comprehensive income",
  "No gain or loss is recognized",
];
const placement = picker(INCOME_PLACEMENT);

const DEBT_CLASS = ["Current liability", "Noncurrent liability", "Part current and part noncurrent"];
const debtClass = picker(DEBT_CLASS);

const CONSOLIDATION_ACCOUNTS = [
  "Accounts payable",
  "Accounts receivable",
  "Accumulated depreciation",
  "Additional paid-in capital, Selby",
  "Cash",
  "Common stock, Harrow",
  "Common stock, Selby",
  "Cost of goods sold",
  "Depreciation expense",
  "Dividend income",
  "Dividends declared, Selby",
  "Equipment",
  "Gain on bargain purchase",
  "Goodwill",
  "Inventory",
  "Investment in Selby",
  "Land",
  "Noncontrolling interest",
  "Retained earnings, Harrow",
  "Retained earnings, Selby",
  "Sales",
];

const EPS_TREATMENT = [
  "Included in basic and diluted EPS",
  "Included in diluted EPS",
  "Excluded: antidilutive",
  "Excluded: no dividends were declared on it",
];
const epsTreatment = picker(EPS_TREATMENT);

export const simulations: TbsQuestion[] = [
  /* ---- TBS-FAR-00001 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00001",
    title: "Statement of cash flows: operating activities by the indirect method",
    blueprint: "I-A-5",
    skill: "Application",
    reference: "/far/financial-statement-presentation/statement-of-cash-flows",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "income-statement",
        "Income Statement",
        p("**Cobalt Ridge Outfitters Inc.**\n**Income Statement**\n**Year Ended December 31, Year 2**"),
        table(
          ["", "Amount ($)"],
          [
            ["Sales revenue", "2,450,000"],
            ["Cost of goods sold", "(1,470,000)"],
            ["Gross profit", "980,000"],
            ["Selling, general and administrative expenses", "(612,000)"],
            ["Gain on sale of equipment", "14,000"],
            ["Operating income", "382,000"],
            ["Equity in earnings of Lark Co.", "36,000"],
            ["Interest expense", "(42,000)"],
            ["Income before income taxes", "376,000"],
            ["Income tax expense", "(94,000)"],
            ["**Net income**", "**282,000**"],
          ],
          { widths: [null, 180], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "balance-sheets",
        "Comparative Balance Sheets",
        p("**Cobalt Ridge Outfitters Inc.**\n**Balance Sheets**\n**December 31, Year 2 and Year 1**"),
        table(
          ["", "Year 2 ($)", "Year 1 ($)"],
          [
            ["Cash", "298,000", "160,000"],
            ["Accounts receivable, net", "318,000", "274,000"],
            ["Inventory", "402,000", "431,000"],
            ["Prepaid insurance", "18,000", "18,000"],
            ["Investment in Lark Co. (equity method)", "431,000", "410,000"],
            ["Equipment", "1,310,000", "1,240,000"],
            ["Accumulated depreciation", "(504,000)", "(486,000)"],
            ["Patent, net of amortization", "84,000", "96,000"],
            ["Land", "300,000", "300,000"],
            ["**Total assets**", "**2,657,000**", "**2,443,000**"],
            ["Accounts payable", "236,000", "198,000"],
            ["Income taxes payable", "21,000", "15,000"],
            ["Dividends payable", "30,000", "25,000"],
            ["Bonds payable, 6%", "800,000", "800,000"],
            ["Premium on bonds payable", "24,000", "30,000"],
            ["Deferred tax liability", "57,000", "48,000"],
            ["Common stock, $1 par", "200,000", "200,000"],
            ["Additional paid-in capital", "600,000", "600,000"],
            ["Retained earnings", "689,000", "527,000"],
            ["**Total liabilities and stockholders' equity**", "**2,657,000**", "**2,443,000**"],
          ],
          { widths: [null, 150, 150], align: ["left", "right", "right"] },
        ),
      ),
      exhibit(
        "controller-email",
        "Email from Controller",
        fields(
          ["From:", "Dana Whitcomb, Controller"],
          ["To:", "Accounting staff"],
          ["Sent:", "January 22, Year 3"],
          ["Subject:", "Year 2 statement of cash flows"],
        ),
        p("Here is what you will need beyond the statements for the Year 2 cash flow statement:"),
        ul(
          "Selling, general and administrative expenses include depreciation of $96,000 and amortization of the patent of $12,000.",
          "On May 1, Year 2, we sold equipment that cost $120,000, with accumulated depreciation of $78,000, for $56,000 in cash.",
          "We bought two machines in Year 2 for a total of $190,000. We paid $150,000 in cash for the first in March. The second, costing $40,000, was delivered on December 20, Year 2. We owe the vendor for it, the $40,000 is included in accounts payable at December 31, Year 2, and we will pay it on January 15, Year 3. All other accounts payable at both year ends are owed to suppliers of inventory and services.",
          "We own 30% of Lark Co. and use the equity method. Lark reported net income of $120,000 for Year 2 and paid dividends of $50,000. We classify distributions under the cumulative earnings approach, and our cumulative distributions from Lark have never exceeded our cumulative equity in its earnings.",
          "The 6% bonds pay interest each June 30 and December 31. They were issued at a premium, which we amortize by the effective interest method; interest expense is net of $6,000 of premium amortization.",
          "Income tax expense of $94,000 is made up of $85,000 current and $9,000 deferred.",
          "The board declared cash dividends of $120,000 during Year 2.",
          "An appraisal in December, Year 2, valued the land at $420,000.",
        ),
        p("Dana"),
      ),
    ],
    body: [
      p(
        "Cobalt Ridge Outfitters Inc. sells camping and climbing equipment through its own stores. You are a staff accountant preparing its statement of cash flows for the year ended December 31, Year 2. Cobalt Ridge reports operating activities by the indirect method.",
      ),
      p("Using the information in the exhibits above, complete the two tables below."),
      ul(
        "In the first table, enter in column B the adjustment to net income needed for each item in column A to arrive at net cash provided by operating activities. Enter an adjustment that increases cash from operating activities as a positive number, and one that decreases it as a negative number, using a leading minus sign.",
        "If an item requires no adjustment to net income, enter a zero.",
        "In the second table, enter the amounts Cobalt Ridge discloses as supplemental information. Enter positive numbers.",
        "Enter whole numbers.",
      ),
      grid("operating", [520, 300], [
        [head("Cash flows from operating activities"), head("Adjustment ($)")],
        [cell("Net income"), cell("282,000", "right")],
        [
          cell("Depreciation and amortization"),
          num(
            108000,
            "Depreciation of $96,000 and patent amortization of $12,000 reduced net income without using cash, so both are added back: $96,000 + $12,000 = $108,000.",
          ),
        ],
        [
          cell("Gain on sale of equipment"),
          num(
            -14000,
            "The gain, $56,000 - ($120,000 - $78,000) = $14,000, is in net income, but the whole $56,000 of proceeds is an investing inflow. The gain is subtracted so that the cash is not counted twice.",
          ),
        ],
        [
          cell("Equity in earnings of Lark Co., net of distributions received"),
          num(
            -21000,
            "Net income includes $36,000 of equity in Lark's earnings (30% × $120,000), but only $15,000 of dividends (30% × $50,000) was received in cash. Under the cumulative earnings approach the dividends are returns on the investment, an operating inflow, so the net adjustment is -$36,000 + $15,000 = -$21,000, the same as the increase in the investment account.",
          ),
        ],
        [
          cell("Amortization of premium on bonds payable"),
          num(
            -6000,
            "Amortizing the premium made interest expense ($42,000) smaller than the cash paid ($48,000). The $6,000 reduced expense without any cash, so it is subtracted. The premium fell from $30,000 to $24,000.",
          ),
        ],
        [
          cell("Change in accounts receivable, net"),
          num(
            -44000,
            "Receivables rose from $274,000 to $318,000. Sales of $44,000 were not collected in cash, so the increase is subtracted.",
          ),
        ],
        [
          cell("Change in inventory"),
          num(
            29000,
            "Inventory fell from $431,000 to $402,000. Cost of goods sold includes $29,000 of goods bought in earlier periods, so the decrease is added.",
          ),
        ],
        [
          cell("Change in accounts payable"),
          num(
            -2000,
            "The $40,000 owed for the machine is a payable for equipment, an investing item, not an operating liability; the unpaid purchase is a noncash investing activity. Payables to suppliers of inventory and services fell from $198,000 to $196,000 ($236,000 - $40,000), so $2,000 is subtracted. Using the whole $38,000 increase would overstate operating cash.",
          ),
        ],
        [
          cell("Change in income taxes payable"),
          num(
            6000,
            "Income taxes payable rose from $15,000 to $21,000: $6,000 of current tax expense was not yet paid, so the increase is added.",
          ),
        ],
        [
          cell("Change in deferred tax liability"),
          num(
            9000,
            "Deferred tax expense of $9,000, the increase in the deferred tax liability from $48,000 to $57,000, reduced net income without using cash, so it is added back.",
          ),
        ],
        [
          cell("Change in dividends payable"),
          num(
            0,
            "Dividends are a financing activity and are not in net income. The $5,000 increase in dividends payable is used to find dividends paid ($120,000 - $5,000 = $115,000) in the financing section, so it is not an operating adjustment.",
          ),
        ],
      ]),
      grid("supplemental", [520, 300], [
        [head("Supplemental disclosure"), head("Amount ($)")],
        [
          cell("Cash paid for interest"),
          num(
            48000,
            "Interest expense of $42,000 plus the $6,000 of premium amortization that reduced it. Interest is paid each June 30 and December 31, so nothing is payable at either year end: $42,000 + $6,000 = $48,000, which is $800,000 × 6%.",
          ),
        ],
        [
          cell("Cash paid for income taxes"),
          num(
            79000,
            "Income tax expense, less the deferred portion that used no cash and the increase in taxes still owed: $94,000 - $9,000 - $6,000 = $79,000.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-FAR-00002 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00002",
    title: "Statement of cash flows: investing, financing and noncash activities",
    blueprint: "I-A-5",
    skill: "Analysis",
    reference: "/far/financial-statement-presentation/statement-of-cash-flows",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "transactions",
        "Summary of Year 2 Transactions",
        p(
          "**Halden Marine Supply Corp.**\n**Summary of selected transactions, year ended December 31, Year 2**\nPrepared by the assistant controller",
        ),
        table(
          ["Date", "Transaction"],
          [
            [
              "March 1",
              "Bought a warehouse from Wharfside Realty for $900,000. Paid $180,000 in cash at closing and signed a 10-year, 6% mortgage note payable to Wharfside for the other $720,000, secured by the warehouse.",
            ],
            [
              "April 1 to December 1",
              "Paid Wharfside a total of $60,000 on the mortgage note: $24,000 of principal and $36,000 of interest.",
            ],
            ["May 15", "Issued 10,000 shares of $1 par common stock for $32 per share in cash."],
            [
              "June 30",
              "Sold delivery equipment that cost $250,000, with accumulated depreciation of $190,000, for $85,000 in cash.",
            ],
            ["July 1", "Bought forklifts for $210,000 in cash."],
            ["August 10", "Bought 5-year corporate bonds, classified as available for sale, for $140,000 in cash."],
            [
              "September 30",
              "Collected $30,000 of principal and $2,400 of interest on a two-year loan that Halden made in Year 1 to Brackwater Boatworks, one of its suppliers.",
            ],
            [
              "October 1",
              "Bondholders converted bonds payable with a carrying amount of $400,000 into 16,000 shares of Halden's common stock.",
            ],
            ["November 20", "Bought 2,500 shares of its own common stock for the treasury for $75,000 in cash."],
            [
              "December 1",
              "Bought U.S. Treasury bills maturing in 60 days for $50,000 in cash. Halden treats investments with an original maturity of three months or less as cash equivalents.",
            ],
            ["December 15", "Declared cash dividends of $150,000."],
          ],
          { widths: [150, null] },
        ),
      ),
      exhibit(
        "balances",
        "Selected Account Balances",
        p("**Halden Marine Supply Corp.**\n**Selected general ledger balances**"),
        table(
          ["Account", "Dec. 31, Year 2 ($)", "Dec. 31, Year 1 ($)"],
          [
            ["Loan receivable, Brackwater Boatworks", "30,000", "60,000"],
            ["Mortgage note payable, Wharfside Realty", "696,000", "0"],
            ["Bonds payable, carrying amount", "600,000", "1,000,000"],
            ["Dividends payable", "45,000", "35,000"],
            ["Treasury stock, at cost", "(75,000)", "0"],
          ],
          { widths: [null, 170, 170], align: ["left", "right", "right"] },
        ),
        p(
          "Net income for Year 2 was $610,000, including a $25,000 gain on the sale of the delivery equipment. Depreciation expense was $180,000.",
        ),
      ),
    ],
    body: [
      p(
        "Halden Marine Supply Corp. distributes marine hardware to boatyards and retailers. You are preparing its statement of cash flows for the year ended December 31, Year 2, and the related disclosures. Halden reports operating activities by the indirect method.",
      ),
      p(
        "**Part 1.** For each item in column A, select in column B how Halden reports it in the statement of cash flows or the related disclosures. " +
          ANY_TIMES,
      ),
      grid("classification", [470, 350], [
        [head("Item"), head("Reported as")],
        [
          cell("Cash paid at closing for the warehouse"),
          cashFlowClass(
            "Investing activities",
            "Buying property, plant and equipment is an investing activity, and the $180,000 paid at closing is the only cash that left Halden for the purchase in Year 2.",
          ),
        ],
        [
          cell("The $720,000 mortgage note signed with Wharfside Realty"),
          cashFlowClass(
            "Noncash investing and financing activity (disclosed)",
            "The seller financed $720,000 of the price, so no cash changed hands for that part. Acquiring an asset by taking on debt is disclosed as a noncash investing and financing activity, not reported in the statement.",
          ),
        ],
        [
          cell("Principal paid on the Wharfside mortgage note"),
          cashFlowClass(
            "Financing activities",
            "Repaying the principal of debt is a financing outflow. Payments made at the purchase are investing, but later principal payments on debt the seller provided are repayments of borrowing, so the $24,000 is financing.",
          ),
        ],
        [
          cell("Interest paid on the Wharfside mortgage note"),
          cashFlowClass(
            "Operating activities",
            "Under U.S. GAAP, interest paid is an operating cash flow, even though the debt on which it is paid is financing.",
          ),
        ],
        [
          cell("Principal collected on the loan to Brackwater Boatworks"),
          cashFlowClass(
            "Investing activities",
            "A loan made to another entity is an investment, not a receivable from a sale to a customer, so making it is an investing outflow and collecting its principal is an investing inflow. The $2,400 of interest is operating.",
          ),
        ],
        [
          cell("Purchase of the 60-day Treasury bills"),
          cashFlowClass(
            "Not reported or disclosed",
            "The bills had an original maturity of three months or less, so they are cash equivalents. Exchanging cash for a cash equivalent does not change the total of cash and cash equivalents that the statement explains, so it is not a cash flow.",
          ),
        ],
        [
          cell("Conversion of bonds payable into common stock"),
          cashFlowClass(
            "Noncash investing and financing activity (disclosed)",
            "The conversion turned a $400,000 liability into equity without any cash, so it is disclosed as a noncash financing activity.",
          ),
        ],
        [
          cell("Cash dividends"),
          cashFlowClass(
            "Financing activities",
            "Distributions to owners are financing outflows. The amount reported is the cash paid, $140,000, not the $150,000 declared.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter the net cash flows below. Enter whole numbers, and enter a net outflow as a negative number, using a leading minus sign.",
      ),
      grid("totals", [520, 300], [
        [head("Year ended December 31, Year 2"), head("Amount ($)")],
        [
          cell("Net cash provided by (used in) investing activities"),
          num(
            -415000,
            "-$180,000 for the warehouse + $85,000 from the equipment sale - $210,000 for forklifts - $140,000 for the available-for-sale bonds + $30,000 of loan principal collected = -$415,000. The mortgage note and the Treasury bills are not cash flows, and the $25,000 gain is an adjustment in operating activities, not an investing amount.",
          ),
        ],
        [
          cell("Net cash provided by (used in) financing activities"),
          num(
            81000,
            "$320,000 from issuing stock (10,000 × $32) - $24,000 of mortgage principal - $140,000 of dividends paid ($150,000 declared - $10,000 increase in dividends payable) - $75,000 for treasury stock = $81,000. The bond conversion used no cash.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-FAR-00003 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00003",
    title: "Income statement: discontinued operations, unusual items and foreign currency transactions",
    blueprint: "I-A-2",
    skill: "Analysis",
    reference: "/far/financial-statement-presentation/income-statement",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "cfo-memo",
        "Memo from Chief Financial Officer",
        fields(
          ["To:", "Accounting staff"],
          ["From:", "Lena Okafor, Chief Financial Officer"],
          ["Date:", "February 9, Year 3"],
          ["Subject:", "Year 2 items for the income statement"],
        ),
        p(
          "__Marine Products division__. On August 31, Year 2, the board approved a plan to sell the Marine Products division, and the division met all the criteria to be classified as held for sale that day. The division is a component of Brennick: its operations and cash flows are clearly distinguished from the rest of the company. Leaving the marine market is a strategic shift that will have a major effect on our operations and financial results. The sale to Tidewell Industries closed on November 30, Year 2, at a pretax loss of $90,000: the proceeds, less costs to sell, were $90,000 less than the carrying amount of the division's net assets. The division's results for Year 2 are in a separate exhibit.",
        ),
        p(
          "__Earthquake__. On September 14, Year 2, an earthquake damaged our Fresno warehouse. The uninsured loss was $150,000. It is the first earthquake loss in the company's history, and we consider it both unusual in nature and infrequent in occurrence.",
        ),
        p(
          "__Mexican subsidiary__. Translating the financial statements of Brennick de Mexico, whose functional currency is the Mexican peso, into U.S. dollars produced a translation adjustment for Year 2 of $22,000, a loss. Its earnings are indefinitely reinvested, so no deferred tax is recorded on the adjustment.",
        ),
        p("Brennick's income tax rate is 25% on all items that are taxed."),
      ),
      exhibit(
        "marine-results",
        "Marine Products Division Results",
        p(
          "**Brennick Tool Corp.**\n**Marine Products division: results of operations**\n**January 1 to November 30, Year 2**",
        ),
        table(
          ["", "Amount ($)"],
          [
            ["Sales", "1,100,000"],
            ["Cost of sales", "(820,000)"],
            ["Selling and administrative expenses incurred directly by the division", "(246,000)"],
            ["Depreciation, January through August", "(40,000)"],
            ["Interest on the division's term loan, which the sale agreement required Brennick to repay at closing", "(18,000)"],
            ["Corporate head office costs allocated to the division", "(30,000)"],
            ["**Pretax loss**", "**(54,000)**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "No depreciation was recorded after August 31, Year 2. The head office costs did not end with the sale; from December, Year 2, they are allocated to the other divisions.",
        ),
      ),
      exhibit(
        "fx",
        "Foreign Currency Transactions",
        p("**Brennick Tool Corp.**\n**Transactions with foreign customers and suppliers open at December 31, Year 2**"),
        p("Brennick's functional currency is the U.S. dollar."),
        table(
          ["Date", "Transaction"],
          [
            [
              "October 1, Year 2",
              "Sold tools to Lakeshore Supply Ltd. of Toronto, Canada, for $150,000, invoiced and payable in U.S. dollars on January 31, Year 3.",
            ],
            [
              "November 15, Year 2",
              "Bought inventory from Rheinwerk GmbH of Germany for €200,000, payable in euros on January 15, Year 3.",
            ],
          ],
          { widths: [170, null] },
        ),
        table(
          ["Date", "U.S. dollars per euro", "U.S. dollars per Canadian dollar"],
          [
            ["October 1, Year 2", "1.06", "0.74"],
            ["November 15, Year 2", "1.08", "0.73"],
            ["December 31, Year 2", "1.12", "0.71"],
            ["January 15, Year 3", "1.10", "0.72"],
          ],
          { widths: [null, 190, 230], align: ["left", "right", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Brennick Tool Corp. manufactures industrial cutting tools. You are a senior accountant preparing its income statement and statement of comprehensive income for the year ended December 31, Year 2, and you have been asked how six items should be reported.",
      ),
      p("Using the information in the exhibits above, complete the table below for each item in column A."),
      ul(
        "In column B, select where the item is reported in Brennick's Year 2 statements of income and comprehensive income. " +
          ANY_TIMES,
        "In column C, enter the amount reported. Enter an amount in income from continuing operations before income tax, and an amount in discontinued operations or other comprehensive income net of income tax.",
        "Enter a loss or an expense as a negative number, using a leading minus sign. If no amount is reported, enter a zero. Enter whole numbers.",
      ),
      grid("placement", [380, 260, 180], [
        [head("Item"), head("Where reported"), head("Amount ($)")],
        [
          cell("Earthquake damage to the Fresno warehouse"),
          placement(
            "Income from continuing operations",
            "An item that is unusual in nature and infrequent in occurrence stays in income from continuing operations, as a separate line or disclosed in the notes. GAAP no longer has an extraordinary items category, so the loss is not shown net of tax below continuing operations.",
          ),
          num(
            -150000,
            "Items in continuing operations are reported before tax, so the loss is the full -$150,000. Its tax benefit is part of income tax expense on continuing operations.",
          ),
        ],
        [
          cell("Results of operations of the Marine Products division, January 1 to November 30, Year 2"),
          placement(
            "Discontinued operations",
            "The division is a component, it has been disposed of, and its disposal is a strategic shift with a major effect on Brennick's operations, so its results for the year are reported in discontinued operations.",
          ),
          num(
            -18000,
            "$1,100,000 - $820,000 - $246,000 - $40,000 - $18,000 = -$24,000 before tax, and -$24,000 × (1 - 25%) = -$18,000 net of tax. Interest on debt that must be repaid because of the sale is allocated to discontinued operations. The $30,000 of corporate overhead is not: it continues after the sale, so it stays in continuing operations.",
          ),
        ],
        [
          cell("Loss on the sale of the Marine Products division"),
          placement(
            "Discontinued operations",
            "The gain or loss on disposing of the component is part of discontinued operations, presented on the face of the income statement or disclosed in the notes.",
          ),
          num(-67500, "Like the results of operations, the loss is reported net of tax: -$90,000 × (1 - 25%) = -$67,500."),
        ],
        [
          cell("Change in the exchange rate on the amount owed to Rheinwerk GmbH, November 15 to December 31, Year 2"),
          placement(
            "Income from continuing operations",
            "The payable is denominated in euros, a foreign currency, so it is remeasured at the December 31 spot rate. The change is a foreign currency transaction loss, reported in net income within continuing operations.",
          ),
          num(
            -8000,
            "€200,000 × ($1.12 - $1.08) = $8,000 more owed in dollars, a loss of -$8,000 before tax. The January 15, Year 3, rate belongs to Year 3.",
          ),
        ],
        [
          cell("Change in the exchange rate on the amount due from Lakeshore Supply Ltd., October 1 to December 31, Year 2"),
          placement(
            "No gain or loss is recognized",
            "The receivable is denominated in U.S. dollars, Brennick's functional currency, so Brennick will collect $150,000 whatever happens to the Canadian dollar. A foreign customer alone creates no foreign currency transaction gain or loss.",
          ),
          num(0, "The receivable stays at $150,000, so no amount is reported for the change in the Canadian dollar."),
        ],
        [
          cell("Translation adjustment for Brennick de Mexico"),
          placement(
            "Other comprehensive income",
            "Translating a foreign subsidiary's statements from its functional currency into the reporting currency produces a translation adjustment, which is reported in other comprehensive income. Transaction gains and losses go to net income; translation adjustments do not.",
          ),
          num(
            -22000,
            "No tax is recorded on the adjustment, because the subsidiary's earnings are indefinitely reinvested, so the amount in other comprehensive income is the full -$22,000.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-FAR-00004 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00004",
    title: "Statement of comprehensive income and AOCI rollforward",
    blueprint: "I-A-3",
    skill: "Application",
    reference: "/far/financial-statement-presentation/comprehensive-income",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "income-statement",
        "Income Statement",
        p("**Wexford Instruments Inc.**\n**Condensed Income Statement**\n**Year Ended December 31, Year 2**"),
        table(
          ["", "Amount ($)"],
          [
            ["Net sales", "5,860,000"],
            ["Cost of goods sold", "(3,720,000)"],
            ["Operating expenses, including net periodic pension cost", "(1,560,000)"],
            ["Gain on sale of available-for-sale debt securities", "18,000"],
            ["Unrealized gain on equity securities", "9,000"],
            ["Interest and dividend income", "33,000"],
            ["Income before income taxes", "640,000"],
            ["Income tax expense", "(160,000)"],
            ["**Net income**", "**480,000**"],
          ],
          { widths: [null, 170], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "investments",
        "Investment Schedule",
        p("**Wexford Instruments Inc.**\n**Debt securities classified as available for sale, Year 2**"),
        table(
          ["Issue", "Amortized cost ($)", "Fair value, Jan. 1, Year 2 ($)", "Fair value, Dec. 31, Year 2 ($)", "Notes"],
          [
            ["Arden Corp. 5% bonds", "200,000", "212,000", "Not held", "Sold September 30, Year 2, for $218,000"],
            ["Bexley Co. 4% bonds", "400,000", "418,000", "431,000", "Held all year"],
            ["Calder Inc. 6% bonds", "150,000", "Not held", "146,000", "Bought March 1, Year 2"],
          ],
          { widths: [150, 110, 120, 120, null], align: ["left", "right", "right", "right", "left"] },
        ),
        p(
          "All three issues were bought at face, so amortized cost equals face. The decline in the Calder bonds is due to a rise in market interest rates. Wexford does not intend to sell them, it is not more likely than not that it will have to sell them before their value recovers, and no credit loss is expected.",
        ),
        p(
          "Wexford also holds equity securities with readily determinable fair values, which it measures at fair value through net income. Their fair value rose $9,000 in Year 2.",
        ),
      ),
      exhibit(
        "pension",
        "Pension Report",
        p("**Wexford Instruments Inc. Retirement Plan**\n**Summary from the plan actuary, Year 2**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Prior service cost in AOCI, January 1, Year 2, before tax", "80,000"],
            ["Net actuarial loss in AOCI, January 1, Year 2, before tax", "40,000"],
            ["Net periodic pension cost, Year 2", "142,000"],
            ["Amortization of prior service cost included in net periodic pension cost", "16,000"],
            ["Amortization of net actuarial loss included in net periodic pension cost", "0"],
            ["Net actuarial loss arising in Year 2 (actual return on plan assets below the expected return)", "28,000"],
            ["Employer contributions, Year 2", "150,000"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        p("The net actuarial loss at January 1, Year 2, was within the corridor, so none of it is amortized in Year 2."),
      ),
      exhibit(
        "aoci",
        "AOCI Workpaper",
        p("**Wexford Instruments Inc.**\n**Accumulated other comprehensive income, January 1, Year 2, net of tax**"),
        table(
          ["Component", "Balance ($)"],
          [
            ["Unrealized gains on available-for-sale debt securities", "22,500"],
            ["Pension adjustments (prior service cost $60,000; net actuarial loss $30,000)", "(90,000)"],
            ["Foreign currency translation adjustments", "14,000"],
            ["**Total**", "**(53,500)**"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        p(
          "Wexford's income tax rate is 25%, and the tax effects of its other comprehensive income items are recorded at that rate, except translation adjustments. The earnings of Wexford's Irish subsidiary are indefinitely reinvested, so no deferred tax is recorded on its translation adjustments. The translation adjustment for Year 2 is a loss of $22,000.",
        ),
      ),
    ],
    body: [
      p(
        "Wexford Instruments Inc. manufactures laboratory instruments. You are preparing its statement of comprehensive income for the year ended December 31, Year 2, presented as a separate statement that begins with net income, and the note that shows the components of accumulated other comprehensive income (AOCI) at year end.",
      ),
      p("Using the information in the exhibits above, complete the two tables below."),
      ul(
        "Enter each amount net of income tax. Enter whole numbers.",
        "Enter an item that reduces other comprehensive income, and an AOCI balance that is a net loss (a debit balance), as a negative number, using a leading minus sign.",
      ),
      grid("oci", [560, 260], [
        [head("Statement of comprehensive income, Year 2"), head("Amount ($)")],
        [cell("Net income"), cell("480,000", "right")],
        [
          cell("Unrealized holding gains (losses) on available-for-sale debt securities arising during the year"),
          num(
            11250,
            "Arden rose $6,000 before it was sold ($218,000 - $212,000), Bexley rose $13,000 ($431,000 - $418,000) and Calder fell $4,000 ($146,000 - $150,000): $15,000 before tax, and $15,000 × 75% = $11,250. The $9,000 gain on equity securities is in net income, not OCI.",
          ),
        ],
        [
          cell("Reclassification adjustment for gains on available-for-sale debt securities included in net income"),
          num(
            -13500,
            "The whole $18,000 gain realized on the Arden bonds is in net income: $12,000 had been in AOCI at January 1 and $6,000 arose in Year 2 OCI. Removing it from OCI keeps it from being counted twice in comprehensive income: -$18,000 × 75% = -$13,500.",
          ),
        ],
        [
          cell("Net actuarial gain (loss) arising during the year"),
          num(
            -21000,
            "The $28,000 net actuarial loss that arose in Year 2 is recognized in OCI, not in pension cost: -$28,000 × 75% = -$21,000.",
          ),
        ],
        [
          cell("Amortization of prior service cost included in net periodic pension cost"),
          num(
            12000,
            "The $16,000 of prior service cost amortized into pension cost reduces net income, and the same amount is reclassified out of AOCI, which increases OCI: $16,000 × 75% = $12,000.",
          ),
        ],
        [
          cell("Foreign currency translation adjustment"),
          num(-22000, "The translation loss of $22,000 has no tax effect, because the subsidiary's earnings are indefinitely reinvested."),
        ],
        [
          cell("Comprehensive income"),
          num(
            446750,
            "Other comprehensive income is $11,250 - $13,500 - $21,000 + $12,000 - $22,000 = -$33,250, so comprehensive income is $480,000 - $33,250 = $446,750.",
          ),
        ],
      ]),
      grid("aoci-ending", [560, 260], [
        [head("AOCI, December 31, Year 2"), head("Balance ($)")],
        [
          cell("Unrealized gains and losses on available-for-sale debt securities"),
          num(
            20250,
            "$22,500 at January 1 + $11,250 - $13,500 = $20,250. Check: the bonds still held cost $550,000 ($400,000 + $150,000) and are worth $577,000 ($431,000 + $146,000), a $27,000 unrealized gain, and $27,000 × 75% = $20,250.",
          ),
        ],
        [
          cell("Pension adjustments"),
          num(
            -99000,
            "-$90,000 at January 1 - $21,000 for the new actuarial loss + $12,000 of prior service cost amortized = -$99,000.",
          ),
        ],
        [
          cell("Total accumulated other comprehensive income"),
          num(
            -86750,
            "-$53,500 at January 1 - $33,250 of Year 2 OCI = -$86,750. By component: $20,250 - $99,000 - $8,000 of translation adjustments ($14,000 - $22,000).",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-FAR-00005 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00005",
    title: "Classified balance sheet: current and noncurrent debt, refinancing and callable debt",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: "/far/financial-statement-presentation/balance-sheet",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "debt-schedule",
        "Debt Schedule",
        p("**Pellston Freight Lines Inc.**\n**Notes payable and long-term debt**\n**December 31, Year 2**"),
        table(
          ["Ref.", "Lender and instrument", "Rate", "Balance ($)", "Terms"],
          [
            ["A", "Kestrel Bank, note payable", "7.0%", "500,000", "Due February 28, Year 3"],
            ["B", "Orland Savings, note payable", "6.5%", "300,000", "Due April 1, Year 3"],
            [
              "C",
              "First Meridian Bank, term loan",
              "6.0%",
              "800,000",
              "Four annual installments of $200,000, each October 1, Year 3 to Year 6. Covenant: current ratio of at least 1.25 at each quarter end",
            ],
            ["D", "Granite Trust, mortgage note", "5.0%", "1,200,000", "$100,000 of principal due each June 30, Year 3 to Year 14"],
            ["E", "Series B bonds", "8.0%", "400,000", "Mature August 1, Year 3"],
            ["", "**Total**", "", "**3,200,000**", ""],
          ],
          { widths: [50, 200, 60, 110, null], align: ["left", "left", "right", "right", "left"] },
        ),
        p(
          "The bond sinking fund held $400,000 of cash and Treasury securities at December 31, Year 2. It is reported with investments and funds, a noncurrent asset, and its trustee will use it to retire the Series B bonds at maturity.",
        ),
        p("The Year 2 financial statements will be issued on March 12, Year 3. Accrued interest is reported separately and is not part of the balances above."),
      ),
      exhibit(
        "treasurer-email",
        "Email from Treasurer",
        fields(
          ["From:", "Neil Abernathy, Treasurer"],
          ["To:", "Financial reporting team"],
          ["Sent:", "March 3, Year 3"],
          ["Subject:", "Debt classification at year end"],
        ),
        p("Here is where each of the short-term notes stands."),
        p(
          "__Kestrel note__. On February 10, Year 3, we issued $350,000 of 5-year notes to Ardmore Life Insurance to refinance the Kestrel note. On February 28 we repaid the $500,000 Kestrel note with those proceeds and $150,000 of our own cash.",
        ),
        p(
          "__Orland note__. We intend to refinance this note on a long-term basis. On January 20, Year 3, we signed a three-year revolving credit agreement with Bryce Capital that lets us borrow up to $500,000, and we plan to draw on it on April 1 to repay Orland. Bryce is well capitalized, and we have complied with every term of the agreement. Section 9.1 of the agreement reads: \"The Lender may terminate its commitment and decline any request for an advance if, in the Lender's sole judgment, a material adverse change has occurred in the Borrower's business or financial condition.\"",
        ),
        p(
          "__First Meridian loan__. Fourth-quarter freight volume was down, and our current ratio at December 31, Year 2, was 1.10. The bank's letter is attached.",
        ),
        p("__Granite mortgage__. All payments are on schedule."),
      ),
      exhibit(
        "bank-letter",
        "Letter from First Meridian Bank",
        p("**First Meridian Bank**\nCommercial Lending Department"),
        p("February 5, Year 3"),
        p("Mr. Neil Abernathy, Treasurer\nPellston Freight Lines Inc."),
        p("Dear Mr. Abernathy:"),
        p(
          "Pellston's current ratio at December 31, Year 2, was 1.10, below the minimum of 1.25 required by Section 6.4 of the Term Loan Agreement. Under Section 8.1, failure to meet that covenant permits the Bank to declare the entire unpaid principal immediately due and payable. The agreement provides no grace period for curing the violation.",
        ),
        p(
          "The Bank waives its right to demand repayment because of the December 31, Year 2, violation until July 1, Year 3. On and after that date, the Bank may exercise all of its rights under the agreement.",
        ),
        p("Sincerely,\nRuth Calloway, Vice President"),
      ),
    ],
    body: [
      p(
        "Pellston Freight Lines Inc. operates a regional trucking business and has a December 31 year end. You are a senior accountant preparing its classified balance sheet at December 31, Year 2, and you are reviewing how each debt in the *Debt Schedule* exhibit should be classified.",
      ),
      p("Using the information in the exhibits above, complete the table below for each debt in column A."),
      ul(
        "In column B, select how the debt is classified in the December 31, Year 2, balance sheet. " + ANY_TIMES,
        "In column C, enter the amount of the debt reported as a current liability. If none of it is current, enter a zero. Enter whole numbers.",
      ),
      grid("classification", [330, 290, 200], [
        [head("Debt"), head("Classification"), head("Amount reported as current ($)")],
        [
          cell("A. Kestrel Bank note, $500,000"),
          debtClass(
            "Part current and part noncurrent",
            "Pellston intended to refinance the note and, before the statements were issued, did so in part by issuing 5-year notes. The amount excluded from current liabilities cannot exceed the $350,000 actually refinanced; the rest was repaid with current assets and stays current.",
          ),
          num(150000, "$500,000 - $350,000 refinanced on a long-term basis = $150,000, the part repaid from Pellston's own cash."),
        ],
        [
          cell("B. Orland Savings note, $300,000"),
          debtClass(
            "Current liability",
            "Intent is not enough: the ability to refinance must be shown by a refinancing or by a financing agreement the lender cannot cancel except for a violation that can be objectively measured. Section 9.1 lets Bryce cancel on its own judgment of a material adverse change, so the agreement does not demonstrate the ability to refinance.",
          ),
          num(300000, "The agreement does not qualify, so the whole $300,000 note, due April 1, Year 3, is current. Its $500,000 limit does not matter."),
        ],
        [
          cell("C. First Meridian Bank term loan, $800,000"),
          debtClass(
            "Current liability",
            "The covenant violation at the balance sheet date made the loan callable, and there is no grace period. The waiver runs only to July 1, Year 3, which is not more than one year after December 31, Year 2, so the loan is current.",
          ),
          num(
            800000,
            "Because the bank can demand the whole loan within one year of the balance sheet date, all $800,000 is current, not just the $200,000 installment due October 1, Year 3.",
          ),
        ],
        [
          cell("D. Granite Trust mortgage note, $1,200,000"),
          debtClass(
            "Part current and part noncurrent",
            "Only the principal due within one year of the balance sheet date is a current liability, the current portion of long-term debt. The rest is noncurrent.",
          ),
          num(100000, "The installment due June 30, Year 3, $100,000, is current; the remaining $1,100,000 is noncurrent."),
        ],
        [
          cell("E. Series B bonds, $400,000"),
          debtClass(
            "Noncurrent liability",
            "The bonds mature within a year, but they will be retired from the sinking fund, which is not a current asset. Debt that will be paid from noncurrent assets stays noncurrent, because paying it will not use working capital.",
          ),
          num(0, "The sinking fund holds the full $400,000 needed to retire the bonds, so none of them is reported as current."),
        ],
      ]),
    ],
  },

  /* ---- TBS-FAR-00006 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00006",
    title: "Consolidation of a wholly owned subsidiary: worksheet elimination entries",
    blueprint: "I-A-6",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/consolidated-financial-statements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "acquisition-memo",
        "Acquisition Memo",
        fields(
          ["To:", "Consolidation file"],
          ["From:", "Corporate controller, Harrow Mills Inc."],
          ["Date:", "January 15, Year 2"],
          ["Subject:", "Acquisition of Selby Fabrics Co."],
        ),
        p(
          "On January 1, Year 2, Harrow Mills Inc. bought all 30,000 outstanding shares of Selby Fabrics Co. for $1,150,000 in cash. Harrow will account for its investment in Selby by the cost method in its own books and will prepare consolidated financial statements at each year end.",
        ),
        table(
          ["Selby's stockholders' equity, January 1, Year 2", "Amount ($)"],
          [
            ["Common stock, $10 par", "300,000"],
            ["Additional paid-in capital", "200,000"],
            ["Retained earnings", "450,000"],
            ["**Total**", "**950,000**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "At the acquisition date, the fair values of Selby's identifiable assets and liabilities equaled their carrying amounts, except for its equipment, whose fair value was $120,000 more than its carrying amount. The equipment then had a remaining useful life of 8 years; it is depreciated straight-line, with no salvage value. The rest of the price, $80,000, is goodwill.",
        ),
      ),
      exhibit(
        "intercompany",
        "Intercompany Activity",
        p("**Harrow Mills Inc. and Selby Fabrics Co.**\n**Intercompany activity and other matters, Year 2**"),
        ul(
          "During Year 2, Harrow sold fabric to Selby for $240,000. The fabric had cost Harrow $180,000.",
          "At December 31, Year 2, Selby's inventory included fabric bought from Harrow for $72,000. Selby had sold the rest of that fabric to outside customers.",
          "At December 31, Year 2, Selby owed Harrow $45,000 for fabric.",
          "Selby declared and paid cash dividends of $60,000 on December 10, Year 2. Harrow recorded the $60,000 it received as dividend income.",
          "Selby reported net income of $210,000 for Year 2.",
          "Goodwill was tested at year end and is not impaired.",
          "An independent appraisal at December 31, Year 2, valued Selby's land at $90,000 more than its carrying amount.",
        ),
      ),
      exhibit(
        "trial-balances",
        "Selected Trial Balance Accounts",
        p("**Harrow Mills Inc. and Selby Fabrics Co.**\n**Selected accounts from the pre-closing trial balances, December 31, Year 2**"),
        table(
          ["Account", "Harrow ($)", "Selby ($)"],
          [
            ["Accounts receivable", "612,000", "284,000"],
            ["Inventory", "845,000", "396,000"],
            ["Investment in Selby", "1,150,000", "0"],
            ["Land", "500,000", "260,000"],
            ["Equipment", "2,400,000", "1,100,000"],
            ["Accumulated depreciation", "(960,000)", "(420,000)"],
            ["Accounts payable", "(388,000)", "(205,000)"],
            ["Common stock", "(1,000,000)", "(300,000)"],
            ["Additional paid-in capital", "(2,100,000)", "(200,000)"],
            ["Retained earnings, January 1, Year 2", "(3,240,000)", "(450,000)"],
            ["Dividends declared", "250,000", "60,000"],
            ["Sales", "(5,600,000)", "(1,900,000)"],
            ["Dividend income", "(60,000)", "0"],
            ["Cost of goods sold", "3,360,000", "1,140,000"],
            ["Depreciation expense", "240,000", "110,000"],
          ],
          { widths: [null, 160, 160], align: ["left", "right", "right"] },
        ),
        p("Debit balances are shown as positive amounts and credit balances in parentheses."),
      ),
    ],
    body: [
      p(
        "Harrow Mills Inc. weaves and sells fabric. On January 1, Year 2, it acquired all of the stock of Selby Fabrics Co., a finisher and distributor of fabric. You are preparing the consolidation worksheet at December 31, Year 2, which starts from the two companies' pre-closing trial balances.",
      ),
      p(
        "For each item below, prepare the elimination or adjustment entry, if any, to be posted on the consolidation worksheet at December 31, Year 2. The entries are made only on the worksheet, not in either company's books. Ignore income taxes.",
      ),
      ul(
        "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
        "Enter whole numbers.",
        "If no worksheet entry is required, check the No Entry Required box above the table.",
      ),
      p(
        "**1.** Eliminate Harrow's investment in Selby against Selby's stockholders' equity, and record the acquisition-date fair value adjustment and goodwill.",
      ),
      journal(
        "investment",
        CONSOLIDATION_ACCOUNTS,
        [
          dr("Common stock, Selby", 300000),
          dr("Additional paid-in capital, Selby", 200000),
          dr("Retained earnings, Selby", 450000),
          dr("Equipment", 120000),
          dr("Goodwill", 80000),
          cr("Investment in Selby", 1150000),
        ],
        [
          "The worksheet replaces the $1,150,000 investment with what Harrow bought: Selby's equity at the acquisition date (common stock $300,000, additional paid-in capital $200,000 and retained earnings $450,000), the $120,000 increase of the equipment to fair value, and $80,000 of goodwill.",
          "Harrow uses the cost method and this is the first year after the acquisition, so Selby's retained earnings in the pre-closing trial balance is still the $450,000 at January 1, Year 2. Harrow owns all of Selby, so there is no noncontrolling interest.",
          "Check: $300,000 + $200,000 + $450,000 + $120,000 + $80,000 = $1,150,000.",
        ],
      ),
      p("**2.** Eliminate Selby's Year 2 dividends."),
      journal(
        "dividends",
        CONSOLIDATION_ACCOUNTS,
        [dr("Dividend income", 60000), cr("Dividends declared, Selby", 60000)],
        [
          "Under the cost method, Harrow recorded the $60,000 it received as dividend income. Within the group the dividend only moves cash from one company to the other, so the worksheet removes Harrow's dividend income and Selby's dividends declared.",
        ],
      ),
      p("**3.** Record Year 2 depreciation of the fair value adjustment to Selby's equipment."),
      journal(
        "depreciation",
        CONSOLIDATION_ACCOUNTS,
        [dr("Depreciation expense", 15000), cr("Accumulated depreciation", 15000)],
        [
          "Selby depreciates the equipment on its old carrying amount. The group acquired it at a fair value $120,000 higher, so consolidated depreciation is higher by $120,000 ÷ 8 = $15,000 a year.",
        ],
      ),
      p("**4.** Eliminate Harrow's Year 2 sales of fabric to Selby."),
      journal(
        "intercompany-sales",
        CONSOLIDATION_ACCOUNTS,
        [dr("Sales", 240000), cr("Cost of goods sold", 240000)],
        [
          "A sale from one member of the group to another is not a sale to anyone outside it. The entry removes the $240,000 from Harrow's sales and from the cost of goods sold, where Selby's purchase price flows, so that consolidated cost of goods sold reflects only the group's own cost.",
        ],
      ),
      p("**5.** Eliminate the unrealized profit in Selby's inventory at December 31, Year 2."),
      journal(
        "unrealized-profit",
        CONSOLIDATION_ACCOUNTS,
        [dr("Cost of goods sold", 18000), cr("Inventory", 18000)],
        [
          "Harrow's gross profit on the sales was $60,000 ($240,000 - $180,000), or 25% of the selling price. Selby still holds fabric bought from Harrow for $72,000, so $72,000 × 25% = $18,000 of that profit has not been earned from outside customers.",
          "The entry reduces the inventory to Harrow's cost, $54,000, and increases cost of goods sold, which defers the profit until Selby sells the fabric.",
        ],
      ),
      p("**6.** Eliminate the intercompany balance owed at December 31, Year 2."),
      journal(
        "intercompany-balance",
        CONSOLIDATION_ACCOUNTS,
        [dr("Accounts payable", 45000), cr("Accounts receivable", 45000)],
        [
          "At year end Selby owes Harrow $45,000. A group cannot owe money to itself, so Harrow's receivable and Selby's payable are both eliminated. The entry does not affect income.",
        ],
      ),
      p("**7.** Reflect the December 31, Year 2, appraisal of Selby's land."),
      journal("land-appraisal", CONSOLIDATION_ACCOUNTS, "none", [
        "Selby's assets were measured at fair value once, at the acquisition date. After that, the consolidated statements carry them at those amounts, less depreciation where it applies; land is not written up for a later increase in its value. No worksheet entry is made.",
      ]),
    ],
  },

  /* ---- TBS-FAR-00007 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00007",
    title: "Consolidated amounts with a noncontrolling interest and intercompany sales",
    blueprint: "I-A-6",
    skill: "Analysis",
    reference: "/far/special-topics-and-transactions/consolidated-financial-statements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "consolidation-memo",
        "Consolidation Memo",
        fields(
          ["To:", "Year 2 consolidation file"],
          ["From:", "Assistant controller, Corvane Industries Inc."],
          ["Date:", "January 20, Year 3"],
          ["Subject:", "Background for the Year 2 consolidation of Delmar Packaging Co."],
        ),
        p(
          "On January 1, Year 1, Corvane Industries Inc. acquired 80% of the outstanding common stock of Delmar Packaging Co. for $1,600,000 in cash. The fair value of the 20% noncontrolling interest at that date was $390,000, and Delmar's book value was $1,700,000.",
        ),
        p(
          "Delmar's identifiable assets and liabilities were carried at fair value at the acquisition date, except a building whose fair value was $150,000 more than its carrying amount. The building then had a remaining useful life of 10 years; depreciation is straight-line, with no salvage value, and is reported in operating expenses. Goodwill of $140,000 was recognized and has not been impaired.",
        ),
        p(
          "Corvane accounts for its investment in Delmar by the cost method in its own books. The noncontrolling interest reported in the December 31, Year 1, consolidated balance sheet was $418,600.",
        ),
      ),
      exhibit(
        "separate-statements",
        "Separate Financial Statements",
        p("**Corvane Industries Inc. and Delmar Packaging Co.**\n**Separate income statements, year ended December 31, Year 2**"),
        table(
          ["", "Corvane ($)", "Delmar ($)"],
          [
            ["Sales", "3,400,000", "1,500,000"],
            ["Cost of goods sold", "(2,040,000)", "(900,000)"],
            ["Operating expenses", "(760,000)", "(300,000)"],
            ["Dividend income from Delmar", "80,000", "0"],
            ["**Net income**", "**680,000**", "**300,000**"],
          ],
          { widths: [null, 160, 160], align: ["left", "right", "right"] },
        ),
        p("**Selected balances, December 31, Year 2**"),
        table(
          ["", "Corvane ($)", "Delmar ($)"],
          [
            ["Accounts receivable", "410,000", "260,000"],
            ["Inventory", "520,000", "310,000"],
          ],
          { widths: [null, 160, 160], align: ["left", "right", "right"] },
        ),
        p("Delmar declared and paid cash dividends of $100,000 in Year 2."),
      ),
      exhibit(
        "intercompany",
        "Intercompany Transactions",
        p("**Corvane Industries Inc. and Delmar Packaging Co.**\n**Intercompany transactions**"),
        ul(
          "Delmar sells bottles and cartons to Corvane at a gross profit of 25% of the selling price. Its sales to Corvane were $200,000 in Year 2.",
          "Corvane's inventory included bottles and cartons bought from Delmar of $48,000 at December 31, Year 1, and $80,000 at December 31, Year 2. Those on hand at December 31, Year 1, were all used in products sold to outside customers in Year 2.",
          "In Year 2, Corvane sold surplus resin to Delmar for $120,000, which it reported in sales. The resin had cost Corvane $90,000, which it reported in cost of goods sold. At December 31, Year 2, Delmar still held resin bought from Corvane for $30,000; it had used the rest in bottles and cartons sold to outside customers.",
          "At December 31, Year 2, Corvane owed Delmar $50,000, and Delmar owed Corvane $35,000, for these purchases. Both amounts are included in the accounts receivable in the separate balances.",
        ),
      ),
    ],
    body: [
      p(
        "Corvane Industries Inc. makes household cleaning products. It owns 80% of Delmar Packaging Co., which makes bottles and cartons. You are preparing Corvane's consolidated financial statements for the year ended December 31, Year 2.",
      ),
      p(
        "Using the information in the exhibits above, enter in column B the amount that Corvane reports in its consolidated financial statements for each item in column A. Enter whole numbers. Ignore income taxes.",
      ),
      grid("income", [560, 260], [
        [head("Consolidated income statement, Year 2"), head("Amount ($)")],
        [
          cell("Sales"),
          num(
            4580000,
            "$3,400,000 + $1,500,000 - $200,000 of Delmar's sales to Corvane - $120,000 of Corvane's sales to Delmar = $4,580,000. Intercompany sales are eliminated in full, whatever the ownership percentage.",
          ),
        ],
        [
          cell("Cost of goods sold"),
          num(
            2635500,
            "$2,040,000 + $900,000 - $320,000 of intercompany purchases + $20,000 of profit in Corvane's ending inventory ($80,000 × 25%) + $7,500 in Delmar's ending inventory ($30,000 × 25%, Corvane's gross profit of $30,000 on $120,000 of resin sales) - $12,000 of profit in Corvane's beginning inventory that was realized in Year 2 ($48,000 × 25%) = $2,635,500.",
          ),
        ],
        [
          cell("Operating expenses"),
          num(
            1075000,
            "$760,000 + $300,000 + $15,000 of depreciation on the building's fair value adjustment ($150,000 ÷ 10) = $1,075,000.",
          ),
        ],
        [
          cell("Consolidated net income"),
          num(
            869500,
            "$4,580,000 - $2,635,500 - $1,075,000 = $869,500; Corvane's $80,000 of dividend income from Delmar is eliminated. Check: $680,000 - $80,000 + $300,000 - $15,000 - $20,000 - $7,500 + $12,000 = $869,500.",
          ),
        ],
        [
          cell("Net income attributable to the noncontrolling interest"),
          num(
            55400,
            "The noncontrolling interest shares in Delmar's income adjusted for the building depreciation and for the profits on Delmar's upstream sales: $300,000 - $15,000 - $20,000 + $12,000 = $277,000, and 20% × $277,000 = $55,400. The $7,500 on Corvane's downstream sales falls entirely on Corvane.",
          ),
        ],
        [
          cell("Net income attributable to Corvane Industries Inc."),
          num(
            814100,
            "$869,500 - $55,400 = $814,100. Check: Corvane's own income of $600,000 ($680,000 - $80,000) - $7,500 + 80% × $277,000 = $814,100.",
          ),
        ],
      ]),
      grid("balance", [560, 260], [
        [head("Consolidated balance sheet, December 31, Year 2"), head("Amount ($)")],
        [
          cell("Accounts receivable"),
          num(
            585000,
            "$410,000 + $260,000 - $35,000 owed by Delmar to Corvane - $50,000 owed by Corvane to Delmar = $585,000. Each intercompany receivable is eliminated against the matching payable.",
          ),
        ],
        [
          cell("Inventory"),
          num(
            802500,
            "$520,000 + $310,000 - $20,000 - $7,500 of unrealized profit = $802,500, which carries the intercompany goods at the group's cost.",
          ),
        ],
        [
          cell("Noncontrolling interest"),
          num(
            454000,
            "$418,600 at January 1, Year 2 + $55,400 of net income - $20,000 of dividends paid to the noncontrolling shareholders (20% × $100,000) = $454,000. The $80,000 paid to Corvane is eliminated.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-FAR-00008 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00008",
    title: "Notes to financial statements: review of the policies note and the related party note",
    blueprint: "I-A-7",
    skill: "Analysis",
    reference: "/far/financial-statement-presentation/notes-to-financial-statements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policies-manual",
        "Accounting Policies Manual",
        p("**Ashgrove Specialty Foods Inc.**\n**Accounting policies manual (excerpt), revised January, Year 2**"),
        table(
          ["Section", "Policy"],
          [
            [
              "2.1 Cash equivalents",
              "Highly liquid investments with an original maturity of three months or less when purchased are reported as cash equivalents.",
            ],
            [
              "3.1 Inventories",
              "Raw materials and finished goods are costed by the first-in, first-out (FIFO) method and measured at the lower of cost and net realizable value.",
            ],
            [
              "4.1 Property and equipment",
              "Property and equipment are recorded at historical cost and depreciated by the straight-line method over 5 to 30 years. Land is not depreciated.",
            ],
            [
              "5.1 Revenue",
              "Control of products passes to the customer on delivery to the customer's distribution center, and revenue is recognized then.",
            ],
            [
              "6.1 Consolidation",
              "Ashgrove Logistics LLC, a wholly owned subsidiary that operates the delivery fleet, is consolidated.",
            ],
          ],
          { widths: [190, null] },
        ),
      ),
      exhibit(
        "controller-email",
        "Email from Controller",
        fields(
          ["From:", "Priya Desai, Controller"],
          ["To:", "Senior accountant"],
          ["Sent:", "February 18, Year 3"],
          ["Subject:", "Background for the draft notes"],
        ),
        p("Some background for your review of Notes 1 and 9:"),
        ul(
          "Martin Ostrander, our chief executive officer, owns 70% of our common stock.",
          "Martin also owns all of Cedar Hollow Packaging LLC, which supplies our jars and cartons. Our purchases ledger shows Year 2 invoices from Cedar Hollow totaling $1,860,000, and we paid Cedar Hollow $1,712,000 during the year. We owed it nothing at the start of the year and $148,000 at December 31, Year 2. Martin set Cedar Hollow's prices himself, and we have never compared them with prices from other suppliers.",
          "Martin also owns 85% of Brookfield Kitchens, which makes soups that compete with ours and sells them to the same grocery chains. We had no transactions with Brookfield in Year 2, but Martin could steer orders to either company.",
          "Ashgrove Logistics LLC charged us $2,100,000 for deliveries in Year 2. Those charges are eliminated in consolidation.",
          "Harlan Farms, an unrelated grower, supplied 45% of the tomatoes we used in Year 2.",
          "Note 4 presents the components of inventories at December 31, Year 2: raw materials of $412,000 and finished goods of $968,000.",
        ),
        p("Priya"),
      ),
    ],
    body: [
      p(
        "Ashgrove Specialty Foods Inc., a privately held company, produces packaged soups and sauces. A staff accountant has drafted two of the notes to Ashgrove's consolidated financial statements for the year ended December 31, Year 2. You are a senior accountant reviewing the draft against the exhibits above.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "draft-notes",
        rfields(
          ["Entity:", "Ashgrove Specialty Foods Inc. and subsidiary"],
          ["Document:", "Notes to consolidated financial statements, Notes 1 and 9 (DRAFT)"],
          ["Period:", "Year ended December 31, Year 2"],
        ),
        rp("**Note 1. Summary of significant accounting policies**"),
        rp(
          "*Nature of operations.* Ashgrove Specialty Foods Inc. (the Company) produces packaged soups and sauces and sells them to grocery chains in the Midwest.",
        ),
        rp(
          "*Principles of consolidation.* The consolidated financial statements include the accounts of the Company and its wholly owned subsidiary, Ashgrove Logistics LLC. All intercompany balances and transactions have been eliminated.",
        ),
        rp(
          "*Use of estimates.* Preparing financial statements in conformity with U.S. generally accepted accounting principles requires management to make estimates and assumptions that affect the reported amounts of assets, liabilities, revenues and expenses. ",
          segment(
            "estimates",
            "Because these estimates reflect management's best judgment, actual results will not differ materially from them.",
            [
              "Actual results could differ from those estimates.",
              "Any difference between these estimates and actual results is corrected as a prior period adjustment.",
              "Estimates are used only for the allowance for credit losses, which is not expected to change.",
            ],
            "Actual results could differ from those estimates.",
            "Every set of GAAP statements must say that their preparation requires estimates and that actual results could differ. Nothing assures that estimates will prove right, and a change in an estimate is accounted for prospectively, not as a prior period adjustment.",
          ),
        ),
        rp(
          "*Cash and cash equivalents.* The Company considers all highly liquid investments ",
          segment(
            "cash-equivalents",
            "with original maturities of one year or less",
            [
              "purchased with original maturities of three months or less",
              "with remaining maturities of three months or less at the balance sheet date",
              "that management intends to sell within one year",
            ],
            "purchased with original maturities of three months or less",
            "Cash equivalents are short-term, highly liquid investments with an original maturity of three months or less from the date of purchase, which is also the policy in section 2.1 of the manual. An investment bought with a longer maturity does not become a cash equivalent when its remaining maturity falls to three months.",
          ),
          " to be cash equivalents.",
        ),
        rp(
          "*Inventories.* Inventories are measured at ",
          segment(
            "inventory-measurement",
            "the lower of cost and market",
            [
              "the lower of cost and net realizable value",
              "the lower of cost and replacement cost",
              "net realizable value, whether above or below cost",
            ],
            "the lower of cost and net realizable value",
            "Inventory costed by FIFO is measured at the lower of cost and net realizable value, as section 3.1 of the manual says. The lower of cost and market test, which looks to replacement cost, applies only to inventory costed by LIFO or the retail inventory method.",
          ),
          ", with cost determined by the first-in, first-out (FIFO) method. ",
          segment(
            "inventory-components",
            "At December 31, Year 2, inventories consisted of raw materials of $412,000 and finished goods of $968,000.",
            [
              "At December 31, Year 2, inventories consisted of raw materials of $968,000 and finished goods of $412,000.",
              "At December 31, Year 2, inventories totaled $1,380,000, net of a valuation allowance.",
            ],
            "delete",
            "The policies note describes methods, not amounts, and should not repeat details presented elsewhere in the notes. The components of inventories are already presented in Note 4, so the sentence is removed.",
          ),
        ),
        rp(
          "*Property and equipment.* ",
          segment(
            "property",
            "Property and equipment are stated at cost and depreciated by the straight-line method over estimated useful lives of 5 to 30 years. Land is not depreciated.",
            [
              "Property and equipment are stated at fair value and depreciated by the straight-line method over estimated useful lives of 5 to 30 years. Land is not depreciated.",
              "Property and equipment, including land, are stated at cost and depreciated by the straight-line method over estimated useful lives of 5 to 30 years.",
            ],
            "original",
            "The passage agrees with section 4.1 of the manual: historical cost, straight-line depreciation over 5 to 30 years, and no depreciation of land. Property and equipment are not remeasured to fair value.",
          ),
        ),
        rp(
          "*Revenue recognition.* ",
          segment(
            "revenue",
            "The Company recognizes revenue when control of its products transfers to the customer, which occurs on delivery to the customer's distribution center.",
            [
              "The Company recognizes revenue when the customer pays for its products, generally within 30 days of delivery.",
              "The Company recognizes revenue when its products are shipped from the Company's plant.",
              "The Company recognizes revenue when it accepts a customer's purchase order.",
            ],
            "original",
            "Revenue is recognized when control of the goods transfers to the customer, and section 5.1 of the manual says that happens on delivery to the customer's distribution center. Collection of cash, shipment from the plant and acceptance of an order are not when control transfers under these terms.",
          ),
        ),
        rp("**Note 9. Related party transactions**"),
        rp(
          "The Company buys its jars and cartons from Cedar Hollow Packaging LLC, which is wholly owned by the Company's chief executive officer and majority stockholder. ",
          segment(
            "purchases",
            "Payments to Cedar Hollow were $1,712,000 in Year 2, and no amounts were due to Cedar Hollow at December 31, Year 2.",
            [
              "Purchases from Cedar Hollow were $1,860,000 in Year 2, and the Company owed Cedar Hollow $148,000 at December 31, Year 2.",
              "Purchases from Cedar Hollow were $1,860,000 in Year 2, and no amounts were due to Cedar Hollow at December 31, Year 2.",
              "Payments to Cedar Hollow were $1,712,000 in Year 2, and the Company owed Cedar Hollow $148,000 at December 31, Year 2.",
            ],
            "Purchases from Cedar Hollow were $1,860,000 in Year 2, and the Company owed Cedar Hollow $148,000 at December 31, Year 2.",
            "A related party note gives the dollar amount of the transactions for the period, the $1,860,000 of purchases invoiced in Year 2, and the amounts due to or from the related party at the balance sheet date, $148,000. The cash paid ($1,860,000 - $148,000 = $1,712,000) is not the amount of the transactions.",
          ),
          " ",
          segment(
            "arms-length",
            "Prices paid to Cedar Hollow are equivalent to those that prevail in arm's-length transactions.",
            [
              "Prices paid to Cedar Hollow are lower than those charged by unrelated suppliers.",
              "Management believes that prices paid to Cedar Hollow are equivalent to those that prevail in arm's-length transactions.",
            ],
            "delete",
            "A related party note may not say or imply that transactions were on terms equivalent to arm's-length terms unless that can be substantiated. The CEO set the prices and they have never been compared with other suppliers' prices, so no such statement can be supported, and the sentence is removed.",
          ),
        ),
        rp(
          segment(
            "logistics",
            "During Year 2, Ashgrove Logistics LLC, the Company's wholly owned subsidiary, charged the Company $2,100,000 for delivery services.",
            [
              "During Year 2, Ashgrove Logistics LLC, the Company's wholly owned subsidiary, charged the Company $2,100,000 for delivery services at rates equal to those of independent carriers.",
              "During Year 2, the Company paid $2,100,000 for delivery services to Ashgrove Logistics LLC, which is reported as a separate line in the consolidated income statement.",
            ],
            "delete",
            "Transactions that are eliminated in preparing consolidated financial statements need not be disclosed in those statements. The delivery charges are between the Company and its consolidated subsidiary, and they are eliminated, so they do not belong in this note.",
          ),
        ),
        rp(
          segment(
            "common-control",
            "The majority stockholder also owns other companies, but because the Company had no transactions with them in Year 2, they are not related parties and are not described in this note.",
            [
              "The majority stockholder also controls Brookfield Kitchens, a competitor selling to the same grocery chains; although the two companies had no transactions in Year 2, this control could significantly affect the Company's results.",
              "The majority stockholder also controls Brookfield Kitchens, a competitor selling to the same grocery chains, so Brookfield's results are combined with the Company's in these financial statements.",
              "The majority stockholder also controls Brookfield Kitchens, a competitor selling to the same grocery chains; transactions with it will be described here in any year in which they exceed $100,000.",
            ],
            "The majority stockholder also controls Brookfield Kitchens, a competitor selling to the same grocery chains; although the two companies had no transactions in Year 2, this control could significantly affect the Company's results.",
            "When the Company and another entity are under common control, and that control could make the Company's results or financial position significantly different from what they would be if the two were independent, the nature of the relationship is disclosed even if there were no transactions. The CEO controls a competitor selling to the same customers and could steer orders between them.",
          ),
        ),
      ),
    ],
  },

  /* ---- TBS-FAR-00009 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00009",
    title: "Statement of changes in stockholders' equity: dividends and treasury stock",
    blueprint: "I-A-4",
    skill: "Application",
    reference: "/far/financial-statement-presentation/statement-of-changes-in-stockholders-equity",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "opening-equity",
        "Stockholders' Equity at January 1",
        p("**Tamsin Robotics Inc.**\n**Stockholders' equity, January 1, Year 2**"),
        table(
          ["Account", "Balance ($)"],
          [
            ["Preferred stock, 6% cumulative, $100 par, 5,000 shares issued and outstanding", "500,000"],
            ["Common stock, $2 par, 200,000 shares issued", "400,000"],
            ["Additional paid-in capital, common stock", "3,600,000"],
            ["Retained earnings", "2,450,000"],
            ["Accumulated other comprehensive income", "85,000"],
            ["Treasury stock, 10,000 common shares at cost ($28 per share)", "(280,000)"],
            ["**Total stockholders' equity**", "**6,755,000**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "Tamsin accounts for treasury stock by the cost method and identifies the shares it reissues specifically. At January 1, Year 2, it had no paid-in capital from treasury stock transactions, and no preferred dividends were in arrears.",
        ),
      ),
      exhibit(
        "equity-activity",
        "Equity Activity for Year 2",
        p("**Tamsin Robotics Inc.**\n**Equity transactions approved by the board, Year 2**"),
        table(
          ["Date", "Transaction"],
          [
            ["February 15", "Reissued 4,000 treasury shares for $34 per share in cash."],
            ["April 1", "Issued 20,000 new common shares for $36 per share in cash."],
            [
              "June 30",
              "Declared and distributed a 10% stock dividend on the common shares outstanding. The market price of the common stock was $40 per share that day.",
            ],
            ["September 1", "Bought 6,000 common shares for the treasury at $42 per share."],
            ["November 15", "Reissued 3,000 of the treasury shares bought on September 1, for $32 per share in cash."],
            [
              "December 15",
              "Declared the year's 6% dividend on the preferred stock and a cash dividend of $0.50 per share on the common shares then outstanding, both payable January 10, Year 3.",
            ],
          ],
          { widths: [140, null] },
        ),
        p(
          "Net income for Year 2 was $1,240,000, and other comprehensive income was a loss of $23,000. The market price of the common stock was $45 per share at December 31, Year 2.",
        ),
      ),
    ],
    body: [
      p(
        "Tamsin Robotics Inc. designs warehouse robots. You are preparing its statement of changes in stockholders' equity for the year ended December 31, Year 2. The draft below shows the common stock, additional paid-in capital, retained earnings and treasury stock columns; the preferred stock, accumulated other comprehensive income and total columns are complete and are not shown.",
      ),
      p("Using the information in the exhibits above, complete the empty cells in the draft and the table below it."),
      ul(
        "In each cell, enter the change in that column by its effect on stockholders' equity: an amount that increases equity as a positive number, and one that decreases equity as a negative number, using a leading minus sign. Treasury stock is a deduction from equity, so enter a purchase of treasury stock as a negative number and a reissuance as a positive number, as in the rows already completed.",
        "If a transaction does not change a column, enter a zero.",
        "Enter whole numbers.",
      ),
      grid("statement", [300, 130, 130, 130, 130], [
        [
          head("Year 2"),
          head("Common stock ($)"),
          head("Additional paid-in capital ($)"),
          head("Retained earnings ($)"),
          head("Treasury stock ($)"),
        ],
        [
          cell("Balance, January 1, Year 2"),
          cell("400,000", "right"),
          cell("3,600,000", "right"),
          cell("2,450,000", "right"),
          cell("(280,000)", "right"),
        ],
        [
          cell("Reissued 4,000 treasury shares, February 15"),
          cell(""),
          cell("24,000", "right"),
          cell(""),
          cell("112,000", "right"),
        ],
        [
          cell("Issued 20,000 common shares, April 1"),
          cell("40,000", "right"),
          cell("680,000", "right"),
          cell(""),
          cell(""),
        ],
        [
          cell("10% stock dividend, June 30"),
          num(
            42800,
            "The dividend is on the 214,000 shares outstanding on June 30 (190,000 at January 1 + 4,000 reissued + 20,000 issued); treasury shares receive no dividend. The 21,400 new shares × $2 par = $42,800.",
          ),
          num(
            813200,
            "A small stock dividend, less than 20-25% of the shares outstanding, is recorded at the fair value of the shares distributed. The excess over par goes to additional paid-in capital: 21,400 × ($40 - $2) = $813,200.",
          ),
          num(
            -856000,
            "Retained earnings is reduced by the fair value of the shares distributed: 21,400 × $40 = $856,000. Charging only par, $42,800, would be right for a large stock dividend, not a 10% one.",
          ),
          num(0, "A stock dividend moves an amount from retained earnings to contributed capital. It does not involve treasury shares, and total stockholders' equity does not change."),
        ],
        [
          cell("Purchased 6,000 treasury shares, September 1"),
          cell(""),
          cell(""),
          cell(""),
          cell("(252,000)", "right"),
        ],
        [
          cell("Reissued 3,000 treasury shares, November 15"),
          num(0, "Reissuing treasury stock does not change the number of shares issued, so common stock at par is unchanged."),
          num(
            -24000,
            "The shares cost $42 and were reissued for $32, a shortfall of 3,000 × $10 = $30,000. The shortfall is charged first to paid-in capital from earlier treasury stock transactions, which holds only the $24,000 credited on February 15 (4,000 × ($34 - $28)).",
          ),
          num(
            -6000,
            "The $6,000 of the shortfall that paid-in capital from treasury stock cannot absorb ($30,000 - $24,000) is charged to retained earnings. No loss is recognized in income on transactions in a company's own shares.",
          ),
          num(
            126000,
            "Treasury stock is reduced by the cost of the shares reissued, 3,000 × $42 = $126,000, which reduces the deduction from equity.",
          ),
        ],
        [cell("Net income"), cell(""), cell(""), cell("1,240,000", "right"), cell("")],
        [
          cell("Cash dividends declared, December 15"),
          cell(""),
          cell(""),
          num(
            -146200,
            "Preferred: $500,000 × 6% = $30,000. Common: $0.50 × 232,400 shares outstanding on December 15 (214,000 + 21,400 - 6,000 + 3,000) = $116,200. Retained earnings falls by $30,000 + $116,200 = $146,200 when the dividends are declared, although they are paid in Year 3.",
          ),
          cell(""),
        ],
      ]),
      grid("shares", [560, 260], [
        [head("Shares"), head("Number of shares")],
        [
          cell("Common shares outstanding, December 31, Year 2"),
          num(
            232400,
            "190,000 + 4,000 reissued + 20,000 issued + 21,400 stock dividend - 6,000 bought + 3,000 reissued = 232,400. That is the 241,400 shares issued less the 9,000 held in treasury.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-FAR-00010 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-FAR-00010",
    title: "Basic and diluted earnings per share",
    blueprint: "I-D",
    skill: "Application",
    reference: "/far/specialized-reporting/public-company-reporting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "capital-structure",
        "Capital Structure Summary",
        p("**Larchmont Diagnostics Inc.**\n**Capital structure, year ended December 31, Year 2**"),
        p("**Common stock, $1 par**"),
        table(
          ["Date", "Event", "Shares"],
          [
            ["January 1", "Shares outstanding", "1,200,000"],
            ["April 1", "Issued for cash", "100,000"],
            ["July 1", "10% stock dividend distributed", "130,000"],
            ["October 1", "Bought for the treasury", "(40,000)"],
            ["December 31", "Shares outstanding", "1,390,000"],
          ],
          { widths: [140, null, 150], align: ["left", "left", "right"] },
        ),
        p("**Other securities, all outstanding for the whole year**"),
        ul(
          "8% cumulative convertible preferred stock, $100 par, 20,000 shares. Each share converts into 2 common shares. No preferred dividends were declared in Year 2, and none were in arrears at January 1, Year 2.",
          "6% convertible bonds, face $4,000,000, issued at a discount on January 1, Year 1. Each $1,000 bond converts into 25 common shares. Interest expense for Year 2 was $252,000: the $240,000 coupon plus $12,000 of discount amortization.",
          "Fully vested stock options held by employees for 120,000 common shares at an exercise price of $24 per share.",
          "Warrants for 60,000 common shares at an exercise price of $45 per share.",
        ),
        p("The conversion rates and the numbers of shares under options and warrants are stated after adjustment for the July 1 stock dividend."),
      ),
      exhibit(
        "financial-data",
        "Financial and Market Data",
        p("**Larchmont Diagnostics Inc.**\n**Selected data, Year 2**"),
        table(
          ["Item", "Amount"],
          [
            ["Net income", "$2,945,000"],
            ["Income tax rate", "25%"],
            ["Average market price of common stock for Year 2", "$40"],
            ["Market price of common stock, December 31, Year 2", "$48"],
            ["Cash dividends declared on common stock, per share", "$0.30"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p("Larchmont had no discontinued operations in Year 2."),
      ),
    ],
    body: [
      p(
        "Larchmont Diagnostics Inc., an issuer whose common stock trades on a national securities exchange, makes laboratory test kits. You are computing basic and diluted earnings per share (EPS) for its Form 10-K for the year ended December 31, Year 2.",
      ),
      p("Using the information in the exhibits above, complete the three tables below."),
      ul(
        "Enter numbers of shares as whole numbers, and EPS in dollars and cents, rounded to two decimal places.",
        "In the second table, for each security in column A, select in column B how it is treated in diluted EPS, and enter in column C the number of shares it adds to the denominator of diluted EPS. If it adds none, enter a zero. " +
          ANY_TIMES,
      ),
      grid("basic", [560, 260], [
        [head("Basic EPS"), head("Amount")],
        [
          cell("Weighted average common shares outstanding (shares)"),
          num(
            1392500,
            "The July 1 stock dividend is treated as if it had happened at the start of the year, so shares before it are multiplied by 1.10: 1,200,000 × 1.10 = 1,320,000, and 100,000 × 1.10 × 9/12 = 82,500. The October 1 purchase, after the dividend, is -40,000 × 3/12 = -10,000. Total: 1,392,500.",
          ),
        ],
        [
          cell("Basic EPS ($)"),
          num(
            2,
            "($2,945,000 - $160,000) ÷ 1,392,500 = $2.00. The preferred stock is cumulative, so the year's dividend, 20,000 × $100 × 8% = $160,000, is subtracted even though none was declared.",
            decimals(2),
          ),
        ],
      ]),
      grid("securities", [300, 330, 190], [
        [head("Security"), head("Treatment in diluted EPS"), head("Shares added")],
        [
          cell("Stock options"),
          epsTreatment(
            "Included in diluted EPS",
            "Options are dilutive when their exercise price, $24, is below the average market price, $40. They have no effect on the numerator, so they are always the first security added.",
          ),
          num(
            48000,
            "Treasury stock method: proceeds of 120,000 × $24 = $2,880,000 buy back $2,880,000 ÷ $40 = 72,000 shares at the average price, leaving 120,000 - 72,000 = 48,000 incremental shares.",
          ),
        ],
        [
          cell("Convertible bonds"),
          epsTreatment(
            "Included in diluted EPS",
            "If converted, the bonds add back after-tax interest expense of $252,000 × (1 - 25%) = $189,000 for 100,000 shares, $1.89 a share. That is less than EPS with the options, $2,785,000 ÷ 1,440,500 = $1.93, so the bonds are dilutive. The add-back uses interest expense, including discount amortization, not the cash coupon.",
          ),
          num(100000, "$4,000,000 ÷ $1,000 × 25 = 100,000 shares, assumed converted at the start of the year."),
        ],
        [
          cell("Convertible preferred stock"),
          epsTreatment(
            "Excluded: antidilutive",
            "If converted, the preferred adds back the $160,000 dividend for 40,000 shares (20,000 × 2), $4.00 a share. That is more than EPS with the options and bonds, $1.93, so including it would raise EPS to ($2,974,000 + $160,000) ÷ 1,580,500 = $1.98. It is antidilutive and excluded.",
          ),
          num(0, "An antidilutive security is left out of diluted EPS entirely, so the preferred adds no shares."),
        ],
        [
          cell("Warrants"),
          epsTreatment(
            "Excluded: antidilutive",
            "The exercise price, $45, is above the average market price, $40, so assumed exercise would buy back more shares than it issues. The warrants are antidilutive. The year-end price of $48 is not used for the year's computation.",
          ),
          num(0, "Antidilutive warrants add no shares to the denominator."),
        ],
      ]),
      grid("diluted", [560, 260], [
        [head("Diluted EPS"), head("Amount")],
        [
          cell("Diluted EPS ($)"),
          num(
            1.93,
            "($2,785,000 + $189,000) ÷ (1,392,500 + 48,000 + 100,000) = $2,974,000 ÷ 1,540,500 = $1.93.",
            decimals(2),
          ),
        ],
      ]),
    ],
  },
];
