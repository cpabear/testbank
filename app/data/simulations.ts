import type { GridCell, NumberFormat, TbsQuestion } from "~/exam/simulation/types";

/**
 * Sample task-based simulations, written for this project. Each shows one of
 * the ways a simulation asks for a response: a choice from a list, a number,
 * a revision to a document, or a journal entry.
 */

/** Amounts show as plain numbers, as in the exam: the column heading carries the "($)". */
const AMOUNT: NumberFormat = { style: "number" };

const head = (text: string): GridCell => ({ kind: "head", text });
const cell = (text: string): GridCell => ({ kind: "text", text });
const amount = (answer: number, why: string): GridCell => ({
  kind: "number",
  format: AMOUNT,
  answer,
  why,
});

const SCROLL = "Scroll down to complete all parts of this task.";

/* ---- Testlet 3 ---------------------------------------------------------- */

const ASSERTIONS = [
  "Existence",
  "Completeness",
  "Rights and obligations",
  "Accuracy, valuation and allocation",
  "Cutoff",
  "Presentation",
];

const assertion = (answer: string, why: string): GridCell => ({
  kind: "options",
  options: ASSERTIONS,
  answer: ASSERTIONS.indexOf(answer),
  why,
});

const inventoryAssertions: TbsQuestion = {
  kind: "tbs",
  id: "aud-tbs-inventory-assertions",
  exhibits: [
    {
      id: "planning-notes",
      title: "Inventory Planning Notes",
      blocks: [
        {
          kind: "p",
          text: "**Tamarack Cycle Works Inc.**\n**Inventory planning notes, year 2 audit**",
        },
        {
          kind: "p",
          text: "Prepared by the audit senior from inquiries of the warehouse manager and the controller.",
        },
        {
          kind: "table",
          widths: [170, null],
          head: [["Matter", "Notes"]],
          rows: [
            [
              "Physical count",
              "A full count was taken on December 31, year 2. Assembly and shipping stopped for the day. Prenumbered two-part count tags were used, and the audit team recorded 60 test counts on the warehouse floor.",
            ],
            [
              "Consigned parts",
              "Velo Parts LLC ships drivetrain components to Tamarack on consignment. Tamarack pays for a component only when it is used in assembly. Consigned components are stored in bay 7, beside components that Tamarack owns.",
            ],
            [
              "Discontinued models",
              "Two frame models were discontinued in October, year 2. About 340 units remain and are being cleared through dealers at reduced prices.",
            ],
            [
              "Purchases",
              "Most components are bought FOB shipping point from two overseas suppliers. Shipments are in transit for 18 to 25 days.",
            ],
            [
              "Financing",
              "The $2,000,000 line of credit with Ridgeback Bank, renewed in June, year 2, is secured by all of Tamarack's inventory.",
            ],
          ],
        },
      ],
    },
  ],
  directions: SCROLL,
  body: [
    {
      kind: "p",
      text: "Tamarack Cycle Works Inc., a nonissuer, assembles bicycles and sells replacement parts from a single warehouse. Your firm is auditing Tamarack's financial statements for the year ended December 31, year 2, and you have been assigned to inventory. The engagement team observed the physical count on December 31, year 2.",
    },
    {
      kind: "p",
      text: "The audit senior has drafted the procedures in column A of the table below. Using the information in the exhibit above, select in column B the assertion about inventory that each procedure addresses most directly. An assertion may be selected once, more than once, or not at all.",
    },
    {
      kind: "grid",
      id: "assertions",
      widths: [470, 345],
      rows: [
        [head("Audit procedure"), head("Assertion addressed most directly")],
        [
          cell(
            "Trace the audit team's test counts made on the warehouse floor to the final inventory listing",
          ),
          assertion(
            "Completeness",
            "Tracing starts with items that are physically on hand and follows them into the accounting record. An item that was counted but left off the listing would be found this way, so the direction of the test addresses completeness.",
          ),
        ],
        [
          cell("Select items from the final inventory listing and agree them to the count tags"),
          assertion(
            "Existence",
            "Vouching starts with what is recorded and looks for support that it is real. An item on the listing with no count tag behind it may not exist, so the direction of the test addresses existence.",
          ),
        ],
        [
          cell(
            "Inspect the agreement with Velo Parts LLC and determine that the components in bay 7 that it covers were left out of the final listing",
          ),
          assertion(
            "Rights and obligations",
            "Consigned components belong to Velo Parts until Tamarack uses them. The procedure tests whether Tamarack holds the rights to what it reports as its inventory.",
          ),
        ],
        [
          cell(
            "Compare the carrying amount of the discontinued frame models with January, year 3, selling prices less costs to sell",
          ),
          assertion(
            "Accuracy, valuation and allocation",
            "Inventory is carried at the lower of cost and net realizable value. Comparing cost with what the discontinued models are actually selling for tests whether a write-down is needed, which is a matter of valuation.",
          ),
        ],
        [
          cell(
            "Examine receiving reports and suppliers' shipping documents for the five days before and after December 31, year 2, and compare each with the period in which the purchase was recorded",
          ),
          assertion(
            "Cutoff",
            "Goods bought FOB shipping point belong to Tamarack once shipped. Testing transactions on both sides of year end shows whether purchases, and the inventory they add, were recorded in the correct period.",
          ),
        ],
        [
          cell(
            "Read the line of credit agreement and compare its terms with the draft note on inventory pledged as collateral",
          ),
          assertion(
            "Presentation",
            "The inventory exists, is owned and may be correctly measured; what the procedure tests is whether the pledge is described appropriately in the notes, which is the presentation assertion.",
          ),
        ],
      ],
    },
  ],
};

