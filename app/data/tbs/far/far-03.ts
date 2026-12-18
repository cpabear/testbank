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
  p,
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-FAR-00021: bank reconciliation ---------------------------------- */

const BANK_ACCOUNTS = [
  "Accounts payable",
  "Accounts receivable",
  "Allowance for credit losses",
  "Bank service charges expense",
  "Cash",
  "Interest income",
  "Interest receivable",
  "Inventory",
  "Notes receivable",
  "Sales revenue",
];

/* ---- TBS-FAR-00022: allowance for credit losses -------------------------- */

const ALLOWANCE_ACCOUNTS = [
  "Accounts receivable",
  "Allowance for credit losses",
  "Cash",
  "Credit loss expense",
  "Miscellaneous income",
  "Sales returns and allowances",
  "Sales revenue",
];

/* ---- TBS-FAR-00023: transfers of receivables ----------------------------- */

const TRANSFER_ACCOUNTS = [
  "Accounts receivable",
  "Accounts receivable assigned",
  "Cash",
  "Discount on notes payable",
  "Due from factor",
  "Gain on sale of receivables",
  "Interest expense",
  "Interest payable",
  "Loss on sale of receivables",
  "Notes payable",
  "Recourse liability",
  "Sales returns and allowances",
];

const transferType = picker([
  "Sale, with no liability recorded",
  "Sale, with a recourse liability recorded",
  "Secured borrowing: the receivables are not legally isolated",
  "Secured borrowing: the transferee cannot pledge or exchange the receivables",
  "Secured borrowing: Brightwater keeps effective control",
]);

/* ---- TBS-FAR-00027: costs to capitalize and capitalized interest --------- */

const ppeClass = picker([
  "Land",
  "Land improvements",
  "Buildings",
  "Machinery and equipment",
  "Prepaid expenses",
  "Expense as incurred",
]);

/* ---- TBS-FAR-00028: depreciation schedule review ------------------------- */

const depreciationError = picker([
  "No error",
  "Salvage value not deducted",
  "Salvage value deducted in computing declining-balance depreciation",
  "Partial year not computed to the nearest month",
  "Change in estimate applied with a catch-up for prior years",
  "Change in estimate not applied",
  "Wrong depreciation method used",
]);

/* ---- TBS-FAR-00029: disposals, impairment and held for sale -------------- */

const DISPOSAL_ACCOUNTS = [
  "Accumulated depreciation",
  "Buildings",
  "Cash",
  "Depreciation expense",
  "Gain on sale of equipment",
  "Impairment loss",
  "Loss on sale of equipment",
  "Trailers",
  "Trucks",
  "Unrealized holding loss (OCI)",
];

const JOURNAL_STEPS = [
  "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
  "Enter each account on only one line of an entry, and enter whole numbers.",
  "If no entry is required, check the No Entry Required box above the table.",
];

