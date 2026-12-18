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
  ol,
  p,
  pick,
  picker,
  table,
  ul,
} from "../build";

/* ---- TBS-BAR-00041: cash-settled SARs ------------------------------------ */

const SAR_ACCOUNTS = [
  "Additional paid-in capital",
  "Cash",
  "Common stock",
  "Compensation expense",
  "Deferred compensation",
  "Gain on remeasurement of SARs",
  "Other comprehensive income",
  "Retained earnings",
  "SAR liability",
];

/* ---- TBS-BAR-00042: indefinite-lived intangible assets ------------------- */

const QUALITATIVE = [
  "More likely than not impaired: measure fair value and compare it with the carrying amount",
  "Not more likely than not impaired: no further testing is required this year",
  "Compare undiscounted cash flows with the carrying amount before measuring fair value",
  "Test the asset together with goodwill at the reporting unit level",
];
const qualitative = picker(QUALITATIVE);

const INTANGIBLE_ACCOUNTS = [
  "Accumulated amortization",
  "Advertising expense",
  "Amortization expense",
  "Broadcast license",
  "Goodwill",
  "Impairment loss",
  "Other comprehensive income",
  "Recovery of impairment loss",
  "Trade name",
  "Trademark",
];

/* ---- TBS-BAR-00043: budgetary accounts and encumbrances ------------------ */

const BUDGET_ACCOUNTS = [
  "Appropriations",
  "Budgetary Fund Balance",
  "Budgetary Fund Balance (Reserve for Encumbrances)",
  "Cash",
  "Encumbrances",
  "Estimated Other Financing Sources",
  "Estimated Other Financing Uses",
  "Estimated Revenues",
  "Expenditures",
  "Fund Balance (Assigned)",
  "Fund Balance (Committed)",
  "Fund Balance (Restricted)",
  "Fund Balance (Unassigned)",
  "Other Financing Sources (Transfers In)",
  "Revenues",
  "Vouchers Payable",
];

/* ---- TBS-BAR-00045: proprietary fund operating statement ---------------- */

const SREC = [
  "Operating revenue",
  "Operating expense",
  "Noncapital subsidy",
  "Other nonoperating revenue or expense",
  "Unusual or infrequent item",
  "Extraordinary item",
  "Not reported in this statement",
];
const srec = picker(SREC);

/* ---- TBS-BAR-00046: fiduciary funds -------------------------------------- */

const FIDUCIARY_FUNDS = [
  "Custodial fund",
  "Investment trust fund",
  "Pension trust fund",
  "Private-purpose trust fund",
  "Governmental fund, such as a special revenue fund",
  "Not reported in the county's financial statements",
];
const fiduciaryFund = picker(FIDUCIARY_FUNDS);

/* ---- TBS-BAR-00047: infrastructure and the modified approach ------------- */

const INFRA_COST = [
  "Expense when incurred",
  "Capitalize and depreciate",
  "Capitalize without depreciating",
  "Report only in required supplementary information",
];
const infraCost = picker(INFRA_COST);

