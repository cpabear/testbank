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
  rfields,
  rp,
  rul,
  segment,
  table,
  ul,
} from "../build";

const JOURNAL_STEPS = [
  "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
  "Enter whole numbers.",
];

/* ---- TBS-BAR-00061: ratios, proposed year-end transactions, covenant --- */

const CURE = ["Transaction 1 only", "Transaction 2 only", "Either transaction", "Neither transaction"];

const DSO_CAUSE = [
  "Net sales fell in Year 2, so a similar receivables balance represents more days of sales than it did in Year 1",
  "The December draw on the revolving credit line was lent to customers, which raised receivables at year-end",
  "Doverton's 75-day terms, in effect since July 1, Year 2, slowed collections on a large share of later sales",
  "A higher ratio of cost of goods sold to sales lengthened the time needed to collect each dollar of sales",
];

const INVENTORY_CAUSE = [
  "Cost of goods sold rose faster than sales, and a higher cost of goods sold lowers inventory turnover",
  "Winterbourne financed its year-end inventory with the revolving credit line, which lowers inventory turnover",
  "Doverton's longer payment terms left more finished cabinets in Winterbourne's warehouse at December 31",
  "Inventory built in October through December for the Lowick line, which does not launch until February, Year 3",
];

const ratioCovenants: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00061",
  title: "Ratio analysis: liquidity, activity and leverage ratios and the effect of proposed year-end transactions on a covenant",
  blueprint: "I-A-1",
  skill: "Analysis",
  reference: "/bar/business-analysis-historical/financial-statement-analysis",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "balance-sheets",
      "Comparative Balance Sheets",
      p("**Winterbourne Cabinetry Inc.**\n**Balance sheets, December 31**"),
      table(
        ["", "Year 2 projected ($)", "Year 1 actual ($)"],
        [
          ["Cash", "700,000", "1,800,000"],
          ["Accounts receivable, net", "7,300,000", "4,600,000"],
          ["Inventories", "7,600,000", "5,000,000"],
          ["Prepaid expenses", "350,000", "300,000"],
          ["**Total current assets**", "**15,950,000**", "**11,700,000**"],
          ["Property, plant and equipment, net", "18,100,000", "14,300,000"],
          ["**Total assets**", "**34,050,000**", "**26,000,000**"],
          ["Accounts payable", "4,700,000", "3,200,000"],
          ["Accrued liabilities", "1,250,000", "1,100,000"],
          ["Revolving credit line", "3,900,000", "1,000,000"],
          ["Current portion of long-term debt", "1,500,000", "1,200,000"],
          ["**Total current liabilities**", "**11,350,000**", "**6,500,000**"],
          ["Long-term debt, less current portion", "8,500,000", "6,000,000"],
          ["**Total liabilities**", "**19,850,000**", "**12,500,000**"],
          ["Common stock", "2,000,000", "2,000,000"],
          ["Retained earnings", "12,200,000", "11,500,000"],
          ["**Total stockholders' equity**", "**14,200,000**", "**13,500,000**"],
          ["**Total liabilities and stockholders' equity**", "**34,050,000**", "**26,000,000**"],
        ],
        { widths: [null, 170, 170], align: ["left", "right", "right"] },
      ),
      p(
        "The Year 2 amounts are the controller's projection of December 31, Year 2, before either proposed transaction in the CFO's email. Winterbourne has no intangible assets.",
      ),
    ),
    exhibit(
      "income-statements",
      "Comparative Income Statements",
      p("**Winterbourne Cabinetry Inc.**\n**Income statements, years ended December 31**"),
      table(
        ["", "Year 2 projected ($)", "Year 1 actual ($)"],
        [
          ["Net sales", "47,500,000", "42,000,000"],
          ["Cost of goods sold", "33,725,000", "29,400,000"],
          ["**Gross profit**", "**13,775,000**", "**12,600,000**"],
          ["Selling, general and administrative expenses", "9,175,000", "8,400,000"],
          ["**Operating income**", "**4,600,000**", "**4,200,000**"],
          ["Interest expense", "800,000", "600,000"],
          ["**Income before income taxes**", "**3,800,000**", "**3,600,000**"],
          ["Income tax expense", "950,000", "900,000"],
          ["**Net income**", "**2,850,000**", "**2,700,000**"],
        ],
        { widths: [null, 170, 170], align: ["left", "right", "right"] },
      ),
      p("All sales are on credit. Winterbourne declared and paid dividends of $2,150,000 in Year 2."),
    ),
    exhibit(
      "cfo-email",
      "Email from CFO",
      fields(
        ["From:", "Chief Financial Officer, Winterbourne Cabinetry Inc."],
        ["To:", "Senior financial analyst"],
        ["Sent:", "December 12, Year 2"],
        ["Subject:", "Year-end ratios and the Gresham covenants"],
      ),
      p(
        "Gresham State Bank, which holds our revolving credit line and term loans, tests three covenants on our audited December 31 balance sheet: a current ratio of at least 1.50, total liabilities to stockholders' equity of no more than 1.75, and tangible net worth of at least $12,000,000. Please update our ratio package with the projected year-end amounts. As always, a ratio that combines a balance sheet amount with an income statement amount uses the average of the opening and closing balances, and days are based on a 365-day year. Last year's package showed days sales outstanding of 37.4, inventory turnover of 6.13, a current ratio of 1.80, and total liabilities to equity of 0.93.",
      ),
      p("Some background for the board:"),
      ol(
        "On July 1, Year 2, we signed a three-year supply agreement with Doverton Home Centers on net 75-day terms. Our other customers buy on net 30-day terms. Doverton was about 30% of our second-half sales.",
        "Our new Lowick line of painted cabinets launches in February, Year 3. We built its launch inventory in October through December, and the December draw on the revolving credit line paid for most of it.",
        "The new finishing line, which cost $5,200,000, went into service in September. Gresham financed it with a $4,000,000 term loan.",
      ),
      p(
        "Before we close the year, we can complete either of two transactions. Evaluate each one on its own, as if it were the only one completed, and ignore income taxes:",
      ),
      ol(
        "**Transaction 1.** Gresham has offered to convert the $3,900,000 revolving credit line balance into a five-year term loan, signed before December 31. $780,000 of the principal would be due in Year 3.",
        "**Transaction 2.** Ingleby Trade Finance would buy $2,000,000 of our receivables, without recourse, for $1,940,000 in cash. The transfer qualifies as a sale, so the $60,000 discount is a loss. We would use all of the cash to pay suppliers.",
      ),
    ),
  ],
  body: [
    p(
      "Winterbourne Cabinetry Inc., a nonissuer, manufactures kitchen and bath cabinets and reports on a calendar-year basis. You are a senior financial analyst preparing the year-end ratio analysis that the CFO will present to the board, using the exhibits above.",
    ),
    p(
      "**Part 1.** In column B, enter each Year 2 ratio in column A, computed from the projected amounts before either proposed transaction. Enter days sales outstanding to one decimal place (for 41.26, enter 41.3) and the other ratios to two decimal places (for 1.456, enter 1.46).",
    ),
    grid("ratios", [520, 300], [
      [head("Ratio"), head("Year 2 projected")],
      [
        cell("Days sales outstanding"),
        num(
          45.7,
          "Average receivables are ($4,600,000 + $7,300,000) ÷ 2 = $5,950,000, and $5,950,000 ÷ $47,500,000 × 365 = 45.7 days, up from 37.4. Using the year-end balance alone would give 56.1 days, but the package uses averages.",
          decimals(1),
        ),
      ],
      [
        cell("Inventory turnover"),
        num(
          5.35,
          "Cost of goods sold ÷ average inventories: $33,725,000 ÷ (($5,000,000 + $7,600,000) ÷ 2 = $6,300,000) = 5.35 times, down from 6.13. Dividing net sales by average inventories would give 7.54, and using the ending inventories alone 4.44.",
          decimals(2),
        ),
      ],
      [
        cell("Current ratio"),
        num(
          1.41,
          "$15,950,000 ÷ $11,350,000 = 1.41, below Gresham's minimum of 1.50 and down from 1.80.",
          decimals(2),
        ),
      ],
      [
        cell("Total liabilities to stockholders' equity"),
        num(
          1.4,
          "$19,850,000 ÷ $14,200,000 = 1.40, up from 0.93 but within Gresham's maximum of 1.75. Counting only the interest-bearing debt ($3,900,000 + $1,500,000 + $8,500,000 = $13,900,000) would give 0.98, but the covenant uses total liabilities.",
          decimals(2),
        ),
      ],
    ]),
    p(
      "**Part 2.** In columns B and C, enter the current ratio and the ratio of total liabilities to stockholders' equity at December 31, Year 2, if Winterbourne completes only the transaction in column A. Enter each ratio to two decimal places.",
    ),
    grid("transactions", [360, 230, 230], [
      [head("Transaction completed"), head("Current ratio"), head("Total liabilities to equity")],
      [
        cell("Transaction 1 only"),
        num(
          1.94,
          "Converting the revolving line into a term loan moves $3,900,000 out of current liabilities and brings back only the $780,000 due in Year 3: $11,350,000 - $3,900,000 + $780,000 = $8,230,000, and $15,950,000 ÷ $8,230,000 = 1.94. Treating the whole loan as noncurrent would give 2.14.",
          decimals(2),
        ),
        num(
          1.4,
          "Refinancing replaces one liability with another of the same amount, so total liabilities stay $19,850,000 and equity $14,200,000: the ratio stays 1.40.",
          decimals(2),
        ),
      ],
      [
        cell("Transaction 2 only"),
        num(
          1.48,
          "Current assets fall by the $2,000,000 of receivables sold (the $1,940,000 of cash received is paid out at once), to $13,950,000. Current liabilities fall by the $1,940,000 paid to suppliers, to $9,410,000. $13,950,000 ÷ $9,410,000 = 1.48, still below 1.50.",
          decimals(2),
        ),
        num(
          1.27,
          "Total liabilities fall to $19,850,000 - $1,940,000 = $17,910,000, and the $60,000 loss reduces equity to $14,140,000: $17,910,000 ÷ $14,140,000 = 1.27. Ignoring the loss would give $17,910,000 ÷ $14,200,000 = 1.26.",
          decimals(2),
        ),
      ],
    ]),
    p(
      "**Part 3.** For each question in column A, select in column B the answer that your ratios and the exhibits best support.",
    ),
    grid("interpretation", [300, 520], [
      [head("Question"), head("Answer")],
      [
        cell("Which transaction, completed on its own, would bring Winterbourne into compliance with all three Gresham covenants at December 31, Year 2?"),
        pick(
          CURE,
          "Transaction 1 only",
          "Only the current ratio covenant is breached (1.41). Transaction 1 raises it to 1.94, while Transaction 2 raises it only to 1.48, still below 1.50. Both leave total liabilities to equity within 1.75 and tangible net worth (equity, as there are no intangibles) above $12,000,000.",
        ),
      ],
      [
        cell("What best explains the change in days sales outstanding from Year 1?"),
        pick(
          DSO_CAUSE,
          DSO_CAUSE[2],
          "Doverton buys on 75-day terms against 30 days for other customers, and it was about 30% of second-half sales, so receivables grew faster than sales. Net sales rose 13%, from $42,000,000 to $47,500,000, and the revolver draw paid for inventory, not customer credit.",
        ),
      ],
      [
        cell("What best explains the change in inventory turnover from Year 1?"),
        pick(
          INVENTORY_CAUSE,
          INVENTORY_CAUSE[3],
          "Inventories rose from $5,000,000 to $7,600,000 because of the fourth-quarter build for a product not yet on sale, so average inventory grew faster than cost of goods sold. A higher cost of goods sold would raise turnover, not lower it; customer payment terms and the way the inventory was financed do not change it.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00062: non-GAAP measures in an earnings release ----------- */

const RELEASE_VIEW = [
  "Acceptable, with the required reconciliation and statement of usefulness",
  "Misleading: it excludes nonrecurring charges but not nonrecurring gains",
  "Misleading: it excludes normal, recurring, cash operating expenses",
  "Misleading: it excludes stock-based compensation, a normal, recurring expense",
  "Misleading: it substitutes an individually tailored recognition method for GAAP",
  "Prohibited: it presents a non-GAAP liquidity measure on a per-share basis",
  "Undue prominence: non-GAAP measures lead and the comparable GAAP measures come later",
];
const releaseView = picker(RELEASE_VIEW);

const RETENTION_READ = [
  "Net revenue retention above 100% shows that revenue from the 520 new customers more than replaced the revenue lost from the 312 customers who left",
  "Meridell kept 87% of its starting customers, and their spending grew by more than enough to replace the revenue lost from those who left",
  "Meridell retained 108.7% of its customers, because it ended the year with more customers than it had at the start",
  "Because 13% of its starting customers left, the revenue Meridell earns from the customers it had at the start of the year must have declined",
];

const nonGaapRelease: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00062",
  title: "Non-GAAP measures: an earnings release with EBITDA, free cash flow and retention metrics",
  blueprint: "I-A-2",
  skill: "Analysis",
  reference: "/bar/business-analysis-historical/non-financial-and-non-gaap-measures",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "draft-release",
      "Draft Earnings Release",
      p("**DRAFT, for the disclosure committee: Exhibit 99.1 to Form 8-K (Item 2.02)**"),
      p("**Meridell Software Reports Record Adjusted EBITDA of $58.4 Million for Year 2**"),
      ol(
        "Meridell Software Inc. today announced results for the year ended December 31, Year 2. Adjusted EBITDA rose 24% to a record $58.4 million, adjusted revenue reached $191.5 million, and free cash flow per diluted share was $1.42.",
        "Adjusted revenue recognizes subscription fees when customers are billed, rather than over the subscription term, because management believes billings best show the momentum of the business. It equals revenue plus the $7.5 million increase in deferred revenue during Year 2.",
        "Meridell opened four regional sales offices in Year 2, after three in Year 1, and plans to open five more in Year 3. Adjusted EBITDA excludes the $2.6 million of rent and staff salaries incurred to open the Year 2 offices.",
        "Under GAAP, revenue was $184.0 million and net income was $13.7 million, or $0.57 per diluted share.",
      ),
      p("**Reconciliation of net income to Adjusted EBITDA (in thousands)**"),
      table(
        ["", "Year 2 ($)"],
        [
          ["Net income", "13,650"],
          ["Income tax expense", "4,550"],
          ["Interest expense", "2,900"],
          ["Depreciation and amortization", "14,800"],
          ["Stock-based compensation", "13,800"],
          ["Restructuring charges", "3,400"],
          ["Impairment of capitalized software", "2,700"],
          ["New sales office opening costs", "2,600"],
          ["**Adjusted EBITDA**", "**58,400**"],
        ],
        { widths: [null, 150], align: ["left", "right"] },
      ),
      p(
        "Management uses Adjusted EBITDA to evaluate operating performance and believes it helps investors compare results across periods. Free cash flow is net cash provided by operating activities less purchases of property and equipment and capitalized software development costs.",
      ),
    ),
    exhibit(
      "financial-data",
      "Financial Data",
      p("**Meridell Software Inc.**\n**Consolidated statement of operations, year ended December 31, Year 2 (in thousands)**"),
      table(
        ["", "Year 2 ($)"],
        [
          ["Subscription revenue", "171,500"],
          ["Professional services revenue", "12,500"],
          ["**Total revenue**", "**184,000**"],
          ["Cost of revenue, excluding depreciation and amortization", "41,400"],
          ["Research and development", "36,800"],
          ["Sales and marketing", "49,700"],
          ["General and administrative", "19,300"],
          ["Depreciation", "6,100"],
          ["Amortization of capitalized software", "4,900"],
          ["Amortization of acquired intangible assets", "3,800"],
          ["Restructuring charges", "3,400"],
          ["Impairment of capitalized software", "2,700"],
          ["Gain on sale of legacy product line", "(5,200)"],
          ["**Operating income**", "**21,100**"],
          ["Interest expense", "2,900"],
          ["**Income before income taxes**", "**18,200**"],
          ["Income tax expense", "4,550"],
          ["**Net income**", "**13,650**"],
        ],
        { widths: [null, 150], align: ["left", "right"] },
      ),
      p(
        "Stock-based compensation is included in research and development ($5,200), sales and marketing ($4,700), and general and administrative ($3,900). Diluted weighted-average shares outstanding were 24,000 thousand.",
      ),
      p("**Selected cash flow data, Year 2 (in thousands)**"),
      table(
        ["", "Year 2 ($)"],
        [
          ["Net cash provided by operating activities", "48,300"],
          ["Purchases of property and equipment", "(7,400)"],
          ["Capitalized software development costs", "(6,800)"],
          ["Proceeds from sale of legacy product line", "9,000"],
          ["Repurchases of common stock", "(12,000)"],
        ],
        { widths: [null, 150], align: ["left", "right"] },
      ),
      p(
        "**Credit agreement.** For its leverage covenant, Meridell's revolving credit agreement defines Adjusted EBITDA as EBITDA excluding stock-based compensation, restructuring charges, impairment charges, and gains and losses on sales of product lines. The board receives this measure each quarter.",
      ),
    ),
    exhibit(
      "customer-metrics",
      "Customer Metrics",
      p("**Meridell Software Inc.**\n**Subscription customers and annual recurring revenue (ARR), Year 2**"),
      table(
        ["", "Amount"],
        [
          ["Customers, January 1, Year 2", "2,400"],
          ["New customers added in Year 2", "520"],
          ["Customers lost in Year 2", "(312)"],
          ["Customers, December 31, Year 2", "2,608"],
          ["ARR at January 1, Year 2, all customers ($ thousands)", "168,000"],
          ["ARR at December 31, Year 2, from customers who were customers on January 1 ($ thousands)", "186,480"],
          ["ARR at December 31, Year 2, all customers ($ thousands)", "203,000"],
        ],
        { widths: [null, 150], align: ["left", "right"] },
      ),
      p(
        "**Definitions.** The customer retention rate is the number of customers at the end of the year who were also customers at the start of the year, divided by the customers at the start of the year. Net revenue retention is the year-end ARR from customers who were customers at the start of the year (counting zero for those who left), divided by the ARR of those customers at the start of the year.",
      ),
      p("Meridell had 1,140 employees at December 31, Year 2."),
    ),
    exhibit(
      "counsel-email",
      "Email from Assistant General Counsel",
      fields(
        ["From:", "Assistant General Counsel, Meridell Software Inc."],
        ["To:", "SEC reporting group"],
        ["Sent:", "January 26, Year 3"],
        ["Subject:", "Non-GAAP review of the draft release"],
      ),
      p(
        "The release will be furnished, not filed, but Regulation G applies to it, and Item 2.02 of Form 8-K also applies the Item 10(e) requirements for the reconciliation, equal or greater prominence of the GAAP measure, and the statement of why management finds the measure useful. When you review the draft, keep in mind these SEC staff positions:",
      ),
      ul(
        "A non-GAAP measure can be misleading even if no rule names the adjustment, for example if it excludes normal, recurring, cash operating expenses necessary to run the business.",
        "Adjusting for nonrecurring charges while leaving in nonrecurring gains of the same period can make a measure misleading.",
        "A measure that uses recognition or measurement methods of the company's own design in place of GAAP's can be misleading.",
        "Leading with a non-GAAP measure, in a headline or otherwise, ahead of the comparable GAAP measure gives it undue prominence.",
        "Non-GAAP liquidity measures may not be presented on a per-share basis.",
      ),
    ),
  ],
  body: [
    p(
      "Meridell Software Inc., an issuer whose shares trade on a national securities exchange, sells subscription software for field service companies and reports on a calendar-year basis. You are a senior analyst in its SEC reporting group, reviewing the draft Year 2 earnings release for the disclosure committee, using the exhibits above.",
    ),
    p(
      "**Part 1.** In column B, enter the amount of each measure in column A for Year 2. Enter dollar amounts in thousands, as whole numbers, and percentages to one decimal place (for 92.46%, enter 92.5).",
    ),
    grid("measures", [520, 300], [
      [head("Measure"), head("Year 2")],
      [
        cell("EBITDA ($ thousands)"),
        num(
          35900,
          "Net income + income tax expense + interest expense + depreciation and amortization: $13,650 + $4,550 + $2,900 + ($6,100 + $4,900 + $3,800 = $14,800) = $35,900. A measure titled EBITDA takes no other adjustments. Starting from operating income gives the same: $21,100 + $14,800.",
        ),
      ],
      [
        cell("Adjusted EBITDA as defined in the credit agreement ($ thousands)"),
        num(
          50600,
          "$35,900 + $13,800 stock-based compensation + $3,400 restructuring + $2,700 impairment - $5,200 gain on the sale of the product line = $50,600. The definition does not exclude the sales office costs, so they stay in. Leaving the gain in would give $55,800, the draft's own one-sided figure less the office costs.",
        ),
      ],
      [
        cell("Free cash flow ($ thousands)"),
        num(
          34100,
          "Under the release's definition: $48,300 - $7,400 - $6,800 = $34,100. Leaving out the capitalized software would give $40,900. The $9,000 of proceeds from the sale of the product line is not part of the definition; adding it would give $43,100.",
        ),
      ],
      [
        cell("Customer retention rate (%)"),
        num(
          87,
          "Customers at the end who were also customers at the start: 2,608 - 520 new = 2,088, which is 2,400 - 312 lost. 2,088 ÷ 2,400 = 87.0%. Dividing all 2,608 year-end customers by 2,400 would give 108.7%, which counts new customers as retained.",
          decimals(1),
        ),
      ],
      [
        cell("Net revenue retention (%)"),
        num(
          111,
          "$186,480 ÷ $168,000 = 111.0%. Only customers on hand at January 1 count; using total year-end ARR of $203,000 would add the $16,520 of ARR from new customers and give 120.8%.",
          decimals(1),
        ),
      ],
    ]),
    p(
      "**Part 2.** For each item in the draft release in column A, select in column B the conclusion that applies under Regulation G, Item 10(e) and the SEC staff positions in the email. " + ANY_TIMES,
    ),
    grid("release-items", [380, 440], [
      [head("Item in the draft release"), head("Conclusion")],
      [
        cell("Adjusted EBITDA excludes $13.8 million of stock-based compensation, with the reconciliation and management's statement of usefulness."),
        releaseView(
          "Acceptable, with the required reconciliation and statement of usefulness",
          "Excluding stock-based compensation is a common adjustment that no rule or staff position prohibits, provided the measure is reconciled to net income and its usefulness explained, as the draft does. The staff position on normal, recurring expenses concerns cash operating expenses, and stock-based compensation is settled in shares.",
        ),
      ],
      [
        cell("Adjusted EBITDA excludes $2.6 million of rent and staff salaries for opening four regional sales offices."),
        releaseView(
          "Misleading: it excludes normal, recurring, cash operating expenses",
          "Meridell opened three offices in Year 1, four in Year 2, and plans five in Year 3, so these are recurring cash costs of growing the sales force. Excluding normal, recurring, cash operating expenses needed to run the business can make the measure misleading.",
        ),
      ],
      [
        cell("Adjusted EBITDA adds back the $2.7 million impairment and $3.4 million of restructuring but keeps the $5.2 million gain on the sale of the legacy product line."),
        releaseView(
          "Misleading: it excludes nonrecurring charges but not nonrecurring gains",
          "The draft removes nonrecurring charges but leaves in a nonrecurring gain of the same year, which inflates the measure by $5.2 million. An even-handed measure would remove the gain along with the charges.",
        ),
      ],
      [
        cell("Adjusted revenue of $191.5 million recognizes subscription fees when customers are billed."),
        releaseView(
          "Misleading: it substitutes an individually tailored recognition method for GAAP",
          "GAAP recognizes subscription revenue over the subscription term. Recognizing it when billed ($184.0 million + the $7.5 million increase in deferred revenue) replaces GAAP's recognition method with one of Meridell's own design, which the staff views as misleading.",
        ),
      ],
      [
        cell("The headline and first paragraph present only non-GAAP measures; revenue and net income first appear in the fourth paragraph."),
        releaseView(
          "Undue prominence: non-GAAP measures lead and the comparable GAAP measures come later",
          "The comparable GAAP measures must be presented with equal or greater prominence. A headline that includes a non-GAAP measure but omits net income, and non-GAAP measures that precede the GAAP ones, give the non-GAAP measures undue prominence.",
        ),
      ],
      [
        cell("Free cash flow per diluted share of $1.42."),
        releaseView(
          "Prohibited: it presents a non-GAAP liquidity measure on a per-share basis",
          "Free cash flow measures liquidity, and non-GAAP liquidity measures may not be presented per share. Free cash flow itself, $34,100 thousand, may be presented with a reconciliation to net cash provided by operating activities.",
        ),
      ],
    ]),
    p("**Part 3.** Select the conclusion that the two retention measures, taken together, best support."),
    grid("retention", [300, 520], [
      [head("Question"), head("Conclusion")],
      [
        cell("What do the customer retention rate and net revenue retention show together?"),
        pick(
          RETENTION_READ,
          RETENTION_READ[1],
          "Customer retention of 87.0% means 13% of starting customers left, yet the January 1 customers' ARR, including zero for those who left, grew from $168,000 thousand to $186,480 thousand (111.0%). The customers who stayed therefore expanded enough to more than replace the lost revenue. New customers are excluded from both measures.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00063: financing an acquisition with debt or equity -------- */

const COVENANT_STATUS = [
  "Meets the leverage and coverage covenants",
  "Breaches the leverage covenant only",
  "Breaches the interest coverage covenant only",
  "Breaches the leverage and coverage covenants",
];
const covenantStatus = picker(COVENANT_STATUS);

const PLAN_CHOICE = [
  "Plan D, because it has the lower WACC and the higher EPS",
  "Plan E, because it has the lower WACC as well as the lower financial leverage",
  "Plan D, because its interest coverage of 5.19 clears the 4.00 minimum",
  "Plan E, because Plan D would breach the leverage covenant",
];

const recapitalization: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00063",
  title: "Capital structure: WACC, covenants and EPS under debt and equity financing of an acquisition",
  blueprint: "I-B-2",
  skill: "Analysis",
  reference: "/bar/business-analysis-prospective/capital-structure",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "market-data",
      "Capital Structure and Market Data",
      p("**Kingsferry Logistics Inc.**\n**Capital structure and market data, December 31, Year 2**"),
      table(
        ["Item", "Amount"],
        [
          ["6.0% senior notes, due Year 9, trading at par (face amount)", "$30,000,000"],
          ["Common shares outstanding", "4,000,000"],
          ["Market price per share", "$40.00"],
          ["Book value of stockholders' equity", "$96,000,000"],
          ["Equity beta", "1.10"],
          ["Risk-free rate", "4.0%"],
          ["Expected return on the market portfolio", "10.0%"],
          ["Income tax rate", "25%"],
          ["Year 2 EBITDA", "$20,000,000"],
          ["Year 2 depreciation and amortization", "$5,000,000"],
          ["Annual dividend per share", "$1.00"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p("Kingsferry has no other debt and no preferred stock. Its own Year 3 EBITDA and depreciation and amortization are expected to equal Year 2's."),
    ),
    exhibit(
      "proposal",
      "Financing Proposal",
      fields(
        ["From:", "Thursby Capital Partners"],
        ["To:", "Chief Financial Officer, Kingsferry Logistics Inc."],
        ["Date:", "January 6, Year 3"],
        ["Subject:", "Financing the Ebbsfleet acquisition"],
      ),
      p(
        "Kingsferry has agreed to buy Ebbsfleet Cold Storage LLC on January 31, Year 3, for $48,000,000 in cash. Ebbsfleet is expected to add $8,000,000 of EBITDA and $1,500,000 of depreciation and amortization a year. For the pro forma amounts below, treat the acquisition and its financing as completed on January 1, Year 3, so that Year 3 is a full year.",
      ),
      ol(
        "**Plan D (debt).** A $48,000,000 seven-year term loan at a fixed rate of 7.5%. With the higher leverage, we estimate that the market yield on all of Kingsferry's debt would be 7.5% and its equity beta 1.20.",
        "**Plan E (equity).** An offering of 1,200,000 common shares at $40.00 a share, net of issue costs. The market yield on Kingsferry's debt would stay 6.0%, and we estimate its equity beta at 1.06.",
      ),
      p(
        "For the cost of capital, use market-value weights, with the share price at $40.00 under either plan and the face amount of the debt as its market value. The existing notes' 6.0% coupon is fixed.",
      ),
    ),
    exhibit(
      "covenants",
      "Credit Agreement Covenants",
      p("**Kingsferry Logistics Inc.: covenants in the senior note agreement, measured on pro forma amounts for Year 3**"),
      ol(
        "**Leverage.** Total debt may not exceed 2.75 times EBITDA.",
        "**Interest coverage.** EBITDA must be at least 4.00 times interest expense.",
        "**Restricted payments.** Dividends in a year may not exceed 50% of net income.",
        "**Definition.** EBITDA is net income plus interest expense, income tax expense, and depreciation and amortization, with no other adjustments.",
      ),
    ),
  ],
  body: [
    p(
      "Kingsferry Logistics Inc., an issuer, operates refrigerated trucking and warehousing and reports on a calendar-year basis. You are a financial analyst preparing the CFO's comparison of two ways to finance the Ebbsfleet acquisition, using the exhibits above. The board will choose the plan with the lower weighted average cost of capital (WACC) among those that meet both the leverage and the interest coverage covenants.",
    ),
    p(
      "**Part 1.** Enter Kingsferry's WACC at December 31, Year 2, before the acquisition, using the capital asset pricing model for the cost of equity. Enter a percentage to two decimal places (for 8.456%, enter 8.46).",
    ),
    grid("current-wacc", [520, 300], [
      [head("Measure"), head("Amount")],
      [
        cell("WACC, December 31, Year 2 (%)"),
        num(
          9.64,
          "Cost of equity = 4.0% + 1.10 × (10.0% - 4.0%) = 10.6%. After-tax cost of debt = 6.0% × (1 - 25%) = 4.5%. Equity is 4,000,000 × $40 = $160,000,000, so WACC = ($30,000,000 × 4.5% + $160,000,000 × 10.6%) ÷ $190,000,000 = 9.64%. Using the pretax cost of debt gives 9.87%, and book-value equity weights give 9.15%.",
          decimals(2),
        ),
      ],
    ]),
    p(
      "**Part 2.** In columns B and C, enter each pro forma Year 3 measure in column A under each plan. Enter ratios and percentages to two decimal places and earnings per share in dollars and cents.",
    ),
    grid("plans", [340, 240, 240], [
      [head("Measure"), head("Plan D"), head("Plan E")],
      [
        cell("Total debt to EBITDA"),
        num(
          2.79,
          "EBITDA is $20,000,000 + $8,000,000 = $28,000,000. Debt is $30,000,000 + $48,000,000 = $78,000,000, and $78,000,000 ÷ $28,000,000 = 2.79, above the 2.75 maximum. Dividing by Kingsferry's Year 2 EBITDA alone would give 3.90.",
          decimals(2),
        ),
        num(
          1.07,
          "Debt stays $30,000,000: $30,000,000 ÷ $28,000,000 = 1.07.",
          decimals(2),
        ),
      ],
      [
        cell("EBITDA to interest expense"),
        num(
          5.19,
          "Interest expense is $30,000,000 × 6.0% + $48,000,000 × 7.5% = $1,800,000 + $3,600,000 = $5,400,000, and $28,000,000 ÷ $5,400,000 = 5.19, above the 4.00 minimum. The 7.5% market yield on the existing notes does not change their fixed coupon. Using EBIT of $21,500,000 would give 3.98.",
          decimals(2),
        ),
        num(
          15.56,
          "Interest expense stays $1,800,000: $28,000,000 ÷ $1,800,000 = 15.56.",
          decimals(2),
        ),
      ],
      [
        cell("Earnings per share ($)"),
        num(
          3.02,
          "EBIT = $28,000,000 - ($5,000,000 + $1,500,000) = $21,500,000. Net income = ($21,500,000 - $5,400,000) × 75% = $12,075,000, and $12,075,000 ÷ 4,000,000 shares = $3.02, against $2.475 for Year 2.",
          decimals(2),
        ),
        num(
          2.84,
          "Net income = ($21,500,000 - $1,800,000) × 75% = $14,775,000, over 4,000,000 + 1,200,000 = 5,200,000 shares: $2.84. Dividing by the original 4,000,000 shares would give $3.69.",
          decimals(2),
        ),
      ],
      [
        cell("WACC (%)"),
        num(
          9.37,
          "Cost of equity = 4.0% + 1.20 × 6.0% = 11.2%; after-tax cost of debt = 7.5% × 75% = 5.625%. ($78,000,000 × 5.625% + $160,000,000 × 11.2%) ÷ $238,000,000 = 9.37%. Weighting the debt at its coupons (6.92% on average) would give 9.23%, but the cost of capital uses the current market yield.",
          decimals(2),
        ),
        num(
          9.62,
          "Cost of equity = 4.0% + 1.06 × 6.0% = 10.36%. Equity is 5,200,000 × $40 = $208,000,000. ($30,000,000 × 4.5% + $208,000,000 × 10.36%) ÷ $238,000,000 = 9.62%.",
          decimals(2),
        ),
      ],
    ]),
    p("**Part 3.** For each item in column A, select the answer in column B that your analysis supports."),
    grid("conclusions", [300, 520], [
      [head("Item"), head("Answer")],
      [
        cell("Plan D and the covenants"),
        covenantStatus(
          "Breaches the leverage covenant only",
          "Debt to EBITDA of 2.79 exceeds the 2.75 maximum, while interest coverage of 5.19 exceeds the 4.00 minimum. The covenant allows debt of no more than 2.75 × $28,000,000 = $77,000,000.",
        ),
      ],
      [
        cell("Plan E and the covenants"),
        covenantStatus(
          "Meets the leverage and coverage covenants",
          "Debt to EBITDA of 1.07 is below 2.75, and coverage of 15.56 is above 4.00.",
        ),
      ],
      [
        cell("The plan that meets the board's criterion"),
        pick(
          PLAN_CHOICE,
          PLAN_CHOICE[3],
          "Plan D has the lower WACC (9.37% against 9.62%) and the higher EPS, and its coverage of 5.19 clears the minimum, but it breaches the leverage covenant, so it does not qualify under the board's criterion. Plan E is the only plan that meets both covenants, although its WACC is the higher one.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00064: make or buy with two equipment alternatives -------- */

const IRR_BAND = [
  "Below 16%",
  "Between 16% and 18%",
  "Between 18% and 20%",
  "Between 20% and 22%",
  "Above 22%",
];
const irrBand = picker(IRR_BAND);

const MAKE_DECISION = [
  "Alternative C, because its NPV at the 10% cost of capital is higher, despite a lower IRR",
  "Alternative B, because its higher IRR and shorter payback show that it creates more value",
  "Keep buying from Calvert, because both alternatives tie up capital and add volume risk",
  "Alternative B, because it has the higher NPV once allocated factory overhead is charged",
];

const makeOrBuy: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00064",
  title: "Make or buy: NPV, IRR and payback of two equipment alternatives against a supplier's price",
  blueprint: "I-B-3",
  skill: "Analysis",
  reference: "/bar/business-analysis-prospective/investment-alternatives",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "quote",
      "Supplier Quote and Volume Forecast",
      fields(
        ["From:", "Calvert Tube Works, sales department"],
        ["To:", "Purchasing manager, Larkhill Outdoor Gear Inc."],
        ["Date:", "January 5, Year 1"],
        ["Subject:", "Five-year pricing for aluminum pole sets"],
      ),
      p(
        "We will supply tent pole sets to your specifications at $8.60 per set, delivered, fixed for Years 1 through 5, for any quantity you order.",
      ),
      p("**Larkhill's forecast of pole sets needed**"),
      table(
        ["Year", "1", "2", "3", "4", "5"],
        [["Pole sets", "100,000", "120,000", "140,000", "140,000", "140,000"]],
        { align: ["left", "right", "right", "right", "right", "right"] },
      ),
    ),
    exhibit(
      "engineering",
      "Engineering Estimates",
      p("**Larkhill Outdoor Gear Inc.**\n**Making pole sets in house: two alternatives**"),
      table(
        ["", "Alternative B: bending cell", "Alternative C: automated line"],
        [
          ["Equipment cost, paid at the start of Year 1", "$800,000", "$1,700,000"],
          ["Variable cost per set (tube, labor, power)", "$5.40", "$3.00"],
          ["Additional fixed cash costs per year", "$70,000", "$140,000"],
          ["Useful life", "5 years", "5 years"],
          ["Salvage value at the end of Year 5", "$0", "$300,000"],
          ["Raw tube stock (working capital) needed at the start of Year 1", "$50,000", "$50,000"],
        ],
        { widths: [null, 190, 190], align: ["left", "right", "right"] },
      ),
      p(
        "Either alternative would use floor space in the Brackett Road plant that is now empty and has no other planned use. The cost accounting system would charge pole sets made in house with factory overhead at $0.90 per set; the plant's total overhead would not change under either alternative.",
      ),
    ),
    exhibit(
      "policy",
      "Capital Budgeting Policy",
      p("**Larkhill Outdoor Gear Inc.: assumptions for make-or-buy analyses**"),
      ol(
        "Discount after-tax cash flows at the 10% cost of capital. The income tax rate is 25%.",
        "For this analysis, take tax depreciation as straight-line over five years with no salvage value. Salvage proceeds are fully taxable.",
        "The equipment cost and the working capital are paid at the start of Year 1 (time 0). Other cash flows occur at the end of each year. Working capital is recovered at the end of Year 5, with no tax effect.",
        "Payback is measured from the total initial outlay, including working capital, assuming each year's cash flow is received evenly during the year.",
      ),
      p("**Present value of $1 received at the end of each year**"),
      table(
        ["Year", "10%", "16%", "18%", "20%", "22%"],
        [
          ["1", "0.909", "0.862", "0.847", "0.833", "0.820"],
          ["2", "0.826", "0.743", "0.718", "0.694", "0.672"],
          ["3", "0.751", "0.641", "0.609", "0.579", "0.551"],
          ["4", "0.683", "0.552", "0.516", "0.482", "0.451"],
          ["5", "0.621", "0.476", "0.437", "0.402", "0.370"],
        ],
        { align: ["left", "right", "right", "right", "right", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Larkhill Outdoor Gear Inc., a nonissuer, makes tents and reports on a calendar-year basis. It now buys its aluminum tent pole sets from Calvert Tube Works and is considering making them instead, with one of two equipment alternatives. You are a senior financial analyst comparing each alternative with continuing to buy, using the exhibits above.",
    ),
    p(
      "**Part 1.** In columns B and C, enter each amount in column A for each alternative, measured as the incremental cash flows of making the pole sets instead of buying them from Calvert. Use the present value factors in the policy. Enter cash flows and NPV in whole dollars, and payback in years to two decimal places (for 2.456 years, enter 2.46).",
    ),
    grid("alternatives", [340, 240, 240], [
      [head("Measure"), head("Alternative B"), head("Alternative C")],
      [
        cell("After-tax cash flow, Year 1 ($)"),
        num(
          227500,
          "Savings before tax: ($8.60 - $5.40) × 100,000 - $70,000 = $250,000, which is $187,500 after tax. Add the depreciation tax shield, $800,000 ÷ 5 × 25% = $40,000: $227,500. The $0.90 overhead charge is an allocation of costs that do not change, so it is left out.",
        ),
        num(
          400000,
          "($8.60 - $3.00) × 100,000 - $140,000 = $420,000; × 75% = $315,000; + $1,700,000 ÷ 5 × 25% = $85,000: $400,000.",
        ),
      ],
      [
        cell("After-tax cash flow, Year 5 ($)"),
        num(
          373500,
          "($3.20 × 140,000 - $70,000) × 75% = $283,500, + $40,000 tax shield + $50,000 working capital recovered = $373,500.",
        ),
        num(
          843000,
          "($5.60 × 140,000 - $140,000) × 75% = $483,000, + $85,000 tax shield + $50,000 working capital + salvage of $300,000 × 75% = $225,000: $843,000. Taking the salvage before tax would give $918,000.",
        ),
      ],
      [
        cell("Net present value at 10% ($)"),
        num(
          280203,
          "Cash flows are $227,500, $275,500, $323,500, $323,500 and $373,500. Their present value is $1,130,203, less the $850,000 outlay ($800,000 + $50,000) = $280,203. Charging the $0.90 overhead would give -$42,258, and leaving out the depreciation tax shield $128,603.",
        ),
        num(
          351399,
          "Cash flows are $400,000, $484,000, $568,000, $568,000 and $843,000. Their present value is $2,101,399, less the $1,750,000 outlay = $351,399. Charging the $0.90 overhead would give $28,938.",
        ),
      ],
      [
        cell("Payback period (years)"),
        num(
          3.07,
          "Cumulative cash flows reach $826,500 after three years, leaving $850,000 - $826,500 = $23,500, which is $23,500 ÷ $323,500 = 0.07 of Year 4: 3.07 years. Leaving the working capital out of the outlay would give 2.92.",
          decimals(2),
        ),
        num(
          3.52,
          "Cumulative cash flows reach $1,452,000 after three years, leaving $298,000 of the $1,750,000 outlay, and $298,000 ÷ $568,000 = 0.52: 3.52 years. Leaving the working capital out would give 3.44.",
          decimals(2),
        ),
      ],
    ]),
    p(
      "**Part 2.** Enter the price per pole set that Calvert would have to charge for Larkhill to be indifferent between buying and Alternative C, that is, the price at which Alternative C's NPV at 10% would be zero. Enter dollars and cents.",
    ),
    grid("break-even", [520, 300], [
      [head("Measure"), head("Amount ($)")],
      [
        cell("Calvert price at which Alternative C's NPV is zero"),
        num(
          7.62,
          "Each $1 off Calvert's price cuts C's after-tax savings by $0.75 a set. The present value of that is 75% × (100,000 × 0.909 + 120,000 × 0.826 + 140,000 × (0.751 + 0.683 + 0.621)) = $358,290 per $1 of price. $8.60 - $351,399 ÷ $358,290 = $8.60 - $0.98 = $7.62.",
          decimals(2),
        ),
      ],
    ]),
    p(
      "**Part 3.** For each item in column A, select in column B the answer that your analysis and the present value factors support.",
    ),
    grid("ranking", [300, 520], [
      [head("Item"), head("Answer")],
      [
        cell("Internal rate of return of Alternative B"),
        irrBand(
          "Between 20% and 22%",
          "B's NPV is $24,085 at 20% and -$15,972 at 22% with the policy's factors, so the rate that makes NPV zero lies between them (about 21.2%).",
        ),
      ],
      [
        cell("Internal rate of return of Alternative C"),
        irrBand(
          "Between 16% and 18%",
          "C's NPV is $33,304 at 16% and -$56,297 at 18%, so its IRR lies between 16% and 18% (about 16.7%). C's IRR is lower than B's even though its NPV is higher.",
        ),
      ],
      [
        cell("The alternative Larkhill should choose"),
        pick(
          MAKE_DECISION,
          MAKE_DECISION[0],
          "Both alternatives beat buying, and they are mutually exclusive, so Larkhill should choose the one that adds more value at its cost of capital: C, with $351,399 against $280,203. B's higher IRR and shorter payback do not change the ranking, because IRR assumes reinvestment at the IRR and payback ignores later cash flows. With the overhead charged, B's NPV would be negative and C's still positive.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00065: goodwill and trade name impairment in three units --- */

const IMPAIRMENT_ACCOUNTS = [
  "Accumulated amortization",
  "Amortization expense",
  "Customer relationships",
  "Goodwill",
  "Impairment loss",
  "Other comprehensive income",
  "Recovery of impairment loss",
  "Retained earnings",
  "Trade name",
];

const goodwillUnits: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00065",
  title: "Goodwill impairment: three reporting units and an indefinite-lived trade name tested first",
  blueprint: "II-A",
  skill: "Application",
  reference: "/bar/technical-accounting-assets-and-revenue/indefinite-lived-intangible-assets",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "carrying-amounts",
      "Reporting Unit Carrying Amounts",
      p("**Morven Media Group Inc.**\n**Carrying amounts by reporting unit, December 31, Year 2, before the Year 2 impairment tests**"),
      table(
        ["", "Publishing ($)", "Events ($)", "Digital ($)", "Total ($)"],
        [
          ["Net assets other than goodwill and the trade name", "30,200,000", "17,400,000", "24,500,000", "72,100,000"],
          ["Morven Weekly trade name", "4,800,000", "0", "0", "4,800,000"],
          ["Goodwill", "9,000,000", "3,600,000", "6,200,000", "18,800,000"],
          ["**Carrying amount of the reporting unit**", "**44,000,000**", "**21,000,000**", "**30,700,000**", "**95,700,000**"],
        ],
        { widths: [null, 120, 120, 120, 120], align: ["left", "right", "right", "right", "right"] },
      ),
      p(
        "The long-lived assets of each reporting unit were tested for recoverability at December 31, Year 2, and none was impaired. There were no impairments in earlier years.",
      ),
    ),
    exhibit(
      "valuation",
      "Valuation Report Summary",
      fields(
        ["From:", "Varley Valuation Advisors"],
        ["To:", "Controller, Morven Media Group Inc."],
        ["Date:", "January 22, Year 3"],
        ["Subject:", "Fair value measurements at December 31, Year 2"],
      ),
      table(
        ["Item", "Fair value ($)", "Approach"],
        [
          ["Publishing reporting unit", "40,600,000", "Income approach"],
          ["Events reporting unit", "15,900,000", "Income approach"],
          ["Digital reporting unit", "33,800,000", "Income and market approaches"],
          ["Morven Weekly trade name", "3,500,000", "Relief-from-royalty method"],
        ],
        { widths: [null, 160, 220], align: ["left", "right", "left"] },
      ),
      p(
        "Morven's market capitalization at December 31, Year 2, was 6,000,000 shares × $13.50 = $81,000,000. The reporting units' fair values total $90,300,000, an implied control premium of about 11.5%, which we consider reasonable for Morven's industry.",
      ),
    ),
    exhibit(
      "controller-memo",
      "Controller's Memo",
      fields(
        ["To:", "Audit committee"],
        ["From:", "Controller"],
        ["Date:", "January 29, Year 3"],
        ["Subject:", "Year 2 impairment testing"],
      ),
      ol(
        "Morven is a public business entity and tests goodwill and its indefinite-lived trade name each December 31. It has not adopted any private company alternative.",
        "The Morven Weekly trade name is used only by the Publishing reporting unit. Its renewals are routine, and we expect to use it indefinitely, so it is not amortized.",
        "The qualitative assessments for Publishing, Events and the trade name pointed to likely impairment after print advertising fell 18% and two trade shows were cancelled, so we went straight to quantitative tests. For Digital, we chose to skip the qualitative assessment and test it quantitatively.",
        "None of the goodwill is deductible for tax purposes. Ignore income taxes in these tests.",
      ),
    ),
  ],
  body: [
    p(
      "Morven Media Group Inc., a public business entity, publishes magazines, runs trade shows and operates websites, and reports on a calendar-year basis. You are a senior accountant preparing the Year 2 impairment entries, using the exhibits above.",
    ),
    p(
      "**Part 1.** In column B, enter each amount in column A for Year 2. Enter whole numbers. If an amount is zero, enter a zero.",
    ),
    grid("losses", [520, 300], [
      [head("Amount"), head("Amount ($)")],
      [
        cell("Impairment loss on the Morven Weekly trade name"),
        num(
          1300000,
          "An indefinite-lived intangible asset is tested on its own, by comparing its fair value with its carrying amount: $4,800,000 - $3,500,000 = $1,300,000. It is tested before the goodwill of the reporting unit that holds it.",
        ),
      ],
      [
        cell("Goodwill impairment loss of the Publishing reporting unit"),
        num(
          2100000,
          "After the trade name loss, Publishing's carrying amount is $44,000,000 - $1,300,000 = $42,700,000, which exceeds its $40,600,000 fair value by $2,100,000. That is less than its $9,000,000 of goodwill, so the loss is $2,100,000. Testing goodwill first, at $44,000,000, would give $3,400,000.",
        ),
      ],
      [
        cell("Goodwill impairment loss of the Events reporting unit"),
        num(
          3600000,
          "The carrying amount of $21,000,000 exceeds the $15,900,000 fair value by $5,100,000, but the loss is limited to the unit's goodwill of $3,600,000. The rest of the shortfall is not charged to its other assets, which were found recoverable.",
        ),
      ],
      [
        cell("Total impairment losses reported in Year 2 net income"),
        num(
          7000000,
          "$1,300,000 trade name + $2,100,000 Publishing goodwill + $3,600,000 Events goodwill = $7,000,000. Digital's fair value of $33,800,000 is above its $30,700,000 carrying amount, so it has no loss. The market capitalization is a check on the fair values, not a separate test.",
        ),
      ],
      [
        cell("Goodwill reported at December 31, Year 2"),
        num(
          13100000,
          "$18,800,000 - $2,100,000 - $3,600,000 = $13,100,000. Goodwill impairment losses are not reversed in later years.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Prepare the journal entries described below, using the accounts on the list. If no entry is required, check the No Entry Required box above the table.",
    ),
    ul(...JOURNAL_STEPS),
    p("**1.** Prepare the entry to record the result of the December 31, Year 2, test of the Morven Weekly trade name."),
    journal(
      "trade-name",
      IMPAIRMENT_ACCOUNTS,
      [dr("Impairment loss", 1300000), cr("Trade name", 1300000)],
      [
        "The $4,800,000 carrying amount exceeds the $3,500,000 fair value by $1,300,000, which is charged to income and credited directly to the trade name. Its new cost basis is $3,500,000.",
        "The trade name is not amortized, so no amortization accounts are involved, and the loss does not go to other comprehensive income.",
      ],
    ),
    p("**2.** Prepare the entry to record the result of the December 31, Year 2, goodwill test of the Publishing reporting unit."),
    journal(
      "publishing-goodwill",
      IMPAIRMENT_ACCOUNTS,
      [dr("Impairment loss", 2100000), cr("Goodwill", 2100000)],
      [
        "The trade name loss is recognized first, reducing Publishing's carrying amount to $42,700,000. The excess over the $40,600,000 fair value, $2,100,000, is the goodwill impairment loss.",
        "The loss is credited directly to goodwill, which falls to $9,000,000 - $2,100,000 = $6,900,000 for Publishing.",
      ],
    ),
    p("**3.** Prepare the entry, if any, to record the result of the December 31, Year 2, goodwill test of the Digital reporting unit."),
    journal("digital-goodwill", IMPAIRMENT_ACCOUNTS, "none", [
      "Digital's fair value of $33,800,000 exceeds its carrying amount of $30,700,000, so its goodwill is not impaired and no entry is required.",
      "Goodwill is not written up to fair value, and the cushion in Digital cannot absorb the losses of Publishing or Events, because each reporting unit is tested separately.",
    ]),
  ],
};

/* ---- TBS-BAR-00066: software for sale and an internal-use system -------- */

const SOFTWARE_ACCOUNTS = [
  "Accounts payable",
  "Amortization expense",
  "Capitalized software development costs",
  "Cash",
  "Construction in progress",
  "Internal-use software",
  "Inventory",
  "Loss on write-down of software",
  "Selling expense",
  "Software project expense",
];

const softwareCosts: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00066",
  title: "Software costs: amortization and net realizable value of a product for sale, and a two-module internal-use system",
  blueprint: "II-B",
  skill: "Application",
  reference: "/bar/technical-accounting-assets-and-revenue/internally-developed-software",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "product-log",
      "Product Development Log",
      p("**Oxlade Systems Inc.**\n**Fairholt Route Planner: development costs, Year 1**"),
      table(
        ["Period", "Activity", "Cost ($)"],
        [
          ["January-February", "Product planning and design specifications", "130,000"],
          ["March-May", "Coding and testing of the working model", "240,000"],
          ["June-October", "Coding of the remaining features", "410,000"],
          ["November", "Testing of the completed program", "95,000"],
          ["December", "Documentation and training materials for the product master", "45,000"],
          ["December", "Launch advertising campaign", "60,000"],
        ],
        { widths: [150, null, 120], align: ["left", "left", "right"] },
      ),
      p(
        "Oxlade's development process does not include a detailed program design, so it establishes technological feasibility on completion of a working model. The Fairholt working model was completed and tested on May 31, Year 1. The product master was completed on December 31, Year 1, and the product was released to customers on January 1, Year 2.",
      ),
    ),
    exhibit(
      "estimates",
      "Fairholt Revenue and Estimates",
      p("**Oxlade Systems Inc.**\n**Fairholt Route Planner: gross revenues and estimates**"),
      table(
        ["Item", "Amount"],
        [
          ["Estimated economic life from release", "4 years"],
          ["Total gross revenue estimated at release, for the 4 years", "$2,400,000"],
          ["Year 2 gross revenue (estimates unchanged at December 31, Year 2)", "$480,000"],
          ["Year 3 gross revenue", "$540,000"],
          ["Revised estimate at December 31, Year 3, of gross revenue after Year 3", "$360,000"],
          ["Estimated costs after Year 3 of maintenance and customer support owed to customers", "$150,000"],
          ["Estimated selling and distribution costs after Year 3", "$60,000"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p("A competitor's free product caused the Year 3 revision. The remaining economic life is still two years."),
    ),
    exhibit(
      "warehouse-project",
      "Warehouse System Project Costs",
      p("**Oxlade Systems Inc.**\n**Warehouse management system for Oxlade's own use: costs paid in cash in Year 2**"),
      table(
        ["Cost", "Amount ($)"],
        [
          ["Evaluating alternative systems and selecting a vendor (January-February)", "70,000"],
          ["Consultants' fees for designing, coding and testing the Receiving module", "330,000"],
          ["Consultants' fees for designing, coding and testing the Slotting module", "210,000"],
          ["Payroll of Oxlade staff coding and testing the Receiving module", "96,000"],
          ["Payroll of Oxlade staff coding and testing the Slotting module", "72,000"],
          ["Software bought to convert old warehouse data for the Receiving module", "24,000"],
          ["Staff time spent cleansing and converting old data", "31,000"],
          ["IT department overhead allocated to the project", "38,000"],
          ["Training warehouse employees", "27,000"],
          ["Maintenance after the modules went into service", "14,000"],
          ["**Total**", "**912,000**"],
        ],
        { widths: [null, 140], align: ["left", "right"] },
      ),
      p(
        "Management approved and committed funding for the project on March 1, Year 2, after the vendor was selected. The Slotting module finished its testing on April 1, Year 2, but it can work only with data from the Receiving module. The Receiving module, which works on its own, finished its testing and was ready for use on July 1, Year 2. Oxlade amortizes internal-use software on a straight-line basis over five years, with no residual value, and has not early adopted ASU 2025-06.",
      ),
    ),
  ],
  body: [
    p(
      "Oxlade Systems Inc., a nonissuer, develops logistics software for sale and reports on a calendar-year basis. You are a senior accountant preparing the software entries for the Year 2 and Year 3 financial statements, using the exhibits above.",
    ),
    p(
      "**Part 1.** In column B, enter each amount in column A for the Fairholt Route Planner. Enter whole numbers.",
    ),
    grid("fairholt", [560, 260], [
      [head("Amount"), head("Amount ($)")],
      [
        cell("Research and development expense for Fairholt, Year 1"),
        num(
          370000,
          "Costs until technological feasibility, which a working model establishes, are R&D: $130,000 of planning and design + $240,000 for the working model = $370,000. The $60,000 of launch advertising is a selling expense, not R&D.",
        ),
      ],
      [
        cell("Capitalized software development costs, December 31, Year 1"),
        num(
          550000,
          "Costs after technological feasibility until the product is available for release are capitalized, including the documentation and training materials that are part of the product master: $410,000 + $95,000 + $45,000 = $550,000.",
        ),
      ],
      [
        cell("Amortization expense, Year 2"),
        num(
          137500,
          "The greater of the revenue ratio, $550,000 × $480,000 ÷ $2,400,000 = $110,000, and straight-line over four years, $550,000 ÷ 4 = $137,500. Using the revenue ratio alone would give $110,000.",
        ),
      ],
      [
        cell("Amortization expense, Year 3"),
        num(
          247500,
          "The unamortized cost is $550,000 - $137,500 = $412,500. Revenue ratio with the revised estimate: $412,500 × $540,000 ÷ ($540,000 + $360,000) = $247,500. Straight-line over the three remaining years: $137,500. The greater is $247,500.",
        ),
      ],
      [
        cell("Carrying amount of Fairholt, December 31, Year 3"),
        num(
          150000,
          "Unamortized cost after Year 3 amortization is $412,500 - $247,500 = $165,000. Net realizable value is $360,000 - $150,000 - $60,000 = $150,000, so the cost is written down by $15,000, to $150,000. The write-down is not reversed later.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Enter the amortization of the warehouse management system for Year 2. Enter a whole number.",
    ),
    grid("warehouse", [560, 260], [
      [head("Amount"), head("Amount ($)")],
      [
        cell("Amortization of internal-use software, Year 2"),
        num(
          73200,
          "Capitalized: Receiving $330,000 + $96,000 + $24,000 = $450,000; Slotting $210,000 + $72,000 = $282,000. Slotting depends entirely on Receiving, so both are amortized from July 1: $732,000 ÷ 5 × 6/12 = $73,200. Starting Slotting on April 1 would give $87,300.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Prepare the journal entries described below, using the accounts on the list. Charge every cost that is expensed for the warehouse system to Software project expense.",
    ),
    ul(...JOURNAL_STEPS),
    p("**1.** Prepare the entry to record the result of the net realizable value test of Fairholt at December 31, Year 3, after the Year 3 amortization has been recorded."),
    journal(
      "fairholt-nrv",
      SOFTWARE_ACCOUNTS,
      [dr("Loss on write-down of software", 15000), cr("Capitalized software development costs", 15000)],
      [
        "Unamortized cost of $165,000 exceeds net realizable value of $150,000 (future gross revenue of $360,000 less $150,000 of support and $60,000 of selling and distribution costs), so $15,000 is written off.",
        "The reduced amount, $150,000, becomes the new cost basis for amortization in Years 4 and 5.",
      ],
    ),
    p("**2.** Prepare a single entry to record all of the Year 2 costs of the warehouse management system."),
    journal(
      "warehouse-costs",
      SOFTWARE_ACCOUNTS,
      [dr("Internal-use software", 732000), dr("Software project expense", 180000), cr("Cash", 912000)],
      [
        "Capitalized in the application development stage: consultants' fees ($330,000 + $210,000), direct payroll ($96,000 + $72,000), and the data conversion software ($24,000), $732,000 in all.",
        "Expensed: the preliminary stage ($70,000), manual data conversion ($31,000), overhead ($38,000), training ($27,000) and post-implementation maintenance ($14,000), $180,000 in all. Both modules were ready for use by December 31, so the cost is internal-use software, not construction in progress.",
      ],
    ),
  ],
};

/* ---- TBS-BAR-00067: liability SARs and equity RSUs with forfeitures ---- */

const AWARD_CLASS = [
  "Equity, measured once at grant-date fair value",
  "Equity until exercise, then a liability",
  "Liability, remeasured at fair value",
  "Liability, remeasured at intrinsic value",
  "Liability until vesting, then equity",
];
const awardClass = picker(AWARD_CLASS);

const AWARD_ACCOUNTS = [
  "Additional paid-in capital",
  "Additional paid-in capital, RSUs",
  "Cash",
  "Common stock",
  "Compensation expense",
  "Deferred compensation",
  "Gain on remeasurement of SARs",
  "Retained earnings",
  "SAR liability",
  "Treasury stock",
];

const sarsAndRsus: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00067",
  title: "Stock compensation: cash-settled SARs with estimated forfeitures and RSUs that vest in shares",
  blueprint: "II-D",
  skill: "Application",
  reference: "/bar/technical-accounting-assets-and-revenue/stock-compensation",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "award-terms",
      "Award Terms",
      p("**Veltrin Medical Devices Inc.**\n**Awards granted January 1, Year 1**"),
      ol(
        "**Manager SARs.** 50,000 stock appreciation rights, 400 to each of 125 managers, with a base price of $40, the share price on the grant date. They cliff-vest on December 31, Year 2, for managers still employed then, and may be exercised through December 31, Year 6. On exercise, Veltrin pays the holder in cash the excess of the share price over $40.",
        "**Executive RSUs.** 18,000 restricted stock units, 3,000 to each of six executives, each settled in one share of common stock ($0.10 par value) on December 31, Year 3, for executives still employed then. The share price on the grant date was $40. Veltrin may withhold shares on vesting to cover the executives' taxes, up to the maximum statutory rate in their jurisdictions.",
        "**Director SARs.** 12,000 stock appreciation rights to the six outside directors for their board service, with a base price of $40. Veltrin may settle them in cash or in shares, at its option. It has always settled director SARs in shares, has never paid cash for them, and intends to keep settling them in shares.",
      ),
      p(
        "Veltrin's accounting policy, applied to all its awards, is to estimate the number of awards expected to be forfeited and revise the estimate when information changes. Compensation cost of the RSUs is credited to Additional paid-in capital, RSUs, during the vesting period.",
      ),
    ),
    exhibit(
      "valuation",
      "Fair Values and Forfeiture Estimates",
      p("**Veltrin Medical Devices Inc.**"),
      table(
        ["Date", "Share price ($)", "Fair value per manager SAR ($)"],
        [
          ["January 1, Year 1 (grant date)", "40.00", "6.00"],
          ["December 31, Year 1", "45.00", "7.20"],
          ["December 31, Year 2", "49.00", "10.50"],
          ["December 31, Year 3", "53.00", "14.00"],
        ],
        { widths: [null, 150, 220], align: ["left", "right", "right"] },
      ),
      table(
        ["Award", "Forfeitures expected at grant", "Revised estimate", "Awards that vested"],
        [
          ["Manager SARs", "6%", "10%, at December 31, Year 1", "45,400 on December 31, Year 2"],
          ["Executive RSUs", "5%", "10%, at December 31, Year 2", "16,000 on December 31, Year 3"],
        ],
        { widths: [130, 160, 200, null], align: ["left", "right", "left", "left"] },
      ),
    ),
    exhibit(
      "year-3",
      "Year 3 Activity",
      p("**Veltrin Medical Devices Inc.: notes from the payroll and equity records, Year 3**"),
      ul(
        "Managers exercised 15,000 vested SARs on December 31, Year 3, when the share price was $53. Veltrin paid them in cash that day. 30,400 manager SARs remained outstanding.",
        "The 16,000 RSUs that vested on December 31, Year 3, were settled that day. The executives paid their withholding taxes in cash, so Veltrin withheld no shares and issued 16,000 new shares.",
        "No director SARs have been exercised.",
      ),
    ),
  ],
  body: [
    p(
      "Veltrin Medical Devices Inc., a public business entity, reports on a calendar-year basis. You are a senior accountant preparing the stock compensation amounts for Years 1 through 3, using the exhibits above. Ignore income taxes.",
    ),
    p(
      "**Part 1.** For each award in column A, select in column B how Veltrin should classify and measure it. " + ANY_TIMES,
    ),
    grid("classification", [400, 420], [
      [head("Award"), head("Classification and measurement")],
      [
        cell("Manager SARs"),
        awardClass(
          "Liability, remeasured at fair value",
          "The SARs can be settled only in cash, so Veltrin has an obligation to transfer assets: they are a liability award, remeasured at each reporting date until settlement. As a public business entity, Veltrin must use fair value; only a nonpublic entity may elect intrinsic value.",
        ),
      ],
      [
        cell("Executive RSUs"),
        awardClass(
          "Equity, measured once at grant-date fair value",
          "The RSUs settle in shares. Withholding shares to cover taxes does not make an award a liability as long as the amount withheld does not exceed the maximum statutory rate in the employees' jurisdictions, which is Veltrin's limit. An equity award is measured at grant-date fair value and not remeasured.",
        ),
      ],
      [
        cell("Director SARs"),
        awardClass(
          "Equity, measured once at grant-date fair value",
          "Veltrin chooses the form of settlement and has always settled in shares, with no practice of paying cash, so it has no substantive liability. Awards to directors for board service are accounted for like employee awards, so these are measured at grant-date fair value.",
        ),
      ],
    ]),
    p(
      "**Part 2.** In column B, enter each amount in column A. Enter whole numbers.",
    ),
    grid("amounts", [540, 280], [
      [head("Amount"), head("Amount ($)")],
      [
        cell("SAR liability for the manager SARs, December 31, Year 1"),
        num(
          162000,
          "A liability award is measured at its current fair value, for the awards expected to vest, times the share of the service period completed: 50,000 × 90% × $7.20 × 1/2 = $162,000. The 6% estimate at grant had been revised to 10% by December 31, Year 1, and the grant-date fair value of $6.00 is not used.",
        ),
      ],
      [
        cell("SAR liability for the manager SARs, December 31, Year 2"),
        num(
          476700,
          "Service is complete, so the liability is the full fair value of the SARs that actually vested: 45,400 × $10.50 = $476,700. Year 2 expense is $476,700 - $162,000 = $314,700.",
        ),
      ],
      [
        cell("SAR liability for the manager SARs, December 31, Year 3"),
        num(
          425600,
          "Vested SARs stay a liability, remeasured at fair value, until they are settled: 30,400 × $14.00 = $425,600. Using the intrinsic value, 30,400 × ($53 - $40), would give $395,200, but a public entity measures the liability at fair value.",
        ),
      ],
      [
        cell("Compensation expense for the manager SARs, Year 3"),
        num(
          143900,
          "Cash paid on exercise, 15,000 × ($53 - $40) = $195,000, plus the ending liability of $425,600, less the beginning liability of $476,700 = $143,900. Changes in the fair value of a vested liability award are still compensation cost.",
        ),
      ],
      [
        cell("Compensation expense for the executive RSUs, Year 2"),
        num(
          204000,
          "Year 1: 18,000 × 95% × $40 × 1/3 = $228,000. With the estimate revised to 10%, the cumulative cost at the end of Year 2 is 18,000 × 90% × $40 × 2/3 = $432,000, so Year 2 expense is $432,000 - $228,000 = $204,000. The RSUs are measured once, at the $40 grant-date fair value.",
        ),
      ],
      [
        cell("Compensation expense for the executive RSUs, Year 3"),
        num(
          208000,
          "Total cost is based on the awards that actually vested: 16,000 × $40 = $640,000, less the $432,000 recognized through Year 2 = $208,000.",
        ),
      ],
    ]),
    p("**Part 3.** Prepare the journal entries described below, using the accounts on the list."),
    ul(...JOURNAL_STEPS),
    p(
      "**1.** Prepare the entry to record the cash paid to managers who exercised SARs on December 31, Year 3. Assume that Veltrin has already remeasured the SAR liability at that date.",
    ),
    journal(
      "sar-exercise",
      AWARD_ACCOUNTS,
      [dr("SAR liability", 195000), cr("Cash", 195000)],
      [
        "Veltrin pays the intrinsic value of the SARs exercised: 15,000 × ($53 - $40) = $195,000. After the remeasurement, the liability for those SARs equals the cash paid, so the payment only settles the liability.",
        "No shares are issued, so the equity accounts are not affected.",
      ],
    ),
    p("**2.** Prepare the entry to record the settlement of the vested RSUs on December 31, Year 3. Assume that the Year 3 compensation expense has already been recorded."),
    journal(
      "rsu-vesting",
      AWARD_ACCOUNTS,
      [dr("Additional paid-in capital, RSUs", 640000), cr("Common stock", 1600), cr("Additional paid-in capital", 638400)],
      [
        "Additional paid-in capital, RSUs, holds the $640,000 of cost recognized over three years (16,000 × $40). On settlement it is transferred to the shares issued.",
        "Common stock is credited at par, 16,000 × $0.10 = $1,600, and the rest, $638,400, goes to Additional paid-in capital. The share price at vesting ($53) does not change the amounts.",
      ],
    ),
  ],
};

/* ---- TBS-BAR-00068: identifying and measuring R&D costs ----------------- */

const RD_TREATMENT = [
  "Asset; R&D expense as the work is performed",
  "Capitalize as an indefinite-lived intangible asset",
  "Capitalize; depreciate over its useful life as R&D expense",
  "Expense, but not as research and development",
  "Liability; the related costs remain R&D expense",
  "Research and development expense in Year 2",
  "Revenue as the funded research is performed",
];
const rdTreatment = picker(RD_TREATMENT);

const researchCosts: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00068",
  title: "Research and development: equipment, contract research, an asset acquisition with IPR&D, and related-party funding",
  blueprint: "II-E",
  skill: "Application",
  reference: "/bar/technical-accounting-assets-and-revenue/research-and-development-costs",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "cost-summary",
      "Seed Coating Program Costs",
      p("**Solvane Agritech Inc.**\n**Drought-tolerant seed coating program: costs, Year 2**"),
      table(
        ["Cost", "Amount ($)"],
        [
          ["Salaries of the scientists and technicians working on the coatings", "1,180,000"],
          ["Growth chambers bought April 1 (five-year life, no salvage value)", "600,000"],
          ["Test rig built for the first coating, with no use after this project", "210,000"],
          ["Laboratory materials bought", "340,000"],
          ["Laboratory building costs, used only for research", "150,000"],
          ["General corporate overhead allocated to the program", "95,000"],
          ["Engineering follow-through in the first months of commercial production of the first coating", "130,000"],
          ["Market testing of the first coating with growers", "70,000"],
          ["Legal fees for patent applications on the coatings", "45,000"],
        ],
        { widths: [null, 140], align: ["left", "right"] },
      ),
      p(
        "Of the laboratory materials, $255,000 was used in Year 2; the rest is on hand and will be used in other research projects. The growth chambers will be used in this program and in future research projects. Solvane depreciates equipment on a straight-line basis by month of use.",
      ),
    ),
    exhibit(
      "agreements",
      "Agreements",
      p("**Solvane Agritech Inc.: summary of agreements, Year 2**"),
      ol(
        "**Ulverston Field Trials LLC.** On September 1, Solvane paid Ulverston a nonrefundable advance of $480,000 to run field trials of the coatings on Solvane's behalf. Ulverston's progress reports show $160,000 of the trials performed by December 31.",
        "**Ostlin BioSciences Inc.** On July 1, Solvane bought a seed-coating research project in progress and laboratory equipment from Ostlin for $1,150,000 in cash, and paid $50,000 of legal fees to complete the purchase. No employees or processes came with them, and Solvane concluded that the assets are not a business. Their fair values were: equipment $300,000 (four-year life, no salvage value, usable in many projects) and the research project $1,200,000 (no alternative future use). Solvane has used the equipment in the seed coating program since July 1.",
        "**Zennor Growers Fund LP.** On February 1, Zennor paid Solvane $1,000,000 to fund the coatings program. Under the agreement, Solvane repays Zennor only if a coating is sold commercially. Zennor is controlled by Solvane's chief executive officer.",
      ),
    ),
  ],
  body: [
    p(
      "Solvane Agritech Inc., a nonissuer, develops crop treatments and reports on a calendar-year basis. You are a senior accountant determining the research and development (R&D) costs of its seed coating program for Year 2, using the exhibits above.",
    ),
    p(
      "**Part 1.** For each item in column A, select in column B how Solvane should account for it in Year 2. " + ANY_TIMES,
    ),
    grid("treatment", [380, 440], [
      [head("Item"), head("Accounting")],
      [
        cell("Growth chambers"),
        rdTreatment(
          "Capitalize; depreciate over its useful life as R&D expense",
          "Equipment acquired for R&D that has alternative future uses, here future research projects, is capitalized. Its depreciation while used in R&D is R&D expense.",
        ),
      ],
      [
        cell("Test rig for the first coating"),
        rdTreatment(
          "Research and development expense in Year 2",
          "Equipment built for a single project with no alternative future use is R&D expense when incurred, $210,000.",
        ),
      ],
      [
        cell("Advance to Ulverston Field Trials"),
        rdTreatment(
          "Asset; R&D expense as the work is performed",
          "Nonrefundable advance payments for R&D services to be performed later are deferred and expensed as the services are performed: $160,000 of expense and a $320,000 asset at December 31.",
        ),
      ],
      [
        cell("Research project in progress bought from Ostlin"),
        rdTreatment(
          "Research and development expense in Year 2",
          "In-process R&D bought in an asset acquisition, not a business combination, is expensed at acquisition unless it has an alternative future use. Only in a business combination is it capitalized as an indefinite-lived intangible asset until the project is completed or abandoned.",
        ),
      ],
      [
        cell("Zennor's $1,000,000 of funding"),
        rdTreatment(
          "Liability; the related costs remain R&D expense",
          "Repayment depends on the program's success, but a significant related-party relationship (Zennor is controlled by the CEO) creates a presumption that Solvane will repay. Solvane records a liability and keeps charging its costs to R&D expense; the funding is not revenue from R&D performed for others and does not reduce R&D.",
        ),
      ],
      [
        cell("Market testing with growers"),
        rdTreatment(
          "Expense, but not as research and development",
          "Market research and market testing are excluded from R&D, as are engineering follow-through in early commercial production and legal work on patent applications. They are other expenses of the period.",
        ),
      ],
    ]),
    p("**Part 2.** In column B, enter each amount in column A. Enter whole numbers."),
    grid("amounts", [540, 280], [
      [head("Amount"), head("Amount ($)")],
      [
        cell("In-process R&D from the Ostlin purchase, expensed in Year 2"),
        num(
          960000,
          "The cost of the assets, $1,150,000 + $50,000 of legal fees = $1,200,000, is allocated by relative fair value: $1,200,000 × $1,200,000 ÷ ($300,000 + $1,200,000) = $960,000. Expensing the $1,200,000 fair value would ignore that the cost, not fair value, is allocated in an asset acquisition.",
        ),
      ],
      [
        cell("Carrying amount of the equipment bought from Ostlin, December 31, Year 2"),
        num(
          210000,
          "The equipment's share of the cost is $1,200,000 × $300,000 ÷ $1,500,000 = $240,000. Six months of depreciation: $240,000 ÷ 4 × 6/12 = $30,000, leaving $210,000.",
        ),
      ],
      [
        cell("Advance to Ulverston reported as an asset, December 31, Year 2"),
        num(
          320000,
          "$480,000 advanced - $160,000 of trials performed = $320,000.",
        ),
      ],
      [
        cell("Total R&D expense of the seed coating program, Year 2"),
        num(
          3035000,
          "Salaries $1,180,000 + chamber depreciation $600,000 ÷ 5 × 9/12 = $90,000 + test rig $210,000 + materials used $255,000 + laboratory building costs $150,000 + Ulverston trials performed $160,000 + Ostlin in-process R&D $960,000 + Ostlin equipment depreciation $30,000 = $3,035,000. General overhead, engineering follow-through, market testing and patent fees are excluded, and Zennor's funding does not reduce R&D. Expensing the chambers in full would give $3,545,000.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00069: business combination achieved in stages ------------- */

const AFTER_ACQUISITION = [
  "Charge or credit to earnings of the period",
  "Add to the consideration transferred and to goodwill",
  "Measurement period adjustment: revise the acquisition-date amounts and goodwill",
  "No entry: contingent consideration is not remeasured",
  "Recognize in other comprehensive income",
  "Reduce additional paid-in capital",
];
const afterAcquisition = picker(AFTER_ACQUISITION);

const COMBINATION_ACCOUNTS = [
  "Additional paid-in capital",
  "Contingent consideration liability",
  "Customer relationships",
  "Developed technology",
  "Equity in earnings of Ambrell",
  "Gain on remeasurement of investment",
  "Goodwill",
  "Investment in Ambrell",
  "Litigation liability",
  "Noncontrolling interest",
  "Other comprehensive income",
  "Retained earnings",
];

const stepAcquisition: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00069",
  title: "Business combinations: a step acquisition with contingent consideration, NCI and measurement period adjustments",
  blueprint: "II-F",
  skill: "Application",
  reference: "/bar/technical-accounting-combinations-and-reporting/business-combinations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "terms",
      "Acquisition Terms",
      p("**Wexmoor Industries Inc.: acquisition of control of Ambrell Precision Components Inc., March 1, Year 2**"),
      ol(
        "**Previous holding.** Ambrell has 1,000,000 common shares outstanding. Wexmoor bought 250,000 of them in Year 1 and has accounted for them by the equity method. Their carrying amount on March 1, Year 2, was $7,400,000.",
        "**Purchase.** On March 1, Year 2, Wexmoor bought another 550,000 shares from Ambrell's founding family at $42 a share, paying $13,300,000 in cash and issuing 140,000 Wexmoor common shares ($1 par value, fair value $70 a share).",
        "**Earn-out.** Wexmoor will pay the family up to $3,000,000 more in cash if Ambrell's Year 3 EBITDA exceeds $9,000,000. Its fair value on March 1, Year 2, was $1,100,000.",
        "**Market price.** Ambrell's shares trade on a national exchange. Their closing price on March 1, Year 2, was $36, which Wexmoor uses to measure the fair value of the shares it did not buy that day. The $42 paid to the family includes a premium for control.",
        "**Costs.** Wexmoor paid $420,000 of legal and advisory fees for the acquisition and $60,000 to register the shares it issued.",
      ),
    ),
    exhibit(
      "allocation",
      "Provisional Purchase Price Allocation",
      p("**Ambrell Precision Components Inc.**\n**Identifiable assets acquired and liabilities assumed, at fair value, March 1, Year 2 (provisional)**"),
      table(
        ["Item", "Fair value ($)"],
        [
          ["Cash and receivables", "5,200,000"],
          ["Inventories", "7,300,000"],
          ["Property, plant and equipment", "21,600,000"],
          ["Customer relationships", "6,400,000"],
          ["Developed technology (provisional)", "3,500,000"],
          ["Current liabilities", "(4,600,000)"],
          ["Long-term debt", "(9,400,000)"],
          ["**Identifiable net assets**", "**30,000,000**"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p("The carrying amount of Ambrell's net assets in its own records on March 1, Year 2, was $13,750,000."),
    ),
    exhibit(
      "controller-notes",
      "Controller's Notes",
      fields(
        ["To:", "Chief Financial Officer, Wexmoor Industries Inc."],
        ["From:", "Controller"],
        ["Date:", "January 15, Year 3"],
        ["Subject:", "Ambrell: matters since the acquisition"],
      ),
      ol(
        "**Developed technology.** The final appraisal, received November 20, Year 2, values Ambrell's developed technology at $4,100,000 as of March 1, Year 2. The provisional $3,500,000 was based on incomplete data about the technology's remaining patent life.",
        "**Lawsuit.** A customer sued Ambrell in January, Year 2, over defective parts delivered in Year 1. In October, Year 2, counsel concluded that a loss of $350,000 was probable, based on facts that existed on March 1, Year 2. Nothing about the case has changed since the acquisition. No liability was included in the provisional allocation.",
        "**Earn-out.** Because Ambrell's orders since the acquisition have exceeded forecasts, the fair value of the earn-out rose to $1,400,000 at December 31, Year 2.",
      ),
      p("We consider the purchase price allocation final as of December 31, Year 2."),
    ),
  ],
  body: [
    p(
      "Wexmoor Industries Inc., a public business entity, makes industrial machinery and reports on a calendar-year basis. On March 1, Year 2, it obtained control of Ambrell Precision Components Inc., a business. You are a senior accountant preparing the acquisition amounts for Wexmoor's consolidated financial statements for Year 2, using the exhibits above. Ignore income taxes.",
    ),
    p("**Part 1.** In column B, enter each amount in column A. Enter whole numbers."),
    grid("amounts", [540, 280], [
      [head("Amount"), head("Amount ($)")],
      [
        cell("Consideration transferred for the shares bought on March 1, Year 2"),
        num(
          24200000,
          "Cash $13,300,000 + Wexmoor shares 140,000 × $70 = $9,800,000 + the earn-out at its acquisition-date fair value of $1,100,000 = $24,200,000. The $420,000 of fees and the $60,000 of registration costs are not consideration.",
        ),
      ],
      [
        cell("Noncontrolling interest, March 1, Year 2"),
        num(
          7200000,
          "The noncontrolling interest is measured at fair value: 1,000,000 - 250,000 - 550,000 = 200,000 shares × the $36 quoted price = $7,200,000. The $42 paid to the family includes a control premium that the minority shares do not carry; using it would give $8,400,000.",
        ),
      ],
      [
        cell("Gain on remeasurement of the previously held interest"),
        num(
          1600000,
          "In a business combination achieved in stages, the previously held interest is remeasured to fair value on the acquisition date: 250,000 × $36 = $9,000,000, less the $7,400,000 carrying amount = a $1,600,000 gain in earnings.",
        ),
      ],
      [
        cell("Goodwill recognized on March 1, Year 2 (provisional)"),
        num(
          10400000,
          "Consideration $24,200,000 + noncontrolling interest $7,200,000 + fair value of the previously held interest $9,000,000 = $40,400,000, less identifiable net assets of $30,000,000 = $10,400,000. Using the previously held interest's carrying amount would give $8,800,000.",
        ),
      ],
      [
        cell("Goodwill reported at December 31, Year 2"),
        num(
          10150000,
          "The measurement period adjustments raise net assets by $600,000 for the technology and lower them by $350,000 for the lawsuit, a net $250,000: $10,400,000 - $250,000 = $10,150,000. The change in the earn-out's fair value does not affect goodwill; adding it would give $10,450,000.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each item in column A, select in column B how Wexmoor should account for it. " + ANY_TIMES,
    ),
    grid("items", [380, 440], [
      [head("Item"), head("Accounting")],
      [
        cell("The $420,000 of legal and advisory fees"),
        afterAcquisition(
          "Charge or credit to earnings of the period",
          "Acquisition-related costs are expensed as incurred; they are not part of the consideration transferred and do not increase goodwill.",
        ),
      ],
      [
        cell("The $60,000 of costs to register the Wexmoor shares"),
        afterAcquisition(
          "Reduce additional paid-in capital",
          "Costs of issuing equity securities follow the guidance for equity issuance: they reduce the proceeds recorded in additional paid-in capital rather than being expensed or added to goodwill.",
        ),
      ],
      [
        cell("The final appraisal of the developed technology"),
        afterAcquisition(
          "Measurement period adjustment: revise the acquisition-date amounts and goodwill",
          "The appraisal, received within a year of the acquisition, gives information about facts that existed on March 1, Year 2, so the provisional amount is adjusted, with the offset to goodwill, in the period the adjustment is determined.",
        ),
      ],
      [
        cell("The $300,000 increase in the fair value of the earn-out"),
        afterAcquisition(
          "Charge or credit to earnings of the period",
          "The increase comes from Ambrell's results after the acquisition, not from facts that existed at the acquisition date. The earn-out is payable in cash, so it is a liability, remeasured at fair value each reporting date with changes in earnings: $1,400,000 - $1,100,000 = $300,000 of loss. Only contingent consideration classified as equity is not remeasured.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Prepare the journal entries described below, using the accounts on the list.",
    ),
    ul(...JOURNAL_STEPS),
    p("**1.** Prepare the entry to remeasure Wexmoor's previously held investment in Ambrell on March 1, Year 2, just before recording the acquisition."),
    journal(
      "remeasure",
      COMBINATION_ACCOUNTS,
      [dr("Investment in Ambrell", 1600000), cr("Gain on remeasurement of investment", 1600000)],
      [
        "The 250,000 shares are worth 250,000 × $36 = $9,000,000 against a carrying amount of $7,400,000, so the investment is increased by $1,600,000.",
        "The gain is recognized in earnings, not in other comprehensive income. The remeasured $9,000,000 then enters the goodwill calculation along with the consideration and the noncontrolling interest.",
      ],
    ),
    p("**2.** Prepare a single entry to record the measurement period adjustments for the developed technology and the lawsuit."),
    journal(
      "measurement-period",
      COMBINATION_ACCOUNTS,
      [dr("Developed technology", 600000), cr("Litigation liability", 350000), cr("Goodwill", 250000)],
      [
        "Developed technology rises from $3,500,000 to $4,100,000, and a $350,000 liability is recognized for the lawsuit, which arose from facts that existed on the acquisition date.",
        "Net assets rise by $250,000, so goodwill falls by $250,000, to $10,150,000. The adjustments are recorded in Year 2, the period they are determined, without restating earlier periods.",
      ],
    ),
  ],
};

/* ---- TBS-BAR-00070: governmental activities statement of net position --- */

const netPosition: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00070",
  title: "Government-wide statements: preparing governmental activities net position from the governmental funds",
  blueprint: "III-B",
  skill: "Application",
  reference: "/bar/governmental-financial-statements/government-wide-financial-statements",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "balance-sheet",
      "Governmental Funds Balance Sheet",
      p("**City of Velloway**\n**Balance sheet, governmental funds, June 30, Year 2**"),
      table(
        ["", "General ($)", "Glenfarne Library Capital Projects ($)", "Debt Service ($)", "Nonmajor governmental ($)", "Total ($)"],
        [
          ["Cash and investments", "6,420,000", "3,150,000", "1,240,000", "1,180,000", "11,990,000"],
          ["Property taxes receivable, net", "1,860,000", "0", "310,000", "0", "2,170,000"],
          ["Due from other governments", "0", "0", "0", "540,000", "540,000"],
          ["Due from other funds", "0", "300,000", "0", "0", "300,000"],
          ["**Total assets**", "**8,280,000**", "**3,450,000**", "**1,550,000**", "**1,720,000**", "**15,000,000**"],
          ["Accounts payable", "1,240,000", "880,000", "0", "210,000", "2,330,000"],
          ["Accrued payroll and matured compensated absences", "960,000", "0", "0", "90,000", "1,050,000"],
          ["Due to other funds", "300,000", "0", "0", "0", "300,000"],
          ["**Total liabilities**", "**2,500,000**", "**880,000**", "**0**", "**300,000**", "**3,680,000**"],
          ["Unavailable revenue, property taxes", "940,000", "0", "210,000", "0", "1,150,000"],
          ["Unavailable revenue, grants", "0", "0", "0", "420,000", "420,000"],
          ["Property taxes levied for fiscal Year 3", "560,000", "0", "120,000", "0", "680,000"],
          ["**Total deferred inflows of resources**", "**1,500,000**", "**0**", "**330,000**", "**420,000**", "**2,250,000**"],
          ["Restricted", "0", "2,570,000", "1,220,000", "1,000,000", "4,790,000"],
          ["Assigned", "400,000", "0", "0", "0", "400,000"],
          ["Unassigned", "3,880,000", "0", "0", "0", "3,880,000"],
          ["**Total fund balances**", "**4,280,000**", "**2,570,000**", "**1,220,000**", "**1,000,000**", "**9,070,000**"],
          ["**Total liabilities, deferred inflows of resources, and fund balances**", "**8,280,000**", "**3,450,000**", "**1,550,000**", "**1,720,000**", "**15,000,000**"],
        ],
        { widths: [null, 110, 130, 100, 120, 110], align: ["left", "right", "right", "right", "right", "right"] },
      ),
      p(
        "Accrued payroll in the General Fund includes $260,000 of leave owed to employees who left the city before June 30 and were paid in July. The grants are reimbursement grants whose eligibility requirements the city had met by June 30.",
      ),
    ),
    exhibit(
      "finance-office",
      "Year-End Information from the Finance Office",
      p("**City of Velloway: information not recorded in the governmental funds, June 30, Year 2**"),
      table(
        ["Capital assets of governmental activities (excluding the Fleet Services Fund)", "Amount ($)"],
        [
          ["Land", "12,400,000"],
          ["Construction in progress, Glenfarne Branch Library", "3,100,000"],
          ["Buildings and improvements", "58,600,000"],
          ["Machinery and equipment", "14,200,000"],
          ["Infrastructure", "46,000,000"],
          ["Accumulated depreciation", "(49,300,000)"],
          ["**Capital assets, net**", "**85,000,000**"],
        ],
        { widths: [null, 140], align: ["left", "right"] },
      ),
      ol(
        "**General obligation bonds.** $24,000,000 outstanding, with interest at 4% paid each March 1 and September 1. $1,600,000 of principal is due on September 1, Year 2. The unamortized premium is $900,000. No part of the September 1 payment has been recorded in any fund.",
        "**Compensated absences.** The liability for governmental employees' leave, measured under GASB Statement No. 101, is $3,400,000, which includes the $260,000 that has matured.",
        "**Pensions.** The governmental activities' share of the net pension liability is $18,600,000, with deferred outflows of resources of $4,200,000 and deferred inflows of resources of $1,900,000 related to pensions.",
      ),
    ),
    exhibit(
      "other-funds",
      "Other Funds of the City",
      p("**City of Velloway: other funds, June 30, Year 2**"),
      ol(
        "**Fleet Services Fund (internal service fund).** It maintains vehicles for city departments, all of which are governmental. Its statement of net position shows current assets of $1,500,000, vehicles (capital assets, net) of $3,800,000, current liabilities of $700,000, and net position of $4,600,000. It billed governmental departments $2,900,000 in Year 2.",
        "**Water Utility Fund (enterprise fund).** Net position of $21,700,000.",
        "**Custodial fund.** $2,300,000 of property taxes collected for the Velloway Unified School District and not yet remitted.",
      ),
    ),
  ],
  body: [
    p(
      "The City of Velloway (a city) reports on a fiscal year ending June 30. You are a senior accountant in the finance department preparing the governmental activities column of the government-wide statement of net position at June 30, Year 2, using the exhibits above. The city has no other funds, and none of its debt relates to the Water Utility Fund.",
    ),
    p(
      "**Part 1.** A staff accountant drafted the memo below on converting the governmental funds' fund balances to the net position of governmental activities. Review it against the exhibits and current GASB standards. To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rfields(
        ["To:", "Finance Director, City of Velloway"],
        ["From:", "Staff accountant"],
        ["Date:", "August 18, Year 2"],
        ["Subject:", "Converting governmental fund balances to net position, June 30, Year 2 (DRAFT)"],
      ),
      rp(
        "The governmental funds report total fund balances of $9,070,000. To arrive at the net position of governmental activities, I propose the following adjustments:",
      ),
      rul(
        [
          "**Capital assets.** ",
          segment(
            "capital-assets",
            "Add $81,900,000 of capital assets, net of accumulated depreciation, leaving out the $3,100,000 of construction in progress on the library because it is not yet depreciated.",
            [
              "Add $134,300,000 of capital assets at cost, because accumulated depreciation is disclosed only in the notes to the financial statements and is not deducted.",
              "Add $85,000,000 of capital assets, net of accumulated depreciation, including the land and the construction in progress on the library, which are reported but not depreciated.",
              "Add $88,800,000 of capital assets, net of accumulated depreciation, including the Fleet Services Fund's vehicles along with the land and the construction in progress.",
            ],
            "Add $85,000,000 of capital assets, net of accumulated depreciation, including the land and the construction in progress on the library, which are reported but not depreciated.",
            "Capital assets are reported net of accumulated depreciation, $134,300,000 - $49,300,000 = $85,000,000, and land and construction in progress are capital assets even though they are not depreciated. The Fleet Services Fund's vehicles come in with that fund's net position below, so adding them here as well would count them twice.",
          ),
        ],
        [
          "**Unavailable revenue.** ",
          segment(
            "unavailable",
            "Subtract the $1,570,000 of property taxes and grants reported as unavailable revenue, because the city had not collected them by June 30.",
            [
              "Add only the $1,150,000 of property taxes reported as unavailable revenue, because grant revenue is not recognized until the grantor pays.",
              "Add the $2,250,000 of deferred inflows of resources, because the government-wide statements report no deferred inflows for property taxes or grants.",
              "Add the $1,570,000 of property taxes and grants reported as unavailable revenue, because the accrual basis has no availability criterion.",
            ],
            "Add the $1,570,000 of property taxes and grants reported as unavailable revenue, because the accrual basis has no availability criterion.",
            "The funds deferred $1,150,000 of property taxes and $420,000 of grants because they were not available. Government-wide, revenue is recognized when earned (for the grants, when the eligibility requirements are met), so these amounts are revenue already recognized and are added: $1,570,000. The taxes levied for fiscal Year 3 are a separate matter.",
          ),
        ],
        [
          "**Taxes levied for next year.** ",
          segment(
            "next-year-taxes",
            "The $680,000 of property taxes levied for fiscal Year 3 stays a deferred inflow of resources in the statement of net position and is not a reconciling item.",
            [
              "Add the $680,000 of property taxes levied for fiscal Year 3, because accrual-basis revenue does not depend on availability.",
              "Subtract the $680,000 of property taxes levied for fiscal Year 3, which the statement of net position reports as unearned revenue, a liability, rather than a deferred inflow.",
            ],
            "original",
            "Property taxes received before the period for which they are levied are a deferred inflow of resources under the accrual basis too, because the time requirement is not met until fiscal Year 3. The passage is right as written.",
          ),
        ],
        [
          "**Interfund balances.** ",
          segment(
            "interfund",
            "Add the $300,000 that the General Fund owes the Glenfarne Library Capital Projects Fund, which is a receivable of governmental activities.",
            [
              "Subtract the $300,000 that the General Fund owes the Glenfarne Library Capital Projects Fund, which is a payable of governmental activities.",
              "Report the $300,000 owed between the two funds as internal balances in the statement of net position, and add it to the net position of governmental activities.",
            ],
            "delete",
            "Both funds are governmental, so the receivable and the payable are inside governmental activities and are eliminated against each other. They do not change net position, so no adjustment belongs in the memo. Internal balances arise only between governmental and business-type activities.",
          ),
        ],
        [
          "**Long-term liabilities.** Subtract the general obligation bonds of $24,000,000 and the unamortized premium of $900,000. ",
          segment(
            "accrued-interest",
            "No accrued interest is subtracted, because the next interest payment is not due until September 1, Year 2.",
            [
              "Subtract $480,000 of interest for the six months ending September 1, Year 2, the next payment date.",
              "Subtract $320,000 of interest accrued on the bonds from March 1 to June 30, Year 2, which is owed but not yet due.",
              "Subtract $960,000 of interest, a full year at 4% on $24,000,000, because the bonds were outstanding for the entire fiscal year.",
            ],
            "Subtract $320,000 of interest accrued on the bonds from March 1 to June 30, Year 2, which is owed but not yet due.",
            "The funds record interest when it is due, but the accrual basis records it as it is incurred: $24,000,000 × 4% × 4/12 = $320,000 for March 1 to June 30. The two months after June 30 belong to fiscal Year 3, and the March 1 payment already settled the earlier interest.",
          ),
        ],
        [
          "**Compensated absences.** ",
          segment(
            "leave",
            "Subtract the full compensated absences liability of $3,400,000.",
            [
              "Subtract $3,660,000 of compensated absences, the total liability plus the $260,000 that has matured and is owed to former employees.",
              "Subtract only the $260,000 of compensated absences that has matured, because under GASB 101 leave is not a liability until employees use it or leave the city's employment.",
              "Subtract $3,140,000 of compensated absences, the total liability less the $260,000 that has matured and is already a liability of the General Fund.",
            ],
            "Subtract $3,140,000 of compensated absences, the total liability less the $260,000 that has matured and is already a liability of the General Fund.",
            "The governmental funds already report the $260,000 of matured leave in accrued payroll, so only the rest of the GASB 101 liability is missing from fund balance: $3,400,000 - $260,000 = $3,140,000. Subtracting $3,400,000 would count the matured leave twice.",
          ),
        ],
        [
          "**Pensions.** ",
          segment(
            "pensions",
            "Subtract the net pension liability of $18,600,000 and the related deferred inflows of resources of $1,900,000, and add the related deferred outflows of resources of $4,200,000.",
            [
              "Subtract the net pension liability of $18,600,000 and the related deferred outflows of resources of $4,200,000, and add the related deferred inflows of resources of $1,900,000.",
              "Make no adjustment for pensions, because the net pension liability and its deferrals are reported only in required supplementary information and the notes.",
            ],
            "original",
            "The net pension liability and the deferred inflows lower net position and are not in the funds, so they are subtracted; the deferred outflows raise it, so they are added. Government-wide statements report all three.",
          ),
        ],
        [
          "**Internal service fund.** ",
          segment(
            "isf",
            "The Fleet Services Fund's net position of $4,600,000 belongs in the business-type activities column, because the fund charges for its services.",
            [
              "Add the Fleet Services Fund's net position of $4,600,000, because the fund serves governmental departments only, not the utility.",
              "Add only the Fleet Services Fund's vehicles of $3,800,000, because its other assets and liabilities are reported only in the proprietary fund statements.",
              "Leave the Fleet Services Fund out, because internal service funds are reported only in the proprietary fund statements.",
            ],
            "Add the Fleet Services Fund's net position of $4,600,000, because the fund serves governmental departments only, not the utility.",
            "An internal service fund that serves mainly governmental departments is reported in governmental activities, so its assets and liabilities, and so its $4,600,000 of net position, are added. Charging for its services does not make it business-type.",
          ),
        ],
        [
          "**Water Utility Fund.** ",
          segment(
            "water",
            "Add the Water Utility Fund's net position of $21,700,000, because the utility is owned by the city.",
            [
              "Add the Water Utility Fund's net position of $21,700,000 less its capital assets, which are already included in the capital asset schedule.",
              "Add the Water Utility Fund's operating income for the year instead of its net position, because it is an enterprise fund.",
            ],
            "delete",
            "An enterprise fund is reported in the business-type activities column, not in governmental activities, so it is not part of this conversion and the sentence should be removed. The capital asset schedule covers governmental activities only.",
          ),
        ],
      ),
      rp(
        "The $2,300,000 held in the custodial fund for the school district will be reported in the fiduciary fund statements only.",
      ),
    ),
    p(
      "**Part 2.** In column B, enter each amount in column A for the governmental activities column of the statement of net position at June 30, Year 2. Enter whole numbers.",
    ),
    grid("net-position", [540, 280], [
      [head("Line"), head("Governmental activities ($)")],
      [
        cell("Capital assets, net of accumulated depreciation"),
        num(
          88800000,
          "The governmental capital assets of $85,000,000 plus the Fleet Services Fund's vehicles of $3,800,000, because the internal service fund's assets and liabilities are reported in the governmental activities column: $88,800,000.",
        ),
      ],
      [
        cell("Total liabilities"),
        num(
          51040000,
          "Accounts payable $2,330,000 + accrued payroll $1,050,000 + Fleet Services Fund liabilities $700,000 + accrued interest $320,000 + bonds $24,000,000 + premium $900,000 + compensated absences $3,140,000 + net pension liability $18,600,000 = $51,040,000. The $300,000 due to other funds is eliminated.",
        ),
      ],
      [
        cell("Total deferred inflows of resources"),
        num(
          2580000,
          "Deferred inflows related to pensions $1,900,000 + property taxes levied for fiscal Year 3 $680,000 = $2,580,000. The $1,570,000 of unavailable revenue is revenue government-wide.",
        ),
      ],
      [
        cell("Total net position"),
        num(
          55580000,
          "$9,070,000 + capital assets $85,000,000 + unavailable revenue $1,570,000 + deferred outflows $4,200,000 + Fleet Services Fund $4,600,000 - bonds $24,000,000 - premium $900,000 - accrued interest $320,000 - compensated absences $3,140,000 - net pension liability $18,600,000 - pension deferred inflows $1,900,000 = $55,580,000. Check: assets of $105,000,000 + deferred outflows of $4,200,000 - liabilities of $51,040,000 - deferred inflows of $2,580,000.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  ratioCovenants,
  nonGaapRelease,
  recapitalization,
  makeOrBuy,
  goodwillUnits,
  softwareCosts,
  sarsAndRsus,
  researchCosts,
  stepAcquisition,
  netPosition,
];