const confirmationMemo: TbsQuestion = {
  kind: "tbs",
  id: "aud-tbs-confirmation-memo",
  exhibits: [
    {
      id: "control-log",
      title: "Confirmation Control Log",
      blocks: [
        {
          kind: "p",
          text: "**Brindle & Hart Supply Co.**\n**Accounts receivable confirmation control log**",
        },
        {
          kind: "p",
          text: "Positive confirmations of balances at December 31, year 3. Accounts receivable per the general ledger at that date: $1,240,600.",
        },
        {
          kind: "table",
          widths: [null, 105, 120, 150, 185],
          align: ["left", "right", "left", "left", "left"],
          head: [["Customer", "Balance per ledger", "Request sent", "Reply received", "Result"]],
          rows: [
            ["Alder Outfitters", "$182,400", "January 6", "January 14, by mail", "Agrees"],
            [
              "Corbel Hardware",
              "$96,750",
              "January 6",
              "January 17, by mail",
              "Customer reports $84,750",
            ],
            [
              "Dunmore Builders",
              "$74,300",
              "January 6",
              "January 16, by mail",
              "Customer reports $65,000",
            ],
            ["Eastlake Home Center", "$58,900", "January 6 and January 20", "None", "No reply"],
            [
              "Garnet Property Group",
              "$36,500",
              "January 6",
              "January 21, forwarded by the controller",
              "Agrees (see email)",
            ],
            ["Harlow Design", "$67,000", "Not sent", "", "See email"],
            ["**Total selected**", "**$515,850**", "", "", ""],
          ],
        },
        {
          kind: "p",
          text: "Requests were prepared from the aged trial balance and signed by the controller. Audit staff mailed them at the post office on January 6, year 4, and mailed second requests on January 20, year 4. The return envelopes are addressed to our office.",
        },
      ],
    },
    {
      id: "controller-email",
      title: "Email from Controller",
      blocks: [
        {
          kind: "fields",
          rows: [
            ["From:", "Priya Raman, Controller, Brindle & Hart Supply Co."],
            ["To:", "Audit senior"],
            ["Date:", "January 21, year 4"],
            ["Subject:", "Receivable confirmations"],
          ],
        },
        { kind: "p", text: "Two things on the confirmations." },
        {
          kind: "p",
          text: "First, the accounts payable clerk at Garnet Property Group sent their signed confirmation to me instead of to you. It is attached. They agree with the $36,500 balance.",
        },
        {
          kind: "p",
          text: "Second, please do not send a confirmation to Harlow Design. We are negotiating next year's supply contract with them, and I would rather they not receive anything that could be taken for a collection notice. I can give you whatever else you need for that account.",
        },
        { kind: "p", text: "Priya" },
      ],
    },
    {
      id: "exceptions",
      title: "Follow-up on Exceptions",
      blocks: [
        {
          kind: "p",
          text: "**Brindle & Hart Supply Co.**\n**Follow-up on confirmation exceptions and nonreplies**",
        },
        {
          kind: "table",
          widths: [170, null],
          head: [["Customer", "Work performed"]],
          rows: [
            [
              "Corbel Hardware",
              "The reply shows a balance of $84,750 and refers to check no. 20417 for $12,000, dated December 29, year 3. Per the cash receipts journal and the January bank statement, Brindle & Hart received and deposited the check on January 3, year 4, and applied it to the December invoices it paid.",
            ],
            [
              "Dunmore Builders",
              "The reply shows a balance of $65,000 and states that goods invoiced at $9,300 were returned in December. The receiving report shows that the returned goods arrived at Brindle & Hart's warehouse on December 22, year 3. Credit memo no. 1188 for $9,300 was issued and recorded on January 8, year 4.",
            ],
            [
              "Eastlake Home Center",
              "No reply to either request. Remittance advices and the January bank statement show $58,900 received on January 15, year 4, in payment of the four invoices that made up the year-end balance. The bills of lading for those invoices are dated in November and December, year 3.",
            ],
          ],
        },
      ],
    },
  ],
  directions: SCROLL,
  body: [
    {
      kind: "p",
      text: "Your firm is auditing the financial statements of Brindle & Hart Supply Co., a nonissuer, for the year ended December 31, year 3. A staff auditor has drafted the memo below to summarize the results of the accounts receivable confirmations, and you have been asked to review it against the audit documentation in the exhibits above.",
    },
    {
      kind: "p",
      text: "To revise the memo, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    },
    {
      kind: "review",
      id: "memo",
      blocks: [
        {
          kind: "fields",
          rows: [
            ["To:", "Audit file, Brindle & Hart Supply Co."],
            ["From:", "Staff auditor"],
            ["Date:", "January 24, year 4"],
            ["Subject:", "Results of accounts receivable confirmations (DRAFT)"],
          ],
        },
        {
          kind: "p",
          parts: [
            "We selected six customer balances totaling $515,850 for positive confirmation as of December 31, year 3. ",
            {
              id: "mailing",
              original:
                "The requests were given to the controller on January 6, year 4, to send out with the company's mail.",
              alternatives: [
                "The audit team mailed the requests on January 6, year 4, and asked that replies be returned directly to our office.",
                "The requests were emailed to the controller on January 6, year 4, to be forwarded to each customer.",
                "The requests were held until the controller had telephoned each customer to say that one was coming.",
              ],
              answer: 0,
              why: "The auditor keeps control of confirmation requests: selecting what to confirm, sending the requests and receiving the replies. The control log shows that audit staff mailed the requests and that replies come to the firm's office, so the memo should say so.",
            },
          ],
        },
        { kind: "p", parts: ["Results by customer:"] },
        {
          kind: "ul",
          items: [
            [
              "Alder Outfitters, $182,400. ",
              {
                id: "alder",
                original:
                  "The reply agrees with the recorded balance, and no further work on existence is considered necessary.",
                alternatives: [
                  "The reply agrees with the recorded balance, but a second request will be sent to verify it.",
                  "The reply agrees with the recorded balance, so the customer will be left out of the estimate of credit losses.",
                ],
                answer: "original",
                why: "A reply that the auditor receives directly from the customer and that agrees with the ledger is reliable evidence that the receivable exists. Nothing in the documentation calls it into question, so the original text stands.",
              },
            ],
            [
              "Corbel Hardware, $96,750. ",
              {
                id: "corbel",
                original:
                  "The $12,000 difference is a misstatement, and an adjustment to reduce accounts receivable will be proposed.",
                alternatives: [
                  "The $12,000 difference is a payment that was in transit at year end; it is a timing difference and not a misstatement.",
                  "The $12,000 difference is less than performance materiality, so its cause was not investigated.",
                  "The $12,000 difference shows that December sales were recorded too early, and sales will be reduced.",
                ],
                answer: 0,
                why: "Corbel wrote the check on December 29, but Brindle & Hart did not receive it until January 3. At December 31 the receivable was still outstanding on Brindle & Hart's books, and properly so. The difference is one of timing, and the follow-up work supports it.",
              },
            ],
            [
              "Dunmore Builders, $74,300. ",
              {
                id: "dunmore",
                original:
                  "The $9,300 difference is a timing difference because the credit memo was issued in January; it is not a misstatement.",
                alternatives: [
                  "The $9,300 difference is a misstatement because the goods were returned before year end; it will be carried to the summary of misstatements.",
                  "The $9,300 difference was cleared when the credit memo was issued, so the reply is treated as agreeing.",
                  "The $9,300 difference is the customer's error because the return was not approved until January.",
                ],
                answer: 0,
                why: "The goods came back on December 22, so at year end Dunmore no longer owed the $9,300. Recording the credit in January leaves receivables and sales overstated at December 31. That is a misstatement, to be accumulated with the others found in the audit.",
              },
            ],
            [
              "Eastlake Home Center, $58,900. ",
              {
                id: "eastlake",
                original:
                  "No reply was received to either request, so the balance is treated as confirmed without exception.",
                alternatives: [
                  "No reply was received to either request; as alternative procedures we examined the subsequent cash receipt and the shipping documents for the invoices it paid.",
                  "No reply was received to either request, so the balance is treated as a misstatement and projected to the population.",
                  "No reply was received to either request; we relied on the controller's representation that the balance is valid.",
                ],
                answer: 0,
                why: "Silence in response to a positive confirmation is not evidence of anything. The auditor performs alternative procedures, and the follow-up notes show that the later receipt and the shipping documents were examined.",
              },
            ],
            [
              "Garnet Property Group, $36,500. ",
              {
                id: "garnet",
                original:
                  "The signed reply that the controller forwarded agrees with the recorded balance and is accepted as a confirmation.",
                alternatives: [
                  "The reply reached us through the controller rather than directly, so we will contact Garnet ourselves to verify it before relying on it.",
                  "The reply reached us through the controller, so the balance is treated as a misstatement.",
                  "The reply reached us through the controller, who reviewed it first, which makes it more reliable than a direct reply.",
                ],
                answer: 0,
                why: "A reply that passes through the client could have been intercepted or altered, which makes it less reliable. Before relying on it the auditor verifies its source and contents directly with the customer.",
              },
            ],
            [
              "Harlow Design, $67,000. ",
              {
                id: "harlow",
                original:
                  "At the controller's request no confirmation was sent, and no other work on this balance is planned.",
                alternatives: [
                  "Management asked us not to confirm this balance; we will consider whether its reason is valid, seek evidence that supports it, and perform alternative procedures on the balance.",
                  "Management asked us not to confirm this balance, which limits the scope of the audit and requires a disclaimer of opinion.",
                  "Management asked us not to confirm this balance, so a customer of similar size was confirmed in its place and no other work is needed.",
                ],
                answer: 0,
                why: "When management will not allow a confirmation, the auditor asks why, looks for evidence that the reason is valid and reasonable, considers what the refusal says about the risk of material misstatement, including fraud, and performs alternative procedures. A report modification comes into question only if those cannot be done.",
              },
            ],
          ],
        },
        {
          kind: "p",
          parts: [
            "Taken with the follow-up work described above, the confirmations provide evidence about the existence of the receivables tested. ",
            {
              id: "collectibility",
              original:
                "Because customers have confirmed what they owe, the replies also show that the balances will be collected, and no further testing of the allowance for credit losses is needed.",
              alternatives: [
                "Because customers have confirmed what they owe, the allowance for credit losses needs to cover only the balances that drew no reply.",
                "The replies also establish that every receivable was recorded, so no further testing of completeness is needed.",
              ],
              answer: "delete",
              why: "A customer that agrees it owes an amount has said nothing about whether it can pay, and confirming recorded balances says little about unrecorded ones. Confirmations do not support valuation or completeness, so the sentence should go and neither alternative can take its place.",
            },
          ],
        },
      ],
    },
  ],
};

/* ---- Testlet 4 ---------------------------------------------------------- */

const CONCLUSIONS = ["Investigate further", "No further investigation needed"];

const conclusion = (investigate: boolean, why: string): GridCell => ({
  kind: "options",
  options: CONCLUSIONS,
  answer: investigate ? 0 : 1,
  why,
});

const analyticalProcedures: TbsQuestion = {
  kind: "tbs",
  id: "aud-tbs-analytical-procedures",
  exhibits: [
    {
      id: "recorded-amounts",
      title: "Recorded Amounts",
      blocks: [
        {
          kind: "p",
          text: "**Meridian Fitness Clubs Inc.**\n**Selected income statement accounts**",
        },
        {
          kind: "table",
          widths: [null, 190, 190],
          align: ["left", "right", "right"],
          head: [["Account", "Year 5 (unaudited)", "Year 4 (audited)"]],
          rows: [
            ["Membership revenue", "$5,601,000", "$5,214,000"],
            ["Interest expense", "156,000", "149,500"],
            ["Salaries expense", "1,912,000", "1,850,000"],
            ["Depreciation expense", "510,000", "450,000"],
            ["Rent expense", "798,000", "756,000"],
          ],
        },
      ],
    },
    {
      id: "planning-data",
      title: "Data for Expectations",
      blocks: [
        {
          kind: "p",
          text: "**Meridian Fitness Clubs Inc.**\n**Data gathered for substantive analytical procedures, year 5**",
        },
        {
          kind: "p",
          text: "The engagement team will investigate any difference of more than $25,000 between its expectation and the recorded amount.",
        },
        {
          kind: "table",
          widths: [170, null],
          head: [["Account", "Data"]],
          rows: [
            [
              "Membership revenue",
              "Membership records, which were tested and found reliable, show an average of 8,400 active members during year 5. Dues were $55 per member per month throughout the year.",
            ],
            [
              "Interest expense",
              "The term loan carries a fixed annual rate of 6.5%. Its principal was $2,400,000 until a scheduled repayment of $400,000 on June 30, year 5, and $2,000,000 for the rest of the year.",
            ],
            [
              "Salaries expense",
              "The number and mix of staff did not change from year 4. A 4% raise for all staff took effect on April 1, year 5.",
            ],
            [
              "Depreciation expense",
              "Equipment costing $3,600,000 was in service for all of year 5. Equipment costing $480,000 was placed in service on October 1, year 5. All equipment is depreciated straight-line over 8 years with no salvage value, and none of it is fully depreciated.",
            ],
            [
              "Rent expense",
              "The clubs occupied 42,000 square feet at $18 per square foot per year for all of year 5. A studio of 6,000 square feet was added on September 1, year 5, at $21 per square foot per year.",
            ],
          ],
        },
      ],
    },
  ],
  directions: SCROLL,
  body: [
    {
      kind: "p",
      text: "Your firm is auditing the financial statements of Meridian Fitness Clubs Inc., a nonissuer, for the year ended December 31, year 5. The engagement team is performing substantive analytical procedures on five income statement accounts.",
    },
    {
      kind: "p",
      text: "Using the information in the exhibits above, complete the table below for each account in column A:",
    },
    {
      kind: "ul",
      items: [
        "In column B, enter the engagement team's expectation of the year 5 amount.",
        "In column C, enter the difference between the expectation and the recorded amount. Enter every amount as a positive whole number. If there is no difference, enter a zero.",
        "In column D, select the conclusion that the engagement team should reach about the difference.",
      ],
    },
    {
      kind: "grid",
      id: "expectations",
      widths: [230, 150, 150, 300],
      rows: [
        [head("Account"), head("Expectation ($)"), head("Difference ($)"), head("Conclusion")],
        [
          cell("Membership revenue"),
          amount(5544000, "8,400 members × $55 × 12 months = $5,544,000."),
          amount(57000, "$5,601,000 recorded − $5,544,000 expected = $57,000."),
          conclusion(
            true,
            "The difference of $57,000 is more than the $25,000 threshold, so the team inquires of management and obtains evidence that explains it.",
          ),
        ],
        [
          cell("Interest expense"),
          amount(
            143000,
            "$2,400,000 × 6.5% × 6/12 = $78,000 for the first half of the year, and $2,000,000 × 6.5% × 6/12 = $65,000 for the second: $143,000.",
          ),
          amount(13000, "$156,000 recorded − $143,000 expected = $13,000."),
          conclusion(false, "The difference of $13,000 is within the $25,000 threshold."),
        ],
        [
          cell("Salaries expense"),
          amount(
            1905500,
            "Three months at the year 4 rate, $1,850,000 × 3/12 = $462,500, and nine months with the raise, $1,850,000 × 1.04 × 9/12 = $1,443,000: $1,905,500.",
          ),
          amount(6500, "$1,912,000 recorded − $1,905,500 expected = $6,500."),
          conclusion(false, "The difference of $6,500 is within the $25,000 threshold."),
        ],
        [
          cell("Depreciation expense"),
          amount(
            465000,
            "$3,600,000 ÷ 8 = $450,000 on the equipment held all year, and $480,000 ÷ 8 × 3/12 = $15,000 on the October addition: $465,000.",
          ),
          amount(45000, "$510,000 recorded − $465,000 expected = $45,000."),
          conclusion(
            true,
            "The difference of $45,000 is more than the $25,000 threshold. Depreciation on the addition may, for instance, have been taken for a full year.",
          ),
        ],
        [
          cell("Rent expense"),
          amount(
            798000,
            "42,000 square feet × $18 = $756,000, and 6,000 square feet × $21 × 4/12 = $42,000 for the studio: $798,000.",
          ),
          amount(0, "$798,000 recorded − $798,000 expected = $0."),
          conclusion(false, "The recorded amount agrees with the expectation."),
        ],
      ],
    },
  ],
};

const cashCutoff: TbsQuestion = {
  kind: "tbs",
  id: "aud-tbs-cash-cutoff",
  exhibits: [
    {
      id: "cash-data",
      title: "Cash Workpaper Data",
      blocks: [
        { kind: "p", text: "**Juniper Lane Foods Inc.**\n**Cash, December 31, year 2**" },
        {
          kind: "table",
          widths: [null, 170, 170],
          align: ["left", "right", "right"],
          head: [["", "Operating account", "Payroll account"]],
          rows: [
            ["Balance per bank statement, December 31, year 2", "$214,600", "$38,900"],
            ["Balance per general ledger, December 31, year 2", "197,150", "31,480"],
          ],
        },
        { kind: "p", text: "**Operating account**" },
        {
          kind: "ul",
          items: [
            "Receipts of $18,400 were entered in the cash receipts journal on December 31, year 2. The bank credited the deposit on January 2, year 3.",
            "Receipts of $9,900 were entered in the cash receipts journal on January 2, year 3. The bank credited the deposit on January 3, year 3.",
            "The December bank statement shows three items that Juniper Lane has not recorded: a service charge of $150; a customer's check for $2,300 returned for insufficient funds on December 30; and a customer's note collected by the bank on December 31, $5,000 of principal and $50 of interest.",
            "Checks that had not cleared the bank by December 31, year 2, and check no. 4421:",
          ],
        },
        {
          kind: "table",
          widths: [110, null, 130, 220],
          align: ["left", "left", "right", "left"],
          head: [["Check no.", "Date written", "Amount", "Cleared per cutoff statement"]],
          rows: [
            ["4398", "December 18, year 2", "$9,250", "January 4, year 3"],
            ["4411", "December 27, year 2", "12,700", "January 5, year 3"],
            ["4417", "December 30, year 2", "6,300", "January 9, year 3"],
            ["4420", "December 31, year 2", "5,000", "Not cleared by January 15, year 3"],
            ["4421", "January 2, year 3", "4,100", "January 6, year 3"],
          ],
        },
        { kind: "p", text: "**Payroll account**" },
        {
          kind: "ul",
          items: [
            "The account is funded by transfers from the operating account. The last transfer of the year, on December 30, was credited by the bank the same day. There were no other deposits in December or in the first half of January.",
            "Three December payroll checks had not cleared the bank by December 31, year 2: no. P-2207 for $2,640, no. P-2211 for $3,115 and no. P-2214 for $1,865. All three cleared in the first week of January.",
            "The December bank statement shows a payroll processing fee of $200, charged on December 31, that Juniper Lane has not recorded.",
          ],
        },
      ],
    },
  ],
  directions: SCROLL,
  body: [
    {
      kind: "p",
      text: "Your firm is auditing the financial statements of Juniper Lane Foods Inc., a nonissuer, for the year ended December 31, year 2. Juniper Lane has not yet prepared its year-end bank reconciliations. You have the December bank statements and, received directly from the bank, cutoff statements for January 1 through January 15, year 3.",
    },
    {
      kind: "p",
      text: "Using the information in the exhibit above, complete the table below for each of Juniper Lane's two bank accounts. Enter whole numbers.",
    },
    {
      kind: "ul",
      items: [
        "In rows 2 through 4, enter positive amounts. If an amount is zero, enter a zero.",
        "In row 5, enter an adjustment that reduces the general ledger balance as a negative number, using a leading minus sign.",
      ],
    },
    {
      kind: "grid",
      id: "cash",
      widths: [420, 200, 200],
      rows: [
        [head("December 31, year 2"), head("Operating account ($)"), head("Payroll account ($)")],
        [
          cell("Deposits in transit"),
          amount(
            18400,
            "Operating account: the $18,400 recorded on December 31 reached the bank on January 2. The $9,900 is a January receipt and was not in transit at year end.",
          ),
          amount(
            0,
            "Payroll account: the only deposit, the December 30 transfer, was credited by the bank the same day.",
          ),
        ],
        [
          cell("Outstanding checks"),
          amount(
            33250,
            "Operating account: $9,250 + $12,700 + $6,300 + $5,000 = $33,250. Check no. 4420 is outstanding even though it has still not cleared; no. 4421 was written in January.",
          ),
          amount(7620, "Payroll account: $2,640 + $3,115 + $1,865 = $7,620."),
        ],
        [
          cell("Adjusted cash balance"),
          amount(
            199750,
            "Operating account: $214,600 per bank + $18,400 in transit − $33,250 outstanding = $199,750.",
          ),
          amount(31280, "Payroll account: $38,900 per bank − $7,620 outstanding = $31,280."),
        ],
        [
          cell("Net adjustment needed to the general ledger cash balance"),
          amount(
            2600,
            "Operating account: + $5,050 note and interest collected − $150 service charge − $2,300 returned check = + $2,600, which takes the ledger from $197,150 to $199,750.",
          ),
          amount(
            -200,
            "Payroll account: the unrecorded $200 fee reduces the ledger from $31,480 to $31,280.",
          ),
        ],
      ],
    },
  ],
};

/* ---- Testlet 5 ---------------------------------------------------------- */

const ACCOUNTS = [
  "Accounts payable",
  "Accounts receivable",
  "Allowance for credit losses",
  "Cash",
  "Cost of goods sold",
  "Inventory",
  "Prepaid expenses",
  "Professional fees expense",
  "Retained earnings",
  "Sales revenue",
];

const proposedAdjustments: TbsQuestion = {
  kind: "tbs",
  id: "aud-tbs-proposed-adjustments",
  exhibits: [],
  directions: SCROLL,
  body: [
    {
      kind: "p",
      text: "Your firm is auditing the financial statements of Halvorsen Tool & Die Inc., a nonissuer, for the year ended December 31, year 4. Halvorsen keeps perpetual inventory records. The books for year 4 have not been closed, and the engagement team has identified the three matters described below.",
    },
    {
      kind: "p",
      text: "For each matter, prepare the adjusting journal entry, if any, that the engagement team should propose so that the December 31, year 4, financial statements are fairly stated. Ignore income taxes.",
    },
    {
      kind: "ul",
      items: [
        "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
        "Enter whole numbers.",
        "If no entry should be proposed, check the No Entry Required box above the table.",
      ],
    },
    {
      kind: "p",
      text: "**1.** On December 30, year 4, Halvorsen shipped goods to a customer under terms FOB destination and recorded the $48,000 sale on account, and the $31,000 cost of the goods sold, that day. The goods were delivered on January 4, year 5.",
    },
    {
      kind: "journal",
      id: "sale-in-transit",
      accounts: ACCOUNTS,
      lines: 6,
      answer: [
        { account: "Sales revenue", debit: 48000 },
        { account: "Inventory", debit: 31000 },
        { account: "Accounts receivable", credit: 48000 },
        { account: "Cost of goods sold", credit: 31000 },
      ],
      why: [
        "Under FOB destination the goods are the seller's until they are delivered, so at December 31 the customer did not yet control them and the sale belongs to year 5.",
        "The entry reverses the sale and the receivable, $48,000, and returns the goods to inventory at cost, $31,000, by reversing the cost of goods sold.",
      ],
    },
    {
      kind: "p",
      text: "**2.** On December 28, year 4, a supplier shipped raw materials costing $22,400 to Halvorsen under terms FOB destination. The materials arrived on January 3, year 5. Halvorsen recorded no purchase or payable for them in year 4 and did not count them at year end.",
    },
    {
      kind: "journal",
      id: "purchase-in-transit",
      accounts: ACCOUNTS,
      lines: 6,
      answer: "none",
      why: [
        "Under FOB destination the materials were the supplier's until they arrived on January 3, year 5. Halvorsen was right to record nothing in year 4: neither the inventory nor the payable was its own at December 31.",
      ],
    },
    {
      kind: "p",
      text: "**3.** A law firm's invoice for $14,500, dated January 10, year 5, is for services performed in December, year 4. Halvorsen recorded the invoice when it paid it on January 25, year 5, and recorded nothing for it in year 4.",
    },
    {
      kind: "journal",
      id: "legal-fees",
      accounts: ACCOUNTS,
      lines: 6,
      answer: [
        { account: "Professional fees expense", debit: 14500 },
        { account: "Accounts payable", credit: 14500 },
      ],
      why: [
        "The services were received in December, so the expense and the obligation to pay for them belong to year 4, whenever the invoice was dated or paid.",
        "Searching payments made after year end for liabilities that existed at the balance sheet date is how unrecorded liabilities like this one are usually found.",
      ],
    },
  ],
};

const misstatementEffects: TbsQuestion = {
  kind: "tbs",
  id: "aud-tbs-misstatement-effects",
  exhibits: [],
  directions: SCROLL,
  body: [
    {
      kind: "p",
      text: "During the audit of the financial statements of Tolliver Garden Supply Co., a nonissuer, for the year ended December 31, year 6, the engagement team identified the five matters in column A of the table below. Tolliver adjusts its inventory records to its physical count at year end. None of the matters has been corrected, and each is independent of the others.",
    },
    {
      kind: "p",
      text: "For each matter, enter in column B the amount by which it misstates Tolliver's income before income taxes for year 6. Enter whole numbers.",
    },
    {
      kind: "ul",
      items: [
        "Enter an overstatement of income as a positive number.",
        "Enter an understatement of income as a negative number, using a leading minus sign.",
        "If the matter does not misstate income, enter a zero.",
      ],
    },
    {
      kind: "grid",
      id: "effects",
      widths: [610, 200],
      rows: [
        [head("Matter"), head("Effect on year 6 income before income taxes ($)")],
        [
          cell(
            "Goods costing $27,000 that Tolliver holds on consignment for a supplier were included in the year-end physical count and in ending inventory. Tolliver recorded no purchase for them.",
          ),
          amount(
            27000,
            "Ending inventory is overstated by $27,000, which understates cost of goods sold and overstates income by the same amount.",
          ),
        ],
        [
          cell(
            "On October 1, year 6, Tolliver paid $18,000 for a one-year insurance policy that began that day and charged the whole amount to insurance expense.",
          ),
          amount(
            -13500,
            "Only three months, $18,000 × 3/12 = $4,500, belong to year 6. Expense is overstated by the $13,500 that should be prepaid, so income is understated by $13,500.",
          ),
        ],
        [
          cell(
            "On July 1, year 6, Tolliver bought delivery equipment for $120,000 and charged the whole amount to repairs expense. The equipment has a five-year life and no salvage value, and Tolliver depreciates equipment straight-line.",
          ),
          amount(
            -108000,
            "Year 6 should bear half a year of depreciation, $120,000 ÷ 5 × 6/12 = $12,000, and not $120,000. Expense is overstated, and income understated, by $108,000.",
          ),
        ],
        [
          cell(
            "A check for $9,600 from one customer, received and deposited on December 31, year 6, was posted to another customer's account in the accounts receivable subsidiary ledger.",
          ),
          amount(
            0,
            "Cash and total accounts receivable are right; only the split between two customers is wrong. Income is not affected.",
          ),
        ],
        [
          cell(
            "On December 31, year 6, Tolliver recorded a $64,000 sale on account of goods that cost $40,000. The goods were shipped FOB shipping point on January 2, year 7. Because they had been set aside for the customer, they were left out of the year-end physical count.",
          ),
          amount(
            24000,
            "The sale belongs to year 7, so revenue is overstated by $64,000. Leaving the goods out of the count understates ending inventory, and overstates cost of goods sold, by $40,000. Income is overstated by the $24,000 gross profit.",
          ),
        ],
      ],
    },
  ],
};

/** The simulation testlets of the sample test, two simulations in each. */
export const audSimulationTestlets: TbsQuestion[][] = [
  [inventoryAssertions, confirmationMemo],
  [analyticalProcedures, cashCutoff],
  [proposedAdjustments, misstatementEffects],
];