const JOURNAL_STEPS = [
  "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
  "Enter whole numbers.",
];

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-BAR-00041",
    title: "Stock compensation: cash-settled SARs remeasured each period",
    blueprint: "II-D",
    skill: "Application",
    reference: "/bar/technical-accounting-assets-and-revenue/stock-compensation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "plan",
        "SAR Plan Terms",
        p("**Corliss Instruments Inc.**\n**Summary of the Year 1 Stock Appreciation Rights Plan**"),
        ol(
          "**Grant.** On January 1, Year 1, Corliss granted 24,000 stock appreciation rights (SARs), 500 to each of 48 managers.",
          "**Base price.** $40 per SAR, the closing price of a Corliss share on the grant date.",
          "**Vesting.** The SARs cliff-vest on December 31, Year 3, for managers still employed on that date. A manager who leaves before then forfeits all of his or her SARs.",
          "**Exercise.** Vested SARs may be exercised on any business day from December 31, Year 3, through December 31, Year 7, when unexercised SARs expire.",
          "**Settlement.** On exercise, Corliss pays the holder in cash the excess of the closing share price on the exercise date over the $40 base price. The plan does not permit settlement in shares.",
          "**Forfeitures.** Corliss's accounting policy is to account for forfeitures as they occur.",
        ),
      ),
      exhibit(
        "valuation",
        "Valuation Summary",
        p("**Corliss Instruments Inc.**\n**Share prices and fair values of the Year 1 SARs**"),
        table(
          ["Date", "Closing share price ($)", "Fair value per SAR ($)"],
          [
            ["January 1, Year 1 (grant date)", "40.00", "8.50"],
            ["December 31, Year 1", "44.00", "10.00"],
            ["December 31, Year 2", "47.00", "12.00"],
            ["December 31, Year 3", "41.00", "7.50"],
            ["December 31, Year 4", "52.00", "15.00"],
          ],
          { widths: [260, 200, 200], align: ["left", "right", "right"] },
        ),
        p(
          "Fair values were estimated by Pellham Valuation Advisors with the Black-Scholes-Merton model. Inputs at December 31, Year 4: expected volatility of 32%, risk-free interest rate of 4.1%, expected term of 1.8 years, and no expected dividends.",
        ),
      ),
      exhibit(
        "rollforward",
        "SAR Rollforward",
        p("**Corliss Instruments Inc.**\n**Number of Year 1 SARs, by year**"),
        table(
          ["Year", "Outstanding, January 1", "Granted", "Forfeited", "Exercised", "Outstanding, December 31"],
          [
            ["Year 1", "0", "24,000", "0", "0", "24,000"],
            ["Year 2", "24,000", "0", "(1,500)", "0", "22,500"],
            ["Year 3", "22,500", "0", "(500)", "0", "22,000"],
            ["Year 4", "22,000", "0", "0", "(8,000)", "14,000"],
          ],
          { align: ["left", "right", "right", "right", "right", "right"] },
        ),
        p(
          "The SARs forfeited in Years 2 and 3 belonged to managers who resigned. All 8,000 SARs exercised in Year 4 were exercised on December 31, Year 4, and paid that day.",
        ),
      ),
    ],
    body: [
      p(
        "Corliss Instruments Inc., a public business entity, reports on a calendar-year basis. On January 1, Year 1, it granted cash-settled stock appreciation rights (SARs) to its managers, which it classifies as liabilities. You are a senior accountant preparing the controller's analysis of the SARs through Year 4. The exhibits above give the plan's terms, the share prices and fair values, and the number of SARs outstanding. Ignore income taxes.",
      ),
      p(
        "**Part 1.** In column B, enter the SAR liability that Corliss should report in its balance sheet at each date in column A. For December 31, Year 4, enter the liability after recording the SARs exercised on that date. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("liability", [430, 330], [
        [head("Date"), head("SAR liability ($)")],
        [
          cell("December 31, Year 1"),
          num(
            80000,
            "A liability award is remeasured at fair value at each reporting date, and the liability is the current fair value times the share of the service period completed: 24,000 × $10.00 × 1/3 = $80,000. The $8.50 grant-date fair value plays no part, because the award is not measured once at the grant date as an equity award would be.",
          ),
        ],
        [
          cell("December 31, Year 2"),
          num(
            180000,
            "22,500 SARs outstanding × $12.00 × 2/3 = $180,000. Because Corliss accounts for forfeitures as they occur, the 1,500 SARs forfeited in Year 2 drop out of the measurement, and the cost recognized for them in Year 1 is reversed through the remeasurement.",
          ),
        ],
        [
          cell("December 31, Year 3"),
          num(
            165000,
            "The service period is complete, so the liability is the full fair value of the 22,000 SARs outstanding: 22,000 × $7.50 = $165,000. The liability falls from $180,000 because the fair value per SAR fell from $12.00 to $7.50.",
          ),
        ],
        [
          cell("December 31, Year 4"),
          num(
            210000,
            "Vested SARs that are still outstanding stay a liability, remeasured at fair value until they are settled: 14,000 × $15.00 = $210,000. The 8,000 SARs exercised on December 31 were paid in cash that day, so they are no longer part of the liability.",
          ),
        ],
      ]),
      p(
        "**Part 2.** In column B, enter the compensation expense that Corliss should recognize for the SARs for each year in column A. Enter whole numbers. Enter a reduction of compensation expense as a negative number, using a leading minus sign.",
      ),
      grid("expense", [430, 330], [
        [head("Year"), head("Compensation expense ($)")],
        [
          cell("Year 2"),
          num(
            100000,
            "Each year's expense is the change in the cumulative cost: $180,000 at the end of Year 2 less $80,000 at the end of Year 1 = $100,000. Remeasuring at $12.00 adds cost on the SARs still outstanding, and dropping the 1,500 forfeited SARs takes back the cost recognized for them in Year 1.",
          ),
        ],
        [
          cell("Year 4"),
          num(
            141000,
            "The total cost of the SARs settled is the cash paid. Year 4 expense is the cash paid on exercise, 8,000 × ($52 - $40) = $96,000, plus the ending liability of $210,000, less the beginning liability of $165,000: $141,000. Changes in the fair value of a liability award after vesting are still compensation cost of the period.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Prepare the journal entries described below, using the accounts on the list.",
      ),
      ul(...JOURNAL_STEPS),
      p("**1.** Prepare the entry to remeasure the SAR liability at December 31, Year 3."),
      journal(
        "remeasure-year-3",
        SAR_ACCOUNTS,
        [dr("SAR liability", 15000), cr("Compensation expense", 15000)],
        [
          "The liability falls from $180,000 (22,500 × $12.00 × 2/3) at the end of Year 2 to $165,000 (22,000 × $7.50 × 3/3) at the end of Year 3, a decrease of $15,000.",
          "The decrease is recognized as a reduction of compensation cost, not as a gain and not in other comprehensive income: the cumulative cost of a liability award follows its fair value, up or down, until settlement.",
        ],
      ),
      p(
        "**2.** Prepare the entry to record the cash paid to the managers who exercised SARs on December 31, Year 4. Assume that Corliss has already remeasured the SAR liability at that date.",
      ),
      journal(
        "settle-year-4",
        SAR_ACCOUNTS,
        [dr("SAR liability", 96000), cr("Cash", 96000)],
        [
          "On exercise Corliss pays the intrinsic value, 8,000 × ($52 - $40) = $96,000. After the remeasurement, the liability for the exercised SARs equals that amount, so the payment settles the liability with no further expense.",
          "Nothing goes to equity: the plan pays only in cash, so no shares are issued and additional paid-in capital is not affected.",
        ],
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00042",
    title: "Indefinite-lived intangible assets: qualitative assessment and impairment",
    blueprint: "II-A",
    skill: "Application",
    reference: "/bar/technical-accounting-assets-and-revenue/indefinite-lived-intangible-assets",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "register",
        "Intangible Asset Register",
        p(
          "**Brightwater Brands Inc.**\n**Intangible assets other than goodwill**\n**Carrying amounts at January 1, Year 3**",
        ),
        table(
          ["Asset", "How acquired", "Carrying amount ($)", "Useful life"],
          [
            [
              "Saltmarsh trade name",
              "Acquired with Tidewater Foods in a business combination in Year 1 and recorded at fair value",
              "3,600,000",
              "Indefinite",
            ],
            ["Broadcast license, Riverton market", "Purchased in Year 1", "2,750,000", "Indefinite"],
            [
              "Kestrel trademark",
              "Purchased in Year 1 for $900,000 plus $25,000 of legal fees; written down to fair value at the Year 2 annual test",
              "640,000",
              "Indefinite",
            ],
            [
              "Harborline transit kiosk franchise",
              "Purchased in Year 2; renewable at nominal cost",
              "1,400,000",
              "Indefinite",
            ],
          ],
          { widths: [190, null, 140, 100], align: ["left", "left", "right", "left"] },
        ),
        p(
          "Goodwill of $5,200,000 from the Tidewater acquisition is tested separately at the reporting unit level and is not part of this analysis. Brightwater amortizes finite-lived intangible assets on a straight-line basis with no residual value.",
        ),
      ),
      exhibit(
        "assessment",
        "Impairment Assessment Notes",
        fields(
          ["To:", "Senior accountant"],
          ["From:", "Director of financial planning"],
          ["Date:", "January 12, Year 4"],
          ["Subject:", "Year 3 impairment review, intangible assets other than goodwill"],
        ),
        p(
          "Here is what we gathered for the December 31, Year 3, annual test. Pellham Valuation Advisors measured fair value for the assets where we asked for it; I have noted their figures below.",
        ),
        p(
          "__Saltmarsh trade name.__ In March, Year 3, the largest licensee of the Saltmarsh name, which provided 40% of its royalty income, ended its license. Sales of Saltmarsh products fell 35% from Year 2, and a competitor launched a lower-priced line in the same stores. At the Year 2 test, fair value was only 8% above the carrying amount. We spent $310,000 advertising the brand in Year 3. If a fair value is needed, Pellham's relief-from-royalty valuation at December 31, Year 3, is $2,880,000. Our forecast of the undiscounted cash flows from the name totals $4,100,000.",
        ),
        p(
          "__Broadcast license.__ Advertising revenue in the Riverton market rose 4% in Year 3. In June, Year 3, the regulator renewed the license for another eight years at a nominal fee, as it has at every renewal. At our last quantitative test, on December 31, Year 1, fair value was 45% above the carrying amount, and discount rates and market multiples for broadcast licenses have not changed significantly since then.",
        ),
        p(
          "__Kestrel trademark.__ As in prior years, we skipped the qualitative assessment and asked Pellham for a fair value. Sales recovered after the Year 2 product recall, and Pellham's fair value at December 31, Year 3, is $715,000.",
        ),
        p(
          "__Harborline franchise.__ On January 1, Year 3, the transit authority announced that it will not renew any kiosk franchise after December 31, Year 6, so the franchise now has four years left with no renewal. Pellham valued it at $1,160,000 on January 1, Year 3. Nothing has suggested an impairment since then.",
        ),
      ),
    ],
    body: [
      p(
        "Brightwater Brands Inc., a public business entity, sells packaged foods and owns a radio station. Its fiscal year ends December 31, which is also its annual test date for goodwill and other indefinite-lived intangible assets. You are a senior accountant preparing the Year 3 analysis of Brightwater's intangible assets other than goodwill, using the exhibits above.",
      ),
      p(
        "**Part 1.** Brightwater performed the optional qualitative assessment for the two assets in column A. Based on the *Impairment Assessment Notes*, select in column B the conclusion that the assessment supports. " +
          ANY_TIMES,
      ),
      grid("qualitative", [300, 520], [
        [head("Asset"), head("Conclusion of the qualitative assessment")],
        [
          cell("Saltmarsh trade name"),
          qualitative(
            "More likely than not impaired: measure fair value and compare it with the carrying amount",
            "The loss of the licensee behind 40% of the royalties, a 35% fall in sales, a new lower-priced competitor and a cushion of only 8% at the last test together make an impairment more likely than not, so Brightwater must measure fair value and compare it with the carrying amount. An indefinite-lived intangible is never tested with undiscounted cash flows, and it is tested on its own, not with goodwill.",
          ),
        ],
        [
          cell("Broadcast license, Riverton market"),
          qualitative(
            "Not more likely than not impaired: no further testing is required this year",
            "Rising market revenue, a routine renewal at a nominal fee, a 45% cushion at the last quantitative test and stable discount rates and multiples point the same way: an impairment is not more likely than not. When the qualitative assessment reaches that conclusion, no quantitative test is needed for the year.",
          ),
        ],
      ]),
      p(
        "**Part 2.** In column B, enter the amount for each item in column A. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("amounts", [520, 300], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Carrying amount of the Saltmarsh trade name at December 31, Year 3"),
          num(
            2880000,
            "The test for an indefinite-lived intangible is one step: carrying amount against fair value. $3,600,000 - $2,880,000 = $720,000 of impairment, which leaves the trade name at its $2,880,000 fair value. The $4,100,000 of undiscounted cash flows belongs to the ASC 360 recoverability test for finite-lived assets, which does not apply, and the advertising is an expense.",
          ),
        ],
        [
          cell("Carrying amount of the broadcast license at December 31, Year 3"),
          num(
            2750000,
            "The qualitative assessment showed that an impairment is not more likely than not, so the license is not tested further and stays at $2,750,000. It is not amortized, because renewal at a nominal fee keeps its life indefinite.",
          ),
        ],
        [
          cell("Carrying amount of the Harborline franchise at December 31, Year 3"),
          num(
            870000,
            "When an indefinite life ends, the asset is first tested as an indefinite-lived asset, $1,400,000 - $1,160,000 = $240,000 of impairment, and its new carrying amount is then amortized over the remaining life: $1,160,000 ÷ 4 = $290,000 for Year 3, leaving $1,160,000 - $290,000 = $870,000.",
          ),
        ],
        [
          cell("Total impairment loss on intangible assets other than goodwill for Year 3"),
          num(
            960000,
            "Saltmarsh, $3,600,000 - $2,880,000 = $720,000, and the Harborline franchise, $1,400,000 - $1,160,000 = $240,000: $960,000. The broadcast license needs no quantitative test, and the Kestrel trademark's fair value of $715,000 is above its $640,000 carrying amount.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Prepare the journal entries described below, using the accounts on the list. If no entry is required, check the No Entry Required box above the table.",
      ),
      ul(...JOURNAL_STEPS),
      p("**1.** Prepare the entry to record the result of the December 31, Year 3, test of the Saltmarsh trade name."),
      journal(
        "saltmarsh",
        INTANGIBLE_ACCOUNTS,
        [dr("Impairment loss", 720000), cr("Trade name", 720000)],
        [
          "Carrying amount of $3,600,000 less fair value of $2,880,000 = $720,000, recognized in income from continuing operations and credited directly to the trade name, whose new cost basis is $2,880,000.",
          "The loss is not charged to goodwill or to other comprehensive income: the trade name is tested on its own, and impairment losses are reported in net income.",
        ],
      ),
      p("**2.** Prepare the entry, if any, to record the result of the December 31, Year 3, test of the Kestrel trademark."),
      journal("kestrel", INTANGIBLE_ACCOUNTS, "none", [
        "The trademark's $715,000 fair value is above its $640,000 carrying amount, so there is no impairment.",
        "The Year 2 impairment loss is not reversed, and an intangible asset is not written up to fair value, so no entry is required. The $640,000 stays the trademark's basis.",
      ]),
      p("**3.** Prepare the entry to record amortization of the Harborline franchise for Year 3."),
      journal(
        "harborline",
        INTANGIBLE_ACCOUNTS,
        [dr("Amortization expense", 290000), cr("Accumulated amortization", 290000)],
        [
          "Once the transit authority ruled out renewal, the franchise has a finite life of four years. After the January 1 impairment test wrote it down to $1,160,000, amortization is $1,160,000 ÷ 4 = $290,000 a year, straight-line with no residual value.",
          "Amortizing the old $1,400,000 carrying amount ($350,000 a year) would skip the impairment test that comes first when an indefinite life ends.",
        ],
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00043",
    title: "Governmental funds: budgetary accounts and encumbrances",
    blueprint: "III-C-8",
    skill: "Application",
    reference: "/bar/governmental-transactions-and-items/budgetary-accounting-and-encumbrances",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "budget",
        "Adopted Budget",
        p("**City of Ridgeline**\n**General Fund budget for the year ending December 31, Year 2**\n**Adopted by the city council on January 1, Year 2**"),
        table(
          ["Budget item", "Amount ($)"],
          [
            ["**Estimated revenues**", ""],
            ["Property taxes", "8,400,000"],
            ["Sales taxes", "2,100,000"],
            ["Charges for services", "650,000"],
            ["Intergovernmental", "450,000"],
            ["Total estimated revenues", "11,600,000"],
            ["**Estimated other financing sources**", ""],
            ["Transfer in from the Parking Meter Fund", "250,000"],
            ["**Appropriations**", ""],
            ["General government", "1,900,000"],
            ["Public safety", "6,300,000"],
            ["Public works", "2,450,000"],
            ["Parks and recreation", "800,000"],
            ["Total appropriations", "11,450,000"],
            ["**Estimated other financing uses**", ""],
            ["Transfer out to the Debt Service Fund", "600,000"],
          ],
          { widths: [420, 200], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "minutes",
        "Council Minutes",
        p("**City of Ridgeline**\n**Minutes of the regular meeting of the city council, July 15, Year 2 (excerpt)**"),
        ol(
          "The council accepted a state public safety grant of $120,000, which may be spent only on public safety equipment, and increased the General Fund's estimated intergovernmental revenues by $120,000.",
          "The council increased the General Fund's public safety appropriation by $300,000 for overtime and equipment.",
          "The council moved $75,000 of General Fund appropriations from the parks and recreation department to the public works department.",
          "The council set the calendar for preparing the Year 3 budget, with adoption scheduled for December 16, Year 2.",
        ),
      ),
      exhibit(
        "po-log",
        "Purchase Order Log",
        p("**City of Ridgeline**\n**General Fund purchase orders, Year 2 (selected)**"),
        table(
          ["PO no.", "Issued", "Department", "Description", "Estimated cost ($)", "Status at December 31, Year 2"],
          [
            [
              "2-114",
              "Mar. 9",
              "Public safety",
              "6 patrol vehicles at $48,000",
              "288,000",
              "All received May 22, invoiced at $291,600, and paid",
            ],
            [
              "2-187",
              "Oct. 3",
              "Public works",
              "2,000 tons of road salt at $85 a ton",
              "170,000",
              "1,400 tons received Nov. 20, invoiced at $87 a ton ($121,800) and not yet paid; remaining 600 tons canceled Dec. 15",
            ],
            [
              "2-203",
              "Dec. 2",
              "General government",
              "Office furniture for city hall",
              "36,000",
              "Open; payable from General Fund resources with no other constraint",
            ],
            [
              "2-211",
              "Dec. 9",
              "Public safety",
              "16 portable radios",
              "48,000",
              "Open; payable from the state public safety grant",
            ],
          ],
          { widths: [70, 70, 110, 170, 110, null], align: ["left", "left", "left", "left", "right", "left"] },
        ),
        p("Ridgeline intends to honor both open orders in Year 3. Invoices are recorded as vouchers payable when received. The state paid the $120,000 public safety grant in full on August 1, Year 2, and none of it had been spent by December 31, Year 2."),
      ),
    ],
    body: [
      p(
        "The City of Ridgeline (a city) integrates its budget into the accounts of its General Fund, whose fiscal year ends December 31. Its legal level of budgetary control is the department, and appropriations lapse at year-end. The city honors purchase orders that are open at year-end by encumbering them again against the next year's appropriations. At year-end it reports each open order within the fund balance classification that already applies to the resources that will pay for it; an order payable from resources with no other constraint is reported as assigned fund balance, under the authority that the council's fund balance policy gives the finance director. You are the city's senior accountant, recording the General Fund's Year 2 entries from the exhibits above.",
      ),
      p(
        "For each event below, prepare the journal entry that the General Fund should record. Record budgetary amounts in the control accounts on the list; the city keeps department detail in subsidiary ledgers, which you need not record.",
      ),
      ul(...JOURNAL_STEPS),
      p("**1.** On January 1, Year 2, the city council adopted the budget in the *Adopted Budget* exhibit. Prepare the entry to record the budget."),
      journal(
        "budget",
        BUDGET_ACCOUNTS,
        [
          dr("Estimated Revenues", 11600000),
          dr("Estimated Other Financing Sources", 250000),
          dr("Budgetary Fund Balance", 200000),
          cr("Appropriations", 11450000),
          cr("Estimated Other Financing Uses", 600000),
        ],
        [
          "Expected inflows are debited and authorized outflows credited: Estimated Revenues $11,600,000 and Estimated Other Financing Sources $250,000; Appropriations $11,450,000 and Estimated Other Financing Uses $600,000.",
          "Budgetary Fund Balance is the balancing figure: ($11,600,000 + $250,000) - ($11,450,000 + $600,000) = -$200,000, a planned deficit, so it is debited $200,000.",
        ],
      ),
      p("**2.** On July 15, Year 2, the city council amended the budget as recorded in the *Council Minutes* exhibit. Prepare the entry to record the amendment."),
      journal(
        "amendment",
        BUDGET_ACCOUNTS,
        [
          dr("Estimated Revenues", 120000),
          dr("Budgetary Fund Balance", 180000),
          cr("Appropriations", 300000),
        ],
        [
          "An amendment is recorded for the net change only: Estimated Revenues rises $120,000 (debit) and Appropriations rises $300,000 (credit). Appropriations grew $180,000 more than revenues, so the planned deficit grows and Budgetary Fund Balance is debited $180,000.",
          "Moving $75,000 from parks and recreation to public works changes two departments' appropriations in the subsidiary ledger but not total appropriations or Budgetary Fund Balance, so it adds nothing to the control accounts. The budget calendar is not a transaction.",
        ],
      ),
      p("**3.** On October 3, Year 2, the public works department issued purchase order 2-187 for road salt. Prepare the entry to record the purchase order."),
      journal(
        "po-2-187",
        BUDGET_ACCOUNTS,
        [dr("Encumbrances", 170000), cr("Budgetary Fund Balance (Reserve for Encumbrances)", 170000)],
        [
          "A purchase order is encumbered at its estimated cost, 2,000 tons × $85 = $170,000, to set aside that much of the public works appropriation.",
          "Nothing has been received, so there is no expenditure and no liability yet.",
        ],
      ),
      p(
        "**4a.** On November 20, Year 2, 1,400 tons of the salt arrived with the supplier's invoice. Prepare the entry to reverse the encumbrance for the salt received.",
      ),
      journal(
        "salt-reverse",
        BUDGET_ACCOUNTS,
        [dr("Budgetary Fund Balance (Reserve for Encumbrances)", 119000), cr("Encumbrances", 119000)],
        [
          "The encumbrance is reversed at the estimated cost of the part received, the amount at which it was recorded: 1,400 tons × $85 = $119,000.",
          "The other 600 tons, $51,000 at the estimate, stay encumbered until they arrive or the order is canceled.",
        ],
      ),
      p("**4b.** Prepare the entry to record the cost of the salt received on November 20, Year 2."),
      journal(
        "salt-expenditure",
        BUDGET_ACCOUNTS,
        [dr("Expenditures", 121800), cr("Vouchers Payable", 121800)],
        [
          "The expenditure is recorded at the actual invoice, 1,400 tons × $87 = $121,800, not at the $119,000 estimate. The invoice is unpaid, so the credit is to Vouchers Payable.",
          "The $2,800 by which the invoice exceeds the estimate needs no separate entry; it simply uses that much more of the appropriation.",
        ],
      ),
      p("**5.** On December 15, Year 2, the city canceled the rest of purchase order 2-187. Prepare the entry to record the cancellation."),
      journal(
        "salt-cancel",
        BUDGET_ACCOUNTS,
        [dr("Budgetary Fund Balance (Reserve for Encumbrances)", 51000), cr("Encumbrances", 51000)],
        [
          "Canceling the order reverses the encumbrance still open for the 600 tons, 600 × $85 = $51,000 ($170,000 - $119,000), and frees that part of the appropriation.",
          "No expenditure is recorded for goods that never arrive.",
        ],
      ),
      p(
        "**6.** At December 31, Year 2, purchase orders 2-203 and 2-211 are open, and the city has already closed the encumbrances for both. Prepare the entry to report the open orders within the General Fund's fund balance classifications.",
      ),
      journal(
        "open-orders",
        BUDGET_ACCOUNTS,
        [dr("Fund Balance (Unassigned)", 36000), cr("Fund Balance (Assigned)", 36000)],
        [
          "GASB 54 has no separate category for encumbrances. An open order is reported within the classification that already applies to the resources that will pay for it.",
          "The $36,000 furniture order is payable from General Fund resources with no other constraint, so it moves from unassigned to assigned fund balance. The $48,000 radio order is payable from the state grant, received in August and restricted by the grantor to public safety equipment, so it is already part of restricted fund balance and needs no entry.",
        ],
      ),
      p("**7.** Prepare the entry to close the budgetary accounts at December 31, Year 2."),
      journal(
        "close-budget",
        BUDGET_ACCOUNTS,
        [
          dr("Appropriations", 11750000),
          dr("Estimated Other Financing Uses", 600000),
          cr("Estimated Revenues", 11720000),
          cr("Estimated Other Financing Sources", 250000),
          cr("Budgetary Fund Balance", 380000),
        ],
        [
          "The budgetary accounts are closed by reversing the final budget, the original budget plus the amendment: Appropriations $11,450,000 + $300,000 = $11,750,000 and Estimated Revenues $11,600,000 + $120,000 = $11,720,000, with the $250,000 and $600,000 of estimated other financing sources and uses.",
          "Budgetary Fund Balance has a debit balance of $200,000 + $180,000 = $380,000, the final planned deficit, so it is credited $380,000. Actual revenues and expenditures are closed separately to fund balance.",
        ],
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00044",
    title: "Reconciling the change in fund balances to the change in net position",
    blueprint: "III-B",
    skill: "Application",
    reference: "/bar/governmental-transactions-and-items/deriving-government-wide-financial-statements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "operating-statement",
        "Governmental Funds Operating Statement",
        p(
          "**Maple Hollow County**\n**Statement of Revenues, Expenditures, and Changes in Fund Balances, Total Governmental Funds (condensed)**\n**Year Ended June 30, Year 2**",
        ),
        table(
          ["", "Amount ($)"],
          [
            ["**Revenues**", ""],
            ["Property taxes", "24,600,000"],
            ["Sales taxes", "6,200,000"],
            ["Intergovernmental", "4,300,000"],
            ["Charges for services", "2,150,000"],
            ["Investment earnings", "350,000"],
            ["Total revenues", "37,600,000"],
            ["**Expenditures**", ""],
            ["General government", "5,400,000"],
            ["Public safety", "14,800,000"],
            ["Highways and streets", "4,900,000"],
            ["Culture and recreation", "2,300,000"],
            ["Capital outlay", "7,800,000"],
            ["Debt service: principal", "2,600,000"],
            ["Debt service: interest and fiscal charges", "1,480,000"],
            ["Debt service: bond issuance costs", "90,000"],
            ["Total expenditures", "39,370,000"],
            ["Excess (deficiency) of revenues over expenditures", "(1,770,000)"],
            ["**Other financing sources (uses)**", ""],
            ["General obligation bonds issued", "6,000,000"],
            ["Premium on bonds issued", "240,000"],
            ["Proceeds from sale of capital assets", "85,000"],
            ["Transfers in", "1,350,000"],
            ["Transfers out", "(1,350,000)"],
            ["Total other financing sources (uses)", "6,325,000"],
            ["**Net change in fund balances**", "**4,555,000**"],
            ["Fund balances, July 1, Year 1", "18,240,000"],
            ["Fund balances, June 30, Year 2", "22,795,000"],
          ],
          { widths: [460, 180], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "notes",
        "Capital Asset and Debt Notes",
        p("**Maple Hollow County**\n**Governmental activities: capital asset and long-term debt information, year ended June 30, Year 2**"),
        ul(
          "All $7,800,000 of capital outlay expenditures were for assets above the county's $5,000 capitalization threshold. Depreciation expense of governmental activities for the year was $4,350,000.",
          "On March 12, Year 2, the county sold road equipment for $85,000. The equipment had cost $410,000 and had accumulated depreciation of $290,000 on the date of sale.",
          "On June 20, Year 2, a developer deeded the county 12 acres of land for a park, at no cost to the county. The developer had paid $480,000 for the land. Its acquisition value when the county accepted it was $650,000.",
          "On July 1, Year 1, the county issued $6,000,000 of 20-year general obligation bonds at 104. Interest is paid each December 31 and June 30. The county amortizes the premium by the straight-line method, which does not differ materially from the effective interest method.",
          "The $90,000 of bond issuance costs were underwriting and legal fees. The county bought no bond insurance.",
          "Interest accrued but not yet due on the county's other general obligation bonds was $310,000 at July 1, Year 1, and $355,000 at June 30, Year 2.",
        ),
      ),
      exhibit(
        "email",
        "Email from Finance Director",
        fields(
          ["From:", "Finance Director, Maple Hollow County"],
          ["To:", "Senior accountant"],
          ["Sent:", "August 14, Year 2"],
          ["Subject:", "Other items for the reconciliation"],
        ),
        p("Here are the rest of the items you asked about:"),
        ul(
          "Compensated absences of governmental activities, none of which had matured: $3,120,000 at July 1, Year 1, and $3,275,000 at June 30, Year 2.",
          "The governmental funds' pension expenditures equal the county's required contributions of $2,900,000, all paid during the year. Pension expense of governmental activities under GASB 68 is $3,380,000.",
          "Property taxes: deferred inflows for taxes levied for Year 2 and earlier years that we do not expect to collect within 60 days were $940,000 at July 1, Year 1, and $1,060,000 at June 30, Year 2. We also hold $300,000 of taxes levied for the fiscal year beginning July 1, Year 2, that owners paid early; there were none a year ago.",
          "The transfers were from the General Fund to the Debt Service Fund.",
          "We have no internal service funds.",
        ),
      ),
    ],
    body: [
      p(
        "Maple Hollow County (a county) is preparing its annual financial report for the fiscal year ended June 30, Year 2. You are a senior accountant in the county's finance office, completing the reconciliation of the net change in fund balances of the governmental funds to the change in net position of governmental activities. A staff accountant has entered the first five lines. Complete the rest using the exhibits above.",
      ),
      ul(
        "In column B, enter the amount of each item in column A. Enter an item that increases the change in net position as a positive number, and an item that decreases it as a negative number, using a leading minus sign.",
        "If an item is not a reconciling item, enter a zero.",
        "Enter whole numbers.",
      ),
      grid("reconciliation", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [cell("Net change in fund balances, total governmental funds"), cell("4,555,000", "right")],
        [cell("Capital outlay reported as expenditures"), cell("7,800,000", "right")],
        [cell("Depreciation expense"), cell("(4,350,000)", "right")],
        [cell("Principal repayments reported as expenditures"), cell("2,600,000", "right")],
        [cell("Increase in accrued interest payable"), cell("(45,000)", "right")],
        [
          cell("Sale of road equipment"),
          num(
            -120000,
            "The funds reported the $85,000 of proceeds as an other financing source. Government-wide, equipment with a book value of $410,000 - $290,000 = $120,000 was given up for $85,000, a $35,000 loss. Removing the proceeds (-$85,000) and recording the loss (-$35,000) gives -$120,000, the book value of what was sold. Entering only the loss would leave the proceeds in the change in net position.",
          ),
        ],
        [
          cell("Land donated by a developer"),
          num(
            650000,
            "No current financial resources changed hands, so the funds recorded nothing. Government-wide, the land is recorded at its $650,000 acquisition value, with capital grants and contributions revenue of the same amount, so +$650,000. The developer's $480,000 cost does not matter, and land is not depreciated.",
          ),
        ],
        [
          cell("General obligation bonds issued, including the premium"),
          num(
            -6240000,
            "The funds reported the $6,000,000 face amount and the $240,000 premium ($6,000,000 × 4%) as other financing sources. Government-wide, both are part of the debt, not revenue, so both are removed: -$6,240,000.",
          ),
        ],
        [
          cell("Amortization of the bond premium"),
          num(
            12000,
            "$240,000 ÷ 20 years = $12,000. Amortizing the premium makes interest expense $12,000 less than the interest expenditures the funds recorded, so it increases the change in net position. Interest on these bonds was paid on June 30, so they add nothing to accrued interest.",
          ),
        ],
        [
          cell("Bond issuance costs"),
          num(
            0,
            "Underwriting and legal fees are debt service expenditures in the funds, and GASB 65 expenses them when incurred government-wide too. Both bases charge the $90,000 in the same year, so it is not a reconciling item. Only prepaid bond insurance, which the county did not buy, would be.",
          ),
        ],
        [
          cell("Transfers between governmental funds"),
          num(
            0,
            "The $1,350,000 transfer in and transfer out offset in the total governmental funds column, and both sides are inside governmental activities, where they are eliminated. Neither changes fund balances in total or net position: 0.",
          ),
        ],
        [
          cell("Compensated absences"),
          num(
            -155000,
            "The funds record expenditures only for leave that has matured. Government-wide, the expense is the leave earned, so the increase in the liability, $3,275,000 - $3,120,000 = $155,000, is expense the funds did not record: -$155,000.",
          ),
        ],
        [
          cell("Pensions"),
          num(
            -480000,
            "The reconciling item is the contributions reported as expenditures less pension expense under GASB 68: $2,900,000 - $3,380,000 = -$480,000. Pension expense exceeded what the funds charged, so the item reduces the change in net position.",
          ),
        ],
        [
          cell("Property taxes reported as deferred inflows in the funds"),
          num(
            120000,
            "Only unavailable revenue reconciles. Taxes earned but not available rose by $1,060,000 - $940,000 = $120,000; government-wide they are revenue already, so +$120,000. The $300,000 levied for next year is a deferred inflow on both bases because its time requirement is not met, so it is not a reconciling item.",
          ),
        ],
        [
          cell("**Change in net position of governmental activities**"),
          num(
            4347000,
            "$4,555,000 + $7,800,000 - $4,350,000 + $2,600,000 - $45,000 - $120,000 + $650,000 - $6,240,000 + $12,000 + $0 + $0 - $155,000 - $480,000 + $120,000 = $4,347,000.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00045",
    title: "Proprietary funds: statement of revenues, expenses, and changes in fund net position",
    blueprint: "III-A-3",
    skill: "Application",
    reference: "/bar/governmental-financial-statements/proprietary-funds-financial-statements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "trial-balance",
        "Trial Balance Excerpt",
        p(
          "**Stonebridge City Electric Utility Fund**\n**Revenue, expense, and other activity accounts (after adjustments)**\n**Year Ended December 31, Year 3**",
        ),
        table(
          ["Account", "Debit ($)", "Credit ($)"],
          [
            ["Charges for electric service", "", "18,400,000"],
            ["Connection fees", "", "260,000"],
            ["Investment income", "", "240,000"],
            ["Gain on sale of line trucks", "", "70,000"],
            ["State energy assistance grant", "", "500,000"],
            ["Federal substation grant", "", "1,200,000"],
            ["Purchased power", "9,800,000", ""],
            ["Personnel services", "3,600,000", ""],
            ["Depreciation", "2,100,000", ""],
            ["Repairs and maintenance", "950,000", ""],
            ["Interest expense on revenue bonds", "1,150,000", ""],
            ["Transfer out to General Fund", "750,000", ""],
            ["Tornado damage to Eastside substation", "600,000", ""],
          ],
          { widths: [380, 150, 150], align: ["left", "right", "right"] },
        ),
        p("Fund net position at January 1, Year 3, was $41,350,000."),
      ),
      exhibit(
        "controller-notes",
        "Notes from the Utility Controller",
        fields(
          ["To:", "Senior accountant"],
          ["From:", "Utility controller"],
          ["Date:", "February 3, Year 4"],
          ["Subject:", "Background for the Year 3 operating statement"],
        ),
        ul(
          "Connection fees recover only our cost of connecting new customers to the system.",
          "Idle cash is invested in U.S. Treasury securities. We do not lend money as part of our business.",
          "We sold four used line trucks in Year 3 at a gain.",
          "The state energy assistance grant reimburses us for the discounts we give low-income customers. The state receives no goods or services in return, and the grant keeps those customers' rates lower than they would otherwise be.",
          "The federal grant could be spent only on upgrading the Eastside substation. The upgrade was finished in Year 3.",
          "The transfer to the General Fund is our annual payment in lieu of property taxes, set by city ordinance.",
          "In April, Year 3, a tornado destroyed part of the Eastside substation. It was the first tornado to strike the city in more than 40 years, and the damage was not insured.",
          "During Year 3 we repaid $1,400,000 of revenue bond principal and bought transformers for $2,300,000, which we capitalized.",
        ),
      ),
    ],
    body: [
      p(
        "Stonebridge City (a city) reports its electric utility in an enterprise fund, which is a major fund. You are a senior accountant preparing the fund's statement of revenues, expenses, and changes in fund net position for the year ended December 31, Year 3, under current GASB standards, from the exhibits above.",
      ),
      p(
        "**Part 1.** For each item in column A, select in column B where Stonebridge City should report it in the utility fund's statement of revenues, expenses, and changes in fund net position. " +
          ANY_TIMES,
      ),
      grid("classify", [430, 390], [
        [head("Item"), head("Reported as")],
        [
          cell("Connection fees, $260,000"),
          srec(
            "Operating revenue",
            "Under GASB 103, operating items are everything outside a closed list of nonoperating categories (subsidies, contributions to endowments, financing, disposals of capital assets and inventory, and investment income and expenses). Fees that only recover the cost of connecting customers are none of these. Fees that also paid for system capacity would be capital contributions.",
          ),
        ],
        [
          cell("Interest expense on revenue bonds, $1,150,000"),
          srec(
            "Other nonoperating revenue or expense",
            "Interest is a financing expense, one of GASB 103's nonoperating categories, even though the bonds paid for the utility's plant. It is not a subsidy, so it falls among the other nonoperating revenues and expenses below the subtotal for operating income (loss) and noncapital subsidies.",
          ),
        ],
        [
          cell("State energy assistance grant, $500,000"),
          srec(
            "Noncapital subsidy",
            "Resources received from a party that gets nothing in return and that keep the fund's fees lower than they would otherwise be are a subsidy. The grant is for operations, not capital, so it is a noncapital subsidy, reported right after operating income (loss).",
          ),
        ],
        [
          cell("Transfer out to the General Fund, $750,000"),
          srec(
            "Noncapital subsidy",
            "GASB 103 treats all transfers not restricted for capital as subsidies. The payment in lieu of taxes is a transfer out, so it is a negative noncapital subsidy, not an operating expense. The superseded GASB 34 format listed transfers at the bottom of the statement.",
          ),
        ],
        [
          cell("Federal substation grant, $1,200,000"),
          srec(
            "Other nonoperating revenue or expense",
            "A grant restricted to a capital asset is a capital contribution. Capital contributions are reported with the other nonoperating revenues and expenses, after the subtotal for operating income (loss) and noncapital subsidies, not as noncapital subsidies.",
          ),
        ],
        [
          cell("Tornado damage to the Eastside substation, $600,000"),
          srec(
            "Unusual or infrequent item",
            "A tornado, the first in more than 40 years, is infrequent in occurrence, so the loss is an unusual or infrequent item, shown separately as the last flow before the change in fund net position. GASB 103 replaced extraordinary and special items with this one category.",
          ),
        ],
        [
          cell("Repayment of revenue bond principal, $1,400,000"),
          srec(
            "Not reported in this statement",
            "A proprietary fund uses the accrual basis, so repaying principal only reduces the bond liability. It is a financing outflow in the statement of cash flows, not an expense. The capitalized transformers are likewise assets, not expenses.",
          ),
        ],
      ]),
      p(
        "**Part 2.** In column B, enter the amount of each subtotal in column A. Enter whole numbers. Enter a loss or a decrease as a negative number, using a leading minus sign.",
      ),
      grid("subtotals", [520, 300], [
        [head("Subtotal"), head("Amount ($)")],
        [
          cell("Operating income (loss)"),
          num(
            2210000,
            "Operating revenues are $18,400,000 + $260,000 = $18,660,000. Operating expenses are purchased power, personnel services, depreciation, and repairs: $9,800,000 + $3,600,000 + $2,100,000 + $950,000 = $16,450,000. $18,660,000 - $16,450,000 = $2,210,000.",
          ),
        ],
        [
          cell("Operating income (loss) and noncapital subsidies"),
          num(
            1960000,
            "Operating income of $2,210,000, plus the $500,000 state grant, less the $750,000 transfer out: $1,960,000.",
          ),
        ],
        [
          cell("Increase (decrease) in fund net position"),
          num(
            1720000,
            "Other nonoperating items are investment income $240,000 - interest $1,150,000 + gain $70,000 + capital grant $1,200,000 = $360,000, so income before unusual or infrequent items is $1,960,000 + $360,000 = $2,320,000. Less the $600,000 tornado loss: $1,720,000. Bond principal and the transformers are not in the statement.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00046",
    title: "Fiduciary funds: additions and deductions of a pension trust fund and a custodial fund",
    blueprint: "III-A-4",
    skill: "Application",
    reference: "/bar/governmental-financial-statements/fiduciary-funds-financial-statements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "retirement",
        "Retirement System Activity",
        p(
          "**Oakmont County Employees' Retirement System**\n**Pension trust fund activity, fiscal year ended June 30, Year 2**",
        ),
        table(
          ["Item", "Amount ($)"],
          [
            ["Net position restricted for pensions, July 1, Year 1", "118,400,000"],
            [
              "Employer contributions received in cash, including $500,000 for June, Year 1, payroll that was receivable at June 30, Year 1",
              "6,200,000",
            ],
            [
              "Employer contributions for June, Year 2, payroll, legally due at June 30, Year 2, and received July 10, Year 2",
              "540,000",
            ],
            ["Member contributions withheld from pay and received", "2,750,000"],
            ["Interest and dividends", "1,680,000"],
            ["Net increase in the fair value of investments", "3,900,000"],
            ["Investment management and custodial fees", "410,000"],
            [
              "Benefits paid in cash, including $600,000 of June, Year 1, benefits that were payable at June 30, Year 1",
              "7,350,000",
            ],
            ["June, Year 2, benefits, payable at June 30, Year 2, and paid July 3, Year 2", "620,000"],
            ["Refunds of contributions to members who left county employment", "280,000"],
            ["Actuarial, audit, and staff costs of administering the plan", "360,000"],
          ],
          { widths: [520, 160], align: ["left", "right"] },
        ),
        p(
          "The system is a single-employer defined benefit plan administered through a qualifying trust. The actuary measured the total pension liability at $163,000,000 at June 30, Year 2. Oakmont County, as employer, reports a net pension liability of $38,450,000 in its government-wide statements.",
        ),
      ),
      exhibit(
        "treasurer",
        "Memo from County Treasurer",
        fields(
          ["To:", "Senior accountant"],
          ["From:", "County treasurer"],
          ["Date:", "July 20, Year 2"],
          ["Subject:", "Amounts we collected for others in fiscal Year 2"],
        ),
        p(
          "1. We bill and collect property taxes for the county and for the Oakmont, Fernvale, and Ridge Valley school districts, which are independent governments. In fiscal Year 2 we collected $41,800,000 for the school districts and $18,600,000 for the county's own general levy, which went to the General Fund. We remitted $40,900,000 to the districts during the year.",
        ),
        p(
          "2. At June 30, Year 2, we still held $900,000 of the districts' taxes. The Fernvale district had requested its $650,000 share on June 26, and we paid it on July 2. The other $250,000 will be released when the other two districts file disbursement requests, which neither had done by June 30.",
        ),
        p(
          "3. We received $1,200,000 of state aid for the Cedar Run Fire District, an independent government that the state selected, and forwarded all of it within ten days. We have no monitoring duties, no matching requirement, and no liability for costs the state disallows.",
        ),
        p(
          "4. We received a $750,000 federal grant to pass to nonprofit food banks. The county chooses which food banks receive the money and monitors how they spend it.",
        ),
        p(
          "5. I also invest cash for the three school districts in the county's investment pool. The pool is held under a trust agreement that dedicates each participant's share to that participant and protects it from the county's creditors.",
        ),
        p("The custodial fund, which reports all of our custodial activities, held nothing at July 1, Year 1."),
      ),
    ],
    body: [
      p(
        "Oakmont County (a county) is preparing its fiduciary fund statements for the fiscal year ended June 30, Year 2. It reports its employees' retirement system in a pension trust fund and the resources it collects for other governments in a custodial fund. You are a senior accountant preparing the statement of changes in fiduciary net position and the related amounts, using the exhibits above.",
      ),
      p(
        "**Part 1.** In column B, enter the amount that the pension trust fund should report for each item in column A. Enter whole numbers.",
      ),
      grid("pension", [520, 300], [
        [head("Pension trust fund"), head("Amount ($)")],
        [
          cell("Additions: employer contributions"),
          num(
            6240000,
            "Fiduciary funds use the accrual basis, and contributions are recognized when they are legally due. Cash received of $6,200,000, less the $500,000 that belonged to Year 1, plus the $540,000 due for June, Year 2: $6,240,000.",
          ),
        ],
        [
          cell("Additions: net investment income"),
          num(
            5170000,
            "Net investment income is the change in fair value plus interest and dividends, less investment expense: $3,900,000 + $1,680,000 - $410,000 = $5,170,000. Investment management and custodial fees reduce investment income within additions; they are not deductions.",
          ),
        ],
        [
          cell("Deductions: benefit payments"),
          num(
            7370000,
            "Benefits are deductions when they are due and payable. Cash paid of $7,350,000, less the $600,000 of Year 1 benefits, plus the $620,000 payable for June, Year 2: $7,370,000.",
          ),
        ],
        [
          cell("Net position restricted for pensions, June 30, Year 2"),
          num(
            124550000,
            "Additions are $6,240,000 + $2,750,000 + $5,170,000 = $14,160,000. Deductions are $7,370,000 of benefits + $280,000 of refunds + $360,000 of administrative expense = $8,010,000. $118,400,000 + $14,160,000 - $8,010,000 = $124,550,000. The total and net pension liabilities appear in the plan's notes and the county's own statements, not in this net position.",
          ),
        ],
      ]),
      p(
        "**Part 2.** In column B, enter the amount that the custodial fund should report for each item in column A. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("custodial", [520, 300], [
        [head("Custodial fund"), head("Amount ($)")],
        [
          cell("Total additions"),
          num(
            43000000,
            "Property taxes collected for the school districts, $41,800,000, plus the $1,200,000 of state aid for the fire district, for which the county is only a cash conduit: $43,000,000. The county's own $18,600,000 levy is General Fund revenue, and the food bank grant is not a custodial activity.",
          ),
        ],
        [
          cell("Total deductions"),
          num(
            42750000,
            "Remittances of $40,900,000, plus the $650,000 Fernvale had requested by June 30, which is a liability because a demand for payment compels the county to pay, plus the $1,200,000 forwarded to the fire district: $42,750,000.",
          ),
        ],
        [
          cell("Net position restricted for individuals, organizations, and other governments, June 30, Year 2"),
          num(
            250000,
            "$43,000,000 - $42,750,000 = $250,000, the taxes that will be released only when the other two districts file requests. No event yet compels the county to pay them, so they are net position, not a liability.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each resource in column A, select in column B the fund in which Oakmont County should report it. " +
          ANY_TIMES,
      ),
      grid("funds", [470, 350], [
        [head("Resource"), head("Fund")],
        [
          cell("State aid of $1,200,000 for the Cedar Run Fire District"),
          fiduciaryFund(
            "Custodial fund",
            "A pass-through grant is fiduciary only when the government is a cash conduit, with no administrative involvement (choosing or monitoring recipients) and no direct financial involvement (matching or liability for disallowed costs). The county has neither, so the aid is an addition and a deduction of the custodial fund.",
          ),
        ],
        [
          cell("Federal grant of $750,000 for nonprofit food banks"),
          fiduciaryFund(
            "Governmental fund, such as a special revenue fund",
            "Choosing which food banks receive the money and monitoring how they spend it is administrative involvement, so the county reports the grant as its own revenue and the payments as expenditures in a governmental fund, usually a special revenue fund, not as a fiduciary activity.",
          ),
        ],
        [
          cell("The school districts' share of the county's investment pool"),
          fiduciaryFund(
            "Investment trust fund",
            "The external portion of an investment pool that the government operates is fiduciary. Because it is held in a qualifying trust that dedicates each share to its participant and protects it from the county's creditors, it is reported in an investment trust fund; without such a trust it would be a custodial fund.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00047",
    title: "Infrastructure: depreciation versus the modified approach",
    blueprint: "III-C-3",
    skill: "Application",
    reference: "/bar/governmental-transactions-and-items/capital-assets-and-infrastructure",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policies",
        "Infrastructure Policies",
        fields(
          ["To:", "Senior accountant"],
          ["From:", "Director of Public Works, Fernbrook County"],
          ["Date:", "January 22, Year 7"],
          ["Subject:", "Roads and bridges for the Year 6 annual report"],
        ),
        p("1. **Roads.** The county has reported its road network under the modified approach since Year 1. Our asset management system keeps a complete inventory of the roads and estimates each year what we need to spend to keep them at the condition level the Board of Commissioners established: an average pavement condition index (PCI) of at least 70 on a 100-point scale."),
        p("2. Our engineers complete a condition assessment of the whole road network every two years. The results were: Year 0 (the baseline before we adopted the approach), 79; Year 2, 77; Year 4, 75; and Year 6 (completed in October), 73."),
        p("3. The roads were carried at $82,000,000 at January 1, Year 6. Had the county depreciated them, straight-line depreciation for Year 6 would have been $2,400,000."),
        p("4. **Bridges.** The county depreciates its bridges by the straight-line method, with no residual value, starting in the month a bridge is placed in service. The existing bridges cost $48,000,000, have 50-year useful lives, and had accumulated depreciation of $19,200,000 at January 1, Year 6. None was retired or became fully depreciated during Year 6."),
      ),
      exhibit(
        "costs",
        "Year 6 Road and Bridge Costs",
        p("**Fernbrook County**\n**Road and bridge costs paid from governmental funds, year ended December 31, Year 6**"),
        table(
          ["Project", "Network", "Amount ($)"],
          [
            ["Resurfacing 140 lane-miles to keep them at their current condition", "Roads", "2,650,000"],
            ["Crack sealing and pothole repairs", "Roads", "420,000"],
            ["Widening Route 9 from two lanes to four to increase its traffic capacity", "Roads", "3,800,000"],
            ["Repainting and sealing the decks of six bridges", "Bridges", "310,000"],
            [
              "Building the new Millrace Creek bridge, placed in service July 1, Year 6, with an estimated useful life of 40 years",
              "Bridges",
              "6,000,000",
            ],
            ["**Total**", "", "**13,180,000**"],
          ],
          { widths: [430, 110, 140], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "preservation",
        "Preservation Cost Schedule",
        p("**Fernbrook County road network**\n**Estimated amount needed to preserve the roads at the established condition level, and amount expensed**"),
        table(
          ["Year", "Estimated ($)", "Expensed ($)"],
          [
            ["Year 1", "2,800,000", "2,750,000"],
            ["Year 2", "2,900,000", "2,880,000"],
            ["Year 3", "2,950,000", "2,900,000"],
            ["Year 4", "3,100,000", "3,050,000"],
            ["Year 5", "3,200,000", "3,120,000"],
            ["Year 6", "3,300,000", "To be completed"],
          ],
          { widths: [160, 200, 200], align: ["left", "right", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Fernbrook County (a county) reports its roads and bridges as infrastructure assets of its governmental activities. You are a senior accountant preparing the infrastructure amounts for the county's government-wide statements and required supplementary information (RSI) for the year ended December 31, Year 6, using the exhibits above.",
      ),
      p(
        "**Part 1.** For each Year 6 cost in column A, select in column B how Fernbrook County should report it in its government-wide statements. " +
          ANY_TIMES,
      ),
      grid("treatment", [470, 350], [
        [head("Cost"), head("Treatment")],
        [
          cell("Resurfacing 140 lane-miles of road, $2,650,000"),
          infraCost(
            "Expense when incurred",
            "The roads are reported under the modified approach, so they are not depreciated, and costs to preserve them at the established condition level, such as resurfacing, are expensed as incurred.",
          ),
        ],
        [
          cell("Widening Route 9, $3,800,000"),
          infraCost(
            "Capitalize without depreciating",
            "Additions and improvements that increase a network's capacity or efficiency are capitalized even under the modified approach. Because the road network is not depreciated, the new lanes are not depreciated either.",
          ),
        ],
        [
          cell("Repainting and sealing six bridge decks, $310,000"),
          infraCost(
            "Expense when incurred",
            "The bridges are depreciated, and repairs and maintenance that neither add capacity nor extend their useful lives are expensed. The modified approach does not apply to the bridges.",
          ),
        ],
        [
          cell("Building the Millrace Creek bridge, $6,000,000"),
          infraCost(
            "Capitalize and depreciate",
            "A new bridge is an addition to the bridge network, which the county depreciates, so it is capitalized and depreciated over its 40-year life from July 1, Year 6.",
          ),
        ],
      ]),
      p("**Part 2.** In column B, enter the amount of each item in column A. Enter whole numbers."),
      grid("amounts", [520, 300], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Total Year 6 expense for the road network in the government-wide statement of activities"),
          num(
            3070000,
            "Under the modified approach the expense is the preservation and maintenance cost, with no depreciation: resurfacing $2,650,000 + crack sealing and pothole repairs $420,000 = $3,070,000. The $2,400,000 of hypothetical depreciation is not recorded, and the widening is capitalized.",
          ),
        ],
        [
          cell("Year 6 depreciation expense for bridges"),
          num(
            1035000,
            "Existing bridges: $48,000,000 ÷ 50 = $960,000. Millrace Creek bridge: $6,000,000 ÷ 40 × 6/12 = $75,000. Total $960,000 + $75,000 = $1,035,000. The repainting is expensed, not added to the bridges' cost.",
          ),
        ],
        [
          cell("Infrastructure (roads and bridges), net of accumulated depreciation, December 31, Year 6"),
          num(
            119565000,
            "Roads: $82,000,000 + $3,800,000 widening = $85,800,000, not depreciated. Bridges: $48,000,000 + $6,000,000 - ($19,200,000 + $1,035,000) = $33,765,000. Total $85,800,000 + $33,765,000 = $119,565,000.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each item in column A, select the best answer in column B. Each row has its own list.",
      ),
      grid("rsi", [430, 390], [
        [head("Item"), head("Answer")],
        [
          cell("The condition assessments that the county presents as RSI in its Year 6 annual report"),
          pick(
            ["Year 6 only", "Years 4 and 6", "Years 2, 4, and 6", "Years 0, 2, 4, and 6"],
            "Years 2, 4, and 6",
            "RSI under the modified approach presents the results of the three most recent complete condition assessments, with their dates. Here those are Year 2 (77), Year 4 (75), and Year 6 (73). The Year 0 baseline is older than the three most recent.",
          ),
        ],
        [
          cell("The years for which the county presents estimated and actual preservation costs as RSI in its Year 6 annual report"),
          pick(
            ["Year 6 only", "Years 4 through 6", "Years 2 through 6", "Years 1 through 6"],
            "Years 2 through 6",
            "The comparison of the estimated amount needed to preserve the network with the amount actually expensed covers each of the past five reporting periods: Years 2 through 6. Year 1 has dropped off.",
          ),
        ],
        [
          cell(
            "The director warns that the roads may fall below a PCI of 70 if spending stays at the Year 6 level. If the county later concludes that it no longer meets the modified approach requirements, how should it account for the road network?",
          ),
          pick(
            [
              "Continue the modified approach and explain the shortfall in RSI",
              "Begin depreciating the network prospectively, as a change in accounting estimate",
              "Restate prior years to record depreciation, as a change in accounting principle",
              "Record an impairment loss for the decline in condition",
            ],
            "Begin depreciating the network prospectively, as a change in accounting estimate",
            "The modified approach is available only while its requirements are met. When they stop being met, the government starts depreciating the network prospectively and accounts for the switch as a change in accounting estimate, so prior years are not restated. A decline in condition is not by itself an impairment.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00048",
    title: "Net position: net investment in capital assets, restricted, and unrestricted",
    blueprint: "III-C-1",
    skill: "Application",
    reference: "/bar/governmental-transactions-and-items/net-position-and-components",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "balances",
        "Governmental Activities Balances",
        p("**Briarwood City**\n**Governmental activities: balances before net position is classified**\n**December 31, Year 3**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Cash and investments", "14,620,000"],
            ["Receivables, net", "7,050,000"],
            ["Capital assets, net of accumulated depreciation and amortization", "57,500,000"],
            ["Deferred outflows of resources: pensions", "3,400,000"],
            ["Deferred outflows of resources: loss on refunding", "450,000"],
            ["Accounts payable", "1,280,000"],
            ["Accrued interest payable", "160,000"],
            ["Bonds, leases, and other long-term debt (see the Long-Term Debt Schedule)", "32,950,000"],
            ["Compensated absences", "1,900,000"],
            ["Net pension liability", "14,200,000"],
            ["Deferred inflows of resources: pensions", "1,600,000"],
            ["Deferred inflows of resources: property taxes levied for Year 4", "5,200,000"],
          ],
          { widths: [480, 180], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "memo",
        "Memo from Finance Director",
        fields(
          ["To:", "Senior accountant"],
          ["From:", "Finance Director, Briarwood City"],
          ["Date:", "February 10, Year 4"],
          ["Subject:", "Background for classifying net position"],
        ),
        p("Cash and investments of $14,620,000 consist of:"),
        ul(
          "$3,200,000 of unspent proceeds of the bonds issued in Year 3 for the new public works facility. The bond covenants require the proceeds to be spent on the facility.",
          "$900,000 in the debt service account that the bond covenants require us to keep for principal and interest.",
          "$750,000 of an unspent state grant that the state requires us to spend on road repairs. All of the grant's eligibility requirements have been met.",
          "$420,000 of the city's share of state motor fuel taxes, which state law requires us to spend on road maintenance.",
          "$280,000 of hotel occupancy taxes. The city ordinance that levies the tax legally requires it to be spent on tourism promotion.",
          "$1,500,000 of cemetery perpetual care principal that the donors required us to keep intact permanently, and $95,000 of its earnings, which the donors require us to spend on upkeep of the cemetery.",
          "$600,000 that the City Council set aside by resolution for park improvements. The Council can redirect it by another resolution.",
          "$6,875,000 of other cash and investments, which may be used for any purpose.",
        ),
        p("Receivables include the $5,200,000 of property taxes levied in December, Year 3, to finance Year 4. Capital assets include $4,800,000 of construction in progress on the public works facility and $1,100,000 of lease assets."),
        p("Of the accounts payable, $130,000 is for road repairs and will be paid from the state grant. The rest will be paid from unrestricted resources. The accrued interest will be paid from the debt service account."),
      ),
      exhibit(
        "debt",
        "Long-Term Debt Schedule",
        p("**Briarwood City**\n**Governmental activities: bonds, leases, and other long-term debt, December 31, Year 3**"),
        table(
          ["Debt", "Amount ($)"],
          [
            ["General obligation bonds issued in Year 3 for the public works facility", "8,000,000"],
            ["Refunding bonds issued in Year 2 to retire the bonds that financed City Hall", "12,500,000"],
            ["Unamortized premium on the refunding bonds", "300,000"],
            ["Pension obligation bonds", "6,000,000"],
            ["General obligation bonds issued in Year 1, all proceeds spent", "5,000,000"],
            ["Lease liabilities", "1,150,000"],
            ["**Total**", "**32,950,000**"],
          ],
          { widths: [480, 180], align: ["left", "right"] },
        ),
        p("The $450,000 deferred outflow of resources is the unamortized loss on the Year 2 refunding of the City Hall bonds. Of the proceeds of the Year 1 bonds, 80% paid for road reconstruction and 20% paid a legal settlement."),
      ),
    ],
    body: [
      p(
        "Briarwood City (a city) is preparing its government-wide statement of net position at December 31, Year 3. You are a senior accountant classifying the net position of the city's governmental activities, using the exhibits above.",
      ),
      ul(
        "In column B, enter the amount of each net position component or total in column A.",
        "Enter whole numbers. If an amount is zero, enter a zero.",
        "Enter a deficit as a negative number, using a leading minus sign.",
      ),
      grid("net-position", [540, 280], [
        [head("Governmental activities, December 31, Year 3"), head("Amount ($)")],
        [
          cell("Net investment in capital assets"),
          num(
            35200000,
            "Capital assets of $57,500,000, less the capital-related debt attributable to them: Year 3 bonds $8,000,000 - $3,200,000 unspent = $4,800,000; refunding bonds and premium $12,800,000 (they take the character of the City Hall bonds); 80% × $5,000,000 = $4,000,000; leases $1,150,000. Plus the $450,000 deferred loss on the capital-related refunding. $57,500,000 - $4,800,000 - $12,800,000 - $4,000,000 - $1,150,000 + $450,000 = $35,200,000.",
          ),
        ],
        [
          cell("Restricted for transportation"),
          num(
            1040000,
            "The unspent state grant for road repairs ($750,000) less the $130,000 of repair bills payable from it, plus the motor fuel taxes restricted by state law ($420,000): $620,000 + $420,000 = $1,040,000. Restricted net position is restricted assets less the liabilities paid from them.",
          ),
        ],
        [
          cell("Restricted for debt service"),
          num(
            740000,
            "The debt service account is restricted by bond covenants, a creditor restriction. $900,000 less the $160,000 of accrued interest to be paid from it = $740,000.",
          ),
        ],
        [
          cell("Restricted for tourism promotion"),
          num(
            280000,
            "The hotel tax ordinance both levies the tax and legally requires its use for tourism promotion, so the $280,000 is restricted by enabling legislation.",
          ),
        ],
        [
          cell("Restricted for capital projects"),
          num(
            0,
            "The $3,200,000 of debt attributable to the unspent bond proceeds is left out of net investment in capital assets and placed in the same component as the unspent cash. There the $3,200,000 of restricted cash and the $3,200,000 of debt offset, leaving $0.",
          ),
        ],
        [
          cell("Restricted for cemetery perpetual care: nonexpendable"),
          num(
            1500000,
            "The principal the donors require to be kept intact permanently, $1,500,000, is reported as nonexpendable restricted net position.",
          ),
        ],
        [
          cell("Restricted for cemetery perpetual care: expendable"),
          num(
            95000,
            "The $95,000 of earnings may be spent, but only on cemetery upkeep, so it is expendable restricted net position.",
          ),
        ],
        [
          cell("Unrestricted (deficit)"),
          num(
            -13125000,
            "Total net position less the other components: $25,730,000 - $35,200,000 - $1,040,000 - $740,000 - $280,000 - $0 - $1,500,000 - $95,000 = -$13,125,000. The Council's $600,000 park set-aside is the city's own constraint, so it stays unrestricted, as do the pension obligation bonds and the 20% of the Year 1 bonds that paid the settlement.",
          ),
        ],
        [
          cell("**Total net position**"),
          num(
            25730000,
            "Assets $14,620,000 + $7,050,000 + $57,500,000 = $79,170,000, plus deferred outflows $3,850,000, less liabilities $1,280,000 + $160,000 + $32,950,000 + $1,900,000 + $14,200,000 = $50,490,000, less deferred inflows $6,800,000: $79,170,000 + $3,850,000 - $50,490,000 - $6,800,000 = $25,730,000.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00049",
    title: "Leases and subscription-based IT arrangements: fund and government-wide amounts",
    blueprint: "III-C-7",
    skill: "Application",
    reference: "/bar/governmental-transactions-and-items/expenditures-and-expenses",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "lease",
        "Equipment Lease Summary",
        p("**Larkspur City General Fund**\n**Summary of equipment rental contracts, Year 2**"),
        p("1. **Street maintenance equipment.** On January 1, Year 2, the city began a noncancelable five-year lease of street maintenance equipment from Tri-County Equipment Finance. The city pays $125,000 on each December 31, beginning December 31, Year 2, and made the Year 2 payment on time."),
        p("2. Ownership stays with the lessor, and the lease has no purchase option or option to extend. The equipment has a useful life of 10 years and a fair value of $590,000 at commencement. There were no payments before commencement, initial direct costs, or lease incentives."),
        p("3. The rate implicit in the lease cannot be readily determined. The city's incremental borrowing rate is 5%."),
        p("4. **Backhoe.** On April 1, Year 2, the city rented a backhoe for nine months at $6,000 a month, paid at the end of each month. The contract has no option to extend or to purchase."),
      ),
      exhibit(
        "subscription",
        "Permitting System Subscription",
        fields(
          ["To:", "Senior accountant"],
          ["From:", "Director of Information Technology, Larkspur City"],
          ["Date:", "January 18, Year 3"],
          ["Subject:", "Cloud permitting system"],
        ),
        p("On January 1, Year 2, the city began a noncancelable three-year subscription to Cobalt Civic Software's cloud-based permitting system, which the city controls the right to use. We pay Cobalt $80,000 on each December 31, beginning December 31, Year 2, and paid nothing at or before commencement. Cobalt gave us no incentives. The servers and software behind the system have a remaining useful life of at least five years. The city discounts the payments at its 5% incremental borrowing rate."),
        p("The General Fund also paid these costs:"),
        table(
          ["Activity", "When", "Amount ($)"],
          [
            ["Evaluating proposals and choosing the vendor", "September, Year 1", "14,000"],
            ["Configuring the system, coding interfaces, and testing", "November and December, Year 1", "46,140"],
            ["Training permit staff", "January, Year 2", "8,500"],
            ["Troubleshooting after the system went live", "February, Year 2", "3,000"],
          ],
          { widths: [360, 200, 120], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "factors",
        "Present Value Factors",
        p("**Present value of $1 per period at 5%**"),
        table(
          ["Periods", "Ordinary annuity (payments at end of period)", "Annuity due (payments at start of period)"],
          [
            ["3", "2.723248", "2.859410"],
            ["5", "4.329477", "4.545951"],
          ],
          { widths: [120, 280, 280], align: ["left", "right", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Larkspur City (a city) accounts for its equipment rentals and its permitting system subscription in the General Fund, a governmental fund. You are a senior accountant preparing the amounts for the General Fund's statements and for the government-wide statements for the year ended December 31, Year 2, using the exhibits above.",
      ),
      ul(
        "In column B, enter the amount of each item in column A.",
        "Round each amount to the nearest dollar. Compute interest on the rounded lease liability.",
        "If an amount is zero, enter a zero.",
      ),
      p("**Part 1.** General Fund statement of revenues, expenditures, and changes in fund balance."),
      grid("fund", [520, 300], [
        [head("General Fund, Year 2"), head("Amount ($)")],
        [
          cell("Capital outlay expenditure for the street maintenance equipment lease at commencement"),
          num(
            541185,
            "A lease paid from a governmental fund is recorded at commencement as a capital outlay expenditure and an other financing source equal to the initial lease liability: $125,000 × 4.329477 (five payments at the end of each year) = $541,185.",
          ),
        ],
        [
          cell("Debt service expenditures for the street maintenance equipment lease"),
          num(
            125000,
            "Each lease payment is a debt service expenditure for principal and interest: $27,059 of interest + $97,941 of principal = $125,000.",
          ),
        ],
      ]),
      p("**Part 2.** Government-wide statements."),
      grid("government-wide", [520, 300], [
        [head("Government-wide, Year 2"), head("Amount ($)")],
        [
          cell("Amortization expense on the equipment lease asset"),
          num(
            108237,
            "The lease asset equals the $541,185 lease liability, with no prepayments, initial direct costs, or incentives. With no purchase option, it is amortized over the shorter of the lease term (5 years) and the useful life (10 years): $541,185 ÷ 5 = $108,237.",
          ),
        ],
        [
          cell("Interest expense on the equipment lease liability"),
          num(
            27059,
            "$541,185 × 5% = $27,059 for the full year, because the first payment was made at the end of Year 2.",
          ),
        ],
        [
          cell("Equipment lease liability, December 31, Year 2"),
          num(
            443244,
            "The payment reduces the liability by $125,000 - $27,059 = $97,941 of principal: $541,185 - $97,941 = $443,244.",
          ),
        ],
        [
          cell("Expense for the backhoe rental"),
          num(
            54000,
            "The maximum possible term is nine months with no option to extend, so it is a short-term lease: no lease asset or liability. Payments are expensed as made under the contract: 9 × $6,000 = $54,000.",
          ),
        ],
        [
          cell("Subscription asset at commencement"),
          num(
            264000,
            "Subscription liability $80,000 × 2.723248 = $217,860, plus the $46,140 of initial implementation costs (configuration, coding, and testing): $217,860 + $46,140 = $264,000.",
          ),
        ],
        [
          cell("Amortization expense on the subscription asset"),
          num(
            88000,
            "The subscription asset is amortized over the shorter of the subscription term (3 years) and the useful life of the underlying IT assets (at least 5 years): $264,000 ÷ 3 = $88,000.",
          ),
        ],
        [
          cell("Total of the costs listed in the Permitting System Subscription exhibit that are expensed (in Year 1 or Year 2) rather than included in the subscription asset"),
          num(
            25500,
            "Preliminary project costs (choosing the vendor) $14,000, training $8,500, and troubleshooting in the operation stage $3,000 are expensed: $14,000 + $8,500 + $3,000 = $25,500. Only the initial implementation costs are capitalized.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-BAR-00050",
    title: "Government-wide statements: preparing the statement of activities",
    blueprint: "III-A-1",
    skill: "Application",
    reference: "/bar/governmental-financial-statements/government-wide-financial-statements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "trial-balance",
        "Government-Wide Trial Balance",
        p(
          "**City of Ashford Falls**\n**Governmental activities: preclosing trial balance from the government-wide worksheet (economic resources measurement focus, accrual basis, after the conversion entries)**\n**December 31, Year 2**",
        ),
        table(
          ["Account", "Debit ($)", "Credit ($)"],
          [
            ["Cash and investments", "9,850,000", ""],
            ["Property taxes receivable, net", "1,240,000", ""],
            ["Due from other governments", "420,000", ""],
            ["Capital assets, net of accumulated depreciation", "68,900,000", ""],
            ["Deferred outflows of resources, pensions", "2,100,000", ""],
            ["Accounts payable", "", "1,380,000"],
            ["Accrued interest payable", "", "160,000"],
            ["Compensated absences", "", "2,250,000"],
            ["General obligation bonds payable", "", "16,000,000"],
            ["Net pension liability", "", "8,700,000"],
            ["Deferred inflows of resources, pensions", "", "1,320,000"],
            ["Net position, January 1, Year 2", "", "48,300,000"],
            ["Property taxes", "", "11,900,000"],
            ["Sales taxes", "", "3,400,000"],
            ["Motor fuel tax", "", "860,000"],
            ["Licenses, permits, and records fees", "", "520,000"],
            ["Traffic fines and forfeitures", "", "380,000"],
            ["Ambulance fees", "", "640,000"],
            ["Recreation program fees and pool admissions", "", "470,000"],
            ["State grant: police training and road repairs", "", "500,000"],
            ["State revenue-sharing aid", "", "900,000"],
            ["State grant: community outreach and youth programs", "", "240,000"],
            ["Federal grant: Mill Street bridge reconstruction", "", "1,500,000"],
            ["Capital contributions: donated park land", "", "650,000"],
            ["Investment earnings", "", "310,000"],
            ["State disaster grant: tornado cleanup", "", "600,000"],
            ["Transfer in from the Water and Sewer Fund", "", "450,000"],
            ["Expenses: general government", "3,150,000", ""],
            ["Expenses: public safety", "7,480,000", ""],
            ["Expenses: public works", "2,940,000", ""],
            ["Expenses: culture and recreation", "1,260,000", ""],
            ["Depreciation expense", "2,350,000", ""],
            ["Interest expense, general obligation bonds", "640,000", ""],
            ["Tornado cleanup costs", "1,100,000", ""],
            ["**Totals**", "**101,430,000**", "**101,430,000**"],
          ],
          { widths: [null, 150, 150], align: ["left", "right", "right"] },
        ),
        p(
          "The function expense accounts hold salaries, benefits (including compensated absences measured under GASB Statement No. 101 and pension expense), supplies, and contracted services. They include no depreciation or interest.",
        ),
      ),
      exhibit(
        "notes",
        "Notes from the Finance Office",
        fields(
          ["From:", "Finance Director, City of Ashford Falls"],
          ["To:", "Senior accountant"],
          ["Sent:", "February 9, Year 3"],
          ["Subject:", "Background for the Year 2 statement of activities"],
        ),
        p("Here is what you asked about the accounts in the governmental activities trial balance:"),
        ol(
          "**Functions.** We report four functions: general government, public safety (the police and fire departments and the municipal court), public works, and culture and recreation. We do not allocate indirect expenses, and we do not allocate interest on the general obligation bonds to functions.",
          "**Depreciation.** City hall, used by general government, $180,000. The municipal services building, used 80% by the police department and 20% by the parks and recreation department, $250,000. Fire stations and fire trucks, $420,000. Streets, bridges, and storm drains, the general infrastructure that the public works department builds and maintains, $1,200,000. Park buildings and equipment, $300,000.",
          "**Fees and fines.** Licenses, permits, and records fees are collected by the city clerk's office, part of general government. Traffic fines are assessed by the municipal court on tickets written by the police. Ambulance fees are charged by the fire department.",
          "**Motor fuel tax.** The city levies its own tax on motor fuel sold in the city. A city ordinance restricts the proceeds to street maintenance.",
          "**State grants.** The award for the $500,000 police training and road repairs grant specifies $300,000 for police training and $200,000 for road repairs. The $240,000 grant is restricted to the police department's community outreach program and the parks department's youth programs, but neither the award nor our application says how much is for each. Revenue-sharing aid may be used for any purpose.",
          "**Donated land.** On September 9, Year 2, a developer gave the city 14 acres for a public park. The developer had paid $410,000 for the land; its acquisition value when we accepted it was $650,000.",
          "**Investment earnings.** None of the earnings is restricted to a program.",
          "**Tornado.** On May 14, Year 2, a tornado struck the city, the first recorded in its history. The cleanup costs and the state disaster grant, which reimburses part of them, arose only from the tornado.",
          "**Water and Sewer Fund.** Our only enterprise fund. For Year 2: charges for services $6,800,000; operating expenses, including $900,000 of depreciation, $6,100,000; interest on revenue bonds $300,000; a federal grant restricted to upgrading the sewage treatment plant $1,200,000; unrestricted investment earnings $90,000; and the $450,000 transfer to the General Fund approved in the annual budget.",
        ),
      ),
    ],
    body: [
      p(
        "The City of Ashford Falls (a city) is preparing its annual comprehensive financial report for the year ended December 31, Year 2, under current GASB standards. You are a senior accountant in the finance office, preparing the government-wide statement of activities. The rows for general government, interest on long-term debt, and the business-type activities have been completed. Use the exhibits above.",
      ),
      p(
        "**Part 1.** Enter in each response cell of the excerpt below the amount for the function in column A. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("program-revenues", [220, 150, 150, 150, 150], [
        [
          head("Function or program"),
          head("Expenses ($)"),
          head("Charges for services ($)"),
          head("Operating grants and contributions ($)"),
          head("Capital grants and contributions ($)"),
        ],
        [cell("**Governmental activities:**"), cell(""), cell(""), cell(""), cell("")],
        [cell("General government"), cell("3,330,000", "right"), cell("520,000", "right"), cell("0", "right"), cell("0", "right")],
        [
          cell("Public safety"),
          num(
            8100000,
            "Direct expenses of public safety: $7,480,000 of department costs + $420,000 of fire station and truck depreciation + 80% × $250,000 = $200,000 of the municipal services building's depreciation, which is divided by use. Total $8,100,000. Charging the whole building to public safety would give $8,150,000.",
          ),
          num(
            1020000,
            "Charges for services include fines and forfeitures, which belong to the function that generates them, here the municipal court in public safety: $380,000 of traffic fines + $640,000 of ambulance fees = $1,020,000.",
          ),
          num(
            300000,
            "The police training and road repairs grant is a multipurpose grant whose award identifies the amount for each program, so $300,000 is an operating grant of public safety. The $240,000 outreach and youth grant names no amounts, so it is a general revenue, not program revenue.",
          ),
          cell("0", "right"),
        ],
        [
          cell("Public works"),
          num(
            4140000,
            "$2,940,000 of department costs + $1,200,000 of general infrastructure depreciation = $4,140,000. Infrastructure depreciation goes to the function that builds and maintains the infrastructure. The $1,100,000 of tornado cleanup costs is an unusual or infrequent item, not a function expense; including it would give $5,240,000.",
          ),
          cell("0", "right"),
          num(
            200000,
            "The road repairs part of the state grant, identified in the award, is an operating grant of public works: $200,000. The $860,000 motor fuel tax is restricted to street maintenance, but all taxes are general revenues, so it is not added here ($1,060,000 would be wrong).",
          ),
          num(
            1500000,
            "A grant restricted to building or rebuilding a capital asset of a function is a capital grant of that function. The bridge is part of the street system public works maintains: $1,500,000.",
          ),
        ],
        [
          cell("Culture and recreation"),
          num(
            1610000,
            "$1,260,000 of department costs + $300,000 of park depreciation + 20% × $250,000 = $50,000 of the municipal services building's depreciation = $1,610,000.",
          ),
          cell("470,000", "right"),
          num(
            0,
            "The $240,000 grant is restricted to the youth programs and the police outreach program, but neither the award nor the application identifies the amount for each, so no part of it is program revenue of culture and recreation; it is a general revenue. Splitting it between the two functions would put an amount here that the grant documents do not support.",
          ),
          num(
            650000,
            "Donated capital assets are capital grants and contributions of the function they serve, recorded at acquisition value, the price that would be paid for the land on the date the city accepted it: $650,000. The developer's $410,000 cost does not matter.",
          ),
        ],
        [cell("Interest on long-term debt"), cell("640,000", "right"), cell("0", "right"), cell("0", "right"), cell("0", "right")],
        [cell("**Business-type activities:**"), cell(""), cell(""), cell(""), cell("")],
        [cell("Water and sewer"), cell("6,400,000", "right"), cell("6,800,000", "right"), cell("0", "right"), cell("1,200,000", "right")],
      ]),
      p(
        "**Part 2.** Enter in column B the amount of each item in the lower section of the statement of activities for governmental activities. Enter whole numbers, and enter a decrease as a negative number, using a leading minus sign.",
      ),
      grid("general-revenues", [560, 260], [
        [head("Item"), head("Governmental activities ($)")],
        [
          cell("General revenues: taxes"),
          num(
            16160000,
            "All taxes are general revenues, even a tax restricted to one program: $11,900,000 of property taxes + $3,400,000 of sales taxes + $860,000 of motor fuel tax = $16,160,000. Leaving out the motor fuel tax would give $15,300,000.",
          ),
        ],
        [
          cell("General revenues: grants and contributions not restricted to specific programs"),
          num(
            1140000,
            "Revenue-sharing aid usable for any purpose, $900,000, plus the $240,000 outreach and youth grant, a multipurpose grant whose award and application do not identify the amount for each program: $1,140,000. The police training and road repairs grant is program revenue.",
          ),
        ],
        [cell("General revenues: unrestricted investment earnings"), cell("310,000", "right")],
        [cell("Transfers"), cell("450,000", "right")],
        [
          cell("Change in net position"),
          num(
            4400000,
            "Expenses of the functions and interest total $3,330,000 + $8,100,000 + $4,140,000 + $1,610,000 + $640,000 = $17,820,000, and program revenues $4,660,000, a net expense of $13,160,000. Add general revenues ($16,160,000 + $1,140,000 + $310,000 = $17,610,000) and the $450,000 transfer, and deduct the tornado item ($600,000 grant - $1,100,000 costs): -$13,160,000 + $17,610,000 + $450,000 - $500,000 = $4,400,000. Net position rises from $48,300,000 to $52,700,000.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Select how the tornado cleanup costs and the state disaster grant should be reported in the statement of activities.",
      ),
      grid("tornado", [330, 490], [
        [head("Item"), head("Reporting")],
        [
          cell("Tornado cleanup costs, $1,100,000, and state disaster grant, $600,000"),
          pick(
            [
              "Public works expense and operating grant, within net (expense) revenue",
              "Extraordinary item, net of the grant, after transfers",
              "Unusual or infrequent item, net of the grant, after transfers",
              "Unusual or infrequent item, costs and grant shown gross, after transfers",
              "Unusual or infrequent item, costs and grant shown gross, before transfers",
            ],
            "Unusual or infrequent item, costs and grant shown gross, after transfers",
            "The first tornado in the city's history is infrequent in occurrence. GASB 103 replaced extraordinary and special items with unusual or infrequent items, each reported separately as the last flows before the change in net position, after transfers, with its inflows and outflows shown gross: a $600,000 grant line and a $1,100,000 cost line.",
          ),
        ],
      ]),
    ],
  },
];
