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
  segment,
  table,
  ul,
} from "../build";

/**
 * BAR simulations 51 to 60: responsibility accounting, operating budgets,
 * COSO ERM, remeasurement, derivatives, a flux analysis, and four governmental
 * topics (general long-term liabilities, interfund activity, nonexchange
 * revenues and fund balance). Written for this project.
 */

const JOURNAL_STEPS = [
  "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
  "Enter whole numbers.",
];

const REVIEW_STEPS =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-BAR-00051: ROI, residual income and transfer pricing ----------- */

const PCT = decimals(1);
const TWO = decimals(2);

const EXPANSION = [
  "It raises Components' ROI because 15% is above the 12% required return, so the manager should have accepted it",
  "It lowers both Components' ROI and its residual income, so the manager was right to turn it down",
  "It lowers Components' ROI to 21.0% but adds $60,000 of residual income, so the bonus plan discouraged it",
  "It lowers Components' ROI to 21.0% and adds $300,000 of residual income, so Kelderwick should require it",
];

const responsibility: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00051",
  title: "Responsibility accounting: ROI, residual income, and transfer prices between divisions",
  blueprint: "I-A-3",
  skill: "Analysis",
  reference: "/bar/business-analysis-historical/financial-statement-analysis",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "performance",
      "Division Performance Report",
      p("**Kelderwick Instruments Inc.**\n**Division performance report, year ended December 31, Year 2**"),
      table(
        ["", "Components ($)", "Systems ($)", "Field Services ($)"],
        [
          ["Sales", "12,000,000", "35,000,000", "6,000,000"],
          ["Operating income", "1,800,000", "2,800,000", "1,080,000"],
          ["Allocated interest on corporate debt", "(300,000)", "(700,000)", "(150,000)"],
          ["Allocated income taxes", "(375,000)", "(525,000)", "(232,500)"],
          ["Division net income after allocations", "1,125,000", "1,575,000", "697,500"],
          ["Operating assets, January 1, Year 2", "7,400,000", "21,000,000", "3,900,000"],
          ["Operating assets, December 31, Year 2", "8,600,000", "19,000,000", "4,100,000"],
        ],
        { widths: [null, 140, 140, 140], align: ["left", "right", "right", "right"] },
      ),
      p(
        "Kelderwick evaluates each division as an investment center on return on investment (ROI) and residual income, both measured on operating income and average operating assets. The minimum required return is 12%. Interest and income taxes are allocated by corporate treasury and the tax department; division managers do not control them.",
      ),
    ),
    exhibit(
      "module",
      "Memo on the SM-40 Module",
      fields(
        ["To:", "Corporate controller"],
        ["From:", "Controller, Components Division"],
        ["Date:", "January 20, Year 3"],
        ["Subject:", "SM-40 sensor module, Year 3 plan"],
      ),
      p("Here are the figures you asked for on the SM-40 module, which the Systems Division has asked to buy from us."),
      table(
        ["Item", "Per module ($)"],
        [
          ["Selling price to outside customers", "80.00"],
          ["Direct materials, direct labor and variable overhead", "38.00"],
          ["Sales commission, 5% of the selling price, paid only on sales to outside customers", "4.00"],
          ["Fixed manufacturing overhead, $1,400,000 a year ÷ 100,000 modules of capacity", "14.00"],
        ],
        { widths: [null, 150], align: ["left", "right"] },
      ),
      p(
        "The SM-40 line can make 100,000 modules a year. Outside customers will buy 85,000 modules in Year 3 at $80.00; we do not expect to sell more than that outside. Fixed overhead stays the same at any volume up to capacity. A module sold to Systems would carry no commission and no other selling cost.",
      ),
    ),
    exhibit(
      "systems-email",
      "Email from Systems Division Manager",
      fields(
        ["From:", "General manager, Systems Division"],
        ["To:", "Corporate controller"],
        ["Sent:", "January 22, Year 3"],
        ["Subject:", "SM-40 modules, and the Components test line"],
      ),
      p(
        "Systems will need 20,000 SM-40 modules in Year 3. We have been buying them from Pommery Electronics at $74.00 each, and Pommery has quoted the same price for Year 3. Components' modules meet our specifications, and buying inside would change none of our other costs. Components has told us it will not sell below its full manufacturing cost plus a 10% markup, $57.20 a module.",
      ),
      p(
        "On another subject: the manager of Components has turned down a proposal to add an automated test line. The line would cost $2,000,000, all of it added to Components' operating assets from the start of Year 3, and would add $300,000 a year to Components' operating income. Components' manager earns a bonus based on the division's ROI.",
      ),
    ),
  ],
  body: [
    p(
      "Kelderwick Instruments Inc. makes industrial sensors and control systems through three divisions. You are an analyst in the corporate controller's group, reviewing the divisions' Year 2 performance and two decisions for Year 3, using the exhibits above. For the Year 3 decisions, assume that Components' Year 3 results would otherwise repeat its Year 2 operating income and average operating assets.",
    ),
    p(
      "**Part 1.** In column B, enter the Components Division's Year 2 operating margin and asset turnover, measured the way Kelderwick measures division performance. Enter the margin as a percentage rounded to one decimal place (for 12.34%, enter 12.3) and the turnover rounded to two decimal places.",
    ),
    grid("split", [520, 300], [
      [head("Measure"), head("Components Division")],
      [
        cell("Operating margin (%)"),
        num(
          15,
          "Operating margin is operating income ÷ sales: $1,800,000 ÷ $12,000,000 = 15.0%. Allocated interest and income taxes are left out because the division manager does not control them; using net income after allocations would give 9.4%.",
          PCT,
        ),
      ],
      [
        cell("Asset turnover (times)"),
        num(
          1.5,
          "Asset turnover is sales ÷ average operating assets: ($7,400,000 + $8,600,000) ÷ 2 = $8,000,000, and $12,000,000 ÷ $8,000,000 = 1.50. Year-end operating assets alone would give 1.40.",
          TWO,
        ),
      ],
    ]),
    p(
      "**Part 2.** In columns B and C, enter each division's Year 2 return on investment and residual income. Enter ROI as a percentage rounded to one decimal place and residual income in whole dollars.",
    ),
    grid("returns", [300, 260, 260], [
      [head("Division"), head("ROI (%)"), head("Residual income ($)")],
      [
        cell("Components"),
        num(
          22.5,
          "ROI is margin × turnover: 15.0% × 1.50 = 22.5%, which is also $1,800,000 ÷ $8,000,000. Dividing by year-end operating assets of $8,600,000 would give 20.9%.",
          PCT,
        ),
        num(
          840000,
          "Residual income is operating income less the required return on average operating assets: $1,800,000 - (12% × $8,000,000) = $1,800,000 - $960,000 = $840,000.",
        ),
      ],
      [
        cell("Systems"),
        num(
          14,
          "Average operating assets are ($21,000,000 + $19,000,000) ÷ 2 = $20,000,000, so ROI is $2,800,000 ÷ $20,000,000 = 14.0%: an 8.0% margin × a turnover of 1.75. Net income after allocations would give 7.9%.",
          PCT,
        ),
        num(
          400000,
          "$2,800,000 - (12% × $20,000,000) = $2,800,000 - $2,400,000 = $400,000. Systems earns more operating income than Components but ties up $20,000,000 of assets, so it earns less above the 12% charge.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Select the statement that best describes the automated test line that Components' manager turned down, as described in the *Email from Systems Division Manager*.",
    ),
    grid("expansion", [300, 520], [
      [head("Proposal"), head("Assessment")],
      [
        cell("Automated test line for the Components Division"),
        pick(
          EXPANSION,
          EXPANSION[2],
          "The line earns $300,000 ÷ $2,000,000 = 15%: above the 12% required return but below Components' 22.5%. ROI would fall to ($1,800,000 + $300,000) ÷ ($8,000,000 + $2,000,000) = 21.0%, while residual income would rise by $300,000 - (12% × $2,000,000) = $60,000. A manager paid on ROI turns down a project that adds value to the company, which residual income would reward.",
        ),
      ],
    ]),
    p(
      "**Part 4.** Kelderwick lets its divisions negotiate transfer prices but wants them to trade with each other whenever that benefits the company as a whole. In column B, enter the amount for each item in column A. Enter amounts per module in dollars and cents, to two decimal places, and the change in operating income in whole dollars. Enter a decrease as a negative number, using a leading minus sign.",
    ),
    grid("transfer", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Lowest transfer price Components should accept for a module made with capacity that would otherwise be idle"),
        num(
          38,
          "With idle capacity, a module sold to Systems costs Components only its variable cost, and the $4.00 commission is not paid on internal sales: $38.00. No outside sale is given up, so there is no opportunity cost, and fixed overhead does not change.",
          TWO,
        ),
      ],
      [
        cell("Lowest transfer price Components should accept for a module that would replace a sale to an outside customer"),
        num(
          76,
          "The minimum is the variable cost plus the contribution margin given up: $38.00 + ($80.00 - $38.00 - $4.00) = $76.00, which is also the $80.00 outside price less the $4.00 commission saved. Ignoring the commission would give $80.00.",
          TWO,
        ),
      ],
      [
        cell("Highest transfer price Systems should pay"),
        num(
          74,
          "Systems can buy the same module from Pommery for $74.00 with no change in its other costs, so it should pay no more than $74.00. A module that replaced an outside sale would cost Kelderwick $76.00, more than buying from Pommery.",
          TWO,
        ),
      ],
      [
        cell("Change in Kelderwick's Year 3 operating income if Systems buys all 20,000 modules from Components instead of from Pommery"),
        num(
          530000,
          "Components has 100,000 - 85,000 = 15,000 modules of idle capacity, so 5,000 of the 20,000 would replace outside sales. Kelderwick saves 20,000 × $74.00 = $1,480,000 paid to Pommery and incurs 20,000 × $38.00 = $760,000 of variable cost plus 5,000 × $38.00 = $190,000 of lost contribution margin: $1,480,000 - $950,000 = $530,000 more income. The full-cost price of $57.20 plays no part.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00052: operating budgets and a flexible budget ------------- */

const FEBRUARY = [
  "Costs ran 14.6% over budget, which shows that the plant controlled its costs poorly in February",
  "At the volume achieved, the plant spent $29,400 less than it should have, so cost control was favorable",
  "Fixed costs caused most of the overrun, because supervision ran over budget while depreciation stayed at its budgeted level",
  "Making 1,200 extra planters explains $29,400 of the overrun; at that volume, costs ran $4,540 over budget",
];

const operatingBudgets: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00052",
  title: "Operating budgets: sales, production, materials purchases, and a flexible budget",
  blueprint: "I-B-1",
  skill: "Application",
  reference: "/bar/business-analysis-prospective/budgeting-forecasting-and-projection",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "forecast",
      "Sales Forecast",
      p("**Saltash Ceramics Inc.**\n**Unit sales forecast, Year 2**\n**Prepared March 10, Year 2**"),
      table(
        ["Month", "Planters"],
        [
          ["April", "10,000"],
          ["May", "12,000"],
          ["June", "15,000"],
          ["July", "14,000"],
          ["August", "11,000"],
        ],
        { widths: [260, 200], align: ["left", "right"] },
      ),
      p(
        "The selling price is $45 a planter through May 31, Year 2. A price increase to $48 a planter takes effect on June 1, Year 2; the sales team does not expect it to change the unit forecast.",
      ),
    ),
    exhibit(
      "assumptions",
      "Memo on Budget Assumptions",
      fields(
        ["To:", "Budget team"],
        ["From:", "Plant controller"],
        ["Date:", "March 12, Year 2"],
        ["Subject:", "Second-quarter budget assumptions"],
      ),
      ul(
        "**Finished goods.** We plan to end each month with finished planters equal to 20% of the next month's forecast unit sales. We expect to have 2,000 planters on hand on March 31, Year 2.",
        "**Clay.** Each planter uses 6 pounds of clay at a standard cost of $1.50 a pound, and we expect no change in the price during the quarter. We plan to end each month with clay equal to 25% of the next month's production needs. Because of a late delivery, we expect only 14,000 pounds on hand on March 31, Year 2.",
        "**Payment for clay.** We pay for 40% of each month's clay purchases in the month of purchase and the rest the following month.",
        "**Labor.** Each planter takes 0.5 direct labor hour at $24 an hour.",
        "**Overhead.** Variable overhead is $3 a planter. Utilities are $4,000 a month plus $0.50 a planter. Supervision is $18,000 and depreciation $15,000 a month.",
      ),
    ),
    exhibit(
      "february",
      "February Cost Report",
      p("**Saltash Ceramics Inc.**\n**Manufacturing cost report, February, Year 2**"),
      p("The static budget was set in December for production of 8,000 planters. The plant made 9,200 planters in February."),
      table(
        ["Cost", "Static budget ($)", "Actual ($)", "Variance ($)"],
        [
          ["Direct materials (clay)", "72,000", "84,640", "12,640 U"],
          ["Direct labor", "96,000", "113,000", "17,000 U"],
          ["Variable overhead", "24,000", "26,900", "2,900 U"],
          ["Utilities", "8,000", "8,900", "900 U"],
          ["Supervision", "18,000", "18,500", "500 U"],
          ["Depreciation", "15,000", "15,000", "0"],
          ["**Total**", "**233,000**", "**266,940**", "**33,940 U**"],
        ],
        { widths: [null, 140, 140, 140], align: ["left", "right", "right", "right"] },
      ),
      p("Plant manager's comment: \"Costs ran $33,940, or 14.6%, over budget in February.\""),
    ),
  ],
  body: [
    p(
      "Saltash Ceramics Inc. makes glazed ceramic planters in one plant and reports on a calendar-year basis. It is March, Year 2. You are a financial analyst preparing the second-quarter operating budgets and reviewing the plant's February costs, using the exhibits above.",
    ),
    p(
      "**Part 1.** In column B, enter the budgeted amount for each item in column A, in the unit the item names. Enter whole numbers.",
    ),
    grid("budgets", [560, 260], [
      [head("Budget item"), head("Amount")],
      [
        cell("Sales revenue for the second quarter, April through June ($)"),
        num(
          1710000,
          "Sales budget: (10,000 + 12,000) × $45 = $990,000 for April and May, plus 15,000 × $48 = $720,000 for June: $1,710,000. Pricing all 37,000 planters at $45 would give $1,665,000.",
        ),
      ],
      [
        cell("Production in April (planters)"),
        num(
          10400,
          "Production = sales + desired ending finished goods - beginning finished goods: 10,000 + (20% × 12,000 = 2,400) - 2,000 = 10,400.",
        ),
      ],
      [
        cell("Production in May (planters)"),
        num(
          12600,
          "12,000 + (20% × 15,000 = 3,000) - 2,400 = 12,600. April's desired ending inventory of 2,400 planters is May's beginning inventory.",
        ),
      ],
      [
        cell("Purchases of clay in April (pounds)"),
        num(
          67300,
          "Purchases = production needs + desired ending clay - beginning clay. April needs 10,400 × 6 = 62,400 pounds; desired ending clay is 25% of May's needs, 25% × (12,600 × 6 = 75,600) = 18,900 pounds: 62,400 + 18,900 - 14,000 = 67,300. Starting from the policy amount of 15,600 pounds instead of the 14,000 expected would give 65,700.",
        ),
      ],
      [
        cell("Cost of clay purchased in May ($)"),
        num(
          118350,
          "June production is 15,000 + (20% × 14,000 = 2,800) - 3,000 = 14,800 planters, so May's desired ending clay is 25% × (14,800 × 6 = 88,800) = 22,200 pounds. May purchases are 75,600 + 22,200 - 18,900 = 78,900 pounds × $1.50 = $118,350. The payment terms decide when the clay is paid for, not its cost.",
        ),
      ],
    ]),
    p(
      "**Part 2.** The controller asks you to judge February's cost performance against a flexible budget. In column B, enter the amount for each item in column A. Enter whole numbers. Enter an unfavorable variance as a negative number, using a leading minus sign.",
    ),
    grid("flexible", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Flexible budget for utilities, February"),
        num(
          8600,
          "Only the variable part of a mixed cost changes with output: $4,000 + ($0.50 × 9,200) = $8,600. Raising the whole $8,000 static amount by 9,200 ÷ 8,000 would give $9,200.",
        ),
      ],
      [
        cell("Flexible budget for total manufacturing costs, February"),
        num(
          262400,
          "Variable cost per planter is $9 of clay (6 × $1.50) + $12 of labor (0.5 × $24) + $3 of variable overhead = $24, so 9,200 × $24 = $220,800. Add utilities of $8,600 and the fixed supervision of $18,000 and depreciation of $15,000: $262,400.",
        ),
      ],
      [
        cell("Flexible budget variance for total manufacturing costs, February"),
        num(
          -4540,
          "Actual costs of $266,940 - flexible budget of $262,400 = $4,540 more than the plant should have spent for 9,200 planters, an unfavorable variance, entered as -4540.",
        ),
      ],
    ]),
    p("**Part 3.** Select the conclusion about February's costs that the flexible budget best supports."),
    grid("conclusion", [300, 520], [
      [head("Question"), head("Conclusion")],
      [
        cell("What do February's results show about cost control?"),
        pick(
          FEBRUARY,
          FEBRUARY[3],
          "The $33,940 static budget variance mixes volume with spending. The flexible budget for 9,200 planters is $262,400, so $262,400 - $233,000 = $29,400 is the cost the 1,200 extra planters should have caused, and only $4,540 is spending above what that volume allows. Fixed costs ran over by just $500.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00053: COSO enterprise risk management --------------------- */

const COMPONENTS = [
  "Control Environment",
  "Governance and Culture",
  "Information, Communication, and Reporting",
  "Monitoring Activities",
  "Performance",
  "Review and Revision",
  "Strategy and Objective-Setting",
];
const component = picker(COMPONENTS);

const RESPONSES = ["Accept", "Avoid", "Pursue", "Reduce", "Share"];
const response = picker(RESPONSES);

const RISK_TERMS = ["Risk appetite", "Tolerance", "Risk capacity", "Inherent risk", "Residual risk"];
const riskTerm = picker(RISK_TERMS);

const enterpriseRisk: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00053",
  title: "COSO enterprise risk management: components, risk responses, appetite and tolerance",
  blueprint: "I-B-4",
  skill: "Application",
  reference: "/bar/business-analysis-prospective/risk-management",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "appetite",
      "Risk Appetite Statement and Limits",
      p("**Ashby Valley Foods Inc.**\n**Risk appetite statement, adopted by the board of directors, February 9, Year 2**"),
      p(
        "\"Ashby accepts moderate risk in pursuit of revenue growth of 6% to 9% a year. We have no appetite for risks to food safety. We accept only low financial risk and will keep our leverage within our lending covenants.\"",
      ),
      p("**Limits set by management, March 2, Year 2**"),
      ul(
        "Fuel cost per delivery mile may not vary from plan by more than 8% in any quarter.",
        "Purchases payable in foreign currencies may not exceed 10% of total purchases.",
        "Unplanned downtime of the order system may not exceed 24 hours in any month.",
      ),
      p(
        "The chief financial officer estimates that Ashby could absorb losses of about $45,000,000 before it would have to abandon its current strategy.",
      ),
    ),
    exhibit(
      "register",
      "Risk Register",
      p("**Ashby Valley Foods Inc.**\n**Risk register, as of December 31, Year 2**"),
      table(
        ["ID", "Risk", "Action taken"],
        [
          [
            "R-1",
            "Diesel prices. Fuel is about 9% of operating costs, and a sharp rise would push fuel cost per mile outside management's limit.",
            "Bought diesel futures contracts covering 70% of expected Year 3 fuel use.",
          ],
          [
            "R-2",
            "Ransomware attack on the order system. Rated high likelihood and high impact before any action; rated low likelihood and medium impact after the action taken.",
            "Added offline backups, multifactor authentication and quarterly staff training.",
          ],
          [
            "R-3",
            "Canadian dollar. Purchases from Canadian growers are 3% of total purchases and are paid in Canadian dollars.",
            "None. Exchange differences are absorbed as they occur.",
          ],
          [
            "R-4",
            "Tobacco products. Supplying tobacco to convenience stores brought growing regulatory and reputational exposure.",
            "Stopped distributing tobacco products on June 30, Year 2.",
          ],
          [
            "R-5",
            "Meal-kit line. The $12,000,000 launch may fail, but it could add 4% a year to revenue growth. The board concluded that the added risk is within its appetite.",
            "Approved the launch and doubled the Year 3 marketing budget for the line.",
          ],
          [
            "R-6",
            "One distribution center in Dayton handles 85% of volume, so a fire or strike there would halt most deliveries.",
            "Opening a second distribution center so that no site handles more than 60% of volume.",
          ],
        ],
        { widths: [60, null, 300], align: ["left", "left", "left"] },
      ),
    ),
    exhibit(
      "minutes",
      "Notes on ERM Activities",
      fields(
        ["To:", "Audit committee"],
        ["From:", "Chief risk officer"],
        ["Date:", "January 15, Year 3"],
        ["Subject:", "Enterprise risk management activities in Year 2"],
      ),
      ol(
        "The board amended the audit committee's charter to give it oversight of enterprise risk management. The committee now meets with me every quarter.",
        "Before approving the meal-kit launch, management compared it with two other strategies, buying a regional grocer and expanding frozen foods, and judged how each would fit the board's appetite.",
        "Each risk in the register was rated for likelihood and impact and plotted on a heat map, and the risks were ranked to decide which responses to fund first.",
        "After Ashby bought a dairy distributor in August, we assessed whether the acquisition had changed the company's risk profile and whether our limits still fit.",
        "We installed a risk system that pulls fuel prices, supplier data and order-system logs into a dashboard that compares each measure with its limit.",
        "Human resources added food safety knowledge to the hiring criteria for warehouse supervisors and started a certification program to develop and keep them.",
      ),
    ),
  ],
  body: [
    p(
      "Ashby Valley Foods Inc. distributes fresh and packaged food to grocers and restaurants in the Midwest. Ashby applies COSO's *Enterprise Risk Management: Integrating with Strategy and Performance* (2017). You are a senior consultant helping the chief risk officer prepare a report to the audit committee, using the exhibits above.",
    ),
    p(
      "**Part 1.** For each activity in column A, described in the *Notes on ERM Activities*, select in column B the component of the COSO ERM framework to which the activity belongs. " +
        ANY_TIMES,
    ),
    grid("components", [560, 260], [
      [head("Activity"), head("Component")],
      [
        cell("1. Audit committee charter amended to oversee enterprise risk management"),
        component(
          "Governance and Culture",
          "Board risk oversight is principle 1 of the framework and belongs to Governance and Culture, which sets who is responsible for risk. Meeting quarterly with the chief risk officer is how the committee carries out that oversight. Control Environment is a component of COSO's internal control framework, not of the ERM framework.",
        ),
      ],
      [
        cell("2. Meal-kit launch compared with two other strategies against the risk appetite"),
        component(
          "Strategy and Objective-Setting",
          "Evaluating alternative strategies, and defining risk appetite, are principles 7 and 8, in Strategy and Objective-Setting. Ashby weighed each strategy against how much risk the board is willing to take before it chose one.",
        ),
      ],
      [
        cell("3. Risks rated for likelihood and impact on a heat map and ranked"),
        component(
          "Performance",
          "Identifying risks, assessing their severity and prioritizing them are principles 10 to 12, all in the Performance component. A heat map is the usual tool for assessing severity.",
        ),
      ],
      [
        cell("4. Effect of the dairy distributor acquisition on the risk profile assessed"),
        component(
          "Review and Revision",
          "Assessing substantial change is principle 15, in Review and Revision. An acquisition can change the risks the entity faces, so management checks whether its approach and limits still work. Monitoring Activities is the corresponding component of COSO's internal control framework, not the ERM one.",
        ),
      ],
      [
        cell("5. Risk system installed to bring fuel, supplier and order-system data into a dashboard"),
        component(
          "Information, Communication, and Reporting",
          "Leveraging information and technology is principle 18, in Information, Communication, and Reporting. The dashboard gets the right risk data to the right people; it does not itself assess or respond to a risk.",
        ),
      ],
      [
        cell("6. Food safety knowledge added to hiring criteria, and a certification program started"),
        component(
          "Governance and Culture",
          "Attracting, developing and retaining capable individuals is principle 5, the last principle of Governance and Culture. Training people is not a risk response in the Performance component here, because it builds the workforce rather than acting on one risk in the register.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each risk in column A, select in column B the type of risk response that the *Risk Register* shows Ashby has chosen. " +
        ANY_TIMES,
    ),
    grid("responses", [560, 260], [
      [head("Risk"), head("Response")],
      [
        cell("R-1. Diesel prices"),
        response(
          "Share",
          "Futures contracts pass the effect of diesel price changes to the other side of the contract. COSO lists hedging, with insurance and outsourcing, as ways to share a risk. Reducing a risk means acting on its likelihood or impact within the entity, as the controls for R-2 do, and Ashby keeps using the fuel, so it has not avoided the risk.",
        ),
      ],
      [
        cell("R-3. Canadian dollar"),
        response(
          "Accept",
          "Ashby takes no action because the exposure, 3% of purchases, is well within management's 10% limit. Taking no action because the risk is within appetite is acceptance.",
        ),
      ],
      [
        cell("R-4. Tobacco products"),
        response(
          "Avoid",
          "Ashby left the activity that created the exposure. Exiting the activity is avoiding the risk; reducing it would have meant keeping the business and acting on its likelihood or impact.",
        ),
      ],
      [
        cell("R-5. Meal-kit line"),
        response(
          "Pursue",
          "Ashby takes on more risk to achieve better performance, more revenue growth, after concluding that the added risk is within its appetite. That is pursuing risk, not merely accepting an existing one.",
        ),
      ],
    ]),
    p(
      "**Part 3.** For each item in column A, select in column B the COSO term that it illustrates. " +
        ANY_TIMES,
    ),
    grid("terms", [560, 260], [
      [head("Item"), head("Term")],
      [
        cell("The board's statement that Ashby accepts moderate risk in pursuit of revenue growth of 6% to 9% a year"),
        riskTerm(
          "Risk appetite",
          "Risk appetite is the board's broad statement of the types and amount of risk the entity as a whole is willing to accept in pursuit of value.",
        ),
      ],
      [
        cell("Fuel cost per delivery mile may not vary from plan by more than 8% in any quarter"),
        riskTerm(
          "Tolerance",
          "Tolerance is the acceptable range of variation in performance around a specific objective. Management set this measurable limit to put the board's broad appetite into practice.",
        ),
      ],
      [
        cell("Losses of about $45,000,000 that Ashby could absorb before abandoning its strategy"),
        riskTerm(
          "Risk capacity",
          "Risk capacity is the most risk the entity is able to absorb in pursuing its strategy. It is the outer boundary that the appetite and the tolerances must stay within.",
        ),
      ],
      [
        cell("The ransomware risk, rated low likelihood and medium impact after the action taken"),
        riskTerm(
          "Residual risk",
          "Residual risk is what remains after management's response. The high likelihood and high impact rating before any action describes the inherent risk.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00054: remeasurement under the temporal method ------------- */

const RATES = [
  "Current rate at December 31, Year 3",
  "Historical rate",
  "Weighted-average rate for Year 3",
  "Rate at January 1, Year 3",
  "Fourth-quarter rate for Year 3",
];
const rate = picker(RATES);

const GAIN_REPORTING = [
  "In other comprehensive income, as part of the cumulative translation adjustment",
  "In net income, because the Brazilian economy is highly inflationary",
  "In net income, because the subsidiary's functional currency is the U.S. dollar",
  "In other comprehensive income, because the gain has not been realized in cash",
];

const remeasurement: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00054",
  title: "Foreign currency remeasurement: the temporal method and the remeasurement gain",
  blueprint: "II-G",
  skill: "Application",
  reference: "/bar/technical-accounting-combinations-and-reporting/foreign-currency-remeasurement-and-consolidation",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "trial-balance",
      "Trial Balance",
      p("**Verrano do Brasil Ltda.**\n**Adjusted trial balance, December 31, Year 3**\n**(in Brazilian reais, BRL)**"),
      table(
        ["Account", "Debit (BRL)", "Credit (BRL)"],
        [
          ["Cash", "350,000", ""],
          ["Accounts receivable", "800,000", ""],
          ["Inventory", "1,200,000", ""],
          ["Prepaid rent", "150,000", ""],
          ["Equipment", "6,200,000", ""],
          ["Accumulated depreciation", "", "1,560,000"],
          ["Accounts payable", "", "700,000"],
          ["Note payable to Banco Paulista, 10%", "", "2,000,000"],
          ["Common stock", "", "2,500,000"],
          ["Retained earnings, January 1, Year 3", "", "1,000,000"],
          ["Sales", "", "9,000,000"],
          ["Cost of goods sold", "6,000,000", ""],
          ["Operating expenses", "1,300,000", ""],
          ["Interest expense", "200,000", ""],
          ["Depreciation expense", "560,000", ""],
          ["**Total**", "**16,760,000**", "**16,760,000**"],
        ],
        { widths: [null, 160, 160], align: ["left", "right", "right"] },
      ),
    ),
    exhibit(
      "rates",
      "Exchange Rates",
      p("U.S. dollars per Brazilian real (USD per BRL)"),
      table(
        ["Date or period", "USD per BRL"],
        [
          ["January 1, Year 1 (subsidiary formed, stock issued, original equipment bought)", "0.220"],
          ["Fourth quarter of Year 2 (beginning inventory acquired)", "0.205"],
          ["January 1, Year 3", "0.200"],
          ["July 1, Year 3 (new equipment bought)", "0.188"],
          ["Fourth quarter of Year 3 (ending inventory acquired)", "0.184"],
          ["December 15, Year 3 (rent prepaid)", "0.182"],
          ["December 31, Year 3", "0.180"],
          ["Weighted average for Year 3", "0.190"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "notes",
      "Notes for Remeasurement",
      fields(
        ["To:", "Consolidation team"],
        ["From:", "Controller, Verrano Agritech Inc."],
        ["Date:", "January 18, Year 4"],
        ["Subject:", "Verrano do Brasil, Year 3 remeasurement"],
      ),
      ol(
        "Verrano do Brasil keeps its books in reais. It sells our irrigation equipment, which it buys from us, prices it in U.S. dollars, and is financed mainly by us. We concluded when it was formed that its functional currency is the U.S. dollar, and nothing has changed since.",
        "Brazil's cumulative inflation over the last three years was about 15%, so the economy is not highly inflationary.",
        "Inventory was BRL 1,000,000 on January 1, Year 3. Purchases of BRL 6,200,000 were made evenly during Year 3. Ending inventory of BRL 1,200,000 has a net realizable value of BRL 1,500,000, so no write-down is needed.",
        "Equipment: the original equipment cost BRL 5,000,000 and is depreciated over 10 years on the straight-line method, BRL 500,000 a year, with no salvage value. Equipment costing BRL 1,200,000 was bought on July 1, Year 3; its Year 3 depreciation is BRL 60,000.",
        "The rent paid on December 15, Year 3, covers January through March of Year 4. Sales, operating expenses and interest accrued evenly during Year 3.",
        "Retained earnings at January 1, Year 3, remeasured in U.S. dollars in last year's consolidation, were $235,000. Verrano do Brasil paid no dividends in Year 3.",
      ),
    ),
  ],
  body: [
    p(
      "Verrano Agritech Inc., a U.S. company, owns all of Verrano do Brasil Ltda., which it formed on January 1, Year 1. You are preparing the subsidiary's Year 3 financial statements in U.S. dollars for consolidation, using the exhibits above.",
    ),
    p(
      "**Part 1.** For each item in column A, select in column B the exchange rate used to restate it in U.S. dollars. " +
        ANY_TIMES,
    ),
    grid("rates", [520, 300], [
      [head("Item"), head("Exchange rate")],
      [
        cell("Prepaid rent"),
        rate(
          "Historical rate",
          "Prepaid rent is a nonmonetary asset: it will be used up as rent, not received in a fixed number of reais. Under the temporal method it is remeasured at the historical rate on December 15, Year 3, $0.182, not at the fourth-quarter rate at which the inventory was bought.",
        ),
      ],
      [
        cell("Note payable to Banco Paulista"),
        rate(
          "Current rate at December 31, Year 3",
          "The note is a monetary liability, payable in a fixed number of reais, so it is remeasured at the current rate, $0.180. Its changes in dollar value create the remeasurement gain or loss.",
        ),
      ],
      [
        cell("Sales"),
        rate(
          "Weighted-average rate for Year 3",
          "Revenues and expenses that occur evenly through the year are remeasured at the weighted-average rate as a practical stand-in for the rates on each date, $0.190.",
        ),
      ],
      [
        cell("Depreciation expense"),
        rate(
          "Historical rate",
          "Depreciation follows the equipment it comes from, at the historical rate of each purchase: $0.220 for the original equipment and $0.188 for the equipment bought July 1. Using the average rate would be the current rate method.",
        ),
      ],
    ]),
    p(
      "**Part 2.** In column B, enter the U.S. dollar amount of each item in column A in Verrano do Brasil's remeasured Year 3 financial statements. Enter whole numbers. Enter a loss as a negative number, using a leading minus sign.",
    ),
    grid("amounts", [520, 300], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Inventory, December 31, Year 3"),
        num(
          220800,
          "Inventory carried at cost is remeasured at the rates when it was bought: BRL 1,200,000 × $0.184 = $220,800. It is not written down, because net realizable value exceeds cost. The current rate would give $216,000.",
        ),
      ],
      [
        cell("Equipment, net of accumulated depreciation, December 31, Year 3"),
        num(
          984320,
          "Original equipment: (BRL 5,000,000 - 3 years × BRL 500,000) × $0.220 = $770,000. New equipment: (BRL 1,200,000 - BRL 60,000) × $0.188 = $214,320. Total $984,320. The current rate would give $835,200.",
        ),
      ],
      [
        cell("Cost of goods sold, Year 3"),
        num(
          1162200,
          "Cost of goods sold is remeasured in its pieces: beginning inventory BRL 1,000,000 × $0.205 = $205,000, plus purchases BRL 6,200,000 × $0.190 = $1,178,000, less ending inventory of $220,800: $1,162,200. Applying the average rate to BRL 6,000,000 would give $1,140,000.",
        ),
      ],
      [
        cell("Depreciation expense, Year 3"),
        num(
          121280,
          "BRL 500,000 × $0.220 = $110,000 on the original equipment plus BRL 60,000 × $0.188 = $11,280 on the new equipment: $121,280.",
        ),
      ],
      [
        cell("Remeasurement gain or loss, Year 3"),
        num(
          26900,
          "Assets are $63,000 + $144,000 + $220,800 + $27,300 + $984,320 = $1,439,420; liabilities are $126,000 + $360,000 = $486,000; common stock is $550,000. Ending retained earnings are therefore $403,420, so net income is $403,420 - $235,000 = $168,420. Income before the remeasurement item is $1,710,000 - $1,162,200 - $247,000 - $38,000 - $121,280 = $141,520, so the gain is $26,900. A net monetary liability position in a falling currency produces a gain.",
        ),
      ],
    ]),
    p("**Part 3.** Select where the remeasurement gain or loss is reported, and why."),
    grid("gain", [300, 520], [
      [head("Question"), head("Reporting")],
      [
        cell("Where is the Year 3 remeasurement gain or loss reported?"),
        pick(
          GAIN_REPORTING,
          GAIN_REPORTING[2],
          "Remeasurement restates the books into the functional currency as if the dollar had been used all along, so the gain or loss goes in net income. Translation adjustments go to other comprehensive income only when the foreign currency is the functional currency. Brazil is not highly inflationary here, so that rule plays no part.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00055: identifying derivatives and embedded derivatives ----- */

const DERIVATIVE_STATUS = [
  "Derivative: recognize at fair value",
  "Excluded: normal purchases and normal sales",
  "Excluded: indexed to Dunmere's own equity",
  "Not a derivative: requires a full initial net investment",
  "Not a derivative: cannot be settled net",
  "Not a derivative: has no underlying or notional amount",
];
const derivativeStatus = picker(DERIVATIVE_STATUS);

const BIFURCATION = [
  "Bifurcate: account for the feature as a separate derivative",
  "Do not bifurcate: a feature that changes the interest rate is never separated from debt",
  "Do not bifurcate: clearly and closely related to the host",
  "Do not bifurcate: the hybrid is carried at fair value through earnings",
  "Do not bifurcate: a separate instrument with the same terms would not be a derivative",
];
const bifurcation = picker(BIFURCATION);

const DERIVATIVE_ACCOUNTS = [
  "Cash",
  "Derivative asset",
  "Embedded derivative liability",
  "Gain on embedded derivative",
  "Interest expense",
  "Loss on embedded derivative",
  "Note payable",
  "Other comprehensive income",
  "Premium on note payable",
];

const derivatives: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00055",
  title: "Derivatives: identifying derivatives, scope exceptions, and embedded derivatives",
  blueprint: "II-H",
  skill: "Application",
  reference: "/bar/technical-accounting-combinations-and-reporting/derivatives-and-hedge-accounting",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "contracts",
      "Contract Summary",
      p("**Dunmere Aerostructures Inc.**\n**Contracts entered into in Year 2, prepared by the treasury department**"),
      table(
        ["Ref.", "Contract"],
        [
          [
            "C-1",
            "Fixed-price contract with Hallam Metals to buy 2,000 tonnes of standard-grade aluminum sheet over Year 3 for use in making wing panels. No payment at signing. Sheet of this grade trades in an active market with quoted daily prices. Dunmere expects to take delivery of all of it and has documented the contract as a normal purchase.",
          ],
          [
            "C-2",
            "Forward contract with a bank to sell 6,000,000 euros in 90 days at a fixed rate, entered into to protect a receivable from a European customer. No premium was paid. The contract settles net in U.S. dollars.",
          ],
          [
            "C-3",
            "Purchase of 60,000 shares of a listed supplier for $1,800,000 in cash, their full market price. The value of the investment moves with the supplier's share price.",
          ],
          [
            "C-4",
            "Fixed-price contract with a builder to construct a custom hangar at Dunmere's plant for $9,500,000. The contract can be settled only by completing the hangar, and there is no market for a hangar of this design.",
          ],
          [
            "C-5",
            "Aluminum futures contracts bought on a commodity exchange by the treasury trading desk, which closes out its positions in cash before delivery and never takes delivery of metal. The margin deposit is 6% of the contracts' value.",
          ],
        ],
        { widths: [70, null], align: ["left", "left"] },
      ),
    ),
    exhibit(
      "notes",
      "Debt Instruments",
      p("**Dunmere Aerostructures Inc.**\n**Debt instruments held or issued in Year 2**"),
      table(
        ["Ref.", "Instrument"],
        [
          [
            "N-1",
            "Note payable of $25,000,000 to a bank, interest at SOFR plus 1.6%, reset quarterly. Carried at amortized cost.",
          ],
          [
            "N-2",
            "Five-year note payable with a face amount of $10,000,000, issued at par for cash on January 1, Year 2. Besides 4% fixed interest, the note pays holders an extra amount at maturity based on any rise in the exchange price of aluminum over its term. Carried at amortized cost.",
          ],
          [
            "N-3",
            "Investment in a bond whose interest rises and falls with the S&P 500 index. Dunmere elected the fair value option for the bond, with changes in fair value reported in earnings.",
          ],
          [
            "N-4",
            "Note payable of $6,000,000 to a private lender whose interest rate steps up by 0.5% in any year in which Dunmere's net sales exceed $400,000,000. The note is not exchange-traded. Carried at amortized cost.",
          ],
        ],
        { widths: [70, null], align: ["left", "left"] },
      ),
    ),
    exhibit(
      "valuation",
      "Valuation Memo for Note N-2",
      fields(
        ["To:", "Controller"],
        ["From:", "Valuation group"],
        ["Date:", "January 12, Year 3"],
        ["Subject:", "Aluminum-linked note, N-2"],
      ),
      ul(
        "The aluminum feature works like a call option on aluminum written to the note holders. Its fair value was $600,000 at issuance on January 1, Year 2, and $750,000 at December 31, Year 2.",
        "A note with the same terms but without the aluminum feature would have had a fair value of $9,250,000 at issuance.",
        "Amortization of the discount on the host note under the effective interest method is $110,000 for Year 2. The accounting team has already recorded it, together with the year's fixed interest.",
        "Dunmere has not designated the aluminum feature as a hedge.",
      ),
    ),
  ],
  body: [
    p(
      "Dunmere Aerostructures Inc. makes wing and fuselage parts for aircraft manufacturers and reports on a calendar-year basis. You are a senior accountant reviewing which of Dunmere's Year 2 contracts fall under ASC 815, *Derivatives and Hedging*, using the exhibits above.",
    ),
    p(
      "**Part 1.** For each contract in column A, described in the *Contract Summary*, select in column B how Dunmere should treat it under ASC 815. " +
        ANY_TIMES,
    ),
    grid("contracts", [300, 520], [
      [head("Contract"), head("Treatment")],
      [
        cell("C-1. Aluminum sheet from Hallam Metals"),
        derivativeStatus(
          "Excluded: normal purchases and normal sales",
          "The contract has an underlying (the price of aluminum sheet) and a notional amount (2,000 tonnes), required no payment, and can be settled by delivering an asset readily convertible to cash, sheet with an active market and quoted prices, so it meets the definition. But Dunmere will take delivery and use the metal in its business and has documented the contract as a normal purchase, so it is excluded from ASC 815.",
        ),
      ],
      [
        cell("C-2. Euro forward contract"),
        derivativeStatus(
          "Derivative: recognize at fair value",
          "The forward has an underlying (the euro exchange rate) and a notional amount (6,000,000 euros), cost nothing at inception, and settles net. It meets all three characteristics and is recognized at fair value.",
        ),
      ],
      [
        cell("C-3. Shares of a listed supplier"),
        derivativeStatus(
          "Not a derivative: requires a full initial net investment",
          "Dunmere paid the full price of the shares. Although their value moves with a price, buying the asset outright fails the test of no or little initial net investment. The shares are the supplier's equity, not Dunmere's own, so that scope exception has nothing to do with them.",
        ),
      ],
      [
        cell("C-4. Custom hangar"),
        derivativeStatus(
          "Not a derivative: cannot be settled net",
          "The contract can be settled only by building the hangar, and a custom hangar with no market is not readily convertible to cash, so the net settlement test fails.",
        ),
      ],
      [
        cell("C-5. Aluminum futures bought by the trading desk"),
        derivativeStatus(
          "Derivative: recognize at fair value",
          "Exchange-traded futures settle net through the exchange, require only a small margin deposit, and have an underlying and a notional amount. The desk never takes delivery, so the normal purchases exception cannot apply, unlike contract C-1 for the same metal.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each instrument in column A, described in *Debt Instruments*, select in column B whether Dunmere must bifurcate the embedded feature and, if not, the reason. " +
        ANY_TIMES,
    ),
    grid("embedded", [300, 520], [
      [head("Instrument"), head("Conclusion")],
      [
        cell("N-1. Note payable at SOFR plus 1.6%"),
        bifurcation(
          "Do not bifurcate: clearly and closely related to the host",
          "A variable interest rate based on a market interest rate is clearly and closely related to a debt host, so the first condition for bifurcation fails. Not every interest rate feature escapes bifurcation, though: leveraged features described in ASC 815-15-25-26 are separated.",
        ),
      ],
      [
        cell("N-2. Aluminum-linked note payable"),
        bifurcation(
          "Bifurcate: account for the feature as a separate derivative",
          "Commodity-indexed payments are not clearly and closely related to a debt host, the note is carried at amortized cost, not at fair value through earnings, and a freestanding contract with the same aluminum-based terms would be a derivative. All three conditions are met.",
        ),
      ],
      [
        cell("N-3. S&P 500-linked bond investment"),
        bifurcation(
          "Do not bifurcate: the hybrid is carried at fair value through earnings",
          "Equity-indexed interest is not clearly and closely related to the debt host, but the whole bond is remeasured at fair value through earnings under the fair value option, so the second condition fails and nothing is separated.",
        ),
      ],
      [
        cell("N-4. Note payable with a sales-based step-up"),
        bifurcation(
          "Do not bifurcate: a separate instrument with the same terms would not be a derivative",
          "A separate contract with the same terms would not be exchange-traded, and its underlying, Dunmere's own net sales, depends on one party's operations rather than on a market rate, price or index or on the performance of a financial asset or liability. ASC 815-10-15-59, whose exception ASU 2025-07 broadened from 2027, excludes such contracts, so it would not be a derivative and the third condition fails; the reason is this scope exception, because interest rate features can be bifurcated.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Prepare the journal entries described below for note N-2, using the accounts on the list. If no entry is required, check the No Entry Required box above the table.",
    ),
    ul(...JOURNAL_STEPS),
    p("**1.** Prepare the entry to record the issuance of note N-2 on January 1, Year 2."),
    journal(
      "issue-note",
      DERIVATIVE_ACCOUNTS,
      [dr("Cash", 10000000), cr("Note payable", 9400000), cr("Embedded derivative liability", 600000)],
      [
        "When a feature is bifurcated, the embedded derivative is measured first, at its $600,000 fair value, and the host note takes the rest of the $10,000,000 proceeds: $9,400,000.",
        "The feature is a liability because Dunmere will pay holders more if aluminum rises. The $9,250,000 fair value of a similar note without the feature is not used to measure the host.",
      ],
    ),
    p(
      "**2.** Prepare the entry to remeasure the aluminum feature on December 31, Year 2. Do not repeat the interest and discount amortization, which have already been recorded.",
    ),
    journal(
      "remeasure-feature",
      DERIVATIVE_ACCOUNTS,
      [dr("Loss on embedded derivative", 150000), cr("Embedded derivative liability", 150000)],
      [
        "The liability rises from $600,000 to $750,000. The feature is not designated as a hedge, so the $150,000 increase is a loss in earnings.",
        "Nothing goes to other comprehensive income, which is used only for cash flow hedges and certain other items, and the host note is not remeasured at fair value.",
      ],
    ),
    p(
      "**Part 4.** In column B, enter the carrying amount of the host note in Dunmere's December 31, Year 2, balance sheet. Enter a whole number.",
    ),
    grid("host", [520, 300], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Carrying amount of the host note N-2, December 31, Year 2"),
        num(
          9510000,
          "The host is carried at amortized cost: its initial $9,400,000 plus the $110,000 of discount amortized in Year 2 = $9,510,000. The embedded derivative is reported separately at its $750,000 fair value.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00056: flux analysis against the prior year and budget ----- */

const FREIGHT_EXPLANATIONS = [
  "Carrier rates rose from the second quarter on, so freight-out per carton shipped ended about 25% above Year 1",
  "Freight-out grew in line with net sales, up about 8.5%, just as the budget at 5% of net sales assumed",
  "Cost per carton stayed at $2.00 once the coding error and the duplicate are removed; cartons rose under 1%",
  "The duplicate December invoice explains the increase; freight per carton in the other quarters matches Year 1",
];

const MARGIN_EXPLANATIONS = [
  "It rose to 31.8%, because the January price increase more than covered the higher supplier prices",
  "It fell to 30.1% because of the rebate and the shrinkage; without them it would have matched Year 1's 31.0%",
  "It fell to 30.1% mainly because inbound freight is now in cost of goods sold, where Year 1 did not include it",
  "It fell to 30.1% because supplier prices rose faster than Mapleforge's own selling prices did in Year 2",
];

const BUDGET_EXPLANATIONS = [
  "It beat budget by $442,000, mainly because net sales and gross profit both came in well above budget",
  "It beat budget by $62,000, because net sales exceeded budget by $1,100,000 while holding the budgeted 31.0% gross margin",
  "It fell short of budget, because the rebate and the shrinkage pulled gross profit below the budgeted amount",
  "It beat budget by $62,000, as lower freight-out and warehouse and administrative costs outweighed lower gross profit",
];

const fluxAnalysis: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00056",
  title: "Flux analysis: adjusting preliminary results and explaining changes from the prior year and budget",
  blueprint: "I-A-1",
  skill: "Analysis",
  reference: "/bar/business-analysis-historical/financial-statement-analysis",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "income-statement",
      "Preliminary Income Statement Comparison",
      p("**Mapleforge Kitchenware Inc.**\n**Income statement comparison, year ended December 31, Year 2**\n**Prepared January 8, Year 3**"),
      table(
        ["", "Year 2 preliminary ($)", "Year 2 budget ($)", "Year 1 actual ($)"],
        [
          ["Net sales", "52,400,000", "51,000,000", "48,000,000"],
          ["Cost of goods sold", "35,736,000", "35,190,000", "33,120,000"],
          ["**Gross profit**", "**16,664,000**", "**15,810,000**", "**14,880,000**"],
          ["Freight-out", "3,020,000", "2,550,000", "2,400,000"],
          ["Sales commissions", "1,572,000", "1,530,000", "1,440,000"],
          ["Warehouse and administrative", "6,900,000", "7,000,000", "6,700,000"],
          ["Depreciation", "1,200,000", "1,200,000", "1,050,000"],
          ["**Operating income**", "**3,972,000**", "**3,530,000**", "**3,290,000**"],
        ],
        { widths: [null, 150, 140, 140], align: ["left", "right", "right", "right"] },
      ),
      p(
        "Year 2 preliminary amounts are before the open items in the controller's email. The budget sets freight-out at 5% of net sales. Sales commissions are 3% of invoiced sales.",
      ),
    ),
    exhibit(
      "freight-dashboard",
      "Freight Analytics Dashboard",
      p("**Mapleforge Kitchenware Inc.**\n**Freight-out per carton shipped, by quarter**\n**Business intelligence team, from the general ledger and the warehouse management system, January 9, Year 3**"),
      table(
        ["Quarter", "Year 1 cartons", "Year 1 freight-out ($)", "Year 1 per carton ($)", "Year 2 cartons", "Year 2 freight-out ($)", "Year 2 per carton ($)"],
        [
          ["First", "270,000", "548,100", "2.03", "280,000", "565,600", "2.02"],
          ["Second", "295,000", "584,100", "1.98", "300,000", "737,000", "2.46"],
          ["Third", "305,000", "607,000", "1.99", "310,000", "756,900", "2.44"],
          ["Fourth", "330,000", "660,800", "2.00", "320,000", "960,500", "3.00"],
          ["**Year**", "**1,200,000**", "**2,400,000**", "**2.00**", "**1,210,000**", "**3,020,000**", "**2.50**"],
        ],
        { widths: [80, 100, 110, 100, 100, 110, 100], align: ["left", "right", "right", "right", "right", "right", "right"] },
      ),
      p("Year 2 freight-out is as recorded in the general ledger, before the open items in the controller's email."),
    ),
    exhibit(
      "duplicates",
      "Duplicate Payment Exceptions Report",
      p("**Mapleforge Kitchenware Inc.**\n**Accounts payable analytics: possible duplicate invoices, postings of November and December, Year 2**"),
      p("Test: two or more postings to the same vendor for the same amount within 45 days."),
      table(
        ["Flag", "Vendor", "Invoice no.", "Invoice date", "Posted", "Account", "Amount ($)"],
        [
          ["1", "Orrick Freight Lines", "OF-88417", "Dec. 15, Year 2", "Dec. 18, Year 2", "Freight-out", "180,000"],
          ["1", "Orrick Freight Lines", "OF-88417", "Dec. 15, Year 2", "Dec. 22, Year 2", "Freight-out", "180,000"],
          ["2", "Bellcourt Properties", "BP-2211", "Nov. 1, Year 2", "Nov. 3, Year 2", "Warehouse and administrative", "46,000"],
          ["2", "Bellcourt Properties", "BP-2212", "Dec. 1, Year 2", "Dec. 2, Year 2", "Warehouse and administrative", "46,000"],
        ],
        { widths: [50, 150, 90, 110, 110, null, 90], align: ["left", "left", "left", "left", "left", "left", "right"] },
      ),
      p("Bellcourt Properties owns the Gorsedale warehouse, which Mapleforge leases at a monthly rent of $46,000, billed on the first of each month."),
    ),
    exhibit(
      "controller-email",
      "Email from Controller",
      fields(
        ["From:", "Controller, Mapleforge Kitchenware Inc."],
        ["To:", "Senior financial analyst"],
        ["Sent:", "January 12, Year 3"],
        ["Subject:", "Open items for the Year 2 flux analysis"],
      ),
      p("The preliminary income statement went to you before we finished closing Year 2. Please reflect these items in the flux analysis for the board:"),
      ol(
        "**Harrowby rebate.** Harrowby Stores' Year 2 purchases passed the $12,000,000 threshold in its volume rebate agreement in December. That entitles Harrowby to a rebate of 2% of all its Year 2 purchases, which were $15,000,000. We will pay it in February, and nothing has been recorded for it. Commissions are paid on invoiced sales, so the rebate does not change them.",
        "**Inbound freight.** Our new transportation management system went live on April 1, Year 2. Since then it has coded freight on incoming merchandise, $420,000 from April through December, to freight-out. Before April 1, and throughout Year 1, inbound freight was charged to cost of goods sold, as our policy requires. All of the merchandise it relates to was sold by December 31.",
        "**Inventory count.** The December 31 physical count came in $260,000 below the perpetual records. We rechecked the count and found no errors. Under our policy, shrinkage is charged to cost of goods sold, and it has not been recorded.",
        "**Duplicate payment test.** Accounts payable ran its duplicate test on the last two months' postings; the exceptions report is attached. No one has followed up on it yet, so please adjust for any true duplicate.",
        "**Saxby order.** Saxby Home Goods placed a $1,100,000 order on December 28. It shipped FOB shipping point on January 4, Year 3, and is recorded as a January sale.",
        "**Other.** We raised list prices about 7% on January 1, Year 2, after our main suppliers raised theirs. Depreciation rose because the new racking at the Gorsedale warehouse went into service in January, as budgeted.",
      ),
    ),
  ],
  body: [
    p(
      "Mapleforge Kitchenware Inc., a nonissuer, distributes cookware and kitchen tools to retailers and reports on a calendar-year basis. You are a senior financial analyst preparing the Year 2 flux analysis of the income statement for the board's finance committee, using the exhibits above.",
    ),
    p(
      "**Part 1.** In column B, enter the adjusted Year 2 amount of each line in column A, after reflecting the open items in the *Email from Controller* and any true duplicate in the *Duplicate Payment Exceptions Report*. Enter whole numbers.",
    ),
    grid("adjusted", [560, 260], [
      [head("Income statement line"), head("Adjusted Year 2 ($)")],
      [
        cell("Net sales"),
        num(
          52100000,
          "The rebate Harrowby earned on its Year 2 purchases reduces Year 2 net sales: $52,400,000 - (2% × $15,000,000 = $300,000) = $52,100,000. The Saxby order shipped FOB shipping point in January, so it is a Year 3 sale; adding it would give $53,200,000.",
        ),
      ],
      [
        cell("Cost of goods sold"),
        num(
          36416000,
          "$35,736,000 + $420,000 of inbound freight on merchandise that was all sold in Year 2 + $260,000 of shrinkage = $36,416,000. Leaving the inbound freight in freight-out would give $35,996,000.",
        ),
      ],
      [
        cell("Freight-out"),
        num(
          2420000,
          "$3,020,000 - $420,000 of inbound freight moved to cost of goods sold - $180,000 for the second posting of Orrick invoice OF-88417 = $2,420,000. Flag 2 is two months' rent on separate invoices, not a duplicate.",
        ),
      ],
      [
        cell("Operating income"),
        num(
          3592000,
          "Gross profit is $52,100,000 - $36,416,000 = $15,684,000, and $15,684,000 - $2,420,000 - $1,572,000 - $6,900,000 - $1,200,000 = $3,592,000. Check: $3,972,000 - $300,000 rebate + $180,000 duplicate - $260,000 shrinkage; the freight reclassification moves cost between lines and does not change operating income. Reversing the rent as well would give $3,638,000.",
        ),
      ],
    ]),
    p(
      "**Part 2.** In column B, enter the amount of each measure in column A, using your adjusted Year 2 amounts. Enter the gross margin as a percentage rounded to one decimal place (for 12.34%, enter 12.3), freight-out per carton in dollars and cents to two decimal places, and the operating income variance in whole dollars. Enter an unfavorable variance as a negative number, using a leading minus sign.",
    ),
    grid("measures", [560, 260], [
      [head("Measure"), head("Year 2 adjusted")],
      [
        cell("Gross margin (%)"),
        num(
          30.1,
          "Gross profit ÷ net sales: $15,684,000 ÷ $52,100,000 = 30.1%, against 31.0% in Year 1 and in the budget. The preliminary statement showed 31.8%.",
          decimals(1),
        ),
      ],
      [
        cell("Freight-out per carton shipped ($)"),
        num(
          2,
          "Adjusted freight-out ÷ cartons shipped: $2,420,000 ÷ 1,210,000 = $2.00, the same as Year 1's $2,400,000 ÷ 1,200,000. The dashboard's $2.50 is before the open items.",
          decimals(2),
        ),
      ],
      [
        cell("Operating income variance from budget ($)"),
        num(
          62000,
          "$3,592,000 adjusted - $3,530,000 budget = $62,000 favorable, entered as a positive number. The preliminary amount would show $442,000, and $302,000 is the increase over Year 1, not the budget variance.",
        ),
      ],
    ]),
    p(
      "**Part 3.** For each matter in column A, select in column B the explanation that the exhibits and your adjusted amounts best support.",
    ),
    grid("explanations", [260, 560], [
      [head("Matter"), head("Explanation")],
      [
        cell("Freight-out compared with Year 1"),
        pick(
          FREIGHT_EXPLANATIONS,
          FREIGHT_EXPLANATIONS[2],
          "Adjusted freight-out is $2.00 a carton in both years, and cartons rose from 1,200,000 to 1,210,000, under 1%. The dashboard's jump from the second quarter, when the new system went live, and its fourth-quarter spike come from the inbound freight coding and the duplicate invoice, not carrier rates. Removing only the duplicate would leave the second and third quarters at about $2.45 a carton, and sales grew 8.5% mostly through the price increase, which does not add cartons to ship.",
        ),
      ],
      [
        cell("Gross margin compared with Year 1"),
        pick(
          MARGIN_EXPLANATIONS,
          MARGIN_EXPLANATIONS[1],
          "Before the rebate and the shrinkage, but with inbound freight in cost of goods sold, gross margin is ($52,400,000 - $36,156,000) ÷ $52,400,000 = 31.0%, the same as Year 1, so selling prices kept pace with supplier prices. The $300,000 rebate and the $260,000 of shrinkage bring it to 30.1%. Inbound freight was in cost of goods sold in Year 1 too, and the preliminary 31.8% was overstated by the coding error.",
        ),
      ],
      [
        cell("Operating income compared with budget"),
        pick(
          BUDGET_EXPLANATIONS,
          BUDGET_EXPLANATIONS[3],
          "Adjusted gross profit of $15,684,000 is $126,000 below the budgeted $15,810,000 despite net sales $1,100,000 above budget, because of the rebate and the shrinkage, and commissions are $42,000 over budget. Freight-out is $130,000 and warehouse and administrative costs $100,000 below budget, so operating income beats budget by $230,000 - $168,000 = $62,000. The $442,000 is the preliminary figure.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00057: general long-term liabilities, document review ------ */

const longTermDebt: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00057",
  title: "General long-term liabilities: reviewing a memo on a bond issue and the city's debt",
  blueprint: "III-C-4",
  skill: "Application",
  reference: "/bar/governmental-transactions-and-items/general-and-proprietary-long-term-liabilities",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "bond-issue",
      "Bond Issue Summary",
      p("**City of Wyckham**\n**Public safety building bonds, issued July 1, Year 2**"),
      table(
        ["Term", "Detail"],
        [
          ["Face amount", "$8,000,000 of 4% general obligation serial bonds"],
          ["Issue price", "102, for proceeds of $8,160,000"],
          ["Issuance costs", "$90,000, withheld by the underwriter; none is for bond insurance"],
          ["Cash received by the capital projects fund", "$8,070,000"],
          ["Interest", "Paid each January 1 and July 1, from the debt service fund"],
          ["Principal", "$400,000 each July 1, beginning July 1, Year 3"],
          ["Premium amortization", "Straight-line, $8,000 a year, which does not differ materially from the effective interest method"],
        ],
        { widths: [280, null], align: ["left", "left"] },
      ),
      p(
        "On December 20, Year 2, the general fund transferred $160,000 to the debt service fund for the interest due January 1, Year 3. The city's policy is to report debt service as an expenditure in the year it provides the resources when the payment falls due no more than one month after year-end.",
      ),
    ),
    exhibit(
      "schedule",
      "Schedule of Long-Term Obligations",
      p("**City of Wyckham**\n**Long-term obligations, December 31, Year 2, prepared by the finance office**"),
      table(
        ["Obligation", "Amount ($)"],
        [
          ["General obligation bonds, Year 2 issue, public safety building (face amount)", "8,000,000"],
          ["General obligation bonds, Year 1 issue, library; $300,000 of principal due June 1, Year 3", "3,000,000"],
          ["Unamortized discount on the library bonds", "(45,000)"],
          ["General obligation bonds, Year 1 issue, water treatment plant, to be repaid from water charges", "2,000,000"],
          ["Revenue bonds of the water utility, an enterprise fund", "5,000,000"],
          ["Compensated absences of general government employees; none has matured, and $500,000 is expected to be used or paid in Year 3", "1,400,000"],
          ["Net pension liability, share of governmental activities", "6,200,000"],
          ["Net pension liability, share of the water utility", "900,000"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p(
        "The debt service fund also holds $700,000 of cash set aside for the library bonds. The city's fiscal year ends December 31.",
      ),
    ),
  ],
  body: [
    p(
      "The City of Wyckham is closing its books for the year ended December 31, Year 2. A staff accountant has drafted the memo below on how the city should report its new bonds and its other long-term liabilities. You are the senior accountant reviewing the memo against the exhibits above.",
    ),
    p(REVIEW_STEPS),
    review(
      "memo",
      rfields(
        ["To:", "Finance director"],
        ["From:", "Staff accountant"],
        ["Date:", "January 26, Year 3"],
        ["Subject:", "Reporting the public safety building bonds and other long-term liabilities (DRAFT)"],
      ),
      rp(
        "**Governmental funds.** ",
        segment(
          "fund-issue",
          "The capital projects fund recorded the bonds as a liability of $8,000,000, with the $160,000 premium reported as a deferred inflow of resources.",
          [
            "The capital projects fund recorded no liability: it reported other financing sources of $8,160,000 for the face amount and the premium, and an expenditure of $90,000 for the issuance costs.",
            "The capital projects fund recorded no liability: it reported other financing sources of $8,070,000, the cash it received from the underwriter after it withheld the $90,000 of issuance costs.",
            "The capital projects fund recorded the bonds as a liability of $8,070,000: the face amount plus the premium, less the issuance costs withheld by the underwriter.",
          ],
          "The capital projects fund recorded no liability: it reported other financing sources of $8,160,000 for the face amount and the premium, and an expenditure of $90,000 for the issuance costs.",
          "A governmental fund uses the current financial resources focus and records no long-term liability. The face amount and the premium are other financing sources, and the issuance costs are an expenditure even though the underwriter withheld them: $8,160,000 - $90,000 = the $8,070,000 received.",
        ),
        " ",
        segment(
          "fund-interest",
          "Because the general fund provided resources in December for the interest due January 1, the debt service fund reports a Year 2 interest expenditure of $160,000 on the new bonds and a matching liability.",
          [
            "Because the interest is not due until January 1, Year 3, the debt service fund reports no interest expenditure on the new bonds in Year 2, even though the general fund provided the resources in December.",
            "Because interest accrues from July 1, the debt service fund reports a Year 2 interest expenditure of $156,000 on the new bonds, net of the premium amortization.",
          ],
          "original",
          "Debt service is normally an expenditure when due, but a government that has provided resources to the debt service fund for a payment due no more than one month after year-end may report it in that year, and Wyckham's policy is to do so. Six months of interest is $8,000,000 × 4% × 6/12 = $160,000. Premiums are not amortized in a governmental fund.",
        ),
      ),
      rp(
        "**Government-wide statements.** ",
        segment(
          "gw-interest",
          "Interest expense on the new bonds for Year 2 is $160,000.",
          [
            "Interest expense on the new bonds for Year 2 is $156,000: six months of interest of $160,000 less $4,000 of premium amortization.",
            "Interest expense on the new bonds for Year 2 is $164,000: six months of interest of $160,000 plus $4,000 of premium amortization.",
            "Interest expense on the new bonds for Year 2 is $152,000: six months of interest of $160,000 less a full year of premium amortization.",
          ],
          "Interest expense on the new bonds for Year 2 is $156,000: six months of interest of $160,000 less $4,000 of premium amortization.",
          "Government-wide, interest is accrued as incurred and the premium is amortized as a reduction of interest expense. The bonds were outstanding for six months, so amortization is $8,000 × 6/12 = $4,000 and expense is $160,000 - $4,000 = $156,000.",
        ),
        " ",
        segment(
          "issuance",
          "The $90,000 of issuance costs is reported as a deferred outflow of resources and amortized over the 20-year term of the bonds.",
          [
            "The $90,000 of issuance costs is reported as an expense of Year 2.",
            "The $90,000 of issuance costs is netted against the premium, and the $70,000 net premium is amortized over the 20-year term of the bonds.",
          ],
          "The $90,000 of issuance costs is reported as an expense of Year 2.",
          "Under GASB standards, bond issuance costs other than prepaid insurance are expensed when incurred. They are neither deferred nor netted against the premium, as a business would net them against its debt.",
        ),
        " ",
        segment(
          "carrying",
          "The new bonds are reported in the statement of net position at $8,160,000.",
          [
            "The new bonds are reported in the statement of net position at $8,156,000, the face amount plus the unamortized premium.",
            "The new bonds are reported in the statement of net position at $8,000,000, with the premium reported as a deferred inflow of resources.",
            "The new bonds are reported in the statement of net position at $8,066,000, net of the issuance costs.",
          ],
          "The new bonds are reported in the statement of net position at $8,156,000, the face amount plus the unamortized premium.",
          "Bonds are carried at face plus unamortized premium: $8,000,000 + ($160,000 - $4,000) = $8,156,000. A premium is not a deferred inflow, and issuance costs, already expensed, do not reduce the carrying amount.",
        ),
      ),
      rp(
        "**Other long-term liabilities.** ",
        segment(
          "water-bonds",
          "The general obligation bonds issued for the water treatment plant are reported with governmental activities, because the city's full faith and credit backs them.",
          [
            "The general obligation bonds issued for the water treatment plant are reported in the water utility fund and with business-type activities, because water charges will repay them.",
            "The general obligation bonds issued for the water treatment plant are disclosed in the notes only and reported in no statement, because the water utility, not the general government, will repay them.",
          ],
          "The general obligation bonds issued for the water treatment plant are reported in the water utility fund and with business-type activities, because water charges will repay them.",
          "The activity that will repay a debt decides whether it is a general or a proprietary long-term liability, not how the debt is secured. Bonds to be repaid from water charges are a liability of the enterprise fund and of business-type activities.",
        ),
        " ",
        segment(
          "pension",
          "The governmental activities' share of the net pension liability, $6,200,000, is reported in the general fund balance sheet.",
          [
            "The governmental activities' share of the net pension liability, $6,200,000, is reported only in the government-wide statement of net position, not in any governmental fund.",
            "The governmental activities' share of the net pension liability, $6,200,000, is disclosed in the notes and in required supplementary information but is not reported in any financial statement.",
          ],
          "The governmental activities' share of the net pension liability, $6,200,000, is reported only in the government-wide statement of net position, not in any governmental fund.",
          "The net pension liability is a general long-term liability. Governmental funds report a liability only for amounts that have matured, so the $6,200,000 appears in governmental activities in the statement of net position, and the water utility's $900,000 share in its own fund and in business-type activities.",
        ),
        " ",
        segment(
          "absences",
          "Compensated absences of $1,400,000 are reported in the general fund balance sheet, because the general fund will pay them.",
          [
            "Compensated absences of $1,400,000 are reported only government-wide, because none of the leave had matured at year-end.",
            "Compensated absences of $500,000, the amount expected to be used in Year 3, are reported in the general fund balance sheet.",
          ],
          "Compensated absences of $1,400,000 are reported only government-wide, because none of the leave had matured at year-end.",
          "A governmental fund reports compensated absences only when they have matured, such as payouts owed to employees who have left. None of Wyckham's leave had matured, so the whole $1,400,000 is a general long-term liability. The amount expected to be used in Year 3 sets the current portion government-wide; it is not a fund liability.",
        ),
        " ",
        segment(
          "dsf-cash",
          "The $700,000 held in the debt service fund is deducted from the library bonds in the statement of net position.",
          [
            "The $700,000 held in the debt service fund is deducted from the library bonds in the governmental funds balance sheet.",
            "The $700,000 held in the debt service fund is reported as a deferred outflow of resources related to the library bonds.",
          ],
          "delete",
          "Resources set aside to repay debt are assets of the debt service fund and of governmental activities. They do not reduce the liability, and the bonds are not in the fund balance sheet at all. The sentence describes no reporting that is correct, so it should be removed.",
        ),
      ),
      rp(
        "**Summary.** ",
        segment(
          "total",
          "Long-term liabilities of governmental activities total $18,711,000, of which $1,200,000 is due within one year.",
          [
            "Long-term liabilities of governmental activities total $20,711,000, of which $1,200,000 is due within one year.",
            "Long-term liabilities of governmental activities total $18,711,000, of which $1,360,000 is due within one year.",
          ],
          "original",
          "The new bonds at $8,156,000, the library bonds at $3,000,000 - $45,000 = $2,955,000, compensated absences of $1,400,000 and the $6,200,000 net pension liability total $18,711,000. Due within one year are $400,000 and $300,000 of bond principal and the $500,000 of leave expected to be used: $1,200,000. Accrued interest is reported separately, and the water plant bonds belong to business-type activities.",
        ),
      ),
    ),
  ],
};

/* ---- TBS-BAR-00058: interfund activity ---------------------------------- */

const INTERFUND_KINDS = [
  "Interfund loan",
  "Interfund services provided and used",
  "Interfund transfer",
  "Interfund reimbursement",
  "Residual equity transfer",
];
const interfundKind = picker(INTERFUND_KINDS);

const GOVERNMENT_WIDE = [
  "Eliminated",
  "Reported as internal balances",
  "Reported on the transfers line",
  "Reported as general revenues",
  "Not eliminated: reported as revenue and expense",
];
const governmentWide = picker(GOVERNMENT_WIDE);

const GENERAL_FUND_ACCOUNTS = [
  "Advance to Water Utility Fund",
  "Cash",
  "Due from Library Fund",
  "Due from Water Utility Fund",
  "Expenditures",
  "Miscellaneous Revenues",
  "Transfer In from Library Fund",
  "Transfer In from Water Utility Fund",
  "Transfer Out to Water Utility Fund",
];

const WATER_UTILITY_ACCOUNTS = [
  "Advance from General Fund",
  "Cash",
  "Charges for Services",
  "Due from General Fund",
  "Due to General Fund",
  "Operating Expenses",
  "Transfer In from General Fund",
  "Unearned Revenue",
];

const interfund: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00058",
  title: "Interfund activity: classification, fund entries, and government-wide eliminations",
  blueprint: "III-C-5",
  skill: "Application",
  reference: "/bar/governmental-transactions-and-items/interfund-activity-and-transfers",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "funds",
      "List of Funds",
      p("**City of Harlan Ridge**\n**Funds used in Year 2**"),
      table(
        ["Fund", "Type"],
        [
          ["General Fund", "General fund"],
          ["Library Fund", "Special revenue fund"],
          ["Debt Service Fund", "Debt service fund"],
          ["Parks Capital Projects Fund", "Capital projects fund"],
          ["Fleet Services Fund", "Internal service fund; almost all of its customers are governmental departments"],
          ["Water Utility Fund", "Enterprise fund"],
        ],
        { widths: [260, null], align: ["left", "left"] },
      ),
    ),
    exhibit(
      "log",
      "Interfund Activity Log",
      p("**City of Harlan Ridge**\n**Interfund activity, year ended December 31, Year 2, prepared by the finance office**"),
      ol(
        "January 15: The General Fund advanced $600,000 to the Water Utility Fund for a new pump station. The advance bears no interest and was to be repaid in six annual installments of $100,000 beginning December 31, Year 3.",
        "Throughout the year: The Water Utility Fund billed the General Fund $84,000 for water used by city departments, at the standard rates charged to all customers. The General Fund had paid $70,000 of the billings by December 31.",
        "Throughout the year: The Fleet Services Fund billed the police and public works departments, both in the General Fund, $420,000 for vehicle maintenance and fuel. All billings were paid.",
        "June 1 and December 1: The General Fund sent the Debt Service Fund a total of $950,000 for principal and interest on general obligation bonds.",
        "June 30: The Water Utility Fund paid the General Fund $250,000. The amount was set in the budget to help balance the General Fund's budget and is not related to services the utility receives.",
        "August 31: The Library Fund repaid the General Fund $36,000 for custodial salaries for the library building that the General Fund had paid and recorded as expenditures earlier in the year.",
        "October 20: The city council determined that $200,000 of the January 15 advance will not be repaid. The remaining $400,000 will be repaid in four annual installments of $100,000 beginning December 31, Year 3.",
        "November 5: The General Fund transferred $300,000 to the Parks Capital Projects Fund for a new park.",
      ),
    ),
  ],
  body: [
    p(
      "The City of Harlan Ridge reports on a calendar-year basis. You are a senior accountant preparing the Year 2 fund entries and government-wide statements, using the exhibits above.",
    ),
    p(
      "**Part 1.** For each item in column A, select in column B the kind of interfund activity it is, and in column C how it is treated in the government-wide statements for the primary government. " +
        ANY_TIMES,
    ),
    grid("classify", [320, 250, 250], [
      [head("Item"), head("Kind of interfund activity"), head("Government-wide treatment")],
      [
        cell("Item 1: the $400,000 of the advance still expected to be repaid"),
        interfundKind(
          "Interfund loan",
          "Amounts provided with a requirement for repayment are interfund loans, and a long-term loan is an advance. The $400,000 the council still expects to be repaid remains a loan.",
        ),
        governmentWide(
          "Reported as internal balances",
          "The advance runs between a governmental fund and an enterprise fund, so it crosses the governmental and business-type columns. It is reported as internal balances, which offset in the total column.",
        ),
      ],
      [
        cell("Item 2: water billed to the General Fund"),
        interfundKind(
          "Interfund services provided and used",
          "The utility sold water to city departments at the standard rates charged to outside customers, so the billings are interfund services provided and used.",
        ),
        governmentWide(
          "Not eliminated: reported as revenue and expense",
          "Interfund services between functions at external prices are not eliminated: the departments really incur a water expense and the utility really earns charges for services.",
        ),
      ],
      [
        cell("Item 3: Fleet Services billings to police and public works"),
        interfundKind(
          "Interfund services provided and used",
          "The internal service fund sells maintenance and fuel to departments for a price, so the billings are interfund services provided and used.",
        ),
        governmentWide(
          "Eliminated",
          "Internal service fund billings to governmental departments are eliminated, with any profit or loss allocated back to the functions billed. Otherwise governmental activities would show the fleet costs twice.",
        ),
      ],
      [
        cell("Item 5: the Water Utility Fund's $250,000 payment"),
        interfundKind(
          "Interfund transfer",
          "The payment is set to balance the General Fund's budget, with nothing given in return and no repayment required, so it is a transfer, not a payment for services. GASB 34 did away with the residual equity transfer category, and it was for nonroutine transfers of a fund's equity, not budgeted payments.",
        ),
        governmentWide(
          "Reported on the transfers line",
          "A transfer between governmental and business-type activities is not eliminated; it is reported on the transfers line of the statement of activities, which offsets in the total column. It is not a general revenue, because it comes from inside the primary government.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Prepare the journal entries described below, using the accounts on the list for the fund named. If no entry is required, check the No Entry Required box above the table.",
    ),
    ul(...JOURNAL_STEPS),
    p("**1.** Prepare the General Fund's entry on October 20, Year 2, to record the council's decision about the advance (item 7)."),
    journal(
      "forgive",
      GENERAL_FUND_ACCOUNTS,
      [dr("Transfer Out to Water Utility Fund", 200000), cr("Advance to Water Utility Fund", 200000)],
      [
        "The part of an interfund loan that is not expected to be repaid is reclassified as a transfer: the General Fund removes $200,000 from its receivable and reports a transfer out, an other financing use.",
        "It is not an expenditure and not a bad debt, because the money has gone to another fund of the same government. The Water Utility Fund reduces its advance payable and reports a transfer in.",
      ],
    ),
    p("**2.** Prepare the General Fund's entry on August 31, Year 2, to record the Library Fund's repayment (item 6)."),
    journal(
      "reimburse",
      GENERAL_FUND_ACCOUNTS,
      [dr("Cash", 36000), cr("Expenditures", 36000)],
      [
        "A reimbursement repays a fund for a cost that belonged to another fund. The General Fund reduces the expenditures it recorded, so the cost appears only in the Library Fund.",
        "It is not a transfer in and not revenue; neither fund reports interfund activity for it.",
      ],
    ),
    p(
      "**3.** Prepare one summary entry in the Water Utility Fund to record the Year 2 water billings to the General Fund and the collections on them (item 2).",
    ),
    journal(
      "water-billings",
      WATER_UTILITY_ACCOUNTS,
      [dr("Cash", 70000), dr("Due from General Fund", 14000), cr("Charges for Services", 84000)],
      [
        "Water sold to the General Fund at standard rates is operating revenue of the utility, $84,000 of charges for services, just as a sale to an outside customer would be.",
        "The $70,000 collected is cash, and the $14,000 unpaid at year-end is due from the General Fund, which reports a matching amount due to the Water Utility Fund.",
      ],
    ),
    p(
      "**Part 3.** In column B, enter the amount reported for governmental activities in the City's Year 2 government-wide financial statements for each item in column A. Enter whole numbers. Enter a net payable or a net transfer out as a negative number, using a leading minus sign.",
    ),
    grid("government-wide", [560, 260], [
      [head("Governmental activities"), head("Amount ($)")],
      [
        cell("Internal balances, statement of net position, December 31, Year 2"),
        num(
          386000,
          "The General Fund's remaining advance to the utility of $600,000 - $200,000 = $400,000, less the $84,000 - $70,000 = $14,000 it owes the utility for water, is a net internal receivable of $386,000. Balances among governmental funds are eliminated.",
        ),
      ],
      [
        cell("Transfers, statement of activities, Year 2"),
        num(
          50000,
          "Only transfers between the two columns survive: $250,000 in from the utility less the $200,000 transfer out from the forgiven advance = $50,000 net in. The transfers to the Debt Service Fund and the Parks Capital Projects Fund are both inside governmental activities and are eliminated.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00059: nonexchange revenues -------------------------------- */

const NONEXCHANGE_CLASSES = [
  "Derived tax revenue",
  "Imposed nonexchange revenue",
  "Government-mandated nonexchange transaction",
  "Voluntary nonexchange transaction",
  "Exchange transaction",
  "Exchange-like transaction",
];
const nonexchangeClass = picker(NONEXCHANGE_CLASSES);

const nonexchange: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00059",
  title: "Nonexchange revenues: classes, modified accrual and accrual amounts, and deferred inflows",
  blueprint: "III-C-6",
  skill: "Application",
  reference: "/bar/governmental-transactions-and-items/nonexchange-revenue-transactions",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "taxes",
      "Tax Revenue Schedule",
      fields(
        ["To:", "County comptroller"],
        ["From:", "Revenue manager"],
        ["Date:", "February 10, Year 3"],
        ["Subject:", "Year 2 property and sales taxes"],
      ),
      ul(
        "**Year 2 property tax levy.** The county levied $20,000,000 of property taxes for Year 2, with a lien date of January 1, Year 2, and estimated that 2% would be uncollectible. Taxpayers paid $18,700,000 of the levy during Year 2 and $600,000 from January 1 through February 28, Year 3. We expect to collect $300,000 more in the summer of Year 3.",
        "**Year 3 property tax levy.** The commission adopted the Year 3 levy on November 14, Year 2, with a lien date of January 1, Year 3. Some taxpayers paid $250,000 of it in December, Year 2.",
        "**Sales tax.** The county's 1% sales tax is remitted by retailers directly to the county. For sales made in Year 2, retailers remitted $7,200,000 during Year 2 and $700,000 on January 20, Year 3. Quarterly filers remitted $150,000 for fourth-quarter Year 2 sales on April 30, Year 3. Retailers also prepaid $40,000 in December, Year 2, for sales they will make in January, Year 3.",
      ),
    ),
    exhibit(
      "other-revenue",
      "Other Revenue Sources",
      p("**Marrick County**\n**Other inflows, year ended December 31, Year 2**"),
      ol(
        "**Court fines.** The county court assessed $380,000 of fines for traffic and other violations, all collected during Year 2.",
        "**Juvenile diversion program.** State law requires every county to run a juvenile diversion program, and the state pays each county's allowable costs. Marrick incurred $1,200,000 of allowable costs in Year 2. The state paid $900,000 in Year 2 and the remaining $300,000 on April 20, Year 3.",
        "**Federal workforce grant.** The county applied for and received a $2,000,000 federal job training grant that reimburses allowable costs as they are incurred. The federal agency advanced $800,000 in Year 2, and Marrick incurred $500,000 of allowable costs by December 31, Year 2.",
        "**State library grant.** The state paid Marrick $400,000 on November 15, Year 2, for library programs. The grant may be used only in Year 3.",
        "**Donated land.** A developer donated land for a fire station in Year 2. The land cost the developer $650,000, and its acquisition value at the date of donation was $900,000.",
      ),
      p(
        "Marrick reports the taxes and all of these resources in its general fund, except the land. For all revenues, the county treats resources collected within 60 days after year-end as available.",
      ),
    ),
  ],
  body: [
    p(
      "Marrick County reports on a calendar-year basis. You are a senior accountant preparing the county's Year 2 revenue amounts for its general fund financial statements (modified accrual) and its government-wide financial statements (accrual), using the exhibits above.",
    ),
    p(
      "**Part 1.** For each item in column A, select in column B its class under GASB Statement No. 33. " + ANY_TIMES,
    ),
    grid("classes", [400, 420], [
      [head("Item"), head("Class")],
      [
        cell("Sales tax"),
        nonexchangeClass(
          "Derived tax revenue",
          "A sales tax is imposed on exchanges between other parties, the retailers and their customers, so it is a derived tax revenue, recognized when the underlying sale occurs.",
        ),
      ],
      [
        cell("Court fines"),
        nonexchangeClass(
          "Imposed nonexchange revenue",
          "Fines are imposed on individuals by the government, not on an exchange between other parties, so they are imposed nonexchange revenues, like property taxes. The offender receives nothing of value in return, so a fine is not an exchange-like fee such as a license or permit charge.",
        ),
      ],
      [
        cell("State payments for the juvenile diversion program"),
        nonexchangeClass(
          "Government-mandated nonexchange transaction",
          "State law requires the county to run the program and the state provides the resources. A program one government requires another to carry out, with resources provided, is government-mandated.",
        ),
      ],
      [
        cell("Federal workforce grant"),
        nonexchangeClass(
          "Voluntary nonexchange transaction",
          "The county chose to apply for the grant; nothing requires it to run a job training program. A grant entered into willingly is a voluntary nonexchange transaction, here with a reimbursement requirement.",
        ),
      ],
      [
        cell("Donated land"),
        nonexchangeClass(
          "Voluntary nonexchange transaction",
          "The developer gave the land willingly and received nothing of equal value in return, so the donation is a voluntary nonexchange transaction, not an exchange.",
        ),
      ],
    ]),
    p(
      "**Part 2.** In columns B and C, enter the Year 2 revenue that Marrick County should report for each item in column A in its general fund statement of revenues, expenditures, and changes in fund balance and in its government-wide statement of activities. Enter whole numbers. If no revenue is reported, enter a zero.",
    ),
    grid("revenue", [360, 230, 230], [
      [head("Revenue"), head("General fund ($)"), head("Government-wide ($)")],
      [
        cell("Property taxes"),
        num(
          19300000,
          "In the general fund, property taxes levied for Year 2 are revenue when available: $18,700,000 collected in Year 2 plus $600,000 collected within 60 days after year-end = $19,300,000. The $250,000 paid toward the Year 3 levy is not Year 2 revenue.",
        ),
        num(
          19600000,
          "On the accrual basis, the whole Year 2 levy net of the estimated uncollectible amount is revenue of Year 2, the year for which it was levied: $20,000,000 - (2% × $20,000,000) = $19,600,000, whenever it is collected.",
        ),
      ],
      [
        cell("Sales tax"),
        num(
          7900000,
          "Derived tax revenue belongs to the year of the underlying sales and, in the general fund, must also be available: $7,200,000 + $700,000 received January 20 = $7,900,000. The $150,000 received April 30 is more than 60 days after year-end.",
        ),
        num(
          8050000,
          "On the accrual basis, all tax on Year 2 sales is Year 2 revenue: $7,200,000 + $700,000 + $150,000 = $8,050,000. The $40,000 prepaid for January sales is a liability, because the underlying sales have not occurred.",
        ),
      ],
      [
        cell("Federal workforce grant"),
        num(
          500000,
          "A reimbursement grant is revenue only as allowable costs are incurred, the eligibility requirement: $500,000. The $300,000 of the advance not yet spent is a liability (unearned revenue), not revenue or a deferred inflow.",
        ),
        num(
          500000,
          "The rule is the same on the accrual basis: revenue equals the $500,000 of allowable costs incurred, and the unspent $300,000 of the $800,000 advance is a liability.",
        ),
      ],
    ]),
    p(
      "**Part 3.** In column B, enter the total deferred inflows of resources that Marrick County should report for the items in the exhibits at December 31, Year 2. Enter whole numbers.",
    ),
    grid("deferred", [560, 260], [
      [head("Deferred inflows of resources, December 31, Year 2"), head("Amount ($)")],
      [
        cell("General fund balance sheet"),
        num(
          1400000,
          "Unavailable property taxes $300,000, the Year 3 levy collected in advance $250,000, unavailable sales tax $150,000, the unavailable state payment for the juvenile program $300,000, and the library grant restricted to Year 3 $400,000: $1,400,000. The $40,000 of prepaid sales tax and the $300,000 unspent grant advance are liabilities.",
        ),
      ],
      [
        cell("Government-wide statement of net position, governmental activities"),
        num(
          650000,
          "On the accrual basis, availability does not matter, so only the time requirements remain: the $250,000 received for the Year 3 levy and the $400,000 library grant that may be used only in Year 3, $650,000.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00060: fund balance classifications ------------------------ */

const FUND_BALANCE_ACCOUNTS = [
  "Appropriations",
  "Budgetary Fund Balance",
  "Encumbrances",
  "Expenditures",
  "Fund Balance (Assigned)",
  "Fund Balance (Committed)",
  "Fund Balance (Nonspendable)",
  "Fund Balance (Restricted)",
  "Fund Balance (Unassigned)",
];

const fundBalance: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00060",
  title: "Fund balance: classifications in the general fund and a special revenue fund",
  blueprint: "III-C-2",
  skill: "Application",
  reference: "/bar/governmental-transactions-and-items/fund-balances-and-components",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "balance-sheet",
      "General Fund Balance Sheet",
      p("**City of Strand Hollow**\n**General Fund balance sheet (before classifying fund balance), December 31, Year 2**"),
      table(
        ["", "Amount ($)"],
        [
          ["Cash and investments", "8,255,000"],
          ["Cash restricted under the state public health grant", "620,000"],
          ["Property taxes receivable, net", "1,100,000"],
          ["Due from other funds", "120,000"],
          ["Supplies inventory", "180,000"],
          ["Prepaid insurance", "45,000"],
          ["Advance to Golf Course Fund", "400,000"],
          ["**Total assets**", "**10,720,000**"],
          ["Vouchers payable", "900,000"],
          ["Accrued salaries", "420,000"],
          ["Deferred inflows of resources: unavailable property taxes", "400,000"],
          ["Fund balance", "9,000,000"],
          ["**Total liabilities, deferred inflows, and fund balance**", "**10,720,000**"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p(
        "The supplies inventory is accounted for under the consumption method. The Golf Course Fund will repay the advance from Year 4 through Year 7; the repayments are not restricted, committed, or assigned to any purpose.",
      ),
    ),
    exhibit(
      "council",
      "City Council Actions",
      p("**City of Strand Hollow**\n**Actions of the city council, the city's highest level of decision-making authority**"),
      ol(
        "March 3, Year 2: Ordinance setting aside $2,000,000 of General Fund balance as a budget stabilization amount, which the council may use in any year in which budgeted revenues fall short of budgeted expenditures.",
        "March 3, Year 2: Resolution adopting a fund balance policy that authorizes the finance director to assign General Fund balance to specific purposes.",
        "March 3, Year 2: Resolution adopting a minimum fund balance policy: the General Fund is to keep fund balance of at least two months of operating expenditures, about $4,100,000.",
        "November 12, Year 2: Ordinance committing $1,500,000 of General Fund balance to the design and construction of a fire station.",
        "December 2, Year 2: Adoption of the Year 3 General Fund budget, in which appropriations exceed estimated revenues by $800,000, to be covered from existing fund balance.",
        "January 14, Year 3: Ordinance committing $700,000 of General Fund balance to replace the main library roof.",
      ),
    ),
    exhibit(
      "finance-director",
      "Memo from Finance Director",
      fields(
        ["To:", "Accounting staff"],
        ["From:", "Finance director"],
        ["Date:", "January 20, Year 3"],
        ["Subject:", "Fund balance at December 31, Year 2"],
      ),
      ul(
        "Under the council's policy, on December 15, Year 2, I assigned $350,000 of General Fund balance to replace the city's permitting software.",
        "Outstanding encumbrances at year-end: purchase orders for office supplies of $90,000, paid from general resources, and an order for clinic equipment of $60,000, to be paid from the state public health grant.",
        "The state public health grant may be spent only on the city's health clinics. The $620,000 of grant cash is unspent, and no liabilities are payable from it.",
      ),
      p("**Street Maintenance Fund (special revenue fund), December 31, Year 2**"),
      ul(
        "Total fund balance is $2,300,000.",
        "It holds road salt inventory of $140,000.",
        "Of its cash, $1,710,000 is unspent state motor fuel tax, which state law requires the city to spend on road maintenance.",
        "The rest of its resources, $450,000, came from General Fund transfers. The council has not committed them; the city uses the fund for street maintenance.",
      ),
    ),
  ],
  body: [
    p(
      "The City of Strand Hollow reports on a calendar-year basis and applies GASB Statement No. 54. You are a senior accountant classifying fund balance for the December 31, Year 2, governmental funds balance sheet, using the exhibits above.",
    ),
    p(
      "**Part 1.** In columns B and C, enter the amount of each classification of fund balance in column A that the city should report at December 31, Year 2, for the General Fund and for the Street Maintenance Fund. Enter whole numbers. If a classification has no amount, enter a zero.",
    ),
    grid("classifications", [340, 240, 240], [
      [head("Classification"), head("General Fund ($)"), head("Street Maintenance Fund ($)")],
      [
        cell("Nonspendable"),
        num(
          625000,
          "Amounts not in spendable form: supplies inventory $180,000 + prepaid insurance $45,000 + the advance to the Golf Course Fund $400,000, a long-term receivable whose repayments are not otherwise constrained: $625,000.",
        ),
        num(
          140000,
          "The road salt inventory of $140,000 is not in spendable form, so it is nonspendable in any governmental fund.",
        ),
      ],
      [
        cell("Restricted"),
        num(
          620000,
          "The grantor, an outside party, limits the $620,000 of grant cash to the health clinics. The $60,000 encumbrance for clinic equipment is reported within this restricted amount, not added to it.",
        ),
        num(
          1710000,
          "The motor fuel tax is restricted by the law of another government, the state, which the city cannot change on its own: $1,710,000.",
        ),
      ],
      [
        cell("Committed"),
        num(
          1500000,
          "Only the fire station ordinance of November 12, Year 2, is formal action by the council before year-end: $1,500,000. The library roof ordinance came after year-end, and the stabilization amount may be used for a routine budget shortfall, so neither is committed.",
        ),
        num(
          0,
          "The council has not committed the Street Maintenance Fund's resources by ordinance, so the fund has no committed fund balance.",
        ),
      ],
      [
        cell("Assigned"),
        num(
          1240000,
          "The finance director's assignment for software under delegated authority $350,000, the office supplies encumbrance of general resources $90,000, and the $800,000 of fund balance used to balance the Year 3 budget: $1,240,000.",
        ),
        num(
          450000,
          "In a governmental fund other than the General Fund, a positive residual amount is assigned to the fund's purpose. The $450,000 that came from General Fund transfers is neither restricted nor committed, so it is assigned.",
        ),
      ],
      [
        cell("Unassigned"),
        num(
          5015000,
          "The residual: $9,000,000 - $625,000 - $620,000 - $1,500,000 - $1,240,000 = $5,015,000. It includes the $2,000,000 stabilization amount and the $700,000 committed after year-end; the minimum fund balance policy moves nothing out of unassigned.",
        ),
        num(
          0,
          "Only the General Fund reports positive unassigned fund balance. Another governmental fund reports unassigned fund balance only as a deficit, and the Street Maintenance Fund has none.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Prepare the General Fund journal entries described below, using the accounts on the list. If no entry is required, check the No Entry Required box above the table.",
    ),
    ul(...JOURNAL_STEPS),
    p("**1.** Prepare the entry, if any, to record the council's ordinance of November 12, Year 2."),
    journal(
      "fire-station",
      FUND_BALANCE_ACCOUNTS,
      [dr("Fund Balance (Unassigned)", 1500000), cr("Fund Balance (Committed)", 1500000)],
      [
        "A commitment by formal action of the highest level of decision-making authority, taken before year-end, moves $1,500,000 from unassigned to committed fund balance.",
        "Reclassifying fund balance never involves revenues, expenditures or budgetary accounts, and it does not change total fund balance.",
      ],
    ),
    p("**2.** Prepare the entry, if any, to record the council's stabilization ordinance of March 3, Year 2."),
    journal("stabilization", FUND_BALANCE_ACCOUNTS, "none", [
      "A stabilization amount is committed only if it may be used in specific circumstances that are not expected to occur routinely. A shortfall of budgeted revenues below budgeted expenditures can occur in any year, so the $2,000,000 does not qualify.",
      "GASB 54 does not allow a stabilization amount that fails the committed criteria to be reported as assigned. It stays in unassigned fund balance, so no reclassification entry is required; the arrangement is disclosed in the notes.",
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  responsibility,
  operatingBudgets,
  enterpriseRisk,
  remeasurement,
  derivatives,
  fluxAnalysis,
  longTermDebt,
  interfund,
  nonexchange,
  fundBalance,
];
