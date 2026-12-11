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
  review,
  rp,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-FAR-00041: accounting changes ---------------------------------- */

const CHANGE_TYPES = [
  "Change in accounting principle",
  "Change in accounting estimate",
  "Change in estimate effected by a change in principle",
  "Change in reporting entity",
  "Correction of an error",
  "Not an accounting change",
];
const changeType = picker(CHANGE_TYPES);

/* ---- TBS-FAR-00042: error corrections ----------------------------------- */

const ERROR_ACCOUNTS = [
  "Accumulated depreciation",
  "Cash",
  "Cost of goods sold",
  "Depreciation expense",
  "Equipment",
  "Insurance expense",
  "Inventory",
  "Litigation liability",
  "Loss from litigation",
  "Prepaid insurance",
  "Repairs and maintenance expense",
  "Retained earnings",
  "Wages expense",
  "Wages payable",
];

/* ---- TBS-FAR-00044: revenue, the five steps ---------------------------- */

const PO_TREATMENT = [
  "Separate performance obligation satisfied at a point in time",
  "Separate performance obligation satisfied over time",
  "Not a separate performance obligation",
];

/* ---- TBS-FAR-00045: lessee accounting ----------------------------------- */

const LEASE_CLASS = ["Finance lease", "Operating lease", "Short-term lease, not recognized on the balance sheet"];

/* ---- TBS-FAR-00046: income taxes ---------------------------------------- */

const TAX_ACCOUNTS = [
  "Cash",
  "Deferred tax asset",
  "Deferred tax liability",
  "Income tax expense",
  "Income tax refund receivable",
  "Income taxes payable",
  "Prepaid income taxes",
  "Retained earnings",
  "Valuation allowance",
];

/* ---- TBS-FAR-00047: fair value measurement ----------------------------- */

const approach = picker(["Market approach", "Income approach", "Cost approach"]);
const level = picker(["Level 1", "Level 2", "Level 3"]);

/* ---- TBS-FAR-00049: special revenue arrangements ---------------------- */

const RETURN_ACCOUNTS = [
  "Accounts receivable",
  "Cash",
  "Commission revenue",
  "Contract liability",
  "Cost of goods sold",
  "Inventory",
  "Refund liability",
  "Right of return asset",
  "Sales revenue",
  "Unearned revenue",
];

/* ---- TBS-FAR-00050: subsequent events ----------------------------------- */