export const simulations: TbsQuestion[] = [
  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00021",
    title: "Bank reconciliation and adjusting entries",
    blueprint: "II-A",
    skill: "Analysis",
    reference: "/far/assets/cash-and-receivables",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "november-reconciliation",
        "November Bank Reconciliation",
        p("**Ostrander Marine Supply Co.**\n**Bank reconciliation, operating account, November 30, Year 2**"),
        table(
          ["", "Amount ($)"],
          [
            ["Balance per bank statement, November 30, Year 2", "52,340"],
            ["Add: deposit in transit (deposit of November 30)", "4,800"],
            ["Deduct: outstanding checks", ""],
            ["Check no. 1187", "(2,150)"],
            ["Check no. 1190", "(3,600)"],
            ["Check no. 1191", "(975)"],
            ["**Adjusted balance per bank**", "**50,415**"],
            ["**Balance per general ledger, November 30, Year 2**", "**50,415**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p("All November reconciling items on the book side were recorded in November."),
      ),
      exhibit(
        "bank-statement",
        "December Bank Statement",
        p("**Tidemark Bank**\n**Statement of account: Ostrander Marine Supply Co., operating account**\n**December 1 to December 31, Year 2**"),
        table(
          ["Date", "Description", "Checks and debits ($)", "Deposits and credits ($)", "Balance ($)"],
          [
            ["Dec. 1", "Opening balance", "", "", "52,340"],
            ["Dec. 1", "Deposit", "", "4,800", "57,140"],
            ["Dec. 3", "Check no. 1187", "2,150", "", "54,990"],
            ["Dec. 4", "Check no. 1190", "3,600", "", "51,390"],
            ["Dec. 5", "Deposit", "", "12,400", "63,790"],
            ["Dec. 8", "Check no. 1192", "4,250", "", "59,540"],
            ["Dec. 11", "Check no. 1193", "7,180", "", "52,360"],
            ["Dec. 12", "Deposit", "", "9,850", "62,210"],
            ["Dec. 15", "Check no. 1194", "2,640", "", "59,570"],
            ["Dec. 17", "Check no. 1195", "5,320", "", "54,250"],
            ["Dec. 19", "Deposit", "", "15,300", "69,550"],
            [
              "Dec. 20",
              "Note collected for depositor: principal $6,000 and interest $180, less $30 collection fee",
              "",
              "6,150",
              "75,700",
            ],
            ["Dec. 22", "Check no. 1196", "3,980", "", "71,720"],
            ["Dec. 23", "Returned item: NSF check of Harbor Light Charters", "1,640", "", "70,080"],
            ["Dec. 26", "Check no. 1197", "6,710", "", "63,370"],
            ["Dec. 28", "Deposit", "", "8,760", "72,130"],
            ["Dec. 29", "Check no. 2196", "1,300", "", "70,830"],
            ["Dec. 31", "Closing balance", "", "", "**70,830**"],
          ],
          { widths: [70, null, 130, 140, 110], align: ["left", "left", "right", "right", "right"] },
        ),
      ),
      exhibit(
        "cash-records",
        "December Cash Records",
        p("**Ostrander Marine Supply Co.**\n**Operating account: deposits and checks recorded in December, Year 2**"),
        p("**Deposits per cash receipts journal**"),
        table(
          ["Date", "Amount ($)"],
          [
            ["Dec. 5", "12,400"],
            ["Dec. 12", "9,850"],
            ["Dec. 19", "15,300"],
            ["Dec. 27", "8,760"],
            ["Dec. 31", "6,425"],
            ["**Total**", "**52,735**"],
          ],
          { widths: [160, 160], align: ["left", "right"] },
        ),
        p("**Check register**"),
        table(
          ["Check no.", "Date", "Payee", "Amount ($)"],
          [
            ["1192", "Dec. 2", "Seaboard Rope Co.", "4,250"],
            ["1193", "Dec. 6", "Kessler Paint Supply", "7,180"],
            ["1194", "Dec. 10", "Harbor Utilities", "2,640"],
            ["1195", "Dec. 14", "Northpoint Insurance", "5,320"],
            ["1196", "Dec. 18", "Copperline Fittings", "3,890"],
            ["1197", "Dec. 22", "Bayview Freight", "6,710"],
            ["1198", "Dec. 29", "Marlin Electric", "2,985"],
            ["1199", "Dec. 30", "Quayside Properties", "4,400"],
            ["1200", "Dec. 31", "Seaboard Rope Co.", "1,150"],
            ["**Total**", "", "", "**38,525**"],
          ],
          { widths: [100, 90, null, 130], align: ["left", "left", "left", "right"] },
        ),
        p("Balance of cash, operating account, per the general ledger at December 31, Year 2: **$64,625**."),
      ),
      exhibit(
        "treasurer-email",
        "Email from Treasurer",
        fields(
          ["From:", "Dana Ferreira, Treasurer"],
          ["To:", "Staff accountant"],
          ["Sent:", "January 6, Year 3"],
          ["Subject:", "December bank reconciliation"],
        ),
        p("A few notes to help with the December reconciliation of the operating account:"),
        ul(
          "The note the bank collected on December 20 was the six-month note from Pier 9 Boatworks, carried in notes receivable at $6,000. We had not accrued any of the $180 of interest on it. The bank keeps a $30 fee for each collection.",
          "The returned check is the $1,640 check from Harbor Light Charters that was part of our December 19 deposit. Harbor Light has promised a replacement check in January, and we expect to collect in full.",
          "Check no. 1196 paid the $3,980 invoice from Copperline Fittings, which we recorded in accounts payable in November. The check was written for $3,980, but it was entered in the check register as $3,890.",
          "Check no. 2196 is not ours. It was written by Ostrom Marine Repair, another customer of Tidemark Bank, and the bank charged it to our account by mistake. The bank reversed the charge on January 5, Year 3.",
          "I signed check no. 1201 for $3,300 on January 2, Year 3. Our $25,000 certificate of deposit at Tidemark matures in March, Year 3, and is reported separately from this account.",
        ),
      ),
    ],
    body: [
      p(
        "Ostrander Marine Supply Co. is a wholesale distributor of boating supplies with a December 31 year end. You are a staff accountant preparing the December 31, Year 2, bank reconciliation of Ostrander's operating account at Tidemark Bank and the adjusting entries it requires. The general ledger has not yet been adjusted for any December reconciling item.",
      ),
      p(
        "**Part 1.** Using the exhibits, complete the reconciliation of the balance per bank to the correct cash balance at December 31, Year 2. Enter every amount as a positive whole number. If an item has no amount, enter a zero.",
      ),
      grid("reconciliation", [520, 240], [
        [head("Bank reconciliation, December 31, Year 2"), head("Amount ($)")],
        [cell("Balance per bank statement"), cell("70,830", "right")],
        [
          cell("Add: deposits in transit"),
          num(
            6425,
            "Only the December 31 deposit of $6,425 had not reached the bank by year end. The November 30 deposit was credited on December 1, and the December 27 deposit on December 28.",
          ),
        ],
        [
          cell("Deduct: outstanding checks"),
          num(
            9510,
            "Check no. 1191 from November still has not cleared, and no. 1198, 1199 and 1200 were written in late December and are not on the statement: $975 + $2,985 + $4,400 + $1,150 = $9,510. Check no. 1201 was written in January and does not belong here.",
          ),
        ],
        [
          cell("Add: check charged to Ostrander's account by the bank in error"),
          num(
            1300,
            "Check no. 2196 belongs to another depositor, so the bank's balance is understated by $1,300. It is a bank-side item that the bank corrects; it is added back to the balance per bank.",
          ),
        ],
        [
          cell("Correct cash balance, December 31, Year 2"),
          num(
            69045,
            "$70,830 + $6,425 - $9,510 + $1,300 = $69,045. The book side agrees: $64,625 + $6,150 net note collection - $1,640 NSF check - $90 check error = $69,045.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each item below, prepare the journal entry, if any, that Ostrander should record in its general ledger at December 31, Year 2.",
      ),
      ul(...JOURNAL_STEPS),
      p("**1.** The bank's collection of the note receivable on December 20, Year 2."),
      journal(
        "note-collection",
        BANK_ACCOUNTS,
        [dr("Cash", 6150), dr("Bank service charges expense", 30), cr("Notes receivable", 6000), cr("Interest income", 180)],
        [
          "The bank collected the note for Ostrander and credited the account, which Ostrander learned of only from the statement, so it is a book-side item that needs an entry.",
          "Cash rises by the $6,150 the bank credited. The $6,000 note is removed, the $180 of interest, none of it accrued, is income, and the $30 fee is a bank service charge: $6,000 + $180 - $30 = $6,150.",
        ],
      ),
      p("**2.** The check from Harbor Light Charters returned by the bank on December 23, Year 2."),
      journal(
        "nsf-check",
        BANK_ACCOUNTS,
        [dr("Accounts receivable", 1640), cr("Cash", 1640)],
        [
          "The deposit of the $1,640 check increased Ostrander's cash, but the check was not good. Cash is reduced, and the amount goes back into accounts receivable because Harbor Light still owes it and is expected to pay.",
          "Writing the amount off against the allowance would be wrong: Ostrander expects to collect in full.",
        ],
      ),
      p("**3.** Check no. 1196, written to Copperline Fittings."),
      journal(
        "check-error",
        BANK_ACCOUNTS,
        [dr("Accounts payable", 90), cr("Cash", 90)],
        [
          "The check was written and paid for $3,980 but recorded as $3,890, so the books show $90 too much cash and $90 too much owed to Copperline: $3,980 - $3,890 = $90.",
          "The correction reduces cash and accounts payable by $90. The bank paid the right amount, so nothing changes on the bank side.",
        ],
      ),
      p("**4.** Check no. 2196, charged to Ostrander's account on December 29, Year 2."),
      journal("bank-error", BANK_ACCOUNTS, "none", [
        "The check belongs to another depositor. The error is the bank's, Ostrander's books are right, and the bank reversed the charge in January, so Ostrander records nothing. The $1,300 is added to the balance per bank in the reconciliation.",
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00022",
    title: "Allowance for credit losses: aging, write-offs and recoveries",
    blueprint: "II-B",
    skill: "Analysis",
    reference: "/far/assets/cash-and-receivables",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "aging",
        "Aged Trial Balance",
        p("**Kettleby Restaurant Supply Inc.**\n**Accounts receivable aging summary, December 31, Year 2**"),
        table(
          ["Age group", "Balance ($)"],
          [
            ["Current (not yet due)", "1,240,000"],
            ["1-30 days past due", "310,000"],
            ["31-60 days past due", "128,000"],
            ["61-90 days past due", "56,000"],
            ["Over 90 days past due", "86,000"],
            ["**Total, agrees with the general ledger control account**", "**1,820,000**"],
          ],
          { widths: [null, 180], align: ["left", "right"] },
        ),
        p("The over-90-day group includes Bellwether Bistro Group, $34,000, and Marlowe Cafe, $12,000. Customer terms are net 30 days."),
      ),
      exhibit(
        "allowance-ledger",
        "Allowance Account Detail",
        p("**Kettleby Restaurant Supply Inc.**\n**General ledger detail: Allowance for credit losses, Year 2**"),
        table(
          ["Date", "Description", "Debit ($)", "Credit ($)", "Balance ($)"],
          [
            ["Jan. 1", "Opening balance", "", "", "58,000 Cr"],
            ["Feb. 11", "Write-off: Pinecrest Grill", "12,500", "", "45,500 Cr"],
            ["May 3", "Write-off: Oyster Lane Cafe", "8,200", "", "37,300 Cr"],
            ["Jul. 19", "Write-off: Ridgeway Catering", "15,800", "", "21,500 Cr"],
            ["Oct. 7", "Write-off: Harvest Table Inc.", "9,400", "", "12,100 Cr"],
            ["Nov. 22", "Write-off: Corner Pocket Pub", "5,100", "", "7,000 Cr"],
            ["Dec. 31", "Balance before year-end adjustment", "", "", "**7,000 Cr**"],
          ],
          { widths: [70, null, 100, 100, 120], align: ["left", "left", "right", "right", "right"] },
        ),
      ),
      exhibit(
        "credit-memo",
        "Memo from Credit Manager",
        fields(
          ["To:", "Controller"],
          ["From:", "Elise Varga, Credit Manager"],
          ["Date:", "January 12, Year 3"],
          ["Subject:", "Allowance for credit losses, December 31, Year 2"],
        ),
        p("**Loss rates.** Our historical loss rates by age group, from the last five years of collections, are:"),
        table(
          ["Age group", "Historical loss rate"],
          [
            ["Current", "0.3%"],
            ["1-30 days past due", "1.8%"],
            ["31-60 days past due", "5.8%"],
            ["61-90 days past due", "14.8%"],
            ["Over 90 days past due", "39.8%"],
          ],
          { widths: [null, 180], align: ["left", "right"] },
        ),
        p(
          "The credit committee considered current conditions and our forecast of weaker restaurant traffic in the region during Year 3, and it approved adding 0.2 percentage points to each historical rate for the December 31, Year 2, estimate.",
        ),
        p(
          "**Bellwether Bistro Group.** Bellwether filed for Chapter 11 bankruptcy protection on November 18, Year 2. Its balance no longer shares the risk characteristics of our other receivables, so we evaluated it on its own. Under its proposed plan of reorganization, we expect to collect 25% of the $34,000 it owes.",
        ),
        p(
          "**Marlowe Cafe.** Marlowe closed in November. On December 28, Year 2, I approved writing off its $12,000 balance, but the write-off had not been posted by year end, so the balance is still in the aging.",
        ),
        p(
          "**Saltgrass Diner.** On August 14, Year 2, Saltgrass paid us $3,500 of the balance we wrote off in Year 1. The cashier recorded the receipt as a debit to cash and a credit to miscellaneous income. Our policy is to reinstate a recovered account against the allowance and then record the collection.",
        ),
        p(
          "**Other.** Credit sales for Year 2 were $14,600,000. Before we adopted the CECL model, we estimated credit loss expense at 0.5% of credit sales. Our bank's borrowing base counts 80% of receivables that are not more than 90 days past due.",
        ),
      ),
    ],
    body: [
      p(
        "Kettleby Restaurant Supply Inc. sells kitchen equipment and supplies on credit to restaurants. It estimates its allowance for credit losses under the current expected credit loss (CECL) model with an aging schedule, adjusting the allowance at year end, and it has not elected the practical expedient for current receivables. You are a senior accountant closing the books for the year ended December 31, Year 2. Kettleby has made no entry for the matters in the credit manager's memo.",
      ),
      p("**Part 1.** Prepare the journal entries that Kettleby should record to correct its accounts for the two matters below."),
      ul(...JOURNAL_STEPS),
      p("**1.** The receipt from Saltgrass Diner on August 14, Year 2."),
      journal(
        "recovery",
        ALLOWANCE_ACCOUNTS,
        [dr("Miscellaneous income", 3500), cr("Allowance for credit losses", 3500)],
        [
          "A recovery reinstates the account (debit accounts receivable, credit the allowance) and then records the collection (debit cash, credit accounts receivable). Cash was already debited, and the two entries to accounts receivable offset each other.",
          "What remains is to move the $3,500 credit from miscellaneous income to the allowance. A recovery is not income: the loss was charged against the allowance when the account was written off.",
        ],
      ),
      p("**2.** The balance of Marlowe Cafe."),
      journal(
        "write-off",
        ALLOWANCE_ACCOUNTS,
        [dr("Allowance for credit losses", 12000), cr("Accounts receivable", 12000)],
        [
          "The write-off was approved in Year 2, so it is recorded in Year 2. It removes the $12,000 from both accounts receivable and the allowance.",
          "It is not credit loss expense: under the allowance method the expense is recognized when the allowance is established, so a write-off leaves net receivables and income unchanged.",
        ],
      ),
      p(
        "**Part 2.** Enter the amounts below for Kettleby's December 31, Year 2, financial statements, after the entries in Part 1. Enter whole numbers. Enter a debit balance of the allowance as a negative number, using a leading minus sign.",
      ),
      grid("allowance", [560, 220], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Required allowance for the receivables evaluated as a pool"),
          num(
            44480,
            "The over-90-day pool excludes Bellwether, evaluated on its own, and Marlowe, written off: $86,000 - $34,000 - $12,000 = $40,000. At the adjusted rates: $1,240,000 × 0.5% = $6,200; $310,000 × 2% = $6,200; $128,000 × 6% = $7,680; $56,000 × 15% = $8,400; $40,000 × 40% = $16,000; total $44,480. Historical rates alone would leave out current conditions and forecasts.",
          ),
        ],
        [
          cell("Required allowance for Bellwether Bistro Group"),
          num(
            25500,
            "Kettleby expects to collect 25%, so it expects to lose 75%: $34,000 × 75% = $25,500. Using 25% as the loss rate, or leaving the balance in the pool at 40%, are the usual mistakes.",
          ),
        ],
        [
          cell("Balance of the allowance before the year-end adjustment"),
          num(
            -1500,
            "$7,000 credit per the ledger + $3,500 recovery - $12,000 Marlowe write-off = $1,500 debit, entered as -1,500.",
          ),
        ],
        [
          cell("Credit loss expense for Year 2"),
          num(
            71480,
            "The required allowance is $44,480 + $25,500 = $69,980. Bringing a $1,500 debit balance to a $69,980 credit takes $69,980 + $1,500 = $71,480. The 0.5% of credit sales is the old income statement approach and is not used.",
          ),
        ],
        [
          cell("Accounts receivable, gross"),
          num(1808000, "$1,820,000 - $12,000 Marlowe write-off = $1,808,000. The recovery was reinstated and collected, so it leaves receivables unchanged."),
        ],
        [
          cell("Accounts receivable, net of the allowance"),
          num(1738020, "$1,808,000 - $69,980 = $1,738,020."),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00023",
    title: "Transfers of receivables: factoring, assignment and secured borrowing",
    blueprint: "II-B",
    skill: "Application",
    reference: "/far/assets/cash-and-receivables",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "transfer-summary",
        "Receivables Financing, Year 2",
        p("**Brightwater Textiles Inc.**\n**Summary of receivables financing arrangements, Year 2**"),
        table(
          ["Date", "Counterparty", "Terms"],
          [
            [
              "Mar. 1",
              "Ferro Capital",
              "Brightwater sold $200,000 of trade receivables without recourse. Ferro charged a fee of 3% of the receivables and held back 6% of them to cover sales returns and allowances; it will pay the holdback to Brightwater once the accounts are settled. Ferro notified the customers to pay it directly.",
            ],
            [
              "Jun. 30",
              "Ferro Capital",
              "Brightwater sold $150,000 of trade receivables with recourse: it must reimburse Ferro for any account that is not collected. Ferro charged a fee of 2% and held back 5% for returns and allowances. Brightwater estimates the fair value of its recourse obligation at $2,500.",
            ],
            [
              "Sep. 1",
              "Lakeshore National Bank",
              "Brightwater assigned $120,000 of specific receivables to Lakeshore as collateral for a $90,000 note payable bearing interest at 12% a year. Lakeshore lent the full $90,000 and charged no fee. Brightwater continues to collect the assigned accounts. Each month-end it pays Lakeshore the amounts collected on them during the month, applied to the note, plus that month's interest on the note balance at the start of the month.",
            ],
          ],
          { widths: [70, 160, null], align: ["left", "left", "left"] },
        ),
        p("Customers' average payment term is 45 days. Brightwater's receivables totaled $1,380,000 at December 31, Year 2."),
      ),
      exhibit(
        "counsel-letter",
        "Letter from Legal Counsel",
        fields(
          ["From:", "Holm & Reddy LLP"],
          ["To:", "Chief Financial Officer, Brightwater Textiles Inc."],
          ["Date:", "July 8, Year 2"],
          ["Re:", "Receivables sold to Ferro Capital"],
        ),
        p(
          "You asked us about the receivables sold to Ferro Capital on March 1 and June 30, Year 2. In our opinion, the receivables in both transfers have been put beyond the reach of Brightwater and its creditors, even in bankruptcy. Under both agreements Ferro may sell or pledge the receivables without restriction, and Brightwater has no right or obligation to reacquire them. The recourse provision in the June 30 agreement does not change these conclusions.",
        ),
      ),
      exhibit(
        "policy-email",
        "Email from Controller",
        fields(
          ["From:", "Controller"],
          ["To:", "Accounting staff"],
          ["Sent:", "September 30, Year 2"],
          ["Subject:", "Lakeshore assignment"],
        ),
        p(
          "When receivables are assigned to a lender, our policy is to move them from accounts receivable to a separate general ledger account, Accounts receivable assigned, and to show them separately in the balance sheet. Collections on the assigned accounts are credited to that account. In September we collected $50,000 of the assigned accounts, and those collections have been recorded.",
        ),
      ),
    ],
    body: [
      p(
        "Brightwater Textiles Inc. manufactures upholstery fabric and has a December 31 year end. In Year 2 it raised cash from its trade receivables in the arrangements summarized in the exhibits. You are the senior accountant reviewing the entries for them. Ignore the allowance for credit losses and income taxes.",
      ),
      p("**Part 1.** Prepare the journal entry that Brightwater should record for each event below."),
      ul(...JOURNAL_STEPS),
      p("**1.** The transfer of receivables to Ferro Capital on March 1, Year 2."),
      journal(
        "factor-without-recourse",
        TRANSFER_ACCOUNTS,
        [
          dr("Cash", 182000),
          dr("Due from factor", 12000),
          dr("Loss on sale of receivables", 6000),
          cr("Accounts receivable", 200000),
        ],
        [
          "The receivables are legally isolated, Ferro may sell or pledge them, and Brightwater keeps no effective control, so the transfer is a sale: the receivables are removed.",
          "The fee is a loss: $200,000 × 3% = $6,000. The holdback, $200,000 × 6% = $12,000, will be paid once the accounts are settled, so it is a receivable from the factor, not a cost. Cash is $200,000 - $6,000 - $12,000 = $182,000.",
        ],
      ),
      p("**2.** The transfer of receivables to Ferro Capital on June 30, Year 2."),
      journal(
        "factor-with-recourse",
        TRANSFER_ACCOUNTS,
        [
          dr("Cash", 139500),
          dr("Due from factor", 7500),
          dr("Loss on sale of receivables", 5500),
          cr("Accounts receivable", 150000),
          cr("Recourse liability", 2500),
        ],
        [
          "Recourse alone does not make a transfer a borrowing. Counsel concludes that the three control conditions are met, so this is a sale, and the recourse obligation is recorded as a liability at its $2,500 fair value.",
          "Fee: $150,000 × 2% = $3,000. Holdback: $150,000 × 5% = $7,500, due from the factor. Cash: $150,000 - $3,000 - $7,500 = $139,500. The loss is the fee plus the recourse liability: $3,000 + $2,500 = $5,500.",
        ],
      ),
      p("**3.** The assignment of receivables to Lakeshore National Bank and the loan on September 1, Year 2."),
      journal(
        "assignment",
        TRANSFER_ACCOUNTS,
        [
          dr("Cash", 90000),
          dr("Accounts receivable assigned", 120000),
          cr("Notes payable", 90000),
          cr("Accounts receivable", 120000),
        ],
        [
          "An assignment is a secured borrowing, not a sale: the receivables stay on Brightwater's balance sheet, and the $90,000 received is a note payable.",
          "Under Brightwater's policy, the $120,000 of assigned receivables is moved to a separate account. The bank charged no fee, so there is no discount on the note.",
        ],
      ),
      p("**4.** Brightwater's payment to Lakeshore National Bank on September 30, Year 2."),
      journal(
        "remittance",
        TRANSFER_ACCOUNTS,
        [dr("Notes payable", 50000), dr("Interest expense", 900), cr("Cash", 50900)],
        [
          "The $50,000 collected on the assigned accounts in September was already recorded, so this entry records only the payment: $50,000 of principal reduces the note.",
          "September interest is on the $90,000 balance at the start of the month: $90,000 × 12% × 1/12 = $900. Cash paid is $50,000 + $900 = $50,900.",
        ],
      ),
      p(
        "**Part 2.** Brightwater is considering the transfers of receivables below for Year 3. Unless a proposal says otherwise, counsel has concluded that the receivables would be put beyond the reach of Brightwater and its creditors, even in bankruptcy. For each proposal, select how Brightwater should account for the transfer. " +
          ANY_TIMES,
      ),
      grid("classification", [470, 330], [
        [head("Proposed transfer"), head("Accounting")],
        [
          cell(
            "Transfer $300,000 to Ferro Capital without recourse. Ferro may sell or pledge the receivables and would hold back 4% of them for returns and allowances. Brightwater would have no right or obligation to reacquire them.",
          ),
          transferType(
            "Sale, with no liability recorded",
            "All three control conditions are met and Brightwater keeps no recourse, so the receivables are removed with no liability. The holdback is a receivable from the factor, not a liability, and does not affect whether control passes.",
          ),
        ],
        [
          cell(
            "Transfer $250,000 to Tallis Funding, with recourse for accounts that are not collected. Tallis may sell or pledge the receivables, and Brightwater would have no right or obligation to reacquire them.",
          ),
          transferType(
            "Sale, with a recourse liability recorded",
            "The control conditions are met, so the transfer is a sale even with recourse. Brightwater records its recourse obligation as a liability at fair value, which increases the loss on the sale.",
          ),
        ],
        [
          cell(
            "Transfer $180,000 to Tallis Funding without recourse. The agreement both entitles and obligates Brightwater to repurchase the receivables before they mature, at the original price plus a fee.",
          ),
          transferType(
            "Secured borrowing: Brightwater keeps effective control",
            "An agreement that both entitles and obligates the transferor to repurchase the assets before maturity keeps effective control with the transferor. The receivables stay on the books, the cash is a liability, and the fee is interest.",
          ),
        ],
        [
          cell(
            "Transfer $200,000 to Ferro Capital without recourse. Counsel cannot conclude that the receivables would be beyond the reach of Brightwater's creditors if Brightwater filed for bankruptcy.",
          ),
          transferType(
            "Secured borrowing: the receivables are not legally isolated",
            "Legal isolation from the transferor and its creditors, even in bankruptcy, is the first condition for a sale. Without it the transfer is a secured borrowing, whatever the other terms.",
          ),
        ],
        [
          cell(
            "Transfer $120,000 without recourse to a factor whose agreement prohibits it from selling or pledging the receivables, a restriction that benefits Brightwater by keeping its customers' accounts with one party.",
          ),
          transferType(
            "Secured borrowing: the transferee cannot pledge or exchange the receivables",
            "The transferee must be free to pledge or exchange what it received. A restriction that prevents it and gives the transferor more than a trivial benefit fails that condition, so the transfer is a secured borrowing.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00024",
    title: "Inventory cost flow: FIFO, average and LIFO, periodic and perpetual",
    blueprint: "II-C",
    skill: "Application",
    reference: "/far/assets/inventory",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "inventory-activity",
        "Inventory Activity, Year 2",
        p("**Cinderhill Outdoor Co.**\n**Model K-50 rotomolded cooler: units bought and sold, Year 2**"),
        table(
          ["Date", "Transaction", "Units", "Unit price ($)", "Invoice total ($)"],
          [
            ["Jan. 1", "Inventory on hand", "400", "30.00", "12,000"],
            ["Mar. 12", "Purchase", "800", "33.00", "26,400"],
            ["May 20", "Sale, at $58 a unit", "700", "", ""],
            ["Aug. 3", "Purchase", "500", "34.00", "17,000"],
            ["Oct. 15", "Sale, at $60 a unit", "500", "", ""],
            ["Dec. 4", "Purchase", "400", "38.50", "15,400"],
          ],
          { widths: [80, null, 90, 120, 140], align: ["left", "left", "right", "right", "right"] },
        ),
        p("The physical count on December 31, Year 2, found 900 units on hand, which agrees with the unit records."),
      ),
      exhibit(
        "cfo-email",
        "Email from Chief Financial Officer",
        fields(
          ["From:", "Marcus Hale, Chief Financial Officer"],
          ["To:", "Staff accountant"],
          ["Sent:", "January 9, Year 3"],
          ["Subject:", "K-50 cost flow comparison"],
        ),
        p(
          "Before the board picks a cost flow method for the new K-50 line, I would like ending inventory and cost of goods sold for Year 2 under each method we are considering. Please note:",
        ),
        ul(
          "All 400 coolers on hand at January 1, Year 2, came from a single lot bought in December, Year 1, at $30 each, so beginning inventory is the same under every method.",
          "Every purchase was shipped FOB shipping point. On the March 12 and August 3 lots, the supplier prepaid the freight and included it in the unit price. On the December 4 lot, we paid the carrier $600 of freight ourselves.",
          "Sales commissions are 5% of the selling price, and the K-50 showroom rent was $4,200 for the year. Neither is in the figures above.",
          "If we choose LIFO for our tax return, we must also use it in our financial statements.",
        ),
        p("Marcus"),
      ),
    ],
    body: [
      p(
        "Cinderhill Outdoor Co. began selling the K-50 cooler, its only product in this line, in December, Year 1. You are a staff accountant at Cinderhill, which has a December 31 year end, and the chief financial officer has asked you to compare cost flow methods for Year 2.",
      ),
      p(
        "Using the exhibits, enter in the table below Cinderhill's ending inventory at December 31, Year 2, and its cost of goods sold for Year 2 under each method. Enter whole numbers. Carry unit costs to the cent where needed and round only the amounts you enter.",
      ),
      grid("cost-flow", [330, 240, 240], [
        [head("Cost flow method and inventory system"), head("Ending inventory ($)"), head("Cost of goods sold ($)")],
        [
          cell("First-in, first-out (FIFO), periodic system"),
          num(
            33000,
            "The 900 units on hand are the newest: the 400 bought December 4, at $38.50 + ($600 freight ÷ 400) = $40.00, or $16,000, and 500 of the August 3 lot at $34, $17,000: $33,000. Freight paid to bring goods FOB shipping point to the warehouse is part of their cost.",
          ),
          num(
            38400,
            "Goods available for sale cost $12,000 + $26,400 + $17,000 + $16,000 = $71,400 for 2,100 units. $71,400 - $33,000 = $38,400: the 400 beginning units, the 800 March units, and none of the later lots.",
          ),
        ],
        [
          cell("Weighted average, periodic system"),
          num(
            30600,
            "One average for the year: $71,400 ÷ 2,100 units = $34.00. Ending inventory is 900 × $34 = $30,600.",
          ),
          num(40800, "1,200 units sold × $34 = $40,800, which equals $71,400 - $30,600."),
        ],
        [
          cell("Last-in, first-out (LIFO), periodic system"),
          num(
            28500,
            "Periodic LIFO leaves the oldest costs in ending inventory, applied at year end: the 400 beginning units at $30, $12,000, and 500 of the March lot at $33, $16,500: $28,500.",
          ),
          num(42900, "$71,400 - $28,500 = $42,900: the December lot, the August lot and 300 of the March units."),
        ],
        [
          cell("Moving average, perpetual system"),
          num(
            32500,
            "After the March purchase the average is ($12,000 + $26,400) ÷ 1,200 = $32.00, so the May sale costs $22,400 and 500 units remain at $16,000. After the August purchase: ($16,000 + $17,000) ÷ 1,000 = $33.00; the October sale costs $16,500 and 500 units remain at $16,500. Adding the December lot, $16,000, gives $32,500.",
          ),
          num(38900, "$22,400 for the May sale + $16,500 for the October sale = $38,900, or $71,400 - $32,500."),
        ],
        [
          cell("Last-in, first-out (LIFO), perpetual system"),
          num(
            31300,
            "Each sale takes the newest units on hand at its date. The May sale takes 700 of the 800 March units, leaving 100 at $33 and 400 at $30. The October sale takes all 500 August units. Ending inventory: 400 × $30 + 100 × $33 + the December lot of $16,000 = $12,000 + $3,300 + $16,000 = $31,300.",
          ),
          num(
            40100,
            "700 × $33 = $23,100 for the May sale + 500 × $34 = $17,000 for the October sale = $40,100. Periodic LIFO gives more, $42,900, because it can charge the December lot, bought after the last sale, to cost of goods sold.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00025",
    title: "Lower of cost and net realizable value, and lower of cost or market for LIFO",
    blueprint: "II-C",
    skill: "Application",
    reference: "/far/assets/inventory",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "valuation-data",
        "Inventory Valuation Data",
        p("**Harrowgate Home Goods Inc.**\n**Year-end inventory valuation data, December 31, Year 2**"),
        table(
          [
            "Item",
            "Cost ($)",
            "Estimated selling price ($)",
            "Costs to complete and sell ($)",
            "Normal profit margin ($)",
            "Replacement cost ($)",
          ],
          [
            ["**Kitchenware line (FIFO)**", "", "", "", "", ""],
            ["K1 Cast-iron cookware", "48,000", "62,000", "5,000", "9,000", "44,000"],
            ["K2 Stand mixers", "90,000", "88,000", "6,500", "10,000", "76,000"],
            ["K3 Knife sets (see note)", "30,000", "37,500", "3,500", "6,000", "29,000"],
            ["**Furniture line (LIFO)**", "", "", "", "", ""],
            ["F1 Oak dining tables", "120,000", "130,000", "18,000", "15,000", "104,000"],
            ["F2 Upholstered chairs", "68,000", "82,000", "12,000", "9,000", "80,000"],
            ["F3 Bookcases", "54,000", "60,000", "8,000", "10,000", "38,000"],
          ],
          {
            widths: [200, 90, 110, 120, 110, 110],
            align: ["left", "right", "right", "right", "right", "right"],
          },
        ),
        p(
          "Note: The knife sets cost $36,000. At December 31, Year 1, they were written down to their net realizable value of $30,000, the amount shown above. None were sold in Year 2, and their selling price has since recovered. The oak dining tables are unfinished; their costs to complete and sell include $11,000 of finishing work.",
        ),
      ),
      exhibit(
        "controller-email",
        "Email from Controller",
        fields(
          ["From:", "Controller"],
          ["To:", "Senior accountant"],
          ["Sent:", "January 14, Year 3"],
          ["Subject:", "Year-end inventory valuation"],
        ),
        p(
          "Please value the December 31, Year 2, inventory. As in past years, the kitchenware line is costed by FIFO and the furniture line by LIFO, and we apply the measurement test to each item separately. We record any write-down by debiting loss on inventory write-down and crediting inventory directly; we do not use a valuation allowance.",
        ),
        p(
          "For your information, the furniture line's LIFO reserve was $41,000 at December 31, Year 2, and our main furniture supplier has announced a 6% price increase effective February 1, Year 3.",
        ),
      ),
    ],
    body: [
      p(
        "Harrowgate Home Goods Inc. sells kitchenware and furniture to retailers and has a December 31 year end. You are the senior accountant responsible for the year-end inventory valuation. No write-down has yet been recorded for Year 2.",
      ),
      p("**Part 1.** For each kitchenware item, enter the amount at which it should be reported at December 31, Year 2. Enter whole numbers."),
      grid("kitchenware", [460, 300], [
        [head("Kitchenware item"), head("Reported amount ($)")],
        [
          cell("K1 Cast-iron cookware"),
          num(
            48000,
            "Inventory costed by FIFO is measured at the lower of cost and net realizable value. NRV is $62,000 - $5,000 = $57,000, above the $48,000 cost, so cost stands. Replacement cost and the normal profit margin are not used in this test.",
          ),
        ],
        [
          cell("K2 Stand mixers"),
          num(
            81500,
            "NRV is $88,000 - $6,500 = $81,500, below the $90,000 cost, so the mixers are written down by $8,500 to $81,500. Using replacement cost, $76,000, would apply the lower of cost or market test, which is for LIFO and retail inventory.",
          ),
        ],
        [
          cell("K3 Knife sets"),
          num(
            30000,
            "The Year 1 write-down made $30,000 the new cost basis. NRV is now $37,500 - $3,500 = $34,000, above that basis, so no further write-down is needed, and the recovery toward the original $36,000 is not recognized.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each furniture item, enter in column B its market value as used in the measurement test, and in column C the amount at which it should be reported at December 31, Year 2. Enter whole numbers.",
      ),
      grid("furniture", [340, 210, 210], [
        [head("Furniture item"), head("Market ($)"), head("Reported amount ($)")],
        [
          cell("F1 Oak dining tables"),
          num(
            104000,
            "LIFO inventory is measured at the lower of cost or market. The ceiling is NRV, $130,000 - $18,000 = $112,000, and the floor is NRV less a normal profit, $112,000 - $15,000 = $97,000. Replacement cost, $104,000, lies between them, so it is market.",
          ),
          num(104000, "Market of $104,000 is below the $120,000 cost, so the tables are written down by $16,000."),
        ],
        [
          cell("F2 Upholstered chairs"),
          num(
            70000,
            "The ceiling is $82,000 - $12,000 = $70,000 and the floor $70,000 - $9,000 = $61,000. Replacement cost, $80,000, is above the ceiling, so market is the ceiling, $70,000.",
          ),
          num(68000, "Cost of $68,000 is below market of $70,000, so the chairs stay at cost, with no write-down."),
        ],
        [
          cell("F3 Bookcases"),
          num(
            42000,
            "The ceiling is $60,000 - $8,000 = $52,000 and the floor $52,000 - $10,000 = $42,000. Replacement cost, $38,000, is below the floor, so market is the floor, $42,000.",
          ),
          num(
            42000,
            "Market of $42,000 is below the $54,000 cost, so the bookcases are written down by $12,000. Comparing cost with NRV alone would give $52,000, but that test does not apply to LIFO inventory.",
          ),
        ],
      ]),
      p("**Part 3.** Prepare the journal entry to record the Year 2 write-down of inventory, if any."),
      ul(...JOURNAL_STEPS),
      journal(
        "write-down",
        [
          "Allowance to reduce inventory to market",
          "Cost of goods sold",
          "Gain on recovery of inventory value",
          "Inventory",
          "Loss on inventory write-down",
          "Purchases",
          "Retained earnings",
        ],
        [dr("Loss on inventory write-down", 36500), cr("Inventory", 36500)],
        [
          "The write-downs are $8,500 on the stand mixers, $16,000 on the dining tables and $12,000 on the bookcases: $36,500. The cookware, knife sets and chairs need none.",
          "Following Harrowgate's policy, the loss is debited to loss on inventory write-down and credited directly to inventory. No gain is recognized on the knife sets, because a write-down is not reversed in a later year.",
        ],
      ),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00026",
    title: "Revenue: costs to obtain and fulfill a contract",
    blueprint: "III-C",
    skill: "Application",
    reference: "/far/special-topics-and-transactions/revenue-recognition",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "contract-summary",
        "Wexford Contract Summary",
        p("**Larchmont Facility Services Inc.**\n**Contract summary: Wexford Medical Center**"),
        fields(
          ["Signed:", "December 1, Year 1"],
          ["Services:", "Cleaning and maintenance of Wexford's three hospital buildings, provided evenly over the term"],
          ["Term:", "Three years, January 1, Year 2, through December 31, Year 4"],
          ["Price:", "$40,000 a month, billed monthly"],
          ["Renewal:", "Wexford may renew for one further three-year term at the rates then in effect"],
        ),
        p(
          "Based on its history with hospital customers and its discussions with Wexford, management expects Wexford to renew for the further three-year term. Larchmont pays sales commissions only on new contracts, never on renewals.",
        ),
      ),
      exhibit(
        "cost-ledger",
        "Wexford Contract Costs",
        p("**Larchmont Facility Services Inc.**\n**Costs related to the Wexford Medical Center contract**"),
        table(
          ["Date", "Description", "Amount ($)"],
          [
            ["Nov. 20, Year 1", "Outside legal fees for drafting Larchmont's proposal; payable whether or not Larchmont won the bid", "5,000"],
            ["Dec. 1, Year 1", "Commission to the account executive, payable only because the contract was signed", "36,000"],
            [
              "Dec. 31, Year 1",
              "Share of the regional sales manager's fourth-quarter bonus, which is based on the region's total sales and the manager's performance rating",
              "8,000",
            ],
            [
              "Dec. 1-31, Year 1",
              "Loading Wexford's building plans and equipment records into Larchmont's work-order system and testing the setup before services began; the work transfers nothing to Wexford, is used to provide the services, and is expected to be recovered",
              "54,000",
            ],
            [
              "Feb. 6, Year 2",
              "Floor-cleaning machines bought, owned by Larchmont and kept at Wexford's buildings; useful life of six years, and usable on other contracts",
              "25,000",
            ],
            [
              "Mar. 2-20, Year 2",
              "Overtime to redo floor refinishing that Larchmont's crew damaged; not billable to Wexford",
              "9,000",
            ],
            ["Year 2", "Crew wages and cleaning supplies for the year's services, expensed as incurred", "318,000"],
          ],
          { widths: [130, null, 110], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "controller-note",
        "Email from Controller",
        fields(
          ["From:", "Controller"],
          ["To:", "Accounting manager"],
          ["Sent:", "February 4, Year 3"],
          ["Subject:", "Contract costs memo"],
        ),
        p(
          "Attached is the assistant controller's draft memo on contract costs, which the auditors have asked to see. Please review it against the Wexford file before it goes to them. Wexford pays on time, and what we expect to receive from it under the contract is far more than our remaining costs to serve it. In Year 2 we also signed Wexford to a separate six-month landscaping contract and expensed the $1,500 commission on it when we paid it.",
        ),
      ),
    ],
    body: [
      p(
        "Larchmont Facility Services Inc. provides cleaning and maintenance services to hospitals and office campuses under multi-year contracts and has a December 31 year end. You are the accounting manager, and the controller has asked you to review the assistant controller's draft memo below on the accounting for costs of obtaining and fulfilling contracts with customers in Year 2.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "contract-costs-memo",
        rfields(
          ["To:", "Controller"],
          ["From:", "Assistant controller"],
          ["Date:", "February 3, Year 3"],
          ["Subject:", "Costs of obtaining and fulfilling customer contracts (DRAFT)"],
        ),
        rp(
          "**Policy.** We account for the costs of obtaining and fulfilling contracts with customers under ASC 340-40. We capitalize the incremental costs of obtaining a contract, costs we would not have incurred had the contract not been obtained, if we expect to recover them. ",
          segment(
            "expedient",
            "As a practical expedient, we expense these costs when incurred if the amortization period of the asset would have been one year or less.",
            [
              "As a practical expedient, we expense these costs when incurred if the initial term of the contract is three years or less.",
              "As a practical expedient, we expense these costs when incurred if they are less than 5% of the contract price.",
            ],
            "original",
            "ASC 340-40 lets an entity expense incremental costs of obtaining a contract when incurred if the asset would otherwise be amortized over one year or less. The landscaping commission, for a six-month contract, was properly expensed under it.",
          ),
          " ",
          segment(
            "fulfillment-criteria",
            "Costs to fulfill a contract that are not within the scope of other guidance are capitalized only if they relate directly to the contract, generate or enhance resources that we will use to satisfy performance obligations in the future, and are expected to be recovered.",
            [
              "Costs to fulfill a contract that are not within the scope of other guidance are capitalized only if they are billed to the customer separately.",
              "Costs to fulfill a contract that are not within the scope of other guidance are capitalized whenever they are incurred after the contract is signed.",
            ],
            "original",
            "These are the three conditions in ASC 340-40 for capitalizing a cost to fulfill a contract that no other guidance, such as that for inventory or property and equipment, covers. Billing and timing are not the tests.",
          ),
          " ",
          segment(
            "impairment",
            "An impairment loss on a capitalized contract cost is reversed in a later period if the customer's circumstances improve.",
            [
              "An impairment loss is recognized when the asset's carrying amount exceeds the remaining consideration we expect to receive, less the costs of providing the related services that have not yet been expensed, and the loss is not reversed.",
              "An impairment loss is recognized when the asset's carrying amount exceeds its fair value, and the loss is reversed if fair value recovers.",
              "Capitalized contract costs are not tested for impairment, because they are amortized.",
            ],
            "An impairment loss is recognized when the asset's carrying amount exceeds the remaining consideration we expect to receive, less the costs of providing the related services that have not yet been expensed, and the loss is not reversed.",
            "Under ASC 340-40 the test compares the carrying amount with the consideration still to be received less the related costs not yet expensed, not with fair value. Under U.S. GAAP an impairment loss on contract costs is never reversed.",
          ),
        ),
        rp(
          "**Wexford Medical Center.** We signed a three-year contract with Wexford on December 1, Year 1, and began providing services on January 1, Year 2. We capitalized ",
          segment(
            "obtain-amount",
            "the $36,000 commission paid to the account executive and the $5,000 of legal fees for drafting our proposal, a total of $41,000,",
            [
              "the $36,000 commission paid to the account executive,",
              "the $36,000 commission and the $8,000 share of the sales manager's bonus, a total of $44,000,",
              "the $36,000 commission, the $5,000 of legal fees and the $8,000 bonus, a total of $49,000,",
            ],
            "the $36,000 commission paid to the account executive,",
            "Only the commission is incremental: it was payable only because the contract was signed. The legal fees would have been paid had Larchmont lost the bid, and the manager's bonus depends on total sales and a performance rating, not on this contract, so both are expensed.",
          ),
          " as a cost of obtaining the contract, and ",
          segment(
            "amortization",
            "we are amortizing the capitalized amount evenly over the three-year initial term, beginning January 1, Year 2.",
            [
              "we are amortizing the capitalized amount evenly over six years, the initial term and the renewal we expect, beginning January 1, Year 2.",
              "we expensed the capitalized amount in full in Year 2, the first year of service.",
              "we will amortize the capitalized amount evenly over three years, beginning when Wexford renews.",
            ],
            "we are amortizing the capitalized amount evenly over six years, the initial term and the renewal we expect, beginning January 1, Year 2.",
            "The asset is amortized in step with the services it relates to, which can include a specific anticipated renewal. No commission will be paid on the renewal, so the $36,000 also relates to it: $36,000 ÷ 6 = $6,000 a year, leaving $30,000 at December 31, Year 2.",
          ),
          " ",
          segment(
            "setup",
            "The $54,000 spent in December, Year 1, to load Wexford's building plans and equipment records into our work-order system and test the setup was expensed when incurred, because it transfers no service to Wexford.",
            [
              "The $54,000 spent in December, Year 1, to load Wexford's building plans and equipment records into our work-order system and test the setup was capitalized as a cost to fulfill the contract.",
              "The $54,000 spent in December, Year 1, to load Wexford's building plans and equipment records into our work-order system and test the setup was recognized as a separate performance obligation, with $54,000 of revenue in Year 1.",
              "The $54,000 spent in December, Year 1, to load Wexford's building plans and equipment records into our work-order system and test the setup was capitalized as part of the cost of obtaining the contract.",
            ],
            "The $54,000 spent in December, Year 1, to load Wexford's building plans and equipment records into our work-order system and test the setup was capitalized as a cost to fulfill the contract.",
            "The setup relates directly to the Wexford contract, creates a resource Larchmont uses to provide the services, and is expected to be recovered, so it meets the three conditions. Transferring nothing to Wexford makes it a fulfillment cost, not a performance obligation, and it was incurred after the contract was won, so it is not a cost of obtaining it.",
          ),
          " ",
          segment(
            "machines",
            "The $25,000 of floor-cleaning machines bought in February, Year 2, was added to the capitalized costs to fulfill the contract.",
            [
              "The $25,000 of floor-cleaning machines bought in February, Year 2, is accounted for as property and equipment and depreciated.",
              "The $25,000 of floor-cleaning machines bought in February, Year 2, was expensed in Year 2 as a cost of fulfilling the contract.",
              "The $25,000 of floor-cleaning machines bought in February, Year 2, is carried as inventory until the contract ends.",
            ],
            "The $25,000 of floor-cleaning machines bought in February, Year 2, is accounted for as property and equipment and depreciated.",
            "ASC 340-40 applies only to fulfillment costs that no other guidance covers. Larchmont owns the machines and will use them for six years, so they are property and equipment, depreciated under that guidance.",
          ),
          " ",
          segment(
            "rework",
            "The $9,000 of overtime paid in March, Year 2, to redo floor refinishing that our crew damaged was added to the capitalized costs to fulfill the contract.",
            [
              "The $9,000 of overtime paid in March, Year 2, to redo floor refinishing that our crew damaged was expensed as incurred.",
              "The $9,000 of overtime paid in March, Year 2, to redo floor refinishing that our crew damaged reduced the transaction price of the contract.",
              "The $9,000 of overtime paid in March, Year 2, to redo floor refinishing that our crew damaged was capitalized and is being amortized over the rest of the initial term.",
            ],
            "The $9,000 of overtime paid in March, Year 2, to redo floor refinishing that our crew damaged was expensed as incurred.",
            "Costs of wasted labor or materials that are not reflected in the contract price are expensed as incurred; they create no resource for future performance. Wexford pays nothing for the rework, so the transaction price is unchanged.",
          ),
          " ",
          segment(
            "revenue",
            "Because the commission has been capitalized, we will defer recognizing revenue from Wexford until the commission is fully amortized.",
            [
              "Because the commission has been capitalized, we recognize revenue from Wexford when its payments are received.",
              "Because the commission has been capitalized, we recognized the full contract price as revenue on January 1, Year 2.",
            ],
            "delete",
            "Capitalizing a contract cost has no effect on when revenue is recognized. Revenue follows the transfer of services to Wexford, evenly over the term, whatever is done with the costs, so the sentence is wrong and neither alternative belongs in its place.",
          ),
        ),
      ),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00027",
    title: "Property, plant and equipment: costs to capitalize and capitalized interest",
    blueprint: "II-D",
    skill: "Application",
    reference: "/far/assets/property-plant-and-equipment",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "additions",
        "Property Additions, Year 2",
        p("**Quarry Ridge Brewing Co.**\n**Costs paid for property additions, Year 2**"),
        p("**Trailer yard parcel, bought February 10, Year 2, and used as a trailer yard from that date**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Purchase price", "310,000"],
            ["Back property taxes owed by the seller, assumed and paid by Quarry Ridge", "6,200"],
            ["Title insurance and recording fees", "3,400"],
            ["Paving, fencing and lighting the yard", "88,000"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        p("**Canning machine, delivered April 2, Year 2, and placed in service April 20, Year 2**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Invoice price, terms 2/10, net 30; paid within the discount period", "240,000"],
            ["Freight from the supplier's plant", "5,600"],
            ["Installation by the supplier's technicians", "12,000"],
            ["Repair of damage when a Quarry Ridge forklift struck the machine during installation", "4,500"],
            ["Two-year service contract beginning April 20, Year 2", "7,200"],
            ["Training brewery staff to operate the machine", "3,000"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "project-report",
        "Bottling Line Project Report",
        p("**Quarry Ridge Brewing Co.**\n**Bottling line project, Year 2**"),
        p(
          "Quarry Ridge designed the new bottling line and acted as its own general contractor, buying the components and hiring an electrical contractor to assemble them in its existing brewery building. Work began on January 1, Year 2. The line was substantially complete and ready for its intended use on December 31, Year 2, and began production on January 4, Year 3. The line was Quarry Ridge's only qualifying asset for interest capitalization in Year 2.",
        ),
        table(
          ["Date paid", "Description", "Amount ($)"],
          [
            ["Jan. 1", "Filling and capping components", "600,000"],
            ["Jun. 1", "Stainless steel tanks and pumps", "900,000"],
            ["Sep. 1", "Progress payment to the electrical contractor", "450,000"],
            ["Nov. 1", "Control system and final payment to the electrical contractor", "300,000"],
            ["**Total**", "", "**2,250,000**"],
          ],
          { widths: [100, null, 150], align: ["left", "left", "right"] },
        ),
        p(
          "In addition, on December 31, Year 2, the controller charged $40,000 of the chief financial officer's salary to the project account, as the share of her time spent overseeing the project. Her salary would have been the same had the line not been built.",
        ),
      ),
      exhibit(
        "debt",
        "Debt Outstanding, Year 2",
        p("**Quarry Ridge Brewing Co.**\n**Interest-bearing debt, Year 2**"),
        table(
          ["Debt", "Principal ($)", "Annual rate", "Outstanding"],
          [
            ["Construction loan from Granite Bank, borrowed to finance the bottling line", "1,000,000", "8%", "All of Year 2 (borrowed January 1)"],
            ["Bonds payable", "2,000,000", "6%", "All of Year 2"],
            ["Note payable to Summit Insurance Co.", "500,000", "9%", "All of Year 2"],
          ],
          { widths: [null, 120, 100, 200], align: ["left", "right", "right", "left"] },
        ),
        p(
          "Until it needed the cash, Quarry Ridge invested the unspent proceeds of the construction loan in a money market fund, earning $14,000 in Year 2. No interest was paid in advance or accrued for other periods.",
        ),
      ),
    ],
    body: [
      p(
        "Quarry Ridge Brewing Co., a regional craft brewer with a December 31 year end, added a trailer yard, a canning machine and a self-constructed bottling line to its property in Year 2. You are a senior accountant reviewing how the costs in the exhibits should be recorded for the year ended December 31, Year 2.",
      ),
      p(
        "**Part 1.** For each cost in rows 2 through 6, select in column B how Quarry Ridge should record it. " +
          ANY_TIMES +
          " In row 7, enter the amount at which the canning machine should be recorded. Enter whole numbers.",
      ),
      grid("costs", [470, 330], [
        [head("Cost"), head("Recording")],
        [
          cell("Back property taxes owed by the seller of the parcel, assumed and paid by Quarry Ridge"),
          ppeClass(
            "Land",
            "Taxes, liens and other obligations of the seller that the buyer assumes are part of the cost of acquiring the land, like the purchase price and the closing costs.",
          ),
        ],
        [
          cell("Paving, fencing and lighting the trailer yard"),
          ppeClass(
            "Land improvements",
            "Paving, fences and lighting wear out, so they are recorded in a separate account and depreciated. Land itself is not depreciated.",
          ),
        ],
        [
          cell("Repair of the canning machine after a Quarry Ridge forklift struck it during installation"),
          ppeClass(
            "Expense as incurred",
            "Only costs necessary to bring an asset to its intended use are capitalized. Repairing damage caused by Quarry Ridge's own carelessness was not necessary, so it is expensed.",
          ),
        ],
        [
          cell("Two-year service contract on the canning machine"),
          ppeClass(
            "Prepaid expenses",
            "The contract pays for service over the next two years, after the machine is in use. It is an asset to be expensed over the contract term, not part of the machine's cost.",
          ),
        ],
        [
          cell("Training brewery staff to operate the canning machine"),
          ppeClass(
            "Expense as incurred",
            "Training develops employees' skills, which Quarry Ridge does not own or control; it does not prepare the machine itself for use, so it is expensed.",
          ),
        ],
        [
          cell("Amount at which the canning machine should be recorded ($)"),
          num(
            252800,
            "Invoice price net of the 2% cash discount, $240,000 × 98% = $235,200, plus freight, $5,600, and installation, $12,000: $252,800. The repair, the service contract and the training are left out.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter the amounts below for the bottling line for Year 2. Enter whole numbers.",
      ),
      grid("interest", [520, 260], [
        [head("Bottling line, Year 2"), head("Amount ($)")],
        [
          cell("Weighted-average accumulated expenditures"),
          num(
            1325000,
            "Each payment is weighted by the part of the year it was outstanding before the line was ready on December 31: $600,000 × 12/12 + $900,000 × 7/12 + $450,000 × 4/12 + $300,000 × 2/12 = $600,000 + $525,000 + $150,000 + $50,000 = $1,325,000. The CFO salary charged on December 31 is not a cost of the line and would carry no weight in any case.",
          ),
        ],
        [
          cell("Interest capitalized"),
          num(
            101450,
            "The specific loan's 8% applies to the first $1,000,000: $80,000. The other debt's weighted-average rate, ($120,000 + $45,000) ÷ $2,500,000 = 6.6%, applies to the excess: $325,000 × 6.6% = $21,450. Avoidable interest of $101,450 is less than the $245,000 incurred, so all of it is capitalized. The $14,000 earned on unspent proceeds is investment income and does not reduce it.",
          ),
        ],
        [
          cell("Interest expense"),
          num(
            143550,
            "Interest incurred is $1,000,000 × 8% + $2,000,000 × 6% + $500,000 × 9% = $80,000 + $120,000 + $45,000 = $245,000. Less the $101,450 capitalized: $143,550.",
          ),
        ],
        [
          cell("Cost of the bottling line at December 31, Year 2"),
          num(
            2351450,
            "The $2,250,000 of expenditures plus $101,450 of capitalized interest: $2,351,450. The $40,000 of the CFO's salary is an allocation of a general and administrative cost that Quarry Ridge would have paid anyway, not a cost directly attributable to the line, so it is expensed.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00028",
    title: "Depreciation schedule review: methods, partial years and a change in estimate",
    blueprint: "II-D",
    skill: "Analysis",
    reference: "/far/assets/property-plant-and-equipment",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "draft-schedule",
        "Draft Depreciation Schedule",
        p("**Holloway Printing Co.**\n**Depreciation schedule, year ended December 31, Year 3 (draft)**"),
        table(
          [
            "Asset",
            "Placed in service",
            "Cost ($)",
            "Method",
            "Useful life",
            "Salvage value ($)",
            "Accumulated depreciation, Jan. 1, Year 3 ($)",
            "Year 3 depreciation ($)",
          ],
          [
            ["Digital press", "Jan. 1, Year 3", "480,000", "Straight-line", "10 years", "30,000", "0", "48,000"],
            ["Bindery equipment", "Apr. 1, Year 2", "200,000", "Double-declining balance", "5 years", "20,000", "60,000", "48,000"],
            ["Delivery trucks", "Jan. 1, Year 2", "150,000", "Units of production", "400,000 miles", "10,000", "28,000", "25,200"],
            ["Warehouse racking", "Jan. 1, Year 1", "96,000", "Straight-line", "7 years (revised)", "5,000 (revised)", "16,000", "23,000"],
            ["Folding machine", "Oct. 1, Year 3", "60,000", "Straight-line", "5 years", "0", "0", "12,000"],
            ["**Total**", "", "**986,000**", "", "", "", "**104,000**", "**156,200**"],
          ],
          {
            widths: [130, 100, 90, 120, 100, 90, 130, 110],
            align: ["left", "left", "right", "left", "left", "right", "right", "right"],
          },
        ),
        p("Preparer's notes:"),
        ul(
          "Bindery equipment: ($200,000 - $20,000 - $60,000) × 40% = $48,000.",
          "Warehouse racking: ($96,000 - $5,000) ÷ 7 years = $13,000 a year; $13,000 × 3 years - $16,000 recorded in Years 1 and 2 = $23,000.",
        ),
      ),
      exhibit(
        "racking-memo",
        "Memo on Warehouse Racking",
        fields(
          ["To:", "Controller"],
          ["From:", "Operations manager"],
          ["Date:", "January 10, Year 3"],
          ["Subject:", "Warehouse racking"],
        ),
        p(
          "The racking we installed on January 1, Year 1, was expected to last 12 years with no salvage value. An engineering inspection this month found that the heavier paper rolls we now store are wearing it faster. The engineers expect it to last through December 31, Year 7, seven years in all, and we expect to sell it for scrap of about $5,000 when it is replaced. Nothing in the Year 1 and Year 2 estimates was a mistake when it was made: the change comes from the new loads.",
        ),
      ),
      exhibit(
        "policies",
        "Depreciation Policies and Data",
        p("**Holloway Printing Co.**\n**Depreciation policies and operating data**"),
        ul(
          "Depreciation for a partial year is computed to the nearest month in the year an asset is placed in service and the year it is retired.",
          "Under the declining-balance method, the rate is applied to the asset's book value at the start of each year, and depreciation stops when book value reaches salvage value.",
          "Miles driven by the delivery trucks: 80,000 in Year 2 and 72,000 in Year 3. Estimated total miles over their lives: 400,000.",
          "For income tax purposes, Holloway uses MACRS. The digital press had an appraised fair value of $455,000 at December 31, Year 3.",
        ),
      ),
    ],
    body: [
      p(
        "Holloway Printing Co. is a commercial printer with a December 31 year end. A staff accountant has drafted the depreciation schedule for Year 3, and you have been asked to review it. Accumulated depreciation at January 1, Year 3, in the draft agrees with the audited Year 2 financial statements and is correct.",
      ),
      p(
        "For each asset in column A, select in column B the error, if any, in the draft's Year 3 depreciation, and enter in column C the correct depreciation for Year 3. " +
          ANY_TIMES +
          " Enter whole numbers.",
      ),
      grid("depreciation", [200, 400, 200], [
        [head("Asset"), head("Error in the draft"), head("Correct Year 3 depreciation ($)")],
        [
          cell("Digital press"),
          depreciationError(
            "Salvage value not deducted",
            "The draft divides the full $480,000 cost by 10 years. Straight-line depreciation spreads cost less salvage value over the useful life.",
          ),
          num(45000, "($480,000 - $30,000) ÷ 10 = $45,000. The appraised fair value is not used: depreciation allocates cost."),
        ],
        [
          cell("Bindery equipment"),
          depreciationError(
            "Salvage value deducted in computing declining-balance depreciation",
            "The declining-balance rate is applied to book value at the start of the year, without deducting salvage value; salvage only sets the floor below which book value may not go.",
          ),
          num(
            56000,
            "The rate is 2 × 1/5 = 40%. Book value at January 1, Year 3, is $200,000 - $60,000 = $140,000, and $140,000 × 40% = $56,000. Book value then is $84,000, still above the $20,000 salvage value.",
          ),
        ],
        [
          cell("Delivery trucks"),
          depreciationError(
            "No error",
            "Units-of-production depreciation is the depreciable base per mile times the miles driven in the year, which is what the draft computes.",
          ),
          num(25200, "($150,000 - $10,000) ÷ 400,000 miles = $0.35 a mile; 72,000 × $0.35 = $25,200."),
        ],
        [
          cell("Warehouse racking"),
          depreciationError(
            "Change in estimate applied with a catch-up for prior years",
            "The revised life and salvage value come from new information, so they are a change in estimate, applied prospectively: the book value is spread over the remaining life. The draft instead charges Year 3 with the extra depreciation Years 1 and 2 would have had under the new estimates, as if the change applied from the start.",
          ),
          num(
            15000,
            "Book value at January 1, Year 3, is $96,000 - $16,000 = $80,000. Less the $5,000 salvage value, it is spread over the remaining five years, Year 3 through Year 7: $75,000 ÷ 5 = $15,000. Ignoring the change would give $8,000.",
          ),
        ],
        [
          cell("Folding machine"),
          depreciationError(
            "Partial year not computed to the nearest month",
            "The machine was placed in service on October 1, so Year 3 bears three months of depreciation, not a full year.",
          ),
          num(3000, "$60,000 ÷ 5 = $12,000 a year × 3/12 = $3,000."),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00029",
    title: "Disposals, impairment of assets held and used, and assets held for sale",
    blueprint: "II-D",
    skill: "Application",
    reference: "/far/assets/property-plant-and-equipment",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "truck-record",
        "Fixed Asset Record: Truck 114",
        p("**Lindqvist Freight Lines Inc.**\n**Fixed asset record**"),
        fields(
          ["Asset:", "Truck 114, tractor unit"],
          ["Acquired:", "January 1, Year 1, for $180,000"],
          ["Depreciation:", "Straight-line over 5 years, salvage value $30,000, computed to the nearest month"],
          ["Disposal:", "Sold to Ridgeline Haulers on June 30, Year 2, for $128,000 in cash"],
          ["Status:", "Depreciation for Year 2 through June 30 has been recorded. The sale has not been recorded."],
        ),
      ),
      exhibit(
        "impairment-memo",
        "Impairment Review Memo",
        fields(
          ["To:", "Controller"],
          ["From:", "Assistant controller"],
          ["Date:", "January 15, Year 3"],
          ["Subject:", "Impairment review of assets held and used, December 31, Year 2"],
        ),
        p(
          "Two assets showed signs of impairment in Year 2. Lindqvist plans to keep using both. Year 2 depreciation has been recorded and is reflected below. Our policy is to record an impairment loss on an asset held and used as a credit to accumulated depreciation.",
        ),
        table(
          ["", "Riverton terminal building", "Refrigerated trailer fleet"],
          [
            ["Indicator", "Loss of the terminal's largest customer in September", "Falling demand for refrigerated loads"],
            ["Cost", "$2,400,000", "$1,100,000"],
            ["Accumulated depreciation, December 31, Year 2", "900,000", "460,000"],
            ["Expected undiscounted future net cash flows", "1,320,000", "700,000"],
            ["Fair value, December 31, Year 2", "1,050,000", "560,000"],
            ["Estimated costs to sell", "40,000", "25,000"],
            ["Remaining useful life", "15 years, no salvage value", "6 years, no salvage value"],
          ],
          { widths: [null, 220, 220], align: ["left", "right", "right"] },
        ),
        p(
          "The terminal building and the trailer fleet are each the lowest level at which identifiable cash flows are largely independent of those of other assets. Both are depreciated by the straight-line method.",
        ),
      ),
      exhibit(
        "warehouse",
        "Dalton Warehouse",
        p("**Lindqvist Freight Lines Inc.**\n**Dalton warehouse: plan of sale**"),
        ul(
          "Cost $1,800,000; accumulated depreciation $760,000 at January 1, Year 2. Depreciation is $48,000 a year, straight-line, recorded monthly.",
          "On October 1, Year 2, the board, which has the authority to do so, approved a plan to sell the warehouse, and from that date all the criteria for classification as held for sale were met. A broker is marketing it at a price reasonable in relation to its fair value.",
          "Fair value and estimated costs to sell were $960,000 and $38,000 on October 1, Year 2, and $1,060,000 and $41,000 on December 31, Year 2.",
          "The warehouse was still unsold at December 31, Year 2. The broker expects a sale in March, Year 3.",
        ),
      ),
    ],
    body: [
      p(
        "Lindqvist Freight Lines Inc. is a trucking company with a December 31 year end. You are a senior accountant finishing the entries for long-lived assets for the year ended December 31, Year 2, using the exhibits.",
      ),
      p("**Part 1.** Prepare the journal entry, if any, that Lindqvist should record for each item below."),
      ul(...JOURNAL_STEPS),
      p("**1.** The sale of Truck 114 on June 30, Year 2."),
      journal(
        "truck-sale",
        DISPOSAL_ACCOUNTS,
        [
          dr("Cash", 128000),
          dr("Accumulated depreciation", 45000),
          dr("Loss on sale of equipment", 7000),
          cr("Trucks", 180000),
        ],
        [
          "Annual depreciation is ($180,000 - $30,000) ÷ 5 = $30,000. Through June 30, Year 2, accumulated depreciation is $30,000 for Year 1 + $15,000 for six months of Year 2 = $45,000, and book value is $180,000 - $45,000 = $135,000.",
          "The entry removes the cost and the accumulated depreciation, records the cash, and recognizes a loss of $135,000 - $128,000 = $7,000.",
        ],
      ),
      p("**2.** The impairment review of the Riverton terminal building at December 31, Year 2."),
      journal(
        "terminal-impairment",
        DISPOSAL_ACCOUNTS,
        [dr("Impairment loss", 450000), cr("Accumulated depreciation", 450000)],
        [
          "The carrying amount is $2,400,000 - $900,000 = $1,500,000. Undiscounted cash flows of $1,320,000 are less than that, so the carrying amount is not recoverable.",
          "The loss is the carrying amount less fair value: $1,500,000 - $1,050,000 = $450,000. Costs to sell are not deducted for an asset held and used, and the loss is credited to accumulated depreciation under Lindqvist's policy.",
        ],
      ),
      p("**3.** The impairment review of the refrigerated trailer fleet at December 31, Year 2."),
      journal("trailer-review", DISPOSAL_ACCOUNTS, "none", [
        "The carrying amount is $1,100,000 - $460,000 = $640,000. Undiscounted cash flows of $700,000 exceed it, so the fleet passes the recoverability test and no loss is recognized, even though fair value, $560,000, is lower. Fair value is used only to measure a loss once the test fails.",
      ]),
      p(
        "**Part 2.** Enter the amounts below. Enter whole numbers, and enter a zero if an amount is nil.",
      ),
      grid("long-lived", [540, 240], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Depreciation expense on the Dalton warehouse for Year 2"),
          num(
            36000,
            "Depreciation stops when an asset is classified as held for sale. The warehouse is depreciated for January through September: $48,000 × 9/12 = $36,000.",
          ),
        ],
        [
          cell("Loss recognized on the Dalton warehouse on October 1, Year 2"),
          num(
            82000,
            "Carrying amount on October 1: $1,800,000 - $760,000 - $36,000 = $1,004,000. Fair value less costs to sell: $960,000 - $38,000 = $922,000. An asset held for sale is measured at the lower of the two, so the loss is $1,004,000 - $922,000 = $82,000.",
          ),
        ],
        [
          cell("Gain recognized on the Dalton warehouse on December 31, Year 2"),
          num(
            82000,
            "Fair value less costs to sell rose to $1,060,000 - $41,000 = $1,019,000, an increase of $97,000. A gain is recognized only up to the cumulative loss previously recognized, $82,000, so the warehouse is not carried above its $1,004,000 carrying amount when it was classified.",
          ),
        ],
        [
          cell("Carrying amount of the Dalton warehouse, December 31, Year 2"),
          num(1004000, "$922,000 + $82,000 gain = $1,004,000, the carrying amount at classification, presented separately as held for sale."),
        ],
        [
          cell("Depreciation expense on the Riverton terminal building for Year 3"),
          num(
            70000,
            "The $1,050,000 fair value becomes the building's new cost basis, depreciated over its remaining 15 years: $1,050,000 ÷ 15 = $70,000. The impairment loss is not reversed if fair value later recovers.",
          ),
        ],
      ]),
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    kind: "tbs",
    id: "TBS-FAR-00030",
    title: "Debt securities: trading, available-for-sale and held-to-maturity amounts in income and OCI",
    blueprint: "II-E-1",
    skill: "Application",
    reference: "/far/assets/investments",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "register",
        "Investment Register",
        p("**Pelham Ridge Manufacturing Inc.**\n**Investments in debt securities**"),
        table(
          [
            "Security",
            "Classification",
            "Acquired",
            "Par and amortized cost ($)",
            "Fair value, Dec. 31, Year 1 ($)",
            "Fair value, Dec. 31, Year 2 ($)",
          ],
          [
            ["Corbin Energy 5% notes", "Trading", "Year 1", "300,000", "306,000", "297,000"],
            ["Harwell Utilities 4% bonds", "Available-for-sale", "Year 1", "200,000", "207,000", "Sold Apr. 30, Year 2"],
            ["Dunmore Retail 6% bonds", "Available-for-sale", "Mar. 1, Year 2", "400,000", "Not held", "352,000"],
            ["Keller Rail 5% bonds", "Held-to-maturity", "Year 1", "250,000", "247,000", "236,000"],
            ["Eastvale Foods 4% bonds", "Available-for-sale", "Year 1", "150,000", "147,000", "141,000"],
          ],
          {
            widths: [190, 140, 110, 130, 130, 140],
            align: ["left", "left", "left", "right", "right", "right"],
          },
        ),
        p(
          "Every security was bought at its par amount, so its amortized cost equals par. Pelham has not elected the fair value option for any security. Interest received on the securities in Year 2 was $58,900.",
        ),
      ),
      exhibit(
        "treasurer-memo",
        "Memo from Treasurer",
        fields(
          ["To:", "Controller"],
          ["From:", "Treasurer"],
          ["Date:", "January 11, Year 3"],
          ["Subject:", "Debt securities at December 31, Year 2"],
        ),
        ul(
          "**Harwell Utilities.** We sold the bonds on April 30, Year 2, right after an interest payment, for $204,000. No credit loss had ever been recorded on them.",
          "**Dunmore Retail.** Dunmore's credit rating was cut twice in the fourth quarter. The present value of the cash flows we expect to collect, discounted at the bonds' effective rate, is $382,000; the rest of the decline in fair value reflects higher market interest rates. We do not intend to sell the bonds, and it is not more likely than not that we will have to sell them before their amortized cost is recovered.",
          "**Keller Rail.** The decline in fair value reflects higher market interest rates. Our allowance for expected credit losses on these bonds was $1,500 at January 1, Year 2; our estimate of lifetime expected credit losses at December 31, Year 2, is $2,500.",
          "**Eastvale Foods.** The decline in fair value reflects higher market interest rates, not credit losses. On December 18, Year 2, the board approved selling the Eastvale bonds in January, Year 3, to help pay for the plant expansion, before their amortized cost can be recovered.",
          "**Corbin Energy.** The notes are part of our trading portfolio and are bought and sold actively.",
        ),
      ),
    ],
    body: [
      p(
        "Pelham Ridge Manufacturing Inc. holds a portfolio of corporate debt securities and has a December 31 year end. You are a senior accountant preparing the Year 2 financial statements.",
      ),
      p(
        "For each security in column A, enter in column B the amount it contributes to Pelham's net income for Year 2 and in column C the amount it contributes to Pelham's other comprehensive income (OCI) for Year 2, including any reclassification adjustment. Exclude interest income and ignore income taxes.",
      ),
      ul(
        "Enter whole numbers.",
        "Enter a gain or an increase as a positive number, and a loss or a decrease as a negative number, using a leading minus sign.",
        "If a security has no effect on an amount, enter a zero.",
      ),
      grid("securities", [300, 240, 240], [
        [head("Security"), head("Year 2 net income ($)"), head("Year 2 OCI ($)")],
        [
          cell("Corbin Energy 5% notes"),
          num(
            -9000,
            "Trading securities are remeasured to fair value, and every change goes to net income: $297,000 - $306,000 = -$9,000.",
          ),
          num(0, "Changes in the fair value of trading securities go to net income, never to OCI."),
        ],
        [
          cell("Harwell Utilities 4% bonds"),
          num(4000, "The realized gain on an available-for-sale security is the proceeds less amortized cost: $204,000 - $200,000 = $4,000."),
          num(
            -7000,
            "The $7,000 unrealized gain in AOCI at the start of the year is removed: a $3,000 holding loss from $207,000 to $204,000 before the sale, and a $4,000 reclassification adjustment for the gain now in net income. -$3,000 - $4,000 = -$7,000.",
          ),
        ],
        [
          cell("Dunmore Retail 6% bonds"),
          num(
            -18000,
            "The credit loss is amortized cost less the present value of expected cash flows: $400,000 - $382,000 = $18,000, recorded through an allowance in net income. It is within the limit of amortized cost less fair value, $48,000.",
          ),
          num(-30000, "The rest of the decline, from interest rates, goes to OCI: ($400,000 - $352,000) - $18,000 = $30,000."),
        ],
        [
          cell("Keller Rail 5% bonds"),
          num(
            -1000,
            "Held-to-maturity bonds are carried at amortized cost less an allowance for lifetime expected credit losses. Raising the allowance from $1,500 to $2,500 is $1,000 of credit loss expense.",
          ),
          num(0, "Held-to-maturity securities are not remeasured to fair value, so the decline from $247,000 to $236,000 is not recognized anywhere."),
        ],
        [
          cell("Eastvale Foods 4% bonds"),
          num(
            -9000,
            "Pelham intends to sell before recovering amortized cost, so the whole excess of amortized cost over fair value is recognized in net income and amortized cost is written down: $150,000 - $141,000 = $9,000.",
          ),
          num(
            3000,
            "The Year 2 decline from $147,000 to $141,000 is a $6,000 holding loss, and the $9,000 now recognized in net income is reclassified out of OCI: -$6,000 + $9,000 = $3,000. That clears the $3,000 Year 1 loss from AOCI ($150,000 - $147,000), since amortized cost now equals fair value.",
          ),
        ],
      ]),
    ],
  },
];
