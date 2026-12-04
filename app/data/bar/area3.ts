import type { McqQuestion } from "~/exam/types";
import { choices, p, table } from "../build";

/**
 * BAR Area III: State and Local Governments (10-20% of the section). Written
 * for this project.
 */
const stmts = "/bar/governmental-financial-statements";
const items = "/bar/governmental-transactions-and-items";

export const barArea3: McqQuestion[] = [
  // III-A Format and content of the financial section of the ACFR
  {
    id: "bar-gov-wide-excludes-fiduciary",
    blueprint: "III-A-1",
    skill: "Remembering and Understanding",
    reference: `${stmts}/government-wide-financial-statements`,
    stem: [p("Which of the following is excluded from a city's government-wide financial statements?")],
    choices: choices(
      "The assets and liabilities of an internal service fund that serves the police and fire departments.",
      "The financial data of a discretely presented component unit.",
      "Infrastructure assets, such as roads and bridges, that the city owns.",
      "A pension trust fund that the city administers for its employees.",
    ),
    answer: "D",
    explanation:
      "The government-wide statements report the primary government's governmental and business-type activities and its discretely presented component units, but not fiduciary activities, because those resources cannot be used to support the government's own programs (GASB 34). Internal service funds are usually folded into governmental activities, discretely presented component units appear in their own column, and infrastructure is reported as capital assets.",
  },
  {
    id: "bar-governmental-funds-revenues",
    blueprint: "III-A-2",
    skill: "Application",
    reference: `${stmts}/governmental-funds-financial-statements`,
    stem: [
      p("The governmental funds of the City of Ashford reported the following inflows for the year:"),
      table(
        ["Property taxes", "$4,200,000"],
        ["Intergovernmental operating grants", "$600,000"],
        ["Charges for services", "$300,000"],
        ["Transfer in from the water utility (an enterprise fund)", "$150,000"],
        ["Proceeds from the sale of surplus equipment", "$50,000"],
        ["Proceeds of general obligation bonds (capital projects fund)", "$2,000,000"],
      ),
      p("What amount should Ashford report as total revenues in the statement of revenues, expenditures, and changes in fund balances for its governmental funds?"),
    ],
    choices: choices("$5,100,000", "$5,250,000", "$5,300,000", "$7,300,000"),
    answer: "A",
    explanation:
      "Revenues are taxes, intergovernmental grants and charges for services: $4,200,000 + $600,000 + $300,000 = $5,100,000. Transfers in, proceeds from sales of capital assets and long-term debt proceeds are other financing sources, reported below the excess of revenues over expenditures. Including the transfer gives $5,250,000, adding the sale proceeds gives $5,300,000, and adding the bonds gives $7,300,000.",
  },
  {
    id: "bar-proprietary-capital-financing-cash",
    blueprint: "III-A-3",
    skill: "Application",
    reference: `${stmts}/proprietary-funds-financial-statements`,
    stem: [
      p("The water utility enterprise fund of the Town of Bexley reported these cash flows for the year:"),
      table(
        ["Proceeds of revenue bonds issued to build a treatment plant", "$3,000,000"],
        ["Purchase and construction of capital assets", "$2,400,000"],
        ["Principal paid on the revenue bonds", "$500,000"],
        ["Interest paid on the revenue bonds", "$300,000"],
        ["Capital grant received from the state", "$400,000"],
        ["Operating grant received from the state", "$250,000"],
        ["Interest received on investments", "$60,000"],
        ["Transfer out to the General Fund", "$100,000"],
      ),
      p("What amount should the fund report as net cash provided (used) by capital and related financing activities?"),
    ],
    choices: choices("$(200,000)", "$200,000", "$350,000", "$500,000"),
    answer: "B",
    explanation:
      "Capital and related financing activities include capital debt proceeds, capital asset purchases, principal and interest on capital debt, and capital grants: $3,000,000 - $2,400,000 - $500,000 - $300,000 + $400,000 = $200,000. Unlike FASB, GASB puts interest on capital debt here rather than in operating activities ($500,000 if omitted). The operating grant and the transfer are noncapital financing ($350,000 if included), and interest received is investing.",
  },
  {
    id: "bar-custodial-fund-taxes-for-others",
    blueprint: "III-A-4",
    skill: "Remembering and Understanding",
    reference: `${stmts}/fiduciary-funds-financial-statements`,
    stem: [
      p("A county collects property taxes on behalf of several independent school districts and remits the taxes to them within a few weeks. The resources are not held in a trust. In which type of fund should the county report this activity?"),
    ],
    choices: choices(
      "An agency fund that reports assets and liabilities only.",
      "A private-purpose trust fund.",
      "A custodial fund.",
      "A special revenue fund.",
    ),
    answer: "C",
    explanation:
      "Under GASB 84, fiduciary activities that are not held in a trust meeting specified criteria, and are not pension, OPEB, investment or private-purpose trust arrangements, are reported in custodial funds, which present a statement of fiduciary net position and a statement of changes in fiduciary net position. GASB 84 eliminated agency funds and their assets-equal-liabilities format. The taxes belong to other governments, so a governmental fund such as a special revenue fund is not appropriate.",
  },
  {
    id: "bar-blended-component-unit",
    blueprint: "III-A-9",
    skill: "Remembering and Understanding",
    reference: `${stmts}/financial-reporting-entity`,
    stem: [
      p("A legally separate building authority is a component unit of the City of Carver. Which of the following circumstances requires the city to report the authority by blending rather than by discrete presentation?"),
    ],
    choices: choices(
      "The authority provides services entirely, or almost entirely, to the city by financing and building city facilities.",
      "The city appoints a voting majority of the authority's governing board.",
      "The authority issues its own bonds, secured solely by its own revenues.",
      "The city can impose its will on the authority, for example by approving its budget.",
    ),
    answer: "A",
    explanation:
      "Blending is required when, among other criteria, the component unit provides services entirely or almost entirely to the primary government (GASB 14 as amended by GASB 61 and 80). Appointing a voting majority and being able to impose its will establish financial accountability, which makes the authority a component unit, but such units are presented discretely unless a blending criterion is met. Debt repaid from the unit's own revenues points away from blending.",
  },

  // III-B Deriving government-wide financial statements and reconciliation requirements
  {
    id: "bar-reconcile-fund-balance-to-net-position",
    blueprint: "III-B",
    skill: "Application",
    reference: `${items}/deriving-government-wide-financial-statements`,
    stem: [
      p("The City of Dalton reports total fund balances of $8,000,000 for its governmental funds. Other information about its governmental activities at year-end:"),
      table(
        ["Capital assets, net of accumulated depreciation", "$25,000,000"],
        ["General obligation bonds payable", "$12,000,000"],
        ["Interest accrued on the bonds, not yet due", "$150,000"],
        ["Property taxes receivable not available, reported as deferred inflows in the funds", "$300,000"],
        ["Net position of internal service funds serving governmental departments", "$400,000"],
        ["Compensated absences liability, none matured", "$600,000"],
      ),
      p("What amount should Dalton report as net position of governmental activities?"),
    ],
    choices: choices("$20,350,000", "$20,550,000", "$20,950,000", "$21,550,000"),
    answer: "C",
    explanation:
      "Net position = $8,000,000 + $25,000,000 capital assets - $12,000,000 bonds - $150,000 accrued interest + $300,000 unavailable revenue (revenue under the accrual basis) + $400,000 internal service fund net position - $600,000 compensated absences = $20,950,000. Subtracting the deferred inflow instead of adding it back gives $20,350,000, omitting the internal service funds gives $20,550,000, and omitting compensated absences gives $21,550,000.",
  },
  {
    id: "bar-reconcile-change-in-net-position",
    blueprint: "III-B",
    skill: "Application",
    reference: `${items}/deriving-government-wide-financial-statements`,
    stem: [
      p("For the year, the governmental funds of Elton County reported a net change in fund balances of $(2,000,000). The funds also reported:"),
      table(
        ["Capital outlay expenditures", "$5,000,000"],
        ["Proceeds of general obligation bonds", "$4,000,000"],
        ["Principal repayments on general obligation bonds", "$1,200,000"],
      ),
      p("Depreciation expense on general capital assets was $1,800,000. Assuming no other reconciling items, what is the change in net position of governmental activities?"),
    ],
    choices: choices("$(11,600,000)", "$(1,600,000)", "$200,000", "$4,000,000"),
    answer: "B",
    explanation:
      "Start with $(2,000,000). Add capital outlay, which is capitalized ($5,000,000); subtract depreciation ($1,800,000); subtract bond proceeds, which increase a liability rather than net position ($4,000,000); and add principal repayments, which reduce the liability ($1,200,000). Change in net position = $(1,600,000). Omitting depreciation gives $200,000, and reversing the debt adjustments gives $4,000,000.",
  },

  // III-C Typical items and specific types of transactions and events
  {
    id: "bar-net-investment-in-capital-assets",
    blueprint: "III-C-1",
    skill: "Application",
    reference: `${items}/net-position-and-components`,
    stem: [
      p("The City of Fairview reports the following for its governmental activities at year-end:"),
      table(
        ["Capital assets, net of accumulated depreciation", "$40,000,000"],
        ["General obligation bonds issued to acquire or build capital assets", "$25,000,000"],
        ["Unspent proceeds of those bonds, held in cash", "$3,000,000"],
        ["Bonds issued to fund an operating deficit", "$2,000,000"],
      ),
      p("What amount should Fairview report as net investment in capital assets?"),
    ],
    choices: choices("$13,000,000", "$15,000,000", "$16,000,000", "$18,000,000"),
    answer: "D",
    explanation:
      "Net investment in capital assets is capital assets, net of depreciation, less the outstanding debt attributable to acquiring, building or improving them. The $3,000,000 of debt matching unspent proceeds is not yet attributable to capital assets; it is reported with the restricted component that holds the unspent cash. Net investment in capital assets = $40,000,000 - ($25,000,000 - $3,000,000) = $18,000,000. Debt issued for operations is not capital-related at all.",
  },
  {
    id: "bar-unassigned-fund-balance",
    blueprint: "III-C-2",
    skill: "Application",
    reference: `${items}/fund-balances-and-components`,
    stem: [
      p("At year-end the General Fund of Granby Township has total fund balance of $1,000,000, which includes the following:"),
      table(
        ["Inventory of supplies", "$50,000"],
        ["Unspent state grant restricted by the grantor to public health programs", "$200,000"],
        ["Amounts set aside for road repairs by council resolution, the council's highest level of action", "$300,000"],
        ["Amounts the finance director, as authorized by the council, intends to use for new equipment", "$120,000"],
      ),
      p("What amount should Granby report as unassigned fund balance?"),
    ],
    choices: choices("$330,000", "$380,000", "$450,000", "$750,000"),
    answer: "A",
    explanation:
      "Under GASB 54, inventory is nonspendable ($50,000), the grant is restricted by an external party ($200,000), the council resolution creates a committed amount ($300,000), and the finance director's intended use is assigned ($120,000). Unassigned = $1,000,000 - $670,000 = $330,000. Treating inventory as available gives $380,000, ignoring the assignment gives $450,000, and deducting only nonspendable and restricted amounts gives $750,000.",
  },
  {
    id: "bar-opeb-plan-without-trust",
    blueprint: "III-C-4",
    skill: "Remembering and Understanding",
    reference: `${items}/general-and-proprietary-long-term-liabilities`,
    stem: [
      p("Hamlin County provides retiree health care through a single-employer defined benefit OPEB plan. The plan is not administered through a trust that meets the criteria of GASB Statement No. 75. The county pays premiums as they come due and has set aside $2,000,000 in a separate county reserve for future retiree health costs."),
      p("How should the county report its OPEB obligation in the government-wide statement of net position?"),
    ],
    choices: choices(
      "As a net OPEB liability equal to the total OPEB liability less the $2,000,000 reserve.",
      "No liability is reported, because OPEB is recognized only as the county pays premiums.",
      "As the unpaid portion of the annual required contribution under the plan's funding policy.",
      "As the total OPEB liability, with no reduction for the $2,000,000 reserve.",
    ),
    answer: "D",
    explanation:
      "Under GASB 75, an employer whose OPEB plan is administered through a qualifying trust reports a net OPEB liability: the total OPEB liability less the plan's fiduciary net position. When there is no qualifying trust, there are no plan assets, so the employer reports the total OPEB liability. Money the county has merely set aside remains county assets and does not reduce the liability. The annual required contribution approach was superseded.",
  },
  {
    id: "bar-bond-premium-government-wide",
    blueprint: "III-C-4",
    skill: "Application",
    reference: `${items}/general-and-proprietary-long-term-liabilities`,
    stem: [
      p("On July 1, the City of Ivy issued $5,000,000 of general obligation bonds at 102 to finance construction of a library and recorded the proceeds in a capital projects fund. The city paid $40,000 of bond issuance costs from the proceeds."),
      p("What long-term liability for the bonds should Ivy report in its government-wide statement of net position on July 1?"),
    ],
    choices: choices("$0", "$5,000,000", "$5,060,000", "$5,100,000"),
    answer: "D",
    explanation:
      "In the government-wide statements, bonds are reported at face value plus the unamortized premium: $5,000,000 + $100,000 = $5,100,000. Issuance costs are expensed when incurred (GASB 65), not netted against the debt. The capital projects fund reports no liability; it shows other financing sources for the face amount and the premium and an expenditure for issuance costs, which is why $0 is the fund-level answer.",
  },
  {
    id: "bar-general-fund-transfers-out",
    blueprint: "III-C-5",
    skill: "Application",
    reference: `${items}/interfund-activity-and-transfers`,
    stem: [
      p("During the year the General Fund of Jasper City had the following transactions with other funds:"),
      table(
        ["Payment to the debt service fund for principal and interest on general obligation bonds", "$500,000"],
        ["Payment to the transit enterprise fund to subsidize its operations", "$200,000"],
        ["Payment to the water enterprise fund for water used by city offices", "$30,000"],
        ["Loan to a special revenue fund, to be repaid within six months", "$100,000"],
      ),
      p("What amount should the General Fund report as transfers out?"),
    ],
    choices: choices("$500,000", "$700,000", "$730,000", "$830,000"),
    answer: "B",
    explanation:
      "Transfers are flows of assets without equivalent flows in return and without a requirement for repayment: the $500,000 to the debt service fund and the $200,000 operating subsidy, $700,000 in total. Payment for water is an interfund service provided and used, recorded as an expenditure of the General Fund and revenue of the water fund. The loan is an interfund receivable, not a transfer.",
  },
  {
    id: "bar-property-tax-revenue-recognition",
    blueprint: "III-C-6",
    skill: "Application",
    reference: `${items}/nonexchange-revenue-transactions`,
    stem: [
      p("For fiscal 20X5, Kenton City levied property taxes of $10,000,000 and estimated that 2% would be uncollectible. During 20X5 it collected $9,100,000 of the levy, and it collected another $350,000 within 60 days after year-end. The rest is expected to be collected later in 20X6."),
      p("What property tax revenue should Kenton report in its General Fund and in the governmental activities column of its government-wide statement of activities for 20X5?"),
    ],
    choices: choices(
      "General Fund $9,100,000; governmental activities $9,800,000.",
      "General Fund $9,450,000; governmental activities $9,450,000.",
      "General Fund $9,450,000; governmental activities $9,800,000.",
      "General Fund $9,800,000; governmental activities $9,800,000.",
    ),
    answer: "C",
    explanation:
      "Property taxes are imposed nonexchange revenues. Under the accrual basis, revenue is recognized in the period for which the taxes are levied, net of estimated uncollectible amounts: $10,000,000 x 98% = $9,800,000. Under the modified accrual basis, revenue must also be available, which for property taxes means collected within 60 days after year-end: $9,100,000 + $350,000 = $9,450,000. The remaining $350,000 is a deferred inflow in the General Fund.",
  },
  {
    id: "bar-compensated-absences-gasb-101",
    blueprint: "III-C-7",
    skill: "Application",
    reference: `${items}/expenditures-and-expenses`,
    stem: [
      p("Lyman County reports its general government employees' leave in the General Fund. Its compensated absences liability, measured under GASB Statement No. 101, was $800,000 at the beginning of the year. During the year employees earned leave valued at $450,000 and used leave of $380,000, all paid in cash. The year-end liability of $870,000 includes $40,000 owed to employees who retired in December and will be paid in January."),
      p("What compensated absences expenditures should the General Fund report, and what expense should governmental activities report?"),
    ],
    choices: choices(
      "Expenditures $380,000; expense $450,000.",
      "Expenditures $380,000; expense $870,000.",
      "Expenditures $420,000; expense $450,000.",
      "Expenditures $450,000; expense $450,000.",
    ),
    answer: "C",
    explanation:
      "Under GASB 101, a governmental fund reports compensated absences expenditures for amounts normally liquidated with expendable available financial resources: leave paid during the year ($380,000) plus leave that has matured and remains unpaid at year-end ($40,000), or $420,000. Governmental activities use the accrual basis, so expense equals leave earned, which is the change in the liability plus payments: $70,000 + $380,000 = $450,000. The $870,000 is the year-end liability.",
  },
  {
    id: "bar-encumbrance-goods-received",
    blueprint: "III-C-8",
    skill: "Application",
    reference: `${items}/budgetary-accounting-and-encumbrances`,
    stem: [
      p("The General Fund of the Town of Merton issued a purchase order for supplies estimated to cost $80,000 and recorded an encumbrance. The supplies arrived with an invoice for $78,000."),
      p("Which entries should Merton record when the supplies are received?"),
    ],
    choices: choices(
      "Debit Budgetary Fund Balance (Reserve for Encumbrances) and credit Encumbrances for $80,000; debit Expenditures and credit Vouchers Payable for $78,000.",
      "Debit Budgetary Fund Balance (Reserve for Encumbrances) and credit Encumbrances for $78,000; debit Expenditures and credit Vouchers Payable for $78,000.",
      "Debit Budgetary Fund Balance (Reserve for Encumbrances) and credit Encumbrances for $80,000; debit Expenditures and credit Vouchers Payable for $80,000.",
      "Debit Encumbrances and credit Budgetary Fund Balance (Reserve for Encumbrances) for $78,000; debit Supplies Expense and credit Vouchers Payable for $78,000.",
    ),
    answer: "A",
    explanation:
      "The encumbrance is reversed at the amount at which it was recorded, the $80,000 estimate, by reversing the original budgetary entry. The expenditure and liability are recorded at the actual invoice amount of $78,000. A governmental fund records expenditures, not expenses, and receiving the goods ends the commitment rather than creating a new encumbrance.",
  },
];
