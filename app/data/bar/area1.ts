import type { McqQuestion } from "~/exam/types";
import { choices, p, table, ul } from "../build";

/**
 * BAR Area I: Business Analysis (40-50% of the section). Written for this
 * project.
 */
const hist = "/bar/business-analysis-historical";
const pros = "/bar/business-analysis-prospective";

export const barArea1: McqQuestion[] = [
  // I-A-1 Financial statement analysis
  {
    id: "bar-reconcile-combined-data",
    blueprint: "I-A-1",
    skill: "Application",
    reference: `${hist}/financial-statement-analysis`,
    stem: [
      p("An analyst at Larch Co. is building a gross margin analysis by product line. Revenue by product line comes from the company's customer relationship management (CRM) system, and cost of sales comes from the general ledger in its ERP system. The two extracts will be joined on a product-line code."),
      p("Before relying on the combined data set, which procedure best verifies that the source data are complete and accurate?"),
    ],
    choices: choices(
      "Reconciling total revenue in the CRM extract to general ledger revenue for the same period and investigating differences.",
      "Converting the date fields in both extracts to a single format so that records from the two systems sort in the same order.",
      "Presenting the margins in a dashboard that lets users drill down from product line to region.",
      "Removing product lines with negative margins as probable outliers before computing averages.",
    ),
    answer: "A",
    explanation:
      "Agreeing a control total from one source to an independent, authoritative source (the general ledger) tests whether the extract is complete and accurate before it is used. Standardizing date formats is a useful transformation step but does not show that records are missing or wrong, a dashboard is a presentation choice, and deleting negative-margin lines removes valid data rather than verifying it.",
  },
  {
    id: "bar-pay-payable-current-quick-ratio",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: `${hist}/financial-statement-analysis`,
    stem: [
      p("Birch Corp. reports the following at year-end:"),
      table(
        ["Cash", "$120,000"],
        ["Accounts receivable (net)", "$150,000"],
        ["Inventory", "$330,000"],
        ["Total current assets", "$600,000"],
        ["Total current liabilities", "$300,000"],
      ),
      p("Birch then pays $100,000 of accounts payable in cash. What is the effect of the payment on Birch's current ratio and quick ratio?"),
    ],
    choices: choices(
      "Both ratios increase.",
      "Both ratios decrease.",
      "The current ratio increases, and the quick ratio decreases.",
      "The current ratio decreases, and the quick ratio increases.",
    ),
    answer: "C",
    explanation:
      "The current ratio moves from $600,000 / $300,000 = 2.0 to $500,000 / $200,000 = 2.5. Quick assets are cash plus receivables, $270,000, so the quick ratio moves from 0.90 to $170,000 / $200,000 = 0.85. Taking the same amount out of the numerator and denominator raises a ratio that is above 1 and lowers one that is below 1, so the two ratios move in opposite directions here.",
  },
  {
    id: "bar-dupont-leverage-driver",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: `${hist}/financial-statement-analysis`,
    stem: [
      p("Selected data for Cedar Industries (in thousands):"),
      table(
        ["Net sales, 20X1 / 20X2", "$8,000 / $8,400"],
        ["Net income, 20X1 / 20X2", "$640 / $672"],
        ["Average total assets, 20X1 / 20X2", "$6,400 / $6,720"],
        ["Average shareholders' equity, 20X1 / 20X2", "$4,000 / $3,360"],
      ),
      p("Return on equity rose from 16% in 20X1 to 20% in 20X2. Using DuPont analysis, which conclusion is best supported?"),
    ],
    choices: choices(
      "A higher profit margin let each dollar of sales produce more net income.",
      "A higher equity multiplier drove the increase, so the higher return came with greater financial risk.",
      "Higher asset turnover drove the increase, because the company generated more sales from each dollar of assets.",
      "Profit margin and asset turnover both improved while financial leverage was unchanged.",
    ),
    answer: "B",
    explanation:
      "Profit margin is 8% in both years ($640 / $8,000 and $672 / $8,400), and asset turnover is 1.25 in both years. The equity multiplier rose from $6,400 / $4,000 = 1.6 to $6,720 / $3,360 = 2.0, so ROE rose from 8% x 1.25 x 1.6 = 16% to 8% x 1.25 x 2.0 = 20%. The improvement came entirely from financing more of the assets with liabilities, which raises financial risk.",
  },
  {
    id: "bar-flexible-budget-cost-claim",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: `${hist}/financial-statement-analysis`,
    stem: [
      p("Dunmore Co. budgeted production of 10,000 units with variable manufacturing costs of $40 per unit, or $400,000. It actually produced 9,000 units and incurred variable manufacturing costs of $369,000. The plant manager points to the $31,000 favorable variance as evidence of good cost control."),
      p("Which evaluation of the plant manager's claim is most appropriate?"),
    ],
    choices: choices(
      "It is supported, because actual variable costs were $31,000 below the static budget.",
      "It is not supported; costs were $9,000 over the flexible budget, and the favorable variance comes from lower volume.",
      "It is supported, because costs were $9,000 under the flexible budget for 9,000 units.",
      "It is not supported; costs were $40,000 over budget because 1,000 fewer units were produced.",
    ),
    answer: "B",
    explanation:
      "A flexible budget for the 9,000 units actually produced allows 9,000 x $40 = $360,000. Actual costs of $369,000 exceed it by $9,000, an unfavorable flexible-budget (spending and efficiency) variance. The $40,000 difference between the static and flexible budgets is a volume effect, and it masks the overspending in the static-budget comparison.",
  },
  {
    id: "bar-dividend-declared-working-capital",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: `${hist}/financial-statement-analysis`,
    stem: [
      p("Elmhurst Co. has positive working capital and positive shareholders' equity. Which of the following transactions would decrease working capital and increase the debt-to-equity ratio?"),
    ],
    choices: choices(
      "Purchasing equipment by issuing a five-year note payable.",
      "Purchasing equipment for cash.",
      "Paying a cash dividend that was declared in the prior period.",
      "Declaring a cash dividend that is payable next month.",
    ),
    answer: "D",
    explanation:
      "Declaring the dividend adds a current liability and reduces retained earnings, so working capital falls and the debt-to-equity ratio rises. A long-term note raises debt-to-equity but leaves working capital unchanged; buying equipment for cash lowers working capital but does not change liabilities or equity; paying a previously declared dividend reduces cash and a current liability equally, leaving working capital unchanged and lowering debt-to-equity.",
  },
  {
    id: "bar-correlation-not-causation",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: `${hist}/financial-statement-analysis`,
    stem: [
      p("An analyst at a retail chain plots weekly sales against weekly staff hours for each of its 60 stores. The correlation coefficient is 0.92."),
      p("Which conclusion is most appropriate?"),
    ],
    choices: choices(
      "Staff hours explain 92% of the variation in weekly sales across the 60 stores in the chain.",
      "The relationship is too weak to rely on, because the coefficient is below 1.0.",
      "The two are strongly and positively related, but the data do not show that more hours cause more sales.",
      "Each additional staff hour will increase a store's weekly sales by about 0.92%.",
    ),
    answer: "C",
    explanation:
      "A coefficient of 0.92 shows a strong positive linear association. Correlation does not establish cause: larger stores may simply have both more sales and more staff. The share of variation explained is r squared, about 85%, not 92%. A coefficient near 1.0 is strong, and the coefficient is not a slope, so it says nothing about sales per added hour.",
  },
  {
    id: "bar-dso-trend-credit-policy",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: `${hist}/financial-statement-analysis`,
    stem: [
      p("Fenwick Co. reports the following:"),
      table(
        ["Net credit sales, 20X1 / 20X2", "$3,650,000 / $4,380,000"],
        ["Average accounts receivable, 20X1 / 20X2", "$380,000 / $624,000"],
      ),
      p("Management says the 20X2 sales growth came mainly from new customers in a region where Fenwick had not sold before. Using a 365-day year, which analysis is best supported?"),
    ],
    choices: choices(
      "Days sales outstanding rose from 38 to 52 days, which suggests Fenwick relaxed credit standards or terms to win the new customers.",
      "Days sales outstanding fell from 52 to 38 days, which shows collections accelerated as the company grew.",
      "Days sales outstanding rose from 38 to 52 days, which suggests that a larger share of the new customers paid cash at the time of sale.",
      "Days sales outstanding stayed near 38 days, because receivables grew in proportion to the new region's sales.",
    ),
    answer: "A",
    explanation:
      "DSO was $380,000 / $3,650,000 x 365 = 38 days in 20X1 and $624,000 / $4,380,000 x 365 = 52 days in 20X2. Receivables grew 64% while sales grew 20%, so customers are taking longer to pay, which is consistent with looser credit for new customers and raises collection risk. More cash sales would lower DSO, not raise it.",
  },
  {
    id: "bar-gross-margin-cost-pressure",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: `${hist}/financial-statement-analysis`,
    stem: [
      p("Garnet Co.'s net sales rose from $2,000,000 in 20X1 to $2,200,000 in 20X2, and its cost of goods sold rose from $1,200,000 to $1,416,000. Units sold and the product mix were about the same in both years."),
      p("Which explanation is most consistent with these results?"),
    ],
    choices: choices(
      "A shift in sales toward the company's higher-margin products.",
      "Spreading fixed manufacturing overhead over a larger production volume.",
      "Selling price increases that did not keep pace with increases in materials and labor costs.",
      "Better purchasing terms with key suppliers that lowered the unit cost of materials and components.",
    ),
    answer: "C",
    explanation:
      "With volume and mix unchanged, the 10% rise in sales reflects higher prices, while cost of goods sold rose 18%. Gross margin therefore fell from 40.0% to 35.6% ($784,000 / $2,200,000), meaning unit costs rose faster than prices. A richer mix, better absorption of fixed overhead, or cheaper materials would all raise the gross margin, not lower it.",
  },

  // I-A-2 Non-financial and non-GAAP measures of performance
  {
    id: "bar-identify-non-gaap-measure",
    blueprint: "I-A-2",
    skill: "Remembering and Understanding",
    reference: `${hist}/non-financial-and-non-gaap-measures`,
    stem: [p("Which of the following is a non-GAAP financial measure?")],
    choices: choices(
      "Diluted earnings per share.",
      "Net cash provided by operating activities.",
      "Customer retention rate.",
      "Adjusted EBITDA.",
    ),
    answer: "D",
    explanation:
      "A non-GAAP financial measure is a numerical measure of financial performance, position or cash flows that adjusts a GAAP measure by excluding or including amounts (Regulation G; Regulation S-K Item 10(e)). Adjusted EBITDA starts from net income and removes interest, taxes, depreciation, amortization and other items. Diluted EPS and operating cash flow are GAAP measures, and customer retention is a non-financial operating measure.",
  },
  {
    id: "bar-balanced-scorecard-process-measure",
    blueprint: "I-A-2",
    skill: "Application",
    reference: `${hist}/non-financial-and-non-gaap-measures`,
    stem: [
      p("Hollis Hotels uses a balanced scorecard. Which of the following measures belongs in its internal business process perspective?"),
    ],
    choices: choices(
      "Average time to clean and ready a room after checkout.",
      "Revenue per available room across all properties.",
      "Average guest satisfaction score from post-stay surveys.",
      "Training hours completed per front-desk employee.",
    ),
    answer: "A",
    explanation:
      "The internal business process perspective measures how well the operations that deliver value to customers are performed, such as cycle time, quality and efficiency; room turnaround time is such a measure. Revenue per available room is a financial measure, guest satisfaction belongs to the customer perspective, and training hours belong to the learning and growth perspective.",
  },
  {
    id: "bar-benchmark-common-size",
    blueprint: "I-A-2",
    skill: "Application",
    reference: `${hist}/non-financial-and-non-gaap-measures`,
    stem: [
      p("Ivers Co. has annual revenue of $40 million and selling, general and administrative (SG&A) expenses of $9.2 million. Its main competitor has revenue of $400 million and SG&A expenses of $74 million."),
      p("Which conclusion follows from benchmarking Ivers's SG&A against the competitor's?"),
    ],
    choices: choices(
      "Ivers's SG&A is more efficient, because it is about one-eighth of the competitor's in dollars.",
      "Ivers spends a larger share of each sales dollar on SG&A than the competitor: 23.0% against 18.5%.",
      "The companies cannot be benchmarked, because the competitor's revenue is ten times larger.",
      "Ivers spends a smaller share of each sales dollar on SG&A than the competitor: 18.5% against 23.0%.",
    ),
    answer: "B",
    explanation:
      "Benchmarking companies of different sizes requires normalizing the data, for example with common-size statements. Ivers's SG&A is $9.2 / $40 = 23.0% of revenue, against $74 / $400 = 18.5% for the competitor, so Ivers is the less efficient of the two on this measure. Absolute dollars are not comparable, and size differences are exactly what common-size analysis removes.",
  },
  {
    id: "bar-ebitda-free-cash-flow",
    blueprint: "I-A-2",
    skill: "Analysis",
    reference: `${hist}/non-financial-and-non-gaap-measures`,
    stem: [
      p("Juniper Co. reports the following for the year (in thousands):"),
      table(
        ["Net income", "$2,000"],
        ["Interest expense", "$600"],
        ["Income tax expense", "$700"],
        ["Depreciation and amortization", "$1,500"],
        ["Net cash provided by operating activities", "$3,100"],
        ["Capital expenditures", "$3,600"],
      ),
      p("Juniper's press release highlights record EBITDA. Which statement is best supported?"),
    ],
    choices: choices(
      "EBITDA is $3,300 and free cash flow is $(500), so EBITDA understates the cash the business generates.",
      "EBITDA is $4,100 and free cash flow is $3,100, so the business generated ample cash for shareholders.",
      "EBITDA is $4,800 and free cash flow is $3,100, so debt service is comfortably covered.",
      "EBITDA is $4,800, but free cash flow is $(500) because capital spending exceeded operating cash flow.",
    ),
    answer: "D",
    explanation:
      "EBITDA = $2,000 + $600 + $700 + $1,500 = $4,800. Free cash flow = operating cash flow of $3,100 less capital expenditures of $3,600 = $(500). EBITDA ignores the capital spending needed to maintain and grow the asset base (and working capital, interest and taxes), so a record EBITDA can coexist with negative free cash flow. $3,300 omits depreciation and amortization; $4,100 omits taxes.",
  },

  // I-A-3 Managerial and cost accounting
  {
    id: "bar-high-low-maintenance-cost",
    blueprint: "I-A-3",
    skill: "Application",
    reference: `${hist}/managerial-and-cost-accounting`,
    stem: [
      p("Kestrel Co. uses the high-low method to estimate monthly maintenance cost. Data for selected months:"),
      table(
        ["January: 7,000 machine hours", "$43,500"],
        ["April: 11,000 machine hours", "$62,500"],
        ["August: 12,000 machine hours", "$61,000"],
        ["October: 9,500 machine hours", "$52,000"],
      ),
      p("What is the estimated maintenance cost for a month with 10,000 machine hours?"),
    ],
    choices: choices("$50,833", "$54,000", "$57,750", "$62,143"),
    answer: "B",
    explanation:
      "The high and low points are chosen by activity, not cost: August (12,000 hours) and January (7,000 hours). Variable cost = ($61,000 - $43,500) / 5,000 = $3.50 per hour; fixed cost = $61,000 - 12,000 x $3.50 = $19,000. At 10,000 hours: $19,000 + $35,000 = $54,000. Using April's higher cost gives $57,750, and scaling an average cost per hour gives $50,833 or $62,143.",
  },
  {
    id: "bar-absorption-variable-income",
    blueprint: "I-A-3",
    skill: "Application",
    reference: `${hist}/costing-methods`,
    stem: [
      p("Larkin Co. began the year with no inventory. It produced 10,000 units and sold 8,000 units. Fixed manufacturing overhead was $150,000, and fixed selling and administrative costs were $60,000. Operating income under variable costing was $84,000."),
      p("What was Larkin's operating income under absorption costing?"),
    ],
    choices: choices("$54,000", "$114,000", "$126,000", "$234,000"),
    answer: "B",
    explanation:
      "Absorption costing defers fixed manufacturing overhead in ending inventory: $150,000 / 10,000 = $15 per unit x 2,000 units = $30,000. Absorption income is therefore $84,000 + $30,000 = $114,000. Fixed selling and administrative costs are period costs under both methods, so deferring part of them ($126,000) is wrong, as is subtracting the deferral ($54,000) or adding all fixed overhead ($234,000).",
  },
  {
    id: "bar-abc-overhead-per-unit",
    blueprint: "I-A-3",
    skill: "Application",
    reference: `${hist}/costing-methods`,
    stem: [
      p("Merrow Co. makes 5,000 units a year across two products and currently applies all overhead with one plantwide rate per machine hour. It is evaluating activity-based costing with these data:"),
      table(
        ["Machine setups", "$120,000 for 300 setups"],
        ["Quality inspections", "$90,000 for 1,500 inspections"],
        ["Machining", "$300,000 for 20,000 machine hours"],
        ["Product Deluxe (1,000 units)", "180 setups, 600 inspections, 5,000 machine hours"],
      ),
      p("Under activity-based costing, what overhead cost per unit should be assigned to Deluxe?"),
    ],
    choices: choices("$102.00", "$127.50", "$183.00", "$306.00"),
    answer: "C",
    explanation:
      "Activity rates are $400 per setup, $60 per inspection and $15 per machine hour. Deluxe is assigned 180 x $400 + 600 x $60 + 5,000 x $15 = $72,000 + $36,000 + $75,000 = $183,000, or $183.00 per unit. The plantwide rate ($510,000 / 20,000 hours = $25.50 x 5,000 hours) gives only $127.50 and undercosts this setup-intensive product; $102.00 spreads overhead evenly over all units.",
  },
  {
    id: "bar-fifo-equivalent-units",
    blueprint: "I-A-3",
    skill: "Application",
    reference: `${hist}/costing-methods`,
    stem: [
      p("Nash Co. uses process costing. Materials are added at the start of the process, and conversion costs are incurred evenly. Data for the month:"),
      table(
        ["Beginning work in process", "2,000 units, 40% complete as to conversion"],
        ["Units started", "18,000"],
        ["Ending work in process", "3,000 units, 60% complete as to conversion"],
      ),
      p("Under the FIFO method, what are the equivalent units of production for conversion costs?"),
    ],
    choices: choices("17,000", "18,000", "18,800", "20,000"),
    answer: "B",
    explanation:
      "Units completed are 2,000 + 18,000 - 3,000 = 17,000. FIFO counts only work done this month: finishing beginning inventory, 2,000 x 60% = 1,200; units started and completed, 15,000; and ending inventory, 3,000 x 60% = 1,800. Total 18,000. The weighted-average method would give 17,000 + 1,800 = 18,800, and 20,000 is the equivalent units for materials.",
  },
  {
    id: "bar-overapplied-overhead-close",
    blueprint: "I-A-3",
    skill: "Application",
    reference: `${hist}/costing-methods`,
    stem: [
      p("Orland Co. applies manufacturing overhead on the basis of direct labor cost. At the start of the year it budgeted overhead of $480,000 and direct labor cost of $600,000. Actual direct labor cost was $650,000, and actual overhead was $505,000. Orland closes any over- or underapplied overhead to cost of goods sold."),
      p("What is the year-end adjustment?"),
    ],
    choices: choices(
      "Overhead was overapplied by $15,000, so cost of goods sold decreases by $15,000.",
      "Overhead was underapplied by $15,000, so cost of goods sold increases by $15,000.",
      "Overhead was underapplied by $25,000, so cost of goods sold increases by $25,000.",
      "Overhead was overapplied by $40,000, so cost of goods sold decreases by $40,000.",
    ),
    answer: "A",
    explanation:
      "The predetermined rate is $480,000 / $600,000 = 80% of direct labor cost. Applied overhead is 80% x $650,000 = $520,000, which exceeds actual overhead of $505,000 by $15,000. Overapplied overhead means too much cost went to production, so closing it reduces cost of goods sold. Comparing actual or applied overhead with the budget ($25,000 or $40,000) is not the test.",
  },
  {
    id: "bar-labor-variance-new-hires",
    blueprint: "I-A-3",
    skill: "Analysis",
    reference: `${hist}/variance-analysis`,
    stem: [
      p("Pell Co.'s standard for direct labor is 2 hours per unit at $24 per hour. In May it produced 5,000 units using 10,800 hours and paid $243,000 for direct labor. During May, Pell replaced several experienced workers with newly hired, lower-paid employees."),
      p("Which interpretation of May's labor variances is most appropriate?"),
    ],
    choices: choices(
      "The $16,200 favorable rate variance more than offsets the efficiency variance, so the staffing change saved money.",
      "The $19,200 unfavorable efficiency variance is chiefly the responsibility of the purchasing department.",
      "The rate variance is $19,200 unfavorable and the efficiency variance is $16,200 favorable, because new hires work faster.",
      "The lower wage rates saved $16,200, but the extra hours cost $19,200, for a net unfavorable result of $3,000.",
    ),
    answer: "D",
    explanation:
      "The actual rate is $243,000 / 10,800 = $22.50. Rate variance = 10,800 x ($24.00 - $22.50) = $16,200 favorable. Efficiency variance = (10,800 - 10,000 standard hours) x $24 = $19,200 unfavorable. The two are interrelated: less experienced, cheaper workers took longer, and the net effect of the staffing change was $3,000 unfavorable. Purchasing is usually responsible for materials price variances, not labor efficiency.",
  },
  {
    id: "bar-fixed-overhead-volume-variance",
    blueprint: "I-A-3",
    skill: "Analysis",
    reference: `${hist}/variance-analysis`,
    stem: [
      p("Quill Co. budgeted fixed manufacturing overhead of $240,000 based on a denominator level of 12,000 units and applies it per unit of output. It produced 10,500 units and incurred fixed overhead of $243,000."),
      p("Which explanation of the $33,000 of underapplied fixed overhead is most accurate?"),
    ],
    choices: choices(
      "Spending was $33,000 over budget, which signals weak cost control in the plant.",
      "Spending was $30,000 over budget, and a $3,000 volume variance arose because output fell short of the denominator level.",
      "Spending was $3,000 over budget; the other $30,000 reflects output below the denominator level, not overspending.",
      "Spending was $3,000 under budget, more than offset by a $36,000 unfavorable volume variance.",
    ),
    answer: "C",
    explanation:
      "The spending (budget) variance is $243,000 - $240,000 = $3,000 unfavorable. The rate is $240,000 / 12,000 = $20 per unit, so applied overhead is 10,500 x $20 = $210,000, and the volume variance is (12,000 - 10,500) x $20 = $30,000 unfavorable. A volume variance measures use of capacity, not cost control; fixed costs do not change with output.",
  },
  {
    id: "bar-sales-mix-quantity-variance",
    blueprint: "I-A-3",
    skill: "Analysis",
    reference: `${hist}/variance-analysis`,
    stem: [
      p("Ridley Co. sells two products. Actual selling prices and contribution margins per unit equaled budget. Budgeted and actual data:"),
      table(
        ["Standard: budgeted units / contribution margin per unit", "6,000 / $20"],
        ["Premium: budgeted units / contribution margin per unit", "4,000 / $50"],
        ["Actual units sold: Standard / Premium", "7,700 / 3,300"],
      ),
      p("Ridley sold 1,000 more units than budgeted, yet its total contribution margin fell short of budget. Which explanation is correct?"),
    ],
    choices: choices(
      "A $32,000 favorable sales quantity variance was more than offset by a $33,000 unfavorable sales mix variance as sales shifted toward Standard.",
      "A $33,000 favorable sales mix variance was more than offset by a $34,000 unfavorable sales quantity variance.",
      "Lower selling prices on Premium produced a $1,000 unfavorable sales price variance.",
      "A $32,000 unfavorable sales quantity variance arose because Ridley sold fewer Premium units than it budgeted for the year.",
    ),
    answer: "A",
    explanation:
      "The budgeted average contribution margin is ($120,000 + $200,000) / 10,000 = $32 per unit. Sales quantity variance = (11,000 - 10,000) x $32 = $32,000 favorable. At the budgeted 60/40 mix, 11,000 units would be 6,600 Standard and 4,400 Premium; the mix variance is (7,700 - 6,600) x $20 + (3,300 - 4,400) x $50 = $33,000 unfavorable. The net $1,000 shortfall is a volume (mix) effect; there was no price variance.",
  },

  // I-B-1 Budgeting, forecasting and projection
  {
    id: "bar-production-budget-units",
    blueprint: "I-B-1",
    skill: "Application",
    reference: `${pros}/budgeting-forecasting-and-projection`,
    stem: [
      p("Sorrel Co. expects to sell 24,000 units in the second quarter and 30,000 units in the third quarter. Its policy is to hold finished goods at the end of each quarter equal to 20% of the next quarter's expected sales, and the policy was met at the end of the first quarter."),
      p("How many units should Sorrel produce in the second quarter?"),
    ],
    choices: choices("22,800", "24,000", "25,200", "28,800"),
    answer: "C",
    explanation:
      "Production = sales + desired ending inventory - beginning inventory = 24,000 + (20% x 30,000) - (20% x 24,000) = 24,000 + 6,000 - 4,800 = 25,200. Reversing the inventory adjustments gives 22,800, and adding beginning inventory instead of subtracting it gives 28,800.",
  },
  {
    id: "bar-cash-collections-budget",
    blueprint: "I-B-1",
    skill: "Application",
    reference: `${pros}/budgeting-forecasting-and-projection`,
    stem: [
      p("Tamsin Co.'s credit sales are budgeted at $200,000 for March, $240,000 for April and $300,000 for May. It collects 30% of credit sales in the month of sale, 60% in the following month and 8% in the second month after the sale; the remaining 2% is never collected."),
      p("What are Tamsin's budgeted cash collections in May?"),
    ],
    choices: choices("$234,000", "$250,000", "$254,000", "$300,000"),
    answer: "B",
    explanation:
      "May collections = 30% x $300,000 (May) + 60% x $240,000 (April) + 8% x $200,000 (March) = $90,000 + $144,000 + $16,000 = $250,000. Omitting the March collections gives $234,000, and assuming the uncollectible 2% is collected gives $254,000.",
  },
  {
    id: "bar-structure-call-notes",
    blueprint: "I-B-1",
    skill: "Application",
    reference: `${pros}/budgeting-forecasting-and-projection`,
    stem: [
      p("Umber Co. wants to use its customer service call notes, which are recorded as free text, to help forecast product returns. Which step transforms these data into a form most useful for the forecast?"),
    ],
    choices: choices(
      "Deleting duplicate rows from the monthly sales table before the data are loaded.",
      "Converting sales recorded in euros into U.S. dollars at the monthly average rate.",
      "Joining the sales table to the product master file on the product code field.",
      "Coding each call note by product and defect type, then counting the calls by month.",
    ),
    answer: "D",
    explanation:
      "Call notes are unstructured data. To use them in a forecast they must be converted into structured fields, such as product, issue category and date, that can be counted and related to returns. The other steps clean or combine data that are already structured and do nothing to make the call notes usable.",
  },
  {
    id: "bar-regression-output-interpretation",
    blueprint: "I-B-1",
    skill: "Analysis",
    reference: `${pros}/planning-techniques`,
    stem: [
      p("Vail Co. regressed monthly sales on monthly advertising spending, both in thousands of dollars, using 36 months of data in which advertising ranged from $40,000 to $120,000. The output shows:"),
      table(
        ["Intercept", "124.0"],
        ["Advertising coefficient", "3.2"],
        ["R-squared", "0.81"],
        ["p-value for advertising", "0.002"],
      ),
      p("Which conclusion is appropriate?"),
    ],
    choices: choices(
      "Each added $1,000 of advertising is associated with about $3,200 more sales, and advertising explains about 81% of the variation in sales.",
      "Advertising is not a statistically significant predictor, because its p-value is below 0.05.",
      "The correlation coefficient is 0.81, so advertising explains about 66% of the variation in sales.",
      "The model reliably predicts sales of about $1,404,000 for a month with advertising of $400,000.",
    ),
    answer: "A",
    explanation:
      "The slope of 3.2 means each $1 (thousand) of advertising is associated with $3.2 (thousand) of sales, and R-squared of 0.81 is the share of variation explained. A p-value below 0.05 indicates significance, not the reverse. R-squared, not r, is 0.81 (r is about 0.90). A prediction at $400,000 extrapolates far outside the $40,000 to $120,000 range used to fit the model and is unreliable.",
  },
  {
    id: "bar-cvp-target-net-income",
    blueprint: "I-B-1",
    skill: "Analysis",
    reference: `${pros}/planning-techniques`,
    stem: [
      p("Wexford Co. sells one product for $80 per unit with variable costs of $48 per unit. Fixed costs are $640,000 a year, and the income tax rate is 30%."),
      p("How many units must Wexford sell to earn net income of $168,000?"),
    ],
    choices: choices("20,000", "25,250", "26,825", "27,500"),
    answer: "D",
    explanation:
      "Required pretax income is $168,000 / (1 - 0.30) = $240,000. Units = ($640,000 + $240,000) / ($80 - $48) = $880,000 / $32 = 27,500. Ignoring taxes gives 25,250, grossing up by multiplying by 1.30 gives 26,825, and 20,000 is the breakeven point.",
  },
  {
    id: "bar-operating-leverage-sales-shortfall",
    blueprint: "I-B-1",
    skill: "Analysis",
    reference: `${pros}/planning-techniques`,
    stem: [
      p("Yarrow Co. expects next year's sales of $1,000,000 to produce contribution margin of $600,000 and operating income of $150,000. Management asks what would happen if sales fell 10% short, with prices, the variable cost ratio and fixed costs unchanged."),
      p("Which statement is correct?"),
    ],
    choices: choices(
      "The degree of operating leverage is 0.25, so operating income would fall 2.5%, to about $146,000.",
      "The degree of operating leverage is 4.0, so operating income would fall 10%, to $135,000.",
      "The degree of operating leverage is 4.0, so operating income would fall 40%, to $90,000.",
      "The degree of operating leverage is 6.7, so operating income would fall about 67%, to $50,000.",
    ),
    answer: "C",
    explanation:
      "DOL = contribution margin / operating income = $600,000 / $150,000 = 4.0, so a 10% drop in sales cuts operating income by 40%. Check: contribution margin falls to $540,000, fixed costs stay at $450,000, and operating income is $90,000. The 6.7 figure divides sales rather than contribution margin by operating income, and 0.25 is the margin of safety ratio, not DOL.",
  },

  // I-B-2 Capital structure
  {
    id: "bar-wacc-with-capm",
    blueprint: "I-B-2",
    skill: "Application",
    reference: `${pros}/capital-structure`,
    stem: [
      p("Zenith Co.'s target capital structure, based on market values, is 40% debt, 10% preferred stock and 50% common equity. Its bonds yield 7% before tax, and its tax rate is 25%. Its preferred stock has a cost of 8%. The risk-free rate is 4%, the expected market return is 10%, and Zenith's beta is 1.2."),
      p("Using the capital asset pricing model for the cost of common equity, what is Zenith's weighted average cost of capital?"),
    ],
    choices: choices("8.3%", "8.5%", "9.2%", "10.9%"),
    answer: "B",
    explanation:
      "After-tax cost of debt = 7% x (1 - 0.25) = 5.25%. Cost of equity = 4% + 1.2 x (10% - 4%) = 11.2%. WACC = 0.40 x 5.25% + 0.10 x 8% + 0.50 x 11.2% = 2.1% + 0.8% + 5.6% = 8.5%. Using the pretax cost of debt gives 9.2%; multiplying beta by the full market return gives 10.9%; tax-adjusting the preferred dividend, which is not deductible, gives 8.3%.",
  },
  {
    id: "bar-cost-of-retained-earnings",
    blueprint: "I-B-2",
    skill: "Application",
    reference: `${pros}/capital-structure`,
    stem: [
      p("Ashby Corp.'s common stock sells for $50 per share. It just paid an annual dividend of $2.00 per share, and dividends are expected to grow at a constant 5% a year. New shares could be issued at a flotation cost of 6% of the price."),
      p("Using the dividend growth model, what is Ashby's cost of retained earnings?"),
    ],
    choices: choices("4.2%", "9.0%", "9.2%", "9.5%"),
    answer: "C",
    explanation:
      "The model uses next year's dividend: D1 = $2.00 x 1.05 = $2.10. Cost of retained earnings = $2.10 / $50 + 5% = 4.2% + 5% = 9.2%. Using the dividend just paid gives 9.0%, and 4.2% omits growth. Flotation costs apply only to new shares: $2.10 / ($50 x 0.94) + 5% = about 9.5% is the cost of new common stock, not of retained earnings.",
  },
  {
    id: "bar-loan-covenant-new-note",
    blueprint: "I-B-2",
    skill: "Application",
    reference: `${pros}/capital-structure`,
    stem: [
      p("Brant Co.'s loan agreement requires a debt-to-equity ratio of no more than 1.5 and a current ratio of at least 1.8. Its current balances are:"),
      table(
        ["Current assets", "$2,000,000"],
        ["Current liabilities", "$1,000,000"],
        ["Total liabilities", "$3,000,000"],
        ["Total shareholders' equity", "$2,400,000"],
      ),
      p("Brant plans to borrow $800,000 on a five-year note to buy equipment. If it does, which covenant will Brant violate?"),
    ],
    choices: choices(
      "Both covenants.",
      "Only the minimum current ratio covenant.",
      "Neither covenant.",
      "Only the debt-to-equity covenant.",
    ),
    answer: "D",
    explanation:
      "Debt-to-equity rises from $3,000,000 / $2,400,000 = 1.25 to $3,800,000 / $2,400,000 = 1.58, above the 1.5 limit. The note is long-term and the cash is spent on equipment, so current assets and current liabilities are unchanged and the current ratio stays at 2.0, above the 1.8 minimum.",
  },
  {
    id: "bar-eps-debt-versus-equity",
    blueprint: "I-B-2",
    skill: "Analysis",
    reference: `${pros}/capital-structure`,
    stem: [
      p("Corwin Inc. has 1,000,000 common shares outstanding and no debt. It needs $10,000,000 for an expansion and can either issue 400,000 shares at $25 per share or issue bonds at 8% interest. Its tax rate is 25%, and it expects earnings before interest and taxes (EBIT) of $4,000,000 after the expansion."),
      p("Which conclusion is correct?"),
    ],
    choices: choices(
      "Debt yields EPS of $2.40 against $2.14 for stock, and debt gives the higher EPS whenever EBIT exceeds $2,800,000.",
      "Stock yields EPS of $2.40 against $2.14 for debt, because it adds no interest expense.",
      "Debt yields EPS of $2.40 against $2.14 for stock, but only while EBIT stays below $2,800,000.",
      "The two plans yield the same EPS at EBIT of $4,000,000, because both raise $10,000,000.",
    ),
    answer: "A",
    explanation:
      "Debt: ($4,000,000 - $800,000 interest) x 0.75 / 1,000,000 = $2.40. Stock: $4,000,000 x 0.75 / 1,400,000 = $2.14. The plans tie where EBIT x 0.75 / 1,400,000 = (EBIT - $800,000) x 0.75 / 1,000,000, which gives EBIT of $2,800,000. Above that level the fixed interest cost is spread over fewer shares, so debt produces higher EPS, at the price of greater financial risk.",
  },
  {
    id: "bar-debt-financed-buyback",
    blueprint: "I-B-2",
    skill: "Analysis",
    reference: `${pros}/capital-structure`,
    stem: [
      p("Delmar Co. has EBIT of $6,000,000, annual interest expense of $500,000, 2,000,000 shares outstanding and a 25% tax rate. It plans to borrow $5,000,000 at 6% and use the proceeds to repurchase 200,000 of its shares at $25 each. EBIT is not expected to change."),
      p("What effect will the plan have on earnings per share and on times interest earned?"),
    ],
    choices: choices(
      "EPS decreases, and times interest earned increases.",
      "EPS decreases, and times interest earned decreases.",
      "EPS increases, and times interest earned increases.",
      "EPS increases, and times interest earned decreases.",
    ),
    answer: "D",
    explanation:
      "Before: net income = ($6,000,000 - $500,000) x 0.75 = $4,125,000, EPS = $2.06, times interest earned = 12.0. After: interest = $500,000 + $300,000 = $800,000, net income = $3,900,000, EPS = $3,900,000 / 1,800,000 = $2.17, and times interest earned = $6,000,000 / $800,000 = 7.5. Leverage raises EPS because the after-tax cost of the new debt (4.5%) is below the earnings yield on the shares retired, but coverage weakens.",
  },

  // I-B-3 Investment alternatives using financial valuation decision models
  {
    id: "bar-npv-working-capital",
    blueprint: "I-B-3",
    skill: "Application",
    reference: `${pros}/investment-alternatives`,
    stem: [
      p("Easton Co. is considering a machine that costs $400,000 and requires an additional $50,000 of working capital at the start; the working capital will be recovered at the end of the machine's five-year life. The machine will generate after-tax cash inflows of $110,000 a year and an after-tax salvage value of $30,000 at the end of year 5. Easton's required return is 10%."),
      table(
        ["Present value of an ordinary annuity of $1, 10%, 5 periods", "3.7908"],
        ["Present value of $1, 10%, 5 periods", "0.6209"],
      ),
      p("What is the project's net present value?"),
    ],
    choices: choices("$(14,385)", "$16,660", "$35,615", "$46,988"),
    answer: "B",
    explanation:
      "NPV = $110,000 x 3.7908 + ($30,000 + $50,000) x 0.6209 - ($400,000 + $50,000) = $416,988 + $49,672 - $450,000 = $16,660. Ignoring working capital entirely gives $35,615; including the outflow but not its recovery gives $(14,385); failing to discount the year-5 recovery and salvage gives $46,988.",
  },
  {
    id: "bar-black-scholes-input-changes",
    blueprint: "I-B-3",
    skill: "Application",
    reference: `${pros}/investment-alternatives`,
    stem: [
      p("Fairlane Corp. values employee stock options with the Black-Scholes-Merton model. For a new grant it lowers expected volatility from 30% to 25% and lengthens the expected term from five years to six years. The stock pays no dividends, and all other inputs are unchanged."),
      p("How does each change, considered separately, affect the estimated fair value of each option?"),
    ],
    choices: choices(
      "Lower volatility decreases the value; the longer term increases the value.",
      "Lower volatility increases the value; the longer term increases the value.",
      "Lower volatility decreases the value; the longer term decreases the value.",
      "Lower volatility increases the value; the longer term decreases the value.",
    ),
    answer: "A",
    explanation:
      "A call option's value rises with the volatility of the underlying stock, because the holder gains from upside moves but its loss is capped at the premium, so lower volatility lowers the value. A longer term gives the price more time to rise and lowers the present value of the exercise price, so it raises the value of an option on a non-dividend-paying stock.",
  },
  {
    id: "bar-npv-versus-irr-ranking",
    blueprint: "I-B-3",
    skill: "Analysis",
    reference: `${pros}/investment-alternatives`,
    stem: [
      p("Garrison Co. can undertake only one of two projects. Its cost of capital is 10%, and capital is not rationed."),
      table(
        ["Project X: cost / NPV at 10% / IRR", "$500,000 / $85,000 / 16%"],
        ["Project Y: cost / NPV at 10% / IRR", "$200,000 / $50,000 / 22%"],
      ),
      p("Which project should Garrison choose?"),
    ],
    choices: choices(
      "Project Y, because its internal rate of return is six points higher.",
      "Project Y, because its profitability index is higher.",
      "Project X, because it adds more value at the 10% cost of capital.",
      "Neither project, because NPV and IRR rank the two projects differently.",
    ),
    answer: "C",
    explanation:
      "For mutually exclusive projects without capital rationing, NPV is the better guide: it measures the increase in shareholder wealth and assumes reinvestment at the cost of capital, while IRR assumes reinvestment at the IRR and ignores scale. Project X adds $85,000 against $50,000. Y's profitability index (1.25 against 1.17) matters only when capital is rationed, and a ranking conflict is resolved in favor of NPV, not by rejecting both.",
  },
  {
    id: "bar-make-or-buy-component",
    blueprint: "I-B-3",
    skill: "Analysis",
    reference: `${pros}/investment-alternatives`,
    stem: [
      p("Hadley Co. makes 20,000 units a year of a component at the following cost per unit:"),
      table(
        ["Direct materials", "$12"],
        ["Direct labor", "$8"],
        ["Variable overhead", "$5"],
        ["Fixed overhead (allocated)", "$10"],
      ),
      p("A supplier offers to sell the component for $30 per unit. If Hadley buys, 40% of the fixed overhead can be avoided, and the freed space can be rented out for $40,000 a year. What should Hadley do?"),
    ],
    choices: choices(
      "Make the component, because making costs $60,000 less than buying.",
      "Make the component, because making costs $20,000 less than buying.",
      "Buy the component, because buying saves $100,000.",
      "Buy the component, because buying saves $20,000.",
    ),
    answer: "D",
    explanation:
      "Relevant cost to make = ($12 + $8 + $5 + 40% x $10) x 20,000 = $580,000. Net cost to buy = $30 x 20,000 - $40,000 rent = $560,000, so buying saves $20,000. Ignoring the avoidable fixed overhead gives a $60,000 advantage to making; ignoring the rent gives a $20,000 advantage to making; and including unavoidable allocated overhead overstates the saving at $100,000.",
  },
  {
    id: "bar-present-value-annuity-and-lump-sum",
    blueprint: "I-B-3",
    skill: "Application",
    reference: `${pros}/investment-alternatives`,
    stem: [
      p("Ingram Co. is considering an investment that will pay $50,000 at the end of each of the next four years plus a lump sum of $200,000 at the end of year 4. The appropriate discount rate is 8%."),
      table(
        ["Present value of an ordinary annuity of $1, 8%, 4 periods", "3.3121"],
        ["Present value of an annuity due of $1, 8%, 4 periods", "3.5771"],
        ["Present value of $1, 8%, 4 periods", "0.7350"],
      ),
      p("What is the present value of the investment's cash flows?"),
    ],
    choices: choices("$294,000", "$312,605", "$325,855", "$365,605"),
    answer: "B",
    explanation:
      "PV = $50,000 x 3.3121 + $200,000 x 0.7350 = $165,605 + $147,000 = $312,605. The payments come at the end of each year, so the ordinary annuity factor applies; the annuity-due factor gives $325,855. Leaving the lump sum undiscounted gives $365,605, and discounting all $400,000 as a single year-4 amount gives $294,000.",
  },
  {
    id: "bar-eva-division-comparison",
    blueprint: "I-B-3",
    skill: "Analysis",
    reference: `${pros}/investment-alternatives`,
    stem: [
      p("Jessup Corp. evaluates its divisions using economic value added (EVA). Its weighted average cost of capital is 12%."),
      table(
        ["North Division: invested capital / after-tax operating income", "$10,000,000 / $1,800,000"],
        ["South Division: invested capital / after-tax operating income", "$30,000,000 / $4,500,000"],
      ),
      p("Which division created more value for shareholders this year?"),
    ],
    choices: choices(
      "North, because its return on invested capital of 18% exceeds South's 15%.",
      "North, because its EVA of $1,800,000 exceeds South's.",
      "South, because its EVA of $900,000 exceeds North's EVA of $600,000.",
      "South, because its after-tax operating income is $2,700,000 higher.",
    ),
    answer: "C",
    explanation:
      "EVA = after-tax operating income - (WACC x invested capital). North: $1,800,000 - $1,200,000 = $600,000. South: $4,500,000 - $3,600,000 = $900,000. A higher return on investment does not mean more value created when the other division earns above the cost of capital on a much larger base, and comparing operating income alone ignores the charge for capital.",
  },

  // I-B-4 Risk management
  {
    id: "bar-coso-erm-performance-component",
    blueprint: "I-B-4",
    skill: "Remembering and Understanding",
    reference: `${pros}/risk-management`,
    stem: [
      p("Under COSO's Enterprise Risk Management: Integrating with Strategy and Performance (2017), which component includes identifying and assessing risks, prioritizing them by severity and selecting risk responses?"),
    ],
    choices: choices(
      "Governance and Culture.",
      "Strategy and Objective-Setting.",
      "Performance.",
      "Review and Revision.",
    ),
    answer: "C",
    explanation:
      "The 2017 framework has five components: Governance and Culture; Strategy and Objective-Setting; Performance; Review and Revision; and Information, Communication, and Reporting. Performance covers identifying risk, assessing severity, prioritizing risks, implementing responses and developing a portfolio view. Strategy and Objective-Setting covers risk appetite and business objectives, and Review and Revision covers assessing substantial change and improving ERM.",
  },
  {
    id: "bar-hedge-foreign-currency-payable",
    blueprint: "I-B-4",
    skill: "Application",
    reference: `${pros}/risk-management`,
    stem: [
      p("Kerrigan Co., a U.S. company, must pay a German supplier EUR 2,000,000 in 90 days. Management wants to fix the dollar cost of the payment today. Which action best accomplishes this?"),
    ],
    choices: choices(
      "Buying a 90-day forward contract to purchase EUR 2,000,000.",
      "Selling a 90-day forward contract to deliver EUR 2,000,000.",
      "Buying a 90-day put option on EUR 2,000,000.",
      "Borrowing EUR 2,000,000 today and converting it into dollars.",
    ),
    answer: "A",
    explanation:
      "Kerrigan is exposed to a rise in the euro, so it needs a long euro position: a forward purchase fixes the dollars it will pay. Selling euros forward, buying a put on euros, or borrowing euros and converting them to dollars all add to a short euro position, which is the hedge for a euro receivable, not a payable.",
  },
  {
    id: "bar-cost-of-forgoing-trade-discount",
    blueprint: "I-B-4",
    skill: "Analysis",
    reference: `${pros}/working-capital-management`,
    stem: [
      p("Larue Co.'s main supplier offers terms of 2/10, net 40. Larue can borrow on its bank line of credit at 9% a year and, when it does not take a discount, pays on the last permitted day. Using a 365-day year, what should Larue do, and why?"),
    ],
    choices: choices(
      "Forgo the discount, because its cost is only 2%, well below the 9% borrowing rate.",
      "Take the discount, because the annualized cost of forgoing it is about 18.6%.",
      "Take the discount, because the annualized cost of forgoing it is about 24.8%.",
      "Take the discount, because the annualized cost of forgoing it is about 74.5%.",
    ),
    answer: "C",
    explanation:
      "Forgoing the discount buys 30 extra days of credit (day 10 to day 40) at a cost of 2/98: 2 / 98 x 365 / 30 = 24.8%. That far exceeds the 9% bank rate, so Larue should borrow to pay within 10 days. The 2% is a 30-day cost, not an annual one; 18.6% uses the full 40-day period, and 74.5% uses the 10-day discount period.",
  },
  {
    id: "bar-swot-strength-opportunity",
    blueprint: "I-B-4",
    skill: "Analysis",
    reference: `${pros}/risk-management`,
    stem: [
      p("A regional grocery chain's SWOT analysis identifies the following:"),
      ul(
        "Strength: a well-regarded private-label product line.",
        "Weakness: an outdated online ordering system.",
        "Opportunity: rising demand for home delivery in its markets.",
        "Threat: a national discount chain plans to open stores in the region.",
      ),
      p("Which strategy uses a strength to take advantage of an opportunity?"),
    ],
    choices: choices(
      "Launching a home delivery service built around the private-label products.",
      "Upgrading the online ordering system to match the features of competitors' platforms.",
      "Cutting private-label prices before the discount chain arrives.",
      "Closing stores in the towns the discount chain plans to enter.",
    ),
    answer: "A",
    explanation:
      "A strength-opportunity strategy applies an internal advantage to an external opening: delivery demand is the opportunity, and the private-label line is the strength that differentiates the service. Upgrading the ordering system fixes a weakness to capture an opportunity, cutting prices uses a strength against a threat, and closing stores is a defensive weakness-threat response.",
  },

  // I-B-5 Economic and market influences on business
  {
    id: "bar-price-elasticity-midpoint",
    blueprint: "I-B-5",
    skill: "Application",
    reference: `${pros}/economic-and-market-influences`,
    stem: [
      p("Mallory Co. raised the price of its product from $40 to $44, and monthly unit sales fell from 10,000 to 8,500. Using the midpoint (arc) method, which statement is correct?"),
    ],
    choices: choices(
      "Demand is inelastic (coefficient about 0.59), so total revenue increases.",
      "Demand is unit elastic (coefficient 1.0), so total revenue does not change.",
      "Demand is elastic (coefficient about 1.70), so total revenue increases.",
      "Demand is elastic (coefficient about 1.70), so total revenue decreases.",
    ),
    answer: "D",
    explanation:
      "Percentage change in quantity = 1,500 / 9,250 = 16.2%; percentage change in price = $4 / $42 = 9.5%. Elasticity = 16.2 / 9.5 = about 1.70, which is elastic. When demand is elastic, a price increase lowers total revenue: $40 x 10,000 = $400,000 falls to $44 x 8,500 = $374,000. The 0.59 figure inverts the ratio.",
  },
  {
    id: "bar-real-price-change",
    blueprint: "I-B-5",
    skill: "Application",
    reference: `${pros}/economic-and-market-influences`,
    stem: [
      p("The price of a product rose from $120 to $132 over a period in which the consumer price index rose from 200 to 216. By what percentage did the product's real price change?"),
    ],
    choices: choices("1.85% increase", "2.00% increase", "8.00% increase", "10.00% increase"),
    answer: "A",
    explanation:
      "The nominal price rose 10% and the price level rose 8%. Real price change = 1.10 / 1.08 - 1 = 1.85%; equivalently, $132 x 200 / 216 = $122.22 in base-period dollars, 1.85% above $120. Subtracting the rates (10% - 8% = 2%) is only an approximation, and 8% and 10% are the inflation rate and the nominal change.",
  },
  {
    id: "bar-opportunity-cost-warehouse",
    blueprint: "I-B-5",
    skill: "Application",
    reference: `${pros}/economic-and-market-influences`,
    stem: [
      p("Norwood Co. owns a warehouse that it could lease to a tenant for $90,000 a year. Management instead proposes to use the warehouse to store inventory for a new product line. Annual depreciation on the warehouse is $30,000 and will continue under either choice."),
      p("In evaluating the new product line, what annual opportunity cost should Norwood assign to the warehouse?"),
    ],
    choices: choices("$0", "$30,000", "$60,000", "$90,000"),
    answer: "D",
    explanation:
      "Opportunity cost is the benefit given up by choosing one alternative over the next best one. Using the warehouse means forgoing $90,000 of rent a year. Depreciation is a sunk, allocated cost that continues either way, so it is irrelevant; netting it against the rent ($60,000) or using it instead ($30,000) is wrong, and owning the asset does not make its use free.",
  },
  {
    id: "bar-compare-acquisition-targets",
    blueprint: "I-B-5",
    skill: "Analysis",
    reference: `${pros}/economic-and-market-influences`,
    stem: [
      p("Orrin Corp. will acquire at most one of two targets. Its policy is to pursue only acquisitions with a positive net present value at its 10% cost of capital and a payback period of six years or less, and among qualifying targets to choose the one that adds the most value."),
      table(
        ["Target A: price / PV of cash flows at 10% / payback", "$48 million / $55 million / 7 years"],
        ["Target B: price / PV of cash flows at 10% / payback", "$30 million / $35 million / 5 years"],
      ),
      p("Which recommendation is consistent with Orrin's policy?"),
    ],
    choices: choices(
      "Acquire Target A, because its NPV of $7 million exceeds Target B's.",
      "Acquire Target B, because it is the only target that meets both criteria.",
      "Acquire Target A, because its larger cash flows give it the shorter payback.",
      "Acquire neither, because neither target has a positive NPV.",
    ),
    answer: "B",
    explanation:
      "Both targets have a positive NPV (A: $55 million - $48 million = $7 million; B: $35 million - $30 million = $5 million), but Target A's seven-year payback fails the six-year limit, so it does not qualify. Target B meets both criteria and is the only candidate. Choosing A on NPV alone ignores the stated screen, and A's payback is the longer one.",
  },
];
