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

const JOURNAL_STEPS = [
  "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
  "Enter each account on only one line of an entry, and enter whole numbers.",
  "If no entry is required, check the No Entry Required box above the table.",
];

/* ---- TBS-FAR-00052: public company reporting --------------------------- */

const FILER = ["Large accelerated filer", "Accelerated filer", "Non-accelerated filer"];

const ATTESTATION = [
  "Required",
  "Not required, because management's own report on internal control is sufficient",
  "Not required, because only large accelerated filers need one",
];

const CYBER_DATE = [
  "Friday, March 6, Year 4",
  "Monday, March 16, Year 4",
  "Wednesday, March 18, Year 4",
  "In the Form 10-Q for the quarter ending March 31, Year 4",
];

const reportedIn = picker([
  "Form 8-K (current report)",
  "Form 10-Q, Part I, Item 1",
  "Form 10-Q, Part I, Item 2",
  "Form 10-Q, Part I, Item 3",
  "Form 10-K, Part II, Item 7",
  "Form 10-K, Part II, Item 7A",
  "Form 10-K, Part II, Item 8",
  "Form 10-K, Part II, Item 9A",
  "No SEC filing required",
]);

/* ---- TBS-FAR-00053: NFP statement of financial position --------------- */

const netAssetClass = picker([
  "Net assets without donor restrictions, undesignated",
  "Net assets without donor restrictions, board-designated",
  "Net assets with donor restrictions",
  "Temporarily restricted net assets",
  "Liability",
  "Not recognized; disclosed in the notes",
  "Not recognized and not disclosed",
]);

/* ---- TBS-FAR-00054: inventory count and purchase commitment ------------ */

const COMMITMENT_ACCOUNTS = [
  "Accounts payable",
  "Allowance to reduce inventory to net realizable value",
  "Cash",
  "Estimated liability on purchase commitment",
  "Inventory",
  "Loss on purchase commitment",
  "Prepaid expenses",
  "Sales revenue",
  "Unearned revenue",
];

/* ---- TBS-FAR-00055: available-for-sale debt securities ------------------ */

const AFS_ACCOUNTS = [
  "Allowance for credit losses",
  "Available-for-sale debt securities",
  "Cash",
  "Credit loss expense",
  "Gain on sale of investments",
  "Held-to-maturity debt securities",
  "Interest income",
  "Interest receivable",
  "Loss on sale of investments",
  "Unrealized holding gain or loss (net income)",
  "Unrealized holding gain or loss (OCI)",
];

/* ---- TBS-FAR-00056: partnership capital --------------------------------- */

const PARTNER_ACCOUNTS = [
  "Cash",
  "Goodwill",
  "Halloway, capital",
  "Halloway, drawing",
  "Ibarra, capital",
  "Ibarra, drawing",
  "Loan payable to Ibarra",
  "Quist, capital",
  "Quist, drawing",
  "Salaries expense",
  "Serrano, capital",
];

/* ---- TBS-FAR-00057: licenses, warranties and modifications -------------- */

const licenseTiming = picker([
  "As the licensee's sales occur",
  "When the license period ends",
  "Over time, evenly over the license period",
  "When the licensee reports the related sales and pays the royalty after each quarter ends",
  "At a point in time, when the customer can first use and benefit from the license",
]);

const warrantyType = picker([
  "Assurance-type: expense the cost of repairs as they are made",
  "Service-type: a separate performance obligation, with revenue recognized over the coverage period",
  "Service-type: a separate performance obligation, with all of its revenue recognized when the controllers are sold",
  "Assurance-type: accrue the expected cost of repairs when the controllers are sold",
]);

const modification = picker([
  "As part of the existing contract, with a cumulative catch-up adjustment",
  "Prospectively for the services that are distinct and with a cumulative catch-up for those that are not",
  "As a separate contract",
  "As the end of the existing contract and the start of a new one, prospectively",
]);

/* ---- TBS-FAR-00058: financing components and payments to customers ------ */

const financing = picker([
  "No adjustment: the contract states no interest rate",
  "Adjust the price: the customer is financing Ravensworth, which recognizes interest expense",
  "No adjustment: a payment received before the transfer of control never contains a financing component",
  "Adjust the price: Ravensworth is financing the customer and recognizes interest income",
  "No adjustment: the transfer and the payment are one year or less apart",
]);

/* ---- TBS-FAR-00060: lessee accounting ---------------------------------- */

const LEASE_ACCOUNTS = [
  "Accrued rent",
  "Cash",
  "Gain on lease remeasurement",
  "Interest expense",
  "Lease cost",
  "Lease liability",
  "Leasehold improvements",
  "Loss on lease remeasurement",
  "Right-of-use asset",
];

const equipmentLease = picker([
  "Recognize a right-of-use asset and a lease liability",
  "Expense each payment when it is paid",
  "Short-term lease: lease cost equal to the rent paid each month, with no right-of-use asset or lease liability",
  "Short-term lease: lease cost straight-line, with no right-of-use asset or lease liability",
]);