const eventTreatment = picker([
  "Recognized: adjust the Year 2 financial statements",
  "Nonrecognized: disclose in the notes without adjusting Year 2 amounts",
  "Neither adjusted for nor disclosed in the Year 2 financial statements",
]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-FAR-00041",
    title: "Accounting changes: classifying changes and measuring their effects",
    blueprint: "III-A",
    skill: "Analysis",
    reference: "/far/special-topics-and-transactions/accounting-changes-and-error-corrections",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "memo",
        "Memo from Controller",
        fields(
          ["To:", "Senior accountant"],
          ["From:", "Dana Whitlock, Controller"],
          ["Date:", "January 26, Year 4"],
          ["Subject:", "Accounting matters for the Year 3 combined statements"],
        ),
        p(
          "The Year 3 combined financial statements of the Marlow Companies will present Year 3 and Year 2. Please classify the six matters below and work out the amounts I need for the restated Year 2 column and the notes. The income tax rate is 25% for every year involved, and every retrospective adjustment is recorded net of tax.",
        ),
        ol(
          "**Inventory (Thornfield).** Effective January 1, Year 3, Thornfield changed its inventory cost flow method from FIFO to weighted-average cost. Most of our competitors use weighted average, and our auditors agree that it is preferable for our business. The cost data are in the inventory exhibit.",
          "**Delivery trucks (Thornfield).** Effective January 1, Year 3, Thornfield changed from double-declining-balance to straight-line depreciation for its delivery trucks, because their benefits are now consumed evenly over their lives. The truck data are in the fleet exhibit.",
          "**Warranties (Ashby).** Ashby launched a new valve line in Year 1 and accrued warranty costs at 3% of the line's sales. With two full years of claims data now available, Ashby lowered the rate to 2% of sales beginning in Year 3.",
          "**Crestline Foundry LLC.** The Marlow family has owned Crestline since Year 1. At the bank's request, the combined statements include Crestline beginning with Year 3.",
          "**Ridley Seal Co.** On July 1, Year 3, Thornfield bought all of the shares of Ridley Seal Co. from an unrelated owner for cash. Ridley's results are included in the statements from that date.",
          "**Sales commissions (Ashby).** Until Year 3, Ashby charged sales commissions to expense when it paid them, in the month after the sale. In Year 3 it began accruing them in the month of the sale. Commissions earned but not yet paid were $30,000 at December 31, Year 1, and $38,000 at December 31, Year 2.",
        ),
        p("Dana"),
      ),
      exhibit(
        "inventory",
        "Inventory Cost Data",
        p("**Thornfield Pump Co.**\n**Ending inventory under each cost flow method**"),
        table(
          ["Date", "FIFO cost ($)", "Weighted-average cost ($)"],
          [
            ["December 31, Year 1", "860,000", "812,000"],
            ["December 31, Year 2", "940,000", "884,000"],
            ["December 31, Year 3", "1,010,000", "951,000"],
          ],
          { widths: [null, 170, 220], align: ["left", "right", "right"] },
        ),
        p(
          "Inventory was reported at FIFO cost through Year 2. Cost was below net realizable value at every date shown under both methods. Combined net income for Year 2 was reported as $1,284,000.",
        ),
      ),
      exhibit(
        "fleet",
        "Delivery Fleet Record",
        p("**Thornfield Pump Co.**\n**Delivery trucks, fixed asset record**"),
        table(
          null,
          [
            ["Date placed in service", "January 2, Year 1"],
            ["Cost", "$360,000"],
            ["Estimated useful life", "6 years"],
            ["Estimated salvage value", "$20,000"],
            ["Method through Year 2", "Double-declining balance, at twice the straight-line rate"],
            ["Depreciation recorded, Year 1", "$120,000"],
            ["Depreciation recorded, Year 2", "$80,000"],
            ["Accumulated depreciation, December 31, Year 2", "$200,000"],
          ],
          { widths: [330, null] },
        ),
        p(
          "The estimates of useful life and salvage value have not changed. For income taxes, the trucks are depreciated under MACRS, which the change does not affect.",
        ),
      ),
    ],
    body: [
      p(
        "Thornfield Pump Co. and Ashby Valve Co. are owned by members of the Marlow family. Each year they issue combined financial statements, under the name the Marlow Companies, to the bank that lends to both. The Year 3 combined statements will present Year 3 and Year 2 comparatively. You are the senior accountant, and the controller has asked you to deal with six matters that arose in Year 3.",
      ),
      p(
        "**Part 1.** Using the information in the exhibits above, select in column B how each matter in column A is classified under ASC 250, *Accounting Changes and Error Corrections*. " +
          ANY_TIMES,
      ),
      grid("classification", [400, 420], [
        [head("Matter"), head("Classification")],
        [
          cell("Thornfield's change from FIFO to weighted-average inventory cost"),
          changeType(
            "Change in accounting principle",
            "A switch from one generally accepted inventory method to another is a change in accounting principle. It is allowed because weighted average is preferable here, and it is applied retrospectively: the Year 2 column is restated and the cumulative effect on earlier years adjusts retained earnings at January 1, Year 2. Only a change to LIFO is handled differently.",
          ),
        ],
        [
          cell("Thornfield's change from double-declining-balance to straight-line depreciation"),
          changeType(
            "Change in estimate effected by a change in principle",
            "A change in depreciation method reflects a new judgment about how the trucks' benefits are consumed, so ASC 250 treats it as a change in estimate effected by a change in principle. It is applied prospectively, like a change in estimate, and the new method must still be preferable.",
          ),
        ],
        [
          cell("Ashby's reduction of its warranty rate from 3% to 2% of sales"),
          changeType(
            "Change in accounting estimate",
            "The 3% rate was a good-faith estimate made without claims history. Lowering it because two years of claims data are now available is a change in estimate, applied in Year 3 and later years with no restatement. It is not an error, because the earlier estimate used the facts available at the time.",
          ),
        ],
        [
          cell("Including Crestline Foundry LLC in the combined statements"),
          changeType(
            "Change in reporting entity",
            "Changing the entities included in combined financial statements is a change in reporting entity. The Year 2 column is restated as if Crestline had always been included, and the change is disclosed.",
          ),
        ],
        [
          cell("Including Ridley Seal Co. from July 1, Year 3"),
          changeType(
            "Not an accounting change",
            "A business combination accounted for by the acquisition method is not a change in reporting entity. Ridley's results enter the statements from the acquisition date, and earlier periods are not restated.",
          ),
        ],
        [
          cell("Ashby's change from expensing commissions when paid to accruing them"),
          changeType(
            "Correction of an error",
            "Charging commissions to expense when paid is the cash basis, which GAAP does not allow for an expense that has been incurred. A change from a method that is not generally accepted to one that is corrects an error, so the prior periods are restated. It is not a change in principle, because the old method was never acceptable.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the information in the exhibits above, enter in column B each amount for the Year 3 combined financial statements.",
      ),
      ul(
        "Enter whole numbers.",
        "Enter a decrease as a negative number, using a leading minus sign.",
        "If an item has no effect, enter a zero.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Inventory change: adjustment to retained earnings at January 1, Year 2, net of tax"),
          num(
            -36000,
            "The earliest period presented is Year 2, so its opening retained earnings absorbs the effect on all earlier years. At December 31, Year 1, weighted-average inventory was $812,000 against FIFO of $860,000, so income before Year 2 was $48,000 lower under weighted average. Net of 25% tax: $48,000 × (1 - 0.25) = $36,000, a decrease. The $56,000 difference at December 31, Year 2, is the cumulative effect at the start of Year 3, not Year 2.",
          ),
        ],
        [
          cell("Inventory change: increase or decrease in Year 2 net income, as restated"),
          num(
            -6000,
            "Under weighted average, Year 2 beginning inventory is $48,000 lower, which lowers cost of goods sold, and ending inventory is $56,000 lower, which raises it. Cost of goods sold rises by $56,000 - $48,000 = $8,000, and net income falls by $8,000 × (1 - 0.25) = $6,000.",
          ),
        ],
        [
          cell("Delivery trucks: depreciation expense for Year 3"),
          num(
            35000,
            "The change is prospective. Book value at January 1, Year 3, is $360,000 - $200,000 = $160,000. Straight-line over the 4 years that remain of the 6-year life: ($160,000 - $20,000) ÷ 4 = $35,000. Restating as if straight-line had always been used, ($360,000 - $20,000) ÷ 6 = $56,667, would be retrospective treatment, which does not apply.",
          ),
        ],
        [
          cell("Sales commissions: adjustment to retained earnings at January 1, Year 2, net of tax"),
          num(
            -22500,
            "Commissions of $30,000 that were earned by December 31, Year 1, were unpaid and unrecorded at that date, so retained earnings at January 1, Year 2, is overstated by $30,000 before tax. The prior period adjustment, net of 25% tax, is $30,000 × (1 - 0.25) = $22,500, a decrease. The $38,000 unpaid at December 31, Year 2, affects restated Year 2 income, not the opening balance.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00042",
    title: "Error corrections: correcting entries and restated retained earnings",
    blueprint: "III-A",
    skill: "Analysis",
    reference: "/far/special-topics-and-transactions/accounting-changes-and-error-corrections",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "findings",
        "Internal Audit Findings",
        fields(
          ["To:", "Controller, Larchmont Office Interiors Inc."],
          ["From:", "Internal audit"],
          ["Date:", "January 14, Year 4"],
          ["Subject:", "Matters found in the review of the Year 3 close"],
        ),
        p("We found the six matters below. None of them has been corrected in the accounts."),
        table(
          ["No.", "Finding"],
          [
            [
              "1",
              "A panel saw bought for $90,000 on January 2, Year 1, was charged to repairs and maintenance expense. The saw has a six-year useful life and no salvage value. No depreciation has been recorded on it for any year, including Year 3.",
            ],
            [
              "2",
              "The physical count at December 31, Year 1, counted one rack of goods twice. The duplicated goods cost $24,000.",
            ],
            [
              "3",
              "Goods costing $18,000, bought FOB shipping point and in transit at December 31, Year 2, were recorded as a Year 2 purchase but were left out of the December 31, Year 2, physical count.",
            ],
            [
              "4",
              "Wages of $12,000 earned in the last week of December, Year 2, were not accrued. They were paid on January 5, Year 3, and charged to Year 3 wages expense.",
            ],
            [
              "5",
              "The premium for a three-year liability policy was charged to insurance expense when it was paid. See the policy declarations. Nothing has been recorded for the policy in Year 3.",
            ],
            [
              "6",
              "At December 31, Year 2, Larchmont accrued $50,000 for a customer's lawsuit, the amount its attorneys then considered the best estimate of the loss. The suit settled in August, Year 3, for $65,000. Larchmont debited the litigation liability for $50,000 and loss from litigation for $15,000, and credited cash for $65,000.",
            ],
          ],
          { widths: [60, null] },
        ),
      ),
      exhibit(
        "policy",
        "Insurance Policy Declarations",
        p("**Hollins Mutual Insurance Co.**\n**Commercial general liability policy: declarations page**"),
        table(
          null,
          [
            ["Named insured", "Larchmont Office Interiors Inc."],
            ["Policy period", "July 1, Year 2, to June 30, Year 5"],
            ["Premium for the policy period", "$36,000, paid in full on July 1, Year 2"],
            ["Limit of liability", "$2,000,000 per occurrence"],
            ["Deductible", "$5,000 per occurrence"],
          ],
          { widths: [260, null] },
        ),
      ),
      exhibit(
        "retained-earnings",
        "Statement of Retained Earnings",
        p(
          "**Larchmont Office Interiors Inc.**\n**Statement of Retained Earnings, as previously reported**\n**For the Year Ended December 31, Year 2**",
        ),
        table(
          null,
          [
            ["Retained earnings, January 1, Year 2", "$1,150,000"],
            ["Net income", "380,000"],
            ["Dividends declared", "(100,000)"],
            ["Retained earnings, December 31, Year 2", "$1,430,000"],
          ],
          { widths: [null, 180], align: ["left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Larchmont Office Interiors Inc. reports on the calendar year and uses a periodic inventory system. Its Year 2 financial statements were issued in March, Year 3. You are an accountant on Larchmont's staff, and the Year 3 books have not yet been closed. Internal audit has reported six matters, described below and in the exhibits. All amounts are material. Ignore income taxes.",
      ),
      p(
        "**Part 1.** For each matter, prepare the journal entry, if any, that Larchmont should record before closing its Year 3 books, so that its accounts are correct at December 31, Year 3. Each entry should also record any Year 3 expense that the matter leaves unrecorded.",
      ),
      ul(
        "Select an account in the Account Name column and enter the amount in the Debit or Credit column of the same line. Use one line for each account, and only as many lines as the entry needs.",
        "Enter whole numbers.",
        "If no entry is required, check the No Entry Required box above the table.",
      ),
      p("**1.** The panel saw charged to repairs and maintenance expense in Year 1 (finding 1)."),
      journal(
        "saw",
        ERROR_ACCOUNTS,
        [
          dr("Equipment", 90000),
          dr("Depreciation expense", 15000),
          cr("Accumulated depreciation", 45000),
          cr("Retained earnings", 60000),
        ],
        [
          "Straight-line depreciation is $90,000 ÷ 6 = $15,000 a year. Through Year 2, Larchmont expensed $90,000 that should have been $30,000 of depreciation, so retained earnings at January 1, Year 3, is understated by $90,000 - $30,000 = $60,000.",
          "The entry restores the saw at cost, records accumulated depreciation through Year 3 of $15,000 × 3 = $45,000, records the Year 3 depreciation of $15,000, and credits the $60,000 prior period adjustment to retained earnings.",
          "Expensing a long-lived asset does not correct itself until the asset's life ends, so an entry is needed even though two years have closed.",
        ],
      ),
      p("**2.** The goods counted twice at December 31, Year 1 (finding 2)."),
      journal("double-count", ERROR_ACCOUNTS, "none", [
        "Overstating Year 1 ending inventory overstated Year 1 income by $24,000. The same amount overstated Year 2 beginning inventory, which overstated Year 2 cost of goods sold and understated Year 2 income by $24,000.",
        "The error counterbalanced by December 31, Year 2, and the Year 2 books are closed, so retained earnings and every balance sheet account are already correct. No entry is needed, although the Year 2 comparative statements are still restated.",
      ]),
      p("**3.** The goods in transit left out of the December 31, Year 2, count (finding 3)."),
      journal(
        "in-transit",
        ERROR_ACCOUNTS,
        [dr("Inventory", 18000), cr("Retained earnings", 18000)],
        [
          "The goods were Larchmont's at year-end because title passed at shipment, and the purchase was recorded, so leaving them out of the count understated Year 2 ending inventory and overstated Year 2 cost of goods sold by $18,000. Year 2 net income, and so retained earnings, is understated by $18,000.",
          "Under the periodic system, the inventory account still holds the December 31, Year 2, count until Year 3 is closed. Debiting inventory corrects Year 3 beginning inventory, so Year 3 cost of goods sold comes out right, and the credit to retained earnings is the prior period adjustment.",
        ],
      ),
      p("**4.** The December, Year 2, wages that were not accrued (finding 4)."),
      journal(
        "wages",
        ERROR_ACCOUNTS,
        [dr("Retained earnings", 12000), cr("Wages expense", 12000)],
        [
          "The wages belonged to Year 2, so Year 2 net income and retained earnings are overstated by $12,000. Year 3 wages expense is overstated by the same $12,000, because the January payment was charged to it.",
          "The liability was paid on January 5, Year 3, so nothing is owed now. The entry reduces retained earnings and removes the $12,000 from Year 3 wages expense. Found after Year 3 closed, the error would have counterbalanced and needed no entry.",
        ],
      ),
      p("**5.** The three-year liability policy (finding 5 and the policy declarations)."),
      journal(
        "insurance",
        ERROR_ACCOUNTS,
        [dr("Prepaid insurance", 18000), dr("Insurance expense", 12000), cr("Retained earnings", 30000)],
        [
          "The $36,000 premium covers 36 months, $1,000 a month. Year 2 should have borne 6 months, $6,000, but was charged $36,000, so retained earnings is understated by $30,000.",
          "Year 3 bears 12 months, $12,000, which has not been recorded. At December 31, Year 3, 18 months remain prepaid: $18,000. Debits of $18,000 and $12,000 equal the $30,000 credit to retained earnings.",
        ],
      ),
      p("**6.** The lawsuit accrued at December 31, Year 2, and settled in August, Year 3 (finding 6)."),
      journal("lawsuit", ERROR_ACCOUNTS, "none", [
        "The $50,000 accrual was the attorneys' best estimate on the information available when the Year 2 statements were prepared, so the $15,000 by which the settlement exceeded it is a change in estimate, not an error. It belongs in Year 3 income.",
        "Larchmont recorded the settlement that way, so no correction is needed and Year 2 is not restated for this matter.",
      ]),
      p(
        "**Part 2.** The Year 3 financial statements will present Year 3 and Year 2 comparatively. Using the information above and the statement of retained earnings exhibit, enter in column B each amount as it will appear in the restated Year 2 column. Enter whole numbers.",
      ),
      grid("restated", [560, 260], [
        [head("Year 2, as restated"), head("Amount ($)")],
        [
          cell("Net income for Year 2"),
          num(
            425000,
            "Starting from $380,000: the saw adds $15,000 of depreciation (-$15,000); the Year 1 count error overstated Year 2 cost of goods sold (+$24,000); the goods in transit understated Year 2 ending inventory (+$18,000); the unaccrued wages are a Year 2 expense (-$12,000); and the insurance premium should have cost Year 2 only $6,000 (+$30,000). $380,000 + $45,000 = $425,000. The lawsuit settlement is a Year 3 change in estimate and does not affect Year 2.",
          ),
        ],
        [
          cell("Retained earnings at January 1, Year 2"),
          num(
            1201000,
            "Only the errors that arose before Year 2 affect the opening balance. The saw: Year 1 expensed $90,000 instead of $15,000 of depreciation (+$75,000). The double count overstated Year 1 income (-$24,000). $1,150,000 + $75,000 - $24,000 = $1,201,000.",
          ),
        ],
        [
          cell("Retained earnings at December 31, Year 2"),
          num(
            1526000,
            "$1,201,000 restated opening balance + $425,000 restated net income - $100,000 dividends = $1,526,000. As a check, the prior period adjustments credited in Part 1 total $60,000 + $18,000 - $12,000 + $30,000 = $96,000, and $1,430,000 + $96,000 = $1,526,000.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00043",
    title: "Contingencies and commitments: review of a draft note",
    blueprint: "III-B",
    skill: "Analysis",
    reference: "/far/liabilities/contingencies-and-commitments",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "counsel",
        "Letter from Counsel",
        p("**Reyes & Lindqvist LLP**\nAttorneys at Law"),
        fields(
          ["Date:", "March 4, Year 3"],
          ["To:", "Engagement partner, Corvane Marine Products Inc. audit"],
          ["Re:", "Pending litigation, December 31, Year 2, through the date of this letter"],
        ),
        p(
          "At the request of Corvane Marine Products Inc., we describe below the matters in which we represent the Company. Management's list of pending and threatened litigation is complete.",
        ),
        ol(
          "**Bayline Distributors Inc. v. Corvane Marine Products Inc.** Bayline, a former distributor whose agreement the Company terminated in August, Year 2, sued in October, Year 2, alleging wrongful termination and seeking $1,200,000. In our opinion, an unfavorable outcome is probable. We estimate the loss at $300,000 to $700,000. Within that range, $450,000 is the most likely amount.",
          "**Ortega v. Corvane Marine Products Inc.** A boat owner injured in May, Year 2, when a Company pump failed, seeks $900,000. An unfavorable outcome is reasonably possible but not probable. If the outcome is unfavorable, we estimate the loss at $200,000 to $600,000.",
          "**Corvane Marine Products Inc. v. Hallam Resins Co.** The Company seeks $250,000 for defective resin delivered in Year 2. We believe a favorable outcome is probable. Trial is set for June, Year 3.",
        ),
      ),
      exhibit(
        "minutes",
        "Board Minutes",
        p("**Corvane Marine Products Inc.**\n**Minutes of the board of directors, December 12, Year 2 (excerpt)**"),
        ol(
          "**Float switch defect.** Engineering reported a defective float switch in 600 of the 900 model BP-40 bilge pumps sold in Year 2. The other 300 use a switch from a different supplier. No owner has complained yet. Counsel advised that claims are probable once owners notice the defect and that the Company would likely be found liable. The board approved a program to replace the switch in all 600 pumps at no charge, at an estimated cost of $150 per pump.",
          "**Seaward guarantee.** The board ratified the guarantee of Seaward Fittings Inc.'s bank loan signed on October 1, Year 2.",
          "**Hurricane season.** Management reported that forecasters expect an active hurricane season in Year 3. The board directed the controller to record a reserve of $500,000 for possible damage to the Company's two coastal plants.",
          "**Testing facility.** The board approved a contract with Keel Construction Co. to build a pump-testing facility for $2,400,000, to be completed in Year 3. The contract was signed on December 15, Year 2, and a $400,000 deposit paid that day was recorded as construction in progress.",
        ),
      ),
      exhibit(
        "guarantee",
        "Guarantee Agreement Summary",
        table(
          null,
          [
            ["Guarantor", "Corvane Marine Products Inc."],
            ["Borrower", "Seaward Fittings Inc., a supplier in which Corvane holds no ownership interest"],
            ["Lender", "Tidewater National Bank"],
            ["Date of guarantee", "October 1, Year 2"],
            [
              "Guaranteed obligation",
              "Loan principal of $1,200,000, due in full on September 30, Year 5. The guarantee does not cover interest.",
            ],
            ["Fee", "$36,000, received from Seaward on October 1, Year 2; an arm's-length fee"],
            [
              "Recourse and collateral",
              "If Corvane pays, it may recover the amount from Seaward and takes over the bank's lien on Seaward equipment, appraised at $400,000.",
            ],
            [
              "Status",
              "Seaward is current on the loan. Corvane's credit review rates a default as remote and expected credit losses as immaterial.",
            ],
            ["Accounting policy", "Guarantee liabilities are reduced on a straight-line basis over the term of the guarantee."],
          ],
          { widths: [210, null] },
        ),
      ),
    ],
    body: [
      p(
        "Corvane Marine Products Inc., a nonissuer, makes pumps and fittings for recreational boats and reports on the calendar year. Its Year 2 financial statements will be available to be issued on March 10, Year 3. You are the assistant controller, and a staff accountant has drafted the commitments and contingencies note below. Review the draft against the exhibits above, which reflect everything known through March 10, Year 3.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "note",
        rp("**Note 11. Commitments and Contingencies (Draft)**"),
        rp(
          "*Litigation.* The Company is the defendant in a suit brought by Bayline Distributors Inc., a former distributor, which alleges wrongful termination of its distribution agreement in August, Year 2, and seeks $1,200,000. Counsel believes an unfavorable outcome is probable and estimates the loss at $300,000 to $700,000. ",
          segment(
            "bayline",
            "The Company has accrued $300,000, the low end of that range, and it is reasonably possible that the loss will exceed the accrual by up to $400,000.",
            [
              "The Company has accrued $500,000, the midpoint of that range, and it is reasonably possible that the loss will exceed the accrual by up to $200,000.",
              "No amount has been accrued because the suit has not been decided, and the possible loss is $300,000 to $700,000.",
              "The Company has accrued $450,000, counsel's estimate of the most likely amount, and it is reasonably possible that the loss will exceed the accrual by up to $250,000.",
            ],
            "The Company has accrued $450,000, counsel's estimate of the most likely amount, and it is reasonably possible that the loss will exceed the accrual by up to $250,000.",
            "Counsel calls the loss probable and names $450,000 as the most likely amount in its range. When one amount within a range is a better estimate than any other, that amount is accrued; the minimum is accrued only when no amount is better. The reasonably possible excess is $700,000 - $450,000 = $250,000. The midpoint has no standing under ASC 450.",
          ),
        ),
        rp(
          "The Company is also the defendant in a suit by a boat owner who was injured in May, Year 2, when one of its pumps failed, and who seeks $900,000. ",
          segment(
            "ortega",
            "Because counsel considers a loss reasonably possible, the Company has accrued $200,000, the minimum of counsel's estimated range.",
            [
              "Counsel considers a loss reasonably possible but not probable; no amount has been accrued, and an estimate of the possible loss cannot be made.",
              "Counsel considers a loss reasonably possible but not probable and estimates it at $200,000 to $600,000; no amount has been accrued.",
              "Counsel considers a loss reasonably possible but not probable, and the Company has accrued $400,000, the midpoint of counsel's estimated range.",
            ],
            "Counsel considers a loss reasonably possible but not probable and estimates it at $200,000 to $600,000; no amount has been accrued.",
            "A loss that is reasonably possible but not probable is disclosed, not accrued. The disclosure gives an estimate of the possible loss or range, or states that an estimate cannot be made. Counsel gave a range, so the note states $200,000 to $600,000 and no accrual.",
          ),
        ),
        rp(
          "*Product replacement.* In December, Year 2, the Company found a defective float switch in 600 of the 900 model BP-40 bilge pumps it sold in Year 2. No owner has yet made a claim. ",
          segment(
            "pumps",
            "Because no claims have been asserted, no amount has been accrued, and replacement costs will be expensed as claims are received.",
            [
              "Counsel expects claims to be made and to succeed, so the Company has accrued $90,000, the estimated cost of replacing the switch in the affected pumps.",
              "Counsel expects claims to be made and to succeed, so the Company has accrued $135,000, the estimated cost of replacing the switch in every BP-40 pump sold in Year 2.",
              "Counsel expects claims to be made and to succeed, but because no claim has been asserted, the matter is disclosed without an accrual.",
            ],
            "Counsel expects claims to be made and to succeed, so the Company has accrued $90,000, the estimated cost of replacing the switch in the affected pumps.",
            "For an unasserted claim, the first question is whether a claim is probable of assertion. Counsel says claims are probable and the Company would likely be found liable, and the cost can be estimated, so the loss is accrued even though no one has complained: 600 affected pumps × $150 = $90,000. The other 300 pumps have a different switch.",
          ),
        ),
        rp(
          "*Gain contingency.* The Company has sued Hallam Resins Co. for $250,000 over defective resin delivered in Year 2, and counsel believes a favorable outcome is probable. ",
          segment(
            "hallam",
            "The Company has recorded a receivable and a gain of $250,000 for this claim.",
            [
              "The Company has recorded a receivable of $250,000 and will defer the gain until the claim is collected.",
              "The Company has recorded a receivable and a gain of $125,000, half of the amount claimed, to reflect the uncertainty of the outcome.",
              "No receivable or gain has been recorded, and none will be until the claim is realized.",
            ],
            "No receivable or gain has been recorded, and none will be until the claim is realized.",
            "A gain contingency is never accrued, however likely counsel thinks success is; it is recognized when realized, such as at a final judgment or settlement. The case has not been tried, so Corvane may describe it in the note, without overstating its chances, but records no receivable and no gain.",
          ),
        ),
        rp(
          "*Guarantee.* On October 1, Year 2, the Company guaranteed the $1,200,000 principal of a bank loan of Seaward Fittings Inc., an unrelated supplier, through the loan's maturity on September 30, Year 5, and would be required to pay if Seaward defaults. ",
          segment(
            "seaward-liability",
            "Because a default by Seaward is considered remote, the Company has recognized no liability for the guarantee, and it recognized the $36,000 fee as income when it was received.",
            [
              "The Company recognized the $36,000 fee as a guarantee liability at inception and will reduce it only when Seaward repays the loan; its carrying amount at December 31, Year 2, is $36,000.",
              "The Company recognized the $36,000 fee as a guarantee liability at inception and reduces it evenly over the term of the guarantee; its carrying amount at December 31, Year 2, is $33,000.",
              "The Company has recognized a liability of $1,200,000, the full amount of the loan principal it has guaranteed.",
            ],
            "The Company recognized the $36,000 fee as a guarantee liability at inception and reduces it evenly over the term of the guarantee; its carrying amount at December 31, Year 2, is $33,000.",
            "ASC 460 requires a guarantor to recognize a liability at inception for the fair value of its obligation to stand ready to perform, even when payment is remote, and an arm's-length fee from an unrelated party is that fair value. Under Corvane's straight-line policy, 3 of the 36 months have passed: $36,000 × 3/36 = $3,000 is earned and $33,000 remains.",
          ),
          " ",
          segment(
            "seaward-maximum",
            "The maximum potential amount of future payments under the guarantee is $1,200,000.",
            [
              "The maximum potential amount of future payments under the guarantee is $800,000, the principal less the appraised value of the pledged equipment.",
              "The maximum potential amount of future payments under the guarantee is $33,000, the carrying amount of the guarantee liability.",
              "No maximum potential amount of future payments is given, because a default is considered remote.",
            ],
            "original",
            "The maximum potential amount of future payments is disclosed undiscounted and without reduction for possible recoveries, so the $400,000 of equipment does not reduce it, and guarantees of another's debt are disclosed even when a default is remote. The guarantee covers $1,200,000 of principal and no interest, so the original sentence is right.",
          ),
          " If the Company makes a payment, it may recover the amount from Seaward and take over the lender's lien on Seaward equipment appraised at $400,000.",
        ),
        rp(
          "*Testing facility.* In December, Year 2, the Company signed a $2,400,000 contract for the construction of a pump-testing facility to be completed in Year 3. ",
          segment(
            "facility",
            "The remaining commitment under the contract is $2,000,000.",
            [
              "The remaining commitment under the contract is $2,400,000.",
              "The Company has recorded a liability of $2,000,000 for the payments that remain under the contract.",
              "The Company has recorded a liability of $2,400,000 for the contract.",
            ],
            "original",
            "A signed construction contract is an unexecuted commitment, so it is disclosed, not recorded. The $400,000 deposit is already recorded in construction in progress, so the note gives what remains to be paid: $2,400,000 - $400,000 = $2,000,000. The original sentence is right.",
          ),
        ),
        rp(
          "*Other matters.* The Company is a party to other claims arising in the ordinary course of business, none of which management expects to have a material effect on its financial statements. ",
          segment(
            "hurricane",
            "In December, Year 2, the board directed management to record a reserve of $500,000 for possible hurricane damage to the Company's coastal plants in the coming season, and the Company has accrued that amount.",
            [
              "In December, Year 2, the board directed management to record a reserve of $500,000 for possible hurricane damage to the Company's coastal plants, and the Company has reduced the carrying amount of those plants by $500,000.",
              "In December, Year 2, the board directed management to record a reserve of $500,000 for possible hurricane damage to the Company's coastal plants, and the Company has accrued $250,000, the part it considers probable.",
            ],
            "delete",
            "Damage from a storm that has not happened is a general business risk, not a contingency: no condition existed at year-end, so nothing is accrued and no asset is written down, whatever the board directs. The accrual is reversed and the sentence comes out. A board that wants to set the risk aside may appropriate retained earnings within equity.",
          ),
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00044",
    title: "Revenue recognition: performance obligations, variable consideration and allocation",
    blueprint: "III-C",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/revenue-recognition",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "contract",
        "Contract Summary",
        p(
          "**Brightwater Process Systems Inc. and Delmont Paper Co.**\n**Summary of equipment and services agreement signed October 1, Year 1**",
        ),
        ol(
          "**Treatment unit.** Brightwater will sell Delmont one ClearFlow 900 water treatment unit, shipped FOB shipping point. Title and risk of loss pass to Delmont when the unit is shipped.",
          "**Mill survey.** Before shipping, Brightwater engineers will survey Delmont's mill to set the unit's controls for the mill's water chemistry. The survey results are used only to set up the unit and are not delivered to Delmont.",
          "**Installation.** Brightwater will install the unit at Delmont's mill. Installation is routine, takes about two weeks, and does not modify the unit; several local contractors install units of this kind.",
          "**Maintenance.** Brightwater will maintain the unit for 24 months from the completion of installation, with quarterly service visits and repairs on call.",
          "**Freight.** Brightwater will arrange and pay for freight from its plant to the mill.",
          "**Price.** A fixed price of $700,000, payable $350,000 on delivery of the unit and $350,000 on January 31, Year 2. In addition, Delmont will pay Brightwater an incentive of $60,000 if the mill's water use in the 12 months after installation is at least 15% below its use in the 12 months before. No other amount is payable.",
        ),
      ),
      exhibit(
        "pricing",
        "Memo on Pricing and Estimates",
        fields(
          ["To:", "Revenue accountant"],
          ["From:", "Sales controller"],
          ["Date:", "October 8, Year 1"],
          ["Subject:", "Delmont Paper contract"],
        ),
        p("Standalone selling prices, from our price list and recent separate sales:"),
        table(
          ["Item", "Standalone selling price ($)"],
          [
            ["ClearFlow 900 unit, sold without installation", "640,000"],
            ["Installation of a ClearFlow 900", "40,000"],
            ["Maintenance of a ClearFlow 900, per year", "60,000"],
            ["Mill survey", "Not sold separately"],
          ],
          { widths: [null, 230], align: ["left", "right"] },
        ),
        ul(
          "**Incentive.** We have installed the ClearFlow 900 at 25 mills like Delmont's and met the 15% target at 20 of them, so we put the chance of earning the incentive at 80%. Given that experience, we have concluded that it is probable that including the incentive in the transaction price will not lead to a significant reversal of revenue. The incentive does not relate to any one promise in the contract more than to the others.",
          "**Financing.** We have concluded that the contract has no significant financing component.",
          "**Freight.** Our policy is to account for shipping and handling performed after the customer obtains control as a cost of fulfilling the contract.",
          "**Maintenance.** We recognize maintenance revenue evenly over the service period.",
          "**Cost.** A ClearFlow 900 costs us about $410,000 to build.",
        ),
      ),
      exhibit(
        "schedule",
        "Project Schedule",
        p("**Brightwater Process Systems Inc.**\n**Delmont Paper Co. project, status at December 31, Year 1**"),
        table(
          ["Event", "Date"],
          [
            ["Contract signed", "October 1, Year 1"],
            ["Mill survey completed", "October 20, Year 1"],
            ["Unit shipped from Brightwater's plant", "November 10, Year 1"],
            ["Unit delivered to the mill; Delmont paid $350,000", "November 14, Year 1"],
            ["Installation completed", "December 1, Year 1"],
            ["Maintenance period", "December 1, Year 1, to November 30, Year 3"],
          ],
          { widths: [null, 320] },
        ),
      ),
    ],
    body: [
      p(
        "Brightwater Process Systems Inc. designs and sells industrial water treatment systems and reports on the calendar year under U.S. GAAP. On October 1, Year 1, it signed a contract with Delmont Paper Co. You are the revenue accountant applying ASC 606, *Revenue from Contracts with Customers*, to the contract, using the exhibits above.",
      ),
      p(
        "**Part 1.** For each promise in the contract listed in column A, select in column B how Brightwater accounts for it. " +
          ANY_TIMES,
      ),
      grid("obligations", [330, 490], [
        [head("Promise"), head("Accounting")],
        [
          cell("ClearFlow 900 treatment unit"),
          pick(
            PO_TREATMENT,
            "Separate performance obligation satisfied at a point in time",
            "Delmont could use the unit with installation from any of several local contractors, and the routine installation does not modify it, so the unit is distinct. Nothing about it meets an over-time criterion, so revenue is recognized at the point control passes: at shipment, when title and risk of loss pass to Delmont.",
          ),
        ],
        [
          cell("Mill survey"),
          pick(
            PO_TREATMENT,
            "Not a separate performance obligation",
            "The survey transfers nothing to Delmont: its results are used only to set up Brightwater's own unit and are never delivered. It is an activity Brightwater performs to fulfill the contract, not a promised service, so no part of the price is allocated to it.",
          ),
        ],
        [
          cell("Installation"),
          pick(
            PO_TREATMENT,
            "Separate performance obligation satisfied over time",
            "Installation is routine and available from other contractors, so it is distinct from the unit. Brightwater's work enhances a unit that Delmont already controls at its own mill, which is one of the criteria for satisfaction over time.",
          ),
        ],
        [
          cell("Maintenance"),
          pick(
            PO_TREATMENT,
            "Separate performance obligation satisfied over time",
            "Maintenance is sold separately and is distinct. Delmont receives and consumes the benefit of Brightwater's service, and its standing ready to repair the unit, as Brightwater performs, so the obligation is satisfied over the 24 months.",
          ),
        ],
        [
          cell("Freight to the mill"),
          pick(
            PO_TREATMENT,
            "Not a separate performance obligation",
            "Delmont obtains control of the unit at shipment, so the freight is performed after control transfers. Brightwater has elected to account for such shipping as a fulfillment cost, so it is not a performance obligation and receives no allocation.",
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B each amount for the Delmont contract. Enter whole numbers."),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Transaction price"),
          num(
            760000,
            "The incentive has only two possible outcomes, $60,000 or nothing, so the most likely amount, $60,000, predicts it better than the expected value of $60,000 × 80% = $48,000. Brightwater has concluded that the constraint does not limit it. Transaction price: $700,000 + $60,000 = $760,000.",
          ),
        ],
        [
          cell("Transaction price allocated to the treatment unit"),
          num(
            608000,
            "The standalone selling prices of the three performance obligations total $640,000 + $40,000 + ($60,000 × 2 years) = $800,000. The incentive relates to no single promise, so the whole $760,000 is allocated in proportion: $760,000 × $640,000 ÷ $800,000 = $608,000. The $40,000 discount is spread over all three obligations, not taken from one.",
          ),
        ],
        [
          cell("Transaction price allocated to maintenance"),
          num(
            114000,
            "$760,000 × $120,000 ÷ $800,000 = $114,000. The promise covers 24 months, so its standalone selling price is two years at $60,000, not one.",
          ),
        ],
        [
          cell("Revenue recognized from the contract in Year 1"),
          num(
            650750,
            "Unit, transferred at shipment on November 10: $608,000. Installation, completed December 1: $760,000 × $40,000 ÷ $800,000 = $38,000. Maintenance, 1 of 24 months: $114,000 ÷ 24 = $4,750. Total: $608,000 + $38,000 + $4,750 = $650,750. The $350,000 Delmont has paid does not decide the amount recognized.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00045",
    title: "Lessee accounting: finance and operating leases in the first year",
    blueprint: "III-F",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/lease-accounting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "tractor-lease",
        "Lease Abstract: Tractors",
        p("**Osprey Freight Lines Inc.**\n**Lease abstract: highway tractors**"),
        table(
          null,
          [
            ["Lessor", "Summit Truck Leasing LLC"],
            ["Leased assets", "Ten highway tractors"],
            ["Commencement date", "January 1, Year 1"],
            ["Lease term", "5 years, noncancelable; no renewal option"],
            ["Payments", "$60,000 a year, due each January 1, the first at commencement"],
            ["Title and purchase option", "The tractors return to the lessor at the end of the term; there is no purchase option"],
            ["Residual value guarantee", "None"],
            ["Fair value of the tractors at commencement", "$290,000"],
            ["Remaining economic life at commencement", "6 years"],
            [
              "Costs of obtaining the lease",
              "A $4,000 commission to a broker, payable only because the lease was signed, and $2,500 of legal fees for reviewing the lease, payable whether or not it was signed",
            ],
          ],
          { widths: [290, null] },
        ),
      ),
      exhibit(
        "warehouse-lease",
        "Lease Abstract: Warehouse",
        p("**Osprey Freight Lines Inc.**\n**Lease abstract: Eastport warehouse**"),
        table(
          null,
          [
            ["Lessor", "Harbor Point Properties"],
            ["Leased asset", "A 40,000-square-foot warehouse"],
            ["Commencement date", "January 1, Year 1"],
            ["Lease term", "4 years, noncancelable"],
            ["Renewal option", "One 4-year renewal at market rent, which Osprey is not reasonably certain to exercise"],
            ["Payments", "$40,000 a year, due each December 31, the first on December 31, Year 1"],
            ["Lease incentive", "On January 1, Year 1, the lessor paid Osprey $8,000 toward its moving costs"],
            ["Title and purchase option", "Title does not transfer, and there is no purchase option"],
            ["Fair value of the warehouse at commencement", "$1,500,000"],
            ["Remaining economic life at commencement", "30 years"],
          ],
          { widths: [290, null] },
        ),
        p("Neither the tractors nor the warehouse is so specialized that it would have no alternative use to its lessor at the end of the lease."),
      ),
      exhibit(
        "rates",
        "Discount Rates and Factors",
        p(
          "Osprey cannot readily determine the rate implicit in either lease. Its incremental borrowing rate on January 1, Year 1, was 6% for borrowings of four and five years. Summit's sales brochure advertises truck financing at 5%.",
        ),
        p("**Present value of an annuity of $1**"),
        table(
          ["Periods", "Ordinary annuity, 5%", "Annuity due, 5%", "Ordinary annuity, 6%", "Annuity due, 6%"],
          [
            ["3", "2.723248", "2.859410", "2.673012", "2.833393"],
            ["4", "3.545951", "3.723248", "3.465106", "3.673012"],
            ["5", "4.329477", "4.545951", "4.212364", "4.465106"],
          ],
          { align: ["center", "right", "right", "right", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Osprey Freight Lines Inc. reports on the calendar year under U.S. GAAP. On January 1, Year 1, it began the two leases described in the exhibits above. Osprey amortizes the right-of-use assets of finance leases on a straight-line basis. You are the senior accountant preparing Osprey's lease schedules for Year 1.",
      ),
      p("Complete the table below for each lease, using the information in the exhibits."),
      ul(
        "In the first row, select the classification of each lease. An option may be selected once, more than once, or not at all.",
        "In the other rows, enter whole dollars, using the present value factors in the exhibit. Round each amount to the nearest whole dollar before you use it in a later computation.",
        "Lease cost for a finance lease is the interest on the lease liability plus the amortization of the right-of-use asset.",
      ),
      grid("leases", [400, 210, 210], [
        [head("Item"), head("Tractor lease"), head("Warehouse lease")],
        [
          cell("Classification"),
          pick(
            LEASE_CLASS,
            "Finance lease",
            "The 5-year term is 83% of the tractors' 6-year remaining economic life (5 ÷ 6), above the 75% guideline, and the present value of the payments, $267,906, is 92% of their $290,000 fair value. Meeting any one criterion makes the lease a finance lease.",
          ),
          pick(
            LEASE_CLASS,
            "Operating lease",
            "Title does not transfer, there is no purchase option, the 4-year term is 13% of the warehouse's 30-year life, the present value of the payments ($138,604) is about 9% of its $1,500,000 fair value, and it is not specialized. With no criterion met, it is an operating lease, which is still recognized on the balance sheet. A 4-year term rules out the short-term exception.",
          ),
        ],
        [
          cell("Lease liability at January 1, Year 1, after any payment made that day ($)"),
          num(
            207906,
            "The implicit rate is not readily determinable, so Osprey uses its 6% incremental borrowing rate, not the 5% in Summit's brochure. The first payment is made at commencement, so the liability is the present value of the 4 payments still unpaid, an ordinary annuity: $60,000 × 3.465106 = $207,906.",
          ),
          num(
            138604,
            "Payments fall at the end of each year, so the liability is the present value of an ordinary annuity of 4 payments at 6%: $40,000 × 3.465106 = $138,604. The renewal option is not reasonably certain to be exercised, so its periods are left out.",
          ),
        ],
        [
          cell("Right-of-use asset at January 1, Year 1 ($)"),
          num(
            271906,
            "The $207,906 liability, plus the $60,000 paid at commencement, plus the $4,000 commission, an initial direct cost because it was incurred only because the lease was signed: $271,906. The $2,500 of legal fees would have been paid in any event, so it is expensed, not added to the asset.",
          ),
          num(
            130604,
            "The $138,604 liability less the $8,000 lease incentive received at commencement: $130,604. No payment was made at commencement, and there were no initial direct costs.",
          ),
        ],
        [
          cell("Lease cost for Year 1 ($)"),
          num(
            66855,
            "Interest: $207,906 × 6% = $12,474. Amortization over the 5-year term, which is shorter than the 6-year life, since the tractors do not become Osprey's: $271,906 ÷ 5 = $54,381. Lease cost: $12,474 + $54,381 = $66,855.",
          ),
          num(
            38000,
            "An operating lease has a single lease cost that spreads the total cost evenly over the term: payments of $40,000 × 4 = $160,000, less the $8,000 incentive, is $152,000, or $152,000 ÷ 4 = $38,000 a year.",
          ),
        ],
        [
          cell("Right-of-use asset at December 31, Year 1 ($)"),
          num(217525, "$271,906 - $54,381 of Year 1 amortization = $217,525."),
          num(
            100920,
            "Interest on the liability is $138,604 × 6% = $8,316. Amortization is the amount that keeps total cost straight-line: $38,000 - $8,316 = $29,684, so the asset is $130,604 - $29,684 = $100,920. As a check, the liability is $138,604 + $8,316 - $40,000 = $106,920, and the asset is that amount less the $6,000 of incentive not yet amortized.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00046",
    title: "Income taxes: current and deferred tax with an enacted rate change",
    blueprint: "III-D",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/accounting-for-income-taxes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "workpaper",
        "Tax Provision Workpaper",
        p("**Calloway Medical Supply Inc.**\n**Income tax provision data, year ended December 31, Year 2**"),
        table(
          ["Item", "Amount ($)", "Notes"],
          [
            ["Income before income taxes", "1,200,000", "Per the draft income statement"],
            ["Interest on municipal bonds", "40,000", "Included in income; exempt from tax"],
            ["Fines paid to a state regulator", "15,000", "Expensed; not deductible"],
            ["Depreciation, books", "260,000", "Straight-line"],
            ["Depreciation, tax return", "380,000", "Accelerated"],
            ["Warranty expense accrued", "90,000", "Deductible when claims are paid"],
            ["Warranty claims paid", "60,000", "Charged against the warranty liability"],
            [
              "Rent received in advance",
              "50,000",
              "Received December 20, Year 2, for January to June, Year 3; taxable when received",
            ],
            ["Estimated tax payments", "220,000", "Debited to income taxes payable when paid"],
          ],
          { widths: [250, 120, null], align: ["left", "right", "left"] },
        ),
      ),
      exhibit(
        "deferred",
        "Deferred Tax Balances",
        p("**Calloway Medical Supply Inc.**\n**Deferred tax balances, December 31, Year 1**"),
        table(
          ["Temporary difference", "Cumulative difference ($)", "Rate", "Deferred tax ($)"],
          [
            ["Depreciation: book basis over tax basis", "300,000", "21%", "63,000 liability"],
            ["Warranty liability: book basis over a tax basis of zero", "80,000", "21%", "16,800 asset"],
          ],
          { widths: [null, 170, 70, 150], align: ["left", "right", "right", "right"] },
        ),
        p("No valuation allowance was needed at December 31, Year 1."),
      ),
      exhibit(
        "email",
        "Email from Tax Director",
        fields(
          ["From:", "Marcus Oyelaran, Tax Director"],
          ["To:", "Senior accountant"],
          ["Sent:", "January 22, Year 3"],
          ["Subject:", "Year 2 provision"],
        ),
        p(
          "On November 18, Year 2, the legislature enacted a law that raises our income tax rate from 21% to 25% for tax years beginning on or after January 1, Year 3. Year 2 is still taxed at 21%. Every temporary difference we have will reverse in Year 3 or later.",
        ),
        p(
          "A separate bill to cut the rate to 18% beginning in Year 5 passed one house of the legislature in December but has not been enacted. Our projections show ample taxable income in the coming years, so we do not need a valuation allowance against any deferred tax asset.",
        ),
        p("Marcus"),
      ),
    ],
    body: [
      p(
        "Calloway Medical Supply Inc. distributes medical supplies and reports on the calendar year. It pays income tax to a single taxing jurisdiction at the rates described in the exhibits and has no uncertain tax positions. You are the senior accountant preparing Calloway's income tax provision for Year 2. Calloway keeps deferred tax assets and deferred tax liabilities in separate ledger accounts.",
      ),
      p("**Part 1.** Using the information in the exhibits above, enter in column B each amount for Year 2."),
      ul(
        "Enter whole numbers.",
        "Enter a deferred tax benefit as a negative number, using a leading minus sign.",
      ),
      grid("provision", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Taxable income for Year 2"),
          num(
            1135000,
            "Start from income before taxes of $1,200,000. Subtract the $40,000 of tax-exempt interest and add back the $15,000 of nondeductible fines (permanent differences). Subtract the $120,000 by which tax depreciation exceeds book depreciation ($380,000 - $260,000). Add the $30,000 by which warranty expense exceeds claims paid ($90,000 - $60,000), and the $50,000 of rent taxed when received. $1,200,000 - $40,000 + $15,000 - $120,000 + $30,000 + $50,000 = $1,135,000.",
          ),
        ],
        [
          cell("Current income tax expense"),
          num(
            238350,
            "$1,135,000 × 21% = $238,350. The Year 2 return is taxed at the 21% rate in effect for Year 2; the 25% rate applies only from Year 3.",
          ),
        ],
        [
          cell("Income taxes payable at December 31, Year 2"),
          num(18350, "Current tax of $238,350 less estimated payments of $220,000 = $18,350."),
        ],
        [
          cell("Deferred tax liability at December 31, Year 2"),
          num(
            105000,
            "The cumulative depreciation difference is $300,000 + $120,000 = $420,000. It reverses in Year 3 and later, when the enacted rate is 25%: $420,000 × 25% = $105,000. The 18% rate is only proposed, so it is ignored.",
          ),
        ],
        [
          cell("Deferred tax asset at December 31, Year 2"),
          num(
            40000,
            "The warranty liability is $80,000 + $90,000 - $60,000 = $110,000, and rent of $50,000 has been taxed but not yet earned. Both will be deductible in Year 3 or later, at 25%: ($110,000 + $50,000) × 25% = $40,000. No valuation allowance is needed.",
          ),
        ],
        [
          cell("Deferred income tax expense (benefit) for Year 2"),
          num(
            18800,
            "Increase in the deferred tax liability, $105,000 - $63,000 = $42,000, less the increase in the deferred tax asset, $40,000 - $16,800 = $23,200: $18,800 of deferred tax expense.",
          ),
        ],
        [
          cell("Part of the deferred income tax expense (benefit) caused by the change in the tax rate"),
          num(
            8800,
            "The opening balances, a net taxable difference of $300,000 - $80,000 = $220,000, were measured at 21% and are remeasured at 25%: $220,000 × (25% - 21%) = $8,800. The whole effect of an enacted rate change goes to income tax expense in the period of enactment. The other $10,000 of deferred expense is the year's net new differences, ($120,000 - $30,000 - $50,000) × 25%.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Prepare the journal entry to record Calloway's income tax expense for Year 2. Select an account in the Account Name column and enter the amount in the Debit or Credit column of the same line. Use one line for each account. Enter whole numbers.",
      ),
      journal(
        "tax-entry",
        TAX_ACCOUNTS,
        [
          dr("Income tax expense", 257150),
          dr("Deferred tax asset", 23200),
          cr("Deferred tax liability", 42000),
          cr("Income taxes payable", 238350),
        ],
        [
          "Total income tax expense is $238,350 current + $18,800 deferred = $257,150.",
          "The deferred tax liability rises by $42,000 and the deferred tax asset by $23,200. Income taxes payable is credited for the whole current tax of $238,350, because the estimated payments were debited to that account during the year; its balance is then the $18,350 still owed.",
          "As a check: ($1,200,000 - $40,000 + $15,000) × 21% = $246,750, plus $8,800 to remeasure the opening balances, plus $40,000 × (25% - 21%) = $1,600 because the year's net new taxable differences will reverse at 25%: $257,150.",
        ],
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00047",
    title: "Fair value measurement: approaches, hierarchy levels and highest and best use",
    blueprint: "III-E",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/fair-value-measurement",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "valuation",
        "Valuation Summary",
        p("**Kingsbridge Diversified Co.**\n**Fair value measurements at December 31, Year 2: summary from the valuation team**"),
        table(
          ["Item", "Description", "How fair value was measured"],
          [
            [
              "A",
              "Bonds of Tarrant Mills Corp., held as available-for-sale",
              "The bonds trade only a few times a month. Our pricing service applies matrix pricing: it values them from the quoted prices of actively traded bonds with similar coupons, maturities and credit ratings.",
            ],
            [
              "B",
              "Note receivable from Galloway Foods Inc., under the fair value option",
              "A five-year note with fixed payments. We discounted its contractual cash flows at the yield on Galloway's own bonds, which trade actively on an exchange.",
            ],
            [
              "C",
              "Preferred shares of Verity Labs Inc.",
              "Verity is privately held, and its shares do not trade. We discounted cash flows that Verity's management projected from its business plan, at a rate drawn from industry data. The projections drive most of the value.",
            ],
            [
              "D",
              "Custom bottling line, written down for impairment",
              "No market exists for used lines like ours. We started from the manufacturer's current price for a new line, $1,200,000, and deducted our engineers' estimate that physical deterioration and functional obsolescence have used up 45% of its service capacity. The deduction is significant to the result.",
            ],
          ],
          { widths: [55, 230, null] },
        ),
      ),
      exhibit(
        "appraisal",
        "Appraisal of Route 9 Property",
        p("**Ashgrove Appraisal Group**\n**Route 9 property: summary of appraisal as of December 31, Year 2**"),
        p(
          "The property is 4 acres of land with a single-story warehouse built in the 1960s, which Kingsbridge uses to store its own goods. We considered three uses.",
        ),
        table(
          ["Use considered", "Findings"],
          [
            ["Continued use as a warehouse", "Market participants would pay $2,400,000 for the property as a warehouse."],
            [
              "Retail development",
              "Zoning permits retail use, and developers have recently bought similar sites nearby for shopping centers. As a vacant retail site, the land would sell for $3,600,000. A buyer would first have to demolish the warehouse, at a cost of $300,000.",
            ],
            [
              "Residential development",
              "As a residential site, the land would sell for $4,500,000, but zoning prohibits residential use, and the town has twice denied requests to rezone the area in the past three years.",
            ],
          ],
          { widths: [230, null] },
        ),
        p("Kingsbridge's management has told us that it intends to keep using the property as a warehouse."),
      ),
      exhibit(
        "crypto",
        "Crypto Asset Market Data",
        p("**Kingsbridge Diversified Co.**\n**Holdings of Keystone tokens at December 31, Year 2**"),
        p(
          "Kingsbridge holds 400 Keystone tokens, crypto assets within the scope of ASC 350-60, which it measures at fair value. It can sell on either of two exchanges at the measurement date.",
        ),
        table(
          ["Exchange", "Share of trading volume in Keystone tokens", "Closing price per token ($)", "Transaction fee per token ($)"],
          [
            ["Exchange X", "72%", "2,050", "30"],
            ["Exchange Y", "28%", "2,100", "45"],
          ],
          { align: ["left", "right", "right", "right"] },
        ),
        p("Kingsbridge paid $1,800 a token when it bought the tokens in Year 1."),
      ),
    ],
    body: [
      p(
        "Kingsbridge Diversified Co. is a holding company that reports on the calendar year under U.S. GAAP. You are on its financial reporting team, reviewing the fair value measurements for its December 31, Year 2, financial statements under ASC 820, *Fair Value Measurement*.",
      ),
      p(
        "**Part 1.** For each measurement in column A, described in the valuation summary exhibit, select in column B the valuation approach it uses, and in column C the level of the fair value hierarchy in which the measurement is classified in its entirety. " +
          ANY_TIMES,
      ),
      grid("hierarchy", [340, 240, 240], [
        [head("Measurement"), head("Valuation approach"), head("Hierarchy level")],
        [
          cell("A. Bonds of Tarrant Mills Corp."),
          approach(
            "Market approach",
            "Matrix pricing values a security from the prices of comparable securities, so it is a market approach technique.",
          ),
          level(
            "Level 2",
            "The inputs are quoted prices of similar, not identical, bonds in active markets, which are observable. The bonds themselves are not actively traded, so the measurement is not Level 1.",
          ),
        ],
        [
          cell("B. Note receivable from Galloway Foods Inc."),
          approach(
            "Income approach",
            "Discounting the note's contractual cash flows turns future amounts into one present value, which is the income approach.",
          ),
          level(
            "Level 2",
            "Every significant input is observable: the contractual payments and a yield taken from Galloway's actively traded bonds. The level depends on the inputs, not the technique, so a present value model with observable inputs is Level 2.",
          ),
        ],
        [
          cell("C. Preferred shares of Verity Labs Inc."),
          approach(
            "Income approach",
            "Discounted cash flows are an income approach technique, even when the shares being valued are equity.",
          ),
          level(
            "Level 3",
            "Management's projections are unobservable and drive most of the value. A measurement is classified by the lowest-level input that is significant to it, so it is Level 3, although the discount rate comes from industry data.",
          ),
        ],
        [
          cell("D. Custom bottling line"),
          approach(
            "Cost approach",
            "Current replacement cost, adjusted for physical deterioration and obsolescence, is the cost approach. It suits a specialized asset with no market of its own.",
          ),
          level(
            "Level 3",
            "The 45% deduction is the engineers' own estimate, an unobservable input that is significant to the result, so the measurement is Level 3 even though the price of a new line is observable.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the appraisal and the crypto asset market data, enter in column B the fair value of each item at December 31, Year 2. The Route 9 property's carrying amount is not recoverable from the cash flows of its use, so Kingsbridge must measure its fair value to compute an impairment loss. Enter whole numbers.",
      ),
      grid("fair-values", [560, 260], [
        [head("Item"), head("Fair value ($)")],
        [
          cell("Route 9 property"),
          num(
            3300000,
            "A nonfinancial asset is measured at its highest and best use by market participants: physically possible, legally permissible and financially feasible. Residential use is not legally permissible. Retail use brings $3,600,000 - $300,000 of demolition = $3,300,000, more than the $2,400,000 for use as a warehouse, so fair value is $3,300,000, whatever Kingsbridge intends to do with the property.",
          ),
        ],
        [
          cell("400 Keystone tokens"),
          num(
            820000,
            "Exchange X has the greatest volume and level of activity, so it is the principal market and its price is used, even though Exchange Y would net more ($2,100 - $45 = $2,055 against $2,050 - $30 = $2,020). Transaction fees are not deducted in measuring fair value: 400 × $2,050 = $820,000. The $1,800 cost plays no part.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00048",
    title: "Commitments and contingencies: ranges, recoveries, guarantees and purchase obligations",
    blueprint: "III-B",
    skill: "Application",
    reference: "/far/liabilities/commitments-and-warranties",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "environmental",
        "Environmental Matter Summary",
        p("**Pinecrest Building Products Inc.**\n**Millbrook landfill: summary prepared by environmental counsel, February 20, Year 4**"),
        ul(
          "In August, Year 3, the state Department of Environmental Protection named Pinecrest and three other companies potentially responsible parties (PRPs) for contamination at the Millbrook landfill, to which each sent waste for many years before Year 1. Given Pinecrest's association with the site, an unfavorable outcome is probable.",
          "An engineering study completed in November, Year 3, estimates the total cost of remediation at $2,000,000 to $3,200,000. No amount within that range is a better estimate than any other. The timing of the payments has not been fixed.",
          "The PRPs have agreed to allocate the cost: Pinecrest 30%, Aldine Chemical Co. 25%, Brook Metals Inc. 25%, and Vessey Paints Co. 20%. Aldine was liquidated in bankruptcy in Year 3 and will pay nothing. The three remaining PRPs have agreed to absorb Aldine's share in proportion to their own shares.",
          "Pinecrest's insurance policies exclude pollution, and no other party is expected to contribute.",
        ),
      ),
      exhibit(
        "litigation",
        "Litigation and Insurance",
        p("**Haddon Lumber Yards v. Pinecrest Building Products Inc.**"),
        ul(
          "**Counsel's letter, March 2, Year 4.** A roof collapsed at Haddon's store in June, Year 3, and Haddon claims that Pinecrest's trusses were defective. In counsel's opinion, an unfavorable outcome is probable. Counsel estimates the loss at $400,000 to $900,000, with $650,000 the most likely amount.",
          "**Insurer's letter, December 18, Year 3.** Timberline Casualty Co. accepts coverage of the Haddon claim under Pinecrest's product liability policy, subject to a deductible of $150,000 per occurrence and a limit of $2,000,000.",
        ),
      ),
      exhibit(
        "sale",
        "Division Sale Summary",
        table(
          null,
          [
            ["Date of sale", "October 1, Year 3"],
            ["Business sold", "Cedar Mill division"],
            ["Buyer", "Brightline Lumber LLC, which is not related to Pinecrest"],
            ["Cash received", "$2,100,000"],
            ["Carrying amount of the division's net assets", "$1,800,000"],
            [
              "Guarantee",
              "To close the sale, Pinecrest guaranteed Brightline's $3,000,000 five-year bank loan, which runs from October 1, Year 3, to September 30, Year 8. Brightline paid no fee for the guarantee.",
            ],
            [
              "Fair value of the guarantee",
              "A bank would charge $45,000 to issue the same guarantee to an unrelated party in a standalone transaction.",
            ],
            ["Credit assessment", "Default is remote, and expected credit losses are immaterial."],
            ["Accounting policy", "Guarantee liabilities are reduced on a straight-line basis over the term of the guarantee."],
          ],
          { widths: [290, null] },
        ),
      ),
      exhibit(
        "purchases",
        "Purchase Agreements",
        p(
          "**Granite Kiln Co. supply agreement.** Granite financed a kiln dedicated to Pinecrest's needs on the strength of this agreement, signed in Year 1. Pinecrest must buy at least 50,000 tons of calcined clay a year through Year 8, or pay for any shortfall, and cannot cancel the agreement. The base price per ton is set for each year, as shown below, and an energy surcharge that varies with natural gas prices is added to it.",
        ),
        table(
          ["Year", "Base price per ton ($)"],
          [
            ["Year 3", "38"],
            ["Year 4", "40"],
            ["Year 5", "42"],
            ["Year 6", "44"],
            ["Year 7", "46"],
            ["Year 8", "48"],
          ],
          { widths: [160, 200], align: ["left", "right"] },
        ),
        p("Pinecrest bought 50,000 tons in Year 3, for $1,900,000 plus surcharges."),
        p(
          "**Resin purchase contract.** On November 15, Year 3, Pinecrest signed a noncancelable contract to buy 20,000 gallons of resin at $15.00 a gallon, for delivery in February, Year 4. At December 31, Year 3, the market price of the resin is $11.50 a gallon. Pinecrest holds firm, noncancelable sales contracts for products that will use 5,000 gallons of the resin, priced to recover its full cost.",
        ),
      ),
    ],
    body: [
      p(
        "Pinecrest Building Products Inc., a nonissuer, makes roof trusses and other building products and reports on the calendar year. Its Year 3 financial statements will be available to be issued on March 6, Year 4. You are the senior accountant preparing the amounts for its commitments and contingencies, using the exhibits above, which reflect everything known through that date.",
      ),
      p("Enter in column B each amount for Pinecrest's Year 3 financial statements. Enter whole numbers. If an amount is zero, enter a zero."),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Environmental remediation liability at December 31, Year 3"),
          num(
            800000,
            "A loss is probable, and with no best estimate in the range, the minimum total cost, $2,000,000, is used. Pinecrest accrues its own 30% share plus its part of Aldine's share, which the paying parties absorb in proportion to their 75% of the shares: 30% ÷ 75% = 40% of the total. $2,000,000 × 40% = $800,000. The accrual is not discounted, because the timing of payments is not fixed.",
          ),
        ],
        [
          cell("Reasonably possible environmental loss in excess of the amount accrued, to be disclosed"),
          num(
            480000,
            "At the top of the range, Pinecrest's 40% would be $3,200,000 × 40% = $1,280,000. The reasonably possible loss above the accrual is $1,280,000 - $800,000 = $480,000.",
          ),
        ],
        [
          cell("Litigation liability for the Haddon claim at December 31, Year 3"),
          num(
            650000,
            "The collapse happened in June, Year 3, so the condition existed at year-end. Counsel calls the loss probable and names $650,000 as the most likely amount, so that best estimate is accrued rather than the $400,000 minimum. The liability is reported in full; the insurance recovery is not netted against it.",
          ),
        ],
        [
          cell("Insurance receivable for the Haddon claim at December 31, Year 3"),
          num(
            500000,
            "The insurer accepted coverage in December, so a recovery is probable. It is a separate asset, limited to the loss recognized: $650,000 - $150,000 deductible = $500,000, well within the $2,000,000 limit.",
          ),
        ],
        [
          cell("Gain on the sale of the Cedar Mill division"),
          num(
            255000,
            "A guarantee issued as part of a sale is recognized at fair value, the $45,000 a bank would charge, and takes part of the proceeds. Gain: $2,100,000 - $45,000 - $1,800,000 = $255,000, not $300,000.",
          ),
        ],
        [
          cell("Guarantee liability at December 31, Year 3"),
          num(
            42750,
            "The $45,000 liability is reduced straight-line over the 60-month term. Three months, October to December, have passed: $45,000 × 3/60 = $2,250, which leaves $42,750. A remote chance of paying does not remove the obligation to stand ready.",
          ),
        ],
        [
          cell("Fixed and determinable portion of the Granite obligation at December 31, Year 3, for all remaining years"),
          num(
            11000000,
            "The agreement is noncancelable, was part of arranging Granite's financing of the kiln, and has more than a year to run, so its unrecorded fixed and determinable portion is disclosed. Years 4 to 8: 50,000 tons × ($40 + $42 + $44 + $46 + $48) = 50,000 × $220 = $11,000,000. The surcharge varies with gas prices, so it is described rather than included, and Year 3 purchases are already made.",
          ),
        ],
        [
          cell("Loss on the resin purchase contract recognized in Year 3"),
          num(
            52500,
            "The market price has fallen $15.00 - $11.50 = $3.50 below the contract price. The 5,000 gallons covered by firm sales contracts are protected, so only 15,000 gallons produce a loss: 15,000 × $3.50 = $52,500, recognized now with a liability.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00049",
    title: "Revenue recognition: principal or agent, consignment, bill-and-hold and returns",
    blueprint: "III-C",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/revenue-recognition",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "marketplace",
        "Marketplace Report",
        p("**Alder Ridge Outfitters Inc.**\n**Marketplace report, December, Year 2**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Sales by outside vendors through the marketplace, at the prices the vendors set", "500,000"],
            ["Alder Ridge's commission, 12% of vendor sales", "60,000"],
            ["Paid or payable to vendors", "440,000"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "Vendors list their own products on the Alder Ridge website, set their own prices, ship from their own warehouses, and handle returns. Alder Ridge never holds the goods. It collects each customer's payment and pays the vendor the price less its commission.",
        ),
      ),
      exhibit(
        "arrangements",
        "Memo on Sales Arrangements",
        fields(
          ["To:", "Revenue accountant"],
          ["From:", "Controller"],
          ["Date:", "January 6, Year 3"],
          ["Subject:", "December arrangements to review"],
        ),
        ol(
          "**Pinnacle tents.** We sell Pinnacle Tentworks tents on our website at prices we set. When a customer orders, we buy the tent from Pinnacle, which ships it directly to the customer. We must pay Pinnacle whether or not the customer pays us, we handle all complaints and returns, and we cannot send returned tents back to Pinnacle. December orders shipped: $240,000 at our prices, for which we owe Pinnacle $150,000.",
          "**Bayside Paddle Co.** On December 1, we shipped 40 kayaks to Bayside, a dealer, on consignment. Bayside sells them at our list price of $1,200, keeps a 15% commission, and remits the rest to us. It may return unsold kayaks at any time and owes nothing for a kayak until it is sold. Bayside sold 25 of the kayaks in December.",
          "**Forgewell knives.** Forgewell Knife Co. consigns handmade knives to us. We display them in our flagship store and sell them at prices Forgewell sets, keep 20% of each sale, and remit the rest to Forgewell. We may return unsold knives at any time. Knife sales in December were $18,000.",
          "**Trailhead Rentals.** On December 20, Trailhead ordered 200 mountain bikes at $500 each and, because its new store will not open until February, asked us to keep them until then. We billed Trailhead $100,000 on December 20, payable in 30 days. The bikes are tagged with Trailhead's name, stored in a separate bay, and ready to ship, and we may not use them to fill other orders. Our custodial service is immaterial in the context of the contract.",
          "**Ridgeline Camps.** On December 28, we billed Ridgeline Camps $45,000 for 90 tents that Ridgeline asked us to hold until spring. The tents remain in our general stock, and we fill other customers' orders from that stock.",
        ),
      ),
      exhibit(
        "footwear",
        "Footwear Sales and Returns",
        p("**Alder Ridge Outfitters Inc.**\n**Footwear, December, Year 2**"),
        table(
          null,
          [
            ["December footwear sales on account", "$800,000"],
            ["Return policy", "Unworn footwear may be returned within 30 days for a full refund"],
            ["Expected returns", "6% of sales, based on years of stable experience"],
            ["Cost of footwear sold", "55% of the selling price; returned pairs can be resold at full price"],
            ["Returns received in December from November sales", "$21,000, charged against the refund liability"],
          ],
          { widths: [330, null] },
        ),
        p("Alder Ridge uses a perpetual inventory system."),
      ),
    ],
    body: [
      p(
        "Alder Ridge Outfitters Inc. sells outdoor gear online, in its own stores, and through dealers, and reports on the calendar year under U.S. GAAP. You are the revenue accountant reviewing December, Year 2, the last month of the year. The arrangements are described in the exhibits above.",
      ),
      p(
        "**Part 1.** Enter in column B the revenue, if any, that Alder Ridge recognizes in December, Year 2, from each arrangement in column A. Enter whole numbers. If no revenue is recognized, enter a zero.",
      ),
      grid("revenue", [560, 260], [
        [head("Arrangement"), head("Revenue, December, Year 2 ($)")],
        [
          cell("Sales by outside vendors through the Alder Ridge marketplace"),
          num(
            60000,
            "Alder Ridge never controls the vendors' goods: the vendors set the prices, hold and ship the goods, and handle returns. Alder Ridge arranges the sales as an agent, so its revenue is its commission: $500,000 × 12% = $60,000.",
          ),
        ],
        [
          cell("Pinnacle tents sold on the Alder Ridge website"),
          num(
            240000,
            "Alder Ridge controls each tent before it reaches the customer: it sets the price, is primarily responsible for the sale, and bears the risk of returned tents it cannot send back. As principal, it reports the $240,000 billed to customers as revenue and the $150,000 owed to Pinnacle as cost of goods sold.",
          ),
        ],
        [
          cell("Kayaks shipped to Bayside Paddle Co."),
          num(
            30000,
            "Shipment to a consignee is not a sale: Bayside owes nothing for unsold kayaks and can return them, so Alder Ridge keeps control until Bayside sells to a customer. Revenue is the price of the 25 kayaks sold, 25 × $1,200 = $30,000. Bayside's commission, $4,500, is a selling expense, not a reduction of revenue.",
          ),
        ],
        [
          cell("Forgewell knives sold in the flagship store"),
          num(
            3600,
            "Forgewell keeps control of the knives until they are sold: it sets the prices, and Alder Ridge can return unsold knives. Alder Ridge is the consignee, acting as an agent, so its revenue is its commission: $18,000 × 20% = $3,600.",
          ),
        ],
        [
          cell("Mountain bikes ordered by Trailhead Rentals"),
          num(
            100000,
            "All four bill-and-hold criteria are met: Trailhead asked for the arrangement for a substantive reason, the bikes are identified as Trailhead's, they are ready for transfer, and Alder Ridge cannot use them for other orders. Trailhead has obtained control, so 200 × $500 = $100,000 is recognized in December, though the bikes are still in Alder Ridge's warehouse.",
          ),
        ],
        [
          cell("Tents ordered by Ridgeline Camps"),
          num(
            0,
            "The tents are not identified as Ridgeline's, and Alder Ridge fills other orders from the same stock, so Ridgeline has not obtained control. A bill alone transfers nothing; revenue waits until the tents are set aside for Ridgeline or delivered.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Prepare the two journal entries below for Alder Ridge's December footwear sales, using the footwear exhibit. Record sales revenue at the amount Alder Ridge expects to be entitled to.",
      ),
      ul(
        "Select an account in the Account Name column and enter the amount in the Debit or Credit column of the same line. Use one line for each account.",
        "Enter whole numbers.",
      ),
      p("**1.** The entry to record the December footwear sales on account."),
      journal(
        "footwear-sales",
        RETURN_ACCOUNTS,
        [dr("Accounts receivable", 800000), cr("Sales revenue", 752000), cr("Refund liability", 48000)],
        [
          "Revenue is the consideration Alder Ridge expects to keep: $800,000 × (1 - 6%) = $752,000.",
          "The $48,000 it expects to refund ($800,000 × 6%) is a refund liability, not revenue. Customers are billed the full $800,000, so accounts receivable is debited for $800,000.",
          "The $21,000 of November returns were charged against the refund liability set up in November and do not enter December's entry.",
        ],
      ),
      p("**2.** The entry to record the cost of the December footwear sales."),
      journal(
        "footwear-cost",
        RETURN_ACCOUNTS,
        [dr("Cost of goods sold", 413600), dr("Right of return asset", 26400), cr("Inventory", 440000)],
        [
          "The footwear shipped cost $800,000 × 55% = $440,000, which leaves inventory.",
          "The cost of the pairs expected back, $48,000 × 55% = $26,400, is an asset for the right to recover them; they can be resold at full price, so no reduction in value is needed. Cost of goods sold is the rest: $440,000 - $26,400 = $413,600.",
        ],
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-FAR-00050",
    title: "Subsequent events: recognized and nonrecognized events and the evaluation date",
    blueprint: "III-G",
    skill: "Analysis",
    reference: "/far/special-topics-and-transactions/subsequent-events",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "calendar",
        "Reporting Calendar",
        p("**Quarry Hill Tools Inc.**\n**Year 2 financial reporting calendar**"),
        table(
          ["Date", "Step"],
          [
            ["December 31, Year 2", "Balance sheet date"],
            ["February 24, Year 3", "Controller completes the draft financial statements and notes"],
            [
              "March 12, Year 3",
              "Audit committee approves the financial statements, which are complete in a form that complies with GAAP; auditor's report dated",
            ],
            ["March 20, Year 3", "Financial statements delivered to the bank and the shareholders"],
          ],
          { widths: [200, null] },
        ),
        p("No approvals are needed after the audit committee's."),
      ),
      exhibit(
        "events",
        "Events After Year-End",
        p("**Quarry Hill Tools Inc.**\n**Controller's log of events after December 31, Year 2**"),
        table(
          ["Date", "Event"],
          [
            [
              "January 10, Year 3",
              "Hallett Supply Co. agreed to pay Quarry Hill $120,000 to settle Quarry Hill's suit, filed in Year 2, for infringement of a Quarry Hill patent. Hallett paid on January 30.",
            ],
            [
              "January 20, Year 3",
              "Benton Hardware, a customer, filed for bankruptcy. Its financial condition had been deteriorating throughout Year 2. Benton owed Quarry Hill $180,000 at December 31, Year 2, and its trustee expects to pay unsecured creditors 30% of their claims. The allowance for credit losses at December 31, Year 2, includes $30,000 for Benton's balance.",
            ],
            [
              "February 3, Year 3",
              "A fire destroyed Quarry Hill's Dayton warehouse and its contents, an uninsured loss of $600,000.",
            ],
            [
              "February 15, Year 3",
              "Quarry Hill agreed to pay $250,000 to settle a suit by a customer injured in December, Year 2, by a defective Quarry Hill saw. At December 31, Year 2, Quarry Hill had accrued $175,000, its counsel's best estimate at the time.",
            ],
            [
              "March 2, Year 3",
              "The board declared a cash dividend of $0.50 a share on the 120,000 shares outstanding, payable April 1, Year 3.",
            ],
            ["March 17, Year 3", "Quarry Hill signed an agreement to acquire Lorimer Fasteners Inc. for $8,000,000."],
          ],
          { widths: [170, null] },
        ),
      ),
      exhibit(
        "dividends",
        "Dividend Record",
        p("**Quarry Hill Tools Inc.**\n**Cash dividends declared in Year 2**"),
        table(
          ["Date declared", "Per share", "Shares", "Amount", "Payment date"],
          [
            ["June 9, Year 2", "$0.50", "120,000", "$60,000", "July 15, Year 2 (paid)"],
            ["December 8, Year 2", "$0.50", "120,000", "$60,000", "January 15, Year 3"],
          ],
          { align: ["left", "right", "right", "right", "left"] },
        ),
      ),
    ],
    body: [
      p(
        "Quarry Hill Tools Inc., a nonissuer that is not an SEC filer, makes hand and power tools and reports on the calendar year. You are the assistant controller completing its Year 2 financial statements. The exhibits above give the reporting calendar and the events that occurred after December 31, Year 2. Treat every event as material.",
      ),
      p("**Part 1.** Select in column B the date through which Quarry Hill evaluates subsequent events for its Year 2 financial statements."),
      grid("evaluation-date", [520, 300], [
        [head("Item"), head("Date")],
        [
          cell("Date through which subsequent events are evaluated"),
          pick(
            ["December 31, Year 2", "February 24, Year 3", "March 12, Year 3", "March 20, Year 3"],
            "March 12, Year 3",
            "An entity that is not an SEC filer evaluates subsequent events through the date its statements are available to be issued: complete in a form that complies with GAAP, with every approval obtained. That is March 12, Year 3. The February 24 draft was not yet approved, and March 20 is the issue date, which an SEC filer would use. Quarry Hill also discloses the March 12 date and that it is the date the statements were available to be issued.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each event in column A, select in column B how it is reflected in Quarry Hill's Year 2 financial statements. " +
          ANY_TIMES,
      ),
      grid("events", [400, 420], [
        [head("Event"), head("Treatment in the Year 2 financial statements")],
        [
          cell("Settlement of Quarry Hill's patent suit against Hallett Supply Co. (January 10)"),
          eventTreatment(
            "Nonrecognized: disclose in the notes without adjusting Year 2 amounts",
            "Quarry Hill is the plaintiff, so the suit is a gain contingency. The suit existed at year-end, which for a loss would make the settlement a recognized event, but ASC 450 does not let a gain be recognized before it is realized, and this one was realized in January, Year 3. No receivable or gain is recorded at December 31, Year 2; the settlement is disclosed as a subsequent event, and the $120,000 gain belongs to Year 3.",
          ),
        ],
        [
          cell("Bankruptcy of Benton Hardware (January 20)"),
          eventTreatment(
            "Recognized: adjust the Year 2 financial statements",
            "Benton's financial condition had been deteriorating throughout Year 2, so the bankruptcy is evidence about a receivable that was already impaired at year-end. The allowance for credit losses at December 31, Year 2, is adjusted.",
          ),
        ],
        [
          cell("Fire at the Dayton warehouse (February 3)"),
          eventTreatment(
            "Nonrecognized: disclose in the notes without adjusting Year 2 amounts",
            "The fire is a new event after the balance sheet date and tells nothing about conditions at year-end, so Year 2 amounts are not adjusted. The uninsured $600,000 loss is disclosed, with its nature and an estimate of its effect.",
          ),
        ],
        [
          cell("Settlement of the injury suit (February 15)"),
          eventTreatment(
            "Recognized: adjust the Year 2 financial statements",
            "The injury happened in December, Year 2, so the obligation existed at year-end, and the settlement is the best evidence of its amount. The accrual is adjusted to the settlement amount.",
          ),
        ],
        [
          cell("Cash dividend declared by the board (March 2)"),
          eventTreatment(
            "Nonrecognized: disclose in the notes without adjusting Year 2 amounts",
            "A cash dividend becomes a liability when it is declared. This one was declared after year-end, so Quarry Hill owed nothing at December 31, Year 2; the declaration is disclosed, not accrued.",
          ),
        ],
        [
          cell("Agreement to acquire Lorimer Fasteners Inc. (March 17)"),
          eventTreatment(
            "Neither adjusted for nor disclosed in the Year 2 financial statements",
            "The agreement was signed after March 12, Year 3, the end of the period through which subsequent events are evaluated, so the Year 2 statements neither reflect nor disclose it, although they were delivered on March 20.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Enter in column B each amount for Quarry Hill's Year 2 financial statements, after any adjustments the events require. Enter whole numbers. Enter a decrease as a negative number, using a leading minus sign.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Liability for the injury suit at December 31, Year 2"),
          num(
            250000,
            "A settlement after year-end of a claim that existed at year-end fixes the amount of the year-end liability: $250,000, which is $250,000 - $175,000 = $75,000 more than the accrual.",
          ),
        ],
        [
          cell("Dividends payable at December 31, Year 2"),
          num(
            60000,
            "Only the dividend declared on December 8, Year 2, was owed at year-end: 120,000 shares × $0.50 = $60,000. The June dividend was paid, and the March 2, Year 3, declaration created no liability at December 31, Year 2.",
          ),
        ],
        [
          cell("Net effect of the events on Year 2 income before income taxes"),
          num(
            -171000,
            "Benton: the allowance for its $180,000 balance must cover the 70% that will not be collected, $180,000 × 70% = $126,000, against $30,000 already provided, so credit loss expense rises $96,000. Injury suit: $75,000 more loss. Total: -$96,000 - $75,000 = -$171,000. The $120,000 gain and the $600,000 fire loss belong to Year 3.",
          ),
        ],
      ]),
    ],
  },
];
