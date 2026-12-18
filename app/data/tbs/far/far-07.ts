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
  rp,
  segment,
  table,
  ul,
} from "../build";

/**
 * FAR task-based simulations TBS-FAR-00061 to TBS-FAR-00070: a draft
 * statement of cash flows, fund selection, intangibles and cloud computing,
 * bonds and a debt modification, accrued liabilities and exit costs,
 * accounting changes and an error, a contingencies note, NFP contributions,
 * fair value measurement, and subsequent events for an SEC filer.
 */

/* ---- TBS-FAR-00061: statement of cash flows, a draft to correct --------- */

const cashFlowClass = picker([
  "Operating activities",
  "Investing activities",
  "Financing activities",
  "Disclosed as a noncash investing and financing activity",
  "Not reported in the statement or in the notes",
]);

const cashFlowDraft: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00061",
  title: "Statement of cash flows: correcting a draft prepared by the indirect method",
  blueprint: "I-A-5",
  skill: "Analysis",
  reference: "/far/financial-statement-presentation/statement-of-cash-flows",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "balance-sheets",
      "Comparative Balance Sheets",
      p("**Ollerton Hardware Supply Inc.**\n**Balance Sheets**\n**December 31, Year 2 and Year 1**"),
      table(
        ["", "Year 2 ($)", "Year 1 ($)"],
        [
          ["Cash", "412,000", "317,500"],
          ["Accounts receivable, net", "486,000", "441,000"],
          ["Inventory", "702,000", "745,000"],
          ["Prepaid rent", "24,000", "30,000"],
          ["Land", "520,000", "370,000"],
          ["Equipment", "1,840,000", "1,600,000"],
          ["Accumulated depreciation", "(690,000)", "(594,000)"],
          ["**Total assets**", "**3,294,000**", "**2,909,500**"],
          ["Accounts payable", "318,000", "296,000"],
          ["Accrued wages", "41,000", "47,000"],
          ["Interest payable", "8,000", "10,000"],
          ["Income taxes payable", "36,000", "28,000"],
          ["Customer deposits", "27,000", "15,000"],
          ["Dividends payable", "40,000", "30,000"],
          ["Note payable, Kentmore Equipment", "72,000", "0"],
          ["Note payable, bank", "200,000", "300,000"],
          ["Bonds payable", "600,000", "600,000"],
          ["Discount on bonds payable", "(26,000)", "(30,000)"],
          ["Deferred tax liability", "66,000", "54,000"],
          ["Common stock, $1 par", "105,000", "100,000"],
          ["Additional paid-in capital", "845,000", "700,000"],
          ["Retained earnings", "1,007,000", "759,500"],
          ["Treasury stock, at cost", "(45,000)", "0"],
          ["**Total liabilities and stockholders' equity**", "**3,294,000**", "**2,909,500**"],
        ],
        { widths: [null, 150, 150], align: ["left", "right", "right"] },
      ),
    ),
    exhibit(
      "income",
      "Income Statement and Ledger Notes",
      p("**Ollerton Hardware Supply Inc.**\n**Income Statement**\n**Year Ended December 31, Year 2**"),
      table(
        ["", "Amount ($)"],
        [
          ["Sales", "3,860,000"],
          ["Cost of goods sold", "(2,316,000)"],
          ["Gross profit", "1,544,000"],
          ["Selling, general and administrative expenses", "(1,012,000)"],
          ["Gain on sale of equipment", "22,000"],
          ["Operating income", "554,000"],
          ["Interest expense", "(64,000)"],
          ["Income before income taxes", "490,000"],
          ["Income tax expense", "(122,500)"],
          ["**Net income**", "**367,500**"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
      p("**Notes from the general ledger, prepared by the controller**"),
      ol(
        "Selling, general and administrative expenses include depreciation of $214,000.",
        "On April 9, Year 2, Ollerton sold shelving equipment that cost $160,000, with accumulated depreciation of $118,000, for $64,000 in cash.",
        "Ollerton paid $310,000 in cash for forklifts and racking. On September 1, Year 2, it also acquired a packaging machine for $90,000 by signing a three-year note payable to the seller, Kentmore Equipment. Ollerton paid $18,000 of principal on that note in Year 2.",
        "Interest expense includes $4,000 of amortization of the discount on bonds payable.",
        "Income tax expense is made up of $110,500 current and $12,000 deferred.",
        "On November 1, Year 2, Ollerton issued 5,000 shares of its common stock to acquire land with a fair value of $150,000. An appraisal in December, Year 2, valued the same land at $165,000.",
        "Customer deposits are advance payments from contractors on special orders. Ollerton recognizes the revenue when the goods are delivered.",
        "The board declared cash dividends of $120,000 in Year 2. Ollerton also repaid $100,000 of the bank note and bought shares of its own stock for the treasury for $45,000 in cash.",
        "In January, Year 3, the bank approved a $500,000 line of credit. Nothing has been drawn on it.",
      ),
    ),
    exhibit(
      "draft",
      "Draft Statement of Cash Flows",
      p(
        "**Ollerton Hardware Supply Inc.**\n**Statement of Cash Flows (Draft)**\n**Year Ended December 31, Year 2**\nPrepared by the staff accountant",
      ),
      table(
        ["", "Amount ($)"],
        [
          ["**Cash flows from operating activities**", ""],
          ["Net income", "367,500"],
          ["Depreciation", "214,000"],
          ["Gain on sale of equipment", "22,000"],
          ["Amortization of discount on bonds payable", "(4,000)"],
          ["Deferred income taxes", "12,000"],
          ["Increase in accounts receivable, net", "(45,000)"],
          ["Decrease in inventory", "(43,000)"],
          ["Decrease in prepaid rent", "6,000"],
          ["Increase in accounts payable", "22,000"],
          ["Decrease in accrued wages and interest payable", "(8,000)"],
          ["Increase in income taxes payable", "8,000"],
          ["Increase in dividends payable", "10,000"],
          ["Net cash provided by operating activities", "561,500"],
          ["**Cash flows from investing activities**", ""],
          ["Proceeds from sale of equipment", "42,000"],
          ["Purchase of equipment", "(400,000)"],
          ["Net cash used in investing activities", "(358,000)"],
          ["**Cash flows from financing activities**", ""],
          ["Repayment of bank note", "(100,000)"],
          ["Dividends paid", "(120,000)"],
          ["Purchase of treasury stock", "(45,000)"],
          ["Net cash used in financing activities", "(265,000)"],
          ["**Net decrease in cash**", "**(61,500)**"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p("**Noncash investing and financing activities:** land acquired by issuing common stock, $150,000."),
      p(
        "Preparer's note: the net decrease does not agree with the change in the cash balance on the balance sheets. I could not find the difference.",
      ),
    ),
  ],
  body: [
    p(
      "Ollerton Hardware Supply Inc. distributes building hardware to contractors and retailers and reports on the calendar year. A staff accountant has drafted its statement of cash flows for Year 2 by the indirect method. You are the senior accountant, and you are reviewing the draft against the balance sheets, the income statement and the controller's ledger notes before it goes to the auditors.",
    ),
    p(
      "**Part 1.** For each line of the operating section in column A, enter in column C the amount that should appear in the corrected statement. The draft amount, if the draft has the line, is in column B.",
    ),
    ul(
      "Enter whole numbers.",
      "Enter an amount that decreases cash from operating activities as a negative number, using a leading minus sign.",
      "If a line does not belong in the operating section, enter a zero.",
    ),
    grid("operating", [400, 170, 250], [
      [head("Operating section line"), head("Draft ($)"), head("Corrected ($)")],
      [
        cell("Gain on sale of equipment"),
        cell("22,000", "right"),
        num(
          -22000,
          "The gain, $64,000 - ($160,000 - $118,000) = $22,000, is in net income, but the whole $64,000 of proceeds is an investing inflow. The gain is subtracted so that the cash is not counted twice; the draft added it.",
        ),
      ],
      [
        cell("Amortization of discount on bonds payable"),
        cell("(4,000)", "right"),
        num(
          4000,
          "Amortizing a discount makes interest expense larger than the interest paid, so the $4,000 reduced net income without using cash and is added back. The discount fell from $30,000 to $26,000. Subtracting it is the rule for a premium.",
        ),
      ],
      [
        cell("Change in inventory"),
        cell("(43,000)", "right"),
        num(
          43000,
          "Inventory fell from $745,000 to $702,000. Cost of goods sold includes $43,000 of goods bought in earlier years, so the decrease is added. The draft gave it the sign of an increase.",
        ),
      ],
      [
        cell("Change in customer deposits"),
        cell("Not included", "right"),
        num(
          12000,
          "Customer deposits rose from $15,000 to $27,000: Ollerton collected $12,000 in cash that is not yet revenue. An increase in this operating liability is added, and the draft left it out.",
        ),
      ],
      [
        cell("Change in dividends payable"),
        cell("10,000", "right"),
        num(
          0,
          "Dividends are a distribution to owners, a financing item, and are not in net income. The $10,000 increase in dividends payable is used to find dividends paid in the financing section, $120,000 - $10,000 = $110,000, so it does not belong in the operating section.",
        ),
      ],
      [
        cell("Net cash provided by operating activities"),
        cell("561,500", "right"),
        num(
          613500,
          "$561,500 from the draft, corrected for the gain (-$44,000), the discount (+$8,000), inventory (+$86,000), customer deposits (+$12,000) and dividends payable (-$10,000): $561,500 + $52,000 = $613,500. Built up directly: $367,500 + $214,000 - $22,000 + $4,000 + $12,000 - $45,000 + $43,000 + $6,000 + $22,000 - $8,000 + $8,000 + $12,000 = $613,500.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each item in column A, select in column B how Ollerton reports it in the corrected statement of cash flows or its related disclosures. " +
        ANY_TIMES,
    ),
    grid("classification", [430, 390], [
      [head("Item"), head("Reported as")],
      [
        cell("The $64,000 received for the shelving equipment"),
        cashFlowClass(
          "Investing activities",
          "Cash received from selling property, plant and equipment is an investing inflow, reported at the cash received, $64,000. The draft reported the equipment's $42,000 carrying amount, which leaves out the $22,000 gain.",
        ),
      ],
      [
        cell("The packaging machine acquired by signing a note payable to Kentmore Equipment"),
        cashFlowClass(
          "Disclosed as a noncash investing and financing activity",
          "No cash changed hands when the machine was acquired for a $90,000 note, so it is disclosed as a noncash investing and financing activity. The draft's purchase of equipment, $400,000, wrongly includes it with the $310,000 paid in cash.",
        ),
      ],
      [
        cell("The $18,000 of principal paid on the Kentmore Equipment note"),
        cashFlowClass(
          "Financing activities",
          "Principal paid on a note given to the seller of equipment, after the purchase, repays borrowing and is a financing outflow, like principal on the bank note. The draft left it out, which is one reason it does not reconcile.",
        ),
      ],
      [
        cell("The land acquired by issuing 5,000 shares of common stock"),
        cashFlowClass(
          "Disclosed as a noncash investing and financing activity",
          "Acquiring land with stock is an investing and a financing activity that uses no cash, so it is disclosed at the land's $150,000 fair value, not reported in the statement. The later $165,000 appraisal changes nothing. The draft handled this correctly.",
        ),
      ],
      [
        cell("Interest paid on the bonds and the notes"),
        cashFlowClass(
          "Operating activities",
          "Under U.S. GAAP, interest paid is an operating cash flow, even though the debt itself is financing. It is already in net income, adjusted for the discount amortization and the change in interest payable.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Enter in column B the corrected totals. Enter whole numbers, and enter a net outflow as a negative number, using a leading minus sign.",
    ),
    grid("totals", [520, 300], [
      [head("Year ended December 31, Year 2"), head("Amount ($)")],
      [
        cell("Net cash provided by (used in) investing activities"),
        num(
          -246000,
          "$64,000 of proceeds from the equipment sale - $310,000 paid in cash for forklifts and racking = -$246,000. The $90,000 note-financed machine is noncash, and the gain belongs in the operating adjustment, not in investing.",
        ),
      ],
      [
        cell("Net cash provided by (used in) financing activities"),
        num(
          -273000,
          "-$100,000 repaid on the bank note - $18,000 of principal on the Kentmore note - $110,000 of dividends paid ($120,000 declared - $10,000 increase in dividends payable) - $45,000 for treasury stock = -$273,000. As a check, $613,500 - $246,000 - $273,000 = $94,500, the increase in cash from $317,500 to $412,000.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00062: purpose of funds, measurement focus and basis ------- */

const countyFund = picker([
  "General fund",
  "Special revenue fund",
  "Capital projects fund",
  "Debt service fund",
  "Permanent fund",
  "Enterprise fund",
  "Internal service fund",
  "Custodial fund",
  "Investment trust fund",
  "Private-purpose trust fund",
  "Pension trust fund",
]);

const countyFocus = picker([
  "Current financial resources; accrual",
  "Current financial resources; budgetary basis",
  "Economic resources; modified accrual",
  "Current financial resources; modified accrual",
  "No measurement focus; accrual",
  "Economic resources; accrual",
]);

const GOV_FOCUS =
  "Governmental funds (general, special revenue, debt service, capital projects and permanent) use the current financial resources measurement focus and the modified accrual basis.";
const ACCRUAL_FOCUS =
  "use the economic resources measurement focus and the accrual basis, as a business does.";

const fundSelection: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00062",
  title: "Purpose of funds: county activities, their funds, and each fund's measurement focus and basis",
  blueprint: "I-C-2",
  skill: "Application",
  reference: "/far/specialized-reporting/governmental-accounting",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "memo",
      "Memo from Finance Director",
      fields(
        ["To:", "Governmental accounting consultant"],
        ["From:", "Finance Director, Larrabee County"],
        ["Date:", "August 18, Year 2"],
        ["Subject:", "Fund structure for fiscal Year 3"],
      ),
      p(
        "Fiscal Year 3 begins on October 1, Year 2. Before we open the books, please tell me which fund should report each of the activities below, and how that fund measures what it reports. The legal documents behind several of them are excerpted in the other exhibit.",
      ),
      ol(
        "**Emergency dispatch.** The county runs the 911 dispatch center for every town in the county. The state's emergency telephone surcharge, about $3,200,000 a year, provides about 85% of the center's resources; the general fund provides the rest.",
        "**Juvenile justice center.** Construction of a new juvenile justice center, financed by $12,000,000 of general obligation bonds and a $3,000,000 federal grant that may be spent only on its construction.",
        "**Cedar Run road assessments.** Special assessment bonds financed the widening of Cedar Run Road. The owners of the benefiting properties repay the bonds through assessments over 15 years. See excerpt 3.",
        "**Information technology.** The IT department runs the county's network and systems for every county department. It is financed by the general property tax levy and does not charge the departments for its services. It has 42 employees.",
        "**Landfill.** The county landfill accepts waste from residents and private haulers for a tipping fee.",
        "**Veterans memorial park.** A bequest from the estate of Harold Selwyn. See excerpt 4.",
        "**Court fines.** The county clerk collects fines and court costs imposed in the state's district court and remits them to the state treasurer each month. No trust agreement covers the money.",
        "**Deputies' pension plan.** The county administers a defined benefit pension plan for sheriff's deputies. See excerpt 5.",
      ),
      p("The county's general fund budget for fiscal Year 3 is $96,000,000, and its general obligation bonds are rated AA."),
    ),
    exhibit(
      "excerpts",
      "Document Excerpts",
      p("**Larrabee County**\n**Excerpts from statutes, ordinances, agreements and gift instruments**"),
      ol(
        "**State Emergency Telephone Act, section 6.** \"Surcharge amounts distributed to a county shall be used solely to operate and equip public safety answering points.\"",
        "**State Solid Waste Act, section 22.** \"A county operating a landfill shall set its fees at amounts sufficient to recover the full cost of operation, including depreciation of the landfill's capital assets and the cost of closure and postclosure care.\"",
        "**Cedar Run bond resolution, section 9.** \"If assessments are delinquent, the County shall advance from its general resources the amount necessary to pay the principal of and interest on the bonds when due.\"",
        "**Will of Harold Selwyn.** \"I leave $1,500,000 to Larrabee County. The principal shall be invested and kept intact forever, and only the income may be spent, to maintain the county's veterans memorial park.\"",
        "**Deputies' pension plan, trust agreement.** Contributions by the county and the deputies are irrevocable, the plan's assets are dedicated to paying benefits to deputies and their beneficiaries, and the assets are legally protected from the creditors of the county and of the plan's administrator.",
      ),
    ),
  ],
  body: [
    p(
      "Larrabee County is a general-purpose local government whose fiscal year ends September 30. You are a consultant helping the county's finance director set up its funds for fiscal Year 3, using the exhibits above.",
    ),
    p(
      "For each activity in column A, select in column B the fund in which the county should report it in its fund financial statements, and in column C the measurement focus and basis of accounting that fund uses in those statements. " +
        ANY_TIMES,
    ),
    grid("funds", [300, 240, 280], [
      [head("Activity"), head("Fund"), head("Measurement focus; basis of accounting")],
      [
        cell("1. The 911 surcharge and the dispatch center it pays for"),
        countyFund(
          "Special revenue fund",
          "The surcharge is a specific revenue source restricted by state law to a purpose other than debt service or capital projects, and at about 85% of the center's resources it is a substantial part of what the center spends. A special revenue fund reports it. The general fund's share comes in as a transfer.",
        ),
        countyFocus("Current financial resources; modified accrual", "A special revenue fund is a governmental fund. " + GOV_FOCUS),
      ],
      [
        cell("2. Construction of the juvenile justice center"),
        countyFund(
          "Capital projects fund",
          "Bond proceeds and a grant restricted to building a general capital facility are reported in a capital projects fund. The center itself is not reported in the fund; it appears only in the government-wide statements.",
        ),
        countyFocus(
          "Current financial resources; modified accrual",
          "A capital projects fund is a governmental fund, so the construction costs are expenditures, not an asset. " + GOV_FOCUS,
        ),
      ],
      [
        cell("3. Collecting the Cedar Run assessments and paying the bondholders"),
        countyFund(
          "Debt service fund",
          "Section 9 of the bond resolution obligates the county to advance its own resources if assessments are delinquent, so the county is obligated in some manner for the debt. Its debt service is then reported in a debt service fund, and the bonds are a liability in the government-wide statements. A custodial fund is used only when the government is not obligated in any manner.",
        ),
        countyFocus(
          "Current financial resources; modified accrual",
          "A debt service fund is a governmental fund. " + GOV_FOCUS + " Principal and interest are generally recognized as expenditures when they are due.",
        ),
      ],
      [
        cell("4. The information technology department"),
        countyFund(
          "General fund",
          "An internal service fund is for an activity that charges other departments on a cost-reimbursement basis. The IT department charges nothing and is financed by the general tax levy, and no law or agreement requires a separate fund, so it is reported in the general fund.",
        ),
        countyFocus("Current financial resources; modified accrual", "The general fund is a governmental fund. " + GOV_FOCUS),
      ],
      [
        cell("5. The landfill"),
        countyFund(
          "Enterprise fund",
          "The landfill charges the public, and section 22 of the State Solid Waste Act requires its fees to recover its full costs, including capital costs. When law requires that, an enterprise fund must be used.",
        ),
        countyFocus(
          "Economic resources; accrual",
          "Enterprise funds, like all proprietary funds, " + ACCRUAL_FOCUS + " The landfill reports its capital assets, depreciation and closure liability.",
        ),
      ],
      [
        cell("6. The Selwyn bequest for the veterans memorial park"),
        countyFund(
          "Permanent fund",
          "The gift is the county's own resource, and only its earnings may be spent, on a county program, the park. That is a permanent fund, a governmental fund. Under GASB 84, assets derived from a voluntary nonexchange transaction such as a gift are not a fiduciary activity (certain pass-through grants aside), so it is not a private-purpose trust fund.",
        ),
        countyFocus(
          "Current financial resources; modified accrual",
          "A permanent fund is a governmental fund, even though it holds an endowment. " + GOV_FOCUS,
        ),
      ],
      [
        cell("7. Court fines collected for the state"),
        countyFund(
          "Custodial fund",
          "The fines belong to the state, and the county only collects and remits them. Resources held for others that are not in a qualifying trust are reported in a custodial fund, a fiduciary fund. They are not county revenue.",
        ),
        countyFocus(
          "Economic resources; accrual",
          "Fiduciary funds, custodial funds included, " + ACCRUAL_FOCUS + " \"No measurement focus\" described the former agency funds.",
        ),
      ],
      [
        cell("8. The deputies' pension plan"),
        countyFund(
          "Pension trust fund",
          "The county administers the plan, and its assets are held in a trust in which contributions are irrevocable, assets are dedicated to benefits and protected from creditors. A pension plan held in such a trust is reported in a pension (and other employee benefit) trust fund.",
        ),
        countyFocus("Economic resources; accrual", "A pension trust fund is a fiduciary fund. Fiduciary funds " + ACCRUAL_FOCUS),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00063: intangibles, software and a hosting arrangement ----- */

const INTANGIBLE_ACCOUNTS = [
  "Accumulated amortization, software",
  "Amortization expense",
  "Cash",
  "Customer list",
  "Hosting service expense",
  "Impairment loss",
  "Capitalized implementation costs",
  "Prepaid maintenance",
  "Software",
  "Software maintenance expense",
  "Trademark",
  "Training expense",
];

const intangibles: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00063",
  title: "Intangible assets: hosting implementation costs with a renewal, a bundled software license and a customer list impairment",
  blueprint: "II-F",
  skill: "Application",
  reference: "/far/assets/intangible-assets",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "hosting",
      "Hosting Arrangement and Implementation Costs",
      p("**Haverline Analytics Inc.**\n**Hosted billing platform: agreement summary and implementation cost ledger, Year 2**"),
      table(
        null,
        [
          ["Provider", "Tavistock Cloud Services LLC"],
          ["Agreement signed", "February 15, Year 2"],
          ["Noncancelable term", "Three years, March 1, Year 2, to February 28, Year 5"],
          [
            "Renewal options",
            "First renewal: two years, to February 28, Year 7. Second renewal: two more years, to February 28, Year 9.",
          ],
          ["Hosting fee", "$6,000 a month from March 1, Year 2"],
          [
            "Software",
            "Runs only on Tavistock's servers. Haverline has no right to take possession of it.",
          ],
          ["Ready for its intended use", "July 1, Year 2"],
        ],
        { widths: [220, null] },
      ),
      p(
        "Moving Haverline's billing records to another platform would be costly, so management is reasonably certain to exercise the first renewal. It has made no decision on the second, and it is not reasonably certain to exercise it.",
      ),
      table(
        ["Date", "Description", "Amount ($)"],
        [
          ["Jan. 10 to Feb. 10", "Consultant's comparison of three billing platforms before Tavistock was chosen", "24,000"],
          ["Mar. 1 to Jun. 15", "Tavistock: configuring the platform and integrating it with Haverline's general ledger", "96,000"],
          [
            "Apr. 1 to Jun. 30",
            "Payroll of two Haverline systems analysts assigned full time to the configuration and integration",
            "48,000",
          ],
          ["Jun. 1 to Jun. 25", "Outside firm: testing the configured platform before go-live", "24,000"],
          ["Jun. 20 to Jun. 28", "Cleansing and converting billing data from the old system", "15,000"],
          ["Jun. 26 to Jun. 30", "Training of billing staff", "11,000"],
          ["Apr. to Jun.", "Share of IT department overhead allocated to the project", "9,000"],
        ],
        { widths: [140, null, 110], align: ["left", "left", "right"] },
      ),
    ),
    exhibit(
      "software",
      "Software Purchase Documents",
      p("**Ferncastle Data Systems: invoice to Haverline Analytics Inc., September 30, Year 2**"),
      table(
        ["Element", "Contract price ($)", "Ferncastle's price when sold separately ($)"],
        [
          ["Perpetual license for Ferncastle Forecaster, installed on Haverline's own servers", "130,000", "144,000"],
          ["Maintenance and support, October 1, Year 2, to September 30, Year 3", "12,000", "24,000"],
          ["Training course for Haverline staff, held September 29 and 30, Year 2", "8,000", "12,000"],
          ["**Total**", "**150,000**", "**180,000**"],
        ],
        { widths: [null, 150, 220], align: ["left", "right", "right"] },
      ),
      p(
        "Haverline uses Ferncastle's separate prices as the standalone prices of the elements. It paid the invoice in cash on October 1, Year 2. An outside consultant installed and configured the software in September for $22,000, paid in cash. The software was ready for its intended use on October 1, Year 2, and Haverline expects to use it for four years.",
      ),
    ),
    exhibit(
      "register",
      "Intangible Asset Register",
      p("**Haverline Analytics Inc.**\n**Intangible asset register, December 31, Year 2, before Year 2 adjustments**"),
      table(
        ["Asset", "Acquired", "Cost ($)", "Useful life", "Accumulated amortization ($)"],
        [
          ["Customer list, bought from Rennick Billing Co.", "January 1, Year 1", "300,000", "6 years", "50,000"],
          ["Trademark \"Haverline Insight\"", "January 1, Year 1", "250,000", "Indefinite", "0"],
        ],
        { widths: [null, 140, 100, 100, 180], align: ["left", "left", "right", "left", "right"] },
      ),
      p("**Notes from the controller**"),
      ul(
        "Haverline amortizes finite-lived intangibles and software straight-line by month, with no residual value. Year 2 amortization of the customer list has not been recorded.",
        "Customer list: Haverline lost the two largest customers on the list in October, Year 2. At December 31, Year 2, after Year 2 amortization, the list's estimated undiscounted future cash flows are $170,000, and its fair value is $128,000. Its remaining useful life is still 4 years.",
        "Trademark: the registration can be renewed every 10 years at little cost, and Haverline intends to use the mark indefinitely. No legal, regulatory, contractual, competitive or economic factor limits its life. Its annual impairment test found no impairment.",
        "Haverline's data scientists, who build the forecasting models it sells to clients, were paid $640,000 in Year 2.",
      ),
    ),
  ],
  body: [
    p(
      "Haverline Analytics Inc., a nonissuer, provides billing and forecasting services to utilities and reports on the calendar year. You are the senior accountant preparing the Year 2 entries for its intangible assets, its new hosted billing platform and its new forecasting software, using the exhibits above.",
    ),
    p("**Part 1.** Enter in column B each amount for Haverline's Year 2 financial statements. Enter whole numbers. If an amount is zero, enter a zero."),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Implementation costs of the hosted billing platform capitalized in Year 2"),
        num(
          168000,
          "The hosting arrangement is a service contract, because Haverline cannot take possession of the software, but its implementation costs follow the internal-use software stages. Application development stage costs are capitalized: configuration and integration $96,000, the analysts' payroll for that work $48,000, and testing $24,000, a total of $168,000. The vendor comparison (preliminary stage), data conversion, training and allocated overhead are expensed.",
        ),
      ],
      [
        cell("Amortization of the capitalized implementation costs for Year 2"),
        num(
          18000,
          "The costs are amortized straight-line over the term of the arrangement, including the first renewal, which is reasonably certain, but not the second. Amortization starts when the platform is ready for use, July 1, Year 2, and runs to February 28, Year 7: 56 months. $168,000 × 6/56 = $18,000. Ignoring the renewal gives $31,500, and adding the second renewal gives $12,600.",
        ),
      ],
      [
        cell("Cost of the Ferncastle Forecaster software capitalized"),
        num(
          142000,
          "The $150,000 price is allocated by relative standalone price: the license gets $150,000 × $144,000 ÷ $180,000 = $120,000. The installation, an external cost of getting the software ready for use, is added: $120,000 + $22,000 = $142,000. The contract's own $130,000 price for the license is not the basis of the allocation, and maintenance and training are not software cost.",
        ),
      ],
      [
        cell("Amortization of the Ferncastle Forecaster software for Year 2"),
        num(
          8875,
          "Amortization begins when the software is ready for its intended use, October 1, Year 2: $142,000 ÷ 4 years × 3/12 = $8,875.",
        ),
      ],
      [
        cell("Impairment loss on the customer list"),
        num(
          72000,
          "After Year 2 amortization of $50,000 ($300,000 ÷ 6), the carrying amount is $300,000 - $100,000 = $200,000. Undiscounted cash flows of $170,000 do not recover it, so the list is written down to fair value: $200,000 - $128,000 = $72,000. Measuring the loss to the undiscounted cash flows would give $30,000.",
        ),
      ],
      [
        cell("Carrying amount of the trademark at December 31, Year 2"),
        num(
          250000,
          "Nothing limits the trademark's life, so it is indefinite-lived and is not amortized. With no impairment, it stays at its $250,000 cost. Amortizing it would treat it as finite-lived.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Select in column B where Haverline presents the capitalized implementation costs of the hosted billing platform in its December 31, Year 2, balance sheet.",
    ),
    grid("presentation", [400, 420], [
      [head("Item"), head("Presentation")],
      [
        cell("Capitalized implementation costs of the hosted billing platform"),
        pick(
          [
            "Intangible asset: internal-use software",
            "Intangible asset: software license",
            "In the same line as prepaid hosting fees",
            "Property, plant and equipment",
            "Not an asset: expensed when incurred",
          ],
          "In the same line as prepaid hosting fees",
          "Implementation costs of a hosting arrangement that is a service contract are not an intangible asset, because Haverline owns no software. They are presented in the same balance sheet line as prepaid hosting fees, and their amortization in the same income statement line as the hosting fees.",
        ),
      ],
    ]),
    p("**Part 3.** Prepare the journal entries described below."),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p("**1.** Record Ferncastle's invoice for the Forecaster package, paid in cash on October 1, Year 2. Nothing had been recorded for the package before then."),
    journal(
      "forecaster",
      INTANGIBLE_ACCOUNTS,
      [dr("Software", 120000), dr("Prepaid maintenance", 20000), dr("Training expense", 10000), cr("Cash", 150000)],
      [
        "The $150,000 is allocated in proportion to the elements' separate prices, which total $180,000: license $144,000 × 150/180 = $120,000, maintenance $24,000 × 150/180 = $20,000, and training $12,000 × 150/180 = $10,000.",
        "Only the license is software. Maintenance for the year from October 1 is a prepaid expense, recognized over that year, and the training, already held, is expensed. The consultant's $22,000 was recorded when it was paid in September.",
      ],
    ),
    p("**2.** Record amortization of the capitalized implementation costs of the hosted billing platform for Year 2."),
    journal(
      "implementation",
      INTANGIBLE_ACCOUNTS,
      [dr("Hosting service expense", 18000), cr("Capitalized implementation costs", 18000)],
      [
        "$168,000 × 6/56 = $18,000 for July to December, Year 2.",
        "The amortization goes to the same expense line as the hosting fees, not to amortization expense, and it reduces the capitalized costs directly, with no accumulated amortization account, because the costs are not an intangible asset.",
      ],
    ),
  ],
};

/* ---- TBS-FAR-00064: bonds at a premium, a call and a loan amendment ----- */

const DEBT_ACCOUNTS = [
  "Bonds payable",
  "Cash",
  "Debt issue costs",
  "Discount on bonds payable",
  "Discount on note payable",
  "Gain on extinguishment of debt",
  "Interest expense",
  "Loss on extinguishment of debt",
  "Premium on bonds payable",
  "Professional fees expense",
];

const bondsAndModification: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00064",
  title: "Bonds at a premium: effective interest, a partial call, and a loan amendment tested under the 10% rule",
  blueprint: "II-H-1",
  skill: "Application",
  reference: "/far/liabilities/long-term-liabilities-and-bonds",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "bonds",
      "Bond Indenture Summary",
      p("**Cresswell Rail Services Corp.**\n**8% debentures due December 31, Year 10: summary of terms**"),
      table(
        null,
        [
          ["Face amount", "$4,000,000"],
          ["Issue date", "January 1, Year 1"],
          ["Stated interest rate", "8% a year, paid semiannually on June 30 and December 31"],
          ["Market yield at issue", "6% a year (3% each half-year)"],
          ["Maturity", "December 31, Year 10"],
          ["Debt issue costs", "None"],
          [
            "Optional redemption",
            "On or after January 1, Year 3, Cresswell may call all or part of the debentures at 102% of face amount.",
          ],
        ],
        { widths: [210, null] },
      ),
      p(
        "Cresswell amortizes premium and discount by the effective interest method. On July 1, Year 3, immediately after paying and recording the June 30, Year 3, interest, Cresswell called $2,000,000 face amount of the debentures at the call price and paid the holders in cash. On that date the debentures traded at 104.",
      ),
    ),
    exhibit(
      "amendment",
      "Term Loan Amendment",
      fields(
        ["From:", "Nadia Ferrell, Chief Financial Officer"],
        ["To:", "Accounting staff"],
        ["Sent:", "January 4, Year 3"],
        ["Subject:", "Harmon Trust Bank loan amended"],
      ),
      p(
        "On January 1, Year 3, we amended our $5,000,000 term loan from Harmon Trust Bank. We borrowed the loan at par on January 1, Year 1, and its carrying amount is still $5,000,000. Interest is paid each December 31, and the Year 2 payment was made on time.",
      ),
      table(
        ["Term", "Before the amendment", "After the amendment"],
        [
          ["Principal", "$5,000,000", "$5,000,000"],
          ["Interest rate", "7%", "5%"],
          ["Maturity", "December 31, Year 6", "December 31, Year 8"],
        ],
        { widths: [null, 220, 220] },
      ),
      p(
        "We paid Harmon an amendment fee of $50,000 on January 1, Year 3, and paid our outside counsel $20,000 for negotiating and documenting the amendment. We are profitable, we meet every covenant, and we could borrow elsewhere at 5%, the current market rate for loans like this one. Harmon asked for nothing else in return.",
      ),
      p("Nadia"),
    ),
    exhibit(
      "factors",
      "Present Value Factors",
      table(
        ["Rate and periods", "Present value of $1", "Present value of an ordinary annuity of $1"],
        [
          ["3%, 20 periods", "0.553676", "14.877475"],
          ["4%, 20 periods", "0.456387", "13.590326"],
          ["5%, 6 periods", "0.746215", "5.075692"],
          ["7%, 4 periods", "0.762895", "3.387211"],
          ["7%, 6 periods", "0.666342", "4.766540"],
        ],
        { widths: [null, 200, 300], align: ["left", "right", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Cresswell Rail Services Corp., a nonissuer, leases and repairs railcars and reports on the calendar year. You are a senior accountant reviewing its accounting for its debentures and its term loan. Cresswell is not in financial difficulty, so none of its debt changes is a troubled debt restructuring.",
    ),
    p("**Part 1.** Using the exhibits above, enter in column B each amount for Cresswell's debentures."),
    ul(
      "Round each amount to the nearest dollar, and compute each period's interest on the carrying amount at the start of the period, as rounded.",
      "Enter whole numbers. Enter a loss as a negative number, using a leading minus sign.",
    ),
    grid("bonds", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Proceeds from issuing the debentures on January 1, Year 1"),
        num(
          4595100,
          "Price is the present value of the cash flows at the market yield, 3% for 20 half-years: $4,000,000 × 0.553676 = $2,214,704, plus the $160,000 coupon ($4,000,000 × 8% × 6/12) × 14.877475 = $2,380,396. $2,214,704 + $2,380,396 = $4,595,100, a premium of $595,100 because the coupon rate exceeds the yield.",
        ),
      ],
      [
        cell("Interest expense for the six months ended June 30, Year 1"),
        num(
          137853,
          "Effective interest is the opening carrying amount times the half-year yield: $4,595,100 × 3% = $137,853. It is less than the $160,000 coupon, and the $22,147 difference amortizes the premium.",
        ),
      ],
      [
        cell("Carrying amount of the debentures at December 31, Year 1"),
        num(
          4550142,
          "$4,595,100 - $22,147 = $4,572,953 at June 30. Second half: $4,572,953 × 3% = $137,189 of expense and $160,000 - $137,189 = $22,811 of amortization, leaving $4,572,953 - $22,811 = $4,550,142.",
        ),
      ],
      [
        cell("Carrying amount of all the debentures at June 30, Year 3, after the interest payment"),
        num(
          4477518,
          "Three more periods: $4,550,142 × 3% = $136,504, amortization $23,496, carrying amount $4,526,646; × 3% = $135,799, amortization $24,201, $4,502,445; × 3% = $135,073, amortization $24,927, $4,477,518.",
        ),
      ],
      [
        cell("Gain or (loss) on the debentures called on July 1, Year 3"),
        num(
          198759,
          "Half the issue was called, so half the carrying amount is removed: $4,477,518 ÷ 2 = $2,238,759. Cresswell paid $2,000,000 × 102% = $2,040,000, so the gain is $2,238,759 - $2,040,000 = $198,759. The market price of 104 is not what Cresswell paid, and comparing the price with face amount alone would show a $40,000 loss by ignoring the premium.",
        ),
      ],
    ]),
    p("**Part 2.** Using the exhibits, complete the table below for the amendment of the Harmon Trust Bank loan. Enter whole numbers, rounded to the nearest dollar."),
    grid("amendment-amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Present value, at the loan's original effective rate, of the cash flows under the amended terms used in the 10% test"),
        num(
          4573345,
          "The new cash flows are discounted at the original 7% rate over the 6 years to the new maturity: $250,000 interest ($5,000,000 × 5%) × 4.766540 = $1,191,635, plus $5,000,000 × 0.666342 = $3,331,710, plus the $50,000 fee paid to the lender, which counts as a cash flow of the new terms. $1,191,635 + $3,331,710 + $50,000 = $4,573,345. The $20,000 paid to counsel is a third-party cost and is left out.",
        ),
      ],
      [
        cell("Carrying amount of the loan immediately after the amendment"),
        num(
          4950000,
          "In a modification the old loan continues. The fee paid to the lender reduces its carrying amount, like a discount, and is amortized as an adjustment of interest expense over the remaining term: $5,000,000 - $50,000 = $4,950,000. No gain or loss is recognized.",
        ),
      ],
    ]),
    p("Select in column B how Cresswell accounts for the amendment."),
    grid("amendment-treatment", [400, 420], [
      [head("Item"), head("Accounting")],
      [
        cell("Amendment of the Harmon Trust Bank loan"),
        pick(
          [
            "Extinguishment: derecognize the old loan and record the new loan at fair value",
            "Modification: continue the old loan and apply a new effective rate",
            "Troubled debt restructuring by the debtor",
            "No accounting until the amended loan is repaid",
          ],
          "Modification: continue the old loan and apply a new effective rate",
          "The old loan was borrowed at par, so the present value of its remaining cash flows at 7% is its $5,000,000 carrying amount ($350,000 × 3.387211 + $5,000,000 × 0.762895). The amended cash flows are worth $4,573,345, which is ($5,000,000 - $4,573,345) ÷ $5,000,000 = 8.5% less. The difference is under 10%, so the terms are not substantially different. Subtracting the fee instead of adding it would give 10.5% and the wrong answer.",
        ),
      ],
    ]),
    p("**Part 3.** Prepare the journal entries described below."),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p("**1.** Record the call of $2,000,000 face amount of the debentures on July 1, Year 3."),
    journal(
      "call",
      DEBT_ACCOUNTS,
      [
        dr("Bonds payable", 2000000),
        dr("Premium on bonds payable", 238759),
        cr("Cash", 2040000),
        cr("Gain on extinguishment of debt", 198759),
      ],
      [
        "The premium on the whole issue at June 30, Year 3, is $4,477,518 - $4,000,000 = $477,518, and half of it, $238,759, belongs to the debentures called.",
        "Removing $2,000,000 of face amount and $238,759 of premium against the $2,040,000 paid leaves a $198,759 gain on extinguishment, recognized in income.",
      ],
    ),
    p("**2.** Record the amendment fee and the legal fees paid on January 1, Year 3."),
    journal(
      "amendment",
      DEBT_ACCOUNTS,
      [dr("Discount on note payable", 50000), dr("Professional fees expense", 20000), cr("Cash", 70000)],
      [
        "In a modification, a fee paid to the lender is deferred as a reduction of the loan's carrying amount and amortized by the interest method, so it is debited to a discount on the note.",
        "Costs paid to third parties, here the $20,000 to counsel, are expensed as incurred in a modification. They would have been capitalized as issue costs of the new loan had the amendment been an extinguishment.",
      ],
    ),
  ],
};

/* ---- TBS-FAR-00065: accrued liabilities and exit costs ------------------ */

const ACCRUAL_ACCOUNTS = [
  "Accrued contract termination costs",
  "Accrued termination benefits",
  "Cash",
  "Prepaid expenses",
  "Relocation expense",
  "Restructuring expense",
  "Salaries and wages expense",
  "Security service expense",
  "Self-insurance liability",
  "Workers' compensation expense",
];

const accruedLiabilities: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00065",
  title: "Accrued liabilities: vesting sick pay, a bonus after taxes, workers' compensation claims and a plant closure",
  blueprint: "II-G",
  skill: "Application",
  reference: "/far/liabilities/current-liabilities-and-contingencies",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "payroll",
      "Payroll and Benefits Summary",
      fields(
        ["To:", "Controller"],
        ["From:", "Director of Human Resources"],
        ["Date:", "January 8, Year 3"],
        ["Subject:", "Year-end compensation data"],
      ),
      ul(
        "**Vacation.** Unused vacation days carry over, up to 20 days an employee, and are paid in cash when an employee leaves. At December 31, Year 2, employees had 1,460 unused vacation days. The average daily pay rate in Year 2 was $200; a 4% raise took effect on January 1, Year 3. Mabry measures compensated absences at the pay rates in effect at year-end.",
        "**Sick leave, production employees.** Under the union contract, unused sick days carry over without limit and are paid in cash at the employee's daily rate when the employee leaves or retires. Unused days at December 31, Year 2: 620, at an average daily rate of $180.",
        "**Sick leave, office employees.** Unused sick days carry over, up to 30 days, but are lost when an employee leaves. Unused days at December 31, Year 2: 210, at an average daily rate of $220. Mabry's policy is not to accrue sick pay that does not vest.",
        "**Plant manager's bonus.** The bonus is 6% of net income after deducting both the bonus and income taxes. Income before the bonus and income taxes for Year 2 is $2,090,000. The bonus is deductible, the income tax rate is 25%, and the bonus will be paid on March 15, Year 3.",
      ),
    ),
    exhibit(
      "claims",
      "Workers' Compensation Summary",
      p("**Mabry Ceramics Inc.**\n**Self-insured workers' compensation, December 31, Year 2**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Claims paid during Year 2", "236,000"],
          ["Claims filed for injuries in Year 2, not yet paid", "64,000"],
          ["Actuary's estimate of claims not yet filed for injuries that occurred in Year 2", "28,000"],
          ["Actuary's projection of claims for injuries expected to occur in Year 3", "110,000"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p("Mabry has not bought workers' compensation insurance since Year 1. The effect of discounting the claims is immaterial."),
    ),
    exhibit(
      "closure",
      "Memo on Ashcott Plant Closure",
      fields(
        ["To:", "Controller"],
        ["From:", "Vice President, Operations"],
        ["Date:", "January 6, Year 3"],
        ["Subject:", "Ashcott plant closure: status at year-end"],
      ),
      ol(
        "On November 1, Year 2, we told the Ashcott plant's employees that the plant will close on May 31, Year 3, and explained the termination benefits described in items 2 and 3. Mabry has no ongoing severance plan and no practice of paying severance, and no law requires advance notice of this closure.",
        "The plant's 14 office employees were let go on December 15, Year 2, and will receive one-time termination benefits totaling $96,000 on January 12, Year 3. They were not required to work after December 15.",
        "Each production employee who stays until the plant closes on May 31, Year 3, will receive a one-time termination payment. The payments total $420,000 and will be paid on June 5, Year 3.",
        "On December 20, Year 2, we gave written notice terminating the kiln maintenance contract for the plant. We owe a $30,000 cancellation penalty, payable on February 1, Year 3.",
        "The plant's security monitoring contract cannot be canceled. It costs $4,000 a month through December 31, Year 4, and we have paid every month through December, Year 2. We will keep using the service until the plant closes on May 31, Year 3.",
        "We expect to spend about $55,000 in June, Year 3, to move two kilns to our Dalby plant.",
      ),
      p("The effect of discounting any of these amounts is immaterial."),
    ),
    exhibit(
      "entries",
      "Entries Recorded for the Closure",
      p("**Mabry Ceramics Inc.**\n**Journal entries recorded in Year 2 for the Ashcott closure**"),
      table(
        ["Date", "Account", "Debit ($)", "Credit ($)"],
        [
          ["Nov. 1, Year 2", "Restructuring expense", "516,000", ""],
          ["", "Accrued termination benefits", "", "516,000"],
          ["", "To record the one-time termination benefits for all Ashcott employees ($96,000 + $420,000)", "", ""],
        ],
        { widths: [130, null, 110, 110], align: ["left", "left", "right", "right"] },
      ),
      p("No other entry has been recorded for the closure. The monthly security fees were charged to security service expense when paid."),
    ),
  ],
  body: [
    p(
      "Mabry Ceramics Inc., a nonissuer, makes ceramic floor and wall tile and reports on the calendar year. You are the senior accountant preparing the accrued liabilities for its December 31, Year 2, balance sheet from the exhibits above. The books for Year 2 are still open.",
    ),
    p("**Part 1.** Enter in column B the amount Mabry should report for each liability at December 31, Year 2. Enter whole numbers. If no liability should be reported, enter a zero."),
    grid("liabilities", [560, 260], [
      [head("Liability at December 31, Year 2"), head("Amount ($)")],
      [
        cell("Vacation pay"),
        num(
          292000,
          "Vacation days that vest and carry over relate to services already rendered, and payment is probable and estimable, so they are accrued: 1,460 × $200 = $292,000. Mabry's policy uses year-end pay rates, so the 4% raise in Year 3 does not enter the measurement.",
        ),
      ],
      [
        cell("Sick pay"),
        num(
          111600,
          "The production employees' sick days vest, because they are paid in cash when an employee leaves, so they must be accrued: 620 × $180 = $111,600. The office employees' days accumulate but do not vest; accruing them is permitted but not required, and Mabry's policy is not to.",
        ),
      ],
      [
        cell("Plant manager's bonus"),
        num(
          90000,
          "With T = 25% × ($2,090,000 - B), net income is 75% × ($2,090,000 - B), and B = 6% × 75% × ($2,090,000 - B) = 0.045 × ($2,090,000 - B). So 1.045B = $94,050 and B = $90,000. Check: income after the bonus $2,000,000, tax $500,000, net income $1,500,000, and 6% of it is $90,000.",
        ),
      ],
      [
        cell("One-time termination benefits"),
        num(
          216000,
          "Office employees: they were not required to work beyond the 60-day minimum retention period, so the full $96,000 was recognized when the plan was communicated and is unpaid at year-end. Production employees: they must work until May 31, Year 3, seven months, so the $420,000 is recognized ratably: $420,000 × 2/7 = $120,000 for November and December. $96,000 + $120,000 = $216,000.",
        ),
      ],
      [
        cell("Self-insured workers' compensation claims"),
        num(
          92000,
          "A self-insurer accrues claims for injuries that occurred before year-end, whether filed or not: $64,000 + $28,000 = $92,000. The $110,000 projected for Year 3 injuries is not a liability, because the injuries have not happened, and claims already paid are not owed.",
        ),
      ],
    ]),
    p("**Part 2.** Prepare any journal entries Mabry needs at December 31, Year 2, for the matters described below."),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p("**1.** Correct the entry recorded on November 1, Year 2, for the one-time termination benefits (see the closure memo and the entries recorded)."),
    journal(
      "termination",
      ACCRUAL_ACCOUNTS,
      [dr("Accrued termination benefits", 300000), cr("Restructuring expense", 300000)],
      [
        "The $96,000 for the office employees was correctly recognized in full on November 1, because they worked no longer than the minimum retention period.",
        "The $420,000 for the production employees should be recognized over the seven months they must work, and only two months had passed by December 31: $420,000 × 2/7 = $120,000. The November entry recorded $420,000, so $420,000 - $120,000 = $300,000 is reversed.",
      ],
    ),
    p("**2.** The kiln maintenance contract terminated on December 20, Year 2."),
    journal(
      "kiln",
      ACCRUAL_ACCOUNTS,
      [dr("Restructuring expense", 30000), cr("Accrued contract termination costs", 30000)],
      [
        "A cost to terminate a contract before the end of its term is recognized when the entity terminates the contract under its terms, here by written notice on December 20, Year 2.",
        "The $30,000 penalty is a liability at year-end, although it is paid on February 1, Year 3.",
      ],
    ),
    p("**3.** The security monitoring contract."),
    journal("security", ACCRUAL_ACCOUNTS, "none", [
      "Costs that will continue under a contract without economic benefit are recognized as a liability at the cease-use date. Mabry keeps using the security service until the plant closes on May 31, Year 3, so at December 31, Year 2, the contract still provides benefit and no exit cost liability exists.",
      "The fees through December, Year 2, were expensed as paid. Mabry will measure a liability for the payments due after May 31, Year 3, when it stops using the service; the $55,000 relocation cost is likewise recognized when incurred in Year 3.",
    ]),
  ],
};

/* ---- TBS-FAR-00066: accounting changes and an error --------------------- */

const changeKind = picker([
  "Change in accounting principle",
  "Change in principle, applied prospectively",
  "Change in accounting estimate",
  "Change in estimate effected by a change in principle",
  "Change in reporting entity",
  "Correction of an error",
  "Not an accounting change",
]);

const CORRECTION_ACCOUNTS = [
  "Accumulated depreciation",
  "Deferred tax asset",
  "Depreciation expense",
  "Income tax expense",
  "Income taxes payable",
  "Inventory",
  "Land",
  "Repairs and maintenance expense",
  "Retained earnings",
];

const accountingChanges: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00066",
  title: "Accounting changes: classifying changes, restating for FIFO and a land error, and a new depreciation method",
  blueprint: "III-A",
  skill: "Analysis",
  reference: "/far/special-topics-and-transactions/accounting-changes-and-error-corrections",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "memo",
      "Memo from Controller",
      fields(
        ["To:", "Financial reporting manager"],
        ["From:", "Controller, Ivyridge Glassworks Inc."],
        ["Date:", "January 19, Year 4"],
        ["Subject:", "Changes and corrections for the Year 3 statements"],
      ),
      p(
        "The Year 3 financial statements will present Year 3 and Year 2. Please classify the six matters below and give me the restated Year 2 amounts. The income tax rate is 25% for every year involved, and every retrospective adjustment is made net of tax.",
      ),
      ol(
        "**Inventory.** Effective January 1, Year 3, we changed from LIFO to FIFO. Our auditors agree that FIFO is preferable for us, and we have the FIFO cost of inventory at every year-end (see the data exhibit).",
        "**Forming machines.** Effective January 1, Year 3, we changed from straight-line to units-of-production depreciation for our glass-forming machines, because their wear now follows output.",
        "**Warehouse.** An engineering study in Year 3 found that our warehouse will last 25 years in total, not the 30 years we estimated when we built it. We depreciate it over the shorter life beginning in Year 3.",
        "**Land.** In September, Year 3, we found that a $96,000 parcel of land bought on March 10, Year 2, was charged to repairs and maintenance expense, and deducted the same way on our Year 2 income tax return. We will file an amended Year 2 return and pay the additional tax.",
        "**Fulbrook Sand Co.** Ivyridge and Fulbrook are owned by the Hallowell family. Beginning with Year 3, at our lender's request, we will issue combined financial statements of the two companies in place of Ivyridge's statements alone.",
        "**Extended warranties.** In Year 3 we began selling two-year extended warranties on our display cases, our first service contracts. We recognize the revenue over each warranty's coverage period.",
      ),
    ),
    exhibit(
      "data",
      "Inventory and Machine Data",
      p("**Ivyridge Glassworks Inc.**\n**Ending inventory under each cost flow method**"),
      table(
        ["Date", "LIFO ($)", "FIFO ($)"],
        [
          ["December 31, Year 1", "640,000", "720,000"],
          ["December 31, Year 2", "700,000", "812,000"],
          ["December 31, Year 3", "765,000", "890,000"],
        ],
        { widths: [null, 170, 170], align: ["left", "right", "right"] },
      ),
      p("Cost was below net realizable value at every date shown under both methods."),
      p("**Glass-forming machines, fixed asset record**"),
      table(
        null,
        [
          ["Placed in service", "January 1, Year 1"],
          ["Cost", "$1,800,000"],
          ["Estimated salvage value (unchanged)", "$200,000"],
          ["Straight-line life used through Year 2", "10 years"],
          ["Accumulated depreciation, December 31, Year 2", "$320,000"],
          ["Estimated remaining output at January 1, Year 3", "1,280,000 units"],
          ["Output in Year 3", "200,000 units"],
        ],
        { widths: [330, null] },
      ),
      p("For income taxes, the machines are depreciated under MACRS, which the change does not affect."),
    ),
    exhibit(
      "reported",
      "Year 2 Amounts as Reported",
      p("**Ivyridge Glassworks Inc.**\n**Statement of retained earnings, as previously reported**\n**Year Ended December 31, Year 2**"),
      table(
        null,
        [
          ["Retained earnings, January 1, Year 2", "$3,920,000"],
          ["Net income", "1,240,000"],
          ["Dividends declared", "(300,000)"],
          ["Retained earnings, December 31, Year 2", "$4,860,000"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
      p("The Year 2 statements were issued in March, Year 3."),
    ),
  ],
  body: [
    p(
      "Ivyridge Glassworks Inc., a nonissuer, makes glass display cases and reports on the calendar year. You are its financial reporting manager, preparing the Year 3 financial statements, which present Year 3 and Year 2 comparatively. The books for Year 3 are still open.",
    ),
    p(
      "**Part 1.** Using the memo from the controller, select in column B how each matter in column A is classified under ASC 250, *Accounting Changes and Error Corrections*. " +
        ANY_TIMES,
    ),
    grid("classification", [380, 440], [
      [head("Matter"), head("Classification")],
      [
        cell("1. The change from LIFO to FIFO"),
        changeKind(
          "Change in accounting principle",
          "Moving from one generally accepted inventory method to another, preferable one is a change in principle, applied retrospectively. FIFO data exist for every year, so retrospective application is practicable; only a change to LIFO is normally applied prospectively.",
        ),
      ],
      [
        cell("2. The change to units-of-production depreciation"),
        changeKind(
          "Change in estimate effected by a change in principle",
          "A change in depreciation method reflects a new judgment about how the machines' benefits are consumed, so ASC 250 treats it as a change in estimate effected by a change in principle. It is applied prospectively, from January 1, Year 3.",
        ),
      ],
      [
        cell("3. The shorter life of the warehouse"),
        changeKind(
          "Change in accounting estimate",
          "The 30-year life was a good-faith estimate; the engineering study is new information. A revised useful life is a change in estimate, applied in Year 3 and later with no restatement.",
        ),
      ],
      [
        cell("4. The land charged to repairs and maintenance expense"),
        changeKind(
          "Correction of an error",
          "Expensing the cost of land misapplied GAAP using facts available at the time, so it is an error. The Year 2 statements are restated, and the correction is a prior period adjustment.",
        ),
      ],
      [
        cell("5. Combined statements of Ivyridge and Fulbrook Sand Co."),
        changeKind(
          "Change in reporting entity",
          "Presenting combined statements of commonly owned companies in place of one company's statements changes the reporting entity. The Year 2 column is restated as if the combined entity had always reported.",
        ),
      ],
      [
        cell("6. Revenue recognition for the new extended warranties"),
        changeKind(
          "Not an accounting change",
          "Adopting a principle for transactions that did not occur before is not a change in principle. The warranties are Ivyridge's first service contracts, so there is nothing to change from and nothing to restate.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Using the exhibits, enter in column B each amount for the Year 3 financial statements. Enter whole numbers.",
    ),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Retained earnings at January 1, Year 2, as restated"),
        num(
          3980000,
          "The earliest period presented is Year 2, so its opening balance absorbs the effect of FIFO on all earlier years: at December 31, Year 1, FIFO exceeds LIFO by $720,000 - $640,000 = $80,000, or $80,000 × (1 - 0.25) = $60,000 after tax. $3,920,000 + $60,000 = $3,980,000. The land error arose in Year 2, so it does not affect the opening balance.",
        ),
      ],
      [
        cell("Net income for Year 2, as restated"),
        num(
          1336000,
          "FIFO: the excess over LIFO grew from $80,000 to $112,000, so Year 2 cost of goods sold falls by $32,000 and net income rises by $32,000 × 0.75 = $24,000. Land: $96,000 of repairs expense is removed, and with the extra tax, net income rises by $96,000 × 0.75 = $72,000. $1,240,000 + $24,000 + $72,000 = $1,336,000.",
        ),
      ],
      [
        cell("Retained earnings at December 31, Year 2, as restated"),
        num(
          5016000,
          "$3,980,000 + $1,336,000 - $300,000 of dividends = $5,016,000. As a check, the reported $4,860,000 plus the FIFO effect through Year 2 ($112,000 × 0.75 = $84,000) plus the land correction ($72,000) is also $5,016,000.",
        ),
      ],
      [
        cell("Depreciation of the glass-forming machines for Year 3"),
        num(
          200000,
          "The change is prospective. Book value at January 1, Year 3, is $1,800,000 - $320,000 = $1,480,000. Units-of-production over the remaining output: ($1,480,000 - $200,000) ÷ 1,280,000 units = $1.00 a unit, × 200,000 units = $200,000. Continuing straight-line would give $160,000.",
        ),
      ],
    ]),
    p("**Part 3.** Prepare the journal entry, dated September 30, Year 3, that corrects the land error. Ivyridge has not yet filed its amended Year 2 return."),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    journal(
      "land",
      CORRECTION_ACCOUNTS,
      [dr("Land", 96000), cr("Income taxes payable", 24000), cr("Retained earnings", 72000)],
      [
        "Land is not depreciated, so the whole $96,000 is restored to the land account, and the error never counterbalances.",
        "The Year 2 return also deducted the $96,000, so Ivyridge owes $96,000 × 25% = $24,000 of additional tax, a current liability. Year 2 is closed, so the after-tax effect, $96,000 - $24,000 = $72,000, is credited directly to retained earnings as a prior period adjustment, not to Year 3 income.",
      ],
    ),
  ],
};

/* ---- TBS-FAR-00067: contingencies, review of a draft note --------------- */

const CONTINGENCY_ACCOUNTS = [
  "Allowance for credit losses",
  "Cash",
  "Deferred gain on litigation",
  "Estimated litigation and claims liability",
  "Gain on litigation",
  "Guarantee expense",
  "Guarantee liability",
  "Litigation and claims expense",
  "Litigation receivable",
  "Retained earnings",
];

const contingenciesNote: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00067",
  title: "Contingencies: review of a draft note with a range, an inestimable fine, a jury award and a common-control guarantee",
  blueprint: "III-B",
  skill: "Analysis",
  reference: "/far/liabilities/contingencies-and-commitments",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "counsel",
      "Letter from Counsel",
      p("**Brockett & Ainsley LLP**\nAttorneys at Law"),
      fields(
        ["Date:", "March 9, Year 3"],
        ["To:", "Audit committee, Loxley Coatings Inc."],
        ["Re:", "Litigation, claims and assessments, December 31, Year 2, through the date of this letter"],
      ),
      ol(
        "**Kessock Marine Inc. v. Loxley Coatings Inc.** Kessock, a shipyard, sued in August, Year 2, claiming that a Loxley hull coating applied in Year 1 failed, and seeks $2,500,000. In our opinion an unfavorable outcome is probable. We estimate the loss at $400,000 to $900,000, and no amount within that range is a better estimate than any other.",
        "**State Department of Environmental Quality.** In November, Year 2, the Department notified the Company that wastewater discharges from its Glenmire plant in Year 2 exceeded its permit. Fines are probable. The Department has not finished its review, and we cannot estimate the amount of the fines until it does, which we expect late in Year 3.",
        "**Ollinger v. Loxley Coatings Inc.** A sales manager dismissed in October, Year 2, sued in January, Year 3, alleging wrongful termination. An unfavorable outcome is reasonably possible but not probable. If it is unfavorable, we estimate the loss at $100,000 to $250,000.",
        "**Loxley Coatings Inc. v. Torrance Mills Co.** On February 17, Year 3, a jury found that Torrance infringed the Company's patent and awarded the Company $600,000. Torrance has appealed. We believe the appeal is unlikely to succeed, but no amount will be paid while it is pending.",
      ),
      p(
        "Management has told us of one unasserted possible claim, described in its memo, which it considers not probable of assertion. We concur.",
      ),
    ),
    exhibit(
      "management",
      "Management Memo and Guarantee",
      fields(
        ["To:", "Assistant controller"],
        ["From:", "Controller"],
        ["Date:", "March 10, Year 3"],
        ["Subject:", "Other matters for Note 12"],
      ),
      ul(
        "**Primer batch.** In December, Year 2, we found that one batch of primer sold in Year 2 may not meet a customer's specification. The customer used it only on interior storage racks, no claim has been made, and we and counsel consider it not probable that one will be.",
        "**Marrow Lane guarantee.** On June 1, Year 2, we guaranteed a $2,000,000 five-year bank loan of Marrow Lane Resins LLC. Marrow Lane and Loxley are both controlled by Vera Corrigal, our majority shareholder; Loxley holds no interest in Marrow Lane. We charged no fee. A bank would have charged $40,000 for the same guarantee. Marrow Lane pledged equipment appraised at $600,000 to us as collateral. Default is remote.",
      ),
    ),
    exhibit(
      "entries",
      "Year-End Entries Recorded",
      p("**Loxley Coatings Inc.**\n**Entries recorded at December 31, Year 2, for the matters in Note 12**"),
      table(
        ["Account", "Debit ($)", "Credit ($)"],
        [
          ["Litigation and claims expense", "1,000,000", ""],
          ["Estimated litigation and claims liability", "", "1,000,000"],
          ["Kessock $650,000, Department of Environmental Quality $250,000, Ollinger $100,000", "", ""],
          ["Litigation receivable", "600,000", ""],
          ["Gain on litigation", "", "600,000"],
          ["Jury award against Torrance Mills Co.", "", ""],
          ["Guarantee expense", "40,000", ""],
          ["Guarantee liability", "", "40,000"],
          ["Marrow Lane guarantee", "", ""],
        ],
        { widths: [null, 130, 130], align: ["left", "right", "right"] },
      ),
      p(
        "The $250,000 for the Department of Environmental Quality is the fine the Department assessed another manufacturer in Year 1.",
      ),
    ),
  ],
  body: [
    p(
      "Loxley Coatings Inc., a nonissuer, makes industrial paints and coatings and reports on the calendar year. Its Year 2 financial statements will be available to be issued on March 13, Year 3, and the exhibits above reflect everything known through that date. You are the assistant controller, reviewing the draft contingencies note and the year-end entries behind it.",
    ),
    p(
      "**Part 1.** To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "note",
      rp("**Note 12. Contingencies (Draft)**"),
      rp(
        "*Kessock Marine.* The Company is the defendant in a suit brought by Kessock Marine Inc., which claims that a hull coating applied in Year 1 failed and seeks $2,500,000. Counsel believes an unfavorable outcome is probable and estimates the loss at $400,000 to $900,000, with no amount in that range a better estimate than any other. ",
        segment(
          "kessock-accrual",
          "The Company has accrued $650,000, the midpoint of that range.",
          [
            "The Company has accrued $900,000, the most conservative amount.",
            "The Company has accrued $400,000, the minimum amount in that range.",
            "No amount has been accrued because no amount is a better estimate.",
          ],
          "The Company has accrued $400,000, the minimum amount in that range.",
          "A loss that is probable and can be reasonably estimated is accrued. When no amount within the range is a better estimate than any other, the minimum is accrued: $400,000. The midpoint has no standing under ASC 450, and conservatism does not justify the maximum.",
        ),
        " ",
        segment(
          "kessock-excess",
          "It is reasonably possible that the loss will exceed the amount accrued by up to $500,000.",
          [
            "It is reasonably possible that the loss will exceed the amount accrued by up to $250,000.",
            "It is reasonably possible that the loss will exceed the amount accrued by up to $2,100,000.",
            "It is reasonably possible that the loss will exceed the amount accrued by up to $900,000.",
          ],
          "original",
          "With $400,000 accrued, the reasonably possible loss above the accrual is $900,000 - $400,000 = $500,000, so the sentence is right as written. $250,000 is the excess over the midpoint, and $2,100,000 measures from the plaintiff's demand, which is not an estimate of the loss.",
        ),
      ),
      rp(
        "*Environmental matter.* In November, Year 2, the State Department of Environmental Quality notified the Company that wastewater discharges from its Glenmire plant in Year 2 exceeded its permit, and fines are probable. ",
        segment(
          "fines",
          "The Company has accrued $250,000, the fine the Department assessed another manufacturer in Year 1.",
          [
            "No amount has been accrued because the fines cannot be reasonably estimated until the Department completes its review.",
            "Because no estimate can be made, the matter is neither accrued nor disclosed.",
            "The Company has accrued $125,000, half of the fine assessed another manufacturer in Year 1.",
          ],
          "No amount has been accrued because the fines cannot be reasonably estimated until the Department completes its review.",
          "Accrual needs both a probable loss and a reasonable estimate. Counsel cannot estimate the fines until the review ends, and another company's fine is not an estimate of this one. A probable loss that cannot be estimated is disclosed, with a statement that an estimate cannot be made, not omitted.",
        ),
      ),
      rp(
        "*Employment claim.* A former sales manager dismissed in October, Year 2, sued the Company in January, Year 3, alleging wrongful termination. ",
        segment(
          "ollinger",
          "The Company has accrued $100,000, the low end of counsel's range of $100,000 to $250,000.",
          [
            "Counsel considers a loss reasonably possible but not probable and estimates it at $100,000 to $250,000; no amount has been accrued.",
            "Because the suit was filed after year-end, it is a nonrecognized subsequent event and is disclosed in Note 15, Subsequent Events, rather than in this note.",
            "The Company has accrued $175,000, the midpoint of counsel's range of $100,000 to $250,000.",
          ],
          "Counsel considers a loss reasonably possible but not probable and estimates it at $100,000 to $250,000; no amount has been accrued.",
          "The dismissal happened in Year 2, so the condition existed at the balance sheet date, even though the suit came later. Counsel rates a loss only reasonably possible, so it is disclosed with counsel's range and not accrued.",
        ),
      ),
      rp(
        "*Patent suit.* On February 17, Year 3, a jury awarded the Company $600,000 in its patent infringement suit against Torrance Mills Co. ",
        segment(
          "torrance",
          "The Company recorded a receivable and a gain of $600,000 in Year 2.",
          [
            "The Company recorded a receivable of $600,000 in Year 2 and will defer the gain until the award is collected.",
            "Torrance has appealed, and the Company will recognize the award only when it is realized.",
            "The Company recorded a receivable and a gain of $300,000 in Year 2 to reflect the risk of the appeal.",
          ],
          "Torrance has appealed, and the Company will recognize the award only when it is realized.",
          "A gain contingency is not recognized before it is realized. A verdict under appeal is not realized, however confident counsel is, and the verdict came after year-end in any case. The note may describe the award, without overstating the chance of collecting it.",
        ),
      ),
      rp(
        segment(
          "primer",
          "*Primer batch.* In December, Year 2, the Company found that a batch of primer sold in Year 2 may not meet a customer's specification. No claim has been asserted, and the Company considers it not probable that one will be.",
          [
            "*Primer batch.* In December, Year 2, the Company found that a batch of primer sold in Year 2 may not meet a customer's specification, and it has accrued the cost of replacing the batch.",
            "*Primer batch.* In December, Year 2, the Company found that a batch of primer sold in Year 2 may not meet a customer's specification. A claim is reasonably possible, and the loss cannot be estimated.",
          ],
          "delete",
          "For an unasserted claim the first question is whether assertion is probable. Management and counsel agree it is not, so the matter is neither accrued nor disclosed, and the paragraph comes out of the note. Disclosing it could invite the claim.",
        ),
      ),
      rp(
        "*Guarantee.* On June 1, Year 2, the Company guaranteed a $2,000,000 five-year bank loan of Marrow Lane Resins LLC, which, like the Company, is controlled by the Company's majority shareholder. ",
        segment(
          "marrow-recognition",
          "The Company recognized a guarantee liability of $40,000, the fee a bank would have charged, and charged it to expense.",
          [
            "Because the guarantee is between entities under common control, no liability has been recognized for it.",
            "Because a default is remote, the guarantee is not recognized, and no further disclosure of it is required.",
            "The Company recognized a guarantee liability of $2,000,000, the principal of the loan it has guaranteed.",
          ],
          "Because the guarantee is between entities under common control, no liability has been recognized for it.",
          "ASC 460 normally requires a liability at inception for the fair value of a guarantee, but guarantees between entities under common control are excepted from that recognition, though not from disclosure. Remoteness does not remove the disclosure of a guarantee of another's debt.",
        ),
        " ",
        segment(
          "marrow-maximum",
          "The maximum potential amount of future payments under the guarantee is $2,000,000.",
          [
            "The maximum potential amount of future payments under the guarantee is $1,400,000, net of the collateral.",
            "The maximum potential amount of future payments under the guarantee is $40,000.",
          ],
          "original",
          "The maximum potential amount is disclosed undiscounted and without reduction for possible recoveries, so the $600,000 of pledged equipment is described separately rather than deducted. The sentence is right as written.",
        ),
        " Marrow Lane has pledged equipment appraised at $600,000 to the Company as collateral.",
      ),
    ),
    p("**Part 2.** Prepare the journal entries, dated December 31, Year 2, that correct the entries recorded for the matters below. The books for Year 2 are still open."),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p("**1.** The accrual for the Kessock, Department of Environmental Quality and Ollinger matters."),
    journal(
      "accruals",
      CONTINGENCY_ACCOUNTS,
      [dr("Estimated litigation and claims liability", 600000), cr("Litigation and claims expense", 600000)],
      [
        "The correct accrual is $400,000 for Kessock and nothing for the fines (not estimable) or for Ollinger (only reasonably possible). The entry recorded $1,000,000.",
        "$1,000,000 - $400,000 = $600,000 is reversed: $250,000 for Kessock, $250,000 for the fines and $100,000 for Ollinger.",
      ],
    ),
    p("**2.** The jury award against Torrance Mills Co."),
    journal(
      "award",
      CONTINGENCY_ACCOUNTS,
      [dr("Gain on litigation", 600000), cr("Litigation receivable", 600000)],
      [
        "The award is a gain contingency that will not be realized while the appeal is pending, so no receivable or gain may be reported at December 31, Year 2.",
        "The entry reverses the $600,000 recorded. Deferring the gain would still report a receivable that is not yet Loxley's to collect.",
      ],
    ),
  ],
};

/* ---- TBS-FAR-00068: NFP contributions, services and gifts in kind ------- */

const contribTreatment = picker([
  "Contribution revenue when received or promised",
  "Contribution revenue as the barrier is overcome",
  "Revenue only as the gift is spent on the program",
  "Refundable advance until the barrier is overcome",
  "Liability to the specified beneficiary",
  "Not recognized; disclosed as a conditional promise",
  "Not recognized as revenue or as an asset",
]);

const nfpContributions: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00068",
  title: "NFP contributions: matching grants, pledge discounts, variance power, contributed services and gifts in kind",
  blueprint: "III-C",
  skill: "Application",
  reference: "/far/specialized-reporting/not-for-profit-accounting",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "gifts",
      "Gift and Grant Summary",
      p("**Sorrelwood Community Health Center**\n**Gifts and grants, year ended December 31, Year 2**"),
      ol(
        "**Abbotsley Foundation (letter dated March 1, Year 2).** The Foundation will match, dollar for dollar, gifts from new donors that Sorrelwood receives for its dental clinic expansion from March 1, Year 2, through February 28, Year 3, up to $250,000. The Foundation pays each match within 30 days after Sorrelwood's quarterly report and is released from any amount not matched by February 28, Year 3. New-donor gifts for the expansion through December 31, Year 2: $180,000. The Foundation paid $120,000 for the first three quarters; Sorrelwood reported the fourth quarter on January 8, Year 3. Construction begins in April, Year 3.",
        "**Brantwood Trust (letter dated February 1, Year 2).** A gift of $90,000 \"to fund Sorrelwood's diabetes education program,\" paid February 10, Year 2. The letter states no other terms. Program costs paid from the gift in Year 2: $55,000.",
        "**Fairleigh Hospital Auxiliary (letter dated October 15, Year 2).** The Auxiliary will give $50,000 toward a mobile screening van if Sorrelwood obtains a state license to operate mobile clinics by June 30, Year 3. If it does not, the Auxiliary is released from its promise. Sorrelwood applied in November, Year 2. Nothing has been paid.",
        "**Neighbors Fund.** In Year 2, donors gave $40,000 through Sorrelwood's Neighbors Fund and named Harlowe Street Free Clinic, an unaffiliated not-for-profit, to receive it. The gift form each donor signs states that Sorrelwood may redirect any gift to another organization or program at its sole discretion. Sorrelwood paid $30,000 of it to Harlowe Street in Year 2.",
        "**Ostberg family.** On December 20, Year 2, the Ostbergs gave Sorrelwood $15,000 in cash \"to be passed to Harlowe Street Free Clinic for its mobile van program.\" The Ostbergs did not give Sorrelwood the power to redirect the gift, and the two clinics are not financially interrelated. Sorrelwood will pay it in January, Year 3.",
        "**Dorrance family pledge.** On December 31, Year 1, the Dorrances unconditionally pledged $75,000 a year for general operations, payable each December 31 of Year 2 through Year 5. Sorrelwood expects to collect every installment, recorded the pledge at its present value, $259,883, using a 6% discount rate and the interest method, and collected the first $75,000 on December 31, Year 2. The Dorrances also serve on Sorrelwood's board.",
      ),
      p("Present value of $1 at 6%: 1 period, 0.943396; 2 periods, 0.889996; 3 periods, 0.839619; 4 periods, 0.792094."),
    ),
    exhibit(
      "in-kind",
      "Donated Services and Goods",
      p("**Sorrelwood Community Health Center**\n**Donated services and goods, Year 2**"),
      table(
        ["Donor and description", "Quantity", "Value"],
        [
          [
            "Licensed dentists staffed the dental clinic two evenings a week. Without them, Sorrelwood would hire contract dentists.",
            "320 hours",
            "$140 an hour, the rate Sorrelwood pays contract dentists",
          ],
          [
            "A marketing executive designed Sorrelwood's annual appeal. Sorrelwood has never paid for marketing and would not have hired anyone to do this work.",
            "50 hours",
            "$200 an hour, her normal billing rate",
          ],
          [
            "Volunteers greeted patients and helped them complete intake forms.",
            "1,500 hours",
            "$16 an hour, the rate in Sorrelwood's volunteer report",
          ],
          [
            "Tuckett Medical Properties let Sorrelwood use a satellite clinic building without charge, month to month. Either party may end the arrangement on 30 days' notice.",
            "12 months",
            "$4,000 a month, the fair rental value of the building",
          ],
          [
            "Wickersham Surgical Products Inc. donated gloves, gauze and sterilization supplies, all used in Year 2.",
            "1 shipment",
            "$26,000 at Wickersham's current wholesale prices; Wickersham's cost was $9,000",
          ],
        ],
        { widths: [null, 110, 230] },
      ),
      p("No donor of goods or services placed any restriction on them."),
    ),
  ],
  body: [
    p(
      "Sorrelwood Community Health Center is a nongovernmental not-for-profit entity that runs medical and dental clinics for uninsured patients and reports on the calendar year. You are a senior accountant, reviewing Sorrelwood's contributions before the Year 2 books are closed.",
    ),
    p(
      "**Part 1.** For each item in column A, select from the option list in column B how Sorrelwood should account for it in its Year 2 financial statements. " +
        ANY_TIMES,
    ),
    grid("treatment", [470, 350], [
      [head("Item"), head("Accounting treatment")],
      [
        cell("1. The Abbotsley Foundation's matching promise"),
        contribTreatment(
          "Contribution revenue as the barrier is overcome",
          "The promise has a measurable barrier, matching new-donor gifts, and a right of release for any amount not matched, so it is conditional. Each dollar of new-donor gifts overcomes the barrier for one dollar of the Foundation's promise, so revenue is recognized as the gifts come in, not when the Foundation pays.",
        ),
      ],
      [
        cell("2. The Brantwood Trust gift"),
        contribTreatment(
          "Contribution revenue when received or promised",
          "Limiting a gift to one program is a donor restriction, not a barrier, and the letter has no right of return. The gift is an unconditional contribution with donor restrictions when received. Spending on the program releases the restriction; it does not create the revenue.",
        ),
      ],
      [
        cell("3. The Fairleigh Hospital Auxiliary promise"),
        contribTreatment(
          "Not recognized; disclosed as a conditional promise",
          "Obtaining the license is a barrier, and the Auxiliary is released if it is not obtained, so the promise is conditional. Nothing has been overcome or paid at December 31, Year 2, so nothing is recognized, and the $50,000 is disclosed as a conditional promise.",
        ),
      ],
      [
        cell("4. The Neighbors Fund gifts"),
        contribTreatment(
          "Contribution revenue when received or promised",
          "Each donor explicitly granted Sorrelwood variance power, the unilateral power to redirect the gift. A recipient with variance power recognizes the gift as its own contribution revenue, and its payments to Harlowe Street are grant expenses.",
        ),
      ],
      [
        cell("5. The Ostberg family gift"),
        contribTreatment(
          "Liability to the specified beneficiary",
          "The Ostbergs named the beneficiary and gave no variance power, and the two clinics are not financially interrelated. Sorrelwood is an agent: it records the cash and a liability to Harlowe Street. The contribution is Harlowe Street's.",
        ),
      ],
      [
        cell("6. The marketing executive's services"),
        contribTreatment(
          "Not recognized as revenue or as an asset",
          "Contributed services are recognized only if they create or enhance a nonfinancial asset, or require specialized skills, are provided by people with those skills, and would typically need to be purchased if not donated. Sorrelwood would not have bought the work, so the third test fails.",
        ),
      ],
    ]),
    p("**Part 2.** Using the exhibits, enter in column B each amount for Sorrelwood's Year 2 financial statements. Enter whole numbers. If the amount is zero, enter 0."),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("1. Contribution revenue from the Abbotsley Foundation"),
        num(
          180000,
          "New-donor gifts of $180,000, below the $250,000 cap, have overcome the barrier for $180,000 of the promise. The unmatched $250,000 - $180,000 = $70,000 is still conditional and is not recognized. Revenue does not wait for the Foundation's payments of $120,000.",
        ),
      ],
      [
        cell("2. Contribution receivable from the Abbotsley Foundation at December 31, Year 2"),
        num(
          60000,
          "$180,000 recognized - $120,000 paid = $60,000, the fourth-quarter match. It is due within 30 days of the January 8 report, so it is not discounted.",
        ),
      ],
      [
        cell("3. Net assets released from restrictions for the Brantwood Trust gift"),
        num(
          55000,
          "The $90,000 was contribution revenue with donor restrictions when received. Spending $55,000 on the diabetes education program meets the purpose restriction for that amount, which is reclassified to net assets without donor restrictions; $35,000 stays restricted.",
        ),
      ],
      [
        cell("4. Contribution revenue from accreting the discount on the Dorrance pledge"),
        num(
          15593,
          "Interest method: $259,883 × 6% = $15,593 for Year 2. The discount on a promise to give is accreted as contribution revenue, not interest income. Applying 6% to the $300,000 face amount, $18,000, overstates it.",
        ),
      ],
      [
        cell("5. Dorrance contribution receivable, net of the discount, at December 31, Year 2"),
        num(
          200476,
          "$259,883 + $15,593 - $75,000 collected = $200,476. As a check, three payments of $75,000 remain, due in one, two and three years: $75,000 × (0.943396 + 0.889996 + 0.839619) = $200,476.",
        ),
      ],
      [
        cell("6. Contributed services recognized as revenue"),
        num(
          44800,
          "Only the dentists' services qualify: specialized skills, provided by licensed dentists, that Sorrelwood would otherwise buy. 320 × $140 = $44,800. The marketing work ($10,000) would not have been purchased, and the greeters ($24,000) need no specialized skills, so neither is recognized.",
        ),
      ],
      [
        cell("7. Total reported in the statement of activities on the line for contributed nonfinancial assets"),
        num(
          118800,
          "Nonfinancial assets include services and the use of facilities. Dentists $44,800 + use of the building 12 × $4,000 = $48,000 + supplies at fair value $26,000 = $118,800. Wickersham's $9,000 cost is not fair value, and unrecognized services are excluded.",
        ),
      ],
    ]),
    p("**Part 3.** Select the best answer to each question."),
    grid("presentation", [470, 350], [
      [head("Question"), head("Answer")],
      [
        cell("1. In the Year 2 statement of activities, the $15,593 of discount accretion on the Dorrance pledge is reported as"),
        pick(
          [
            "Contribution revenue, without donor restrictions",
            "Contribution revenue, with donor restrictions",
            "Interest income, without donor restrictions",
            "Investment return, net, with donor restrictions",
          ],
          "Contribution revenue, with donor restrictions",
          "Accretion is contribution revenue in the class of the original promise. The remaining installments are due in later years, so the pledge carries an implied time restriction even though it supports general operations, and the accretion is with donor restrictions.",
        ),
      ],
      [
        cell("2. Sorrelwood's contributed nonfinancial assets are presented in the statement of activities"),
        pick(
          [
            "Only in the notes, because no cash was received for them",
            "Netted against the expenses in which the donated goods and services were used",
            "Combined with contributions of cash, with the in-kind amount disclosed in the notes",
            "On their own line, apart from contributions of cash and other financial assets",
          ],
          "On their own line, apart from contributions of cash and other financial assets",
          "ASU 2020-07 requires contributed nonfinancial assets to be presented as a separate line item in the statement of activities, apart from contributions of cash and other financial assets, and disaggregated by category in the notes. The use of the building and the supplies are also recorded as expenses where they were used; they are not netted.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00069: fair value, markets, highest and best use, levels --- */

const fvLevel = picker(["Level 1", "Level 2", "Level 3"]);

const fairValue: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00069",
  title: "Fair value: principal and most advantageous markets, highest and best use, and the fair value hierarchy",
  blueprint: "III-E",
  skill: "Application",
  reference: "/far/special-topics-and-transactions/fair-value-measurement",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "excavators",
      "Excavator Sale Memo",
      fields(
        ["To:", "Accounting staff"],
        ["From:", "Fleet manager"],
        ["Date:", "January 6, Year 3"],
        ["Subject:", "Excavators held for sale at December 31, Year 2"],
      ),
      p(
        "On December 31, Year 2, the board committed to a plan to sell 12 of our model 330 crawler excavators, and they met every held-for-sale criterion on that date. After Year 2 depreciation, each has a carrying amount of $195,000. We have access to the three markets below. Most of the used equipment we have sold, and most of the trading in used model 330s in our region, has gone through the Kendal Auction House.",
      ),
      table(
        ["Per excavator", "Kendal Auction House ($)", "Ironbid online marketplace ($)", "Westmarch Export Brokers ($)"],
        [
          ["Price a buyer would pay", "210,000", "218,000", "226,000"],
          ["Commission and other transaction costs", "16,000", "25,000", "14,000"],
          ["Cost to transport the excavator to the market", "6,000", "3,000", "18,000"],
        ],
        { widths: [null, 150, 150, 150], align: ["left", "right", "right", "right"] },
      ),
      p("We insure each excavator for $240,000, its replacement cost new."),
    ),
    exhibit(
      "acquisition",
      "Pellow Acquisition Notes",
      p("**Tarragon Earthworks Inc.**\n**Valuation notes, acquisition of Pellow Tunneling Co. on December 31, Year 2**"),
      ul(
        "**Micro-tunneling rig.** Used rigs of this type trade rarely, and no market has the greatest volume or level of activity for them. Tarragon could sell the rig through Steelyard Equipment Dealers, at a price of $1,450,000 with transaction costs of $60,000 and transport costs of $40,000, or at the Gravesend Machinery Auction overseas, at a price of $1,520,000 with transaction costs of $95,000 and transport costs of $85,000. Pellow paid $2,100,000 for the rig in Year 0.",
        "**Pellow's yard.** The land is zoned for industrial use. As an equipment yard, its current use, market participants would pay $2,600,000 for it. As a cleared site for a logistics warehouse, a use the zoning permits, they would pay $3,150,000, and demolishing the sheds and grading the site would cost $260,000. A developer would pay $3,900,000 for the land as a residential subdivision, but the zoning prohibits housing, and in Year 2 the city council rejected a request to rezone it. Market participants do not expect the zoning to change. Tarragon plans to keep using the land as an equipment yard.",
        "**Contingent consideration.** Tarragon will pay Pellow's former owners up to $1,000,000 more if Pellow's Year 3 revenue exceeds a target. The liability is measured with a probability-weighted model based on Tarragon's own revenue forecasts for Pellow.",
      ),
    ),
    exhibit(
      "investments",
      "Other Fair Value Measurements",
      p("**Tarragon Earthworks Inc.**\n**Items measured at fair value on a recurring basis, December 31, Year 2**"),
      table(
        ["Item", "Valuation method"],
        [
          ["Shares of Skelmore Mining Corp.", "Closing price on the New York Stock Exchange on December 31, Year 2"],
          ["Units of a money market fund", "The net asset value per unit that the fund publishes daily and at which Tarragon can redeem units that day"],
          [
            "Corporate bonds of Dunholt Freight Inc.",
            "The bonds did not trade in December. A pricing service values them from quoted prices of actively traded bonds with similar credit ratings and maturities.",
          ],
          ["Interest rate swap", "A discounted cash flow model using the SOFR swap curve, which is observable for the full term of the swap"],
        ],
        { widths: [220, null] },
      ),
    ),
  ],
  body: [
    p(
      "Tarragon Earthworks Inc. is a civil engineering contractor that reports on the calendar year. You are a senior accountant, working on the fair value measurements for its Year 2 financial statements.",
    ),
    p("**Part 1.** For each question in column A, select the best answer from the option list in column B."),
    grid("markets", [420, 400], [
      [head("Question"), head("Answer")],
      [
        cell("1. Which market's prices are used to measure the fair value of the excavators?"),
        pick(
          [
            "Kendal Auction House, the principal market for used model 330s",
            "Ironbid, the highest price after deducting transport costs",
            "Westmarch, the most advantageous market after all costs",
            "Whichever market Tarragon chooses, if it is used consistently",
          ],
          "Kendal Auction House, the principal market for used model 330s",
          "When an asset has a principal market, the market with the greatest volume and level of activity for it, fair value is measured in that market, even if another market would give a better price. Kendal is that market for used model 330s. The most advantageous market is used only when there is no principal market.",
        ),
      ],
      [
        cell("2. Which market's prices are used to measure the fair value of the micro-tunneling rig?"),
        pick(
          [
            "Gravesend, the highest price before any costs",
            "Steelyard, the most advantageous market after all costs",
            "Gravesend, the highest price after deducting transport costs",
            "Either market, at the average of the two prices",
          ],
          "Steelyard, the most advantageous market after all costs",
          "With no principal market, fair value is measured in the most advantageous market, the one that maximizes the amount received after both transaction and transport costs. Steelyard: $1,450,000 - $60,000 - $40,000 = $1,350,000. Gravesend: $1,520,000 - $95,000 - $85,000 = $1,340,000. Steelyard wins, although Gravesend's price after transport costs alone is higher.",
        ),
      ],
      [
        cell("3. What is the highest and best use of Pellow's yard?"),
        pick(
          [
            "An equipment yard, its current use and Tarragon's intended use",
            "A residential subdivision, the use with the highest price",
            "A cleared site for a logistics warehouse, after demolition and grading",
          ],
          "A cleared site for a logistics warehouse, after demolition and grading",
          "Highest and best use is the use by market participants that is physically possible, legally permissible and financially feasible and that maximizes value. Housing is not legally permissible, and market participants do not expect rezoning. The warehouse site, $3,150,000 - $260,000 = $2,890,000, beats the current use at $2,600,000. Tarragon's own plans do not matter.",
        ),
      ],
    ]),
    p("**Part 2.** Using the exhibits, enter in column B each amount. Enter whole numbers."),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("1. Fair value of one excavator at December 31, Year 2"),
        num(
          204000,
          "Price in the principal market less the cost to transport the excavator there: $210,000 - $6,000 = $204,000. Transport costs change the asset's location, a characteristic of the asset, so they are deducted. Transaction costs are not part of fair value.",
        ),
      ],
      [
        cell("2. Carrying amount of the 12 excavators after they are classified as held for sale"),
        num(
          2256000,
          "Assets held for sale are measured at the lower of carrying amount and fair value less costs to sell. Fair value less the $16,000 commission is $204,000 - $16,000 = $188,000, below the $195,000 carrying amount. 12 × $188,000 = $2,256,000. Transport is already in fair value, so it is not deducted again.",
        ),
      ],
      [
        cell("3. Loss recognized on classifying the excavators as held for sale"),
        num(84000, "($195,000 - $188,000) × 12 = $84,000. The $240,000 insured replacement cost is an entry price and plays no part."),
      ],
      [
        cell("4. Fair value of the micro-tunneling rig in the acquisition"),
        num(
          1410000,
          "The market is chosen after all costs, but fair value is the price in that market less transport costs only: $1,450,000 - $40,000 = $1,410,000. Deducting the transaction costs too, $1,350,000, confuses the test for the market with the measurement. Pellow's $2,100,000 cost is irrelevant.",
        ),
      ],
      [
        cell("5. Fair value of Pellow's yard in the acquisition"),
        num(
          2890000,
          "At its highest and best use as a cleared warehouse site: $3,150,000 - $260,000 of demolition and grading = $2,890,000. The $3,900,000 residential price assumes a use the zoning prohibits.",
        ),
      ],
    ]),
    p(
      "**Part 3.** For each measurement in column A, select from the option list in column B the level of the fair value hierarchy in which it is categorized. " +
        ANY_TIMES,
    ),
    grid("levels", [560, 260], [
      [head("Measurement"), head("Level")],
      [
        cell("1. Shares of Skelmore Mining Corp."),
        fvLevel("Level 1", "An unadjusted quoted price in an active market for the identical asset, at the measurement date, is a Level 1 input."),
      ],
      [
        cell("2. Units of the money market fund"),
        fvLevel(
          "Level 1",
          "The fund publishes its net asset value daily, and Tarragon can redeem at that value the same day. That is a quoted price at which transactions occur for the identical units, so the measurement is Level 1.",
        ),
      ],
      [
        cell("3. Corporate bonds of Dunholt Freight Inc."),
        fvLevel(
          "Level 2",
          "The bonds themselves did not trade, so there is no quoted price for the identical asset. Quoted prices for similar bonds in active markets are observable Level 2 inputs.",
        ),
      ],
      [
        cell("4. Interest rate swap"),
        fvLevel(
          "Level 2",
          "A model whose significant inputs, here the SOFR swap curve, are observable for substantially the full term gives a Level 2 measurement. Using a model does not by itself make the measurement Level 3.",
        ),
      ],
      [
        cell("5. Contingent consideration liability for the Pellow acquisition"),
        fvLevel(
          "Level 3",
          "The significant input is Tarragon's own forecast of Pellow's revenue, which no market participant can observe. Unobservable significant inputs make the measurement Level 3.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00070: subsequent events for an SEC filer ------------------ */

const eventTreatment = picker([
  "Recognized: adjust Year 2 amounts",
  "Recognized as a correction of a Year 2 error",
  "Nonrecognized: disclose without adjusting Year 2 amounts",
  "Restate share and per-share amounts retroactively, and disclose",
  "Neither recognized nor disclosed in the Year 2 statements",
]);

const EVENT_ACCOUNTS = [
  "Accounts receivable",
  "Accrued customer rebates",
  "Additional paid-in capital",
  "Allowance for credit losses",
  "Common stock",
  "Cost of goods sold",
  "Credit loss expense",
  "Inventory",
  "Notes payable",
  "Sales revenue",
];

const subsequentEvents: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00070",
  title: "Subsequent events: an SEC filer's evaluation period, recognized and nonrecognized events, and reissued statements",
  blueprint: "III-G",
  skill: "Application",
  reference: "/far/special-topics-and-transactions/subsequent-events",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "calendar",
      "Reporting Calendar",
      p("**Vossberg Instruments Corp.**\n**Year 2 financial reporting calendar**"),
      table(
        ["Date", "Step"],
        [
          ["February 10, Year 3", "Controller completes the draft financial statements and notes"],
          ["February 24, Year 3", "Audit committee approves the financial statements; auditor's report dated"],
          ["March 2, Year 3", "Form 10-K, including the Year 2 financial statements, filed with the SEC"],
          ["May 18, Year 3", "Registration statement on Form S-3, which includes the Year 2 financial statements, filed with the SEC"],
        ],
        { widths: [170, null] },
      ),
    ),
    exhibit(
      "log",
      "Controller's Log of Events",
      p("**Vossberg Instruments Corp.**\n**Events after December 31, Year 2**"),
      table(
        ["Date", "Event"],
        [
          [
            "January 18, Year 3",
            "Vossberg cut the price of its VS-7 oscilloscope, because a competitor launched a cheaper model in November, Year 2, and sold 1,200 units at $780 each, paying a $30 commission on each. The other 800 units on hand at December 31, Year 2, are expected to sell on the same terms.",
          ],
          [
            "January 25, Year 3",
            "Northpass Supply, a distributor, sent its final report of Year 2 purchases. The volume rebate Vossberg owes Northpass on those purchases is $162,000.",
          ],
          ["February 5, Year 3", "Vossberg issued $40,000,000 of 5% senior notes due in Year 13."],
          ["February 20, Year 3", "Vossberg effected a 2-for-1 stock split. The par value per share was halved."],
          [
            "February 27, Year 3",
            "A flood destroyed the laboratory of Brennock Labs, a customer that had paid on time throughout Year 2. Brennock filed for bankruptcy on March 1. It owed Vossberg $410,000 at December 31, Year 2, and its trustee expects to pay unsecured creditors 25% of their claims.",
          ],
          ["March 9, Year 3", "Vossberg signed an agreement to acquire Sedgefield Optics Inc. for $18,000,000."],
          [
            "April 14, Year 3",
            "A court ruled against Vossberg in a patent suit that Quarrington Instruments LLC filed in Year 1 and awarded Quarrington $1,200,000. The Year 2 statements disclosed the suit as reasonably possible, with no accrual.",
          ],
        ],
        { widths: [170, null] },
      ),
    ),
    exhibit(
      "ledger",
      "Year 2 Ledger Data",
      p("**Vossberg Instruments Corp.**\n**Selected data before any adjustment for events after December 31, Year 2**"),
      table(
        ["Item", "Amount"],
        [
          ["VS-7 oscilloscopes on hand, December 31, Year 2", "2,000 units at a FIFO cost of $900 each"],
          ["Accrued customer rebates, Northpass Supply", "$140,000"],
          ["Net income for Year 2", "$8,641,500"],
          ["Common shares outstanding throughout Year 2", "3,000,000"],
          ["Income tax rate", "25%"],
          ["Closing price of Vossberg common stock, December 31, Year 2", "$31.50"],
        ],
        { widths: [null, 280] },
      ),
    ),
  ],
  body: [
    p(
      "Vossberg Instruments Corp., an SEC filer, makes electronic test equipment and reports on the calendar year. It has no preferred stock or potential common shares. You are the assistant controller completing its Year 2 financial statements. Treat every event as material.",
    ),
    p("**Part 1.** For each question in column A, select the best answer from the option list in column B."),
    grid("dates", [420, 400], [
      [head("Question"), head("Answer")],
      [
        cell("1. Through what date does Vossberg evaluate subsequent events for its Year 2 financial statements in the Form 10-K?"),
        pick(
          [
            "February 10, Year 3, when the draft statements are complete",
            "February 24, Year 3, when the statements are approved and available to be issued",
            "March 2, Year 3, when the statements are issued in the Form 10-K",
            "May 18, Year 3, when the statements are reissued",
          ],
          "March 2, Year 3, when the statements are issued in the Form 10-K",
          "An SEC filer evaluates subsequent events through the date its statements are issued, here the March 2 filing date. The available-to-be-issued date, February 24, applies only to an entity that is not an SEC filer.",
        ),
      ],
      [
        cell("2. How does Vossberg disclose the date through which it evaluated subsequent events?"),
        pick(
          [
            "It discloses the date and that it is the date the statements were issued",
            "It need not disclose the date through which it evaluated subsequent events",
            "It discloses the date and that it is the date the statements were available to be issued",
          ],
          "It need not disclose the date through which it evaluated subsequent events",
          "ASC 855 exempts SEC filers from disclosing the date through which subsequent events were evaluated. Every other entity discloses the date and whether it is the issue date or the available-to-be-issued date.",
        ),
      ],
      [
        cell("3. How do the Year 2 statements reissued in the Form S-3 treat the April 14 court ruling?"),
        pick(
          [
            "Recognized: the suit existed at year-end, so a $1,200,000 liability is accrued at December 31, Year 2",
            "Recognized as the correction of an error in the reissued Year 2 statements",
            "Neither recognized nor disclosed, because it is after the original issue date",
            "Not recognized; disclosed if needed to keep the statements from being misleading",
          ],
          "Not recognized; disclosed if needed to keep the statements from being misleading",
          "Reissued statements do not recognize events that occur between the original issue date, March 2, and the reissue date unless GAAP or a regulator requires it. The Year 2 assessment of reasonably possible was reasonable then, so the loss belongs to Year 3, not to an error correction.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each event in column A, select from the option list in column B how it is reflected in Vossberg's Year 2 financial statements in the Form 10-K. " +
        ANY_TIMES,
    ),
    grid("events", [420, 400], [
      [head("Event"), head("Treatment")],
      [
        cell("1. Sale of VS-7 oscilloscopes (January 18)"),
        eventTreatment(
          "Recognized: adjust Year 2 amounts",
          "The competitor's launch in November, Year 2, had already lowered what the units on hand could be sold for. The January sales are evidence of net realizable value at year-end, so the inventory is written down at December 31, Year 2.",
        ),
      ],
      [
        cell("2. Northpass rebate report (January 25)"),
        eventTreatment(
          "Recognized: adjust Year 2 amounts",
          "The rebate is earned on Year 2 purchases, so the obligation existed at year-end. The report fixes its amount, and the accrual and Year 2 revenue are adjusted.",
        ),
      ],
      [
        cell("3. Issue of the senior notes (February 5)"),
        eventTreatment(
          "Nonrecognized: disclose without adjusting Year 2 amounts",
          "Borrowing after year-end is a new transaction. Nothing about it existed at December 31, Year 2, so it is disclosed, not recorded in Year 2.",
        ),
      ],
      [
        cell("4. The 2-for-1 stock split (February 20)"),
        eventTreatment(
          "Restate share and per-share amounts retroactively, and disclose",
          "A stock split after year-end but before the statements are issued is the exception: shares outstanding and EPS for all periods presented are restated as if the split had occurred at the start, and the split is disclosed. No other Year 2 amount changes.",
        ),
      ],
      [
        cell("5. Brennock Labs' flood and bankruptcy (February 27)"),
        eventTreatment(
          "Nonrecognized: disclose without adjusting Year 2 amounts",
          "Brennock paid on time throughout Year 2, and its bankruptcy was caused by a flood after year-end. The receivable was not impaired at December 31, Year 2, so the event is disclosed with an estimate of the loss, $410,000 × 75% = $307,500. It falls before the March 2 issue date, so it is evaluated; for an entity using the February 24 date it would not be.",
        ),
      ],
      [
        cell("6. Agreement to acquire Sedgefield Optics Inc. (March 9)"),
        eventTreatment(
          "Neither recognized nor disclosed in the Year 2 statements",
          "The statements were issued on March 2, so an event on March 9 falls outside the evaluation period for the Form 10-K.",
        ),
      ],
    ]),
    p("**Part 3.** Enter in column B each amount for Vossberg's Year 2 financial statements in the Form 10-K, after any adjustments the events require."),
    ul("Enter dollar amounts as whole numbers.", "Enter EPS in dollars and cents, rounded to two decimal places."),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount")],
      [
        cell("1. Write-down of VS-7 inventory at December 31, Year 2 ($)"),
        num(
          300000,
          "Net realizable value is the selling price less costs to sell: $780 - $30 = $750 a unit, below the $900 cost. All 2,000 units on hand at year-end are written down: 2,000 × ($900 - $750) = $300,000. Ignoring the commission gives $240,000, and writing down only the 1,200 units sold gives $180,000.",
        ),
      ],
      [
        cell("2. Accrued customer rebates at December 31, Year 2 ($)"),
        num(162000, "The January report fixes the Year 2 rebate at $162,000, which replaces the $140,000 estimate: an increase of $22,000."),
      ],
      [
        cell("3. Basic EPS for Year 2 ($)"),
        num(
          1.4,
          "Adjustments before tax: -$300,000 - $22,000 = -$322,000, or -$322,000 × (1 - 0.25) = -$241,500 after tax. Net income: $8,641,500 - $241,500 = $8,400,000. Shares are restated for the split: 3,000,000 × 2 = 6,000,000. $8,400,000 ÷ 6,000,000 = $1.40. Without the split, EPS would be $2.80.",
          decimals(2),
        ),
      ],
    ]),
    p(
      "**Part 4.** Prepare the journal entries, dated December 31, Year 2, that the events below require. The Year 2 books are still open. Vossberg records income taxes in a separate year-end entry, so ignore income taxes in these entries.",
    ),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p("**1.** The VS-7 oscilloscopes."),
    journal(
      "inventory",
      EVENT_ACCOUNTS,
      [dr("Cost of goods sold", 300000), cr("Inventory", 300000)],
      [
        "Inventory measured at FIFO cost is carried at the lower of cost and net realizable value. The January sales show net realizable value of $750 a unit at year-end, so the 2,000 units are written down by $150 each.",
        "The $300,000 write-down is charged to cost of goods sold in Year 2 and reduces inventory directly.",
      ],
    ),
    p("**2.** The Northpass rebate."),
    journal(
      "rebate",
      EVENT_ACCOUNTS,
      [dr("Sales revenue", 22000), cr("Accrued customer rebates", 22000)],
      [
        "A volume rebate is variable consideration, so it reduces the revenue from the Year 2 sales to Northpass rather than being an expense.",
        "$162,000 - $140,000 already accrued = $22,000 more.",
      ],
    ),
    p("**3.** The amount Brennock Labs owed Vossberg at December 31, Year 2."),
    journal("brennock", EVENT_ACCOUNTS, "none", [
      "Brennock was paying on time at year-end, and the flood that caused its bankruptcy happened on February 27, Year 3. The loss arises from a condition that did not exist at December 31, Year 2.",
      "No allowance is added in Year 2. The credit loss is recognized in Year 3, and the Year 2 statements disclose the event and the estimated $307,500 loss.",
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  cashFlowDraft,
  fundSelection,
  intangibles,
  bondsAndModification,
  accruedLiabilities,
  accountingChanges,
  contingenciesNote,
  nfpContributions,
  fairValue,
  subsequentEvents,
];