export const simulations: TbsQuestion[] = [
  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00051",
    title: "Balance sheet: adjusting a draft balance sheet to the year-end source documents",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: "/far/accounting-basics/reconciling-inventory-ppe-and-payables",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "log",
        "Receiving and Shipping Log",
        p(
          "**Ashgrove Kitchen Supply Co.**\n**Receiving and shipping log, December 27, Year 2, to January 6, Year 3 (excerpt)**",
        ),
        p("**Receipts from vendors**"),
        table(
          ["Receiving report", "Vendor", "Terms", "Shipped by vendor", "Received", "Cost ($)", "Recorded in inventory and accounts payable"],
          [
            ["RR-2281", "Varden Steelworks", "FOB shipping point", "Dec. 22, Year 2", "Dec. 28, Year 2", "18,400", "Dec. 28, Year 2"],
            ["RR-2287", "Pelletier Cutlery", "FOB shipping point", "Dec. 29, Year 2", "Jan. 3, Year 3", "22,600", "Jan. 3, Year 3"],
            [
              "RR-2288",
              "Brannock Glassware",
              "FOB destination",
              "Dec. 30, Year 2",
              "Jan. 4, Year 3",
              "15,800",
              "Dec. 30, Year 2, when the invoice arrived",
            ],
            ["RR-2290", "Corvel Ranges", "FOB shipping point", "Jan. 2, Year 3", "Jan. 5, Year 3", "27,300", "Jan. 5, Year 3"],
          ],
          {
            widths: [100, 150, 130, 120, 115, 85, null],
            align: ["left", "left", "left", "left", "left", "right", "left"],
          },
        ),
        p("**Shipments to customers**"),
        table(
          ["Shipping order", "Customer", "Terms", "Shipped", "Delivered", "Sales price ($)", "Cost ($)", "Sale and cost of goods sold recorded"],
          [
            ["SO-9114", "Ridley Catering", "FOB shipping point", "Dec. 29, Year 2", "Dec. 30, Year 2", "12,800", "8,100", "Dec. 29, Year 2"],
            ["SO-9120", "Fairhaven Bistro Group", "FOB destination", "Dec. 30, Year 2", "Jan. 3, Year 3", "31,000", "19,500", "Dec. 30, Year 2"],
            ["SO-9123", "Halvard Hotels", "FOB shipping point", "Dec. 31, Year 2", "Jan. 2, Year 3", "24,000", "15,000", "Jan. 2, Year 3"],
          ],
          {
            widths: [95, 150, 130, 115, 115, 95, 80, null],
            align: ["left", "left", "left", "left", "left", "right", "right", "left"],
          },
        ),
        p(
          "Ashgrove keeps perpetual inventory records, and the inventory in the draft balance sheet is their balance. Goods are added to the records when the purchase is recorded in accounts payable, and their cost is removed when the sale is recorded.",
        ),
      ),
      exhibit(
        "invoices",
        "January Vendor Invoices",
        p("**Ashgrove Kitchen Supply Co.**\n**Vendor invoices received January 2 to January 16, Year 3**"),
        table(
          ["Vendor", "Invoice date", "Received", "Description", "Amount ($)", "Posted to accounts payable"],
          [
            ["Pelletier Cutlery", "Dec. 29, Year 2", "Jan. 3, Year 3", "Flatware, receiving report RR-2287", "22,600", "Jan. 3, Year 3"],
            ["Tri-County Power", "Jan. 7, Year 3", "Jan. 9, Year 3", "Electricity for December, Year 2", "3,850", "Not yet posted"],
            [
              "Henley & Marsh LLP",
              "Jan. 8, Year 3",
              "Jan. 12, Year 3",
              "Legal review of a supply agreement, services in December, Year 2",
              "9,400",
              "Not yet posted",
            ],
            [
              "Oakridge Equipment Co.",
              "Jan. 12, Year 3",
              "Jan. 13, Year 3",
              "Forklift ordered Dec. 15, Year 2, delivered Jan. 12, Year 3",
              "28,500",
              "Not yet posted",
            ],
            ["Halvorsen Properties", "Jan. 14, Year 3", "Jan. 15, Year 3", "Warehouse rent for February, Year 3", "11,000", "Not yet posted"],
          ],
          {
            widths: [170, 115, 115, null, 95, 140],
            align: ["left", "left", "left", "left", "right", "left"],
          },
        ),
      ),
      exhibit(
        "accruals",
        "Accrued Liabilities Detail",
        p("**Ashgrove Kitchen Supply Co.**\n**General ledger detail: accrued liabilities, December 31, Year 2**"),
        table(
          ["Accrual", "Basis", "Amount ($)"],
          [
            [
              "Accrued wages",
              "One week of the biweekly payroll for December 22, Year 2, to January 4, Year 3, the controller's standard estimate. That payroll covered 10 workdays, 7 of them in Year 2; its gross wages of $42,000 were paid January 8, Year 3.",
              "21,000",
            ],
            ["Accrued electricity", "December usage, estimated from November's bill", "3,500"],
            ["Accrued interest", "Note payable of $600,000 at 6%; interest is paid each March 31 and September 30", "9,000"],
            [
              "Accrued repairs",
              "Loading dock repair completed by Bolton Contractors on December 18, Year 2, at Bolton's quoted price; no invoice received as of January 16, Year 3",
              "12,450",
            ],
            ["Accrued property taxes", "Second-half Year 2 installment, due February 1, Year 3", "31,300"],
            ["Accrued vacation pay", "Vacation earned and unused at December 31, Year 2", "19,000"],
            ["**Total**", "", "**96,250**"],
          ],
          { widths: [170, null, 110], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "insurance",
        "Insurance Policy Declarations",
        p("**Bellmont Mutual Insurance Co.**\n**Commercial property policy: declarations page**"),
        table(
          null,
          [
            ["Named insured", "Ashgrove Kitchen Supply Co."],
            ["Policy number", "CP-448127"],
            ["Policy period", "September 1, Year 2, to August 31, Year 3"],
            ["Premium", "$36,000 for the policy period, paid in full on September 1, Year 2"],
            ["Limit of insurance", "$4,500,000 per occurrence"],
            ["Deductible", "$10,000 per occurrence"],
          ],
          { widths: [220, null] },
        ),
        p(
          "Bookkeeper's note: the $36,000 premium was debited to prepaid expenses when paid, and no entry has been made to it since. The other $5,600 in prepaid expenses is a software subscription for calendar Year 3, paid on December 20, Year 2.",
        ),
      ),
    ],
    body: [
      p(
        "Ashgrove Kitchen Supply Co., a nonissuer, distributes commercial kitchen equipment to restaurants and hotels and reports on the calendar year. You are the senior accountant, and the controller has asked you to finish the December 31, Year 2, balance sheet before the books are closed on January 20, Year 3. The draft below was prepared from the unadjusted trial balance, so its retained earnings include Year 2 net income as it stood before any of the adjustments. Ignore income taxes.",
      ),
      p(
        "Ashgrove's policy is to record in accounts payable every vendor invoice on hand when the books are closed for goods it owned, or services it received, by December 31, and to record in accrued liabilities only estimates of costs for which no invoice has arrived. When an invoice arrives for a cost already estimated, it replaces the estimate.",
      ),
      p("Using the exhibits above, enter in column C the net adjustment, if any, needed to each line of the draft balance sheet."),
      ul(
        "Enter an increase as a positive whole number and a decrease as a negative whole number, using a leading minus sign.",
        "If several adjustments affect one line, enter their net amount.",
        "If a line needs no adjustment, enter a zero.",
      ),
      grid("adjustments", [430, 190, 190], [
        [head("Ashgrove Kitchen Supply Co., December 31, Year 2"), head("Draft amount ($)"), head("Adjustment ($)")],
        [
          cell("Cash"),
          cell("214,500", "right"),
          num(
            0,
            "No item involves cash at December 31: the Halvard sale is on account, the January invoices were unpaid at year-end, and the insurance premium was paid in September and recorded then.",
          ),
        ],
        [
          cell("Accounts receivable, net"),
          cell("486,300", "right"),
          num(
            -7000,
            "The Fairhaven goods were shipped FOB destination and delivered January 3, so the $31,000 sale recorded December 30 belongs to Year 3. The Halvard goods were shipped FOB shipping point on December 31, so the $24,000 sale recorded January 2 belongs to Year 2. -$31,000 + $24,000 = -$7,000. The Ridley sale was recorded correctly.",
          ),
        ],
        [
          cell("Inventory"),
          cell("932,400", "right"),
          num(
            11300,
            "Add the Pelletier goods, Ashgrove's from shipment on December 29 under FOB shipping point ($22,600); remove the Brannock goods, still the vendor's under FOB destination ($15,800); restore the Fairhaven goods, still Ashgrove's at year-end ($19,500); and remove the Halvard goods, the customer's once shipped ($15,000). $22,600 - $15,800 + $19,500 - $15,000 = $11,300.",
          ),
        ],
        [
          cell("Prepaid expenses"),
          cell("41,600", "right"),
          num(
            -12000,
            "Eight of the policy's twelve months remain at December 31, so prepaid insurance is $36,000 × 8/12 = $24,000, and the four months that expired, $12,000, are Year 2 expense. The $5,600 software subscription is for Year 3 and stays prepaid.",
          ),
        ],
        [
          cell("Property and equipment, net"),
          cell("1,268,000", "right"),
          num(
            0,
            "The forklift was delivered on January 12, Year 3. An order placed in December creates no asset or liability, so the forklift and its invoice belong to Year 3.",
          ),
        ],
        [cell("**Total assets**"), cell("**2,942,800**", "right"), cell("")],
        [
          cell("Accounts payable"),
          cell("377,900", "right"),
          num(
            20050,
            "Add the Pelletier invoice for goods owned at year-end ($22,600), the Henley & Marsh invoice for December services ($9,400) and the Tri-County Power invoice for December electricity ($3,850), and remove the Brannock invoice for goods not yet owned ($15,800): $22,600 + $9,400 + $3,850 - $15,800 = $20,050. The forklift and the February rent are Year 3 liabilities.",
          ),
        ],
        [
          cell("Accrued liabilities"),
          cell("96,250", "right"),
          num(
            4900,
            "Seven of the ten workdays fell in Year 2, so accrued wages are $42,000 × 7/10 = $29,400, $8,400 more than the $21,000 recorded. The electricity invoice is now in accounts payable, so its $3,500 estimate comes out. $8,400 - $3,500 = $4,900. The repair accrual stays, because no invoice has arrived.",
          ),
        ],
        [
          cell("Note payable, due Year 6"),
          cell("600,000", "right"),
          num(
            0,
            "Nothing changes the principal, and interest is accrued correctly in accrued liabilities: $600,000 × 6% × 3/12 = $9,000 for October to December.",
          ),
        ],
        [cell("Common stock"), cell("400,000", "right"), num(0, "None of the items affects contributed capital.")],
        [
          cell("Retained earnings"),
          cell("1,468,650", "right"),
          num(
            -32650,
            "Each adjustment's effect on Year 2 income: Fairhaven -$11,500 ($31,000 - $19,500), Halvard +$9,000 ($24,000 - $15,000), legal fees -$9,400, electricity -$350 ($3,850 - $3,500), wages -$8,400, insurance -$12,000. Total -$32,650. As a check, assets fall by $7,700 and liabilities rise by $24,950: -$7,700 - $24,950 = -$32,650.",
          ),
        ],
        [cell("**Total liabilities and stockholders' equity**"), cell("**2,942,800**", "right"), cell("")],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00052",
    title: "Public company reporting: filer status, deadlines and Forms 10-K, 10-Q and 8-K",
    blueprint: "I-D",
    skill: "Application",
    reference: "/far/specialized-reporting/public-company-reporting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "market-data",
        "Shareholder and Market Data",
        p("**Tessaly Diagnostics Corp.**\n**Data for the Year 3 Form 10-K**"),
        table(
          ["Item", "Amount"],
          [
            ["Common shares outstanding, June 30, Year 3 (the last business day of the second fiscal quarter)", "42,000,000"],
            ["Common shares held at June 30, Year 3, by directors, executive officers and entities they control", "6,500,000"],
            ["Common shares held at June 30, Year 3, by all other holders", "35,500,000"],
            ["Closing price per share, June 30, Year 3", "$18.00"],
            ["Closing price per share, December 31, Year 3", "$24.50"],
            ["Revenue, Year 3", "$212,000,000"],
            ["Revenue, Year 2", "$188,000,000"],
          ],
          { widths: [null, 170], align: ["left", "right"] },
        ),
        p(
          "Tessaly has filed annual and quarterly reports with the SEC for more than ten years, and it filed its Year 2 Form 10-K as an accelerated filer. It has one class of common stock, it is not an emerging growth company, and it has variable-rate bank debt.",
        ),
      ),
      exhibit(
        "events",
        "Calendar of Events",
        p("**Tessaly Diagnostics Corp.**\n**Corporate events, January to April, Year 4, prepared by the corporate secretary**"),
        table(
          ["Date", "Event"],
          [
            ["January 14, Year 4", "Tessaly completed its acquisition of Venlo Assay Systems, a significant business acquisition."],
            ["February 2, Year 4", "Tessaly's chief financial officer resigned, effective February 27, Year 4."],
            ["February 18, Year 4", "Tessaly hired a regional sales director for its European distributors."],
            ["Monday, March 2, Year 4", "Information technology staff detected unauthorized access to a customer database and began an investigation."],
            [
              "Thursday, March 12, Year 4",
              "After investigating without unreasonable delay, management concluded that the incident is material.",
            ],
            ["April 6, Year 4", "Tessaly's share price fell 7% after a competitor announced a new product."],
          ],
          { widths: [210, null] },
        ),
        p("No federal holiday falls between March 2 and March 31, Year 4."),
      ),
      exhibit(
        "email",
        "Email from Chief Accounting Officer",
        fields(
          ["From:", "Rafael Ostrowski, Chief Accounting Officer"],
          ["To:", "Financial reporting manager"],
          ["Sent:", "January 9, Year 4"],
          ["Subject:", "Year 3 Form 10-K and Year 4 filings"],
        ),
        p(
          "As we start on the Year 3 Form 10-K, please confirm our filer status and our deadlines for the 10-K and the first-quarter 10-Q. Then map each item on the list I sent to the report and item where it belongs.",
        ),
        p(
          "The audit committee meets on February 24 to approve the 10-K. Our new enterprise resource planning system goes live on July 1, Year 4, so the second-quarter close may be slow.",
        ),
        p("Rafael"),
      ),
    ],
    body: [
      p(
        "Tessaly Diagnostics Corp. is an issuer whose common stock is listed on a national securities exchange. It makes laboratory testing equipment and reports on the calendar year. You are the financial reporting manager, planning Tessaly's Form 10-K for Year 3 and its SEC filings in the first half of Year 4.",
      ),
      p("**Part 1.** Using the exhibits above, complete the table below."),
      ul(
        "Enter amounts in whole dollars and periods as a whole number of days or years.",
        "In the other rows, select the best answer from the list.",
      ),
      grid("filer-status", [520, 300], [
        [head("Item"), head("Response")],
        [
          cell("Public float used to determine Tessaly's filer status for its Year 3 Form 10-K ($)"),
          num(
            639000000,
            "Public float is the market value of common equity held by nonaffiliates on the last business day of the second fiscal quarter: 35,500,000 shares × $18.00 = $639,000,000. Shares held by directors, officers and entities they control are left out, and the December 31 price is not used.",
          ),
        ],
        [
          cell("Tessaly's filer category for its Year 3 Form 10-K"),
          pick(
            FILER,
            "Accelerated filer",
            "A public float of at least $75 million but below $700 million makes Tessaly an accelerated filer. The revenue test uses the most recent fiscal year with audited statements at June 30, Year 3, which is Year 2: its revenue of $188 million (and Year 3's $212 million) is above $100 million, so the smaller reporting company exception that would make it a non-accelerated filer does not apply. Using the December 31 price ($869,750,000) or counting affiliates' shares ($756,000,000) would wrongly make it a large accelerated filer.",
          ),
        ],
        [
          cell("Number of days after December 31, Year 3, within which the Year 3 Form 10-K must be filed"),
          num(75, "An accelerated filer files its Form 10-K within 75 days after fiscal year-end. Large accelerated filers have 60 days and non-accelerated filers 90."),
        ],
        [
          cell("Number of days after March 31, Year 4, within which the first-quarter Form 10-Q must be filed"),
          num(40, "Large accelerated and accelerated filers file each Form 10-Q within 40 days after the quarter ends; non-accelerated filers have 45."),
        ],
        [
          cell("Auditor's attestation report on internal control over financial reporting in the Year 3 Form 10-K"),
          pick(
            ATTESTATION,
            "Required",
            "Every filer after its first 10-K includes management's report on internal control, and accelerated and large accelerated filers that are not emerging growth companies also include the auditor's attestation on it. Tessaly is an accelerated filer and not an emerging growth company.",
          ),
        ],
        [
          cell("Number of years of audited income statements in the Year 3 Form 10-K"),
          num(
            3,
            "Item 8 presents balance sheets for two year-ends and the other statements, including income statements, for three years: Years 1, 2 and 3. Only a smaller reporting company presents two years of income statements, and Tessaly is not one.",
          ),
        ],
        [
          cell("Last day on which Tessaly may report the data incident on Form 8-K"),
          pick(
            CYBER_DATE,
            "Wednesday, March 18, Year 4",
            "A material cybersecurity incident is reported on Form 8-K within four business days after the company determines that it is material, not after it is discovered. From Thursday, March 12, the four business days are Friday the 13th and Monday the 16th through Wednesday the 18th. March 6 counts from discovery, and March 16 counts calendar days.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each item in column A, select in column B the report and item in which Tessaly presents it, or that no SEC filing is required. " +
          ANY_TIMES,
      ),
      grid("reports", [470, 350], [
        [head("Item"), head("Where it is reported")],
        [
          cell("The completion of the Venlo Assay Systems acquisition"),
          reportedIn(
            "Form 8-K (current report)",
            "Completing a significant acquisition is a triggering event for a current report on Form 8-K, generally due within four business days. The acquired business's financial statements may follow by amendment.",
          ),
        ],
        [
          cell("The resignation of the chief financial officer"),
          reportedIn(
            "Form 8-K (current report)",
            "The departure of a principal officer, such as the chief financial officer, is reported currently on Form 8-K, generally within four business days, rather than waiting for the next periodic report.",
          ),
        ],
        [
          cell("The hiring of the regional sales director"),
          reportedIn(
            "No SEC filing required",
            "Only appointments and departures of directors and principal officers trigger a Form 8-K. A regional sales director is not a principal officer, and the hiring is not otherwise a reportable event.",
          ),
        ],
        [
          cell("The audited statements of cash flows and the independent auditor's report on the financial statements"),
          reportedIn(
            "Form 10-K, Part II, Item 8",
            "Item 8, Financial Statements and Supplementary Data, holds the audited financial statements, the notes and the auditor's report on them. Item 9A, Controls and Procedures, holds management's report on internal control, not the financial statements.",
          ),
        ],
        [
          cell("Management's discussion of Year 3 liquidity, capital resources and critical accounting estimates"),
          reportedIn(
            "Form 10-K, Part II, Item 7",
            "Management's discussion and analysis (MD&A) in Item 7 explains results of operations, liquidity and capital resources, including known trends and critical accounting estimates.",
          ),
        ],
        [
          cell("A table showing the effect on pretax income of a one-percentage-point rise in interest rates on Tessaly's variable-rate debt outstanding at December 31, Year 3"),
          reportedIn(
            "Form 10-K, Part II, Item 7A",
            "Interest rate sensitivity is a quantitative disclosure about market risk, which belongs in Item 7A of the annual report. Item 3 of Part I of the 10-Q holds the quarterly update of the same disclosure. Only smaller reporting companies may omit it.",
          ),
        ],
        [
          cell("Condensed balance sheets at March 31, Year 4, and December 31, Year 3"),
          reportedIn(
            "Form 10-Q, Part I, Item 1",
            "Item 1 of Part I of the 10-Q holds the condensed interim financial statements. The balance sheet at quarter-end is compared with the one at the end of the preceding fiscal year.",
          ),
        ],
        [
          cell("Management's explanation of material changes in results of operations since the Year 3 Form 10-K"),
          reportedIn(
            "Form 10-Q, Part I, Item 2",
            "Item 2 of Part I of the 10-Q is the interim MD&A, which focuses on material changes since the last annual report. Item 7 of the 10-K is the annual MD&A.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00053",
    title: "NFP statement of financial position: net asset classes, board designations and an underwater endowment",
    blueprint: "I-B-1",
    skill: "Application",
    reference: "/far/specialized-reporting/nfp-statement-of-financial-position",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "balances",
        "Year-End Balances",
        p("**Larkfield Reading Alliance**\n**Asset and liability balances, December 31, Year 2, after all adjusting entries**"),
        table(
          ["Account", "Amount ($)"],
          [
            ["Cash and cash equivalents (operating account)", "418,000"],
            ["Pledges receivable", "60,000"],
            ["Prepaid expenses", "12,000"],
            ["Operating investments", "205,000"],
            ["Endowment investments", "1,323,000"],
            ["Property and equipment, net", "540,000"],
            ["**Total assets**", "**2,558,000**"],
            ["Accounts payable and accrued expenses", "74,000"],
            ["Refundable advance", "40,000"],
            ["Note payable to bank", "150,000"],
            ["**Total liabilities**", "**264,000**"],
            ["**Total net assets**", "**2,294,000**"],
          ],
          { widths: [null, 170], align: ["left", "right"] },
        ),
        p("The bookkeeper has not yet divided net assets between the two classes."),
      ),
      exhibit(
        "endowment",
        "Endowment Report",
        p("**Larkfield Reading Alliance**\n**Endowment funds, December 31, Year 2**"),
        table(
          ["Fund", "Terms", "Original gift or transfer ($)", "Fair value, Dec. 31, Year 2 ($)"],
          [
            [
              "Ferris Scholarship Fund",
              "Gift from the Ferris family in Year 1. The donor requires the gift to be held in perpetuity and its return spent on scholarships.",
              "600,000",
              "684,000",
            ],
            [
              "Lindqvist Reading Fund",
              "Gift from Ingrid Lindqvist in March, Year 2. The donor requires the gift to be held in perpetuity; its return may be spent for any purpose.",
              "400,000",
              "371,000",
            ],
            [
              "Board reserve fund",
              "Unrestricted cash the board transferred in Year 1 to function as an endowment. The board may spend principal and return by majority vote.",
              "250,000",
              "268,000",
            ],
            ["**Total**", "", "**1,250,000**", "**1,323,000**"],
          ],
          { widths: [180, null, 150, 150], align: ["left", "left", "right", "right"] },
        ),
        p(
          "In Year 2 the board appropriated $30,000 of the Ferris fund's return, which was spent on scholarships during the year; the fair values above are after that spending. No other endowment return has been appropriated. Larkfield follows its state's enacted version of the Uniform Prudent Management of Institutional Funds Act.",
        ),
      ),
      exhibit(
        "gifts",
        "Development Office Notes",
        fields(
          ["To:", "Staff accountant"],
          ["From:", "Development director"],
          ["Date:", "January 12, Year 3"],
          ["Subject:", "Gifts and grants for the year-end statements"],
        ),
        ol(
          "**Pruitt gift.** On December 29, Year 2, the Pruitt family gave $100,000 in cash to establish a permanent endowment for staff training. The cash was still in the operating account at year-end, awaiting investment.",
          "**Abernathy Foundation.** A $120,000 gift received in March, Year 2, is restricted to the summer reading program. Larkfield spent $75,000 of it on the program in Year 2, and the rest is in the operating account.",
          "**Corwin Bank pledge.** In November, Year 2, Corwin Bank made an unconditional promise to give $60,000, payable in June, Year 3, with no restriction on its use. We expect to collect it in full.",
          "**Merriam Foundation grant.** Merriam promised $100,000 toward a new literacy center if Larkfield raises $150,000 of matching gifts by September 30, Year 3, and is released from its promise if the match is not met. Merriam advanced $40,000 in December, Year 2, which Larkfield must return if the match is not met. We have raised $35,000 of the match so far.",
          "**Book van.** A $50,000 gift received in Year 1 was restricted to buying a mobile book van. Larkfield bought a van for $58,000 and placed it in service in May, Year 2. The donor said nothing about how long the van must be used.",
          "**Volunteers.** Volunteers gave 2,400 hours reading with children in Year 2.",
        ),
      ),
    ],
    body: [
      p(
        "Larkfield Reading Alliance is a nongovernmental not-for-profit organization that runs reading programs for children and reports on the calendar year. You are the staff accountant preparing its statement of financial position at December 31, Year 2. Every balance in the exhibits is correctly measured; what remains is how each is presented.",
      ),
      p(
        "**Part 1.** Using the exhibits above, enter in column B each amount for Larkfield's December 31, Year 2, statement of financial position or its notes. Enter whole numbers. If an amount is nil, enter a zero.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Cash and cash equivalents"),
          num(
            318000,
            "The $100,000 Pruitt gift is cash that the donor has limited to a long-term purpose, a permanent endowment, so it is reported apart from cash available for current use: $418,000 - $100,000 = $318,000. The $45,000 of the Abernathy gift stays in cash and cash equivalents, because it is restricted to a program Larkfield runs now, not to a long-term purpose.",
          ),
        ],
        [
          cell("Net assets without donor restrictions: undesignated"),
          num(
            766000,
            "Total net assets of $2,294,000, less net assets with donor restrictions of $1,260,000 and the board-designated $268,000: $766,000.",
          ),
        ],
        [
          cell("Net assets without donor restrictions: board-designated endowment"),
          num(
            268000,
            "The board reserve fund is a quasi-endowment that the board can undo, so it stays without donor restrictions, shown as board-designated at its fair value of $268,000. The $250,000 originally transferred leaves out the fund's return since then.",
          ),
        ],
        [
          cell("Net assets with donor restrictions"),
          num(
            1260000,
            "Ferris fund $684,000 + Lindqvist fund $371,000 + Pruitt gift $100,000 + unspent Abernathy gift $45,000 ($120,000 - $75,000) + Corwin pledge $60,000 = $1,260,000. The van gift was released when the van was placed in service, and the Merriam advance is a liability.",
          ),
        ],
        [
          cell("Aggregate amount by which donor-restricted endowment funds are underwater, for the notes"),
          num(
            29000,
            "The Lindqvist fund's fair value of $371,000 is $29,000 below the $400,000 the donor requires to be maintained. The Ferris fund is above its original gift, and the board reserve fund is not donor-restricted, so neither enters the disclosure.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each item in column A, select in column B how Larkfield reports it in its December 31, Year 2, statement of financial position. " +
          ANY_TIMES,
      ),
      grid("classification", [470, 350], [
        [head("Item"), head("Reported as")],
        [
          cell("The $84,000 by which the Ferris fund's fair value exceeds the original gift"),
          netAssetClass(
            "Net assets with donor restrictions",
            "Return on a donor-restricted endowment stays in net assets with donor restrictions until the board appropriates it for spending. Only the $30,000 appropriated and spent in Year 2 was released, and it is no longer in the fund.",
          ),
        ],
        [
          cell("The $29,000 by which the Lindqvist fund's fair value is below the original gift"),
          netAssetClass(
            "Net assets with donor restrictions",
            "Losses on an underwater endowment reduce net assets with donor restrictions, and the fund stays in that class at its $371,000 fair value. Charging the deficiency to net assets without donor restrictions was the FASB's former rule.",
          ),
        ],
        [
          cell("The $40,000 Merriam advanced in December, Year 2"),
          netAssetClass(
            "Liability",
            "Merriam's promise has a barrier, the matching requirement, and a right of release, so it is conditional. Cash received before the condition is met is a refundable advance, a liability, not a contribution.",
          ),
        ],
        [
          cell("The $60,000 of Merriam's promise not yet advanced"),
          netAssetClass(
            "Not recognized; disclosed in the notes",
            "A conditional promise to give is not recognized until the barrier is overcome. Larkfield has raised only $35,000 of the $150,000 match, so nothing more is recorded, but the notes disclose the amount promised and the matching condition, as they do for every conditional promise received.",
          ),
        ],
        [
          cell("The $50,000 gift for the book van"),
          netAssetClass(
            "Net assets without donor restrictions, undesignated",
            "A restriction to buy a long-lived asset expires when the asset is placed in service, unless the donor says how long it must be used. The van went into service in May, Year 2, so the $50,000 was released and is part of net assets without donor restrictions.",
          ),
        ],
        [
          cell("The $60,000 Corwin Bank pledge"),
          netAssetClass(
            "Net assets with donor restrictions",
            "An unconditional promise payable in a later period carries an implied time restriction, even with no restriction on its use. It stays with donor restrictions until the cash is due in June, Year 3. \"Temporarily restricted\" was a net asset class before ASU 2016-14 replaced the three classes with two.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00054",
    title: "Inventory: year-end count, goods in transit, consignments and a loss on a purchase commitment",
    blueprint: "II-C",
    skill: "Analysis",
    reference: "/far/assets/inventory",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "count",
        "Physical Count and Ledger Data",
        p("**Ardley Tile & Stone Co.**\n**Physical inventory, December 31, Year 2**"),
        table(
          ["Location", "Cost ($)"],
          [
            ["Main warehouse, bays 1 to 12", "598,400"],
            ["Main warehouse, bay 13", "41,600"],
            ["Showroom", "44,300"],
            ["**Total, as counted**", "**684,300**"],
          ],
          { widths: [null, 170], align: ["left", "right"] },
        ),
        p(
          "The count was taken after the close of business on December 31, Year 2, and priced at FIFO cost. Goods that had left the warehouse before the count, and goods that had not yet arrived, were not counted.",
        ),
        p("**General ledger, before adjustment**"),
        table(
          ["Account", "Amount ($)"],
          [
            ["Inventory, January 1, Year 2", "702,000"],
            ["Purchases for Year 2, including freight-in", "4,215,600"],
          ],
          { widths: [null, 170], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "transit",
        "Shipments in Transit",
        p("**Ardley Tile & Stone Co.**\n**Shipments in transit at December 31, Year 2**"),
        table(
          ["Document", "Other party", "Terms", "Shipped", "Arrived", "Cost to Ardley ($)", "Recorded by Ardley"],
          [
            ["RR-6107", "Durango Quarry, supplier", "FOB shipping point", "Dec. 28, Year 2", "Jan. 4, Year 3", "36,800", "Purchase recorded Jan. 4, Year 3"],
            ["RR-6108", "Ostrava Glass Works, supplier", "FOB destination", "Dec. 30, Year 2", "Jan. 3, Year 3", "18,900", "Purchase recorded Dec. 30, Year 2"],
            ["BL-3391", "Fairmont Builders, customer", "FOB destination", "Dec. 30, Year 2", "Jan. 2, Year 3", "27,400", "Sale of $41,000 recorded Jan. 2, Year 3"],
            ["BL-3394", "Kittredge Homes, customer", "FOB shipping point", "Dec. 31, Year 2", "Jan. 3, Year 3", "14,200", "Sale of $21,300 recorded Dec. 31, Year 2"],
          ],
          {
            widths: [90, 200, 130, 115, 115, 110, null],
            align: ["left", "left", "left", "left", "left", "right", "left"],
          },
        ),
      ),
      exhibit(
        "consignment",
        "Consignment Arrangements",
        p("**Ardley Tile & Stone Co.**\n**Consignment arrangements in effect at December 31, Year 2**"),
        ol(
          "**Pavia Ceramics, consignor.** Under an agreement signed in October, Year 2, Pavia ships decorative tile to Ardley, which sells it to contractors and keeps a 20% commission. Title stays with Pavia until Ardley sells the tile. The 1,600 cartons in bay 13 at December 31 are Pavia's; the count crew priced them at Pavia's invoice price of $26 a carton. Ardley has recorded no purchase of Pavia tile.",
          "**Lakeshore Home Center, consignee.** On December 4, Year 2, Ardley shipped 500 boxes of mosaic tile costing $52 a box to Lakeshore, which sells them for Ardley and keeps a 15% commission. Ardley paid $1,500 of freight to deliver the boxes to Lakeshore and recorded it in freight-in. Lakeshore's December report shows 180 boxes sold in December. Ardley records a sale only when Lakeshore reports one, and it recorded those 180.",
        ),
      ),
      exhibit(
        "commitment",
        "Memo on Purchase Commitment",
        fields(
          ["To:", "Controller"],
          ["From:", "Tomas Brandt, Purchasing Manager"],
          ["Date:", "February 4, Year 3"],
          ["Subject:", "Marchetti porcelain contract"],
        ),
        p(
          "On October 15, Year 2, we signed a noncancelable contract with Marchetti Porcelain to buy 40,000 square feet of porcelain floor tile at $6.50 a square foot, for delivery on March 10, Year 3. Porcelain prices fell sharply in the fourth quarter. Supplier quotes for the same tile have been:",
        ),
        table(
          ["Date", "Price per square foot ($)"],
          [
            ["October 15, Year 2", "6.50"],
            ["December 31, Year 2", "5.60"],
            ["February 4, Year 3", "5.50"],
          ],
          { widths: [null, 200], align: ["left", "right"] },
        ),
        p(
          "On November 2, Year 2, before prices fell, we signed a firm, noncancelable contract to sell 10,000 square feet of the Marchetti tile to Brightline Developers at $9.40 a square foot for delivery in April, Year 3. Our other costs to handle and deliver that tile will be about $0.60 a square foot. The other 30,000 square feet are not covered by any sales contract.",
        ),
      ),
    ],
    body: [
      p(
        "Ardley Tile & Stone Co., a nonissuer, distributes ceramic, stone and porcelain tile. It uses a periodic inventory system with the FIFO cost flow method and reports on the calendar year. You are the senior accountant finishing the Year 2 inventory work, and Ardley's Year 2 financial statements will be issued on February 12, Year 3.",
      ),
      p(
        "**Part 1.** Using the exhibits above, enter in column B the amount by which each item changes the physical count in arriving at the inventory Ardley should report at December 31, Year 2. Then enter that inventory and Ardley's cost of goods sold for Year 2.",
      ),
      ul(
        "Enter whole numbers.",
        "Enter an amount added to the count as a positive number and an amount removed from it as a negative number, using a leading minus sign.",
        "If an item does not change the count, enter a zero.",
      ),
      grid("count", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Pavia Ceramics tile in bay 13"),
          num(
            -41600,
            "A consignee never owns consigned goods. The Pavia tile belongs to Pavia until Ardley sells it, so the $41,600 counted in bay 13 is removed.",
          ),
        ],
        [
          cell("Boxes of mosaic tile at Lakeshore Home Center"),
          num(
            17600,
            "Ardley keeps title to the 320 unsold boxes (500 - 180). Freight to deliver them to Lakeshore, where they will be sold, is part of their cost: $1,500 ÷ 500 = $3 a box. 320 × ($52 + $3) = $17,600. Leaving out the freight gives $16,640.",
          ),
        ],
        [
          cell("Durango Quarry shipment (RR-6107)"),
          num(
            36800,
            "Under FOB shipping point, Ardley owned the goods from December 28, when Durango shipped them. They were in transit at the count, so their $36,800 cost is added.",
          ),
        ],
        [
          cell("Ostrava Glass Works shipment (RR-6108)"),
          num(
            0,
            "Under FOB destination, the goods were Ostrava's until they arrived on January 3. They were not counted and are not added. The purchase recorded on December 30 is an error in purchases, not in the count.",
          ),
        ],
        [
          cell("Fairmont Builders shipment (BL-3391)"),
          num(
            27400,
            "Under FOB destination, the goods stayed Ardley's until Fairmont received them on January 2, and the sale was rightly recorded then. They had left the warehouse before the count, so their $27,400 cost is added.",
          ),
        ],
        [
          cell("Kittredge Homes shipment (BL-3394)"),
          num(
            0,
            "Under FOB shipping point, Kittredge owned the goods once they were shipped on December 31, and Ardley recorded the sale that day. They were rightly left out of the count.",
          ),
        ],
        [
          cell("Inventory to report at December 31, Year 2"),
          num(
            724500,
            "$684,300 - $41,600 + $17,600 + $36,800 + $27,400 = $724,500.",
          ),
        ],
        [
          cell("Cost of goods sold for Year 2"),
          num(
            4211000,
            "Purchases are corrected first: $4,215,600 + $36,800 Durango, owned in Year 2 - $18,900 Ostrava, not owned until Year 3 = $4,233,500. Cost of goods sold: $702,000 + $4,233,500 - $724,500 = $4,211,000. Using the ledger's purchases gives $4,193,100.",
          ),
        ],
      ]),
      p("**Part 2.** Prepare the journal entries for the Marchetti purchase commitment."),
      ul(...JOURNAL_STEPS),
      p("**1.** The adjusting entry, if any, at December 31, Year 2."),
      journal(
        "commitment-year-end",
        COMMITMENT_ACCOUNTS,
        [dr("Loss on purchase commitment", 27000), cr("Estimated liability on purchase commitment", 27000)],
        [
          "A loss on a noncancelable purchase commitment is recognized in the period the market price falls below the contract price, unless the amounts to be realized are protected by firm sales contracts.",
          "The 10,000 square feet sold to Brightline will bring in $9.40, more than the $6.50 contract price plus $0.60 of other costs, so they are protected. The other 30,000 square feet are not: 30,000 × ($6.50 - $5.60) = $27,000, measured at the December 31 price. The February price would give $30,000, and applying the decline to all 40,000 square feet would give $36,000.",
        ],
      ),
      p(
        "**2.** On March 10, Year 3, Marchetti delivered the 40,000 square feet and Ardley paid the contract price in cash. The market price that day was $5.40 a square foot. Ardley records goods bought under purchase commitments directly in inventory.",
      ),
      journal(
        "commitment-delivery",
        COMMITMENT_ACCOUNTS,
        [
          dr("Inventory", 227000),
          dr("Estimated liability on purchase commitment", 27000),
          dr("Loss on purchase commitment", 6000),
          cr("Cash", 260000),
        ],
        [
          "Ardley pays 40,000 × $6.50 = $260,000. The 10,000 protected square feet go into inventory at the contract price, $65,000, and the other 30,000 at the market price, 30,000 × $5.40 = $162,000: $227,000 in all.",
          "The liability absorbs the $27,000 loss recognized in Year 2, and the further decline from $5.60 to $5.40 on the 30,000 unprotected square feet, $6,000, is a Year 3 loss.",
        ],
      ),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00055",
    title: "Available-for-sale debt securities: credit loss limit, OCI and reclassification on sale",
    blueprint: "II-E-1",
    skill: "Application",
    reference: "/far/assets/investments",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "register",
        "Investment Register",
        p("**Corrigan Precision Instruments Inc.**\n**Debt securities bought January 1, Year 1**"),
        table(
          ["Security", "Face ($)", "Cost ($)", "Stated rate", "Effective rate", "Fair value, Dec. 31, Year 1 ($)", "Fair value, Dec. 31, Year 2 ($)"],
          [
            ["Tasman Freight Corp. bonds, due Dec. 31, Year 8", "800,000", "800,000", "6%", "6%", "742,000", "760,000"],
            ["Brookhurst Utilities bonds, due Dec. 31, Year 5", "400,000", "382,682", "4%", "5%", "391,000", "Sold Jan. 2, Year 2"],
          ],
          {
            widths: [230, 100, 100, 90, 100, 140, 140],
            align: ["left", "right", "right", "right", "right", "right", "right"],
          },
        ),
        p(
          "Both securities are classified as available for sale. Interest on each is paid every December 31, and Corrigan amortizes discounts by the effective interest method. Corrigan has not elected the fair value option.",
        ),
      ),
      exhibit(
        "credit",
        "Credit Review Results",
        p("**Corrigan Precision Instruments Inc.**\n**Treasury credit reviews: Tasman Freight Corp. bonds**"),
        table(
          ["Review date", "Present value of cash flows expected to be collected, at the 6% effective rate ($)"],
          [
            ["December 31, Year 1", "730,000"],
            ["December 31, Year 2", "775,000"],
          ],
          { widths: [220, null], align: ["left", "right"] },
        ),
        ul(
          "Tasman lost two large shipping contracts in Year 1 and its credit rating was cut twice. Its outlook improved in Year 2 after it won new business.",
          "Market interest rates for comparable bonds fell during Year 1 and rose during Year 2; that explains the rest of the movement in fair value.",
          "Tasman paid its Year 1 and Year 2 coupons on time.",
          "Corrigan does not intend to sell the Tasman bonds, and it is not more likely than not that it will be required to sell them before it recovers their amortized cost.",
        ),
      ),
      exhibit(
        "trade",
        "Broker Trade Confirmation",
        p("**Halberd Securities LLC**\n**Trade confirmation**"),
        table(
          null,
          [
            ["Client", "Corrigan Precision Instruments Inc."],
            ["Trade and settlement date", "January 2, Year 2"],
            ["Transaction", "Sell $400,000 face amount, Brookhurst Utilities 4% bonds due December 31, Year 5"],
            ["Price", "98.375% of face"],
            ["Principal amount", "$393,500"],
            ["Accrued interest", "None"],
            ["Net proceeds", "$393,500"],
          ],
          { widths: [240, null] },
        ),
        p("On the same day Corrigan bought $300,000 of 90-day Treasury bills, which it reports as cash equivalents."),
      ),
    ],
    body: [
      p(
        "Corrigan Precision Instruments Inc. makes laboratory measuring instruments, invests its surplus cash in corporate bonds and reports on the calendar year. You are the senior accountant responsible for its investment accounting for Years 1 and 2. Ignore income taxes.",
      ),
      p("**Part 1.** Using the exhibits above, enter in column B each amount for Year 1. Round to the nearest whole dollar."),
      grid("year-1", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Interest income on the Brookhurst bonds for Year 1"),
          num(
            19134,
            "Interest income on an available-for-sale bond is measured on amortized cost, as for a held-to-maturity bond: $382,682 × 5% = $19,134. The $16,000 coupon ($400,000 × 4%) is the cash received, and the $3,134 difference amortizes the discount.",
          ),
        ],
        [
          cell("Unrealized holding gain on the Brookhurst bonds reported in other comprehensive income for Year 1"),
          num(
            5184,
            "Amortized cost at December 31, Year 1, is $382,682 + $3,134 = $385,816. The holding gain is fair value less amortized cost: $391,000 - $385,816 = $5,184. Measuring from the $382,682 cost would count the $3,134 of amortization, already in interest income, a second time.",
          ),
        ],
        [
          cell("Credit loss expense on the Tasman bonds for Year 1"),
          num(
            58000,
            "The credit loss estimate is $800,000 - $730,000 = $70,000, but the allowance cannot exceed the amount by which fair value is below amortized cost: $800,000 - $742,000 = $58,000. Corrigan could sell the bonds for $742,000, so it records $58,000.",
          ),
        ],
      ]),
      p("**Part 2.** Prepare the journal entries for the three events below."),
      ul(...JOURNAL_STEPS),
      p("**1.** The remeasurement of the Tasman bonds at December 31, Year 1. (The interest received that day has been recorded.)"),
      journal(
        "tasman-year-1",
        AFS_ACCOUNTS,
        [dr("Credit loss expense", 58000), cr("Allowance for credit losses", 58000)],
        [
          "The whole $58,000 decline below amortized cost is a credit loss, limited by fair value, so it goes to net income through the allowance. Nothing goes to OCI.",
          "Recording the full $70,000 estimate would carry the bonds at $730,000, below the $742,000 they could be sold for.",
        ],
      ),
      p("**2.** The sale of the Brookhurst bonds on January 2, Year 2."),
      journal(
        "brookhurst-sale",
        AFS_ACCOUNTS,
        [
          dr("Cash", 393500),
          dr("Unrealized holding gain or loss (OCI)", 5184),
          cr("Available-for-sale debt securities", 391000),
          cr("Gain on sale of investments", 7684),
        ],
        [
          "The bonds are carried at their December 31, Year 1, fair value of $391,000, which is removed.",
          "The realized gain is the proceeds less amortized cost: $393,500 - $385,816 = $7,684. No interest has accrued since the December 31 payment, so amortized cost has not changed.",
          "The $5,184 holding gain in AOCI is reclassified out, so it is not counted in comprehensive income twice: $393,500 + $5,184 = $391,000 + $7,684.",
        ],
      ),
      p("**3.** The remeasurement of the Tasman bonds at December 31, Year 2. (The interest received that day has been recorded.)"),
      journal(
        "tasman-year-2",
        AFS_ACCOUNTS,
        [
          dr("Allowance for credit losses", 33000),
          dr("Unrealized holding gain or loss (OCI)", 15000),
          cr("Credit loss expense", 33000),
          cr("Available-for-sale debt securities", 15000),
        ],
        [
          "The credit loss estimate is now $800,000 - $775,000 = $25,000, within the $800,000 - $760,000 = $40,000 by which fair value is below amortized cost, so the allowance is $25,000. Reducing it from $58,000 is a $33,000 recovery in net income.",
          "The other $40,000 - $25,000 = $15,000 of the decline comes from higher market rates and goes to OCI, reducing the security's carrying amount. The bonds are reported at $800,000 - $15,000 - $25,000 = $760,000.",
        ],
      ),
      p(
        "**Part 3.** Enter in column B each amount for Year 2. Enter a loss or a debit balance as a negative number, using a leading minus sign.",
      ),
      grid("year-2", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Other comprehensive income (loss) from the two securities for Year 2"),
          num(
            -20184,
            "Reclassification of the Brookhurst gain on the sale, -$5,184, and the noncredit decline on the Tasman bonds, -$15,000: -$20,184. The $7,684 realized gain and the $33,000 credit loss recovery go to net income, not OCI.",
          ),
        ],
        [
          cell("Accumulated other comprehensive income (loss) for the securities at December 31, Year 2"),
          num(
            -15000,
            "The $5,184 credit balance from Year 1 was reclassified on the sale, leaving only the $15,000 unrealized loss on the Tasman bonds, a debit balance: $5,184 - $20,184 = -$15,000.",
          ),
        ],
      ]),
    ],
  },
  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00056",
    title: "Partnership capital: dividing income with allowances, a retirement and an admission by the bonus method",
    blueprint: "II-I",
    skill: "Application",
    reference: "/far/equity/partnerships",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Partnership Agreement Excerpts",
        p("**Driftwood Studio**\n**Articles of partnership, as amended (excerpts)**"),
        ol(
          "**Salary allowances.** Each year Halloway is allowed $60,000, Ibarra $48,000 and Quist $36,000.",
          "**Interest allowances.** Each partner is allowed interest at 8% on the partner's capital balance at the beginning of the year.",
          "**Remainder.** Any income or loss remaining after the salary and interest allowances is shared 50% by Halloway, 30% by Ibarra and 20% by Quist.",
          "**Partner loans.** A loan by a partner to the partnership is a liability of the partnership, not capital, and interest on it is an expense of the partnership.",
          "**Retirement and admission.** When a partner retires or a new partner is admitted, any difference between the amount paid or invested and the capital balance given up or acquired is recorded by the bonus method. The partners who were partners immediately before the change share the bonus in proportion to their remainder ratios in effect before the change. No goodwill is recorded.",
        ),
      ),
      exhibit(
        "capital",
        "Capital Account Data",
        p("**Driftwood Studio**\n**Partners' capital, Year 2**"),
        table(
          ["Partner", "Capital, January 1, Year 2 ($)", "Drawings, Year 2 ($)"],
          [
            ["Mara Halloway", "240,000", "50,000"],
            ["Luis Ibarra", "160,000", "40,000"],
            ["Dana Quist", "100,000", "30,000"],
            ["**Total**", "**500,000**", "**120,000**"],
          ],
          { widths: [null, 220, 200], align: ["left", "right", "right"] },
        ),
        ul(
          "No partner invested or withdrew capital in Year 2 other than through the drawings above.",
          "On July 1, Year 1, Ibarra lent the partnership $40,000 at 5% interest. The loan is still outstanding, and the $2,000 of interest for Year 2 was paid and is included in the partnership's expenses.",
          "Net income for Year 2, before any salary or interest allowances to partners, was $150,000.",
        ),
      ),
      exhibit(
        "changes",
        "Memo on Partner Changes",
        fields(
          ["To:", "Partnership accountant"],
          ["From:", "Mara Halloway, Managing Partner"],
          ["Date:", "January 5, Year 3"],
          ["Subject:", "Quist's retirement and Serrano's admission"],
        ),
        p(
          "Dana Quist retired from the partnership on December 31, Year 2, after the Year 2 income and drawings had been closed to the capital accounts. Luis and I agreed that the partnership would pay Quist $123,200 in cash for Quist's entire interest, and it paid that amount on December 31.",
        ),
        p(
          "On January 2, Year 3, we admitted Elena Serrano as a partner. Serrano invested $150,000 in cash for a 25% interest in partnership capital. From Year 3 the three of us will share any remainder of income 40% to me, 30% to Luis and 30% to Serrano.",
        ),
        p("Our recorded net assets approximate their fair values, so no assets need to be revalued."),
      ),
    ],
    body: [
      p(
        "Driftwood Studio is an architecture firm organized as a general partnership by Mara Halloway, Luis Ibarra and Dana Quist, and it reports on the calendar year. You are the partnership's accountant, closing Year 2 and recording the partner changes that followed.",
      ),
      p(
        "**Part 1.** Using the exhibits above, enter in columns B, C and D each partner's share of Year 2 net income and capital balance at December 31, Year 2, after Year 2 income and drawings are closed and before Quist retires. Enter whole numbers.",
      ),
      grid("division", [340, 160, 160, 160], [
        [head("Item"), head("Halloway ($)"), head("Ibarra ($)"), head("Quist ($)")],
        [
          cell("Share of Year 2 net income"),
          num(
            62200,
            "The allowances total $144,000 of salaries + $40,000 of interest = $184,000, which is $34,000 more than the $150,000 of income; the agreement shares a remaining loss as it does income. Halloway: $60,000 + $240,000 × 8% = $19,200 - 50% × $34,000 = $17,000: $62,200.",
          ),
          num(
            50600,
            "$48,000 + $160,000 × 8% = $12,800 - 30% × $34,000 = $10,200: $50,600. Ibarra's loan is not capital, so it earns no interest allowance; its $2,000 of interest is already an expense in net income.",
          ),
          num(
            37200,
            "$36,000 + $100,000 × 8% = $8,000 - 20% × $34,000 = $6,800: $37,200. The three shares add to $150,000.",
          ),
        ],
        [
          cell("Capital balance at December 31, Year 2"),
          num(252200, "$240,000 + $62,200 - $50,000 of drawings = $252,200."),
          num(
            170600,
            "$160,000 + $50,600 - $40,000 of drawings = $170,600. The $40,000 loan stays a liability and is not added to capital.",
          ),
          num(107200, "$100,000 + $37,200 - $30,000 of drawings = $107,200."),
        ],
      ]),
      p("**Part 2.** Prepare the journal entries for Quist's retirement and Serrano's admission."),
      ul(...JOURNAL_STEPS),
      p("**1.** The partnership pays Quist $123,200 in cash on December 31, Year 2."),
      journal(
        "retirement",
        PARTNER_ACCOUNTS,
        [
          dr("Quist, capital", 107200),
          dr("Halloway, capital", 10000),
          dr("Ibarra, capital", 6000),
          cr("Cash", 123200),
        ],
        [
          "Quist's capital of $107,200 is closed. Quist is paid $123,200 - $107,200 = $16,000 more than that balance, a bonus to the retiring partner.",
          "Halloway and Ibarra bear the bonus in their 50:30 remainder ratio: $16,000 × 5/8 = $10,000 and $16,000 × 3/8 = $6,000. Under the bonus method no goodwill is recorded.",
        ],
      ),
      p("**2.** Serrano invests $150,000 in cash for a 25% interest in capital on January 2, Year 3."),
      journal(
        "admission",
        PARTNER_ACCOUNTS,
        [
          dr("Cash", 150000),
          cr("Serrano, capital", 139200),
          cr("Halloway, capital", 6750),
          cr("Ibarra, capital", 4050),
        ],
        [
          "Capital after the retirement is ($252,200 - $10,000) + ($170,600 - $6,000) = $406,800, and Serrano's investment brings it to $556,800. Serrano is credited with 25% of that: $139,200.",
          "The $150,000 - $139,200 = $10,800 excess is a bonus to Halloway and Ibarra in their 50:30 ratio before the change: $6,750 and $4,050. The new Year 3 ratio does not apply to it.",
        ],
      ),
      p("**Part 3.** Enter Halloway's capital balance immediately after Serrano's admission. Enter a whole number."),
      grid("after-admission", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Halloway, capital, January 2, Year 3"),
          num(248950, "$252,200 - $10,000 share of Quist's bonus + $6,750 share of Serrano's bonus = $248,950."),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00057",
    title: "Revenue recognition: licenses, warranties and contract modifications",
    blueprint: "III-C",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/revenue-recognition",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "licenses",
        "License Agreements",
        p("**Corbett Agritech Inc.**\n**Summary of license agreements signed in Year 2**"),
        ol(
          "**FieldSense software, licensed to Hollin Farms Cooperative.** On January 1, Year 2, Corbett granted Hollin a four-year license to use FieldSense, its crop-planning software, as it exists on that date, and delivered the software and access key that day. FieldSense works on its own without further help from Corbett. The license includes no updates, upgrades or support, and Corbett has no other obligations under it. Hollin paid the fixed fee of $360,000 on January 1, Year 2.",
          "**GreenRow brand, licensed to Pomeroy Garden Products.** On January 1, Year 2, Corbett granted Pomeroy a five-year license to use the GreenRow name and logo on Pomeroy's lawn and garden products. Corbett continues to advertise the GreenRow brand and to support its reputation through its own GreenRow research programs, and Pomeroy expects it to. Pomeroy paid a fixed fee of $250,000 on January 1, Year 2, and pays a royalty of 3% of its sales of GreenRow products, quarterly in arrears. Pomeroy's GreenRow sales were $1,400,000 in Year 2, including $380,000 in the fourth quarter, which Pomeroy reported and paid for on February 10, Year 3.",
        ),
      ),
      exhibit(
        "warranties",
        "Controller Sales and Warranties",
        p("**Corbett Agritech Inc.**\n**FieldNode controller sales, Year 2**"),
        ul(
          "On October 1, Year 2, Corbett sold 600 FieldNode soil-sensor controllers at $2,400 each to farm customers.",
          "Every controller carries Corbett's standard one-year warranty, included in the price at no extra charge, which promises only that the controller is free of manufacturing defects and works as specified. Competitors give the same warranty. Corbett expects repairs under it to cost $40 per controller, and it paid $3,100 for repairs by December 31, Year 2.",
          "Buyers may also buy ProCare, a separately priced three-year plan that starts on the date of sale. ProCare covers damage from any cause, including storms and accidents, and includes an on-site recalibration each year. 200 of the October 1 buyers bought ProCare for $450 each, its standalone selling price. Corbett expects to provide ProCare services evenly over the three years.",
        ),
      ),
      exhibit(
        "modifications",
        "Contract Modifications",
        p("**Corbett Agritech Inc.**\n**Modifications of customer contracts in Year 2**"),
        p("Corbett's orchard-monitoring service is provided evenly, and each month of service is distinct."),
        table(
          ["Customer", "Original contract", "Modification"],
          [
            [
              "Weller Orchards",
              "Monitoring of Weller's main orchard for 24 months from January 1, Year 2, at $15,000 a month, its standalone selling price.",
              "On July 1, Year 2, Weller added monitoring of its smaller south orchard for 18 months from July 1, Year 2, at $9,000 a month, Corbett's standalone selling price for monitoring an orchard of that size. The original contract is unchanged.",
            ],
            [
              "Ashby Ranch",
              "Monitoring of Ashby's orchard for 24 months from January 1, Year 2, at $10,000 a month, its standalone selling price.",
              "On July 1, Year 2, Ashby extended the contract by 12 months, through December 31, Year 4, at $7,000 a month for the added months, a discount Corbett gave to keep Ashby as a customer. Corbett's standalone selling price for the service is still $10,000 a month, and the price of the original months is unchanged.",
            ],
            [
              "Delacroix Vineyards",
              "Design and installation of an irrigation system for $800,000, a single performance obligation satisfied over time. Corbett measures progress by costs incurred to estimated total costs. Estimated total costs were $600,000, and costs incurred in Year 1 were $240,000.",
              "On March 1, Year 2, Delacroix added a pump station for $100,000. Corbett integrates the pump station into the single system it delivers, so it is not distinct. Estimated total costs rose to $680,000. Costs incurred through December 31, Year 2, totaled $544,000.",
            ],
          ],
          { widths: [160, 330, null] },
        ),
      ),
    ],
    body: [
      p(
        "Corbett Agritech Inc. sells farm-management software, sensors and monitoring services and reports on the calendar year. Each contract below is approved, and collection of the consideration is probable. You are the revenue accountant reviewing Corbett's Year 2 revenue before its financial statements are issued in March, Year 3.",
      ),
      p("Using the exhibits above, complete the three tables below."),
      ul(
        "Enter amounts rounded to the nearest whole dollar. If an amount is nil, enter a zero.",
        "In the other rows, select the best answer from the list. " + ANY_TIMES,
      ),
      p("**Part 1.** Licenses"),
      grid("licenses", [500, 320], [
        [head("Item"), head("Response")],
        [
          cell("FieldSense: when the license fee is recognized as revenue"),
          licenseTiming(
            "At a point in time, when the customer can first use and benefit from the license",
            "Software with significant standalone functionality is functional intellectual property. With no updates or other activities that change it, the license is a right to use the software as it exists, recognized when Hollin can first use and benefit from it, January 1, Year 2.",
          ),
        ],
        [
          cell("FieldSense: revenue for Year 2 ($)"),
          num(360000, "The whole $360,000 is Year 2 revenue. Spreading it over the four-year license would give $90,000."),
        ],
        [
          cell("GreenRow: when the fixed fee is recognized as revenue"),
          licenseTiming(
            "Over time, evenly over the license period",
            "A brand name is symbolic intellectual property: its value to Pomeroy depends on Corbett's continuing support of the brand. The license is a right to access the brand, recognized over the five years.",
          ),
        ],
        [
          cell("GreenRow: when the royalty is recognized as revenue"),
          licenseTiming(
            "As the licensee's sales occur",
            "Under the sales-based royalty exception for licenses of intellectual property, a royalty is recognized when the later of the licensee's sale or the satisfaction of the performance obligation occurs. When Pomeroy reports or pays does not matter.",
          ),
        ],
        [
          cell("GreenRow: total revenue for Year 2 ($)"),
          num(
            92000,
            "$250,000 ÷ 5 = $50,000 of the fixed fee, plus 3% × $1,400,000 = $42,000 of royalties: $92,000. The fourth-quarter sales occurred in Year 2, so their $11,400 royalty is Year 2 revenue even though it was reported in Year 3; leaving it out gives $80,600.",
          ),
        ],
      ]),
      p("**Part 2.** Warranties"),
      grid("warranties", [500, 320], [
        [head("Item"), head("Response")],
        [
          cell("Standard one-year warranty: how it is accounted for"),
          warrantyType(
            "Assurance-type: accrue the expected cost of repairs when the controllers are sold",
            "A warranty included in the price that promises only that the product works as specified is an assurance-type warranty. It is not a performance obligation; its expected cost is accrued as an expense and liability when the controllers are sold.",
          ),
        ],
        [
          cell("ProCare plan: how it is accounted for"),
          warrantyType(
            "Service-type: a separate performance obligation, with revenue recognized over the coverage period",
            "ProCare is sold separately and covers more than defects, damage from any cause and recalibration, so it is a service-type warranty: a separate performance obligation recognized as the service is provided.",
          ),
        ],
        [
          cell("Liability for the standard warranty at December 31, Year 2 ($)"),
          num(20900, "600 × $40 = $24,000 accrued when the controllers were sold, less $3,100 of repairs paid: $20,900."),
        ],
        [
          cell("Revenue from ProCare for Year 2 ($)"),
          num(
            7500,
            "200 × $450 = $90,000, earned evenly over 36 months from October 1, Year 2. Three months fall in Year 2: $90,000 × 3/36 = $7,500. The other $82,500 is a contract liability.",
          ),
        ],
      ]),
      p("**Part 3.** Contract modifications"),
      grid("modifications", [180, 400, 240], [
        [head("Customer"), head("How the modification is accounted for"), head("Revenue from the contract for Year 2 ($)")],
        [
          cell("Weller Orchards"),
          modification(
            "As a separate contract",
            "The added service is distinct and priced at its standalone selling price, $9,000 a month, so the modification is a separate contract and the original contract goes on unchanged.",
          ),
          num(234000, "$15,000 × 12 = $180,000 from the original contract plus $9,000 × 6 = $54,000 from the new one: $234,000."),
        ],
        [
          cell("Ashby Ranch"),
          modification(
            "As the end of the existing contract and the start of a new one, prospectively",
            "The added months are distinct but priced below their $10,000 standalone selling price, so the modification is not a separate contract. The remaining months are distinct from the six already provided, so the remaining consideration is spread over them prospectively.",
          ),
          num(
            112800,
            "Remaining consideration is 18 × $10,000 + 12 × $7,000 = $264,000 over 30 months: $8,800 a month. Year 2 revenue is 6 × $10,000 + 6 × $8,800 = $112,800. A separate contract would give $120,000, and a catch-up $108,000.",
          ),
        ],
        [
          cell("Delacroix Vineyards"),
          modification(
            "As part of the existing contract, with a cumulative catch-up adjustment",
            "The pump station is not distinct, so it becomes part of the single performance obligation that was partly satisfied when the contract changed. The new price and progress are applied with a cumulative catch-up.",
          ),
          num(
            400000,
            "Progress at December 31, Year 2, is $544,000 ÷ $680,000 = 80%, so cumulative revenue is 80% × $900,000 = $720,000. Year 1 recognized $240,000 ÷ $600,000 = 40% × $800,000 = $320,000, so Year 2 revenue is $400,000. Spreading the rest of the price over the remaining costs instead would give $400,727.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00058",
    title: "Revenue recognition: significant financing components, noncash consideration and payments to customers",
    blueprint: "III-C",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/revenue-recognition",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "payment-terms",
        "Contracts with Unusual Payment Terms",
        p("**Ravensworth Turbine Services Inc.**\n**Contracts with payment terms that differ from delivery, Year 1**"),
        ol(
          "**Quinlan Paper Mills.** On January 1, Year 1, Ravensworth delivered and installed a turbine control system, and Quinlan obtained control of it that day. Quinlan will pay the whole price of $583,200 on December 31, Year 2; the contract states no interest. Ravensworth agreed to the deferred terms to win the order. A financing transaction between Ravensworth and Quinlan would carry interest at 8%, reflecting Quinlan's credit standing.",
          "**Bellweather Energy Co.** On January 1, Year 1, Bellweather paid $250,000 in full for a turbine that Ravensworth will build and deliver on December 31, Year 2, when Bellweather will obtain control. Ravensworth offered a lower price for payment in advance to fund the turbine's construction; the timing of payment serves no other purpose. Ravensworth's incremental borrowing rate is 6%.",
          "**Tamsin Textile Co.** On October 1, Year 1, Ravensworth delivered a turbine to Tamsin, which obtained control that day. Tamsin will pay $180,000 on July 31, Year 2. A financing transaction with Tamsin would carry interest at 8%. Ravensworth has elected the practical expedient not to adjust for a financing component when the time between transfer and payment is one year or less.",
        ),
      ),
      exhibit(
        "other",
        "Other Customer Arrangements",
        p("**Ravensworth Turbine Services Inc.**\n**Other customer arrangements, Year 1**"),
        ol(
          "**Kesterson Power Corp.** On April 1, Year 1, Ravensworth agreed to provide 12 months of turbine maintenance to Kesterson, starting that day, in exchange for 8,000 shares of Kesterson's listed common stock, which Kesterson transferred to Ravensworth on April 1. Ravensworth provides the service evenly. Kesterson's share price was $24.00 on April 1, Year 1, and $27.00 on December 31, Year 1. Ravensworth's standalone selling price for 12 months of the service is $210,000.",
          "**Harlan Industrial Supply.** Harlan, a distributor, bought $900,000 of replacement parts from Ravensworth in Year 1. Ravensworth paid Harlan a $45,000 slotting fee to feature Ravensworth parts in Harlan's branches during Year 1; the placement is not a good or service distinct from Harlan's purchases. Ravensworth also paid Harlan $30,000 to run print advertisements for Ravensworth's turbines, a distinct service. Advertising agencies charge $18,000 for comparable advertisements.",
        ),
      ),
      exhibit(
        "factors",
        "Present and Future Value Factors",
        p("**Present value and future value of $1**"),
        table(
          ["Periods", "Present value of $1 at 6%", "Present value of $1 at 8%", "Future value of $1 at 6%", "Future value of $1 at 8%"],
          [
            ["1", "0.943396", "0.925926", "1.060000", "1.080000"],
            ["2", "0.889996", "0.857339", "1.123600", "1.166400"],
          ],
          { widths: [100, 190, 190, 190, 190], align: ["left", "right", "right", "right", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Ravensworth Turbine Services Inc. builds, installs and maintains industrial turbines and reports on the calendar year. You are the revenue accountant reviewing contracts entered into in Year 1. In each contract the turbine or system is a single performance obligation satisfied when the customer obtains control, and collection is probable.",
      ),
      p("**Part 1.** Using the exhibits above, complete the table below for the three contracts with unusual payment terms."),
      ul(
        "In the rows that ask how the payment terms are reflected, select the best answer from the list. " + ANY_TIMES,
        "Enter amounts rounded to the nearest whole dollar.",
      ),
      grid("financing", [500, 320], [
        [head("Item"), head("Response")],
        [
          cell("Quinlan: how the payment terms are reflected"),
          financing(
            "Adjust the price: Ravensworth is financing the customer and recognizes interest income",
            "Quinlan obtained the system two years before paying, so Ravensworth is financing Quinlan. The price is adjusted for the time value of money, and the difference is interest income. That the contract states no interest does not remove the financing component.",
          ),
        ],
        [
          cell("Quinlan: revenue recognized on January 1, Year 1 ($)"),
          num(
            500000,
            "Revenue is the cash selling price: the payment discounted at the 8% rate that reflects Quinlan's credit, $583,200 × 0.857339 = $500,000. Discounting at Ravensworth's 6% borrowing rate would give $519,046.",
          ),
        ],
        [
          cell("Quinlan: interest income for Year 1 ($)"),
          num(
            40000,
            "$500,000 × 8% = $40,000. The receivable grows to $540,000 at December 31, Year 1, and to $583,200 at December 31, Year 2 ($540,000 × 1.08).",
          ),
        ],
        [
          cell("Bellweather: how the payment terms are reflected"),
          financing(
            "Adjust the price: the customer is financing Ravensworth, which recognizes interest expense",
            "Bellweather paid two years before obtaining the turbine, and the timing serves only to finance construction, so Bellweather is financing Ravensworth. Ravensworth accrues interest on the contract liability at its own borrowing rate, 6%.",
          ),
        ],
        [
          cell("Bellweather: contract liability at December 31, Year 1 ($)"),
          num(265000, "$250,000 × 1.06 = $265,000, after $15,000 of interest expense for Year 1."),
        ],
        [
          cell("Bellweather: revenue recognized on December 31, Year 2 ($)"),
          num(
            280900,
            "At delivery the contract liability is $250,000 × 1.1236 = $280,900, and all of it becomes revenue. Recognizing only the $250,000 received would ignore the financing.",
          ),
        ],
        [
          cell("Tamsin: how the payment terms are reflected"),
          financing(
            "No adjustment: the transfer and the payment are one year or less apart",
            "Tamsin pays 10 months after it obtained control, and Ravensworth elected the practical expedient, so the price is not adjusted.",
          ),
        ],
        [
          cell("Tamsin: revenue recognized in Year 1 ($)"),
          num(180000, "The full $180,000 is revenue on October 1, Year 1, when Tamsin obtained control of the turbine."),
        ],
      ]),
      p(
        "**Part 2.** Enter in column B each amount for Ravensworth's Year 1 income statement. Enter whole numbers. If an amount is nil, enter a zero.",
      ),
      grid("other", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Revenue from the Kesterson maintenance contract"),
          num(
            144000,
            "Noncash consideration is measured at its fair value at contract inception: 8,000 × $24.00 = $192,000. Nine of the 12 months of service fell in Year 1: $192,000 × 9/12 = $144,000. The later rise in the share price comes from the form of the consideration, so it is not revenue, and the $210,000 standalone selling price is used only when the shares' fair value cannot be reasonably estimated.",
          ),
        ],
        [
          cell("Net revenue from sales to Harlan"),
          num(
            843000,
            "Consideration paid to a customer reduces the transaction price unless it buys a distinct good or service, and then only the excess over its fair value reduces it. The slotting fee buys nothing distinct, so all $45,000 reduces revenue, and the advertising payment exceeds the service's $18,000 fair value by $12,000. $900,000 - $45,000 - $12,000 = $843,000.",
          ),
        ],
        [
          cell("Advertising expense from the payment to Harlan"),
          num(
            18000,
            "Only the fair value of the distinct advertising service, $18,000, is an expense, recorded as if it were bought from a supplier. The other $12,000 of the $30,000 reduces revenue.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00059",
    title: "Income taxes: valuation allowance, an uncertain tax position and the income tax note",
    blueprint: "III-D",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/accounting-for-income-taxes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "provision",
        "Tax Provision Data",
        p("**Ellery Foods Inc.**\n**Income tax provision data, Year 2**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Pretax financial income", "3,000,000"],
            ["Fines paid to a state food-safety agency, included in pretax expenses", "200,000"],
            ["Loss on sale of Brookline Foods shares in Year 2, a capital loss, included in pretax income", "400,000"],
            ["Tax depreciation in excess of book depreciation for Year 2", "250,000"],
            ["Warranty expense accrued in excess of warranty claims paid for Year 2", "150,000"],
            ["Executive compensation expensed and deducted on the Year 2 return (see tax counsel's memo)", "600,000"],
          ],
          { widths: [null, 170], align: ["left", "right"] },
        ),
        ul(
          "The enacted federal income tax rate is 21% for all years. Ellery has no state or local income taxes and files in only one jurisdiction.",
          "Fines paid to a government are not deductible. A capital loss is deductible only against capital gains, and an unused capital loss may be carried back three years and forward five. Ellery realized no capital gains in Year 2 or the three years before it.",
          "Ellery had no other temporary differences, no valuation allowance and no unrecognized tax benefits at January 1, Year 2.",
        ),
      ),
      exhibit(
        "evidence",
        "Valuation Allowance Assessment",
        p("**Ellery Foods Inc.**\n**Tax department: evidence on realization of deferred tax assets, December 31, Year 2**"),
        ol(
          "Ellery has reported pretax income in each of the past three years, $8,400,000 in all, and expects ordinary taxable income to continue.",
          "Ellery has a backlog of $4,000,000 of firm customer orders for Year 3.",
          "The depreciation difference will reverse over the next six years, producing taxable amounts.",
          "Ellery owns land held for investment with a fair value of $1,150,000 and a tax basis of $1,000,000. Management would sell the land, if needed, to produce a capital gain before the capital loss expires; the sale is prudent and feasible, and selling costs would be negligible.",
          "Ellery expects no other capital gains in the next five years.",
        ),
      ),
      exhibit(
        "counsel",
        "Memo from Tax Counsel",
        fields(
          ["To:", "Chief Financial Officer, Ellery Foods Inc."],
          ["From:", "Wexford & Lyle LLP"],
          ["Date:", "January 20, Year 3"],
          ["Subject:", "Deduction for executive compensation"],
        ),
        p(
          "On its Year 2 return Ellery will deduct $600,000 of compensation paid to its chief executive officer, a tax benefit of $126,000 at 21%. The IRS may argue that part of the payment is not deductible. In our opinion the deduction is more likely than not to be sustained on its technical merits. Our estimates of the possible outcomes on settlement, assuming the IRS examines the return with full knowledge of the facts, are:",
        ),
        table(
          ["Tax benefit sustained ($)", "Individual probability"],
          [
            ["126,000", "30%"],
            ["84,000", "25%"],
            ["42,000", "30%"],
            ["0", "15%"],
          ],
          { widths: [240, 240], align: ["right", "right"] },
        ),
        p(
          "No interest or penalties have accrued at December 31, Year 2, because the Year 2 return is not yet due. Ellery's policy, applied consistently, is to classify interest on unrecognized tax benefits as interest expense and penalties as other expense.",
        ),
      ),
      exhibit(
        "email",
        "Email from Tax Director",
        fields(
          ["From:", "Priya Okonkwo, Tax Director"],
          ["To:", "Financial reporting manager"],
          ["Sent:", "February 12, Year 3"],
          ["Subject:", "Note 9 and two developments"],
        ),
        p(
          "On January 28, Year 3, the IRS published a ruling allowing the full deduction in a case like ours. Counsel now believes the full $126,000 benefit is more than 50% likely to be realized.",
        ),
        p(
          "On February 10, Year 3, one house of Congress passed a bill that would lower the corporate rate to 18% from Year 4. The other house has not voted on it.",
        ),
        p("The Year 2 financial statements will be issued on February 26, Year 3. Please review the draft of Note 9 before then."),
      ),
    ],
    body: [
      p(
        "Ellery Foods Inc., an issuer and therefore a public business entity, makes packaged foods and reports on the calendar year. You are the financial reporting manager finishing its Year 2 income tax provision and the related note.",
      ),
      p(
        "**Part 1.** Using the exhibits above, enter in column B each amount for Ellery's Year 2 financial statements. Enter dollar amounts as whole numbers. Enter the effective tax rate as a percentage rounded to two decimal places: for 22.5%, enter 22.50.",
      ),
      grid("provision", [560, 260], [
        [head("Item"), head("Response")],
        [
          cell("Income taxes payable on the Year 2 return as filed ($)"),
          num(
            735000,
            "Taxable income is $3,000,000 + $200,000 of fines + $400,000 capital loss not deductible this year - $250,000 of excess tax depreciation + $150,000 of warranties not yet deductible = $3,500,000, and $3,500,000 × 21% = $735,000. The compensation is deducted on the return.",
          ),
        ],
        [
          cell("Valuation allowance at December 31, Year 2 ($)"),
          num(
            52500,
            "The capital loss gives a deferred tax asset of $400,000 × 21% = $84,000, usable only against capital gains. Selling the land, a prudent and feasible tax-planning strategy, would produce a $150,000 gain, so $250,000 of the loss is not more likely than not to be used: $250,000 × 21% = $52,500. Cumulative income and the backlog produce ordinary income, which cannot absorb a capital loss.",
          ),
        ],
        [
          cell("Liability for unrecognized tax benefits at December 31, Year 2 ($)"),
          num(
            42000,
            "The cumulative probability is 30% for $126,000 and 55% for $84,000, so $84,000 is the largest benefit more than 50% likely to be realized. The liability is $126,000 - $84,000 = $42,000. The probability-weighted benefit of $71,400 would give $54,600.",
          ),
        ],
        [
          cell("Total income tax expense for Year 2 ($)"),
          num(
            766500,
            "Current: $735,000 + $42,000 = $777,000. Deferred: $52,500 more deferred tax liability for depreciation - $31,500 warranty asset ($150,000 × 21%) - $84,000 capital loss asset + $52,500 allowance = -$10,500. $777,000 - $10,500 = $766,500, which is also $630,000 at 21% + $42,000 for the fines + $52,500 + $42,000.",
          ),
        ],
        [
          cell("Effective tax rate for Year 2 (%)"),
          num(25.55, "$766,500 ÷ $3,000,000 = 25.55%.", decimals(2)),
        ],
      ]),
      p(
        "**Part 2.** A staff accountant has drafted part of Note 9 below. Review the draft against the exhibits above, which reflect everything known through February 26, Year 3.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "note",
        rp("**Note 9. Income Taxes (Draft)**"),
        rp(
          "*Rate reconciliation.* ",
          segment(
            "rate-reconciliation",
            "As a public business entity, the Company presents its reconciliation of the statutory federal rate to its effective tax rate in a table, in both percentages and amounts, using the categories GAAP specifies.",
            [
              "As a public business entity, the Company describes the nature of its significant reconciling items but presents no numerical reconciliation.",
              "As a public business entity, the Company presents its reconciliation in percentages only, and only for reconciling items of 5% or more of the amount computed by multiplying pretax income by the statutory federal rate.",
            ],
            "original",
            "A public business entity presents the rate reconciliation as a table in both percentages and amounts, in specified categories, with further detail for items of 5% or more of the statutory amount. Describing the items without numbers is the rule for other entities. Ellery is an issuer, so the draft is right.",
          ),
        ),
        rp(
          "*Deferred tax assets.* ",
          segment(
            "warranty-asset",
            "The Company expects to realize its deferred tax asset for accrued warranties through future ordinary taxable income, including the reversal of its depreciation differences, and has recorded no valuation allowance against it.",
            [
              "Because realizing the deferred tax asset for accrued warranties depends on future taxable income, which the Company cannot be certain of earning in any year, the Company has recorded a full valuation allowance against the entire asset.",
              "Because future income cannot be predicted with certainty, the Company has recorded a valuation allowance against half of its deferred tax asset for accrued warranties.",
            ],
            "original",
            "The warranty deductions will offset ordinary income. Ellery has cumulative pretax income, expects it to continue, and has taxable depreciation differences that will reverse, so it is more likely than not that the asset will be realized. Certainty is not the test.",
          ),
          " ",
          segment(
            "capital-loss",
            "Because the Company has reported cumulative pretax income for the past three years, no valuation allowance is needed for its capital loss carryforward.",
            [
              "The capital loss carryforward can be used only against capital gains. A planned sale of land held for investment would produce gains for only part of it, so the Company has recorded a valuation allowance against the rest.",
              "Because the Company realized no capital gains in the carryback period and expects no capital gains from its operations, it has recorded a valuation allowance against the entire capital loss carryforward.",
              "Because the Company has a backlog of firm customer orders and expects its ordinary taxable income to continue for years, it expects to use the capital loss carryforward in full and has recorded no valuation allowance against it.",
            ],
            "The capital loss carryforward can be used only against capital gains. A planned sale of land held for investment would produce gains for only part of it, so the Company has recorded a valuation allowance against the rest.",
            "Only capital gains can absorb the loss. The land sale is a prudent and feasible tax-planning strategy that would produce a $150,000 gain, so an allowance is needed only for the other $250,000. Ordinary income from past results or the backlog does not help, and ignoring the land overstates the allowance.",
          ),
          " ",
          segment(
            "fines",
            "Because the fines paid to the state food-safety agency will be deductible when the related matter is closed, the Company has recorded a deferred tax asset for them.",
            [
              "The Company has recorded a deferred tax liability for the fines paid to the state food-safety agency.",
              "Because the fines paid to the state food-safety agency were deductible when paid, the Company has recorded a deferred tax asset for them.",
            ],
            "delete",
            "Fines paid to a government are never deductible, so they are a permanent difference. They raise the effective rate but create no deferred tax asset or liability, and the sentence does not belong in the note.",
          ),
        ),
        rp(
          "*Uncertain tax positions.* ",
          segment(
            "measurement",
            "For a tax position that is more likely than not to be sustained on examination, the Company recognizes the probability-weighted expected amount of the benefit, weighting each possible outcome by its individual probability.",
            [
              "For a tax position that is more likely than not to be sustained on examination, the Company recognizes the largest amount of benefit that is more than 50% likely to be realized on settlement.",
              "The Company recognizes the full benefit of each tax position claimed on its return unless the taxing authority challenges it.",
              "The Company recognizes no benefit from a tax position until the position is settled with the taxing authority.",
            ],
            "For a tax position that is more likely than not to be sustained on examination, the Company recognizes the largest amount of benefit that is more than 50% likely to be realized on settlement.",
            "A position that passes the more-likely-than-not threshold is measured at the largest amount of benefit that is more than 50% likely to be realized, using cumulative probabilities. The probability-weighted expected amount is not the measure.",
          ),
          " ",
          segment(
            "interest",
            "Interest and penalties on unrecognized tax benefits are classified as income tax expense, as GAAP requires of every entity that has unrecognized tax benefits.",
            [
              "The Company classifies interest on unrecognized tax benefits as interest expense and penalties as other expense, a policy it applies consistently.",
              "Interest and penalties on unrecognized tax benefits are recognized only when paid.",
            ],
            "The Company classifies interest on unrecognized tax benefits as interest expense and penalties as other expense, a policy it applies consistently.",
            "GAAP lets an entity choose, as a policy applied consistently, whether to classify interest as income tax expense or interest expense and penalties as income tax expense or another expense. Ellery's policy is interest expense and other expense, and interest and penalties are accrued, not recognized when paid.",
          ),
          " ",
          segment(
            "ruling",
            "Because an IRS ruling issued on January 28, Year 3, makes it more likely than not that the full deduction will be sustained, the Company has eliminated its liability for unrecognized tax benefits at December 31, Year 2.",
            [
              "An IRS ruling issued on January 28, Year 3, makes the full deduction more than 50% likely to be sustained. The Company will recognize the effect in Year 3, the period in which the new information was obtained.",
              "An IRS ruling issued on January 28, Year 3, has no effect on the Company's unrecognized tax benefits, because it concerns another taxpayer.",
            ],
            "An IRS ruling issued on January 28, Year 3, makes the full deduction more than 50% likely to be sustained. The Company will recognize the effect in Year 3, the period in which the new information was obtained.",
            "A tax position is measured on the information available at the balance sheet date. New information obtained after year-end is recognized in the period it is obtained, Year 3, even though it arrives before the statements are issued. The ruling does matter, because it concerns the same kind of deduction.",
          ),
        ),
        rp(
          "*Presentation.* ",
          segment(
            "classification",
            "Deferred tax assets and liabilities are classified as current or noncurrent according to the classification of the related asset or liability, and current and noncurrent amounts are presented separately.",
            [
              "All deferred tax assets and liabilities are classified as noncurrent and, because they arise in a single tax jurisdiction, are presented as one net amount.",
              "All deferred tax assets and liabilities are classified as noncurrent and presented separately, without offset.",
              "Deferred tax assets are classified as current and deferred tax liabilities as noncurrent.",
            ],
            "All deferred tax assets and liabilities are classified as noncurrent and, because they arise in a single tax jurisdiction, are presented as one net amount.",
            "All deferred taxes, with any valuation allowance, are classified as noncurrent. Within one tax-paying component and one jurisdiction they are offset and shown as a single amount, and Ellery files only a federal return.",
          ),
          " ",
          segment(
            "rate-bill",
            "Because a bill to lower the corporate rate to 18% from Year 4 passed one house of Congress on February 10, Year 3, the Company has remeasured its deferred tax assets and liabilities at 18%.",
            [
              "Because a bill to lower the corporate rate to 18% from Year 4 passed one house of Congress on February 10, Year 3, the Company has remeasured at 18% its deferred tax balances expected to reverse after Year 3.",
              "Because a bill to lower the corporate rate to 18% is expected to be enacted, the Company has recorded a valuation allowance for the resulting reduction in its deferred tax assets.",
            ],
            "delete",
            "Deferred taxes are measured at enacted rates. A bill that has passed only one house is not enacted, so nothing is remeasured, and the effect will be recognized when a law is enacted.",
          ),
        ),
      ),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00060",
    title: "Lessee accounting: index-based payments, remeasurement for a renewal option and short-term leases",
    blueprint: "III-F",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/lease-accounting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "warehouse",
        "Warehouse Lease Summary",
        p("**Halden Cold Chain Logistics Inc.**\n**Lease of the Riverside warehouse from Marston Industrial Trust**"),
        table(
          null,
          [
            ["Commencement date", "January 1, Year 1"],
            ["Noncancelable term", "5 years, January 1, Year 1, to December 31, Year 5"],
            [
              "Rent",
              "Paid in advance each January 1. Rent for Year 1 is $300,000. Rent for each later year is $300,000 × (Regional Price Index on the preceding December 1 ÷ 120.0), 120.0 being the index at commencement.",
            ],
            ["Renewal option", "One renewal of 3 years, Years 6 to 8, with rent set by the same formula"],
            ["Purchase option and residual value guarantee", "None"],
            ["Warehouse fair value and remaining economic life at commencement", "$9,500,000 and 40 years"],
            ["Initial direct costs, lease incentives and other payments", "None"],
          ],
          { widths: [300, null] },
        ),
        p("**Regional Price Index**"),
        table(
          ["Date", "Index"],
          [
            ["December 1, Year 1", "123.6"],
            ["December 1, Year 2", "127.2"],
          ],
          { widths: [240, 140], align: ["left", "right"] },
        ),
        p("The Regional Price Index is published once a year, as of December 1."),
      ),
      exhibit(
        "memo",
        "Lease Accounting Memo",
        fields(
          ["To:", "Lease accountant"],
          ["From:", "Assistant controller"],
          ["Date:", "January 6, Year 3"],
          ["Subject:", "Riverside warehouse lease"],
        ),
        ol(
          "At commencement, management concluded that exercising the renewal option was not reasonably certain. The lease was classified as an operating lease. Halden cannot readily determine the rate implicit in the lease, and its incremental borrowing rate for a five-year borrowing was 6%.",
          "On December 31, Year 2, Halden finished installing $1,400,000 of blast freezers in the warehouse. They have a 10-year useful life and cannot be removed without substantial cost. Management has concluded that exercising the renewal option is now reasonably certain.",
          "Halden reassessed the lease's classification at December 31, Year 2, and it remains an operating lease. Halden's incremental borrowing rate on that date for a six-year borrowing was 7%.",
        ),
      ),
      exhibit(
        "factors",
        "Present Value Factors",
        p("**Present value of an annuity of $1**"),
        table(
          ["Periods", "Ordinary annuity at 6%", "Annuity due at 6%", "Ordinary annuity at 7%", "Annuity due at 7%"],
          [
            ["3", "2.673012", "2.833393", "2.624316", "2.808018"],
            ["4", "3.465106", "3.673012", "3.387211", "3.624316"],
            ["5", "4.212364", "4.465106", "4.100197", "4.387211"],
            ["6", "4.917324", "5.212364", "4.766540", "5.100197"],
          ],
          { widths: [100, 190, 190, 190, 190], align: ["left", "right", "right", "right", "right"] },
        ),
      ),
      exhibit(
        "equipment",
        "Equipment Lease Schedule",
        p("**Halden Cold Chain Logistics Inc.**\n**Equipment leases signed in Year 1**"),
        table(
          ["Equipment and class", "Term", "Payments", "Options", "Short-term lease election for the class"],
          [
            [
              "Forklifts (material handling equipment)",
              "11 months, October 1, Year 1, to August 31, Year 2",
              "$4,000 a month in advance; the first month is free",
              "Extension of 6 months, not reasonably certain to be exercised",
              "Elected",
            ],
            [
              "Refrigerated trailers (transportation equipment)",
              "9 months, November 1, Year 1, to July 31, Year 2",
              "$6,500 a month in advance",
              "Renewal of 6 months, reasonably certain to be exercised because Halden needs the trailers for a customer contract that runs through January, Year 3",
              "Elected",
            ],
            [
              "Copiers (office equipment)",
              "12 months, December 1, Year 1, to November 30, Year 2",
              "$900 a month in advance",
              "None",
              "Not elected",
            ],
          ],
          { widths: [200, 200, 180, null, 150] },
        ),
        p("None of the equipment leases has a purchase option."),
      ),
    ],
    body: [
      p(
        "Halden Cold Chain Logistics Inc. operates refrigerated warehouses and reports on the calendar year. You are the lease accountant reviewing Halden's accounting as a lessee for Years 1 and 2.",
      ),
      p(
        "**Part 1.** Using the exhibits above, enter in column B each amount for the Riverside warehouse lease. Measure each lease liability as the present value of the remaining lease payments, using the factors in the Present Value Factors exhibit, and round only the final amount to the nearest whole dollar.",
      ),
      grid("warehouse", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Right-of-use asset at commencement, January 1, Year 1"),
          num(
            1339532,
            "The liability is the present value of five payments of $300,000 in advance at 6%: $300,000 × 4.465106 = $1,339,532. Payments tied to an index are measured at the index at commencement, and the renewal years are left out because renewal was not reasonably certain. With no initial direct costs or incentives, the asset equals the liability.",
          ),
        ],
        [
          cell("Lease liability immediately after the January 1, Year 1, payment"),
          num(1039532, "Four payments of $300,000 remain, one at the end of each year: $300,000 × 3.465106 = $1,039,532, which is also $1,339,532 - $300,000."),
        ],
        [
          cell("Total lease cost for Year 2"),
          num(
            309000,
            "An operating lease's single lease cost spreads the fixed payments straight-line: 5 × $300,000 ÷ 5 = $300,000 a year. The Year 2 rent is $300,000 × 123.6 ÷ 120.0 = $309,000; the $9,000 above the commencement amount is a variable payment, expensed when incurred. $300,000 + $9,000 = $309,000.",
          ),
        ],
        [
          cell("Lease liability at December 31, Year 2, before the remeasurement"),
          num(
            850018,
            "Three payments remain, due January 1 of Years 3, 4 and 5. A change in the index alone does not remeasure the liability, so they stay at $300,000: $300,000 × 2.833393 = $850,018. Carrying the liability forward a year at a time from $1,039,532 at 6% gives the same amount.",
          ),
        ],
        [
          cell("Lease liability at December 31, Year 2, after the remeasurement"),
          num(
            1621863,
            "A change in lease term remeasures the liability at a rate updated to that date, 7%, and with index-based payments reset to the current index, 127.2 as of December 1, Year 2: $300,000 × 127.2 ÷ 120.0 = $318,000. Six payments in advance remain, Years 3 to 8: $318,000 × 5.100197 = $1,621,863.",
          ),
        ],
      ]),
      p("**Part 2.** Prepare the journal entry, if any, to record the remeasurement on December 31, Year 2."),
      ul(...JOURNAL_STEPS),
      journal(
        "remeasurement",
        LEASE_ACCOUNTS,
        [dr("Right-of-use asset", 771845), cr("Lease liability", 771845)],
        [
          "The liability rises by $1,621,863 - $850,018 = $771,845.",
          "A remeasurement for a change in lease term adjusts the right-of-use asset by the same amount, with no gain or loss. Lease cost for Year 2 is not affected.",
        ],
      ),
      p(
        "**Part 3.** For each equipment lease, select in column B how Halden accounts for it. " +
          ANY_TIMES +
          " Then enter the lease cost for the forklifts for Year 1, rounded to the nearest whole dollar.",
      ),
      grid("equipment", [400, 420], [
        [head("Item"), head("Response")],
        [
          cell("Forklifts"),
          equipmentLease(
            "Short-term lease: lease cost straight-line, with no right-of-use asset or lease liability",
            "The lease term is 11 months, since the extension is not reasonably certain, there is no purchase option, and Halden elected the exemption for material handling equipment. It is a short-term lease, and its cost is spread straight-line over the term, not charged as each month's rent is paid, which would leave the free month with no cost.",
          ),
        ],
        [
          cell("Refrigerated trailers"),
          equipmentLease(
            "Recognize a right-of-use asset and a lease liability",
            "The renewal is reasonably certain, so the lease term is 9 + 6 = 15 months, more than 12. The lease is not short-term even though the class was elected.",
          ),
        ],
        [
          cell("Copiers"),
          equipmentLease(
            "Recognize a right-of-use asset and a lease liability",
            "The 12-month term would qualify, but the short-term exemption is elected by class of asset, and Halden did not elect it for office equipment.",
          ),
        ],
        [
          cell("Lease cost for the forklifts for Year 1 ($)"),
          num(
            10909,
            "Short-term lease payments are expensed straight-line over the term: 10 paid months × $4,000 = $40,000 ÷ 11 months = $3,636.36 a month, × 3 months in Year 1 = $10,909. The $8,000 paid in Year 1 ignores the free month.",
          ),
        ],
      ]),
    ],
  },
];
