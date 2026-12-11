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
 * BAR Area I, Group A: current period and historical analysis. Financial
 * statement analysis, standard cost and sales variances, the costing
 * methods, non-GAAP measures and the balanced scorecard. Written for this
 * project.
 */
const hist = "/bar/business-analysis-historical";

const MONEY3: ("left" | "right")[] = ["left", "right", "right"];

/* ---- TBS-BAR-00001: ratio analysis ------------------------------------- */

const ratioAnalysis: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00001",
  title: "Financial statement analysis: ratios against the prior year and the industry",
  blueprint: "I-A-1",
  skill: "Analysis",
  reference: `${hist}/financial-statement-analysis`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "balance-sheets",
      "Comparative Balance Sheets",
      p("**Brackenridge Fastener Supply Inc.**\n**Balance Sheets**\n**December 31, Year 2 and Year 1**"),
      table(
        ["", "Year 2", "Year 1"],
        [
          ["Cash", "$150,000", "$260,000"],
          ["Accounts receivable, net", "720,000", "480,000"],
          ["Inventory", "1,050,000", "750,000"],
          ["Prepaid expenses", "40,000", "30,000"],
          ["**Total current assets**", "**1,960,000**", "**1,520,000**"],
          ["Property and equipment, net", "2,240,000", "2,080,000"],
          ["**Total assets**", "**$4,200,000**", "**$3,600,000**"],
          ["Accounts payable", "$560,000", "$410,000"],
          ["Accrued liabilities", "140,000", "120,000"],
          ["Revolving line of credit", "300,000", "0"],
          ["Current portion of term loan", "100,000", "100,000"],
          ["**Total current liabilities**", "**1,100,000**", "**630,000**"],
          ["Term loan, less current portion", "800,000", "900,000"],
          ["**Total liabilities**", "**1,900,000**", "**1,530,000**"],
          ["Common stock", "500,000", "500,000"],
          ["Retained earnings", "1,800,000", "1,570,000"],
          ["**Total stockholders' equity**", "**2,300,000**", "**2,070,000**"],
          ["**Total liabilities and stockholders' equity**", "**$4,200,000**", "**$3,600,000**"],
        ],
        { widths: [null, 150, 150], align: MONEY3 },
      ),
    ),
    exhibit(
      "income-statements",
      "Comparative Income Statements",
      p("**Brackenridge Fastener Supply Inc.**\n**Income Statements**\n**Years Ended December 31, Year 2 and Year 1**"),
      table(
        ["", "Year 2", "Year 1"],
        [
          ["Net sales", "$6,000,000", "$5,200,000"],
          ["Cost of goods sold", "4,500,000", "3,744,000"],
          ["**Gross profit**", "**1,500,000**", "**1,456,000**"],
          ["Selling, general and administrative expenses", "1,020,000", "952,000"],
          ["**Operating income**", "**480,000**", "**504,000**"],
          ["Interest expense", "80,000", "72,000"],
          ["**Income before income taxes**", "**400,000**", "**432,000**"],
          ["Income tax expense", "100,000", "108,000"],
          ["**Net income**", "**$300,000**", "**$324,000**"],
        ],
        { widths: [null, 150, 150], align: MONEY3 },
      ),
      p("All sales are made on credit. Depreciation of $240,000 in Year 2 is included in selling, general and administrative expenses. Dividends declared and paid were $70,000 in Year 2 and $60,000 in Year 1."),
    ),
    exhibit(
      "benchmarks",
      "Prior-Year Ratios and Industry Medians",
      p("**Harrowgate Bank, Commercial Credit**\n**Brackenridge Fastener Supply Inc.: ratio comparison**"),
      p("Year 1 ratios are from the bank's annual review last year. Industry medians for Year 2 are from a trade association survey of 140 industrial distributors with sales of $2 million to $20 million."),
      table(
        ["Ratio", "Brackenridge, Year 1", "Industry median, Year 2"],
        [
          ["Current ratio", "2.41", "1.90"],
          ["Quick ratio", "1.17", "0.95"],
          ["Days sales outstanding", "33.0 days", "38.0 days"],
          ["Inventory turnover", "5.20 times", "4.60 times"],
          ["Times interest earned", "7.00 times", "5.50 times"],
          ["Return on equity", "16.7%", "12.5%"],
          ["Gross margin", "28.0%", "26.0%"],
        ],
        { widths: [null, 170, 190], align: MONEY3 },
      ),
      p("Basis used by the bank: the current and quick ratios use year-end balances; the quick ratio counts cash, short-term investments and net receivables. Days sales outstanding, inventory turnover and return on equity use the average of the beginning and ending balances, and days are based on a 365-day year. Times interest earned is operating income divided by interest expense."),
    ),
    exhibit(
      "cfo-email",
      "Email from Chief Financial Officer",
      fields(
        ["From:", "Marisol Ostby, CFO, Brackenridge Fastener Supply Inc."],
        ["To:", "Credit analyst, Harrowgate Bank"],
        ["Sent:", "February 9, Year 3"],
        ["Subject:", "Year 2 financial statements"],
      ),
      p("Attached are our Year 2 statements for your annual review. A few things to know as you read them:"),
      ul(
        "In March we signed Delmont Fabrication, now our largest customer at about 30% of Year 2 sales. To win the account we gave Delmont net 60 terms (our standard terms are net 30) and priced its orders about 12% below our list prices.",
        "Our main stainless steel supplier announced a 12% price increase effective January 1, Year 3, so in December we bought about $300,000 of extra stock ahead of it.",
        "In December we drew $300,000 on the revolving line to pay suppliers, including for that stock.",
        "In September we replaced our forklift fleet for $400,000, paid from cash on hand.",
        "Headcount was unchanged at 46 employees, and we still expect to open a second warehouse in Year 4.",
      ),
      p("Marisol"),
    ),
  ],
  body: [
    p("Brackenridge Fastener Supply Inc., a nonissuer, distributes industrial fasteners and tools. Harrowgate Bank provides its revolving line of credit and its term loan. You are a credit analyst at Harrowgate, and you are preparing the bank's annual review of Brackenridge's financial statements for the year ended December 31, Year 2."),
    p("**Part 1.** Using the information in the exhibits, compute each ratio in column A for Year 2 on the same basis the bank used for Year 1. Enter the current ratio, quick ratio, inventory turnover and times interest earned to two decimal places, and days sales outstanding to one decimal place. Enter return on equity as a percentage rounded to one decimal place: for 12.5%, enter 12.5."),
    grid("ratios", [470, 345], [
      [head("Ratio"), head("Year 2")],
      [
        cell("Current ratio"),
        num(1.78, "Current assets ÷ current liabilities at year end: $1,960,000 ÷ $1,100,000 = 1.78. It was 2.41 in Year 1, and the industry median is 1.90.", decimals(2)),
      ],
      [
        cell("Quick ratio"),
        num(0.79, "Cash plus net receivables (there are no short-term investments) ÷ current liabilities: ($150,000 + $720,000) ÷ $1,100,000 = 0.79. Inventory and prepaid expenses are left out; counting the prepaid expenses would give 0.83.", decimals(2)),
      ],
      [
        cell("Days sales outstanding"),
        num(36.5, "All sales are on credit. Average receivables are ($480,000 + $720,000) ÷ 2 = $600,000, so receivables turnover is $6,000,000 ÷ $600,000 = 10.0 and days sales outstanding are 365 ÷ 10.0 = 36.5. Using the ending balance alone would give 43.8 days.", decimals(1)),
      ],
      [
        cell("Inventory turnover"),
        num(5.0, "Cost of goods sold ÷ average inventory: $4,500,000 ÷ [($750,000 + $1,050,000) ÷ 2] = $4,500,000 ÷ $900,000 = 5.00. Sales in the numerator would give 6.67, and ending inventory alone 4.29.", decimals(2)),
      ],
      [
        cell("Times interest earned"),
        num(6.0, "Operating income ÷ interest expense: $480,000 ÷ $80,000 = 6.00. Dividing income before taxes by interest (5.00) leaves interest out of the earnings available to pay it.", decimals(2)),
      ],
      [
        cell("Return on equity (%)"),
        num(13.7, "Net income ÷ average stockholders' equity: $300,000 ÷ [($2,070,000 + $2,300,000) ÷ 2] = $300,000 ÷ $2,185,000 = 13.7%. Ending equity alone would give 13.0%.", decimals(1)),
      ],
    ]),
    p("**Part 2.** For each area of the review in column A, select in column B the conclusion best supported by your ratios, the bank's comparison data and the CFO's email."),
    grid("conclusions", [250, 565], [
      [head("Area"), head("Conclusion")],
      [
        cell("Liquidity"),
        pick(
          [
            "Weaker than in Year 1 and below the industry median, as short-term borrowing financed receivables and inventory",
            "Weaker than in Year 1 but still above the industry median, so the decline does not call for follow-up with Brackenridge",
            "Stronger than in Year 1, because current assets grew 29%, nearly twice as fast as sales, and are a larger share of total assets",
            "Unchanged from Year 1, because the line of credit added equal amounts to current assets and current liabilities",
          ],
          "Weaker than in Year 1 and below the industry median, as short-term borrowing financed receivables and inventory",
          "The current ratio fell from 2.41 to 1.78 and the quick ratio from 1.17 to 0.79, both now below the industry medians of 1.90 and 0.95. Current liabilities rose $470,000, including the $300,000 drawn on the line to pay for inventory, while cash fell. Even had the draw stayed in cash, adding equal amounts to current assets and current liabilities lowers a ratio that is above 1.0.",
        ),
      ],
      [
        cell("Receivables and inventory management"),
        pick(
          [
            "Both turned over faster than in Year 1 and faster than the industry median, as the 15% growth in sales outpaced the balances",
            "Both slowed from Year 1 but remain faster than the industry median, consistent with the Delmont terms and the December purchases",
            "Both turned over more slowly than in Year 1 and more slowly than the industry median, as the Delmont discounts reduced sales",
            "Receivables turned over more slowly than in Year 1, but inventory turned over faster, as cost of goods sold grew faster than sales",
          ],
          "Both slowed from Year 1 but remain faster than the industry median, consistent with the Delmont terms and the December purchases",
          "Days sales outstanding rose from 33.0 to 36.5 days, against an industry median of 38.0, which fits net 60 terms for a customer that is 30% of sales. Inventory turnover fell from 5.20 to 5.00, against a median of 4.60, which fits the $300,000 bought in December ahead of the price increase. A price discount lowers sales and receivables alike, so it does not by itself slow collections.",
        ),
      ],
      [
        cell("Profitability and interest coverage"),
        pick(
          [
            "Return on equity rose because net income grew with the 15% increase in sales",
            "Return on equity fell but is still above the industry median, mainly because the Delmont discounts cut the gross margin",
            "Return on equity fell below the industry median, mainly because the new borrowing under the line of credit raised interest expense",
            "Return on equity fell, but interest coverage improved because operating income grew faster than interest expense",
          ],
          "Return on equity fell but is still above the industry median, mainly because the Delmont discounts cut the gross margin",
          "Return on equity fell from 16.7% to 13.7%, still above the 12.5% median. Sales grew 15%, but the gross margin fell from 28.0% to 25.0% with sales to Delmont, about 30% of the total, at about 12% below list, so gross profit rose only $44,000 and operating income fell from $504,000 to $480,000. Interest rose just $8,000, and coverage fell from 7.00 to 6.00 times, still above the 5.50 median.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00002: materials and labor variances ------------------------- */

const COST_ACCOUNTS = [
  "Accounts Payable",
  "Cash",
  "Cost of Goods Sold",
  "Finished Goods",
  "Labor Efficiency Variance",
  "Labor Rate Variance",
  "Manufacturing Overhead",
  "Materials Price Variance",
  "Materials Quantity Variance",
  "Raw Materials",
  "Wages Payable",
  "Work in Process",
];

const primeCostVariances: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00002",
  title: "Direct materials and direct labor variances: a change of supplier",
  blueprint: "I-A-3",
  skill: "Analysis",
  reference: `${hist}/variance-analysis`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "cost-card",
      "Standard Cost Card",
      p("**Tilbury Ironworks Inc.**\n**Standard cost per 10-inch skillet, Year 2**"),
      table(
        ["Input", "Standard quantity", "Standard price", "Standard cost"],
        [
          ["Direct materials (iron alloy)", "4.5 pounds", "$1.20 per pound", "$5.40"],
          ["Direct labor", "0.4 hours", "$25.00 per hour", "10.00"],
          ["Variable overhead", "0.4 labor hours", "$9.00 per hour", "3.60"],
          ["Fixed overhead", "0.4 labor hours", "$15.00 per hour", "6.00"],
          ["**Total**", "", "", "**$25.00**"],
        ],
        { widths: [null, 140, 150, 120], align: ["left", "right", "right", "right"] },
      ),
      p("Materials price variances are recorded when materials are purchased, and raw materials are carried at standard cost. Work in process is charged with the standard cost of the output. Budgeted production for October, Year 2, was 11,000 skillets."),
    ),
    exhibit(
      "october-report",
      "October Production and Cost Report",
      p("**Tilbury Ironworks Inc.**\n**Production and cost report, October, Year 2**"),
      table(
        ["Item", "Actual"],
        [
          ["Skillets completed (no work in process at October 1 or October 31)", "12,000"],
          ["Iron alloy purchased on account from Ostrander Metals", "60,000 pounds"],
          ["Total of Ostrander Metals invoices for the alloy", "$69,000"],
          ["Iron alloy issued to production", "55,800 pounds"],
          ["Direct labor hours worked", "5,000"],
          ["Direct labor payroll", "$128,000"],
          ["Variable overhead incurred", "$46,500"],
          ["Average selling price per skillet", "$39.00"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "plant-email",
      "Email from Plant Manager",
      fields(
        ["From:", "Dorian Achebe, Plant Manager"],
        ["To:", "Cost accounting"],
        ["Sent:", "November 4, Year 2"],
        ["Subject:", "October variances"],
      ),
      p("Two things you should know before you write up October."),
      p("First, purchasing moved us to Ostrander Metals for iron alloy on October 1. Ostrander charges less per pound than our former supplier, but its alloy pits more in casting. Our scrap went up, and the crews have been spending extra time grinding and recasting. My estimate is that all of the extra alloy we used in October, and all of the labor hours above standard, came from the Ostrander alloy."),
      p("Second, the new union contract raised every direct labor wage rate by 2.4% on October 1. The standards still use the old rate of $25.00 an hour. No overtime was worked in October."),
      p("Dorian"),
    ),
  ],
  body: [
    p("Tilbury Ironworks Inc. casts cast-iron cookware and uses a standard cost system. You are a cost accountant at Tilbury, and you are analyzing the direct materials and direct labor variances for October, Year 2, using the information in the exhibits."),
    p("**Part 1.** In column B, enter the amount of each variance in column A. Enter whole numbers. Enter an unfavorable variance as a positive number and a favorable variance as a negative number, using a leading minus sign."),
    grid("variances", [470, 345], [
      [head("Variance"), head("Amount ($)")],
      [
        cell("Materials price variance"),
        num(-3000, "Tilbury measures the price variance at purchase. The actual price is $69,000 ÷ 60,000 pounds = $1.15, so the variance is 60,000 × ($1.15 - $1.20) = -$3,000, or $3,000 favorable. Measured on the 55,800 pounds used, it would be $2,790 favorable."),
      ],
      [
        cell("Materials quantity variance"),
        num(2160, "The standard quantity allowed for 12,000 skillets is 12,000 × 4.5 = 54,000 pounds. (55,800 - 54,000) × $1.20 = $2,160 unfavorable. It is priced at standard, so the cheaper alloy does not reduce it, and the budget of 11,000 skillets plays no part."),
      ],
      [
        cell("Labor rate variance"),
        num(3000, "The actual rate is $128,000 ÷ 5,000 hours = $25.60, the old rate raised 2.4%. 5,000 × ($25.60 - $25.00) = $3,000 unfavorable."),
      ],
      [
        cell("Labor efficiency variance"),
        num(5000, "The standard hours allowed for 12,000 skillets are 12,000 × 0.4 = 4,800. (5,000 - 4,800) × $25.00 = $5,000 unfavorable."),
      ],
    ]),
    p("**Part 2.** The purchasing manager reports that the change to Ostrander Metals saved $3,000 in October. In the first row below, enter the net effect on October's costs of the variances that the plant manager attributes to the change in supplier, using the variances from Part 1 as Tilbury records them. Enter a net unfavorable effect as a positive number and a net favorable effect as a negative number. In the second row, select the conclusion best supported."),
    grid("supplier", [470, 345], [
      [head("Item"), head("Response")],
      [
        cell("Net effect of the change in supplier ($)"),
        num(4160, "The plant manager attributes the price variance, the quantity variance and the labor efficiency variance to the Ostrander alloy: -$3,000 + $2,160 + $5,000 = $4,160 unfavorable. The labor rate variance comes from the union contract and is left out."),
      ],
      [
        cell("Conclusion"),
        pick(
          [
            "Keep Ostrander: the favorable price variance shows that the change in supplier reduced costs",
            "Keep Ostrander: the quantity and efficiency variances belong to the production supervisor, who controls scrap and labor hours, not to purchasing",
            "Return to the former supplier unless Ostrander's alloy improves: the extra alloy and labor cost more than the price saved",
            "Return to the former supplier: the labor rate variance shows that the Ostrander alloy needs more highly paid, more skilled workers",
          ],
          "Return to the former supplier unless Ostrander's alloy improves: the extra alloy and labor cost more than the price saved",
          "Linked variances are judged together, against the decision that caused them. The $3,000 saved on price was outweighed by $7,160 of extra alloy and labor, so the change cost $4,160 in October. Charging the quantity and efficiency variances to production would reward purchasing for a decision that lost money. The rate variance comes from the union contract, not from the alloy.",
        ),
      ],
    ]),
    p("**Part 3.** Prepare the summary journal entries that Tilbury records for October under its standard cost system. Select an account in the Account Name column and enter the amount in the Debit or the Credit column of the same line. Enter whole numbers, and use only as many lines as the entry needs."),
    p("**1.** The purchase of 60,000 pounds of iron alloy on account from Ostrander Metals."),
    journal(
      "alloy-purchase",
      COST_ACCOUNTS,
      [dr("Raw Materials", 72000), cr("Materials Price Variance", 3000), cr("Accounts Payable", 69000)],
      [
        "Raw Materials is carried at standard: 60,000 pounds × $1.20 = $72,000. Accounts Payable is the invoiced amount, $69,000.",
        "The $3,000 favorable price variance is a credit, recorded when the alloy is purchased.",
      ],
    ),
    p("**2.** The issue of 55,800 pounds of iron alloy to production."),
    journal(
      "alloy-issued",
      COST_ACCOUNTS,
      [dr("Work in Process", 64800), dr("Materials Quantity Variance", 2160), cr("Raw Materials", 66960)],
      [
        "Raw Materials is relieved at standard for the pounds issued: 55,800 × $1.20 = $66,960.",
        "Work in Process is charged with the standard quantity allowed for the output at standard price: 54,000 × $1.20 = $64,800.",
        "The $2,160 unfavorable quantity variance is a debit.",
      ],
    ),
    p("**3.** October's direct labor payroll, which is accrued."),
    journal(
      "direct-labor",
      COST_ACCOUNTS,
      [
        dr("Work in Process", 120000),
        dr("Labor Rate Variance", 3000),
        dr("Labor Efficiency Variance", 5000),
        cr("Wages Payable", 128000),
      ],
      [
        "Work in Process is charged with the standard hours allowed at the standard rate: 4,800 × $25.00 = $120,000.",
        "Wages Payable is the actual payroll, $128,000. Both labor variances are unfavorable, so both are debits: $3,000 + $5,000 = $8,000, the difference between actual and standard cost.",
      ],
    ),
  ],
};

/* ---- TBS-BAR-00003: overhead variances ----------------------------------- */

const overheadVariances: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00003",
  title: "Overhead variances: spending, efficiency and volume",
  blueprint: "I-A-3",
  skill: "Analysis",
  reference: `${hist}/variance-analysis`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "overhead-budget",
      "Overhead Budget and Standards",
      p("**Quillan Molded Products Inc.**\n**Manufacturing overhead budget and standards, Year 2**"),
      p("Overhead is applied to production on standard machine hours. Each case of containers is allowed 0.5 machine hours."),
      table(
        ["Variable overhead", "Rate per machine hour"],
        [
          ["Power", "$6.80"],
          ["Supplies", "2.90"],
          ["Maintenance labor", "2.30"],
          ["**Total variable overhead rate**", "**$12.00**"],
        ],
        { widths: [null, 200], align: ["left", "right"] },
      ),
      table(
        ["Fixed overhead", "Monthly budget"],
        [
          ["Supervision", "$64,400"],
          ["Depreciation of molding equipment", "88,000"],
          ["Property insurance and taxes", "27,600"],
          ["**Total fixed overhead**", "**$180,000**"],
        ],
        { widths: [null, 200], align: ["left", "right"] },
      ),
      p("The fixed overhead rate is the monthly budget divided by a denominator level of 15,000 machine hours, the hours needed for the 30,000 cases a month planned when the rates were set: $180,000 ÷ 15,000 = $12.00 per machine hour. The total overhead rate is $24.00 per machine hour."),
    ),
    exhibit(
      "march-report",
      "March Operating Report",
      p("**Quillan Molded Products Inc.**\n**Operating report, March, Year 2**"),
      table(
        ["Item", "Actual"],
        [
          ["Cases produced", "27,000"],
          ["Machine hours", "14,200"],
          ["Direct labor hours", "9,800"],
          ["Power", "$96,840"],
          ["Supplies", "41,300"],
          ["Maintenance labor", "35,100"],
          ["Supervision", "62,000"],
          ["Depreciation of molding equipment", "88,000"],
          ["Property insurance and taxes", "27,600"],
          ["**Total overhead**", "**$350,840**"],
        ],
        { widths: [null, 200], align: ["left", "right"] },
      ),
      p("Notes: One of the three shift supervisor positions was vacant from March 1 to March 20. Maintenance crews worked overtime in March to repair two molding presses."),
    ),
    exhibit(
      "sales-email",
      "Email from Sales Director",
      fields(
        ["From:", "Renata Szabo, Sales Director"],
        ["To:", "Plant controller"],
        ["Sent:", "April 2, Year 2"],
        ["Subject:", "March volume"],
      ),
      p("Ardent Foods, which normally takes about 3,000 cases a month, has put its spring orders on hold until May while it changes its packaging. Nothing else changed with our customers in March. We expect volume to be back to plan by June."),
    ),
  ],
  body: [
    p("Quillan Molded Products Inc. makes plastic food containers and uses a standard cost system. You are a cost analyst at Quillan. The plant controller has asked you to compute the March, Year 2, overhead variances and to review a draft memo explaining them to the vice president of operations."),
    p("**Part 1.** Using the information in the exhibits, enter in column B the amount of each variance in column A. Enter whole numbers. Enter an unfavorable variance as a positive number and a favorable variance as a negative number, using a leading minus sign."),
    grid("overhead", [470, 345], [
      [head("Variance"), head("Amount ($)")],
      [
        cell("Variable overhead spending variance"),
        num(2840, "Actual variable overhead is $96,840 + $41,300 + $35,100 = $173,240. The flexible budget for the actual hours is 14,200 × $12 = $170,400. $173,240 - $170,400 = $2,840 unfavorable."),
      ],
      [
        cell("Variable overhead efficiency variance"),
        num(8400, "Standard hours allowed are 27,000 cases × 0.5 = 13,500. (14,200 - 13,500) × $12 = $8,400 unfavorable."),
      ],
      [
        cell("Fixed overhead spending variance"),
        num(-2400, "Actual fixed overhead is $62,000 + $88,000 + $27,600 = $177,600, against a budget of $180,000: $2,400 favorable, all in supervision."),
      ],
      [
        cell("Production volume variance"),
        num(18000, "Budgeted fixed overhead less fixed overhead applied: $180,000 - (13,500 × $12) = $18,000 unfavorable, or (15,000 - 13,500) × $12. The four variances total $26,840, the underapplied overhead ($350,840 actual - $324,000 applied)."),
      ],
    ]),
    p("**Part 2.** The plant controller's draft memo follows. To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text]."),
    review(
      "overhead-memo",
      rfields(
        ["To:", "Vice President, Operations"],
        ["From:", "Plant Controller"],
        ["Date:", "April 6, Year 2"],
        ["Subject:", "March overhead variances (DRAFT)"],
      ),
      rp("Actual overhead for March was $350,840, against $324,000 applied to production, so overhead was underapplied by $26,840. The main points are below."),
      rp(
        "**Variable overhead.** ",
        segment(
          "efficiency",
          "The efficiency variance is unfavorable because the plant ran more machine hours than the standard allows for the cases it produced.",
          [
            "The efficiency variance is unfavorable because the plant paid more than standard for power, supplies and maintenance labor during March.",
            "The efficiency variance is unfavorable because the plant produced fewer cases than the 30,000 it planned.",
          ],
          "original",
          "The variable overhead efficiency variance prices the 700 machine hours above the 13,500 allowed for 27,000 cases at the standard rate. It measures the overhead that extra hours are assumed to drive, not prices paid (the spending variance) or output below plan (the volume variance).",
        ),
        " The spending variance came mainly from ",
        segment(
          "spending-source",
          "power, whose cost per machine hour ran above standard.",
          [
            "maintenance labor, whose cost per machine hour ran above standard.",
            "supplies and power, whose combined cost per machine hour ran above standard.",
            "the extra machine hours the plant ran in March.",
          ],
          "maintenance labor, whose cost per machine hour ran above standard.",
          "Against a flexible budget for 14,200 hours, power was $96,840 - (14,200 × $6.80) = $280 over, supplies $41,300 - (14,200 × $2.90) = $120 over, and maintenance labor $35,100 - (14,200 × $2.30) = $2,440 over, which fits the overtime on the press repairs. Extra hours are the efficiency variance, not spending.",
        ),
      ),
      rp(
        "**Fixed overhead.** ",
        segment(
          "fixed-spending",
          "Fixed overhead spending was under budget, because a shift supervisor position was vacant for most of the month.",
          [
            "Fixed overhead spending was over budget, because depreciation of the molding equipment rose with the extra machine hours run.",
            "Fixed overhead spending was over budget by the amount of the production volume variance.",
          ],
          "original",
          "Actual fixed overhead of $177,600 was $2,400 under the $180,000 budget. Supervision is the only fixed item that differs, and the vacancy explains it. Depreciation matched its budget, and the volume variance is not spending.",
        ),
        " ",
        segment(
          "volume",
          "The unfavorable production volume variance shows that the plant spent more on fixed overhead than it budgeted, and it should be addressed in the plant's cost reduction plan.",
          [
            "The unfavorable production volume variance reflects output below the 30,000 cases on which the fixed overhead rate was set; it measures unused capacity, not overspending.",
            "The unfavorable production volume variance shows that the plant produced more cases than it planned, which built up excess inventory.",
            "The unfavorable production volume variance shows that the plant used more machine hours than the standard allows, and it should be addressed in the plant's cost reduction plan.",
          ],
          "The unfavorable production volume variance reflects output below the 30,000 cases on which the fixed overhead rate was set; it measures unused capacity, not overspending.",
          "The plant made 27,000 cases, 3,000 fewer than the denominator volume, so 1,500 machine hours of fixed overhead, $18,000, were not applied. Fixed overhead spending was in fact $2,400 under budget, and the shortfall in output traces to Ardent Foods' delayed orders.",
        ),
      ),
      rp(
        "**Combined analysis.** Under a two-way analysis, the budget (controllable) variance is ",
        segment(
          "two-way",
          "$440 unfavorable, the sum of the variable and fixed overhead spending variances.",
          [
            "$8,840 unfavorable, the two spending variances together with the variable overhead efficiency variance.",
            "$2,840 unfavorable, the variable overhead spending variance alone.",
            "$26,840 unfavorable, the total underapplied overhead, since a two-way analysis combines all four variances.",
          ],
          "$8,840 unfavorable, the two spending variances together with the variable overhead efficiency variance.",
          "The two-way budget variance is actual overhead less the flexible budget for standard hours allowed: $350,840 - ($180,000 + 13,500 × $12) = $8,840 unfavorable, or $2,840 + $8,400 - $2,400. The $440 is the three-way spending variance, which leaves out efficiency.",
        ),
      ),
      rp(
        segment(
          "closing",
          "Because the volume variance is outside the plant manager's control, it will be left out of the underapplied overhead that is closed to cost of goods sold at year-end.",
          [
            "Because the volume variance is outside the plant manager's control, it will be closed to retained earnings at year-end.",
            "Because the volume variance is outside the plant manager's control, it will be added to finished goods inventory at year-end.",
          ],
          "delete",
          "Who controls a variance decides who answers for it, not how it is closed. The volume variance is part of the underapplied overhead, and the whole balance is closed to cost of goods sold, or prorated if material. Neither alternative is right, so the sentence should go.",
        ),
        " Ardent Foods has put its spring orders on hold until May, and sales expects volume to be back to plan by June. I recommend that we review the volume variance with sales and senior management.",
      ),
    ),
  ],
};

/* ---- TBS-BAR-00004: sales price, volume and mix variances -------------- */

const salesVariances: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00004",
  title: "Sales variances: price, volume, mix, quantity, market size and share",
  blueprint: "I-A-3",
  skill: "Analysis",
  reference: `${hist}/mix-yield-and-sales-variances`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "sales-budget",
      "Sales Budget",
      p("**Larkhaven Audio Inc.**\n**Sales budget, Year 2**"),
      table(
        ["Model", "Units", "Selling price", "Variable cost per unit", "Contribution margin per unit"],
        [
          ["Aria", "24,000", "$150", "$90", "$60"],
          ["Aria Pro", "16,000", "$250", "$130", "$120"],
          ["**Total**", "**40,000**", "", "", ""],
        ],
        { widths: [null, 100, 120, 160, 190], align: ["left", "right", "right", "right", "right"] },
      ),
      p("The budget assumed that Larkhaven would sell 10% of an industry market of 400,000 powered bookshelf speakers in Year 2. Budgeted fixed costs were $2,150,000."),
    ),
    exhibit(
      "sales-results",
      "Sales Results",
      p("**Larkhaven Audio Inc.**\n**Sales results, Year 2**"),
      table(
        ["Model", "Units sold", "Average selling price", "Revenue"],
        [
          ["Aria", "30,800", "$145", "$4,466,000"],
          ["Aria Pro", "13,200", "$255", "3,366,000"],
          ["**Total**", "**44,000**", "", "**$7,832,000**"],
        ],
        { widths: [null, 120, 190, 160], align: ["left", "right", "right", "right"] },
      ),
      p("Actual variable cost per unit equaled the budget for both models, and actual fixed costs were $2,150,000. According to the Consumer Audio Trade Council, 500,000 powered bookshelf speakers were sold in the industry in Year 2."),
    ),
    exhibit(
      "vp-email",
      "Email from Vice President of Sales",
      fields(
        ["From:", "Callum Reyes, Vice President of Sales"],
        ["To:", "Financial planning and analysis"],
        ["Sent:", "January 18, Year 3"],
        ["Subject:", "Year 2 results"],
      ),
      p("Year 2 was a great year for the sales team. We sold 44,000 speakers, 10% more than budget, and revenue came in $232,000 over budget. The promotional pricing on the Aria brought in a lot of first-time buyers, and the higher list price on the Aria Pro held up well. I'd like the bonus pool for my team to reflect that."),
      p("Callum"),
    ),
  ],
  body: [
    p("Larkhaven Audio Inc. designs and sells two models of powered bookshelf speakers. You are a financial analyst at Larkhaven, and the chief financial officer has asked you to analyze why Year 2 sales results differed from the budget before the sales bonus pool is approved."),
    p("Using the information in the exhibits, complete the tables below. Measure the sales volume, mix, quantity, market size and market share variances in budgeted contribution margin. Enter whole numbers. Enter a favorable variance as a positive number and an unfavorable variance as a negative number, using a leading minus sign."),
    p("**Part 1.** For each model, enter the sales price variance and the sales volume variance."),
    grid("by-model", [250, 280, 285], [
      [head("Model"), head("Sales price variance ($)"), head("Sales volume variance ($)")],
      [
        cell("Aria"),
        num(-154000, "(Actual price - budgeted price) × actual units: ($145 - $150) × 30,800 = -$154,000, unfavorable."),
        num(408000, "(Actual units - budgeted units) × budgeted contribution margin: (30,800 - 24,000) × $60 = $408,000 favorable. Measured at the $150 budgeted price instead, it would be $1,020,000."),
      ],
      [
        cell("Aria Pro"),
        num(66000, "($255 - $250) × 13,200 = $66,000 favorable."),
        num(-336000, "(13,200 - 16,000) × $120 = -$336,000, unfavorable."),
      ],
    ]),
    p("**Part 2.** Enter the total sales mix and sales quantity variances, and divide the sales quantity variance into the market size and market share variances."),
    grid("totals", [470, 345], [
      [head("Variance"), head("Amount ($)")],
      [
        cell("Sales mix variance, both models"),
        num(-264000, "The budgeted mix was 60% Aria (24,000 of 40,000) and 40% Aria Pro; the actual mix was 70% (30,800 of 44,000) and 30%. Aria: (70% - 60%) × 44,000 × $60 = $264,000 favorable. Aria Pro: (30% - 40%) × 44,000 × $120 = $528,000 unfavorable. Net: -$264,000, unfavorable, because sales shifted toward the model with the lower contribution margin."),
      ],
      [
        cell("Sales quantity variance, both models"),
        num(336000, "(Total actual units - total budgeted units) × budgeted average contribution margin. The budgeted average is ($1,440,000 + $1,920,000) ÷ 40,000 = $84, so (44,000 - 40,000) × $84 = $336,000 favorable. With the mix variance it makes up the $72,000 favorable sales volume variance ($408,000 - $336,000)."),
      ],
      [
        cell("Market size variance"),
        num(840000, "(Actual market - budgeted market) × budgeted share × budgeted average contribution margin: (500,000 - 400,000) × 10% × $84 = $840,000 favorable."),
      ],
      [
        cell("Market share variance"),
        num(-504000, "Larkhaven's actual share was 44,000 ÷ 500,000 = 8.8%. (8.8% - 10%) × 500,000 × $84 = -$504,000, unfavorable: a 10% share of the actual market would have been 50,000 units, 6,000 more than Larkhaven sold. Size and share together equal the $336,000 quantity variance."),
      ],
    ]),
    p("**Part 3.** Select the best response to each question in column A."),
    grid("interpretation", [330, 485], [
      [head("Question"), head("Response")],
      [
        cell("Which conclusion about Year 2 sales performance do the variances best support?"),
        pick(
          [
            "Contribution margin beat the budget: units sold rose 10%, and the favorable sales quantity variance shows that Larkhaven gained share of its market",
            "Contribution margin fell $16,000 short of budget: the market grew, but Larkhaven lost share and sold more of the lower-margin Aria",
            "Contribution margin fell short of the budget only because of the Aria discount; the volume and the mix of sales were both better than budget",
            "Contribution margin beat the budget by $232,000, the amount by which revenue exceeded the budget, because variable costs per unit were on budget",
          ],
          "Contribution margin fell $16,000 short of budget: the market grew, but Larkhaven lost share and sold more of the lower-margin Aria",
          "Budgeted contribution margin was (24,000 × $60) + (16,000 × $120) = $3,360,000; actual was 30,800 × $55 + 13,200 × $125 = $3,344,000, $16,000 short. That is the price variances (-$88,000) plus the volume variance ($72,000). The volume gain came from a market that grew 25%, partly offset by a lost share, and the shift toward the lower-margin Aria cost $264,000. Revenue rose, but revenue does not measure profit.",
        ),
      ],
      [
        cell("Which variance best measures how the sales team performed against its competitors?"),
        pick(
          ["Sales price variance", "Sales quantity variance", "Market size variance", "Market share variance"],
          "Market share variance",
          "The market share variance isolates the effect of winning or losing share of the market that actually existed, which is what competitors affect. The market size variance reflects industry demand, largely outside management's control, and the quantity variance mixes the two. Larkhaven's share fell from the planned 10% to 8.8%.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00005: absorption and variable costing --------------------- */

const absorptionVariable: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00005",
  title: "Absorption and variable costing: operating income over two years",
  blueprint: "I-A-3",
  skill: "Application",
  reference: `${hist}/activity-based-and-variable-costing`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "cost-data",
      "Cost and Production Data",
      p("**Mossburn Grill Co.**\n**Cost and production data, Years 1 and 2**"),
      table(
        ["Item", "Each year"],
        [
          ["Selling price per grill", "$400"],
          ["Direct materials per grill", "$90"],
          ["Direct labor per grill", "$45"],
          ["Variable manufacturing overhead per grill", "$25"],
          ["Fixed manufacturing overhead", "$1,200,000"],
          ["Variable selling expenses per grill sold", "$20"],
          ["Fixed selling and administrative expenses", "$900,000"],
          ["Normal capacity", "20,000 grills"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
      table(
        ["Grills", "Year 1", "Year 2"],
        [
          ["Inventory, January 1", "0", "3,000"],
          ["Produced", "20,000", "15,000"],
          ["Sold", "17,000", "16,500"],
          ["Inventory, December 31", "3,000", "1,500"],
        ],
        { widths: [null, 150, 150], align: MONEY3 },
      ),
      p("Mossburn has no work in process at the end of either year. Costs per unit and in total were the same in both years."),
    ),
    exhibit(
      "policy",
      "Inventory Costing Policy",
      p("**Mossburn Grill Co.**\n**Accounting policy: inventory (excerpt)**"),
      p("For external reporting, inventory is measured under U.S. GAAP using absorption costing and the first-in, first-out (FIFO) method. Fixed manufacturing overhead is allocated to units produced on the basis of the normal capacity of the plant."),
      p("For internal reporting, the management team receives variable costing income statements in a contribution margin format."),
    ),
    exhibit(
      "controller-email",
      "Email from Controller",
      fields(
        ["From:", "Imogen Hartwell, Controller"],
        ["To:", "Financial analyst"],
        ["Sent:", "January 22, Year 3"],
        ["Subject:", "Year 2 income under both methods"],
      ),
      p("A strike at our main steel supplier stopped the line for 13 weeks in Year 2, which is why we made only 15,000 grills. Management considers that abnormally low production; normal capacity is still 20,000 grills a year. The plant itself was not damaged."),
      p("The plant manager's bonus is 2% of operating income as reported in our GAAP financial statements. The CFO is proposing to base it on variable costing income instead, starting in Year 3. Could you prepare both incomes for Years 1 and 2 so we can discuss?"),
      p("Imogen"),
    ),
  ],
  body: [
    p("Mossburn Grill Co. manufactures gas grills in one plant. You are a financial analyst at Mossburn, and the controller has asked you to compare operating income under absorption costing and variable costing for Years 1 and 2."),
    p("**Part 1.** Using the information in the exhibits, enter each amount in column A for each year. Enter whole numbers."),
    grid("incomes", [410, 200, 205], [
      [head("Item"), head("Year 1 ($)"), head("Year 2 ($)")],
      [
        cell("Operating income under variable costing"),
        num(1640000, "Contribution margin per grill is $400 - $160 - $20 = $220. 17,000 × $220 = $3,740,000, less fixed manufacturing overhead of $1,200,000 and fixed selling and administrative expenses of $900,000: $1,640,000."),
        num(1530000, "16,500 × $220 = $3,630,000, less $1,200,000 and $900,000: $1,530,000. Variable costing expenses all fixed overhead in the year it is incurred, so the strike affects only the units sold."),
      ],
      [
        cell("Operating income under absorption costing"),
        num(1820000, "Fixed overhead is $1,200,000 ÷ 20,000 = $60 per grill, so a grill costs $220. Sales $6,800,000 - cost of goods sold (17,000 × $220) $3,740,000 - selling and administrative (17,000 × $20 + $900,000) $1,240,000 = $1,820,000. It exceeds variable costing income by the 3,000 grills added to inventory × $60 = $180,000."),
        num(1440000, "The rate stays at $60 because production was abnormally low. Sales $6,600,000 - cost of goods sold (16,500 × $220) $3,630,000 - unallocated fixed overhead $300,000 - selling and administrative (16,500 × $20 + $900,000) $1,230,000 = $1,440,000. It is $90,000 below variable costing income, the 1,500 grills taken out of inventory × $60."),
      ],
      [
        cell("Ending inventory under absorption costing"),
        num(660000, "3,000 grills × ($160 + $60) = $660,000. Under variable costing it would be 3,000 × $160 = $480,000."),
        num(330000, "1,500 grills × $220 = $330,000. Spreading the year's fixed overhead over the 15,000 grills made ($80 a grill) would carry part of the strike's cost in inventory, at $360,000."),
      ],
    ]),
    p("**Part 2.** Enter the amount of Year 2 fixed manufacturing overhead that is not allocated to the grills produced in Year 2 under absorption costing. Enter a whole number, or a zero if all of it is allocated."),
    grid("unallocated", [470, 345], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Year 2 fixed manufacturing overhead not allocated to production"),
        num(300000, "U.S. GAAP (ASC 330) does not raise the fixed overhead per unit when production is abnormally low. The 15,000 grills absorb 15,000 × $60 = $900,000, and the other $300,000 ($1,200,000 - $900,000, or 5,000 grills of idle capacity × $60) is expensed in Year 2 as incurred."),
      ],
    ]),
    p("**Part 3.** Select the best response to each question in column A."),
    grid("questions", [380, 435], [
      [head("Question"), head("Response")],
      [
        cell("For Years 1 and 2 combined, how does operating income under absorption costing compare with operating income under variable costing?"),
        pick(
          [
            "Higher by $90,000",
            "Higher by $180,000",
            "Lower by $210,000",
            "The same, because the two methods differ only in timing",
          ],
          "Higher by $90,000",
          "Absorption costing income totals $1,820,000 + $1,440,000 = $3,260,000, and variable costing income $1,640,000 + $1,530,000 = $3,170,000. The $90,000 is the fixed overhead still in the 1,500 grills on hand at the end of Year 2 (1,500 × $60); the two methods agree only once that inventory is sold. The unallocated $300,000 is expensed under both methods, so it does not create a difference.",
        ),
      ],
      [
        cell("Which reason best supports the CFO's proposal to base the plant manager's bonus on variable costing income?"),
        pick(
          [
            "Variable costing is the method that U.S. GAAP requires for external reporting, so the bonus would match the reported results",
            "Variable costing income moves with sales, so producing more grills than customers buy cannot raise it",
            "Variable costing allocates fixed manufacturing overhead to inventory on the basis of normal capacity",
            "Variable costing income is higher than absorption costing income in every year, so the plant manager would earn a larger bonus",
          ],
          "Variable costing income moves with sales, so producing more grills than customers buy cannot raise it",
          "Under absorption costing, producing more than is sold defers fixed overhead in inventory and raises income, as in Year 1, so a bonus on that income rewards building inventory. Variable costing expenses fixed overhead as incurred. It is not GAAP for external reporting, it allocates no fixed overhead to inventory, and it was lower than absorption income in Year 1.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00006: activity-based costing ------------------------------- */

const HIERARCHY = ["Unit-level", "Batch-level", "Product-sustaining", "Facility-level"];
const level = picker(HIERARCHY);

const activityBasedCosting: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00006",
  title: "Activity-based costing: overhead and unit costs of two products",
  blueprint: "I-A-3",
  skill: "Application",
  reference: `${hist}/activity-based-and-variable-costing`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "cost-pools",
      "Overhead Cost Pools",
      p("**Larchmont Valve Co.**\n**Manufacturing overhead by activity, Year 2 budget**"),
      table(
        ["Activity", "Overhead cost", "Cost driver", "Total driver volume"],
        [
          ["Machining", "$720,000", "Machine hours", "36,000"],
          ["Machine setups", "360,000", "Number of setups", "450"],
          ["Material handling", "240,000", "Number of material moves", "1,200"],
          ["Quality inspection", "300,000", "Inspection hours", "2,000"],
          ["Engineering changes", "180,000", "Number of engineering change orders", "90"],
          ["**Total**", "**$1,800,000**", "", ""],
        ],
        { widths: [null, 140, 250, 160], align: ["left", "right", "left", "right"] },
      ),
      p("Larchmont now applies all manufacturing overhead with a plantwide rate per direct labor hour, based on 60,000 budgeted direct labor hours. Each setup prepares a machine for a production run of one product, whatever the run's size."),
    ),
    exhibit(
      "product-data",
      "Product Data",
      p("**Larchmont Valve Co.**\n**Product data, Year 2 budget**"),
      table(
        ["", "Standard ball valve", "Custom control valve"],
        [
          ["Units produced and sold", "40,000", "5,000"],
          ["Direct materials per unit", "$40.00", "$90.00"],
          ["Direct labor hours per unit", "1.25", "2.00"],
          ["Direct labor hours in total", "50,000", "10,000"],
          ["Machine hours", "28,000", "8,000"],
          ["Setups", "150", "300"],
          ["Material moves", "500", "700"],
          ["Inspection hours", "800", "1,200"],
          ["Engineering change orders", "20", "70"],
        ],
        { widths: [null, 190, 190], align: MONEY3 },
      ),
      p("All direct labor is paid $24.00 an hour."),
    ),
    exhibit(
      "pricing-email",
      "Email from Vice President of Sales",
      fields(
        ["From:", "Tobias Lindqvist, Vice President of Sales"],
        ["To:", "Controller"],
        ["Sent:", "March 3, Year 2"],
        ["Subject:", "Pricing"],
      ),
      p("We keep losing standard ball valve orders to Brennick Controls, which is quoting $115 against our $130. Meanwhile we win nearly every custom control valve bid at $260, and no competitor seems to want that work. Before I cut prices, can you tell me what each valve really costs us?"),
    ),
  ],
  body: [
    p("Larchmont Valve Co. makes a high-volume standard ball valve and a low-volume custom control valve. You are a cost analyst at Larchmont. The controller has asked you to compare the product costs under the current plantwide rate with the costs under an activity-based costing (ABC) system built from the Year 2 budget."),
    p("**Part 1.** Using the information in the exhibits, enter in each column the amount per unit for each product. Full manufacturing cost is direct materials, direct labor and manufacturing overhead. Round to the nearest cent."),
    grid("unit-costs", [230, 195, 195, 195], [
      [
        head("Product"),
        head("Overhead per unit, plantwide rate ($)"),
        head("Overhead per unit, ABC ($)"),
        head("Full manufacturing cost per unit, ABC ($)"),
      ],
      [
        cell("Standard ball valve"),
        num(37.5, "The plantwide rate is $1,800,000 ÷ 60,000 direct labor hours = $30.00 per hour. The standard valve uses 1.25 hours, so it carries 1.25 × $30.00 = $37.50 of overhead.", decimals(2)),
        num(23.5, "Activity rates: machining $720,000 ÷ 36,000 = $20 per machine hour; setups $360,000 ÷ 450 = $800; moves $240,000 ÷ 1,200 = $200; inspection $300,000 ÷ 2,000 = $150 per hour; engineering changes $180,000 ÷ 90 = $2,000. Standard valve: (28,000 × $20) + (150 × $800) + (500 × $200) + (800 × $150) + (20 × $2,000) = $940,000, and $940,000 ÷ 40,000 = $23.50.", decimals(2)),
        num(93.5, "$40.00 of materials + 1.25 hours × $24.00 = $30.00 of labor + $23.50 of overhead = $93.50. Under the plantwide rate it would be $107.50.", decimals(2)),
      ],
      [
        cell("Custom control valve"),
        num(60, "2.00 direct labor hours × $30.00 = $60.00 of overhead per unit.", decimals(2)),
        num(172, "(8,000 × $20) + (300 × $800) + (700 × $200) + (1,200 × $150) + (70 × $2,000) = $160,000 + $240,000 + $140,000 + $180,000 + $140,000 = $860,000, and $860,000 ÷ 5,000 = $172.00. The two products' ABC overhead totals $1,800,000, as it should.", decimals(2)),
        num(310, "$90.00 of materials + 2.00 hours × $24.00 = $48.00 of labor + $172.00 of overhead = $310.00. Under the plantwide rate it would be $198.00.", decimals(2)),
      ],
    ]),
    p("**Part 2.** For each activity in column A, select in column B the level of the cost hierarchy at which it consumes resources. " + ANY_TIMES),
    grid("hierarchy", [470, 345], [
      [head("Activity"), head("Level")],
      [
        cell("Machining, driven by machine hours"),
        level("Unit-level", "Every valve needs its own machining time, so the cost rises with each unit made. Machine hours are a volume-based driver."),
      ],
      [
        cell("Machine setups, driven by the number of setups"),
        level("Batch-level", "A setup is done once for each production run, whatever its size, so its cost follows the number of batches, not the number of units."),
      ],
      [
        cell("Engineering changes, driven by the number of engineering change orders"),
        level("Product-sustaining", "Engineering change orders keep a product's design and specifications current. Their cost supports a product line whatever its volume or the number of batches run."),
      ],
    ]),
    p("**Part 3.** Select the conclusion best supported by your analysis."),
    grid("conclusion", [330, 485], [
      [head("Question"), head("Conclusion")],
      [
        cell("What does the ABC analysis show about the pricing problem the vice president of sales describes?"),
        pick(
          [
            "The plantwide rate undercosts the standard valve, so Larchmont cannot meet the $115 price without a loss",
            "The plantwide rate overcosts the standard valve and undercosts the custom valve, which sells below its cost",
            "Both valves cost about the same under either method, so the lost orders reflect the competitor's pricing alone",
            "The custom valve is profitable at $260, because its overhead per unit is only $60.00",
          ],
          "The plantwide rate overcosts the standard valve and undercosts the custom valve, which sells below its cost",
          "Under ABC the standard valve costs $93.50, not $107.50, so a $115 price still covers its manufacturing cost; the custom valve costs $310.00, not $198.00, so the $260 price is $50.00 below cost. The custom valve uses 22% of the machine hours but two-thirds of the setups and most of the engineering changes, which a labor-hour rate spreads onto the standard valve. That is why Larchmont loses the standard work and wins the custom work no one else wants.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00007: process costing --------------------------------------- */

const PROCESS_ACCOUNTS = [
  "Accounts Payable",
  "Cost of Goods Sold",
  "Finished Goods",
  "Manufacturing Overhead",
  "Raw Materials",
  "Wages Payable",
  "Work in Process - Mixing",
  "Work in Process - Tinting",
];

const processCosting: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00007",
  title: "Process costing: equivalent units and costs under weighted average and FIFO",
  blueprint: "I-A-3",
  skill: "Application",
  reference: `${hist}/costing-methods`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "production-report",
      "Mixing Department Production Data",
      p("**Glenmoor Paints Inc.**\n**Mixing Department, production data, May, Year 2**"),
      table(
        ["Gallons", "Physical units", "Conversion complete"],
        [
          ["Work in process, May 1", "6,000", "30%"],
          ["Started in May", "44,000", ""],
          ["Completed and transferred to Tinting", "42,000", "100%"],
          ["Work in process, May 31", "8,000", "75%"],
        ],
        { widths: [null, 160, 190], align: MONEY3 },
      ),
      p("All materials (resins, pigments and solvents) are added at the start of the process. Conversion costs are added evenly throughout it. The percentages for work in process show the conversion work done to date. No gallons were lost or spoiled in May."),
    ),
    exhibit(
      "cost-data",
      "Mixing Department Cost Data",
      p("**Glenmoor Paints Inc.**\n**Mixing Department, costs, May, Year 2**"),
      table(
        ["Costs", "Materials", "Conversion"],
        [
          ["Work in process, May 1", "$34,500", "$12,120"],
          ["Direct materials added in May", "264,000", ""],
          ["Direct labor in May", "", "98,400"],
          ["Manufacturing overhead applied in May", "", "225,000"],
        ],
        { widths: [null, 160, 160], align: MONEY3 },
      ),
      p("The Tinting Department, which adds color bases and cans the paint, incurred conversion costs of $187,000 in May."),
    ),
    exhibit(
      "controller-note",
      "Note from Controller",
      fields(
        ["From:", "Priya Venkataraman, Controller"],
        ["To:", "Cost accountant"],
        ["Date:", "June 3, Year 2"],
        ["Subject:", "May production cost report"],
      ),
      p("We cost the Mixing Department with the weighted average method, and the entry for May's transfer to Tinting should be made on that basis as usual. Our new plant manager would like us to consider FIFO, so please also show me what the May figures would be under FIFO."),
    ),
  ],
  body: [
    p("Glenmoor Paints Inc. makes interior house paint in two departments, Mixing and Tinting, and uses process costing. You are a cost accountant at Glenmoor, preparing the Mixing Department's production cost report for May, Year 2."),
    p("**Part 1.** Using the information in the exhibits, enter each amount in column A under the weighted average method and under the first-in, first-out (FIFO) method. Enter equivalent units and costs as whole numbers, and the cost per equivalent unit to the nearest cent."),
    grid("cost-report", [370, 220, 225], [
      [head("Item"), head("Weighted average"), head("FIFO")],
      [
        cell("Equivalent units of conversion"),
        num(48000, "Weighted average counts all the work in the units completed and in ending inventory: 42,000 + (8,000 × 75%) = 48,000."),
        num(46200, "FIFO counts only May's work: finishing beginning inventory, 6,000 × 70% = 4,200; starting and completing 42,000 - 6,000 = 36,000; and ending inventory, 8,000 × 75% = 6,000. Total 46,200, or 48,000 less the 1,800 equivalent units done in April (6,000 × 30%)."),
      ],
      [
        cell("Cost per equivalent unit of conversion ($)"),
        num(6.99, "($12,120 + $98,400 + $225,000) ÷ 48,000 = $335,520 ÷ 48,000 = $6.99. Weighted average includes the conversion cost in beginning inventory.", decimals(2)),
        num(7, "May's conversion cost only: ($98,400 + $225,000) ÷ 46,200 = $323,400 ÷ 46,200 = $7.00.", decimals(2)),
      ],
      [
        cell("Cost of gallons completed and transferred to Tinting ($)"),
        num(544320, "Materials: ($34,500 + $264,000) ÷ (42,000 + 8,000) = $5.97 per equivalent unit. 42,000 × ($5.97 + $6.99) = 42,000 × $12.96 = $544,320."),
        num(544020, "Materials cost $264,000 ÷ 44,000 equivalent units (36,000 + 8,000; beginning gallons already had theirs) = $6.00. Beginning inventory: $34,500 + $12,120 + 4,200 × $7.00 = $76,020. Started and completed: 36,000 × $13.00 = $468,000. Total $544,020."),
      ],
      [
        cell("Cost of work in process, May 31 ($)"),
        num(89700, "8,000 × $5.97 = $47,760 of materials and 6,000 × $6.99 = $41,940 of conversion: $89,700. With the $544,320 transferred out, it accounts for all $634,020 of cost."),
        num(90000, "8,000 × $6.00 = $48,000 of materials and 6,000 × $7.00 = $42,000 of conversion: $90,000. With the $544,020 transferred out, it accounts for all $634,020 of cost."),
      ],
    ]),
    p("**Part 2.** Select the best explanation of the difference between the two methods' cost per equivalent unit of conversion."),
    grid("explanation", [330, 485], [
      [head("Question"), head("Explanation")],
      [
        cell("Why is the FIFO cost per equivalent unit of conversion higher than the weighted average cost?"),
        pick(
          [
            "FIFO counts more equivalent units of conversion than weighted average does, because it includes the work done in April on beginning inventory",
            "FIFO reflects May's costs alone, while weighted average blends in the lower April cost of the work in beginning inventory",
            "FIFO includes the conversion cost in beginning inventory in the numerator, and weighted average leaves it out",
            "FIFO assigns the materials in beginning inventory to conversion, which raises the conversion cost",
          ],
          "FIFO reflects May's costs alone, while weighted average blends in the lower April cost of the work in beginning inventory",
          "The 1,800 equivalent units of conversion in beginning inventory cost $12,120 ÷ 1,800 = $6.73 each in April, less than May's $7.00. Weighted average spreads that cost and that work over all 48,000 units, which pulls its rate down to $6.99. FIFO counts fewer equivalent units (46,200), and it is weighted average that includes the beginning cost.",
        ),
      ],
    ]),
    p("**Part 3.** Prepare the journal entry to record the transfer of the gallons completed in May from Mixing to Tinting, on the basis Glenmoor uses. Select an account in the Account Name column and enter the amount in the Debit or the Credit column of the same line. Enter whole numbers."),
    journal(
      "transfer",
      PROCESS_ACCOUNTS,
      [dr("Work in Process - Tinting", 544320), cr("Work in Process - Mixing", 544320)],
      [
        "Glenmoor uses weighted average, so the 42,000 gallons move at $544,320.",
        "The gallons go on to Tinting for more work, not to Finished Goods, and become Tinting's transferred-in cost.",
      ],
    ),
  ],
};

/* ---- TBS-BAR-00008: job order costing ------------------------------------- */

const JOB_ACCOUNTS = [
  "Accounts Payable",
  "Cost of Goods Sold",
  "Finished Goods",
  "Manufacturing Overhead",
  "Raw Materials",
  "Retained Earnings",
  "Sales Revenue",
  "Wages Payable",
  "Work in Process",
];

const jobOrderCosting: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00008",
  title: "Job order costing: applied overhead, underapplied overhead and cost of goods sold",
  blueprint: "I-A-3",
  skill: "Application",
  reference: `${hist}/costing-methods`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "overhead-budget",
      "Overhead Rate Worksheet",
      p("**Ashgrove Millwork Inc.**\n**Predetermined overhead rate, Year 2 (prepared December, Year 1)**"),
      table(
        ["Estimate for Year 2", "Amount"],
        [
          ["Manufacturing overhead", "$1,080,000"],
          ["Direct labor hours", "36,000"],
          ["Direct labor cost", "$1,008,000"],
        ],
        { widths: [null, 200], align: ["left", "right"] },
      ),
      p("Overhead is applied to jobs on direct labor hours. Any over- or underapplied overhead is closed to cost of goods sold at year-end, because the balance has always been immaterial."),
    ),
    exhibit(
      "cost-records",
      "Year 2 Cost Records",
      p("**Ashgrove Millwork Inc.**\n**Selected costs, year ended December 31, Year 2**"),
      table(
        ["Cost", "Amount"],
        [
          ["Cabinetmakers' pay for 37,500 hours worked on jobs, at the regular rate of $28", "$1,050,000"],
          ["Overtime premium paid to cabinetmakers in the fall peak season (no job was a rush order)", "26,000"],
          ["Wages of shop supervisors, maintenance staff and material handlers", "336,000"],
          ["Glue, hardware, sandpaper and finishes used in the shop", "104,000"],
          ["Depreciation of shop equipment", "310,000"],
          ["Shop utilities", "214,000"],
          ["Shop rent and insurance", "156,000"],
          ["Sales commissions", "180,000"],
          ["Depreciation of office equipment", "42,000"],
          ["Freight on deliveries to customers", "38,000"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "job-summary",
      "Job Cost Summary",
      p("**Ashgrove Millwork Inc.**\n**Job cost summary, December 31, Year 2**"),
      table(
        ["Job", "Cost brought forward from Year 1", "Direct materials, Year 2", "Direct labor hours, Year 2", "Status at December 31, Year 2"],
        [
          ["711", "$46,000", "$18,000", "900", "Completed and delivered"],
          ["802", "", "64,000", "2,200", "In process"],
          ["805", "", "52,000", "1,600", "Completed, awaiting delivery"],
          ["806", "", "31,000", "1,000", "In process"],
          ["All other Year 2 jobs", "", "1,215,000", "31,800", "Completed and delivered"],
          ["**Total**", "**$46,000**", "**$1,380,000**", "**37,500**", ""],
        ],
        { widths: [null, 150, 140, 140, 210], align: ["left", "right", "right", "right", "left"] },
      ),
      p("Job 711 was the only job in process at January 1, Year 2, and no finished jobs were on hand at that date. Direct labor is charged to jobs at the regular rate of $28 an hour."),
    ),
  ],
  body: [
    p("Ashgrove Millwork Inc. builds custom cabinetry and millwork for commercial buildings and uses a job order costing system with normal costing. You are a staff accountant at Ashgrove, preparing the year-end entries and balances for Year 2."),
    p("**Part 1.** Using the information in the exhibits, enter each amount in column A. Enter whole numbers. Enter underapplied overhead as a positive number and overapplied overhead as a negative number, using a leading minus sign."),
    grid("job-costing", [530, 285], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Predetermined overhead rate per direct labor hour"),
        num(30, "Estimated overhead ÷ estimated direct labor hours: $1,080,000 ÷ 36,000 = $30 per hour. The rate is set from the estimates made before the year began, not from actual results."),
      ],
      [
        cell("Actual manufacturing overhead for Year 2"),
        num(1146000, "Indirect labor $336,000 + overtime premium $26,000 + indirect materials $104,000 + depreciation $310,000 + utilities $214,000 + rent and insurance $156,000 = $1,146,000. The overtime premium is overhead because no job caused it. Commissions, office depreciation and delivery freight are selling and administrative costs, and regular-rate pay for hours on jobs is direct labor."),
      ],
      [
        cell("Manufacturing overhead applied to jobs in Year 2"),
        num(1125000, "Actual direct labor hours × the predetermined rate: 37,500 × $30 = $1,125,000."),
      ],
      [
        cell("Underapplied (overapplied) overhead"),
        num(21000, "$1,146,000 actual - $1,125,000 applied = $21,000 underapplied, a debit balance in Manufacturing Overhead. Leaving out the overtime premium would make overhead appear $5,000 overapplied."),
      ],
      [
        cell("Work in process, December 31, Year 2"),
        num(280600, "Each direct labor hour adds $28 of labor and $30 of overhead, $58 in all. Job 802: $64,000 + 2,200 × $58 = $191,600. Job 806: $31,000 + 1,000 × $58 = $89,000. Total $280,600."),
      ],
      [
        cell("Finished goods, December 31, Year 2"),
        num(144800, "Job 805: $52,000 + 1,600 × $58 = $144,800."),
      ],
      [
        cell("Cost of goods sold for Year 2, after closing the over- or underapplied overhead"),
        num(3196600, "Job 711: $46,000 + $18,000 + 900 × $58 = $116,200. Other jobs: $1,215,000 + 31,800 × $58 = $3,059,400. Normal cost of goods sold is $3,175,600, and closing the $21,000 of underapplied overhead raises it to $3,196,600."),
      ],
    ]),
    p("**Part 2.** Prepare the summary journal entries below. Select an account in the Account Name column and enter the amount in the Debit or the Credit column of the same line. Enter whole numbers."),
    p("**1.** The cost of the jobs completed in Year 2."),
    journal(
      "jobs-completed",
      JOB_ACCOUNTS,
      [dr("Finished Goods", 3320400), cr("Work in Process", 3320400)],
      [
        "Cost of goods manufactured is beginning work in process plus the costs added, less ending work in process: $46,000 + $1,380,000 + $1,050,000 + $1,125,000 - $280,600 = $3,320,400.",
        "It equals the cost of the completed jobs: those delivered, $3,175,600, and Job 805, $144,800.",
      ],
    ),
    p("**2.** The disposition of the over- or underapplied overhead at December 31, Year 2."),
    journal(
      "close-overhead",
      JOB_ACCOUNTS,
      [dr("Cost of Goods Sold", 21000), cr("Manufacturing Overhead", 21000)],
      [
        "Manufacturing Overhead has a $21,000 debit balance (underapplied). Ashgrove's policy closes the immaterial balance to cost of goods sold, so Cost of Goods Sold is debited and the overhead account credited to zero.",
        "The balance is about 1.9% of applied overhead ($21,000 ÷ $1,125,000), so proration among the inventories and cost of goods sold is not required.",
      ],
    ),
  ],
};

/* ---- TBS-BAR-00009: non-GAAP measures --------------------------------------- */

const nonGaapMeasures: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00009",
  title: "Non-GAAP measures: EBITDA, adjusted EBITDA and free cash flow in MD&A",
  blueprint: "I-A-2",
  skill: "Analysis",
  reference: `${hist}/non-financial-and-non-gaap-measures`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "operations",
      "Consolidated Statement of Operations",
      p("**Calderline Freight Corp.**\n**Consolidated Statement of Operations**\n**Year Ended December 31, Year 2**\n(In thousands, except per-share amounts)"),
      table(
        ["", "Year 2"],
        [
          ["Revenue", "$486,000"],
          ["Cost of services, exclusive of depreciation and amortization", "352,000"],
          ["Selling, general and administrative, including stock-based compensation of $6,400", "58,600"],
          ["Depreciation", "24,800"],
          ["Amortization of intangible assets", "5,200"],
          ["Restructuring charges", "7,500"],
          ["Impairment of capitalized software", "2,100"],
          ["Gain on sale of Millbrook warehouse", "(4,300)"],
          ["**Operating income**", "**40,100**"],
          ["Interest expense", "9,600"],
          ["**Income before income taxes**", "**30,500**"],
          ["Income tax expense", "7,320"],
          ["**Net income**", "**$23,180**"],
          ["Diluted earnings per share (25,000 diluted shares)", "$0.93"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p("Restructuring charges of $4,900 were also recognized in Year 1, for the closing of the Ridgefield terminal. The Year 2 charges relate to the consolidation of two regional terminals."),
    ),
    exhibit(
      "cash-flows",
      "Selected Cash Flow Data",
      p("**Calderline Freight Corp.**\n**Selected amounts from the Consolidated Statement of Cash Flows, Year 2**\n(In thousands)"),
      table(
        ["", "Year 2"],
        [
          ["Net cash provided by operating activities", "$58,900"],
          ["Purchases of property and equipment", "(21,400)"],
          ["Proceeds from sale of Millbrook warehouse", "9,800"],
          ["Repayments of long-term debt", "(15,000)"],
          ["Dividends paid", "(6,000)"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "policy",
      "Non-GAAP Disclosure Policy",
      p("**Calderline Freight Corp.**\n**Disclosure committee policy on non-GAAP financial measures (excerpt)**"),
      p("**Definitions.** These definitions have been used without change since Year 1."),
      ul(
        "EBITDA: net income before interest expense, income tax expense, depreciation and amortization.",
        "Adjusted EBITDA: EBITDA excluding restructuring charges, impairment losses, stock-based compensation, and gains and losses on sales of property and equipment.",
        "Free cash flow: net cash provided by operating activities less purchases of property and equipment.",
      ),
      p("**Requirements of Regulation S-K, Item 10(e), summarized.** When a non-GAAP financial measure is included in a filing with the SEC, the filing must present the most directly comparable GAAP measure with equal or greater prominence, a quantitative reconciliation to that measure, and a statement of why management believes the non-GAAP measure is useful to investors. A filing may not adjust a non-GAAP performance measure to eliminate or smooth items identified as non-recurring, infrequent or unusual when the item is reasonably likely to recur within two years or a similar item occurred within the prior two years, and may not present non-GAAP measures on the face of the financial statements or in the notes to them."),
      p("**SEC staff positions on Item 10(e), summarized.** A measure titled EBIT or EBITDA must be calculated exactly as its title says, starting from net income; a measure with any other adjustment needs a different title, such as Adjusted EBITDA. A non-GAAP liquidity measure may not be presented on a per-share basis. The bar on items identified as non-recurring, infrequent or unusual turns on how the item is described: a company that may not describe a charge that way may still adjust for it, provided the measure is not misleading."),
    ),
  ],
  body: [
    p("Calderline Freight Corp., an issuer, provides truckload and warehousing services. You are a senior accountant in Calderline's SEC reporting group, and you are reviewing the non-GAAP section of management's discussion and analysis (MD&A) in the draft annual report on Form 10-K for the year ended December 31, Year 2."),
    p("**Part 1.** Using the information in the exhibits, compute each measure for Year 2 as Calderline defines it. Enter amounts in thousands of dollars, as whole numbers."),
    grid("measures", [470, 345], [
      [head("Measure"), head("Year 2 (in thousands of $)")],
      [
        cell("EBITDA"),
        num(70100, "Net income $23,180 + interest $9,600 + income taxes $7,320 + depreciation $24,800 + amortization $5,200 = $70,100. Equivalently, operating income $40,100 + $24,800 + $5,200. Restructuring charges are not part of EBITDA; adding them back as well gives $77,600."),
      ],
      [
        cell("Adjusted EBITDA"),
        num(81800, "$70,100 + restructuring $7,500 + impairment $2,100 + stock-based compensation $6,400 - gain on sale $4,300 = $81,800. The definition excludes gains as well as losses on sales of property, so the warehouse gain comes out; leaving it in gives $86,100."),
      ],
      [
        cell("Free cash flow"),
        num(37500, "$58,900 - $21,400 = $37,500. Proceeds from the warehouse sale are not in the definition (adding them gives $47,300), and debt repayments and dividends are uses of free cash flow, not deductions in measuring it."),
      ],
    ]),
    p("**Part 2.** The draft MD&A section follows. To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text]."),
    review(
      "mdna",
      rfields(
        ["Document:", "Form 10-K, Year 2, Item 7 (DRAFT)"],
        ["Section:", "Non-GAAP financial measures"],
      ),
      rp(
        segment(
          "prominence",
          "Year 2 was a record year for Adjusted EBITDA, our primary measure of performance.",
          [
            "Year 2 was a record year for Adjusted EBITDA and EBITDA, our primary measures of performance.",
            "Net income for Year 2 was $23.2 million, or $0.93 per diluted share. Adjusted EBITDA, a non-GAAP measure, is discussed below.",
            "Year 2 was a record year for Adjusted EBITDA, our primary measure of performance, which this section discusses in place of net income.",
          ],
          "Net income for Year 2 was $23.2 million, or $0.93 per diluted share. Adjusted EBITDA, a non-GAAP measure, is discussed below.",
          "The most directly comparable GAAP measure must be presented with equal or greater prominence. Leading with a record for Adjusted EBITDA, with no GAAP measure before or beside it, gives the non-GAAP measure greater prominence; the revision puts net income first and labels Adjusted EBITDA as non-GAAP.",
        ),
        " We use three non-GAAP measures: EBITDA, Adjusted EBITDA and free cash flow.",
      ),
      rp(
        segment(
          "ebitda",
          "EBITDA is net income before interest, income taxes, depreciation, amortization and restructuring charges.",
          [
            "EBITDA is net income before interest, income taxes, depreciation and amortization.",
            "EBITDA is operating income before depreciation, amortization and restructuring charges.",
            "EBITDA is net income before interest, income taxes, depreciation, amortization and impairment losses.",
          ],
          "EBITDA is net income before interest, income taxes, depreciation and amortization.",
          "A measure called EBITDA must be calculated as its name says, starting from net income, and that is also Calderline's definition. Any further adjustment, such as restructuring or impairment, belongs in a measure with another title, such as Adjusted EBITDA.",
        ),
        " Adjusted EBITDA is EBITDA excluding ",
        segment(
          "non-recurring",
          "non-recurring restructuring charges,",
          [
            "restructuring charges,",
            "non-recurring restructuring charges, which management does not expect to recur in Year 3,",
            "non-recurring and infrequent restructuring charges,",
          ],
          "restructuring charges,",
          "Calderline recognized restructuring charges in Year 1 as well, so a similar item occurred within the prior two years, and the Year 2 charges may not be called non-recurring or infrequent. The bar turns on the description, not the adjustment, so the exclusion in Calderline's definition stays and only the label goes. Deleting the passage would drop an adjustment the definition requires.",
        ),
        " impairment losses, stock-based compensation, and gains and losses on sales of property and equipment. ",
        segment(
          "one-sided",
          "In Year 2, Adjusted EBITDA excluded the restructuring charges, the impairment of capitalized software and stock-based compensation, but not the gain on the sale of our Millbrook warehouse, which reflects the value of our real estate.",
          [
            "In Year 2, Adjusted EBITDA excluded the restructuring charges, the impairment of capitalized software, stock-based compensation and the gain on the sale of our Millbrook warehouse.",
            "In Year 2, Adjusted EBITDA excluded the gain on the sale of our Millbrook warehouse, but not the restructuring charges, the impairment of capitalized software or stock-based compensation.",
            "In Year 2, Adjusted EBITDA excluded the restructuring charges and the impairment of capitalized software, but not stock-based compensation or the gain on the sale of our Millbrook warehouse.",
          ],
          "In Year 2, Adjusted EBITDA excluded the restructuring charges, the impairment of capitalized software, stock-based compensation and the gain on the sale of our Millbrook warehouse.",
          "Calderline's unchanged definition excludes gains and losses on sales of property and equipment. Removing the charges while keeping the gain is one-sided and inconsistent with prior periods, which can make the measure misleading. Applied consistently, Adjusted EBITDA is $81,800 thousand, not $86,100 thousand.",
        ),
      ),
      rp(
        "Free cash flow is net cash provided by operating activities less purchases of property and equipment. ",
        segment(
          "per-share",
          "We also present free cash flow per diluted share, because it shows the cash available to each shareholder.",
          [
            "We also present free cash flow per basic share, because it shows the cash available to each shareholder.",
            "We also present free cash flow per diluted share, calculated with the same share count as diluted earnings per share.",
          ],
          "delete",
          "Free cash flow is a liquidity measure, and a non-GAAP liquidity measure may not be presented on a per-share basis in a filing, whatever share count is used. Neither alternative cures that, so the sentence should go.",
        ),
      ),
      rp(
        segment(
          "purpose",
          "We present these measures because management uses them to evaluate operating performance and cash generation, and we believe they help investors compare our results from period to period.",
          [
            "We present these measures because they are more reliable indicators of our operating results and cash generation than net income and cash flows from operating activities as reported under GAAP.",
            "We present these measures in place of net income and cash flows from operating activities, which management does not use.",
          ],
          "original",
          "Item 10(e) requires a statement of why management believes the measures are useful to investors, and the original gives one without claiming that they replace or outrank the GAAP measures, which the alternatives do.",
        ),
        " ",
        segment(
          "reconciliation",
          "Reconciliations of EBITDA and Adjusted EBITDA to net income, and of free cash flow to net cash provided by operating activities, appear in the table that follows.",
          [
            "Reconciliations of EBITDA and Adjusted EBITDA to net cash provided by operating activities, and of free cash flow to net income, appear in the table that follows.",
            "Reconciliations of EBITDA, Adjusted EBITDA and free cash flow to operating income, the GAAP measure closest to all three, appear in the table that follows.",
          ],
          "original",
          "Each measure is reconciled to its most directly comparable GAAP measure: net income for EBITDA and Adjusted EBITDA, which Calderline uses as performance measures, and net cash provided by operating activities for free cash flow, a liquidity measure.",
        ),
      ),
    ),
  ],
};

/* ---- TBS-BAR-00010: balanced scorecard and benchmarking ------------------ */

const PERSPECTIVES = ["Financial", "Customer", "Internal business process", "Learning and growth"];
const perspective = picker(PERSPECTIVES);
const BENCHMARKS = ["Internal benchmarking", "Competitive benchmarking", "Functional benchmarking"];
const benchmark = picker(BENCHMARKS);

const balancedScorecard: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00010",
  title: "Balanced scorecard and benchmarking: perspectives, measures and results",
  blueprint: "I-A-2",
  skill: "Application",
  reference: `${hist}/non-financial-and-non-gaap-measures`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "scorecard",
      "Year 2 Scorecard Draft",
      p("**Ambrose Bakeries Inc.**\n**Balanced scorecard, Year 2 (draft, perspectives to be assigned)**"),
      table(
        ["Objective", "Measure", "Year 2 target", "Year 2 actual"],
        [
          ["Earn more than the cost of capital", "Economic value added", "$1,200,000", "$1,450,000"],
          ["Grow sales", "Revenue growth", "6.0%", "9.0%"],
          ["Keep the grocery chains we serve", "Customer retention rate", "95.0%", "To be computed"],
          ["Bake it right the first time", "Loaves scrapped for quality defects, as a percentage of loaves baked", "2.0% or less", "1.8%"],
          ["Build bakers' skills", "Training hours per production employee", "24", "16"],
          ["Keep experienced staff", "Employee turnover rate", "12.0% or less", "To be computed"],
        ],
        { widths: [210, null, 130, 130], align: ["left", "left", "right", "right"] },
      ),
    ),
    exhibit(
      "operating-data",
      "Operating Data",
      p("**Ambrose Bakeries Inc.**\n**Customer and employee data, Year 2**"),
      table(
        ["Item", "Year 2"],
        [
          ["Grocery chain accounts at January 1", "80"],
          ["New grocery chain accounts added during the year", "12"],
          ["Grocery chain accounts at December 31", "86"],
          ["Production employees at January 1", "400"],
          ["Production employees at December 31", "440"],
          ["Employee separations during the year", "63"],
          ["Bakeries in operation", "4"],
        ],
        { widths: [null, 150], align: ["left", "right"] },
      ),
      p("Ambrose computes customer retention from the accounts it had at the start of the year, and employee turnover on average headcount (the average of the January 1 and December 31 counts)."),
    ),
    exhibit(
      "benchmarking-plan",
      "Benchmarking Plan",
      fields(
        ["From:", "Leona Marchetti, Vice President of Operations"],
        ["To:", "Financial planning and analysis"],
        ["Sent:", "February 2, Year 3"],
        ["Subject:", "Benchmarking projects for Year 3"],
      ),
      p("We plan two benchmarking projects in Year 3:"),
      ul(
        "Project A: Compare the scrap rate, overtime hours and energy cost per loaf of each of our four bakeries with the other three, and spread the best bakery's practices to the rest.",
        "Project B: Visit an automotive parts maker that cut its die changeover time by 60%, to learn methods we can use to change our bread lines between products faster.",
      ),
    ),
  ],
  body: [
    p("Ambrose Bakeries Inc. bakes packaged bread and rolls in four bakeries and sells them to regional grocery chains. Management is introducing a balanced scorecard for Year 2. You are a financial analyst at Ambrose, asked to complete the draft scorecard and to review the plan for benchmarking."),
    p("**Part 1.** For each measure in column A, select in column B the balanced scorecard perspective to which it belongs. " + ANY_TIMES),
    grid("perspectives", [470, 345], [
      [head("Measure"), head("Perspective")],
      [
        cell("Economic value added"),
        perspective("Financial", "Economic value added measures whether operating profit exceeds the cost of the capital used, the shareholders' view of the business."),
      ],
      [
        cell("Customer retention rate"),
        perspective("Customer", "Retention measures whether the grocery chains Ambrose serves stay with it, a direct measure of how customers see the company."),
      ],
      [
        cell("Loaves scrapped for quality defects, as a percentage of loaves baked"),
        perspective("Internal business process", "Scrap measures the quality of the baking process, one of the processes Ambrose must excel at. Its effect on customers and profit comes later."),
      ],
      [
        cell("Training hours per production employee"),
        perspective("Learning and growth", "Training builds the skills of the workforce, the capacity to keep improving that drives the process, customer and financial results."),
      ],
      [
        cell("Employee turnover rate"),
        perspective("Learning and growth", "Turnover measures whether Ambrose keeps its people and their experience, a learning and growth measure. It is not a process measure, though high turnover often shows up later in process quality."),
      ],
    ]),
    p("**Part 2.** Using the operating data, compute the Year 2 actual result for each measure. Enter percentages rounded to one decimal place: for 12.5%, enter 12.5."),
    grid("results", [470, 345], [
      [head("Measure"), head("Year 2 actual (%)")],
      [
        cell("Customer retention rate"),
        num(92.5, "(Accounts at year end - new accounts) ÷ accounts at the start: (86 - 12) ÷ 80 = 74 ÷ 80 = 92.5%. New accounts were not there to be retained; ignoring them gives 107.5%, and dividing by the ending count gives 86.0%.", decimals(1)),
      ],
      [
        cell("Employee turnover rate"),
        num(15, "Separations ÷ average headcount: 63 ÷ [(400 + 440) ÷ 2] = 63 ÷ 420 = 15.0%. Dividing by the ending headcount would give 14.3%.", decimals(1)),
      ],
    ]),
    p("**Part 3.** For each project in the benchmarking plan, select the type of benchmarking it represents. Then select the conclusion about Year 2 that the completed scorecard best supports."),
    grid("benchmarking", [470, 345], [
      [head("Project"), head("Type of benchmarking")],
      [
        cell("Project A: comparing Ambrose's four bakeries with one another"),
        benchmark("Internal benchmarking", "The comparison is among units of the same company, so it is internal benchmarking. It is the easiest to arrange, because the data and accounting policies are Ambrose's own."),
      ],
      [
        cell("Project B: learning changeover methods from an automotive parts maker"),
        benchmark("Functional benchmarking", "The parts maker is not a competitor; Ambrose is studying a best-in-class performer of one process, changeovers, in another industry. Competitive benchmarking would compare Ambrose with rival bakeries."),
      ],
    ]),
    grid("scorecard-conclusion", [330, 485], [
      [head("Question"), head("Conclusion")],
      [
        cell("Which conclusion about Year 2 does the completed scorecard best support?"),
        pick(
          [
            "Ambrose met every target except the scrap rate, so the scorecard gives management no reason for concern about future results",
            "Ambrose met its financial targets but missed its retention, training and turnover targets, which may foreshadow weaker results",
            "Because the financial targets were met, the misses in the customer and learning and growth perspectives do not matter to shareholders",
            "Ambrose missed its financial targets because the scrap rate was above target",
          ],
          "Ambrose met its financial targets but missed its retention, training and turnover targets, which may foreshadow weaker results",
          "Economic value added ($1,450,000 against $1,200,000) and revenue growth (9.0% against 6.0%) beat their targets, and scrap (1.8%) met its target. Retention of 92.5% missed 95.0%, training of 16 hours missed 24, and turnover of 15.0% missed 12.0% or less. Customer and learning measures tend to lead financial results, which is why a scorecard balances them against financial measures.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  ratioAnalysis,
  primeCostVariances,
  overheadVariances,
  salesVariances,
  absorptionVariable,
  activityBasedCosting,
  processCosting,
  jobOrderCosting,
  nonGaapMeasures,
  balancedScorecard,
];
