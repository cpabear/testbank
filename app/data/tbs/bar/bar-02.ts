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
  rul,
  segment,
  table,
  ul,
} from "../build";

/**
 * BAR Area I, Group B: prospective analysis. Budgets and forecasts,
 * cost-volume-profit analysis, the cost of capital, capital budgeting,
 * relevant costs, option valuation inputs, financial risk, working capital
 * and economics. Written for this project.
 */
const pro = "/bar/business-analysis-prospective";

const RATE = decimals(2);

/* ---- TBS-BAR-00011: cash budget ---------------------------------------- */

const CASH_TREATMENT = [
  "Cash payment in April",
  "Cash payment in May",
  "Cash payment in June",
  "Financing section, in June",
  "Not in the budget: not a cash payment",
  "Not in the budget: paid after June 30",
];
const treatment = picker(CASH_TREATMENT);

const cashBudget: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00011",
  title: "Cash budget: collections, disbursements, and financing needs",
  blueprint: "I-B-1",
  skill: "Application",
  reference: `${pro}/budgeting-forecasting-and-projection`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "sales",
      "Sales Forecast",
      p("**Wexford Valve Supply Co.**\n**Sales by month, Year 2**"),
      table(
        ["Month", "Basis", "Sales ($)"],
        [
          ["February", "Actual", "400,000"],
          ["March", "Actual", "450,000"],
          ["April", "Budget", "500,000"],
          ["May", "Budget", "600,000"],
          ["June", "Budget", "650,000"],
          ["July", "Budget", "550,000"],
        ],
        { widths: [null, 160, 180], align: ["left", "left", "right"] },
      ),
      p("All sales are made on credit."),
    ),
    exhibit(
      "email",
      "Email from Controller",
      fields(
        ["From:", "Dana Whitcomb, Controller"],
        ["To:", "Treasury analyst"],
        ["Sent:", "March 28, Year 2"],
        ["Subject:", "Assumptions for the second-quarter cash budget"],
      ),
      p("Here is what to use for the April-June cash budget."),
      ul(
        "**Collections.** Customers pay 30% of each month's sales in the month of sale, 50% in the following month and 18% in the second month after the sale. The other 2% is never collected.",
        "**Merchandise.** We buy each month's goods a month ahead: purchases in a month equal 60% of the next month's budgeted sales, which is our cost of goods sold. We pay for half of each month's purchases in that month and the other half in the following month.",
        "**Payroll and rent.** Salaries and wages are $55,000 a month and warehouse rent is $10,000 a month, both paid in the month.",
        "**Commissions.** Sales staff earn 4% of sales, paid in the month after the sale.",
        "**Depreciation.** $14,000 a month on the warehouse equipment.",
        "**Equipment.** New forklifts and racking will be delivered in May. We pay the $125,000 in cash on delivery.",
        "**Taxes and dividends.** An estimated income tax payment of $35,000 is due June 15. The board expects to declare a dividend of $25,000 on June 20, payable July 15.",
        "**Cash and borrowing.** We keep at least $40,000 of cash at the end of every month. Under our bank line of credit we borrow at the beginning of a month, in multiples of $10,000, and repay at the end of a month, in multiples of $10,000, as much as the cash above the minimum allows. Interest is 12% a year on the principal repaid and is paid with it. Nothing is drawn on the line at March 31.",
      ),
      p("Dana"),
    ),
    exhibit(
      "balances",
      "Balance Sheet Excerpt",
      p("**Wexford Valve Supply Co.**\n**Selected balances, March 31, Year 2**"),
      table(
        ["Account", "Balance ($)"],
        [
          ["Cash", "45,000"],
          ["Accounts receivable, net of allowance", "378,000"],
          ["Merchandise inventory", "300,000"],
          ["Prepaid insurance", "9,000"],
          ["Accounts payable (merchandise)", "150,000"],
          ["Commissions payable", "18,000"],
          ["Line of credit", "0"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Wexford Valve Supply Co., a privately held distributor of industrial valves and fittings, prepares a cash budget each quarter. Its fiscal year is the calendar year. You are a financial analyst in Wexford's treasury group and are preparing the cash budget for the quarter ending June 30, Year 2, from the forecast and assumptions in the exhibits.",
    ),
    p(
      "**Part 1.** Using the information in the exhibits, enter in column B each amount from Wexford's cash budget for the quarter, or from its budgeted balance sheet at June 30, Year 2. Enter whole dollars. If an amount is zero, enter a zero.",
    ),
    grid("budget", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Cash collected from customers in May"),
        num(
          511000,
          "May collects 30% of May sales, 50% of April sales and 18% of March sales: $600,000 × 30% = $180,000, $500,000 × 50% = $250,000 and $450,000 × 18% = $81,000, for $511,000. The 2% of sales that is never collected never appears as a receipt.",
        ),
      ],
      [
        cell("Cash paid for merchandise purchases in May"),
        num(
          375000,
          "Purchases each month are 60% of the next month's sales: April purchases are $600,000 × 60% = $360,000 and May purchases are $650,000 × 60% = $390,000. May pays the second half of April's purchases and the first half of its own: $180,000 + $195,000 = $375,000.",
        ),
      ],
      [
        cell("Amount borrowed on the line of credit in May"),
        num(
          40000,
          "April ends with $45,000 + $447,000 collected - $413,000 paid = $79,000. May pays $375,000 for merchandise, $55,000 of wages, $20,000 of April commissions, $10,000 of rent and $125,000 for equipment, $585,000 in all, so cash before financing is $79,000 + $511,000 - $585,000 = $5,000. Restoring the $40,000 minimum takes $35,000, rounded up to the next $10,000: $40,000.",
        ),
      ],
      [
        cell("Interest paid on the line of credit in June"),
        num(
          800,
          "June's cash before financing is $45,000 + $585,000 - $484,000 = $146,000, enough to repay the whole $40,000 and stay above the minimum. The loan was outstanding from May 1 to June 30, two months: $40,000 × 12% × 2/12 = $800, paid with the principal.",
        ),
      ],
      [
        cell("Cash balance at June 30, Year 2"),
        num(
          105200,
          "June collects $650,000 × 30% + $600,000 × 50% + $500,000 × 18% = $585,000. It pays $360,000 for merchandise (half of May's $390,000 and half of June's $330,000, which is 60% of July sales), $55,000 of wages, $24,000 of May commissions, $10,000 of rent and the $35,000 tax payment, $484,000 in all. $45,000 + $585,000 - $484,000 - $40,000 repaid - $800 interest = $105,200. Depreciation and the dividend payable in July are not June payments.",
        ),
      ],
      [
        cell("Accounts receivable, net of the allowance, at June 30, Year 2"),
        num(
          550000,
          "At June 30 Wexford still expects to collect 18% of May sales and 68% (50% + 18%) of June sales: $600,000 × 18% + $650,000 × 68% = $108,000 + $442,000 = $550,000. The 2% of sales that will never be collected is covered by the allowance, so it is not part of the net balance.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each item in column A, select in column B how the item is reflected in Wexford's cash budget for the quarter ending June 30, Year 2. " +
        ANY_TIMES,
    ),
    grid("treatment", [430, 380], [
      [head("Item"), head("Treatment in the cash budget")],
      [
        cell("Depreciation of the warehouse equipment, $14,000 a month"),
        treatment(
          "Not in the budget: not a cash payment",
          "Depreciation allocates the cost of assets bought earlier. No cash leaves Wexford when it is recorded, so the cash budget leaves it out, though the budgeted income statement includes it.",
        ),
      ],
      [
        cell("Commissions earned on March sales"),
        treatment(
          "Cash payment in April",
          "Commissions are paid in the month after the sale. The $18,000 earned on March sales (4% × $450,000), shown as commissions payable at March 31, is paid in April.",
        ),
      ],
      [
        cell("Commissions earned on June sales"),
        treatment(
          "Not in the budget: paid after June 30",
          "The $26,000 earned on June sales (4% × $650,000) is paid in July. It is a liability at June 30, not a payment in the quarter.",
        ),
      ],
      [
        cell("Estimated income tax payment"),
        treatment(
          "Cash payment in June",
          "The $35,000 is due June 15, so it is a June operating payment and enters cash before financing. Only borrowings, repayments and the interest paid on them go in the financing section.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00012: cost-volume-profit analysis ------------------------ */

const STRUCTURES = ["The current cost structure", "The robotic cell", "Both would earn the same"];
const RISK = ["Raises it; raises it", "Raises it; lowers it", "Lowers it; raises it", "Lowers it; lowers it"];

const costVolumeProfit: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00012",
  title: "Cost-volume-profit analysis: breakeven, target profit, and a change in cost structure",
  blueprint: "I-B-1",
  skill: "Analysis",
  reference: `${pro}/planning-techniques`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "product-data",
      "Product Data",
      p("**Fenwick Audio Co.**\n**Standard price and cost per unit, Year 3 budget**"),
      table(
        ["Per unit", "Model S ($)", "Model P ($)"],
        [
          ["Selling price", "120.00", "300.00"],
          ["Direct materials", "44.00", "99.00"],
          ["Direct labor", "18.00", "36.00"],
          ["Variable manufacturing overhead", "10.00", "24.00"],
          ["Sales commission (5% of price)", "6.00", "15.00"],
          ["Fixed manufacturing overhead applied", "33.60", "33.60"],
          ["Total cost per unit", "111.60", "207.60"],
        ],
        { widths: [null, 150, 150], align: ["left", "right", "right"] },
      ),
      p(
        "Fixed manufacturing overhead is applied at $33.60 a unit: the budgeted fixed overhead of $1,008,000 divided by budgeted production of 30,000 units.",
      ),
    ),
    exhibit(
      "budget",
      "Year 3 Budget",
      p("**Fenwick Audio Co.**\n**Budgeted contribution income statement, Year 3**"),
      table(
        ["", "Amount ($)"],
        [
          ["Sales: 22,500 Model S and 7,500 Model P", "4,950,000"],
          ["Variable costs", "3,060,000"],
          ["Contribution margin", "1,890,000"],
          ["Fixed manufacturing overhead", "1,008,000"],
          ["Fixed selling and administrative expenses", "504,000"],
          ["Operating income", "378,000"],
          ["Income tax expense (25%)", "94,500"],
          ["Net income", "283,500"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
      p(
        "The plant can make 36,000 speakers a year in any mix. Fenwick plans to hold no finished goods inventory at the start or the end of Year 3.",
      ),
    ),
    exhibit(
      "cfo-email",
      "Email from CFO",
      fields(
        ["From:", "Leah Brandt, Chief Financial Officer"],
        ["To:", "Planning analyst"],
        ["Sent:", "October 14, Year 2"],
        ["Subject:", "Year 3 budget questions"],
      ),
      p(
        "The board would like Year 3 net income of $472,500, and I need to tell them how many speakers that takes at our current prices and costs.",
      ),
      p(
        "Marketing is weighing a campaign for Model P that would shift the mix to two Model S speakers for each Model P. Before we decide, I would like to know what the new mix alone would do to our breakeven point.",
      ),
      p(
        "Engineering has also proposed a robotic assembly cell. It would cut direct labor from $18 to $14 a unit on Model S and from $36 to $24 on Model P, and variable manufacturing overhead from $10 to $8 on Model S and from $24 to $18 on Model P. Leasing and maintaining the cell would add $252,000 a year to fixed manufacturing overhead. Prices, materials, commissions and the sales mix would not change. I want to understand what the cell does to our risk as well as our profit.",
      ),
      p("Leah"),
    ),
  ],
  body: [
    p(
      "Fenwick Audio Co. makes two loudspeakers: the Model S bookshelf speaker and the Model P floor-standing speaker. You are an analyst in Fenwick's planning group, and the chief financial officer has asked you to test the Year 3 budget and a proposal to automate part of the assembly line. Fenwick's income tax rate is 25%.",
    ),
    p(
      "**Part 1.** Using the exhibits, complete column B for the budget as it stands. Each row is independent of the others. Unless a row says otherwise, assume the budgeted sales mix of three Model S speakers for each Model P and the current cost structure.",
    ),
    ul(
      "Enter numbers of units and dollar amounts as whole numbers.",
      "Enter the percentage to one decimal place, for example 12.5 for 12.5%.",
    ),
    grid("current", [560, 250], [
      [head("Measure"), head("Response")],
      [
        cell("Breakeven point, total units of both models"),
        num(
          24000,
          "Contribution margins are $120 - $78 = $42 for Model S and $300 - $174 = $126 for Model P. A bundle of three S and one P earns 3 × $42 + $126 = $252, or $63 a unit. Fixed costs are $1,008,000 + $504,000 = $1,512,000, so breakeven is $1,512,000 ÷ $63 = 24,000 units (18,000 S and 6,000 P). The $33.60 of applied fixed overhead is not a variable cost.",
        ),
      ],
      [
        cell("Breakeven point, sales revenue ($)"),
        num(
          3960000,
          "18,000 × $120 + 6,000 × $300 = $2,160,000 + $1,800,000 = $3,960,000. Dividing fixed costs by the weighted contribution margin ratio gives the same answer: $1,512,000 ÷ ($1,890,000 ÷ $4,950,000).",
        ),
      ],
      [
        cell("Margin of safety, as a percentage of budgeted sales revenue (%)"),
        num(
          20,
          "($4,950,000 - $3,960,000) ÷ $4,950,000 = 20.0%. It is also 1 ÷ the degree of operating leverage: $1,890,000 ÷ $378,000 = 5.0, and 1 ÷ 5.0 = 20%.",
          decimals(1),
        ),
      ],
      [
        cell("Total units of both models needed to earn net income of $472,500"),
        num(
          34000,
          "Pretax income must be $472,500 ÷ (1 - 25%) = $630,000, and ($1,512,000 + $630,000) ÷ $63 = 34,000 units, within the 36,000-unit capacity. Adding the $472,500 to fixed costs without grossing it up for tax gives 31,500 units, which leaves net income short of the target.",
        ),
      ],
      [
        cell("Operating income if total unit sales are 10% below budget ($)"),
        num(
          189000,
          "27,000 units × $63 = $1,701,000 of contribution margin, less $1,512,000 of fixed costs, is $189,000. With a degree of operating leverage of 5.0, a 10% fall in sales cuts operating income by 50%, from $378,000.",
        ),
      ],
      [
        cell("Breakeven point, total units, if the mix shifts to two Model S speakers for each Model P, with no other change"),
        num(
          21600,
          "A bundle of two S and one P earns 2 × $42 + $126 = $210, or $70 a unit, so breakeven is $1,512,000 ÷ $70 = 21,600 units (14,400 S and 7,200 P). A larger share of the higher-margin Model P lowers the breakeven volume.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Complete column B for the robotic assembly cell described in the CFO's email, assuming the budgeted mix of three Model S speakers for each Model P. Enter whole numbers.",
    ),
    grid("robotic", [560, 250], [
      [head("Measure"), head("Units")],
      [
        cell("Breakeven point, total units of both models, with the robotic cell"),
        num(
          24500,
          "The cell lowers variable cost by $4 + $2 = $6 on Model S and $12 + $6 = $18 on Model P, raising contribution margins to $48 and $144. A bundle earns 3 × $48 + $144 = $288, or $72 a unit. Fixed costs rise to $1,512,000 + $252,000 = $1,764,000, and $1,764,000 ÷ $72 = 24,500 units.",
        ),
      ],
      [
        cell("Total unit sales at which both cost structures earn the same operating income"),
        num(
          28000,
          "Set $63 × Q - $1,512,000 = $72 × Q - $1,764,000. The cell adds $9 of contribution margin a unit for $252,000 of fixed cost, so Q = $252,000 ÷ $9 = 28,000 units, where each structure earns $252,000.",
        ),
      ],
    ]),
    p("**Part 3.** Select the best answer to each question in column A."),
    grid("conclusions", [480, 330], [
      [head("Question"), head("Answer")],
      [
        cell("If Year 3 sales were 26,000 units in the budgeted mix, which cost structure would earn the higher operating income?"),
        pick(
          STRUCTURES,
          "The current cost structure",
          "Below the 28,000-unit indifference point, the structure with lower fixed costs earns more. At 26,000 units the current structure earns 26,000 × $63 - $1,512,000 = $126,000 and the cell 26,000 × $72 - $1,764,000 = $108,000.",
        ),
      ],
      [
        cell("At the budgeted 30,000 units, what does the robotic cell do to operating income and to the margin of safety, respectively?"),
        pick(
          RISK,
          "Raises it; lowers it",
          "At 30,000 units the cell earns 30,000 × $72 - $1,764,000 = $396,000, against $378,000 now. Its breakeven rises to 24,500 units, so the margin of safety falls from 20.0% to (30,000 - 24,500) ÷ 30,000 = 18.3%, and operating leverage rises from 5.0 to about 5.5 ($2,160,000 ÷ $396,000). The cell buys more profit at budget with more risk.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00013: weighted average cost of capital ------------------- */

const LOWEST_WACC = [
  "Plan A: the added after-tax debt saves more than the higher costs of debt and equity add",
  "Plan A: it lowers the cost of common equity, the largest component of capital",
  "Plan B: debt is cheaper than equity, so the most debt gives the lowest WACC",
  "Neither: a change in capital structure cannot change the cost of capital",
];

const costOfCapital: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00013",
  title: "Weighted average cost of capital and a change in capital structure",
  blueprint: "I-B-2",
  skill: "Application",
  reference: `${pro}/capital-structure`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "capital",
      "Capital Structure Data",
      p("**Ostrander Mills Inc.**\n**Long-term capital, December 31, Year 4**"),
      table(
        ["Security", "Carrying amount ($)", "Market data"],
        [
          [
            "8.5% bonds payable, interest paid semiannually, due December 31, Year 19; face amount $25,000,000",
            "25,000,000",
            "Quoted at 120 (120% of face), a yield to maturity of 6.4%",
          ],
          ["6% cumulative preferred stock, $100 par, 200,000 shares", "20,000,000", "$75 a share"],
          [
            "Common stock, 4,200,000 shares, with additional paid-in capital and retained earnings",
            "63,000,000",
            "$25 a share",
          ],
          ["**Total**", "**108,000,000**", ""],
        ],
        { widths: [null, 150, 220], align: ["left", "right", "left"] },
      ),
      p("The bonds were issued at par. Ostrander has no other interest-bearing debt."),
    ),
    exhibit(
      "treasurer-memo",
      "Memo from Treasurer",
      fields(
        ["To:", "Corporate finance group"],
        ["From:", "Treasurer"],
        ["Date:", "January 6, Year 5"],
        ["Subject:", "Inputs for the cost of capital review"],
      ),
      p("Please use the following market data, which our investment bank has reviewed."),
      ul(
        "Risk-free rate (yield on 10-year Treasury notes): 4.0%",
        "Expected return on the market: 10.0%",
        "Ostrander's beta: 1.25",
        "Marginal income tax rate: 25%",
        "Expected common dividend next year: $1.25 a share, growing 6.5% a year",
        "Flotation costs on any new common stock: 4% of the price. Neither plan issues common stock.",
      ),
    ),
    exhibit(
      "bank-proposal",
      "Investment Bank Proposal",
      p("**Recapitalization alternatives prepared for Ostrander Mills Inc.**"),
      p(
        "Under both plans Ostrander would issue new bonds at par and use all of the proceeds to repurchase common stock at about $25 a share. We assume that the total market value of Ostrander's capital stays at $150,000,000 and that the risk-free rate and the expected return on the market do not change.",
      ),
      table(
        ["", "Plan A", "Plan B"],
        [
          ["New bonds issued", "$30,000,000", "$60,000,000"],
          ["Debt / preferred stock / common equity, at market value", "40% / 10% / 50%", "60% / 10% / 30%"],
          ["Pretax cost of debt (yield on all bonds)", "7.2%", "9.6%"],
          ["Cost of preferred stock", "8.0%", "9.0%"],
          ["Beta of common stock", "1.55", "2.40"],
          ["Expected credit rating", "BBB", "BB"],
        ],
        { widths: [null, 160, 160], align: ["left", "right", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Ostrander Mills Inc., a public company that makes packaging paper, is reviewing its capital structure. An investment bank has proposed two recapitalizations in which Ostrander would issue bonds and use the proceeds to repurchase common stock. You are a senior analyst in Ostrander's corporate finance group, and the treasurer has asked you to compute Ostrander's weighted average cost of capital (WACC) now and under each plan.",
    ),
    p(
      "**Part 1.** Using the exhibits, compute each measure in column A for Ostrander's current capital structure. Use market values for the weights and the capital asset pricing model (CAPM) for the cost of common equity. Enter each rate as a percentage to two decimal places, for example 7.25 for 7.25%.",
    ),
    grid("current", [560, 250], [
      [head("Measure"), head("Rate (%)")],
      [
        cell("After-tax cost of debt"),
        num(
          4.8,
          "The cost of debt is the yield lenders require today, 6.4%, not the 8.5% coupon or the 7.08% current yield (8.5 ÷ 120). After tax: 6.4% × (1 - 25%) = 4.80%.",
          RATE,
        ),
      ],
      [
        cell("Cost of preferred stock"),
        num(
          8,
          "The annual dividend is 6% × $100 par = $6, and the shares trade at $75: $6 ÷ $75 = 8.00%. Preferred dividends are not deductible, so there is no tax adjustment, and the 6% stated rate is not the return investors now require.",
          RATE,
        ),
      ],
      [
        cell("Cost of common equity"),
        num(
          11.5,
          "CAPM: 4.0% + 1.25 × (10.0% - 4.0%) = 4.0% + 7.5% = 11.50%. Multiplying beta by the 10.0% market return instead of the 6.0% premium gives 16.50%. The dividend growth model agrees: $1.25 ÷ $25 + 6.5% = 11.50%.",
          RATE,
        ),
      ],
      [
        cell("Weight of common equity in total capital, at market value"),
        num(
          70,
          "Market values are debt $25,000,000 × 120% = $30,000,000, preferred 200,000 × $75 = $15,000,000 and common 4,200,000 × $25 = $105,000,000, $150,000,000 in all. $105,000,000 ÷ $150,000,000 = 70.00%. Carrying amounts would give $63,000,000 ÷ $108,000,000 = 58.33%.",
          RATE,
        ),
      ],
      [
        cell("WACC"),
        num(
          9.81,
          "20% × 4.80% + 10% × 8.00% + 70% × 11.50% = 0.96% + 0.80% + 8.05% = 9.81%. Weights at carrying amounts would give about 9.30%, which understates the cost because the market values equity well above its book value.",
          RATE,
        ),
      ],
    ]),
    p(
      "**Part 2.** Using the investment bank's estimates, compute each measure in column A under each plan. Enter each rate as a percentage to two decimal places.",
    ),
    grid("plans", [400, 205, 205], [
      [head("Measure"), head("Plan A (%)"), head("Plan B (%)")],
      [
        cell("Cost of common equity"),
        num(
          13.3,
          "4.0% + 1.55 × 6.0% = 13.30%. More debt makes the remaining equity riskier, which the higher beta reflects.",
          RATE,
        ),
        num(18.4, "4.0% + 2.40 × 6.0% = 18.40%.", RATE),
      ],
      [
        cell("WACC"),
        num(
          9.61,
          "Debt costs 7.2% × (1 - 25%) = 5.40% after tax. 40% × 5.40% + 10% × 8.00% + 50% × 13.30% = 2.16% + 0.80% + 6.65% = 9.61%, down from 9.81%.",
          RATE,
        ),
        num(
          10.74,
          "Debt costs 9.6% × (1 - 25%) = 7.20% after tax. 60% × 7.20% + 10% × 9.00% + 30% × 18.40% = 4.32% + 0.90% + 5.52% = 10.74%, above the current 9.81%.",
          RATE,
        ),
      ],
    ]),
    p("**Part 3.** Select the conclusion that your analysis best supports."),
    grid("conclusion", [330, 480], [
      [head("Question"), head("Conclusion")],
      [
        cell("Which capital structure gives Ostrander the lowest WACC, and why?"),
        pick(
          LOWEST_WACC,
          LOWEST_WACC[0],
          "WACC falls from 9.81% to 9.61% under Plan A and rises to 10.74% under Plan B. Moving from 20% to 40% debt replaces equity costing 11.50% with debt costing 5.40% after tax, which saves more than the higher costs of debt and equity add. At 60% debt the costs of debt, preferred stock and equity climb so steeply that WACC rises, as the trade-off theory predicts. Plan A raises the cost of common equity; it does not lower it.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00014: capital budgeting --------------------------------- */

const IRR_RANGE = [
  "Less than 10%",
  "Between 10% and 14%",
  "Between 14% and 16%",
  "Between 16% and 18%",
  "More than 18%",
];
const CHOICE = [
  "Line 4, because it adds more value in present value terms",
  "The retrofit, because its internal rate of return is higher",
  "The retrofit, because it recovers its cost sooner",
  "The retrofit, because its profitability index is higher",
];
const ACCELERATED = [
  "NPV rises, because the same total tax savings arrive sooner",
  "NPV falls, because larger early deductions reduce early cash flows",
  "NPV is unchanged, because total depreciation over the life is the same",
  "NPV rises, because total depreciation over the life is larger",
];

const capitalBudgeting: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00014",
  title: "Capital budgeting: NPV, IRR, payback, and profitability index",
  blueprint: "I-B-3",
  skill: "Analysis",
  reference: `${pro}/investment-alternatives`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "request",
      "Capital Request",
      p("**Thornbury Packaging Co.**\n**Capital request: Carton Line 4**"),
      table(
        ["Item", "Estimate"],
        [
          ["Equipment price", "$900,000, paid at the start of Year 1"],
          ["Installation and testing", "$100,000, paid at the start of Year 1"],
          [
            "Added working capital (inventory and receivables)",
            "$100,000 at the start of Year 1, recovered in full at the end of Year 5",
          ],
          ["Incremental sales revenue", "$700,000 a year, Years 1-5"],
          ["Incremental cash operating costs", "$340,000 a year, Years 1-5"],
          [
            "Corporate overhead allocated to the line",
            "$30,000 a year; total corporate overhead will not change",
          ],
          [
            "Tax depreciation",
            "Straight-line over five years on the equipment price and installation, no salvage value",
          ],
          [
            "Disposal",
            "Expected to be sold for $60,000 at the end of Year 5, when it is fully depreciated for tax",
          ],
          ["Feasibility study", "$25,000, paid to consultants last year"],
          ["Financing", "A five-year bank loan at 7%, with interest of $63,000 in Year 1"],
        ],
        { widths: [260, null] },
      ),
      p(
        "All operating cash flows occur at the end of each year. Thornbury's income tax rate is 25%, and its required rate of return for projects of this risk is 10%.",
      ),
    ),
    exhibit(
      "factors",
      "Present Value Factors",
      p("**Present value factors for five periods**"),
      table(
        ["Rate", "Present value of $1", "Present value of an ordinary annuity of $1"],
        [
          ["10%", "0.621", "3.791"],
          ["14%", "0.519", "3.433"],
          ["16%", "0.476", "3.274"],
          ["18%", "0.437", "3.127"],
        ],
        { widths: [120, 220, null], align: ["left", "right", "right"] },
      ),
    ),
    exhibit(
      "cfo-email",
      "Email from CFO",
      fields(
        ["From:", "Victor Asante, Chief Financial Officer"],
        ["To:", "Financial analyst"],
        ["Sent:", "December 9, Year 0"],
        ["Subject:", "Line 4 or the retrofit"],
      ),
      p(
        "We can do either Carton Line 4 or the retrofit of Line 2, but not both: they would use the same floor space to serve the same customer orders. We have the capital for either one, and both carry the same risk as our existing business.",
      ),
      p(
        "Plant engineering has already analyzed the retrofit. It costs $400,000 at the start of Year 1 and produces after-tax cash flows of $136,000 a year for five years, with nothing at the end. At 10% its NPV is $115,576, its profitability index 1.29, its IRR about 20.8% and its payback period 2.94 years.",
      ),
      p("Please finish the Line 4 analysis so that I can take a recommendation to the board."),
      p("Victor"),
    ),
  ],
  body: [
    p(
      "Thornbury Packaging Co. makes folding cartons for food producers. You are a financial analyst at Thornbury, and the chief financial officer has asked you to evaluate a proposed new production line, Carton Line 4, and compare it with a retrofit of an existing line that plant engineering has already analyzed.",
    ),
    p(
      "**Part 1.** Using the exhibits, compute each amount in column A for Carton Line 4, with the factors in the *Present Value Factors* exhibit. Enter dollar amounts as whole numbers, rounded to the nearest dollar. Enter the profitability index and the payback period to two decimal places.",
    ),
    grid("line4", [560, 250], [
      [head("Measure"), head("Response")],
      [
        cell("Net initial investment at the start of Year 1 ($)"),
        num(
          1100000,
          "$900,000 price + $100,000 installation + $100,000 of working capital = $1,100,000. The $25,000 feasibility study is a sunk cost.",
        ),
      ],
      [
        cell("After-tax operating cash flow in each of Years 1-5 ($)"),
        num(
          320000,
          "Tax depreciation is ($900,000 + $100,000) ÷ 5 = $200,000 a year. ($700,000 - $340,000) × (1 - 25%) + $200,000 × 25% = $270,000 + $50,000 = $320,000. The allocated overhead does not change in total, so it is not incremental, and the loan interest is left out because the 10% discount rate already charges for financing.",
        ),
      ],
      [
        cell("Cash flow at the end of Year 5 from the sale of the line and the recovery of working capital ($)"),
        num(
          145000,
          "The line is fully depreciated for tax, so the whole $60,000 sale price is taxable: $60,000 × (1 - 25%) = $45,000. The $100,000 of working capital comes back untaxed: $45,000 + $100,000 = $145,000.",
        ),
      ],
      [
        cell("Net present value at 10% ($)"),
        num(
          203165,
          "$320,000 × 3.791 + $145,000 × 0.621 - $1,100,000 = $1,213,120 + $90,045 - $1,100,000 = $203,165.",
        ),
      ],
      [
        cell("Profitability index"),
        num(
          1.18,
          "Present value of the future cash flows ÷ initial investment = ($1,213,120 + $90,045) ÷ $1,100,000 = $1,303,165 ÷ $1,100,000 = 1.18. An index above 1.0 agrees with the positive NPV.",
          RATE,
        ),
      ],
      [
        cell("Payback period of the net initial investment, in years"),
        num(
          3.44,
          "The operating cash flows are level, so payback is $1,100,000 ÷ $320,000 = 3.44 years: $960,000 is recovered in three years and the other $140,000 takes 140/320 of Year 4. The cash at the end of Year 5 comes after payback and does not affect it.",
          RATE,
        ),
      ],
    ]),
    p("**Part 2.** Select the best answer to each question in column A."),
    grid("decisions", [400, 410], [
      [head("Question"), head("Answer")],
      [
        cell("Within which range does the internal rate of return of Carton Line 4 fall?"),
        pick(
          IRR_RANGE,
          "Between 16% and 18%",
          "NPV at 16% is $320,000 × 3.274 + $145,000 × 0.476 - $1,100,000 = $16,700, and at 18% it is $320,000 × 3.127 + $145,000 × 0.437 - $1,100,000 = -$35,995. NPV changes sign between the two rates, so the IRR (about 16.6%) lies between 16% and 18%, above the 10% required return.",
        ),
      ],
      [
        cell("Which project should Thornbury choose?"),
        pick(
          CHOICE,
          CHOICE[0],
          "The projects are mutually exclusive and capital is not rationed, so Thornbury should take the larger NPV: $203,165 for Line 4 against $115,576 for the retrofit. The retrofit's higher IRR and profitability index and its faster payback reflect its smaller size and earlier cash flows, not more value. When the measures disagree, follow NPV.",
        ),
      ],
      [
        cell("If Thornbury instead used an accelerated method that deducts the same total cost earlier for tax, what would happen to the NPV of Carton Line 4?"),
        pick(
          ACCELERATED,
          ACCELERATED[0],
          "Accelerated depreciation deducts the same $1,000,000 in total, but more of it in the early years, so the tax savings arrive sooner and are worth more in present value. NPV rises with no change in the pretax cash flows, and payback shortens too.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00015: relevant costs ------------------------------------- */

const LEASE_OR_BUY = [
  "Buy: its after-tax cost has the lower present value",
  "Lease: its after-tax cost has the lower present value",
  "Lease: it avoids the $400,000 outlay at the start",
  "Buy: its total undiscounted payments are lower",
];

const relevantCosts: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00015",
  title: "Relevant costs: make or buy, a special order, and lease or buy",
  blueprint: "I-B-3",
  skill: "Analysis",
  reference: `${pro}/investment-alternatives`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "housing-cost",
      "Component Cost Report",
      p("**Halvard Pump Works Inc.**\n**Cost to make: pump seal housing, Year 3 budget**"),
      table(
        ["Cost element", "Per unit ($)"],
        [
          ["Direct materials", "9.00"],
          ["Direct labor", "7.00"],
          ["Variable manufacturing overhead", "3.00"],
          ["Fixed manufacturing overhead", "8.00"],
          ["**Total cost to make**", "**27.00**"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p(
        "Budgeted volume is 40,000 housings a year. Fixed manufacturing overhead of $320,000 is assigned to the housing. It includes the $80,000 salary of the supervisor of the housing cell, who would be laid off if Halvard stopped making the housing. The rest is depreciation of the plant and general plant costs, which would continue.",
      ),
      p(
        "Brisk Castings LLC has offered to supply all 40,000 housings a year for three years at $21.50 each, delivered. If Halvard buys them, a neighboring company will lease the floor space the housing cell now uses for $60,000 a year.",
      ),
    ),
    exhibit(
      "special-order",
      "Email from VP of Sales",
      fields(
        ["From:", "Owen Pruitt, Vice President of Sales"],
        ["To:", "Cost analyst"],
        ["Sent:", "November 3, Year 2"],
        ["Subject:", "Overseas order for Model 40 pumps"],
      ),
      p(
        "An overseas distributor wants 10,000 Model 40 pumps for delivery during Year 3 at $140 each. It sells only in markets where we do not, so our regular prices would not be affected. It wants all 10,000 or none.",
      ),
      p(
        "Our regular price is $180. Variable cost is $110 a pump, which includes the $10 sales commission; no commission would be paid on this order, but each pump would need special fittings costing $4. Fixed manufacturing overhead is $1,500,000 a year, or $30 a pump at capacity.",
      ),
      p(
        "The plant can build 50,000 pumps a year, and we have budgeted regular sales of 44,000. We cannot add shifts, so any regular orders the plant could not fill would be lost for good.",
      ),
      p("Owen"),
    ),
    exhibit(
      "lease-quote",
      "Lease Quote",
      p("**Halvard Pump Works Inc.**\n**Test benches: lease or buy, prepared by the treasury group**"),
      ul(
        "Purchase price $400,000, with a four-year life and no salvage value. Halvard would borrow the full price from its bank for four years at 8%. Tax depreciation would be straight-line over four years.",
        "Lease: four payments of $124,000, at the end of each year. The payments are deductible for tax.",
        "Halvard maintains the benches under either alternative.",
        "Halvard's income tax rate is 25%.",
      ),
      table(
        ["Rate", "Present value of an ordinary annuity of $1, four periods"],
        [
          ["6%", "3.465"],
          ["8%", "3.312"],
          ["10%", "3.170"],
        ],
        { widths: [120, null], align: ["left", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Halvard Pump Works Inc. makes industrial pumps and many of their components. You are a cost analyst at Halvard and have been asked to analyze three decisions for the Year 3 plan: whether to buy a component it now makes, whether to accept a special order, and whether to lease or buy new test benches.",
    ),
    p("Using the exhibits, compute each amount in column A. Each decision is independent of the others."),
    ul(
      "Enter amounts per unit to two decimal places, and other dollar amounts as whole numbers.",
      "Enter a decrease in operating income as a negative number, using a leading minus sign.",
    ),
    grid("amounts", [560, 250], [
      [head("Make or buy the seal housing"), head("Amount ($)")],
      [
        cell("Relevant cost per unit of making the housing, before considering the use of the floor space"),
        num(
          21,
          "Only the costs that buying would avoid are relevant: $9.00 + $7.00 + $3.00 + the supervisor's salary, $80,000 ÷ 40,000 = $2.00, for $21.00. The other $6.00 of fixed overhead continues whether Halvard makes or buys.",
          RATE,
        ),
      ],
      [
        cell("Increase (decrease) in annual operating income if Halvard buys the housing and leases out the space"),
        num(
          40000,
          "Making costs $21.00 × 40,000 = $840,000 a year that buying would avoid, and it gives up $60,000 of rent: $900,000. Buying costs $21.50 × 40,000 = $860,000, so operating income rises by $40,000. Comparing the $27.00 full cost with $21.50 would overstate the saving at $220,000.",
        ),
      ],
      [
        cell("Highest price per unit Halvard could pay for the housing without lowering its operating income"),
        num(
          22.5,
          "$900,000 ÷ 40,000 = $22.50: the avoidable cost of making plus the rent forgone, per unit. At any lower price buying raises operating income, before qualitative factors such as quality and reliability of supply.",
          RATE,
        ),
      ],
      [head("Special order for Model 40 pumps"), head("Amount ($)")],
      [
        cell("Contribution margin lost on the regular sales the order would displace"),
        num(
          280000,
          "Idle capacity is 50,000 - 44,000 = 6,000 pumps, so 4,000 of the 10,000 pumps displace regular sales, each with a contribution margin of $180 - $110 = $70: 4,000 × $70 = $280,000.",
        ),
      ],
      [
        cell("Increase (decrease) in Year 3 operating income if Halvard accepts the order"),
        num(
          80000,
          "The order's variable cost is $110 - $10 commission + $4 fittings = $104 a pump, so it earns 10,000 × ($140 - $104) = $360,000 of contribution margin. Less the $280,000 lost on regular sales, operating income rises by $80,000. The $30 of fixed overhead a pump is incurred either way.",
        ),
      ],
      [
        cell("Lowest price per pump at which the order would not reduce operating income"),
        num(
          132,
          "(10,000 × $104 + $280,000) ÷ 10,000 = $104 + $28 = $132.00: the order's incremental cost plus the contribution margin it displaces, spread over its 10,000 pumps.",
          RATE,
        ),
      ],
      [head("Lease or buy the test benches"), head("Amount ($)")],
      [
        cell("Present value of the after-tax cost of leasing"),
        num(
          322245,
          "Leasing substitutes for borrowing, so the after-tax flows are discounted at the after-tax cost of debt, 8% × (1 - 25%) = 6%. $124,000 × (1 - 25%) = $93,000 a year × 3.465 = $322,245.",
        ),
      ],
      [
        cell("Present value of the after-tax cost of buying"),
        num(
          313375,
          "Depreciation of $400,000 ÷ 4 = $100,000 a year saves $25,000 of tax a year, worth $25,000 × 3.465 = $86,625. Discounted at 6%, the after-tax loan payments are worth the $400,000 borrowed, so buying costs $400,000 - $86,625 = $313,375.",
        ),
      ],
    ]),
    p("Select the best answer to the question in column A."),
    grid("lease-decision", [400, 410], [
      [head("Question"), head("Answer")],
      [
        cell("Should Halvard lease or buy the test benches, and why?"),
        pick(
          LEASE_OR_BUY,
          LEASE_OR_BUY[0],
          "Buying costs $313,375 in present value against $322,245 for leasing, $8,870 less, so Halvard should buy, before qualitative factors such as obsolescence. Avoiding the initial outlay is no advantage in itself, because the loan finances the purchase, and undiscounted totals ignore both timing and taxes.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00016: Black-Scholes inputs ------------------------------- */

const optionInputs: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00016",
  title: "Option valuation: Black-Scholes inputs and the effect of changes in assumptions",
  blueprint: "I-B-3",
  skill: "Application",
  reference: `${pro}/investment-alternatives`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "inputs",
      "Warrant Valuation Inputs",
      p("**Carrow Instruments Inc.**\n**Black-Scholes valuation of the proposed warrants, March 3, Year 4**"),
      table(
        ["Input", "Base case", "Change under discussion"],
        [
          ["Current price of Carrow common stock", "$52.00", "None"],
          ["Exercise price", "$60.00", "$65.00"],
          ["Term (exercise only at the end of the term)", "5 years", "7 years"],
          ["Expected volatility of the stock", "30%", "25%, estimated from the last two years of prices only"],
          ["Risk-free interest rate", "4.0%", "5.0%"],
          ["Expected dividend yield", "1.0%", "2.0%"],
          ["**Value per warrant**", "**$13.12**", ""],
        ],
        { widths: [null, 130, 250], align: ["left", "right", "left"] },
      ),
      p("Each change under discussion would be made alone, with the other inputs at the base case."),
    ),
    exhibit(
      "quotes",
      "Option Quotes",
      p("**Dealer quotes for European-style options on Carrow common stock, March 3, Year 4**"),
      p("Carrow common stock closed at $52.00. All four options expire in six months."),
      table(
        ["Option", "Exercise price ($)", "Price ($)"],
        [
          ["Call", "45.00", "8.95"],
          ["Call", "55.00", "3.46"],
          ["Put", "45.00", "1.32"],
          ["Put", "55.00", "5.63"],
        ],
        { widths: [null, 180, 180], align: ["left", "right", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Carrow Instruments Inc., a public company, plans to issue five-year notes with detachable warrants. Each warrant will give its holder the right to buy one share of Carrow common stock for the exercise price at the end of five years. Carrow's treasury group has valued the warrants with the Black-Scholes option pricing model. You are the assistant treasurer.",
    ),
    p(
      "**Part 1.** Using the *Option Quotes* exhibit, enter in columns B and C the intrinsic value and the time value of each option in column A. Enter dollars and cents to two decimal places. If an amount is zero, enter a zero.",
    ),
    grid("values", [410, 200, 200], [
      [head("Option"), head("Intrinsic value ($)"), head("Time value ($)")],
      [
        cell("Call option, exercise price $55.00"),
        num(
          0,
          "A call's intrinsic value is the stock price less the exercise price, but never less than zero. The right to buy at $55 when the stock trades at $52 is out of the money: intrinsic value is $0.00, not -$3.00.",
          RATE,
        ),
        num(
          3.46,
          "Time value is the price less the intrinsic value: $3.46 - $0.00 = $3.46. All of an out-of-the-money option's price is time value, paid for the chance that the stock rises above $55 before expiration.",
          RATE,
        ),
      ],
      [
        cell("Put option, exercise price $55.00"),
        num(
          3,
          "A put's intrinsic value is the exercise price less the stock price: $55.00 - $52.00 = $3.00, so the put is in the money.",
          RATE,
        ),
        num(
          2.63,
          "$5.63 price - $3.00 intrinsic value = $2.63. Time value shrinks as expiration nears; at expiration the put will be worth exactly its intrinsic value.",
          RATE,
        ),
      ],
    ]),
    p(
      "**Part 2.** A treasury analyst has drafted the memo below for the chief financial officer. Review it against the *Warrant Valuation Inputs* exhibit and the Black-Scholes model.",
    ),
    p(
      "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rfields(
        ["To:", "Chief Financial Officer"],
        ["From:", "Treasury analyst"],
        ["Date:", "March 4, Year 4"],
        ["Subject:", "Sensitivity of the warrant value to our assumptions (DRAFT)"],
      ),
      rp(
        "Using the Black-Scholes model and the base-case inputs, each warrant is worth about $13.12. Because the warrants can be exercised only at the end of their term, the model's assumption of European-style exercise fits them. You asked how the value would move if we changed one input at a time, holding the others at the base case.",
      ),
      rul(
        [
          "**Exercise price.** ",
          segment(
            "exercise",
            "Raising the exercise price from $60 to $65 would increase the value of each warrant, because holders would receive more when they exercise.",
            [
              "Raising the exercise price from $60 to $65 would decrease the value of each warrant, because holders would have to pay more to exercise.",
              "Raising the exercise price from $60 to $65 would not change the value of each warrant, because the warrants have no intrinsic value today.",
              "Raising the exercise price from $60 to $65 would decrease the value of each warrant, because it would lower the warrants' time value to zero.",
            ],
            "Raising the exercise price from $60 to $65 would decrease the value of each warrant, because holders would have to pay more to exercise.",
            "A call is worth less when the price the holder must pay to exercise it is higher; at $65 the warrant is worth about $11.69. Intrinsic value is zero at either exercise price, but the higher price lowers the time value. It does not remove it.",
          ),
        ],
        [
          "**Term.** ",
          segment(
            "term",
            "Extending the term from five to seven years would increase the value, because more time gives the stock price more opportunity to rise above the exercise price.",
            [
              "Extending the term from five to seven years would decrease the value, because the holder would wait longer to receive any payoff.",
              "Extending the term from five to seven years would not change the value, because the term affects only options that are in the money.",
            ],
            "original",
            "More time gives the stock more chance to rise above $60 while the holder's loss stays capped at what was paid, and the exercise price is paid later, so a longer term raises the value of a call, to about $16.09. The original statement is right.",
          ),
        ],
        [
          "**Volatility.** ",
          segment(
            "volatility",
            "Using 25% volatility instead of 30% would increase the value, because a less volatile stock is less risky for the holder.",
            [
              "Using 25% volatility instead of 30% would decrease the value, because lower volatility reduces the chance of a large gain while the holder's loss is still limited.",
              "Using 25% volatility instead of 30% would not change the value, because volatility affects the value of puts but not of calls.",
            ],
            "Using 25% volatility instead of 30% would decrease the value, because lower volatility reduces the chance of a large gain while the holder's loss is still limited.",
            "Higher volatility raises the value of both calls and puts, because the holder gains from a large move in its favor and can lose no more than the premium on a large move against it. Cutting volatility to 25% lowers the value, to about $11.02.",
          ),
        ],
        [
          "**Risk-free rate.** ",
          segment(
            "rate",
            "A risk-free rate of 5% instead of 4% would decrease the value, because the warrant's payoff would be discounted at a higher rate.",
            [
              "A risk-free rate of 5% instead of 4% would increase the value, because it lowers the present value of the exercise price the holder pays later.",
              "A risk-free rate of 5% instead of 4% would not change the value, because the model discounts at Carrow's cost of equity.",
            ],
            "A risk-free rate of 5% instead of 4% would increase the value, because it lowers the present value of the exercise price the holder pays later.",
            "A higher risk-free rate lowers the present value of the $60 the holder pays at exercise, which raises the value of a call, here to about $14.05. It would lower the value of a put. The model discounts at the risk-free rate, not the cost of equity.",
          ),
        ],
        [
          "**Dividends.** ",
          segment(
            "dividends",
            "A dividend yield of 2% instead of 1% would decrease the value, because dividends lower the stock price and warrant holders do not receive them.",
            [
              "A dividend yield of 2% instead of 1% would increase the value, because a higher dividend signals higher expected earnings.",
              "A dividend yield of 2% instead of 1% would not change the value, because warrant holders do not receive dividends.",
            ],
            "original",
            "Dividends move value out of the stock to the shareholders who receive them, lowering the share price on which the warrant's payoff depends. A higher dividend yield lowers the value of a call, to about $11.62, so the original statement is right.",
          ),
        ],
      ),
      rp(
        segment(
          "growth",
          "The model also requires an estimate of Carrow's expected growth in earnings per share, for which we used 8% a year.",
          [
            "The model also requires an estimate of Carrow's cost of equity, for which we used 11% a year.",
            "The model also requires an estimate of Carrow's beta, for which we used 1.2.",
          ],
          "delete",
          "The model's inputs are the stock price, the exercise price, the term, volatility, the risk-free rate and dividends. It needs no estimate of earnings growth, the cost of equity or beta, because the stock price already reflects investors' expectations, so the sentence should be removed.",
        ),
        " I would be glad to run any combination of these changes.",
      ),
    ),
  ],
};

/* ---- TBS-BAR-00017: financial risk management -------------------------- */

const RESPONSES = [
  "Sell euros under a 90-day forward contract",
  "Buy euros under a 90-day forward contract",
  "Enter a swap to pay fixed and receive SOFR",
  "Enter a swap to receive fixed and pay SOFR",
  "Buy wheat futures contracts",
  "Sell wheat futures contracts",
  "Shift the portfolio to bonds with a shorter duration",
  "Arrange a committed revolving credit facility",
];
const respond = picker(RESPONSES);

const riskManagement: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00017",
  title: "Risk management: mitigating currency, interest rate, commodity price, and liquidity risks",
  blueprint: "I-B-4",
  skill: "Application",
  reference: `${pro}/risk-management`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "exposures",
      "Treasury Exposure Report",
      p("**Calloway Milling Co.**\n**Treasury exposure report, March 31, Year 3**"),
      table(
        ["Exposure", "Details"],
        [
          [
            "Euro receivable",
            "€4,000,000 due June 29, Year 3, from a German bakery chain for flour shipped in March",
          ],
          [
            "Euro payable",
            "€1,500,000 due June 29, Year 3, to a Dutch supplier for milling equipment delivered in March",
          ],
          [
            "Term loan",
            "$20,000,000 at SOFR plus 1.75%, with the rate reset and interest paid quarterly; matures in Year 8. SOFR is now 3.60%.",
          ],
          [
            "Wheat purchases",
            "Calloway will buy 600,000 bushels of wheat in July for its fall production. Wheat is priced in U.S. dollars.",
          ],
          [
            "Reserve portfolio",
            "$5,000,000 of investment-grade corporate bonds with a modified duration of 4.0 years, held to meet unexpected needs for cash",
          ],
          [
            "Seasonal cash needs",
            "The cash forecast shows a shortfall of up to $3,000,000 in September and October, when Calloway pays for harvest-season wheat before its flour sales are collected. Calloway has no committed bank facility.",
          ],
        ],
        { widths: [170, null] },
      ),
    ),
    exhibit(
      "quotes",
      "Market Quotes",
      p("**Quotes obtained by Calloway's treasury group, March 31, Year 3**"),
      table(
        ["Instrument", "Quote"],
        [
          ["Euro, spot", "$1.10 per euro"],
          ["Euro, 90-day forward", "$1.09 per euro"],
          ["Five-year interest rate swap, quarterly settlement", "Pay 4.10% fixed and receive SOFR, or the reverse"],
          ["Wheat, spot", "$6.40 a bushel"],
          ["Wheat futures for July delivery", "$6.20 a bushel"],
          [
            "Committed revolving credit facility from Calloway's bank",
            "$5,000,000 for three years; draws at SOFR plus 2.00%; commitment fee of 0.25% a year on the unused amount",
          ],
        ],
        { widths: [280, null] },
      ),
    ),
    exhibit(
      "minutes",
      "Risk Committee Minutes",
      p("**Calloway Milling Co.**\n**Minutes of the risk committee, March 24, Year 3 (excerpt)**"),
      ol(
        "The committee reaffirmed the board's risk appetite statement: Calloway accepts commodity and financial market risk only to the extent needed to run its milling business, and it does not take positions to profit from market movements.",
        "The treasurer reported that she expects interest rates, including SOFR and the yields on corporate bonds, to rise over the next two years.",
        "The committee confirmed the hedging policy: derivatives may be used only to hedge specific receivables, payables, purchases and borrowings, and the interest rate risk of the reserve portfolio is managed through the bonds it holds. Currency exposures are hedged net, not gross, and no more than two-thirds of a forecast commodity purchase may be hedged more than 60 days before the purchase.",
        "The treasury group will bring recommendations for each exposure in the March 31 report to the next meeting.",
      ),
    ),
  ],
  body: [
    p(
      "Calloway Milling Co., a privately held U.S. flour miller, reports in U.S. dollars. You are an analyst in Calloway's treasury group, preparing recommendations for the risk committee on the exposures in the treasury group's March 31, Year 3, report.",
    ),
    p(
      "**Part 1.** For each exposure in column A, select in column B the action that best reduces the risk within the committee's policy and the treasurer's expectations. " +
        ANY_TIMES,
    ),
    grid("actions", [380, 430], [
      [head("Exposure"), head("Recommended action")],
      [
        cell("The euro receivable and the euro payable, both due June 29"),
        respond(
          "Sell euros under a 90-day forward contract",
          "Calloway will receive €4,000,000 and pay €1,500,000 on the same date, a net asset position that loses value if the euro weakens. Selling euros forward locks in $1.09 per euro on the net amount. Buying euros forward would add to the exposure.",
        ),
      ],
      [
        cell("The variable-rate term loan"),
        respond(
          "Enter a swap to pay fixed and receive SOFR",
          "Calloway pays SOFR plus 1.75%, and rates are expected to rise. A swap in which it pays fixed and receives SOFR offsets the variable part of its interest, turning the loan into synthetic fixed-rate debt without refinancing. Receiving fixed and paying SOFR would add to the exposure.",
        ),
      ],
      [
        cell("The July wheat purchases"),
        respond(
          "Buy wheat futures contracts",
          "A future buyer of wheat loses if the price rises. Long futures gain when the price rises, offsetting the higher cost of the wheat. Selling futures is the hedge for a holder or producer of wheat.",
        ),
      ],
      [
        cell("The reserve bond portfolio"),
        respond(
          "Shift the portfolio to bonds with a shorter duration",
          "Bond prices fall when yields rise, and duration measures by how much. With yields expected to rise, a shorter duration shrinks the expected loss. The policy reserves derivatives for specific transactions and borrowings and manages the portfolio through the bonds it holds, so a swap is not the answer here.",
        ),
      ],
      [
        cell("The September-October cash shortfall"),
        respond(
          "Arrange a committed revolving credit facility",
          "Liquidity risk is the risk of not meeting obligations as they come due. A committed revolving facility gives pre-arranged borrowing capacity for the seasonal gap. The derivatives in the list manage price risks, not a shortage of cash.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Using the exhibits, compute each amount in column A. Enter whole numbers, and enter every amount, including a loss or a decline, as a positive number.",
    ),
    grid("amounts", [610, 200], [
      [head("Measure"), head("Amount")],
      [
        cell("Euros Calloway should sell forward for June 29 under its hedging policy (€)"),
        num(
          2500000,
          "Net exposure = €4,000,000 receivable - €1,500,000 payable = €2,500,000. Selling the gross €4,000,000 forward would overhedge, leaving Calloway exposed in the opposite direction on €1,500,000.",
        ),
      ],
      [
        cell("Net loss on the two euro positions, measured from today's spot rate, if Calloway does not hedge and the euro is at $1.04 on June 29 ($)"),
        num(
          150000,
          "The receivable loses €4,000,000 × ($1.10 - $1.04) = $240,000 of dollar value, and the payable shrinks by €1,500,000 × $0.06 = $90,000: a net loss of $150,000, which equals €2,500,000 × $0.06.",
        ),
      ],
      [
        cell("Annual interest cost of the term loan and the swap together, if Calloway swaps the full $20,000,000 ($)"),
        num(
          1170000,
          "Calloway pays SOFR + 1.75% on the loan, receives SOFR on the swap and pays 4.10% fixed: the SOFR legs cancel, leaving 1.75% + 4.10% = 5.85%. $20,000,000 × 5.85% = $1,170,000, whatever SOFR does. Today's 3.60% SOFR does not enter the calculation.",
        ),
      ],
      [
        cell("Net cost of the 600,000 bushels, after the futures gain, if Calloway buys July futures on March 31 on the most bushels its policy allows and wheat is $6.90 a bushel when it buys the wheat and closes the futures ($)"),
        num(
          3860000,
          "March 31 is more than 60 days before the July purchase, so the policy allows two-thirds of 600,000 = 400,000 bushels. Calloway pays 600,000 × $6.90 = $4,140,000 for the wheat and gains 400,000 × ($6.90 - $6.20) = $280,000 on the futures: $3,860,000 net. The hedged bushels cost $6.20 each and the rest $6.90. The $6.40 spot price in March plays no part.",
        ),
      ],
      [
        cell("Approximate decline in the value of the reserve portfolio if bond yields rise by 1.5 percentage points ($)"),
        num(
          300000,
          "Change in value ≈ -modified duration × change in yield × value = -4.0 × 0.015 × $5,000,000 = -$300,000, a decline of $300,000.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00018: working capital and the cash conversion cycle ------- */

const EFFECT = ["Increase", "Decrease", "No effect"];
const effect = picker(EFFECT);

const workingCapital: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00018",
  title: "Working capital: cash conversion cycle and the effect of proposed changes",
  blueprint: "I-B-4",
  skill: "Analysis",
  reference: `${pro}/working-capital-management`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "financials",
      "Financial Data",
      p("**Fairhaven Office Interiors Inc.**\n**Selected financial data, Year 2**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Sales, all on credit", "43,800,000"],
          ["Cost of goods sold", "29,200,000"],
          ["**Balances at December 31, Year 2**", ""],
          ["Cash", "1,200,000"],
          ["Accounts receivable", "6,000,000"],
          ["Inventory", "6,400,000"],
          ["Prepaid expenses", "400,000"],
          ["Total current assets", "14,000,000"],
          ["Accounts payable", "2,800,000"],
          ["Accrued liabilities", "1,200,000"],
          ["Bank line of credit", "4,000,000"],
          ["Total current liabilities", "8,000,000"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
      p(
        "Fairhaven measures days on year-end balances and a 365-day year: days sales outstanding on sales, and days inventory outstanding and days payables outstanding on cost of goods sold. Balances were about the same throughout Year 2.",
      ),
    ),
    exhibit(
      "treasurer-memo",
      "Memo from Treasurer",
      fields(
        ["To:", "Financial planning analyst"],
        ["From:", "Treasurer"],
        ["Date:", "January 5, Year 3"],
        ["Subject:", "Working capital proposals for Year 3"],
      ),
      p("Please evaluate the three proposals below, each on its own, assuming Year 3 sales and cost of goods sold equal Year 2's."),
      ol(
        "**Early-payment discount.** Offer customers terms of 1/10, net 30. We expect customers who buy 40% of our sales to take the discount, and days sales outstanding to fall to 38.",
        "**Vendor-managed inventory.** Our two largest suppliers would manage our stock levels for a fee of $60,000 a year. Days inventory outstanding would fall to 65.",
        "**Longer supplier terms.** Our suppliers would accept payment in 45 days instead of 35 if we accept a price increase of 0.1% on annual purchases, which equal cost of goods sold. Ignore the effect of the price increase on the days measures.",
      ),
      p(
        "Any cash released would repay our bank line, which costs 7% a year. Ignore income taxes. Separately, the controller would like to pay $1,000,000 of year-end bonuses, included in accrued liabilities, in cash on January 2, Year 3, before any of these proposals takes effect.",
      ),
    ),
  ],
  body: [
    p(
      "Fairhaven Office Interiors Inc. distributes office furniture to businesses. You are a financial planning analyst at Fairhaven, and the treasurer has asked you to evaluate three proposals to shorten Fairhaven's cash conversion cycle and one planned transaction.",
    ),
    p("**Part 1.** Using the *Financial Data* exhibit, compute the cash conversion cycle in days. Enter whole numbers."),
    grid("cycle", [560, 250], [
      [head("Measure"), head("Days")],
      [
        cell("Cash conversion cycle for Year 2"),
        num(
          95,
          "Sales per day are $43,800,000 ÷ 365 = $120,000 and cost of goods sold per day $29,200,000 ÷ 365 = $80,000. DSO = $6,000,000 ÷ $120,000 = 50, DIO = $6,400,000 ÷ $80,000 = 80 and DPO = $2,800,000 ÷ $80,000 = 35. The cycle is DIO + DSO - DPO = 80 + 50 - 35 = 95 days.",
        ),
      ],
      [
        cell("Cash conversion cycle if all three proposals were adopted"),
        num(
          58,
          "65 + 38 - 45 = 58 days, 37 days shorter. Paying suppliers later shortens the cycle, because supplier credit finances more of the operating cycle.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each proposal in the treasurer's memo, enter in column B the cash it would release and in column C its net effect on annual pretax income, valuing the cash released at the bank line's 7% rate. Enter whole numbers. Enter a decrease in pretax income as a negative number, using a leading minus sign.",
    ),
    grid("proposals", [370, 220, 220], [
      [head("Proposal"), head("Cash released ($)"), head("Net effect on pretax income ($)")],
      [
        cell("1. Early-payment discount"),
        num(
          1440000,
          "Receivables are carried at selling price, so each day of DSO is worth a day of sales: (50 - 38) × $120,000 = $1,440,000. Valuing the days at cost of goods sold would understate it at $960,000.",
        ),
        num(
          -74400,
          "Interest saved: $1,440,000 × 7% = $100,800. Discounts cost 1% × 40% × $43,800,000 = $175,200. Net: $100,800 - $175,200 = -$74,400. The proposal releases the most cash but lowers pretax income.",
        ),
      ],
      [
        cell("2. Vendor-managed inventory"),
        num(
          1200000,
          "Inventory is carried at cost, so each day of DIO is worth a day of cost of goods sold: (80 - 65) × $80,000 = $1,200,000.",
        ),
        num(24000, "$1,200,000 × 7% = $84,000 of interest saved, less the $60,000 fee: $24,000."),
      ],
      [
        cell("3. Longer supplier terms"),
        num(
          800000,
          "Payables are carried at cost, so each day of DPO is worth a day of cost of goods sold: (45 - 35) × $80,000 = $800,000.",
        ),
        num(
          26800,
          "$800,000 × 7% = $56,000 of interest saved, less the price increase of 0.1% × $29,200,000 = $29,200: $26,800.",
        ),
      ],
    ]),
    p(
      "**Part 3.** For the controller's planned payment of $1,000,000 of accrued bonuses in cash on January 2, Year 3, select in columns B and C its effect on Fairhaven's current ratio and quick ratio, compared with December 31, Year 2. " +
        ANY_TIMES,
    ),
    grid("ratios", [370, 220, 220], [
      [head("Transaction"), head("Current ratio"), head("Quick ratio")],
      [
        cell("Pay $1,000,000 of accrued bonuses in cash"),
        effect(
          "Increase",
          "Current assets fall to $13,000,000 and current liabilities to $7,000,000, so the current ratio rises from 1.75 ($14,000,000 ÷ $8,000,000) to 1.86. Paying a current liability with cash raises a ratio that is above 1.0, and working capital stays at $6,000,000.",
        ),
        effect(
          "Decrease",
          "Quick assets (cash and receivables) fall from $7,200,000 to $6,200,000, so the quick ratio falls from 0.90 ($7,200,000 ÷ $8,000,000) to 0.89 ($6,200,000 ÷ $7,000,000). Paying a current liability with cash lowers a ratio that is below 1.0.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00019: economics ------------------------------------------ */

const ELASTICITY = ["Elastic", "Inelastic", "Unit elastic"];
const RELATION = ["Substitutes", "Complements", "Unrelated goods"];
const SHIFTS = [
  "Rises; rises",
  "Rises; falls",
  "Rises; cannot be determined",
  "Cannot be determined; rises",
  "Falls; cannot be determined",
];
const OPPORTUNITY = [
  "$84,000 of rent from leasing the bay",
  "$40,000 of storage fees saved",
  "$124,000, the benefits of both other uses",
  "$600,000, the carrying amount of the bay",
];

const economics: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00019",
  title: "Economics: price elasticity, supply and demand, and opportunity cost",
  blueprint: "I-B-5",
  skill: "Application",
  reference: `${pro}/economic-and-market-influences`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "price-test",
      "Pricing Test Results",
      p("**Marlow Kettle Co.**\n**1.7-liter electric kettle: results of the price increase**"),
      table(
        ["", "Before", "After"],
        [
          ["Period", "February through July, Year 2", "February through July, Year 3"],
          ["Selling price", "$45", "$55"],
          ["Average monthly unit sales", "22,000", "17,000"],
          ["Variable cost per kettle", "$25", "$25"],
        ],
        { widths: [null, 240, 220], align: ["left", "right", "right"] },
      ),
      p(
        "Marketing reports that nothing else affecting demand for the kettle changed between the two periods: competitors' prices, advertising and household incomes were stable.",
      ),
    ),
    exhibit(
      "market-notes",
      "Market Notes",
      p("**Notes from Marlow's market analyst, August, Year 3**"),
      ul(
        "**Rival price cut.** In March, Year 1, the leading rival cut the price of its comparable kettle from $50 to $40. Marlow's monthly unit sales of the 1.7-liter kettle fell from 20,000 to 18,800 the next month, with Marlow's own price unchanged at $45 and nothing else changing.",
        "**Next year.** New tariffs on imported heating elements will raise production costs for every kettle maker. At the same time, a popular cooking program is expected to increase consumers' interest in loose-leaf tea and the kettles used to brew it.",
        "**Incomes.** Household incomes in Marlow's markets are forecast to rise about 3% next year.",
      ),
    ),
    exhibit(
      "bay",
      "Assembly Bay Options",
      p("**Marlow Kettle Co.**\n**Uses proposed for the vacant assembly bay (carrying amount $600,000)**"),
      table(
        ["Use", "Annual effect"],
        [
          ["Lease the bay to a neighboring manufacturer", "Rent of $84,000"],
          ["Assemble a new travel kettle line", "Contribution margin of $150,000, less $50,000 of added fixed costs"],
          ["Store spare parts now kept in a rented warehouse", "Warehouse fees of $40,000 saved"],
        ],
        { widths: [null, 380] },
      ),
      p("The bay can be put to only one of these uses."),
    ),
  ],
  body: [
    p(
      "Marlow Kettle Co. makes electric kettles. You are a business analyst at Marlow, and the vice president of strategy has asked you to interpret the results of a recent price increase, read the market for next year, and compare uses for a vacant assembly bay.",
    ),
    p("**Part 1.** Using the exhibits, compute each measure in column A."),
    ul(
      "Enter elasticities to two decimal places, with a leading minus sign if the measure is negative.",
      "Enter dollar amounts as whole numbers. Enter a decrease as a negative number, using a leading minus sign.",
    ),
    grid("measures", [610, 200], [
      [head("Measure"), head("Response")],
      [
        cell("Price elasticity of demand for the 1.7-liter kettle, by the midpoint (arc) method, in absolute value"),
        num(
          1.28,
          "Average quantity is (22,000 + 17,000) ÷ 2 = 19,500 and average price ($45 + $55) ÷ 2 = $50. Quantity changes -5,000 ÷ 19,500 = -25.64% and price $10 ÷ $50 = 20.00%, so PED = -25.64% ÷ 20.00% = -1.28, or 1.28 in absolute value.",
          RATE,
        ),
      ],
      [
        cell("Change in monthly total revenue from the price increase ($)"),
        num(
          -55000,
          "Revenue falls from 22,000 × $45 = $990,000 to 17,000 × $55 = $935,000, a decrease of $55,000. With elastic demand, a price increase lowers total revenue.",
        ),
      ],
      [
        cell("Change in monthly contribution margin from the price increase ($)"),
        num(
          70000,
          "Contribution margin rises from 22,000 × ($45 - $25) = $440,000 to 17,000 × ($55 - $25) = $510,000, an increase of $70,000. Elasticity describes revenue, not profit: each kettle no longer sold also saved $25 of variable cost.",
        ),
      ],
      [
        cell("Cross-price elasticity of demand for Marlow's kettle with respect to the rival's price, measuring each change from its starting value"),
        num(
          0.3,
          "Marlow's quantity changed (18,800 - 20,000) ÷ 20,000 = -6%, and the rival's price changed ($40 - $50) ÷ $50 = -20%. Cross-price elasticity = -6% ÷ -20% = 0.30.",
          RATE,
        ),
      ],
      [
        cell("Net annual advantage (disadvantage) of the travel kettle line over the best alternative use of the bay ($)"),
        num(
          16000,
          "The travel kettle line adds $150,000 - $50,000 = $100,000 a year. The best alternative, leasing, brings in $84,000, so the line is $16,000 a year better. The $600,000 carrying amount is sunk.",
        ),
      ],
    ]),
    p("**Part 2.** Select the best answer to each question in column A."),
    grid("conclusions", [480, 330], [
      [head("Question"), head("Answer")],
      [
        cell("Over the range of prices tested, demand for the 1.7-liter kettle is"),
        pick(
          ELASTICITY,
          "Elastic",
          "The absolute value of PED, 1.28, exceeds 1: quantity responded more than in proportion to price, so demand is elastic in this range, and the price increase lowered total revenue.",
        ),
      ],
      [
        cell("Marlow's kettle and the rival's kettle are"),
        pick(
          RELATION,
          "Substitutes",
          "A positive cross-price elasticity means that when the rival's price fell, buyers switched from Marlow's kettle to the rival's: the goods are substitutes. Complements have a negative cross-price elasticity.",
        ),
      ],
      [
        cell("What will next year's tariffs and cooking program do to the equilibrium price and the equilibrium quantity of kettles, respectively?"),
        pick(
          SHIFTS,
          "Rises; cannot be determined",
          "The tariffs raise every maker's costs, a decrease in supply, which raises price and lowers quantity. More interest in tea is a change in tastes, an increase in demand, which raises both. Both shifts push price up, but they push quantity in opposite directions, so without their sizes the change in quantity cannot be determined.",
        ),
      ],
      [
        cell("What is the annual opportunity cost of using the bay for the travel kettle line?"),
        pick(
          OPPORTUNITY,
          OPPORTUNITY[0],
          "Opportunity cost is the benefit of the best alternative not chosen. Leasing ($84,000) beats storage ($40,000), and the bay can be put to only one use, so the opportunity cost is $84,000, not the total of both. The carrying amount is a sunk cost.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00020: regression forecast -------------------------------- */

const regressionForecast: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00020",
  title: "Forecasting with regression output: coefficients, R-squared, and predictions",
  blueprint: "I-B-1",
  skill: "Analysis",
  reference: `${pro}/sensitivity-scenarios-and-predictive-analytics`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "output",
      "Regression Output",
      p("**Pinecrest Garden Centers Inc.**\n**Regression of Year 3 annual sales per store (in thousands of dollars)**"),
      p("**Regression statistics**"),
      table(
        ["Statistic", "Value"],
        [
          ["Multiple R", "0.927"],
          ["R Square", "0.860"],
          ["Adjusted R Square", "0.845"],
          ["Standard Error", "410"],
          ["Observations", "42"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p("**Coefficients**"),
      table(
        ["Variable", "Coefficient", "Standard Error", "t Stat", "P-value"],
        [
          ["Intercept", "850.0", "300.0", "2.83", "0.007"],
          ["Selling area (thousands of square feet)", "62.0", "8.0", "7.75", "0.000"],
          ["Households within 10 miles (thousands)", "18.5", "3.7", "5.00", "0.000"],
          ["Competing stores within 10 miles", "-140.0", "45.0", "-3.11", "0.004"],
          ["Store manager's tenure (years)", "12.0", "15.0", "0.80", "0.429"],
        ],
        { widths: [null, 110, 120, 90, 90], align: ["left", "right", "right", "right", "right"] },
      ),
    ),
    exhibit(
      "ranges",
      "Data Ranges",
      p("**Range of each variable across the 42 stores, Year 3**"),
      table(
        ["Variable", "Minimum", "Maximum", "Mean"],
        [
          ["Annual sales ($000)", "2,100", "7,300", "4,280"],
          ["Selling area (thousands of square feet)", "20", "60", "38"],
          ["Households within 10 miles (thousands)", "30", "120", "72"],
          ["Competing stores within 10 miles", "0", "6", "2.4"],
          ["Store manager's tenure (years)", "1", "15", "6.5"],
        ],
        { widths: [null, 110, 110, 110], align: ["left", "right", "right", "right"] },
      ),
    ),
    exhibit(
      "sites",
      "Proposed Sites",
      p("**Pinecrest Garden Centers Inc.**\n**Sites and projects under review, Year 4**"),
      table(
        ["Site", "Selling area (sq ft)", "Households within 10 miles", "Competing stores", "Manager's tenure (years)"],
        [
          ["Brookside (new store)", "45,000", "80,000", "2", "6"],
          ["Westfield (new store)", "90,000", "150,000", "1", "10"],
          ["Elm Street (existing store, before expansion)", "40,000", "64,000", "3", "8"],
        ],
        { widths: [null, 130, 140, 110, 120], align: ["left", "right", "right", "right", "right"] },
      ),
      p(
        "The Elm Street project would add 5,000 square feet of selling area to the existing store, with no change in its other drivers.",
      ),
    ),
  ],
  body: [
    p(
      "Pinecrest Garden Centers Inc. operates 42 garden centers. To guide its expansion, a planning analyst regressed each store's Year 3 sales on four possible drivers. You are the planning manager, and you are reviewing the analyst's work before it goes to the vice president of real estate.",
    ),
    p(
      "**Part 1.** Using the regression equation with all four drivers as estimated, compute each amount in column A. Enter amounts in thousands of dollars, as whole numbers.",
    ),
    grid("predictions", [610, 200], [
      [head("Measure"), head("Amount ($000)")],
      [
        cell("Predicted annual sales of the Brookside store"),
        num(
          4912,
          "850 + 62.0 × 45 + 18.5 × 80 - 140.0 × 2 + 12.0 × 6 = 850 + 2,790 + 1,480 - 280 + 72 = 4,912, or $4,912,000. Selling area and households are measured in thousands, so they enter as 45 and 80. Every Brookside value lies within the range of the data.",
        ),
      ],
      [
        cell("Lower end of a rough 95% range for Brookside's annual sales, two standard errors below the prediction"),
        num(
          4092,
          "About 95% of actual results fall within two standard errors of the estimate of the prediction: 4,912 - 2 × 410 = 4,092.",
        ),
      ],
      [
        cell("Upper end of the same range"),
        num(5732, "4,912 + 2 × 410 = 5,732. The standard error of the estimate, 410, is the typical size of a prediction miss."),
      ],
      [
        cell("Predicted change in the Elm Street store's annual sales from the expansion"),
        num(
          310,
          "Selling area is measured in thousands of square feet, so 5,000 square feet enters as 5: 5 × 62.0 = 310, or $310,000, holding the other drivers constant. The expanded store's 45,000 square feet is within the range of the data.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Review the analyst's draft memo below against the exhibits. To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rfields(
        ["To:", "Vice President, Real Estate"],
        ["From:", "Planning analyst"],
        ["Date:", "February 12, Year 4"],
        ["Subject:", "What the store sales model tells us (DRAFT)"],
      ),
      rp(
        "I regressed the Year 3 sales of our 42 stores on four possible drivers. ",
        segment(
          "fit",
          "The model explains about 86% of the variation in annual sales among the stores.",
          [
            "The model's predictions are correct for about 86% of the stores.",
            "About 86% of each store's sales are caused by the four drivers.",
          ],
          "original",
          "R Square, 0.860, is the share of the variation in store sales that the model explains. It is not a hit rate, and it says nothing about causation, so the original sentence is right.",
        ),
      ),
      rul(
        [
          segment(
            "area",
            "Each additional 1,000 square feet of selling area is associated with about $62,000 more annual sales, holding the other drivers constant.",
            [
              "Each additional square foot of selling area is associated with about $62,000 more annual sales, holding the other drivers constant.",
              "Each additional 1,000 square feet of selling area is associated with about $62 more annual sales, holding the other drivers constant.",
            ],
            "original",
            "Sales are in thousands of dollars and selling area in thousands of square feet, so the coefficient of 62.0 means about $62,000 of sales for each 1,000 square feet, holding the other drivers constant. The original sentence is right.",
          ),
        ],
        [
          segment(
            "tenure",
            "Manager tenure is a strong driver of sales: each added year of a manager's experience raises sales by about $12,000, so we should staff new stores with our longest-serving managers.",
            [
              "Manager tenure is not a statistically significant driver (p-value 0.429), so the data give no reason to expect longer-serving managers to sell more.",
              "Manager tenure is the strongest driver of sales, because its p-value is the highest of the four.",
              "Manager tenure lowers sales, because its standard error is larger than its coefficient.",
            ],
            "Manager tenure is not a statistically significant driver (p-value 0.429), so the data give no reason to expect longer-serving managers to sell more.",
            "A driver is significant when its p-value is below 0.05, or its t statistic above about 2. Tenure's p-value is 0.429 and its t statistic 0.80 (12.0 ÷ 15.0), so the data do not show that it predicts sales at all. A high p-value means a weak driver, and a large standard error makes the coefficient unreliable; it does not reverse its sign.",
          ),
        ],
        [
          segment(
            "intercept",
            "The intercept tells us that a store with no selling area and no households nearby would still sell about $850,000 a year.",
            [
              "The intercept has no business meaning on its own, because no store in the data has zero selling area or zero households nearby.",
              "The intercept tells us that each store's fixed costs are about $850,000 a year.",
              "The intercept tells us that the model's predictions can miss by about $850,000.",
            ],
            "The intercept has no business meaning on its own, because no store in the data has zero selling area or zero households nearby.",
            "The intercept is the prediction when every driver is zero, a store that does not exist in data running from 20,000 to 60,000 square feet and 30,000 to 120,000 households. It anchors the equation but means nothing on its own. It is not a cost, and the typical miss is the standard error of 410.",
          ),
        ],
        [
          segment(
            "westfield",
            "Using the same equation, the Westfield site, with 90,000 square feet of selling area and 150,000 households, should produce sales of about $9.2 million, our best location yet.",
            [
              "The Westfield site, with 90,000 square feet of selling area and 150,000 households, lies outside the range of our data, so the model's prediction for it is an extrapolation and should not be relied on.",
              "Using the same equation, the Westfield site should produce sales of about $9.2 million, give or take two standard errors of $820,000.",
              "The Westfield site should produce about $9.2 million, because an R Square of 0.860 makes the model reliable for any site.",
            ],
            "The Westfield site, with 90,000 square feet of selling area and 150,000 households, lies outside the range of our data, so the model's prediction for it is an extrapolation and should not be relied on.",
            "The equation gives 850 + 62.0 × 90 + 18.5 × 150 - 140.0 × 1 + 12.0 × 10 = 9,185, but the data run only to 60,000 square feet and 120,000 households, and nothing in them shows that the relationship stays linear that far out. A high R Square describes the fit within the data, and the two-standard-error range does not apply outside it.",
          ),
        ],
      ),
      rp(
        segment(
          "adjusted",
          "Because adjusted R Square (0.845) is lower than R Square (0.860), the model contains errors and should be re-estimated before we use it.",
          [
            "Because adjusted R Square (0.845) is lower than R Square (0.860), the drivers are correlated with one another and should be combined.",
            "Because adjusted R Square (0.845) is lower than R Square (0.860), the model will explain only 84.5% of the variation in the sales of new stores.",
          ],
          "delete",
          "Adjusted R Square charges a penalty for each driver, so it is always below R Square. The gap is not a sign of an error, of correlated drivers or of a weaker fit for new stores; the measure is used to compare models with different numbers of drivers. Every version of the sentence draws a false conclusion, so it should be removed.",
        ),
        " I recommend that we use the model to screen sites like Brookside that fall within the range of our current stores.",
      ),
    ),
  ],
};

export const simulations: TbsQuestion[] = [
  cashBudget,
  costVolumeProfit,
  costOfCapital,
  capitalBudgeting,
  relevantCosts,
  optionInputs,
  riskManagement,
  workingCapital,
  economics,
  regressionForecast,
];
