import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  cr,
  dr,
  exhibit,
  fields,
  grid,
  head,
  journal,
  num,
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

/* ---- TBS-BAR-00031: lessor accounting ------------------------------------ */

const LESSOR_CLASS = ["Sales-type lease", "Direct financing lease", "Operating lease", "Finance lease"];
const lessorClass = picker(LESSOR_CLASS);

/* ---- TBS-BAR-00033: sale and leaseback ----------------------------------- */

const LEASEBACK = [
  "Operating lease; the transfer is a sale",
  "Operating lease; the transfer is not a sale",
  "Finance lease; the transfer is a sale",
  "Finance lease; the transfer is not a sale",
];
const leaseback = picker(LEASEBACK);

const SLB_ACCOUNTS = [
  "Accumulated depreciation",
  "Buildings",
  "Cash",
  "Deferred gain on sale-leaseback",
  "Depreciation expense",
  "Equipment",
  "Financial liability",
  "Gain on sale of assets",
  "Interest expense",
  "Lease expense",
  "Lease liability",
  "Loss on sale of assets",
  "Prepaid rent",
  "Right-of-use asset",
];

/* ---- TBS-BAR-00034: revenue contract review ------------------------------ */

const ISSUES = [
  "No change: the recorded revenue is correct",
  "Estimate variable consideration with the expected value method",
  "Estimate variable consideration with the most likely amount method",
  "Constrain the variable consideration",
  "Report revenue net, as an agent",
  "Report revenue gross, as a principal",
  "Recognize revenue only as cash is collected",
];
const issue = picker(ISSUES);

/* ---- TBS-BAR-00037: defined contribution plan ---------------------------- */

const NOTE_TREATMENT = [
  "Include: required for this plan",
  "Omit: required only for defined benefit plans",
  "Omit: a disclosure U.S. GAAP no longer requires",
  "Omit: belongs in the sponsor's own financial statements",
];
const noteTreatment = picker(NOTE_TREATMENT);

/* ---- TBS-BAR-00038: business combination --------------------------------- */

const BC_ACCOUNTS = [
  "Acquisition-related expense",
  "Additional paid-in capital",
  "Amortization expense",
  "Cash",
  "Common stock",
  "Contingent consideration liability",
  "Customer relationships",
  "Gain on contingent consideration",
  "Goodwill",
  "Loss on contingent consideration",
  "Retained earnings",
];

/* ---- TBS-BAR-00039: variable interest entities --------------------------- */

const VIE_STATUS = [
  "VIE: the equity investment at risk is insufficient",
  "VIE: the equity holders as a group lack power",
  "VIE: the equity holders lack the right to receive expected residual returns",
  "Not a VIE: the voting interest model applies",
];
const vieStatus = picker(VIE_STATUS);

const VIE_ACCOUNTING = [
  "Consolidate as the primary beneficiary",
  "Consolidate under the voting interest model",
  "Do not consolidate: power is shared with an unrelated party",
  "Do not consolidate: another party is the primary beneficiary",
  "Consolidate only Holloway's percentage of the assets and liabilities",
];
const vieAccounting = picker(VIE_ACCOUNTING);

/* ---- TBS-BAR-00040: cash flow hedge -------------------------------------- */

const SWAP_ACCOUNTS = [
  "Cash",
  "Gain on interest rate swap",
  "Interest expense",
  "Interest payable",
  "Interest rate swap",
  "Loss on interest rate swap",
  "Notes payable",
  "Other comprehensive income",
  "Retained earnings",
];

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-BAR-00031",
    title: "Lessor accounting: sales-type, direct financing and operating leases",
    blueprint: "II-I",
    skill: "Application",
    reference: "/bar/technical-accounting-combinations-and-reporting/leases",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "lease-summary",
        "Lease Summary",
        p("**Ardent Fabrication Co.**\n**Summary of leases commencing January 1, Year 1**"),
        table(
          ["Term", "Lease 1", "Lease 2", "Lease 3"],
          [
            ["Lessee", "Ostrander Foods Inc.", "Hollins Construction LLC", "Brandt Laboratories Inc."],
            [
              "Asset",
              "Automated packaging line, manufactured by Ardent",
              "Mobile crane, bought by Ardent on January 1, Year 1",
              "Materials testing system, manufactured by Ardent",
            ],
            ["Lease term", "5 years", "3 years", "4 years"],
            ["Remaining economic life", "8 years", "12 years", "10 years"],
            [
              "Payments, due December 31 of each year",
              "$90,000 a year",
              "$70,000 for Year 1, $80,000 for Year 2, $96,000 for Year 3",
              "$52,000 a year",
            ],
            [
              "Residual value at end of term",
              "Expected to be $60,000. Ostrander guarantees $40,000 of it.",
              "Not guaranteed",
              "Expected to be $45,000. Guaranteed in full by Calder Surety Co., an insurer unrelated to Ardent and to Brandt.",
            ],
            ["Fair value at commencement", "$411,797", "$600,000", "$205,307"],
            [
              "Ardent's carrying amount at commencement",
              "$310,000 (finished goods inventory)",
              "$600,000 (cost)",
              "$205,307 (finished goods inventory)",
            ],
            ["Rate implicit in the lease", "7%", "6%", "8%"],
          ],
          { widths: [170, null, null, null] },
        ),
        p(
          "In all three leases, the asset returns to Ardent at the end of the term, there is no purchase option, the asset is not specialized, and Ardent has concluded that collection of the lease payments and of any amount needed to satisfy a residual value guarantee is probable.",
        ),
      ),
      exhibit(
        "pv-factors",
        "Present Value Factors",
        table(
          ["Factor", "Rate", "Periods", "Value"],
          [
            ["Present value of an ordinary annuity of $1", "7%", "5", "4.100197"],
            ["Present value of $1", "7%", "5", "0.712986"],
            ["Present value of an ordinary annuity of $1", "8%", "4", "3.312127"],
            ["Present value of $1", "8%", "4", "0.735030"],
            ["Present value of $1", "6%", "1", "0.943396"],
            ["Present value of $1", "6%", "2", "0.889996"],
            ["Present value of $1", "6%", "3", "0.839619"],
          ],
          { align: ["left", "right", "right", "right"] },
        ),
      ),
      exhibit(
        "controller-email",
        "Email from Controller",
        fields(
          ["From:", "Dana Whitcomb, Controller"],
          ["To:", "Corporate reporting team"],
          ["Sent:", "January 12, Year 2"],
          ["Subject:", "Year 1 lease accounting"],
        ),
        p("Team,"),
        p(
          "Please finish the Year 1 entries for the three leases that started on January 1. A few points from the files:",
        ),
        ul(
          "Our policy treats 75% or more of remaining economic life as a major part of it and 90% or more of fair value as substantially all of it.",
          "On January 1, Year 1, we paid our sales representative a $6,000 commission for signing Lease 1 and paid a leasing broker a $9,000 commission for arranging Lease 2. Neither would have been paid if the lease had not been signed.",
          "We depreciate the crane straight-line over its 12-year life with no salvage value, or $50,000 a year.",
          "All three lessees paid their December 31, Year 1, rent on time. Ostrander's credit rating was upgraded in November, and our own incremental borrowing rate is 5.5%.",
        ),
        p("Dana"),
      ),
    ],
    body: [
      p(
        "Ardent Fabrication Co. manufactures industrial equipment and also leases equipment to its customers. Ardent reports under U.S. GAAP and has a December 31 year-end. You are a senior accountant in Ardent's corporate reporting group, and you are completing the Year 1 accounting for three leases in which Ardent is the lessor.",
      ),
      p(
        "**Part 1.** Using the information in the exhibits, select in column B how Ardent should classify each lease. " +
          ANY_TIMES,
      ),
      grid("classification", [470, 345], [
        [head("Lease"), head("Classification by Ardent")],
        [
          cell("Lease 1: packaging line leased to Ostrander Foods Inc."),
          lessorClass(
            "Sales-type lease",
            "None of the ownership, purchase option or specialized asset criteria is met, and 5 ÷ 8 = 62.5% of the economic life is not a major part. But the present value test counts the residual the lessee guarantees: $90,000 × 4.100197 = $369,018 plus $40,000 × 0.712986 = $28,519 gives $397,537, or 96.5% of the $411,797 fair value. One criterion is met, so the lease is sales-type. Without Ostrander's guarantee the payments alone would be 89.6%.",
          ),
        ],
        [
          cell("Lease 2: mobile crane leased to Hollins Construction LLC"),
          lessorClass(
            "Operating lease",
            "The term is 3 ÷ 12 = 25% of the crane's economic life, and the payments are worth $70,000 × 0.943396 + $80,000 × 0.889996 + $96,000 × 0.839619 = $217,841, only 36% of the $600,000 fair value. No residual is guaranteed, so the direct financing test fails too, and the lease is an operating lease.",
          ),
        ],
        [
          cell("Lease 3: materials testing system leased to Brandt Laboratories Inc."),
          lessorClass(
            "Direct financing lease",
            "No sales-type criterion is met: the term is 40% of the economic life, and the payments, $52,000 × 3.312127 = $172,231, are 83.9% of the $205,307 fair value; an insurer's guarantee does not count in that test. The direct financing test adds a residual guaranteed by an unrelated third party: $172,231 + $45,000 × 0.735030 = $205,307, all of fair value, and collection is probable, so the lease is direct financing.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Complete the table below for Lease 1. Use the present value factors in the exhibit, round each present value to the nearest dollar before you combine it with others, and enter whole numbers.",
      ),
      grid("lease-1", [470, 345], [
        [head("Lease 1 amount"), head("Amount ($)")],
        [
          cell("Sales revenue recognized on January 1, Year 1"),
          num(
            397537,
            "A manufacturer's revenue is the lower of the asset's fair value and the lease receivable. The receivable is the present value of the payments plus the residual the lessee guarantees: $369,018 + $28,519 = $397,537, which is lower than the $411,797 fair value. The $20,000 of expected residual that no one guarantees is left out of revenue.",
          ),
        ],
        [
          cell("Cost of goods sold recognized on January 1, Year 1"),
          num(
            295740,
            "Cost of goods sold is the carrying amount less the unguaranteed residual asset, because Ardent has not sold that part of the line: $20,000 × 0.712986 = $14,260, and $310,000 - $14,260 = $295,740. The selling profit is $397,537 - $295,740 = $101,797, the same as fair value less carrying amount.",
          ),
        ],
        [
          cell("Interest income for Year 1"),
          num(
            28826,
            "Interest accrues on the whole net investment, the lease receivable plus the unguaranteed residual asset: ($397,537 + $14,260) × 7% = $411,797 × 7% = $28,826. The $6,000 commission is expensed at commencement because fair value differs from carrying amount, so it is not added to the net investment.",
          ),
        ],
        [
          cell("Net investment in the lease at December 31, Year 1"),
          num(
            350623,
            "The net investment of $411,797 grows by the $28,826 of interest and falls by the $90,000 payment: $411,797 + $28,826 - $90,000 = $350,623.",
          ),
        ],
      ]),
      p("**Part 3.** Complete the table below for Lease 2. Enter whole numbers."),
      grid("lease-2", [470, 345], [
        [head("Lease 2 amount"), head("Amount ($)")],
        [
          cell("Lease income for Year 1"),
          num(
            82000,
            "In an operating lease the lessor recognizes the fixed payments straight-line over the term, even when they rise: ($70,000 + $80,000 + $96,000) ÷ 3 = $82,000. Entering the $70,000 received recognizes income on a cash basis.",
          ),
        ],
        [
          cell("Expense for the broker's commission for Year 1"),
          num(
            3000,
            "A lessor in an operating lease defers initial direct costs and expenses them over the lease term on the same basis as lease income: $9,000 ÷ 3 = $3,000. The commission on Lease 1 is treated differently because that lease is sales-type with a selling profit.",
          ),
        ],
        [
          cell("Accrued rent receivable at December 31, Year 1"),
          num(
            12000,
            "Ardent recognized $82,000 of lease income but was entitled to only $70,000 of cash for Year 1. The $12,000 difference is a receivable that reverses as the higher payments of Years 2 and 3 are received. The crane stays on Ardent's books and is depreciated at $50,000 a year, which does not affect this balance.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00032",
    title: "Foreign currency translation: current rate method and the translation adjustment",
    blueprint: "II-G",
    skill: "Application",
    reference: "/bar/technical-accounting-combinations-and-reporting/foreign-currency-translation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "trial-balance",
        "Kessel Trial Balance",
        p("**Kessel Messtechnik GmbH**\n**Adjusted trial balance**\n**December 31, Year 2 (in euros)**"),
        table(
          ["Account", "Debit (€)", "Credit (€)"],
          [
            ["Cash", "120,000", ""],
            ["Accounts receivable", "210,000", ""],
            ["Inventory", "280,000", ""],
            ["Equipment, net of accumulated depreciation", "680,000", ""],
            ["Accounts payable", "", "190,000"],
            ["Long-term bank loan", "", "300,000"],
            ["Common stock", "", "500,000"],
            ["Retained earnings, January 1, Year 2", "", "150,000"],
            ["Dividends declared", "60,000", ""],
            ["Sales revenue", "", "1,400,000"],
            ["Cost of goods sold", "880,000", ""],
            ["Depreciation expense", "80,000", ""],
            ["Selling and administrative expenses", "230,000", ""],
            ["**Totals**", "**2,540,000**", "**2,540,000**"],
          ],
          { align: ["left", "right", "right"] },
        ),
      ),
      exhibit(
        "rates",
        "Exchange Rates",
        p("**U.S. dollars per euro**"),
        table(
          ["Date or period", "$ per €"],
          [
            ["January 1, Year 1 (Kessel formed and its common stock issued)", "1.20"],
            ["March, Year 1 (most of Kessel's equipment bought)", "1.15"],
            ["January 1, Year 2", "1.10"],
            ["Weighted average for Year 2", "1.08"],
            ["September 30, Year 2 (dividend declared and paid)", "1.06"],
            ["December 31, Year 2, spot", "1.04"],
            ["December 31, Year 2, 90-day forward", "1.05"],
          ],
          { align: ["left", "right"] },
        ),
      ),
      exhibit(
        "controller-memo",
        "Memo from Corporate Controller",
        fields(
          ["To:", "Consolidation team"],
          ["From:", "Renata Osei, Corporate Controller"],
          ["Date:", "January 15, Year 3"],
          ["Subject:", "Translating Kessel for the Year 2 consolidation"],
        ),
        p(
          "Corvallis formed Kessel Messtechnik GmbH in Germany on January 1, Year 1, investing €500,000 for all of its common stock, and has owned 100% of it since. Kessel makes and sells measuring instruments to customers in Germany and neighboring countries.",
        ),
        p(
          "In our functional currency analysis, we noted that Kessel's sales prices are set by competition in the European market, its labor and materials are bought locally and paid in euros, its bank loan is from a German bank and is serviced from its own euro cash flows, and it buys and sells almost nothing with Corvallis. Its cash flows do not directly affect Corvallis's own cash flows.",
        ),
        p(
          "From last year's file: in Kessel's translated balance sheet at December 31, Year 1, retained earnings were $171,000 and the cumulative translation adjustment was a debit balance of $56,000. Kessel's revenues and expenses arise evenly during the year. Kessel declared and paid its only Year 2 dividend on September 30, Year 2.",
        ),
        p(
          "Corvallis intends to reinvest Kessel's earnings indefinitely, so we record no deferred taxes on the translation adjustment. Ignore income taxes in the translation.",
        ),
      ),
    ],
    body: [
      p(
        "Corvallis Instruments Inc., a U.S. company whose reporting currency is the U.S. dollar, prepares consolidated financial statements for the year ended December 31, Year 2. You are on the consolidation team, and you have been asked to translate the statements of Corvallis's German subsidiary, Kessel Messtechnik GmbH, into U.S. dollars.",
      ),
      p("**Part 1.** Using the information in the exhibits, select the approach that applies to Kessel's statements."),
      grid("approach", [470, 345], [
        [head("Question"), head("Approach")],
        [
          cell("How should Kessel's euro statements be expressed in U.S. dollars?"),
          pick(
            [
              "Translate with the current rate method; report the adjustment in other comprehensive income",
              "Translate with the current rate method; report the adjustment in net income",
              "Remeasure with the temporal method; report the gain or loss in net income",
              "Remeasure with the temporal method; report the gain or loss in other comprehensive income",
            ],
            "Translate with the current rate method; report the adjustment in other comprehensive income",
            "Kessel's prices, costs, financing and cash flows are all in euros, and it deals little with its parent, so the euro is its functional currency. Statements kept in the functional currency are translated into the reporting currency with the current rate method, and the translation adjustment goes to OCI. Remeasurement applies only when the books are kept in a currency other than the functional currency.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Complete the translation worksheet below by entering the U.S. dollar amount for each item. Enter whole numbers. Enter a debit balance in the cumulative translation adjustment, or a translation loss, as a negative number, using a leading minus sign.",
      ),
      grid("translation", [370, 180, 265], [
        [head("Item"), head("Euros (€)"), head("U.S. dollars ($)")],
        [
          cell("Equipment, net of accumulated depreciation"),
          cell("680,000", "right"),
          num(
            707200,
            "All assets and liabilities are translated at the current rate at the balance sheet date: €680,000 × $1.04 = $707,200. The $1.15 rate when the equipment was bought would be used only in remeasurement under the temporal method.",
          ),
        ],
        [
          cell("Common stock"),
          cell("500,000", "right"),
          num(
            600000,
            "Common stock stays at the historical rate when it was issued: €500,000 × $1.20 = $600,000.",
          ),
        ],
        [cell("Sales revenue"), cell("1,400,000", "right"), cell("1,512,000", "right")],
        [
          cell("Depreciation expense"),
          cell("80,000", "right"),
          num(
            86400,
            "Under the current rate method every revenue and expense, depreciation included, is translated at the rate when it is recognized, and the weighted average stands in for those rates when the items arise evenly: €80,000 × $1.08 = $86,400. Using the $1.15 equipment rate ($92,000) mixes in the temporal method.",
          ),
        ],
        [
          cell("Net income"),
          cell("210,000", "right"),
          num(
            226800,
            "Net income in euros is €1,400,000 - €880,000 - €80,000 - €230,000 = €210,000, and every line is translated at the $1.08 average: €210,000 × $1.08 = $226,800.",
          ),
        ],
        [
          cell("Dividends declared"),
          cell("60,000", "right"),
          num(
            63600,
            "Dividends are translated at the rate on the declaration date: €60,000 × $1.06 = $63,600.",
          ),
        ],
        [
          cell("Retained earnings, December 31, Year 2"),
          cell("300,000", "right"),
          num(
            334200,
            "Retained earnings are not translated at any one rate; they roll forward in dollars from last year's translated balance: $171,000 + $226,800 - $63,600 = $334,200. Translating €300,000 at a single rate gives a different and wrong amount.",
          ),
        ],
        [
          cell("Cumulative translation adjustment, December 31, Year 2"),
          cell("None", "right"),
          num(
            -102200,
            "Net assets are translated at the current rate: (€1,290,000 of assets - €490,000 of liabilities) × $1.04 = $832,000. Common stock and retained earnings total $600,000 + $334,200 = $934,200, so the cumulative translation adjustment is $832,000 - $934,200 = a $102,200 debit, entered as -102,200.",
          ),
        ],
        [
          cell("Translation adjustment for Year 2"),
          cell("None", "right"),
          num(
            -46200,
            "The cumulative adjustment moved from a $56,000 debit to a $102,200 debit, a $46,200 loss for Year 2. By source: beginning net assets of €650,000 × ($1.04 - $1.10) = -$39,000; net income of €210,000 × ($1.04 - $1.08) = -$8,400; dividends of -€60,000 × ($1.04 - $1.06) = +$1,200. The euro weakened, so a loss is expected.",
          ),
        ],
      ]),
      p("**Part 3.** Select how the Year 2 translation adjustment is reported."),
      grid("presentation", [470, 345], [
        [head("Question"), head("Reporting")],
        [
          cell(
            "How should the Year 2 translation adjustment appear in Corvallis's Year 2 consolidated financial statements?",
          ),
          pick(
            [
              "As a foreign currency loss within net income",
              "In other comprehensive income, accumulated in AOCI within equity",
              "As a direct reduction of consolidated retained earnings",
              "Only in the notes, until Corvallis sells its investment in Kessel",
            ],
            "In other comprehensive income, accumulated in AOCI within equity",
            "The year's translation adjustment is a component of other comprehensive income, shown in the statement of comprehensive income, and the cumulative amount sits in AOCI. It stays out of net income until Corvallis sells, or substantially or completely liquidates, its investment in Kessel.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00033",
    title: "Sale and leaseback: seller-lessee classification and entries",
    blueprint: "II-I",
    skill: "Application",
    reference: "/bar/technical-accounting-combinations-and-reporting/leases",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "transactions",
        "Sale and Leaseback Summary",
        p("**Brightwater Foods Inc.**\n**Sale and leaseback transactions, Year 1**"),
        table(
          ["Term", "Transaction A", "Transaction B", "Transaction C"],
          [
            ["Asset", "Fresno distribution warehouse", "Riverside retail outlet", "Packaging equipment"],
            ["Buyer-lessor", "Kingsley Realty Trust", "Orchard Property Partners", "Halsey Equipment Finance"],
            ["Date of sale and lease commencement", "January 1, Year 1", "July 1, Year 1", "January 1, Year 1"],
            ["Sale price, received in cash", "$2,000,000", "$900,000", "$700,000"],
            ["Fair value of the asset on the date of sale", "$2,000,000", "$1,000,000", "$700,000"],
            ["Brightwater's cost", "$2,400,000", "$1,100,000", "$800,000"],
            ["Brightwater's accumulated depreciation", "$1,000,000", "$500,000", "$300,000"],
            ["Remaining economic life", "25 years", "20 years", "6 years"],
            ["Leaseback term", "5 years", "4 years", "6 years"],
            [
              "Annual rent, paid at the end of each lease year",
              "$150,000 (market rent)",
              "$60,000 (market rent)",
              "$142,355",
            ],
          ],
          { widths: [190, null, null, null] },
        ),
        p(
          "In each transaction, legal title passes to the buyer-lessor, Brightwater has no option to repurchase the asset, the asset is not specialized, and no residual value is guaranteed. Brightwater depreciates its buildings and equipment straight-line over their remaining economic lives, with no salvage value.",
        ),
      ),
      exhibit(
        "pv-factors",
        "Present Value Factors",
        table(
          ["Present value of an ordinary annuity of $1 at 6%", "Value"],
          [
            ["4 periods", "3.465106"],
            ["5 periods", "4.212364"],
            ["6 periods", "4.917324"],
          ],
          { align: ["left", "right"] },
        ),
      ),
      exhibit(
        "cfo-email",
        "Email from Chief Financial Officer",
        fields(
          ["From:", "Marcus Feld, Chief Financial Officer"],
          ["To:", "Assistant Controller"],
          ["Sent:", "January 3, Year 1"],
          ["Subject:", "Sale and leaseback program"],
        ),
        p(
          "We closed the warehouse and equipment deals on January 1 and expect to close the Riverside outlet on July 1. The cash will go toward repaying our revolving credit line. A few points for the accounting:",
        ),
        ul(
          "None of the buyer-lessors has told us the rate implicit in its lease, and we cannot readily determine it. Our incremental borrowing rate is 6% for each of these terms.",
          "Our lease policy treats 75% or more of remaining economic life as a major part of it and 90% or more of fair value as substantially all of it.",
          "If any of these deals does not qualify as a sale, account for the cash received as a financial liability with the effective interest method at 6%.",
          "Halsey Equipment Finance is a subsidiary of the bank that holds our revolving line, but it is not related to Brightwater.",
        ),
        p("Marcus"),
      ),
    ],
    body: [
      p(
        "Brightwater Foods Inc., a food distributor that reports under U.S. GAAP with a December 31 year-end, raised cash in Year 1 by selling three assets and leasing them back. You are Brightwater's assistant controller, and you are recording the transactions as the seller-lessee.",
      ),
      p(
        "**Part 1.** Using the information in the exhibits, select in column B how Brightwater classifies each leaseback and whether the transfer of the asset is a sale. " +
          ANY_TIMES,
      ),
      grid("classification", [470, 345], [
        [head("Transaction"), head("Leaseback classification and sale conclusion")],
        [
          cell("Transaction A: Fresno distribution warehouse"),
          leaseback(
            "Operating lease; the transfer is a sale",
            "The term is 5 ÷ 25 = 20% of the remaining life, and the payments are worth $150,000 × 4.212364 = $631,855, 32% of the $2,000,000 fair value. No other criterion applies, so the leaseback is an operating lease. With title passing, no repurchase option and no finance leaseback, Kingsley obtains control and the transfer is a sale.",
          ),
        ],
        [
          cell("Transaction B: Riverside retail outlet"),
          leaseback(
            "Operating lease; the transfer is a sale",
            "The term is 4 ÷ 20 = 20% of the remaining life, and the payments are worth $60,000 × 3.465106 = $207,906, 21% of the $1,000,000 fair value, so the leaseback is an operating lease and the transfer is a sale. The below-market price changes the measurement, not the conclusion.",
          ),
        ],
        [
          cell("Transaction C: packaging equipment"),
          leaseback(
            "Finance lease; the transfer is not a sale",
            "The leaseback runs for the equipment's entire remaining economic life, 6 ÷ 6 = 100%, well past a major part of it (and the payments, $142,355 × 4.917324 = $700,006, are all of its fair value), so it is a finance lease. A seller-lessee with a finance leaseback has not transferred control, so the transfer fails as a sale.",
          ),
        ],
      ]),
      p("**Part 2.** Prepare the journal entries that Brightwater records for the events described below."),
      ul(
        "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
        "Round present values to the nearest dollar and enter whole numbers.",
        "If no entry is required, check the No Entry Required box above the table.",
      ),
      p(
        "**1.** January 1, Year 1: Brightwater sells the Fresno warehouse to Kingsley Realty Trust and leases it back (Transaction A). Record the sale and the leaseback in one entry.",
      ),
      journal(
        "warehouse-sale",
        SLB_ACCOUNTS,
        [
          dr("Cash", 2000000),
          dr("Accumulated depreciation", 1000000),
          dr("Right-of-use asset", 631855),
          cr("Buildings", 2400000),
          cr("Lease liability", 631855),
          cr("Gain on sale of assets", 600000),
        ],
        [
          "The transfer is a sale at fair value, so Brightwater removes the warehouse's $2,400,000 cost and $1,000,000 of accumulated depreciation and recognizes the full gain: $2,000,000 - $1,400,000 = $600,000. No part of the gain is deferred.",
          "The leaseback is accounted for like any other lease: a lease liability and right-of-use asset of $150,000 × 4.212364 = $631,855, discounted at the 6% incremental borrowing rate.",
        ],
      ),
      p(
        "**2.** July 1, Year 1: Brightwater sells the Riverside outlet to Orchard Property Partners and leases it back (Transaction B). Record the sale and the leaseback in one entry.",
      ),
      journal(
        "outlet-sale",
        SLB_ACCOUNTS,
        [
          dr("Cash", 900000),
          dr("Accumulated depreciation", 500000),
          dr("Right-of-use asset", 307906),
          cr("Buildings", 1100000),
          cr("Lease liability", 207906),
          cr("Gain on sale of assets", 400000),
        ],
        [
          "The $900,000 price is $100,000 below the $1,000,000 fair value, and the rent is at market, so the shortfall is a prepayment of rent, added to the right-of-use asset rather than recorded as a separate prepaid asset.",
          "The lease liability is $60,000 × 3.465106 = $207,906, and the right-of-use asset is $207,906 + $100,000 = $307,906. The gain reflects fair value: $1,000,000 - ($1,100,000 - $500,000) = $400,000.",
        ],
      ),
      p(
        "**3.** January 1, Year 1: Brightwater sells the packaging equipment to Halsey Equipment Finance and leases it back (Transaction C).",
      ),
      journal(
        "equipment-sale",
        SLB_ACCOUNTS,
        [dr("Cash", 700000), cr("Financial liability", 700000)],
        [
          "Because the leaseback is a finance lease, the transfer is not a sale. Brightwater keeps the equipment on its books, keeps depreciating it, and records the $700,000 received as a financial liability. No gain is recognized and no lease liability or right-of-use asset is recorded.",
        ],
      ),
      p("**4.** December 31, Year 1: Brightwater pays Halsey the first annual payment of $142,355 (Transaction C)."),
      journal(
        "equipment-payment",
        SLB_ACCOUNTS,
        [dr("Interest expense", 42000), dr("Financial liability", 100355), cr("Cash", 142355)],
        [
          "Payments on a failed sale and leaseback are split between interest and repayment, like payments on a loan: interest is $700,000 × 6% = $42,000, and the rest, $142,355 - $42,000 = $100,355, reduces the financial liability. No lease expense is recorded. The 6% rate needs no adjustment, because the liability is repaid by the end of the leaseback, when the equipment is fully depreciated.",
        ],
      ),
      p(
        "**Part 3.** Enter the following amounts for Transaction A, the Fresno warehouse. Round to the nearest dollar.",
      ),
      grid("warehouse-amounts", [470, 345], [
        [head("Transaction A amount"), head("Amount ($)")],
        [
          cell("Lease expense for Year 1"),
          num(
            150000,
            "The leaseback is an operating lease with level payments, so Brightwater recognizes a single straight-line lease cost equal to the $150,000 annual payment. It does not split the cost into interest and amortization, as it would for a finance lease.",
          ),
        ],
        [
          cell("Lease liability at December 31, Year 1"),
          num(
            519766,
            "The liability accrues interest at 6% and is reduced by the payment: $631,855 × 1.06 - $150,000 = $519,766, the present value of the four remaining payments ($150,000 × 3.465106).",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00034",
    title: "Revenue: reviewing contract data for variable consideration and principal or agent",
    blueprint: "II-C",
    skill: "Analysis",
    reference: "/bar/technical-accounting-assets-and-revenue/revenue-recognition",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "contract-extract",
        "Contract Data Extract",
        p("**Halberd Packaging Solutions Inc.**\n**Contract management system: Year 2 contracts selected for review**"),
        table(
          ["Contract", "Counterparty", "Scope", "Pricing and variable terms", "Fulfillment and other terms"],
          [
            [
              "HP-101",
              "40 specialty retailers, under one master agreement",
              "Holiday gift box line, shipped October through December, Year 2",
              "Invoiced at list price, $2,400,000 in total. Retailers may return unsold boxes for a full refund until March 31, Year 3.",
              "Halberd makes and ships the boxes and restocks any returned. The boxes shipped cost $1,450,000 to make.",
            ],
            [
              "HP-102",
              "Wexford Markets",
              "Produce trays, rebate year July 1, Year 2, to June 30, Year 3",
              "$40 a unit. If Wexford buys 50,000 units or more in the rebate year, the price of every unit bought in that year becomes $36, and Halberd refunds the difference in July, Year 3.",
              "Shipped from Halberd's plant. Wexford pays within 30 days. 30,000 units were shipped from July through December, Year 2.",
            ],
            [
              "HP-103",
              "Corvane Therapeutics Inc.",
              "Design of child-resistant packaging for a drug candidate",
              "Fixed fee of $300,000. Success fee of $200,000, payable only if the drug receives regulatory approval by December 31, Year 4.",
              "Design work performed from March to November, Year 2, and accepted by Corvane on November 20, Year 2. Nothing further is owed by Halberd.",
            ],
            [
              "HP-104",
              "Independent supply vendors, under Halberd's marketplace terms",
              "Third-party packaging supplies sold through Halberd's website",
              "Each vendor sets its own prices. Halberd collects from the customer and remits 88% to the vendor.",
              "Vendors ship directly to customers, accept returns, and are responsible for the quality of their products. Halberd never holds the goods.",
            ],
            [
              "HP-105",
              "Business customers, with Delmont Print Co. as subcontractor",
              "Custom-printed shipping boxes",
              "Halberd sets the price in each customer contract and pays Delmont a fixed price for each box printed.",
              "Delmont prints the boxes and ships them directly to Halberd's customers. Halberd answers to customers for meeting their specifications, remakes rejected orders at its own cost, and must pay Delmont for every box printed, whether or not the customer accepts it.",
            ],
          ],
          { widths: [70, 130, 150, null, null] },
        ),
      ),
      exhibit(
        "analytics-output",
        "Revenue Analytics Output",
        p("**Halberd Packaging Solutions Inc.**\n**Draft revenue by contract, year ended December 31, Year 2**"),
        table(
          ["Contract", "Billings or customer payments ($)", "Revenue recorded ($)", "Exception flag", "Staff's basis for the amount recorded"],
          [
            [
              "HP-101",
              "2,400,000",
              "2,400,000",
              "Return rights open at year-end",
              "No returns estimate: for each retailer, the most likely outcome is that it returns nothing.",
            ],
            [
              "HP-102",
              "1,200,000",
              "1,098,000",
              "Price varies with volume",
              "Probability-weighted price: 85% × $36 + 15% × $40 = $36.60 a unit, × 30,000 units.",
            ],
            [
              "HP-103",
              "300,000",
              "400,000",
              "Revenue exceeds billings by $100,000",
              "Fixed fee plus the probability-weighted success fee: $300,000 + 50% × $200,000.",
            ],
            [
              "HP-104",
              "1,500,000",
              "1,500,000",
              "Gross margin 12%; company average 34%",
              "Customer payments recorded as revenue; $1,320,000 remitted to vendors recorded as cost of sales.",
            ],
            [
              "HP-105",
              "900,000",
              "900,000",
              "None",
              "Billings recorded as revenue; $630,000 paid to Delmont recorded as cost of sales; $18,000 of expected credit losses recorded as credit loss expense.",
            ],
            ["**Total**", "**6,300,000**", "**6,298,000**", "", ""],
          ],
          { widths: [70, 110, 100, 150, null], align: ["left", "right", "right", "left", "left"] },
        ),
      ),
      exhibit(
        "controller-email",
        "Email from Controller",
        fields(
          ["From:", "Priya Anand, Controller"],
          ["To:", "Revenue reporting team"],
          ["Sent:", "January 18, Year 3"],
          ["Subject:", "Contracts flagged in the Year 2 revenue review"],
        ),
        p("Some background on the contracts the analytics flagged, and one it did not:"),
        ul(
          "HP-101: Over the last five holiday seasons, retailers returned between 5.5% and 6.5% of gift box sales, 6% on average, and nothing about this season suggests a different rate. We expect 6% of this year's shipments to come back.",
          "HP-102: Wexford has placed firm orders for 26,000 units for January through June, Year 3. Sales puts the chance that Wexford reaches 50,000 units at 85%.",
          "HP-103: The success fee depends entirely on the regulator's decision, expected in Year 4. We have never had a success fee before, and we put the chance of approval at 50%.",
          "HP-105: We expect about 2% of the printed-box billings to go uncollected because a few customers are in financial difficulty. We have not offered and do not expect to offer price concessions.",
          "For what it is worth, days sales outstanding were 47 at year-end, against 44 a year ago.",
        ),
        p("Priya"),
      ),
    ],
    body: [
      p(
        "Halberd Packaging Solutions Inc. designs and sells packaging and reports under U.S. GAAP with a December 31 year-end. Before the Year 2 books are closed, the controller has asked you to review the draft revenue for five contracts that were selected using the company's revenue analytics.",
      ),
      p(
        "For each contract in column A, select in column B the change, if any, that the recorded revenue needs, and enter in column C the revenue Halberd should report from the contract for Year 2. Enter whole numbers. " +
          ANY_TIMES,
      ),
      grid("contracts", [150, 395, 270], [
        [head("Contract"), head("Change needed"), head("Correct Year 2 revenue ($)")],
        [
          cell("HP-101: gift boxes sold to retailers with a right of return"),
          issue(
            "Estimate variable consideration with the expected value method",
            "The right of return makes the consideration variable. Halberd has 40 similar contracts and a long, narrow return history, so a probability-weighted estimate across the portfolio predicts the amount better than the most likely outcome for each retailer, which ignores returns altogether. The 5.5%-6.5% history means the estimate need not be constrained further.",
          ),
          num(
            2256000,
            "Revenue is recognized for the boxes not expected to be returned: $2,400,000 × (1 - 6%) = $2,256,000, with a refund liability of $144,000. The cost of the boxes expected back affects cost of sales and a return asset, not revenue.",
          ),
        ],
        [
          cell("HP-102: produce trays sold to Wexford Markets with a volume rebate"),
          issue(
            "Estimate variable consideration with the most likely amount method",
            "Wexford either reaches 50,000 units or it does not, so there are only two possible outcomes, and the most likely amount predicts better. A probability-weighted price of $36.60 is a price that cannot occur. With firm orders taking Wexford to 56,000 units, the $36 price is the most likely amount.",
          ),
          num(
            1080000,
            "At the most likely price of $36: 30,000 × $36 = $1,080,000, with a refund liability of 30,000 × $4 = $120,000 for the rebate Halberd expects to pay in July, Year 3.",
          ),
        ],
        [
          cell("HP-103: packaging design for Corvane Therapeutics with a success fee"),
          issue(
            "Constrain the variable consideration",
            "Variable consideration is included only to the extent it is probable that a significant reversal will not occur. The fee depends on a regulator's decision outside Halberd's influence, the uncertainty lasts until Year 4, and Halberd has no experience with such fees, so the fee is excluded until the uncertainty is resolved.",
          ),
          num(
            300000,
            "The design work was completed and accepted in Year 2, so the fixed fee of $300,000 is Year 2 revenue. The $200,000 success fee is excluded by the constraint, which removes the $100,000 the staff added.",
          ),
        ],
        [
          cell("HP-104: third-party supplies sold through Halberd's website"),
          issue(
            "Report revenue net, as an agent",
            "Halberd does not control the supplies before they reach the customer: the vendors set the prices, ship the goods, bear the inventory risk and answer for their quality. Halberd arranges the sales, so it is an agent and reports its commission, not the customers' payments.",
          ),
          num(
            180000,
            "As an agent, Halberd reports its 12% share of the customers' payments: $1,500,000 × 12% = $180,000, or $1,500,000 - $1,320,000. The low gross margin flagged by the analytics is the clue.",
          ),
        ],
        [
          cell("HP-105: custom-printed boxes made and shipped by Delmont Print Co."),
          issue(
            "No change: the recorded revenue is correct",
            "Halberd controls the boxes before they pass to customers even though it never holds them: it is primarily responsible for meeting the specifications, bears inventory risk because it must pay for every box printed, and sets the price. It is the principal, and gross reporting is right.",
          ),
          num(
            900000,
            "As principal, Halberd reports the $900,000 billed, with the $630,000 paid to Delmont in cost of sales. The 2% expected shortfall comes from customers' inability to pay, which is credit risk reported as a credit loss, not a price concession that reduces revenue.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00035",
    title: "Defined benefit plan: statements of net assets available for benefits and changes in them",
    blueprint: "II-K",
    skill: "Application",
    reference: "/bar/technical-accounting-combinations-and-reporting/employee-benefit-plans",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "custodian-statement",
        "Custodian's Year-End Statement",
        p(
          "**Lakeshore Trust Company, custodian**\n**Thornbury Manufacturing Co. Retirement Plan**\n**Statement of holdings, December 31, Year 2 (settlement-date basis)**",
        ),
        table(
          ["Holding", "Fair value ($)"],
          [
            ["U.S. government securities", "5,200,000"],
            ["Corporate bonds", "4,600,000"],
            ["Common stocks", "12,800,000"],
            ["Real estate fund, at net asset value", "2,500,000"],
            ["**Total holdings**", "**25,100,000**"],
          ],
          { align: ["left", "right"] },
        ),
        p("**Investment results, Year 2**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Increase in fair value during Year 2 of investments sold during the year, up to the date of sale", "310,000"],
            ["Increase in fair value during Year 2 of investments held at year-end", "1,180,000"],
            ["Decrease in fair value during Year 2 of investments held at year-end", "(245,000)"],
          ],
          { align: ["left", "right"] },
        ),
        p(
          "**Trades pending at December 31, Year 2.** On December 30, Year 2, the plan sold corporate bonds for $400,000, settling January 3, Year 3; the bonds are included in the holdings above at their December 31 fair value of $400,000. On December 29, Year 2, the plan bought common stocks for $250,000, settling January 2, Year 3; they are not included above, and their fair value at December 31 was $250,000. Both trades significantly changed the composition of the plan's assets.",
        ),
      ),
      exhibit(
        "cash-activity",
        "Trustee Cash Activity",
        p("**Thornbury Manufacturing Co. Retirement Plan**\n**Cash receipts and disbursements, Year 2**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["**Receipts**", ""],
            ["Employer contribution for Year 1, approved by Thornbury's board in December, Year 1, received February 14, Year 2", "600,000"],
            ["Employer contributions for Year 2, four quarterly installments of $262,500", "1,050,000"],
            ["Participant contributions", "420,000"],
            ["Interest and dividends", "960,000"],
            ["**Disbursements**", ""],
            ["Benefits paid to retirees and beneficiaries", "2,300,000"],
            ["Administrative expenses (trustee, actuarial and audit fees)", "200,000"],
          ],
          { align: ["left", "right"] },
        ),
        p("Purchases and sales of investments are reported in the custodian's statement and are not repeated here."),
      ),
      exhibit(
        "administrator-memo",
        "Memo from Benefits Administrator",
        fields(
          ["To:", "Plan accounting team"],
          ["From:", "Lena Brandt, Benefits Administrator"],
          ["Date:", "February 20, Year 3"],
          ["Subject:", "Information for the Year 2 plan financial statements"],
        ),
        ul(
          "Net assets available for benefits at December 31, Year 1, per the audited statements, were $24,000,000. They included an employer contribution receivable of $600,000, accrued interest and dividends of $90,000, cash of $60,000, and accrued administrative expenses of $100,000.",
          "At December 31, Year 2, accrued interest and dividends receivable were $110,000, cash held by the trustee was $85,000, and fees owed for Year 2 services (accrued administrative expenses) were $110,000.",
          "On December 12, Year 2, Thornbury's board approved an additional contribution for Year 2 of $750,000, which Thornbury paid to the plan on February 13, Year 3.",
          "On January 20, Year 3, the board approved a funding schedule of $1,100,000 for Year 3.",
          "Thornbury's own financial statements report net periodic pension cost of $1,950,000 for Year 2.",
          "The actuary reports an actuarial present value of accumulated plan benefits of $23,600,000 at December 31, Year 2: $21,900,000 vested and $1,700,000 nonvested.",
        ),
      ),
    ],
    body: [
      p(
        "The Thornbury Manufacturing Co. Retirement Plan is a defined benefit pension plan with a calendar plan year. You are preparing the plan's financial statements for Year 2 from the documents in the exhibits. The plan reports its investments at fair value and follows U.S. GAAP for defined benefit pension plans.",
      ),
      p(
        "**Part 1.** Complete the statement of net assets available for benefits below. Enter whole numbers, and enter liabilities as positive amounts.",
      ),
      grid("net-assets", [470, 345], [
        [head("Statement of net assets available for benefits, December 31, Year 2"), head("Amount ($)")],
        [
          cell("Investments at fair value"),
          num(
            24950000,
            "A plan records purchases and sales of investments on the trade date, and settlement-date accounting is not allowed here because both trades significantly changed the plan's mix of assets. The custodian's settlement-date total is adjusted: $25,100,000 - $400,000 of bonds sold + $250,000 of stocks bought = $24,950,000.",
          ),
        ],
        [
          cell("Employer contributions receivable"),
          num(
            750000,
            "A contribution is receivable when it is owed under a legal or contractual requirement or a formal commitment at the reporting date. The board's December 12 approval of $750,000 for Year 2 is a formal commitment. The Year 3 funding schedule was approved after year-end, and the sponsor's pension cost is not a commitment to contribute.",
          ),
        ],
        [
          cell("Receivable for securities sold"),
          num(
            400000,
            "On the trade-date basis, the bonds sold on December 30 leave investments, replaced by a receivable from the broker for the $400,000 of proceeds due on January 3.",
          ),
        ],
        [cell("Accrued interest and dividends"), cell("110,000", "right")],
        [cell("Cash"), cell("85,000", "right")],
        [cell("Accrued administrative expenses"), cell("110,000", "right")],
        [
          cell("Due to broker for securities purchased"),
          num(
            250000,
            "The stocks bought on December 29 are included in investments from the trade date, with a liability for the $250,000 price not yet paid.",
          ),
        ],
        [
          cell("Net assets available for benefits"),
          num(
            25935000,
            "Assets are $24,950,000 + $750,000 + $400,000 + $110,000 + $85,000 = $26,295,000, and liabilities are $110,000 + $250,000 = $360,000, so net assets are $25,935,000. The $23,600,000 of accumulated plan benefits is not a liability of this statement.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Complete the statement of changes in net assets available for benefits below. Enter whole numbers. Net assets at the end of the year must agree with the statement in Part 1.",
      ),
      grid("changes", [470, 345], [
        [head("Statement of changes in net assets available for benefits, Year 2"), head("Amount ($)")],
        [
          cell("**Additions:** Interest and dividends"),
          num(
            980000,
            "Plan statements are prepared on the accrual basis: $960,000 received + $110,000 accrued at the end of Year 2 - $90,000 accrued at the end of Year 1 = $980,000.",
          ),
        ],
        [
          cell("**Additions:** Net appreciation in fair value of investments"),
          num(
            1245000,
            "Net appreciation combines the change in fair value of investments sold during the year with that of investments still held: $310,000 + $1,180,000 - $245,000 = $1,245,000. The pending trades do not change it, because each was made at its December 31 fair value.",
          ),
        ],
        [
          cell("**Additions:** Employer contributions"),
          num(
            1800000,
            "Employer contributions for Year 2 are the $1,050,000 of quarterly installments plus the $750,000 the board committed in December: $1,800,000. The $600,000 received in February, Year 2, was the Year 1 contribution, already reported in Year 1 as a receivable, so the cash received ($1,650,000) is the wrong measure.",
          ),
        ],
        [cell("**Additions:** Participant contributions"), cell("420,000", "right")],
        [cell("**Deductions:** Benefits paid to participants"), cell("2,300,000", "right")],
        [
          cell("**Deductions:** Administrative expenses"),
          num(
            210000,
            "On the accrual basis: $200,000 paid + $110,000 owed at the end of Year 2 - $100,000 owed at the end of Year 1 = $210,000. Check: $24,000,000 + ($980,000 + $1,245,000 + $1,800,000 + $420,000) - ($2,300,000 + $210,000) = $25,935,000.",
          ),
        ],
        [cell("Net assets available for benefits, beginning of year"), cell("24,000,000", "right")],
      ]),
      p("**Part 3.** Select how the plan should report the actuary's figure."),
      grid("benefits", [470, 345], [
        [head("Question"), head("Reporting")],
        [
          cell(
            "How should the plan report the $23,600,000 actuarial present value of accumulated plan benefits at December 31, Year 2?",
          ),
          pick(
            [
              "As a liability that reduces net assets available for benefits",
              "As a deduction in the statement of changes in net assets available for benefits",
              "As a separate statement, combined with the net asset statements, or in the notes, without reducing net assets",
              "Only in Thornbury's own financial statements, not in the plan's",
            ],
            "As a separate statement, combined with the net asset statements, or in the notes, without reducing net assets",
            "A defined benefit plan reports the actuarial present value of accumulated plan benefits, and the factors that changed it, as separate statements, combined with the net asset statements, or in the notes. It is never deducted in arriving at net assets; comparing the two shows the plan is overfunded by $25,935,000 - $23,600,000 = $2,335,000.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00036",
    title: "Lessee accounting: reviewing a lease memo against the agreement",
    blueprint: "II-I",
    skill: "Analysis",
    reference: "/bar/technical-accounting-combinations-and-reporting/leases",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "lease-agreement",
        "Lease Agreement Excerpt",
        p(
          "**Equipment Lease Agreement**\n**Calloway Equipment Finance LLC (Lessor) and Tarnwood Plastics Inc. (Lessee)**\n**Dated December 15, Year 1**",
        ),
        p(
          "**1. Equipment.** One Hartmann HX-900 injection molding press, serial number 77-4418 (the Press), to be installed at Lessee's Dayton plant. Lessor may not substitute other equipment for the Press. Lessee decides when and how the Press is operated and what it produces.",
        ),
        p(
          "**2. Term.** The lease commences January 1, Year 2, and has a noncancelable term of five years. Lessee may renew the lease once, for three years, by giving notice at least six months before the end of the initial term.",
        ),
        p(
          "**3. Rent.** During the initial term, Lessee shall pay Lessor $162,000 on December 31 of each year, consisting of $150,000 for the use of the Press and $12,000 for the maintenance services in Section 5. Beginning with the payment due December 31, Year 3, the $150,000 shall be adjusted by the percentage change in the Consumer Price Index (CPI) over the preceding twelve months. During the renewal term, Lessee shall pay $102,000 on December 31 of each year, consisting of $90,000 for the use of the Press and $12,000 for maintenance, with no CPI adjustment.",
        ),
        p(
          "**4. Usage charge.** In addition to rent, Lessee shall pay $4 for each hour the Press operates in excess of 2,000 hours in a calendar year, billed after each year-end.",
        ),
        p(
          "**5. Maintenance.** Lessor shall perform all scheduled maintenance on the Press. The parties agree that the amounts stated in Section 3 for the use of the Press and for maintenance equal their standalone prices.",
        ),
        p(
          "**6. Return and residual value.** At the end of the lease term, Lessee shall return the Press to Lessor. Lessee guarantees that the Press will then have a fair value of at least $200,000 and shall pay Lessor any shortfall.",
        ),
        p("**7. Title.** Title to the Press remains with Lessor at all times. This agreement contains no purchase option."),
      ),
      exhibit(
        "lease-data",
        "Lease Data Sheet",
        p("**Tarnwood Plastics Inc.**\n**Lease data sheet: Calloway press, prepared by the lease administrator**"),
        table(
          ["Item", "Information"],
          [
            ["Fair value of the Press at January 1, Year 2", "$1,050,000"],
            ["Calloway's cost of the Press", "$965,000"],
            ["Economic life of the Press", "10 years"],
            ["Market rent for a comparable press", "About $160,000 a year, before maintenance"],
            ["Expected fair value of the Press at December 31, Year 9", "$170,000"],
            ["Expected operating hours", "5,500 a year (usage charge of about $14,000 a year)"],
            ["CPI outlook", "Tarnwood's economists forecast CPI increases of about 3% a year"],
            ["Broker's commission paid by Tarnwood when the lease was signed", "$8,000"],
            ["Rate implicit in the lease", "Not readily determinable by Tarnwood"],
            ["Tarnwood's incremental borrowing rate, secured, for the lease term", "7%"],
            ["Risk-free rate for a comparable period", "4%"],
          ],
          { widths: [330, null] },
        ),
        p(
          "**Tarnwood's lease policies.** Tarnwood is a public business entity. It elects to combine lease and nonlease components for its vehicle leases only; for manufacturing equipment, it accounts for nonlease components separately. It treats 75% or more of economic life as a major part of it and 90% or more of fair value as substantially all of it.",
        ),
        p("**Present value factors at 7%**"),
        table(
          ["Factor", "Value"],
          [
            ["Present value of an ordinary annuity of $1, 5 periods", "4.100197"],
            ["Present value of an ordinary annuity of $1, 8 periods", "5.971299"],
            ["Present value of $1 received at the end of each of years 6, 7 and 8", "1.871102"],
            ["Present value of $1, 8 periods", "0.582009"],
          ],
          { align: ["left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Tarnwood Plastics Inc., a manufacturer of molded plastic parts with a December 31 year-end, leased an injection molding press from Calloway Equipment Finance LLC beginning January 1, Year 2. Tarnwood's renewal option is at a rent far below the market rent, and Tarnwood's plant has no other press that can do the work. You are Tarnwood's lease accounting manager, and a staff accountant has drafted the memo below.",
      ),
      p(
        "Review the memo against the *Lease Agreement Excerpt* and the *Lease Data Sheet*. To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "lease-memo",
        rfields(
          ["To:", "Lease accounting file"],
          ["From:", "Staff accountant"],
          ["Date:", "January 12, Year 2"],
          ["Subject:", "Calloway press lease: commencement accounting (DRAFT)"],
        ),
        rp(
          "**Does the contract contain a lease?** ",
          segment(
            "identified-asset",
            "Yes. The Press is identified by serial number, Calloway may not substitute another press, and Tarnwood decides how the Press is used and receives all of its output, so the contract conveys the right to control the use of an identified asset.",
            [
              "No. Because Calloway maintains the Press, Calloway directs its use, and the contract is a service contract.",
              "Yes, but only for the initial term; the renewal period will be accounted for as a separate lease if it is exercised.",
            ],
            "original",
            "The Press is specified by serial number and cannot be substituted, and Tarnwood both directs its use and obtains substantially all of its economic benefits. Calloway's maintenance is a service, not a right to direct how the Press is used, so the original conclusion stands.",
          ),
        ),
        rp(
          "**Lease term.** ",
          segment(
            "lease-term",
            "The lease term is the five-year noncancelable period. The renewal option is ignored until Tarnwood gives notice that it will exercise it.",
            [
              "The lease term is eight years: the five-year noncancelable period plus the three-year renewal, which Tarnwood is reasonably certain to exercise given the below-market renewal rent.",
              "The lease term is eight years, because Tarnwood's plant manager has said that he intends to renew the lease if production volumes hold up through Year 6.",
              "The lease term is ten years, the economic life of the Press, because Tarnwood is likely to keep using the Press for as long as it operates.",
            ],
            "The lease term is eight years: the five-year noncancelable period plus the three-year renewal, which Tarnwood is reasonably certain to exercise given the below-market renewal rent.",
            "The lease term includes periods covered by a renewal option the lessee is reasonably certain to exercise, judged on economic incentives. Renewal rent of $90,000 against a market rent of about $160,000, and a press Tarnwood cannot do without, make renewal reasonably certain. A manager's stated intent is not an economic incentive, and the economic life is not the lease term.",
          ),
        ),
        rp(
          "**Lease payments.** ",
          segment(
            "maintenance",
            "Tarnwood combines the maintenance services with the lease, so the full $162,000 annual payment, and $102,000 in the renewal period, are lease payments.",
            [
              "The $12,000 a year for maintenance is a nonlease component under Tarnwood's policy for manufacturing equipment. It is excluded from the lease payments and expensed as the services are received.",
              "The $12,000 a year for maintenance is excluded from the lease payments and recorded at commencement as a prepaid maintenance asset of $96,000, amortized over the lease term.",
              "The maintenance services are part of the lease component, because Calloway performs them only on the leased Press and Tarnwood could not buy them from anyone else.",
            ],
            "The $12,000 a year for maintenance is a nonlease component under Tarnwood's policy for manufacturing equipment. It is excluded from the lease payments and expensed as the services are received.",
            "Tarnwood elected to combine components only for vehicles. For this press, it separates the maintenance, allocating the consideration on relative standalone prices, which the agreement says are the stated amounts. The $12,000 is expensed as the maintenance is performed; nothing is prepaid.",
          ),
          " ",
          segment(
            "cpi",
            "The rent for the Press is projected to rise 3% a year from Year 3, in line with the CPI forecast of Tarnwood's economists.",
            [
              "The rent for the Press is measured at $150,000 a year, using the CPI at commencement; later changes in the CPI will be recognized in the periods in which they occur.",
              "Because of the CPI adjustment, all rent for the Press after Year 2 is a variable payment, excluded from the lease payments and expensed in the periods in which it is paid.",
            ],
            "The rent for the Press is measured at $150,000 a year, using the CPI at commencement; later changes in the CPI will be recognized in the periods in which they occur.",
            "Variable payments that depend on an index are lease payments, measured using the index at commencement, with no forecast of later changes. The CPI-linked rent is therefore $150,000 a year in the liability, and later CPI changes are expensed as they occur. Excluding the rent altogether would treat an index-based payment like a usage-based one.",
          ),
          " ",
          segment(
            "usage",
            "The usage charge of $4 an hour above 2,000 hours depends on Tarnwood's use of the Press, so it is excluded from the lease payments and expensed as it is incurred.",
            [
              "The expected usage charge of $14,000 a year is added to each lease payment.",
              "The usage charge is a lease payment because it is paid to Calloway under the lease agreement.",
            ],
            "original",
            "Variable payments based on the lessee's use of the asset are not lease payments; they are expensed in the period of the use. The original text is right, and adding the $14,000 estimate would overstate the liability.",
          ),
          " ",
          segment(
            "residual",
            "The lease payments include the full $200,000 residual value guarantee, payable at the end of the lease term.",
            [
              "The lease payments include $30,000, the amount Tarnwood expects to owe under its residual value guarantee, since the Press is expected to be worth $170,000.",
              "The residual value guarantee is left out of the lease payments until Tarnwood actually makes a payment under it at the end of the lease term, because the amount is uncertain.",
            ],
            "The lease payments include $30,000, the amount Tarnwood expects to owe under its residual value guarantee, since the Press is expected to be worth $170,000.",
            "A lessee includes in its lease payments only the amount probable of being owed under a residual value guarantee: $200,000 guaranteed - $170,000 expected = $30,000. The full $200,000 is what the lessor includes in its receivable.",
          ),
        ),
        rp(
          "**Discount rate.** ",
          segment(
            "discount-rate",
            "Because the rate implicit in the lease is not readily determinable, Tarnwood discounts the lease payments at the 4% risk-free rate, an election available to lessees.",
            [
              "Because the rate implicit in the lease is not readily determinable, Tarnwood discounts the lease payments at its 7% incremental borrowing rate; as a public business entity, it may not elect a risk-free rate.",
              "Tarnwood discounts the lease payments at the 3% expected CPI increase, because the rent for the Press is indexed to the CPI and the index drives the payments.",
            ],
            "Because the rate implicit in the lease is not readily determinable, Tarnwood discounts the lease payments at its 7% incremental borrowing rate; as a public business entity, it may not elect a risk-free rate.",
            "A lessee uses the rate implicit in the lease if it is readily determinable, and otherwise its incremental borrowing rate. Only a lessee that is not a public business entity may elect a risk-free rate, so Tarnwood uses 7%.",
          ),
        ),
        rp(
          "**Classification and expense.** ",
          segment(
            "classification",
            "Over the five-year term, the lease covers half of the Press's economic life, so it is an operating lease, and Tarnwood will recognize a single straight-line lease cost.",
            [
              "Over the eight-year lease term, the lease covers 80% of the Press's economic life, so it is a finance lease, and the right-of-use asset is amortized straight-line over the eight-year lease term.",
              "Over the eight-year lease term, the lease is a finance lease, and the right-of-use asset is amortized over the Press's ten-year economic life.",
              "Over the eight-year lease term, the lease is a finance lease, but because title stays with Calloway, Tarnwood will recognize a single straight-line lease cost.",
            ],
            "Over the eight-year lease term, the lease covers 80% of the Press's economic life, so it is a finance lease, and the right-of-use asset is amortized straight-line over the eight-year lease term.",
            "With the eight-year term, 8 ÷ 10 = 80% of the economic life is a major part of it, so the lease is a finance lease (the present value test is not needed). Because title does not transfer and there is no purchase option, the right-of-use asset is amortized over the shorter of the lease term and the useful life, eight years, with interest on the liability reported separately.",
          ),
          " ",
          segment(
            "lessor-profit",
            "Tarnwood also recognizes a gain of $85,000 for the excess of the Press's fair value over Calloway's cost.",
            [
              "Tarnwood also recognizes a loss of $85,000 for the excess of the Press's fair value over Calloway's cost.",
              "Tarnwood also defers the $85,000 excess of the Press's fair value over Calloway's cost and amortizes it over the lease term.",
            ],
            "delete",
            "The difference between the Press's fair value and Calloway's cost is the lessor's selling profit, if anything. A lessee never records it in any form, so the sentence should be removed.",
          ),
        ),
        rp(
          "The right-of-use asset at commencement equals the lease liability plus the $8,000 commission Tarnwood paid the broker.",
        ),
      ),
      p(
        "After revising the memo, enter the lease liability Tarnwood should report at January 1, Year 2. Use the present value factors in the *Lease Data Sheet*, round each present value to the nearest dollar, and enter a whole number.",
      ),
      grid("measurement", [470, 345], [
        [head("Amount at January 1, Year 2"), head("Amount ($)")],
        [
          cell("Lease liability"),
          num(
            800889,
            "Discounted at 7% over the eight-year term: the Press rent for the initial term at the commencement CPI, $150,000 × 4.100197 = $615,030; the renewal rent, $90,000 × 1.871102 = $168,399; and the expected guarantee payment, $30,000 × 0.582009 = $17,460. Total $800,889. Maintenance, the usage charge and forecast CPI increases are left out. The right-of-use asset is $800,889 + $8,000 = $808,889.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00037",
    title: "Defined contribution plan: statement amounts and note disclosures",
    blueprint: "II-K",
    skill: "Application",
    reference: "/bar/technical-accounting-combinations-and-reporting/employee-benefit-plans",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "plan-document",
        "Plan Document Excerpt",
        p("**Ridgecrest Logistics 401(k) Savings Plan**\n**Summary of selected provisions**"),
        p(
          "**Contributions.** Participants may defer up to the IRS limit through payroll deductions. Ridgecrest Logistics Inc. matches 100% of deferrals up to 4% of pay, with a true-up of the match after each year-end. Participants may also roll balances from other qualified plans into the plan.",
        ),
        p(
          "**Vesting.** Participants are always fully vested in their own deferrals, rollovers and the earnings on them. Matching contributions vest 25% for each year of service. A participant who leaves before being fully vested forfeits the nonvested balance.",
        ),
        p(
          "**Forfeitures.** Forfeited balances remain in the plan and are used first to reduce Ridgecrest's matching contributions and then to pay plan administrative expenses.",
        ),
        p(
          "**Participant loans.** Participants may borrow from their accounts and repay through payroll deductions, with interest. Under the plan document, the unpaid balance of a loan in default is reclassified as a distribution to the participant.",
        ),
        p(
          "**Investment options.** Participants direct their accounts among mutual funds, a Ridgecrest common stock fund and a stable value fund. The stable value fund holds a fully benefit-responsive investment contract issued by Ashby Life Insurance Co.",
        ),
      ),
      exhibit(
        "activity-report",
        "Recordkeeper's Activity Report",
        p("**Ridgecrest Logistics 401(k) Savings Plan**\n**Plan activity, year ended December 31, Year 2 (accrual basis)**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Net assets available for benefits, January 1, Year 2", "18,400,000"],
            ["Participant deferrals withheld in Year 2 (including $110,000 withheld in December and remitted January 6, Year 3)", "2,900,000"],
            ["Matching contribution for Year 2 under the plan formula", "1,300,000"],
            ["Forfeitures applied against the Year 2 match", "(60,000)"],
            ["Matching contribution paid in by Ridgecrest for Year 2 (including a $140,000 true-up paid February 27, Year 3)", "1,240,000"],
            ["Rollovers from other plans", "210,000"],
            ["Interest and dividends on investments", "520,000"],
            ["Net appreciation in fair value of investments", "1,150,000"],
            ["Interest on participant loans", "28,000"],
            ["Distributions paid in cash to participants", "2,050,000"],
            ["Participant loans in default, reclassified as distributions", "35,000"],
            ["Administrative expenses", "95,000"],
            ["New participant loans", "260,000"],
            ["Repayments of participant loan principal", "190,000"],
            ["Nonvested balances forfeited by participants who left in Year 2", "72,000"],
          ],
          { align: ["left", "right"] },
        ),
        p(
          "Notes receivable from participants were $520,000 at January 1, Year 2. Loan interest is paid with each payroll deduction, so no interest was accrued at either year-end.",
        ),
      ),
      exhibit(
        "holdings",
        "Statement of Holdings",
        p("**Ridgecrest Logistics 401(k) Savings Plan**\n**Assets and liabilities at December 31, Year 2, per the recordkeeper**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Mutual funds, at fair value", "17,630,000"],
            ["Ridgecrest common stock fund, at fair value", "1,800,000"],
            ["Ashby Life fully benefit-responsive investment contract, at fair value", "2,060,000"],
            ["Ashby Life fully benefit-responsive investment contract, at contract value", "2,000,000"],
            ["Participant loans, fair value estimated by the recordkeeper", "530,000"],
            ["Participant contributions receivable", "110,000"],
            ["Employer contributions receivable", "140,000"],
            ["Cash", "48,000"],
            ["Accrued administrative expenses", "15,000"],
          ],
          { align: ["left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "The Ridgecrest Logistics 401(k) Savings Plan is a defined contribution plan sponsored by Ridgecrest Logistics Inc., with a calendar plan year. You are preparing the plan's Year 2 financial statements and reviewing the notes a staff member drafted for them.",
      ),
      p(
        "**Part 1.** Using the information in the exhibits, enter the amounts the plan should report in its Year 2 financial statements. Enter whole numbers.",
      ),
      grid("amounts", [470, 345], [
        [head("Financial statement item"), head("Amount ($)")],
        [
          cell("Statement of net assets: fully benefit-responsive investment contract"),
          num(
            2000000,
            "A defined contribution plan measures a fully benefit-responsive investment contract at contract value, the amount participants would receive if they transacted under it, not at its $2,060,000 fair value.",
          ),
        ],
        [
          cell("Statement of net assets: notes receivable from participants"),
          num(
            555000,
            "Participant loans are notes receivable, not investments, measured at unpaid principal plus accrued interest: $520,000 + $260,000 of new loans - $190,000 repaid - $35,000 in default and reclassified as distributions = $555,000. The recordkeeper's $530,000 fair value is not used.",
          ),
        ],
        [
          cell("Statement of net assets: net assets available for benefits, December 31, Year 2"),
          num(
            22268000,
            "$17,630,000 + $1,800,000 + $2,000,000 + $555,000 + $110,000 + $140,000 + $48,000 - $15,000 = $22,268,000. The statement of changes agrees: $18,400,000 + $6,048,000 of additions - $2,180,000 of deductions.",
          ),
        ],
        [
          cell("Statement of changes: employer contributions"),
          num(
            1240000,
            "When forfeitures reduce the employer's contribution, the plan reports only what the employer pays in, $1,300,000 - $60,000 = $1,240,000, including the $140,000 true-up receivable at year-end. The forfeited $60,000 was already in the plan, so counting it as a contribution would overstate additions.",
          ),
        ],
        [
          cell("Statement of changes: benefits paid to participants"),
          num(
            2085000,
            "Benefits paid include cash distributions and defaulted loans reclassified as distributions under the plan document: $2,050,000 + $35,000 = $2,085,000. The $72,000 forfeited by departing participants stays in the plan, so it is neither a benefit paid nor any other deduction.",
          ),
        ],
      ]),
      p(
        "**Part 2.** The draft notes include the items in column A. For each, select in column B whether the plan's notes should include it. " +
          ANY_TIMES,
      ),
      grid("notes", [470, 345], [
        [head("Draft note item"), head("Treatment")],
        [
          cell(
            "The vesting schedule for matching contributions, how forfeited nonvested balances are used, and the amount of forfeitures not yet used at year-end",
          ),
          noteTreatment(
            "Include: required for this plan",
            "A defined contribution plan describes its vesting and contribution provisions and discloses the amount and treatment of forfeited nonvested balances, since forfeitures affect what participants and the sponsor will receive and pay.",
          ),
        ],
        [
          cell("The actuarial present value of accumulated plan benefits and the actuarial assumptions used to measure it"),
          noteTreatment(
            "Omit: required only for defined benefit plans",
            "Each participant in a defined contribution plan is entitled only to the balance of his or her account, so the plan has no accumulated plan benefits to measure or disclose. The disclosure belongs to defined benefit plans.",
          ),
        ],
        [
          cell("Each investment that represents 5% or more of net assets available for benefits"),
          noteTreatment(
            "Omit: a disclosure U.S. GAAP no longer requires",
            "ASU 2015-12 removed the requirement to disclose individual investments of 5% or more of net assets, along with net appreciation by type of investment.",
          ),
        ],
        [
          cell("Ridgecrest's matching contribution expense for Year 2 and its accrued matching liability at year-end"),
          noteTreatment(
            "Omit: belongs in the sponsor's own financial statements",
            "The plan is a separate reporting entity. The sponsor's expense and liability are reported in Ridgecrest's statements; the plan reports the contributions it receives and the receivable for the true-up.",
          ),
        ],
        [
          cell(
            "Fair value measurements of the plan's investments by general type and level of the fair value hierarchy, with investments measured at net asset value shown separately",
          ),
          noteTreatment(
            "Include: required for this plan",
            "Plan investments reported at fair value are subject to the fair value disclosures, presented by general type of investment, and investments measured at net asset value as a practical expedient are shown outside the hierarchy.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00038",
    title: "Business combinations: contingent consideration and measurement period adjustments",
    blueprint: "II-F",
    skill: "Application",
    reference: "/bar/technical-accounting-combinations-and-reporting/business-combinations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "purchase-agreement",
        "Purchase Agreement Summary",
        p("**Stanwick Medical Devices Inc.**\n**Acquisition of 100% of Pell Diagnostics Inc.: summary of consideration**"),
        table(
          ["Element", "Terms", "Fair value at April 1, Year 1 ($)"],
          [
            ["Cash", "Paid at closing on April 1, Year 1", "6,000,000"],
            [
              "Earn-out A",
              "Stanwick pays the former owners $1,000,000 in cash if Pell's revenue for the 12 months ending March 31, Year 2, exceeds $9,000,000. Classified as a liability.",
              "600,000",
            ],
            [
              "Earn-out B",
              "Stanwick issues the former owners a fixed 20,000 shares of its common stock if Pell's lead product receives regulatory clearance by December 31, Year 2. Classified in equity.",
              "360,000",
            ],
          ],
          { widths: [100, null, 160], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "allocation",
        "Provisional Purchase Price Allocation",
        p("**Pell Diagnostics Inc.**\n**Provisional fair values of identifiable assets and liabilities, April 1, Year 1**"),
        table(
          ["Item", "Fair value ($)"],
          [
            ["Cash and receivables", "1,100,000"],
            ["Inventory", "1,400,000"],
            ["Property and equipment", "4,200,000"],
            ["Customer relationships (appraisal in progress)", "1,200,000"],
            ["**Total identifiable assets**", "**7,900,000**"],
            ["Liabilities assumed", "(2,700,000)"],
            ["**Identifiable net assets**", "**5,200,000**"],
          ],
          { align: ["left", "right"] },
        ),
        p(
          "Customer relationships are amortized straight-line over 10 years from the acquisition date, with no residual value. Stanwick reports annually on a calendar year and issued no financial statements between April 1 and December 31, Year 1.",
        ),
      ),
      exhibit(
        "event-log",
        "Controller's Event Log",
        p("**Stanwick Medical Devices Inc.**\n**Events affecting the Pell acquisition accounting**"),
        table(
          ["Date", "Event"],
          [
            ["April 1, Year 1", "Stanwick paid $210,000 of legal and advisory fees for the acquisition."],
            ["June 5, Year 1", "A fire at Pell's warehouse destroyed uninsured inventory with a carrying amount of $120,000."],
            [
              "August 20, Year 1",
              "The appraisal ordered for the acquisition was completed: Pell's customer relationships were worth $1,500,000 on April 1, Year 1. Their 10-year life is unchanged.",
            ],
            [
              "October 10, Year 1",
              "Stanwick learned that, on April 1, Year 1, Pell already had a signed supply contract with a hospital group that had been left out of the revenue forecast used to value Earn-out A. With the contract included, Earn-out A was worth $680,000 on April 1, Year 1.",
            ],
            [
              "December 31, Year 1",
              "Pell's sales since the acquisition have run ahead of forecast. Earn-out A is now worth $850,000. Because Stanwick's share price has risen, Earn-out B is now worth $450,000.",
            ],
            [
              "April 15, Year 2",
              "Pell's revenue for the 12 months ended March 31, Year 2, was $9,400,000, and Stanwick paid the former owners $1,000,000. Stanwick had not remeasured Earn-out A since December 31, Year 1.",
            ],
          ],
          { widths: [130, null] },
        ),
      ),
    ],
    body: [
      p(
        "Stanwick Medical Devices Inc., which reports under U.S. GAAP, acquired all of the outstanding shares of Pell Diagnostics Inc. on April 1, Year 1, in a business combination. You are Stanwick's acquisition accounting lead, and you are completing the accounting for the acquisition and the events that followed it.",
      ),
      p(
        "**Part 1.** Using the information in the exhibits, enter the amounts below. Enter whole numbers. Goodwill has not been impaired.",
      ),
      grid("amounts", [470, 345], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Goodwill recognized on April 1, Year 1, using the provisional amounts"),
          num(
            1760000,
            "Consideration transferred includes both earn-outs at their acquisition-date fair values, whatever their classification: $6,000,000 + $600,000 + $360,000 = $6,960,000. Less identifiable net assets of $5,200,000 gives goodwill of $1,760,000. The $210,000 of fees are expensed, not added to consideration.",
          ),
        ],
        [
          cell("Goodwill at December 31, Year 1"),
          num(
            1540000,
            "Two measurement period adjustments, both new information about facts that existed on April 1, adjust goodwill: the appraisal lowers it by $300,000, and the hospital contract raises Earn-out A's acquisition-date value and goodwill by $80,000. $1,760,000 - $300,000 + $80,000 = $1,540,000. The fire and the later changes in the earn-outs' values arose after the acquisition and do not touch goodwill.",
          ),
        ],
        [
          cell("Amortization expense on customer relationships for Year 1"),
          num(
            112500,
            "The measurement period adjustment is treated as if the accounting had been complete on April 1: $1,500,000 ÷ 10 years × 9/12 = $112,500. No financial statements were issued on the provisional amount, so there is no prior-period amount to catch up.",
          ),
        ],
        [
          cell("Contingent consideration liability for Earn-out A at December 31, Year 1"),
          num(
            850000,
            "A liability-classified earn-out is remeasured to fair value at each reporting date: $600,000 + $80,000 measurement period adjustment + $170,000 remeasurement = $850,000.",
          ),
        ],
      ]),
      p("**Part 2.** Prepare the journal entries Stanwick records for the events described below."),
      ul(
        "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
        "Enter whole numbers.",
        "If no entry is required, check the No Entry Required box above the table.",
      ),
      p("**1.** August 20, Year 1: the appraisal of Pell's customer relationships is completed."),
      journal(
        "appraisal",
        BC_ACCOUNTS,
        [dr("Customer relationships", 300000), cr("Goodwill", 300000)],
        [
          "The appraisal gives new information about the value on the acquisition date and comes within one year of it, so it is a measurement period adjustment: customer relationships rise from $1,200,000 to $1,500,000, and goodwill falls by the same $300,000.",
        ],
      ),
      p("**2.** October 10, Year 1: Stanwick learns of the hospital group contract that existed on April 1, Year 1."),
      journal(
        "earn-out-revaluation",
        BC_ACCOUNTS,
        [dr("Goodwill", 80000), cr("Contingent consideration liability", 80000)],
        [
          "The contract existed on the acquisition date, and Stanwick learned of it within the measurement period, so the change in Earn-out A's acquisition-date fair value, $680,000 - $600,000 = $80,000, adjusts the consideration transferred and goodwill, not earnings.",
        ],
      ),
      p("**3.** December 31, Year 1: remeasure Earn-out A."),
      journal(
        "earn-out-a-year-end",
        BC_ACCOUNTS,
        [dr("Loss on contingent consideration", 170000), cr("Contingent consideration liability", 170000)],
        [
          "The rise from $680,000 to $850,000 comes from Pell's sales after the acquisition, an event after the acquisition date. A liability-classified earn-out is remeasured to fair value with the change in earnings: a $170,000 loss. Goodwill is not adjusted.",
        ],
      ),
      p("**4.** December 31, Year 1: consider Earn-out B."),
      journal(
        "earn-out-b-year-end",
        BC_ACCOUNTS,
        "none",
        [
          "Contingent consideration classified in equity is not remeasured after the acquisition date. The $90,000 rise in its value is ignored, and the $360,000 recorded on April 1 stays in equity until the shares are issued or the clearance deadline passes.",
        ],
      ),
      p("**5.** April 15, Year 2: Stanwick pays the former owners for Earn-out A."),
      journal(
        "earn-out-a-payment",
        BC_ACCOUNTS,
        [
          dr("Contingent consideration liability", 850000),
          dr("Loss on contingent consideration", 150000),
          cr("Cash", 1000000),
        ],
        [
          "The liability is carried at $850,000, and Stanwick pays $1,000,000. The $150,000 difference is a further change in fair value after the acquisition date and goes to Year 2 earnings. The measurement period has ended, and goodwill is not affected.",
        ],
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00039",
    title: "Variable interest entities: VIE status and the primary beneficiary",
    blueprint: "II-G",
    skill: "Application",
    reference: "/bar/technical-accounting-combinations-and-reporting/consolidated-financial-statements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "entity-profiles",
        "Entity Profiles",
        p("**Holloway Renewable Systems Inc.**\n**Entities in which Holloway holds an interest, January 2, Year 2**"),
        p(
          "**Larch Solar Holdings LLC.** Formed in Year 1 to own a group of similar utility-scale solar arrays and sell their power under long-term contracts. At January 2, Year 2, Larch had total assets of $40,000,000, a senior bank loan of $37,000,000 from Granite Federal Bank, and members' equity of $3,000,000, held 55% by Oakmere Power LLC, 25% by Bexley Capital and 20% by Corrigan Family Office. Bexley paid $750,000 for its interest, $500,000 of it borrowed from Granite Federal Bank. On January 2, Year 2, Holloway bought Oakmere's 55% interest and guaranteed the senior bank loan. A board elected by the members, voting their interests by majority, decides how the arrays are operated and maintained and to whom the power is sold, the activities that most affect Larch's results. Members share profits and losses in proportion to their interests.",
        ),
        p(
          "**Quarry Road Logistics LLC.** Operates a regional network of warehouses. Total assets are $12,000,000, and members' equity of $3,600,000 was contributed in cash, with no financing from Quarry Road or any other party. No member guarantees Quarry Road's debt or has lent it money. A board elected by members' units sets budgets, leasing and financing and appoints managers by majority vote. Holloway holds 60% of the units; the other members can only block a sale of substantially all of the assets or a change in the operating agreement. Members share profits and losses in proportion to their units.",
        ),
        p(
          "**Delta Components JV LLC.** Makes inverter components. Holloway and Pinecrest Industries, which is unrelated to Holloway, each own 50%. Delta's equity of $4,000,000, 20% of its total assets, is sufficient to finance its activities without additional subordinated financial support, and the members bear its losses in proportion to their interests. Delta's operating agreement caps the members' share of its profits at a return of 8% a year on their invested capital; Delta pays all profits above that to Wrenfield Design Partners, an unrelated party that licenses Delta the designs for its components and has no decision-making rights. Delta's operating plan, capital spending and the hiring of its managers, the decisions that most affect its results, each require the approval of both Holloway and Pinecrest.",
        ),
        p(
          "**Fernbrook Leasing Trust.** Owns rail cars leased to shippers. Total assets are $50,000,000, financed with senior notes of $32,000,000, a subordinated note of $8,000,000 held by Kestrel Asset Servicing LLC, and equity of $10,000,000, which is sufficient to finance its activities without additional subordinated financial support. Holloway holds 70% of the equity. Under the trust agreement, Kestrel decides which cars to buy, to whom they are leased, and when they are remarketed or sold, the activities that most affect Fernbrook's results. The equity holders can remove Kestrel only for fraud.",
        ),
      ),
      exhibit(
        "valuation-memo",
        "Valuation Memo for Larch",
        fields(
          ["To:", "Technical accounting"],
          ["From:", "Valuation group"],
          ["Date:", "January 20, Year 2"],
          ["Subject:", "Larch Solar Holdings LLC: fair values at January 2, Year 2"],
        ),
        ul(
          "Substantially all of the fair value of Larch's gross assets is concentrated in its group of similar solar arrays, so Larch is not a business.",
          "Fair value of Larch's identifiable assets: $40,300,000.",
          "Fair value of Larch's liabilities: $37,650,000.",
          "Fair value of the 45% of Larch's equity held by Bexley and Corrigan: $1,440,000.",
          "Consideration Holloway paid Oakmere for its 55%: $1,760,000, in cash. Holloway held no interest in Larch before January 2, Year 2.",
          "The carrying amounts of Larch's assets and liabilities at January 2, Year 2, are those in the *Entity Profiles* exhibit.",
        ),
      ),
    ],
    body: [
      p(
        "Holloway Renewable Systems Inc. reports under U.S. GAAP with a December 31 year-end. As Holloway's technical accounting manager, you are evaluating whether Holloway should consolidate four entities in which it held interests at January 2, Year 2. Holloway treats equity investment at risk of less than 10% of total assets as insufficient unless the entity can show otherwise, and none of the four entities can.",
      ),
      p(
        "**Part 1.** For each entity in column A, select in column B whether it is a variable interest entity (VIE) and the main reason, and in column C how Holloway should account for its interest. " +
          ANY_TIMES,
      ),
      grid("analysis", [175, 330, 310], [
        [head("Entity"), head("VIE status"), head("Holloway's accounting")],
        [
          cell("Larch Solar Holdings LLC"),
          vieStatus(
            "VIE: the equity investment at risk is insufficient",
            "Equity at risk excludes amounts financed for an equity holder by the entity or by other parties involved with it, so the $500,000 Bexley borrowed from Larch's own lender does not count: $3,000,000 - $500,000 = $2,500,000, or 6.25% of total assets. Below 10%, equity is presumed insufficient, and Larch relies on Holloway's guarantee of its loan. The members direct Larch through the board they elect and bear its losses and returns, so insufficient equity is the only VIE condition met.",
          ),
          vieAccounting(
            "Consolidate as the primary beneficiary",
            "Because Larch is a VIE, the VIE model applies, not the voting interest model, even though Holloway holds a majority of the votes. Holloway has power, through its 55% of the votes for the board that directs the activities that most affect Larch's results, and exposure to potentially significant losses through its equity and its loan guarantee. It is the primary beneficiary and consolidates all of Larch.",
          ),
        ],
        [
          cell("Quarry Road Logistics LLC"),
          vieStatus(
            "Not a VIE: the voting interest model applies",
            "Equity of 30% of total assets was contributed without financing or outside support, the members direct the key activities by vote, and they share profits and losses in proportion to their units. None of the VIE conditions is met.",
          ),
          vieAccounting(
            "Consolidate under the voting interest model",
            "Holloway holds 60% of the votes, and the other members' rights to block a sale of the assets or a change in the agreement are protective rights that do not overcome control. Holloway consolidates Quarry Road.",
          ),
        ],
        [
          cell("Delta Components JV LLC"),
          vieStatus(
            "VIE: the equity holders lack the right to receive expected residual returns",
            "Delta's equity is sufficient, its members bear its losses, and they direct its activities, but their share of its profits is capped at 8% a year, with everything above that going to Wrenfield. Equity holders whose returns are capped by the entity's governing documents lack the right to receive its expected residual returns, which makes Delta a VIE.",
          ),
          vieAccounting(
            "Do not consolidate: power is shared with an unrelated party",
            "The decisions that most affect Delta require the consent of both Holloway and Pinecrest, which are unrelated, so power is shared and no party has it alone. Wrenfield receives the returns above the cap but has no power. No party is the primary beneficiary, so Holloway accounts for its 50% interest without consolidating and discloses its involvement with the VIE.",
          ),
        ],
        [
          cell("Fernbrook Leasing Trust"),
          vieStatus(
            "VIE: the equity holders as a group lack power",
            "Fernbrook's equity is sufficient, but Kestrel, not the equity holders, directs the activities that most affect its results, and the equity holders can remove Kestrel only for fraud, which is not a substantive right to remove it. Equity holders who lack that power make the trust a VIE.",
          ),
          vieAccounting(
            "Do not consolidate: another party is the primary beneficiary",
            "Kestrel has the power and, through its $8,000,000 subordinated note, exposure to losses that could be significant, so Kestrel is the primary beneficiary. Holloway's 70% of the equity does not decide the question under the VIE model; Holloway does not consolidate and discloses its involvement.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter the following amounts for Holloway's initial consolidation of Larch on January 2, Year 2. Enter whole numbers. Enter a loss as a negative number, using a leading minus sign.",
      ),
      grid("larch", [470, 345], [
        [head("Initial consolidation of Larch"), head("Amount ($)")],
        [
          cell("Gain or loss recognized in Holloway's earnings"),
          num(
            -550000,
            "When a primary beneficiary first consolidates a VIE that is not a business, it measures the VIE's identifiable assets and liabilities and the noncontrolling interest at fair value and recognizes no goodwill. The consideration paid plus the noncontrolling interest, $1,760,000 + $1,440,000 = $3,200,000, exceeds the identifiable net assets, $40,300,000 - $37,650,000 = $2,650,000, so Holloway recognizes a $550,000 loss in earnings.",
          ),
        ],
        [
          cell("Noncontrolling interest in Holloway's consolidated balance sheet"),
          num(
            1440000,
            "The other members' 45% interest is a noncontrolling interest, reported within equity at its fair value of $1,440,000. It is not 45% of Larch's carrying equity (45% × $3,000,000 = $1,350,000) or 45% of the identifiable net assets (45% × $2,650,000 = $1,192,500).",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00040",
    title: "Derivatives: interest rate swap in a cash flow hedge of variable-rate debt",
    blueprint: "II-H",
    skill: "Application",
    reference: "/bar/technical-accounting-combinations-and-reporting/derivatives-and-hedge-accounting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "loan-summary",
        "Loan Agreement Summary",
        p("**Term Loan Agreement: Ashgrove Hospitality Inc. and Cobalt National Bank**"),
        table(
          ["Term", "Detail"],
          [
            ["Principal", "$5,000,000, borrowed January 1, Year 1"],
            ["Maturity", "December 31, Year 3; no prepayment permitted"],
            ["Interest rate", "SOFR plus 1.00%, with SOFR reset each December 31 for the following year"],
            ["Interest payments", "Annually, each December 31"],
          ],
          { widths: [170, null] },
        ),
      ),
      exhibit(
        "swap-confirmation",
        "Swap Confirmation",
        p("**Strand Capital Markets: confirmation of interest rate swap transaction**"),
        table(
          ["Term", "Detail"],
          [
            ["Counterparties", "Ashgrove Hospitality Inc. and Strand Capital Markets"],
            ["Trade date and effective date", "January 1, Year 1"],
            ["Termination date", "December 31, Year 3"],
            ["Notional amount", "$5,000,000"],
            ["Ashgrove pays", "4.00% fixed"],
            ["Ashgrove receives", "SOFR, set on the same dates as the loan's SOFR"],
            ["Settlement", "Net, annually, each December 31"],
            ["Upfront payment", "None; the swap's fair value at inception is zero"],
          ],
          { widths: [190, null] },
        ),
      ),
      exhibit(
        "hedge-file",
        "Hedge Documentation and Market Data",
        p(
          "**Hedge designation, January 1, Year 1.** Ashgrove designates the swap as a cash flow hedge of the variability in the interest payments on its Cobalt loan attributable to changes in SOFR, the contractually specified interest rate. The critical terms of the swap and the loan match. Effectiveness was assessed quantitatively at inception and is assessed qualitatively each quarter after that. No component of the swap is excluded from the assessment of effectiveness.",
        ),
        table(
          ["Date", "SOFR for the following year", "Swap fair value (dealer quote)"],
          [
            ["January 1, Year 1", "4.00% (for Year 1)", "$0"],
            ["December 31, Year 1", "5.00% (for Year 2)", "$92,971 asset"],
            ["December 31, Year 2, immediately before the net settlement", "", "$25,845 asset"],
            ["December 31, Year 2, after the net settlement", "3.50% (for Year 3)", "$24,155 liability"],
          ],
          { widths: [250, null, null] },
        ),
        p(
          "Ashgrove's incremental borrowing rate for a three-year fixed-rate loan was 6.2% on January 1, Year 1. The hedge remained highly effective throughout Year 1 and Year 2. Ignore income taxes.",
        ),
      ),
    ],
    body: [
      p(
        "Ashgrove Hospitality Inc., a hotel operator and a public business entity with a December 31 year-end, borrowed $5,000,000 at a variable rate on January 1, Year 1, and on the same day entered into an interest rate swap to fix its interest cost. You are on Ashgrove's financial reporting team, and you are recording the swap for Year 1 and Year 2.",
      ),
      p("**Part 1.** Prepare the journal entries Ashgrove records for the swap for the events described below."),
      ul(
        "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
        "Ashgrove records the interest it pays on the loan in separate entries, which are not required here.",
        "Enter whole numbers. If no entry is required, check the No Entry Required box above the table.",
      ),
      p("**1.** January 1, Year 1: Ashgrove enters into the swap and documents the hedge."),
      journal(
        "inception",
        SWAP_ACCOUNTS,
        "none",
        [
          "The swap is at market when it is entered into, so its fair value is zero, and no cash changes hands. There is nothing to record until its fair value changes; the hedge documentation is needed to qualify for hedge accounting but is not itself an entry.",
        ],
      ),
      p(
        "**2.** December 31, Year 1: SOFR is reset to 5.00% for Year 2. Because SOFR was 4.00% for Year 1, there is no net settlement for Year 1. Record the change in the swap's fair value.",
      ),
      journal(
        "year-1-fair-value",
        SWAP_ACCOUNTS,
        [dr("Interest rate swap", 92971), cr("Other comprehensive income", 92971)],
        [
          "With SOFR above the 4% fixed rate, Ashgrove expects to receive net payments, so the swap is an asset. Its fair value rose from $0 to $92,971.",
          "In a cash flow hedge, the entire change in the fair value of the hedging instrument goes to other comprehensive income, not earnings, and accumulates in AOCI until the hedged interest payments affect earnings. The loan itself is not adjusted.",
        ],
      ),
      p(
        "**3.** December 31, Year 2: record the change in the swap's fair value for Year 2, measured immediately before the net settlement.",
      ),
      journal(
        "year-2-fair-value",
        SWAP_ACCOUNTS,
        [dr("Other comprehensive income", 67126), cr("Interest rate swap", 67126)],
        [
          "Immediately before the settlement, the swap is worth $25,845, down from $92,971: a $67,126 decrease, recorded in OCI because the swap is a cash flow hedge.",
        ],
      ),
      p(
        "**4.** December 31, Year 2: Ashgrove receives the net settlement for Year 2 from Strand. Record the reclassification out of accumulated other comprehensive income separately, in entry 5.",
      ),
      journal(
        "year-2-settlement",
        SWAP_ACCOUNTS,
        [dr("Cash", 50000), cr("Interest rate swap", 50000)],
        [
          "For Year 2, Ashgrove receives SOFR of 5% and pays 4% fixed on $5,000,000: (5.00% - 4.00%) × $5,000,000 = $50,000. The receipt settles that part of the swap asset, which falls from $25,845 to a $24,155 liability, matching the dealer's quote after settlement.",
        ],
      ),
      p(
        "**5.** December 31, Year 2: record the reclassification out of accumulated other comprehensive income for the Year 2 interest payment on the loan.",
      ),
      journal(
        "year-2-reclassification",
        SWAP_ACCOUNTS,
        [dr("Other comprehensive income", 50000), cr("Interest expense", 50000)],
        [
          "The hedged interest payment for Year 2 has now affected earnings, so the related $50,000 in AOCI is reclassified into earnings, in the same line as the hedged item: interest expense. This is what fixes Ashgrove's cost of borrowing.",
        ],
      ),
      p(
        "**Part 2.** Enter the amounts below. Enter whole numbers. Enter a loss in other comprehensive income, or a debit balance in AOCI, as a negative number, using a leading minus sign.",
      ),
      grid("amounts", [470, 345], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Interest expense on the loan, net of the hedge, for Year 2"),
          num(
            250000,
            "Interest on the loan is (5.00% + 1.00%) × $5,000,000 = $300,000, and the $50,000 reclassified from AOCI reduces it to $250,000, or 5%: the 4% fixed swap rate plus the 1% spread. The spread is not hedged and is paid either way.",
          ),
        ],
        [
          cell("Other comprehensive income (loss) from the swap for Year 2"),
          num(
            -117126,
            "OCI for Year 2 combines the $67,126 decrease in the swap's fair value and the $50,000 reclassified into interest expense: -$67,126 - $50,000 = -$117,126.",
          ),
        ],
        [
          cell("Accumulated other comprehensive income from the swap at December 31, Year 2"),
          num(
            -24155,
            "AOCI began Year 2 as a $92,971 credit and fell by $117,126, leaving a $24,155 debit. It equals the swap's $24,155 liability after settlement, the expected net payment for Year 3, which will be reclassified into interest expense when the Year 3 interest is paid.",
          ),
        ],
      ]),
    ],
  },
];
