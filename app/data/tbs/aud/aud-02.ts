import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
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
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-AUD-00011: revenue cycle risks, controls and assertions ---------- */

const REVENUE_CONTROLS = [
  "RC-1 Price master",
  "RC-2 Credit limit hold",
  "RC-3 Invoicing from shipment confirmation",
  "RC-4 Unbilled shipments review",
  "RC-5 Lockbox cash application",
  "RC-6 Receivables reconciliation",
  "No control in the narrative addresses this risk",
];
const revenueControl = picker(REVENUE_CONTROLS);

const ASSERTIONS = [
  "Occurrence",
  "Existence",
  "Completeness",
  "Accuracy",
  "Accuracy, valuation and allocation",
  "Cutoff",
  "Classification",
  "Rights and obligations",
];
const assertion = picker(ASSERTIONS);

/* ---- TBS-AUD-00012: purchasing and disbursements design ------------------- */

const DESIGN_CONCLUSIONS = [
  "Effectively designed and placed in operation",
  "Design deficiency",
  "Effectively designed, but not placed in operation",
];
const designConclusion = picker(DESIGN_CONCLUSIONS);

const DESIGN_REASONS = [
  "Addresses its risk for every transaction and is in use",
  "Does not reach all the transactions exposed to the risk",
  "Not precise enough to detect a material misstatement",
  "Performed by someone with incompatible duties",
  "Exceptions it finds are not investigated or resolved",
  "Relies on a report not shown to be complete and accurate",
  "Designed adequately, but not being performed",
];
const designReason = picker(DESIGN_REASONS);

/* ---- TBS-AUD-00013: evaluating control deficiencies ----------------------- */

const SEVERITY = ["Deficiency", "Significant deficiency", "Material weakness"];
const severity = picker(SEVERITY);

const DESIGN_OR_OPERATION = ["Deficiency in design", "Deficiency in operation"];
const designOrOperation = picker(DESIGN_OR_OPERATION);

/* ---- TBS-AUD-00015 and 00016: materiality ------------------------------- */

const BENCHMARKS = [
  "Income before income taxes",
  "Total revenue",
  "Total assets",
  "Total equity",
  "Total expenses",
];
const benchmark = picker(BENCHMARKS);

const AMOUNTS_USED = [
  "Overall materiality",
  "Performance materiality",
  "Materiality for related party transactions",
  "Clearly trivial amount",
  "Tolerable misstatement",
];
const amountUsed = picker(AMOUNTS_USED);

/* ---- TBS-AUD-00017: fraud risk factors ---------------------------------- */

const TRIANGLE = [
  "Incentive or pressure",
  "Opportunity",
  "Attitude or rationalization",
  "Not a fraud risk factor",
];
const triangle = picker(TRIANGLE);

const FRAUD_RESPONSES = [
  "Confirm with customers the terms of December sales, including any rights of return or side agreements",
  "Confirm receivable balances as of September 30, Year 2, and roll them forward to year end with analytical procedures",
  "Select journal entries posted by the CFO, particularly near year end, and examine their support",
  "Ask the CFO whether any unusual entries were recorded during the year",
  "Observe the year-end count at the Tulsa plant, without announcing the visit in advance",
  "Match the addresses and bank accounts in the vendor master file with those in the employee master file",
  "Compare the current ratio at December 31 with the covenant and with the industry average",
];
const fraudResponse = picker(FRAUD_RESPONSES);

/* ---- TBS-AUD-00020: related parties and estimates ------------------------- */

const RELATED_PARTY = [
  "Related party that management identified",
  "Related party, or an indicator of one, that management did not identify",
  "Not a related party",
];
const relatedParty = picker(RELATED_PARTY);

const RISK_FACTORS = [
  "Estimation uncertainty",
  "Complexity",
  "Subjectivity",
  "Susceptibility to management bias",
  "None stands out: lower inherent risk",
];
const riskFactor = picker(RISK_FACTORS);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-AUD-00011",
    title: "Revenue cycle: matching risks to controls and assertions",
    blueprint: "II-C-3",
    skill: "Analysis",
    reference: "/aud/internal-control/controls-in-business-processes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "narrative",
        "Revenue Process Narrative",
        p("**Fernhallow Instruments Inc.**\n**Order-to-cash process narrative**\nPrepared by the controller, updated September, Year 2"),
        ol(
          "**Order entry.** Customer service clerks enter distributors' orders in the ERP system. The ERP prices each order line from the price master file, and clerks cannot override a price. Only the pricing manager can change the price master, and the CFO reviews a monthly log of the changes. **(RC-1)**",
          "**Credit approval.** The credit manager sets each distributor's credit limit from its financial statements and credit reports; customer service clerks cannot change limits. The ERP places on hold any order that would take a distributor's balance above its limit, and only the credit manager can release a held order. **(RC-2)**",
          "**Shipping and billing.** The warehouse picks goods only from an ERP pick ticket for an approved order. When the shipping clerk confirms a shipment in the ERP, the ERP creates the invoice automatically at the quantities shipped and the order prices, dates it with the shipment date, and posts it to sales and accounts receivable. Invoices cannot be created in any other way. **(RC-3)**",
          "**Unbilled shipments.** The warehouse management system numbers every bill of lading. Each morning the billing supervisor reviews an ERP exception report of bills of lading with no matching invoice, resolves each item, and initials the report. **(RC-4)**",
          "**Returns and credits.** Customer service clerks issue credit memos in the ERP for returned goods and for pricing disputes. A credit memo posts to sales returns and allowances and to accounts receivable as soon as the clerk saves it. The receiving dock keeps a log of returned goods, which is filed in the warehouse. Fernhallow does not send statements to its distributors.",
          "**Cash receipts.** Distributors pay to a bank lockbox. The ERP applies each payment to open invoices from the bank's remittance file, and the cash application clerk investigates unapplied amounts daily. **(RC-5)**",
          "**Month-end close.** A staff accountant reconciles the accounts receivable subledger to the general ledger control account each month, and the controller reviews and signs the reconciliation. **(RC-6)**",
        ),
      ),
      exhibit(
        "planning",
        "Planning Notes",
        p("**Fernhallow Instruments Inc.**\n**Revenue and receivables: planning notes, Year 2 audit**"),
        ul(
          "Fernhallow manufactures laboratory balances and scales and sells them on credit to about 410 distributors, on terms FOB shipping point.",
          "Forecast revenue for Year 2 is $84,000,000. Overall materiality is $600,000.",
          "Revenue (occurrence, completeness, accuracy, cutoff) and accounts receivable (existence, valuation) are significant. The presumed fraud risk in revenue recognition relates to occurrence and cutoff.",
          "The ERP was installed in Year 1. The engagement team will test its general IT controls this year.",
          "A line of moisture analyzers was launched in June, Year 2. Early sales are about 3% of revenue.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Fernhallow Instruments Inc., a nonissuer, for the year ending December 31, Year 2. You are building the risk and control matrix for the revenue process from the controller's narrative.",
      ),
      p(
        "For each risk in column A, select in column B the control in Fernhallow's narrative that addresses the risk most directly, or indicate that no control in the narrative addresses it. In column C, select the assertion most directly at risk for the account named in column A. " +
          ANY_TIMES,
      ),
      grid("revenue-matrix", [380, 250, 190], [
        [head("What could go wrong"), head("Control"), head("Assertion")],
        [
          cell("Sales are billed at prices other than Fernhallow's authorized prices"),
          revenueControl(
            "RC-1 Price master",
            "RC-1 prices every order line from the price master, which clerks cannot override and only the pricing manager can change. The receivables reconciliation (RC-6) would not notice a wrong price, because the subledger and the ledger would agree on the wrong amount.",
          ),
          assertion(
            "Accuracy",
            "A sale that happened but was billed at the wrong price is recorded at the wrong amount, which is the accuracy of sales. The sale did occur, so occurrence is not the assertion at risk.",
          ),
        ],
        [
          cell(
            "Goods are shipped on account to distributors whose balances already exceed their approved credit limits, so accounts receivable include amounts that may not be collected",
          ),
          revenueControl(
            "RC-2 Credit limit hold",
            "RC-2 holds any order that would take a distributor over its limit until the credit manager, who sets the limits, releases it. It stops the shipment before the receivable arises. Cash application and the reconciliation work only after the sale is recorded and do not compare balances with limits.",
          ),
          assertion(
            "Accuracy, valuation and allocation",
            "Sales to customers that may not pay affect whether receivables are stated at the amount expected to be collected, which is the valuation of the receivable balance and of the allowance for credit losses.",
          ),
        ],
        [
          cell("Sales revenue is recorded for goods that were never shipped"),
          revenueControl(
            "RC-3 Invoicing from shipment confirmation",
            "RC-3 creates an invoice only when a shipment is confirmed in the ERP, and invoices cannot be created in any other way, so no sale reaches the ledger without a shipment behind it.",
          ),
          assertion(
            "Occurrence",
            "A recorded sale with no shipment behind it is a transaction that did not happen, which is occurrence.",
          ),
        ],
        [
          cell("Goods leave the warehouse, but no sale is recorded"),
          revenueControl(
            "RC-4 Unbilled shipments review",
            "RC-4 compares every numbered bill of lading with the invoices and follows up each one left unmatched, so a shipment that never reached billing is found. RC-6 cannot find it: an unbilled sale is in neither the subledger nor the general ledger, so the two still agree.",
          ),
          assertion(
            "Completeness",
            "A shipment that should have been recorded as a sale, but was not, is a failure of completeness.",
          ),
        ],
        [
          cell("Goods shipped on January 2, Year 3, are recorded as sales of Year 2"),
          revenueControl(
            "RC-3 Invoicing from shipment confirmation",
            "RC-3 dates each invoice with the shipment date recorded in the ERP, so a January shipment cannot be invoiced and recorded in December. RC-4 looks for shipments that were not billed, not for bills in the wrong period.",
          ),
          assertion(
            "Cutoff",
            "Recording a real sale in the wrong period is cutoff. With terms FOB shipping point, the sale belongs to the period in which the goods ship.",
          ),
        ],
        [
          cell("Sales returns and allowances include credits for goods that distributors never returned"),
          revenueControl(
            "No control in the narrative addresses this risk",
            "Credit memos post as soon as a clerk saves them, with no approval, no comparison with the dock's log of returns, and no customer statements that would let a distributor question its balance. None of RC-1 to RC-6 touches credit memos, so the matrix should record that no control addresses this risk, which is itself a finding.",
          ),
          assertion(
            "Occurrence",
            "A credit memo for a return that never happened records a transaction that did not occur, which is the occurrence of sales returns and allowances.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-AUD-00012",
    title: "Purchasing and cash disbursements: identifying design deficiencies",
    blueprint: "II-C-3",
    skill: "Evaluation",
    reference: "/aud/internal-control/controls-in-business-processes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "narrative",
        "Disbursements Narrative",
        p("**Larchmere Restaurant Supply Inc.**\n**Purchasing and cash disbursements: key controls**\nPrepared by the controller"),
        table(
          ["Ref", "Control as documented by management"],
          [
            [
              "P-1",
              "Only the two members of the vendor master team in accounting, who cannot enter invoices or release payments, can add vendors or change vendors' bank details. Before a bank change takes effect, one team member calls the vendor at the phone number in its original setup file and records the call in the ERP, and the other approves the change.",
            ],
            [
              "P-2",
              "The ERP matches each invoice with the purchase order and the receiving record before the invoice can be scheduled for payment, and blocks any invoice whose quantities or prices differ by more than 2%.",
            ],
            [
              "P-3",
              "Each month the controller compares purchases by department with budget and investigates every variance over $400,000. Management's risk and control matrix lists this review as the control that detects invoices recorded at incorrect amounts.",
            ],
            [
              "P-4",
              "Each month an accounts payable clerk who neither enters invoices nor processes payments compares the statements of the 25 largest vendors with the payables subledger and lists the differences on a form that goes to the accounts payable supervisor.",
            ],
            [
              "P-5",
              "Each month the treasury analyst reconciles the disbursement bank account to the general ledger.",
            ],
            [
              "P-6",
              "Each week the treasury analyst prepares a payment proposal of the invoices due and transmits the payment file to the bank. Before the analyst releases the file, the treasurer compares the proposal with the payables aging and records approval in the ERP.",
            ],
          ],
          { widths: [60, null] },
        ),
      ),
      exhibit(
        "walkthrough",
        "Walkthrough Notes",
        p("**Larchmere Restaurant Supply Inc.**\n**Walkthrough of purchasing and cash disbursements, November 10-14, Year 2**\nPrepared by the audit senior"),
        table(
          ["Ref", "Procedures and results"],
          [
            [
              "P-1",
              "Inspected the ERP role listing: only the two vendor master team members can edit vendor records, and neither can enter invoices or release payments. Inspected the most recent bank change (vendor V-2291, October 14): the callback note cites the phone number in the setup file, and the second member's approval precedes the effective date. Observed a test change by the team remain inactive until approved.",
            ],
            [
              "P-2",
              "Traced invoice 88412 to its purchase order and receiving record; the ERP matched all three before scheduling payment. Learned that invoices entered without a purchase order number (non-PO invoices) bypass the match: the ERP schedules them for payment as soon as an accounts payable clerk enters them, and no one approves them. Non-PO invoices for January through October: 1,870 invoices totaling $5,940,000.",
            ],
            [
              "P-3",
              "Inspected the controller's October review, initialed and dated November 6: three variances over $400,000 were each investigated and explained.",
            ],
            [
              "P-4",
              "Inspected the September and October forms: six differences totaling $97,600 and nine totaling $184,300. At October 31 the 25 vendors' balances made up $3,230,000 of the $3,400,000 accounts payable balance. The supervisor files the forms. Larchmere's procedures do not assign anyone to investigate the differences, and none of these was investigated.",
            ],
            [
              "P-5",
              "Inspected the October bank reconciliation, prepared by the treasury analyst. The same analyst prepares the weekly payment proposals and transmits the payment files. The reconciliation is filed without review.",
            ],
            [
              "P-6",
              "The ERP approval log shows the treasurer's last approval on June 26, Year 2. The treasurer resigned at the end of June, and the position is still vacant. Since then the analyst has released 18 weekly payment runs without anyone's approval. The controller said that approvals will resume once a new treasurer is hired.",
            ],
          ],
          { widths: [60, null] },
        ),
      ),
      exhibit(
        "planning",
        "Planning Data",
        p("**Larchmere Restaurant Supply Inc.**\n**Planning data, Year 2 audit**"),
        ul(
          "Larchmere distributes commercial kitchen equipment and supplies to restaurants and hotels.",
          "Overall materiality for Year 2 is $250,000. Purchases for Year 2 are forecast at $38,400,000.",
          "Relevant assertions for purchases and payables include occurrence, completeness, accuracy and cutoff; cash disbursements carry a risk of misappropriation.",
          "Larchmere moved its main warehouse in March, Year 2. Receiving procedures did not change.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Larchmere Restaurant Supply Inc., a nonissuer, for the year ending December 31, Year 2. The engagement team has walked through the purchasing and cash disbursements process to evaluate the design and implementation of the controls management has documented.",
      ),
      p(
        "Using the information in the exhibits, evaluate each control in column A. In column B, select the conclusion on its design and implementation. In column C, select the reason that best supports that conclusion. " +
          ANY_TIMES,
      ),
      grid("disbursement-controls", [150, 330, 340], [
        [head("Control"), head("Conclusion"), head("Reason")],
        [
          cell("P-1 Vendor bank changes"),
          designConclusion(
            "Effectively designed and placed in operation",
            "Only people with no invoice or payment duties can change bank details, the callback uses contact details from setup rather than from the request, and a second person approves before the change takes effect. The walkthrough saw it work on a current change and saw a pending change stay inactive, so it is designed effectively and implemented.",
          ),
          designReason(
            "Addresses its risk for every transaction and is in use",
            "Every bank change passes through the same restricted, verified and approved workflow, and the walkthrough evidence shows the workflow is in use. Whether it operated all year is a question for tests of operating effectiveness, not for this conclusion.",
          ),
        ],
        [
          cell("P-2 Three-way match"),
          designConclusion(
            "Design deficiency",
            "The match works for invoices that carry a purchase order, but non-PO invoices skip it and are paid with no approval. A control that would leave a whole class of invoices unchecked even when it operates exactly as designed is not effectively designed.",
          ),
          designReason(
            "Does not reach all the transactions exposed to the risk",
            "Non-PO invoices totaled $5,940,000 for ten months, about 24 times materiality ($5,940,000 ÷ $250,000 = 23.8). The gap is one of coverage: the match is precise where it applies but does not apply to these invoices.",
          ),
        ],
        [
          cell("P-3 Budget review"),
          designConclusion(
            "Design deficiency",
            "The review is performed, so it is in operation, but as designed it would not reliably find a misstatement that matters. Implementing a control whose design falls short does not cure the design.",
          ),
          designReason(
            "Not precise enough to detect a material misstatement",
            "The review investigates only variances over $400,000, more than materiality of $250,000, and compares totals with a budget rather than examining invoices. An invoice error of $300,000 could pass without investigation.",
          ),
        ],
        [
          cell("P-4 Vendor statement comparison"),
          designConclusion(
            "Design deficiency",
            "The comparison identifies differences, but the documented procedure stops there. A detective control has to lead to correction, and nothing in this design calls for the differences to be investigated.",
          ),
          designReason(
            "Exceptions it finds are not investigated or resolved",
            "The supervisor files the forms, and Larchmere's procedures assign no one to follow up; October alone listed nine differences totaling $184,300. The fault is in follow-up, not in coverage (the 25 vendors hold $3,230,000 ÷ $3,400,000 = 95% of payables, and the other $170,000 is below materiality) or in who prepares the comparison.",
          ),
        ],
        [
          cell("P-5 Bank reconciliation"),
          designConclusion(
            "Design deficiency",
            "The reconciliation is prepared, so it is in use, but its design gives it to the person whose payments it is meant to check, with no review.",
          ),
          designReason(
            "Performed by someone with incompatible duties",
            "The treasury analyst prepares payment proposals and transmits payment files, then reconciles the account those payments clear through. Someone who could make an improper payment could also conceal it in the reconciliation, so the performer is not independent of the work checked.",
          ),
        ],
        [
          cell("P-6 Payment run approval"),
          designConclusion(
            "Effectively designed, but not placed in operation",
            "Approval of each payment run by the treasurer, against the aging and before release, is a sound design. It has not operated since June 26, when the treasurer left, so the control is not in use: a deficiency in operation rather than in design.",
          ),
          designReason(
            "Designed adequately, but not being performed",
            "The documented design would prevent unauthorized payment runs if it operated. The 18 weekly runs released since the treasurer left, with no approval, show that it is not being performed.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-AUD-00013",
    title: "Control deficiencies: deficiency, significant deficiency or material weakness",
    blueprint: "III-F",
    skill: "Analysis",
    reference: "/aud/completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "guidance",
        "Firm Guidance on Deficiencies",
        p("**Firm audit methodology (excerpt)**\n**Classifying control deficiencies in an audit of a nonissuer (AU-C 265)**"),
        p(
          "A **deficiency** exists when the design or operation of a control does not allow management or employees, in the normal course of performing their functions, to prevent, or detect and correct, misstatements on a timely basis. It is a deficiency in **design** when a control needed to meet the control objective is missing, or an existing control would not meet the objective even if it operated as designed. It is a deficiency in **operation** when a properly designed control does not operate as designed, or the person performing it lacks the authority or competence to perform it effectively.",
        ),
        p(
          "AU-C 265 defines a **material weakness** by likelihood (a reasonable possibility) and magnitude (a material misstatement), and leaves to the auditor's judgment whether a lesser deficiency is important enough to merit the attention of those charged with governance (a **significant deficiency**). The firm applies those definitions to each deficiency, and each combination of deficiencies, as follows:",
        ),
        ol(
          "**Likelihood.** Is there a reasonable possibility that the deficiency will result in a misstatement of the financial statements? Take into account compensating controls that the engagement team has tested and found effective at a level of precision that would prevent, or detect and correct, the misstatement. If a misstatement is not reasonably possible, classify the matter as a deficiency.",
          "**Magnitude.** Estimate the largest misstatement that could reasonably result, from the amounts exposed to the deficiency (the account balance, or the transactions processed through the control during the year), and not only from the misstatements found. If it could be material, the deficiency is a **material weakness**.",
          "**Significant deficiency.** If a misstatement is reasonably possible but could not be material, the firm classifies the deficiency as a **significant deficiency** when the potential misstatement exceeds the clearly trivial amount, and otherwise as a deficiency.",
          "**Indicators.** AU-C 265 lists these indicators of a material weakness: fraud, whether or not material, on the part of senior management; a restatement of previously issued financial statements to correct a material misstatement; a material misstatement identified by the auditor that the entity's controls would not have detected; and ineffective oversight of financial reporting and internal control by those charged with governance. An indicator does not decide the classification by itself. When one is present, the firm presumes that the related deficiency is a material weakness, and the team may conclude otherwise only if a compensating control, tested and found effective, makes a material misstatement not reasonably possible, and the engagement partner approves that conclusion.",
          "**Combinations.** Evaluate deficiencies that affect the same account balance, disclosure or relevant assertion together, as well as individually.",
        ),
      ),
      exhibit(
        "summary",
        "Summary of Deficiencies",
        p("**Ostrander Valve Co.**\n**Summary of control deficiencies identified, year ended December 31, Year 2**\nMateriality: $300,000. Clearly trivial amount: $15,000."),
        table(
          ["Ref", "Description", "Team's work and results"],
          [
            [
              "D-1",
              "Policy requires the cost accountant to reconcile the inventory subledger to the general ledger monthly, with the controller's review. The reconciliations for March and April were not prepared while the cost accountant was on leave.",
              "The May reconciliation covered the cumulative balance and found and corrected differences of $4,200 that arose in March and April. The team tested the reconciliations for May through December, including year end: each was prepared and reviewed on time, and all differences were resolved.",
            ],
            [
              "D-2",
              "Purchase orders over $10,000 require the purchasing manager's approval in addition to the buyer's. In a sample of 40 such orders, 3 lacked the manager's approval.",
              "The three purchases were for goods Ostrander ordered and received at contract prices. Each month the plant controller reviews a report of every purchase against approved purchase orders and vendor contracts and investigates any unsupported purchase. The team tested this review and found it effective.",
            ],
            [
              "D-3",
              "Invoices are dated when the billing clerk prepares them, not when goods ship, and no one compares shipping records with invoices at period end.",
              "The team's cutoff test found that shipments of January 3-6, Year 3, totaling $410,000 had been invoiced and recorded as sales of Year 2. Management recorded the correcting entry after the team reported it.",
            ],
            [
              "D-4",
              "At the sales office in Canada, one employee takes orders, bills customers, records sales and deposits receipts. No one at headquarters reviews the office's records.",
              "The office's sales for Year 2 were $180,000, and its receivables at December 31 were $42,000. It holds no inventory, and its bank account is swept to headquarters daily.",
            ],
            [
              "D-5",
              "Policy requires the CFO to approve each officer's expense reports after examining the receipts. The CFO approves each monthly batch by initialing its cover sheet without examining the reports.",
              "Internal audit found that the vice president of sales, a member of senior management, had been reimbursed $9,600 for personal travel claimed as customer visits. She has repaid the amount. No other control covers officers' expense reports.",
            ],
            [
              "D-6",
              "The aging report used to calculate the allowance for credit losses is not reconciled to the receivables subledger.",
              "Allowance at December 31: $1,850,000, on receivables of $14,600,000. The senior judged D-6, alone, to be a deficiency.",
            ],
            [
              "D-7",
              "The CFO's review of the allowance for credit losses does not compare the loss rates applied with Ostrander's history of write-offs.",
              "The senior judged D-7, alone, to be a deficiency. D-6 and D-7 have not been evaluated in combination.",
            ],
          ],
          { widths: [50, 330, null] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Ostrander Valve Co., a nonissuer, for the year ended December 31, Year 2. The audit senior has summarized the control deficiencies the engagement team identified, and you have been asked to classify them using the firm's guidance, so that the team knows which to communicate in writing to those charged with governance, before the engagement partner reviews them.",
      ),
      p(
        "Using the information in the exhibits, complete the table below for each item in column A. In column B, select its classification. In column C, select whether the deficiency is in design or in operation. " +
          ANY_TIMES,
      ),
      grid("deficiencies", [330, 250, 240], [
        [head("Deficiency"), head("Classification"), head("Design or operation")],
        [
          cell("D-1 Inventory reconciliations not prepared for March and April"),
          severity(
            "Deficiency",
            "The reconciliation covers the cumulative balance, and the team tested it for May through year end: the May reconciliation found and corrected what arose in March and April. A misstatement of the annual financial statements is therefore not reasonably possible, so the deficiency is neither a significant deficiency nor a material weakness.",
          ),
          designOrOperation(
            "Deficiency in operation",
            "A monthly reconciliation with review is a properly designed control; it simply was not performed for two months, which is a deficiency in operation.",
          ),
        ],
        [
          cell("D-2 Missing second approval on 3 of 40 purchase orders"),
          severity(
            "Deficiency",
            "The plant controller's monthly review of every purchase against purchase orders and contracts was tested and found effective, and it would catch an unauthorized purchase. With that compensating control, a misstatement is not reasonably possible, so the matter stays a deficiency.",
          ),
          designOrOperation(
            "Deficiency in operation",
            "The approval requirement is properly designed but was not applied to three of the orders sampled, a deficiency in operation.",
          ),
        ],
        [
          cell("D-3 Invoice dating and no period-end cutoff review"),
          severity(
            "Material weakness",
            "The team found a $410,000 cutoff misstatement, above materiality of $300,000, that Ostrander's controls did not detect. A material misstatement that actually got through shows a reasonable possibility of a material misstatement, so the likelihood and magnitude tests are both met; it is also one of AU-C 265's indicators of a material weakness. Correcting it after the team found it does not change the classification.",
          ),
          designOrOperation(
            "Deficiency in design",
            "Dating invoices when they are prepared, with no comparison of shipments and invoices at period end, means the control needed for cutoff does not exist: a deficiency in design.",
          ),
        ],
        [
          cell("D-4 One employee handles all sales activity in Canada"),
          severity(
            "Significant deficiency",
            "With no segregation and no review, a misstatement is reasonably possible. But the most exposed is the office's activity, $180,000 of sales and $42,000 of receivables, which is less than materiality of $300,000 and more than the clearly trivial $15,000. Under the firm's guidance that is a significant deficiency.",
          ),
          designOrOperation(
            "Deficiency in design",
            "The controls needed to separate custody, recording and authorization at the office do not exist, so the deficiency is in design.",
          ),
        ],
        [
          cell("D-5 CFO's approval of officers' expense reports"),
          severity(
            "Material weakness",
            "Fraud on the part of senior management, whether or not material, is one of AU-C 265's indicators of a material weakness, because it calls into question the integrity of the people who run the controls and can override them. Under the firm's guidance the indicator makes a material weakness the presumption, and nothing rebuts it: the CFO's approval is the only control over officers' expenses, and it does not operate. The $9,600 is below the clearly trivial amount, but the size of the fraud does not decide the classification.",
          ),
          designOrOperation(
            "Deficiency in operation",
            "The policy calls for the CFO to examine the receipts before approving, which is a sound design. Initialing the cover sheet without examining the reports means the control did not operate as designed.",
          ),
        ],
        [
          cell("D-6 and D-7, in combination"),
          severity(
            "Material weakness",
            "Both affect the valuation of receivables through the allowance. Together they leave both the data (the unreconciled aging) and the assumptions (loss rates never compared with write-offs) unchecked, with nothing to catch an error in either. For an allowance of $1,850,000, more than six times materiality, the combination creates a reasonable possibility of a material misstatement.",
          ),
          cell("Not required"),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-AUD-00014",
    title: "Service organizations: using SOC 1 reports and complementary user entity controls",
    blueprint: "II-C-4",
    skill: "Application",
    reference: "/aud/internal-control/soc-reports",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "nettlebrook",
        "Nettlebrook SOC 1 Report Summary",
        p("**Nettlebrook Payroll Services LLC**\n**Summary of SOC 1 report, prepared by the audit senior**"),
        table(
          null,
          [
            [
              "Report",
              "Report on Nettlebrook's description of its payroll processing system and on the suitability of the design and operating effectiveness of its controls (SOC 1 Type 2)",
            ],
            ["Period covered", "October 1, Year 1, through September 30, Year 2"],
            ["Service auditor", "Ridley Vance LLP, CPAs, independent of Nettlebrook; report issued under AT-C 320"],
            ["Opinion", "Unmodified on all control objectives"],
            [
              "Services covered",
              "Maintaining employee pay data, calculating gross pay and withholdings, paying employees by direct deposit, and filing payroll tax returns",
            ],
            [
              "Subservice organization",
              "Quarrystone Hosting Inc. hosts the payroll application and its backups. The report uses the carve-out method: Quarrystone's controls over physical access and backups are excluded from the description and from the service auditor's tests.",
            ],
            [
              "Complementary user entity controls",
              "User entities (1) authorize pay rate and employee changes before submitting them through the client portal; (2) review the payroll register for each pay run before approving its release; (3) restrict access to the client portal to authorized employees; and (4) reconcile the payroll bank account monthly.",
            ],
            [
              "Tests with deviations",
              "Control 3.2, \"Pay rate changes are processed only when submitted through the portal by an authorized user\": 40 changes tested; 2 were processed from email requests without portal authorization, both in February, Year 2. No deviations in the other controls tested.",
            ],
          ],
          { widths: [190, null] },
        ),
      ),
      exhibit(
        "tallowmere",
        "Tallowmere SOC 1 Report Summary",
        p("**Tallowmere Revenue Services LLC**\n**Summary of SOC 1 report, prepared by the audit senior**"),
        table(
          null,
          [
            [
              "Report",
              "Report on Tallowmere's description of its patient billing system and on the suitability of the design of its controls (SOC 1 Type 1)",
            ],
            ["Date", "As of June 30, Year 2"],
            ["Opinion", "Unmodified"],
            [
              "Services covered",
              "Coding therapy visits from Marrowstone's scheduling records, submitting claims to insurers, posting insurers' payments and contractual adjustments to patient accounts, and producing the monthly receivables aging and revenue reports Marrowstone records in its general ledger",
            ],
          ],
          { widths: [190, null] },
        ),
      ),
      exhibit(
        "email",
        "Email from Controller",
        fields(
          ["From:", "Dana Kowalczyk, Controller, Marrowstone Physical Therapy Group, Inc."],
          ["To:", "Audit senior"],
          ["Date:", "November 18, Year 2"],
          ["Subject:", "Payroll and billing providers"],
        ),
        p(
          "Our HR director approves every pay rate and employee change in the Nettlebrook portal before it is submitted, and she reviews the payroll register for each pay run before approving its release. Only she and I have portal access. Nettlebrook says its bridge letter for October through December will be ready in mid-January.",
        ),
        p(
          "Tallowmere tells us its first Type 2 report, for July 1, Year 2, through June 30, Year 3, will be issued next fall. We also moved our group health plan to a new insurer on July 1, which lowered premiums by about 6%.",
        ),
        p("Dana"),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Marrowstone Physical Therapy Group, Inc., a nonissuer, for the year ending December 31, Year 2. Marrowstone outsources payroll ($14,600,000 for the year) to Nettlebrook Payroll Services LLC and patient billing ($31,200,000 of revenue) to Tallowmere Revenue Services LLC. The engagement team plans to rely on Nettlebrook's controls over payroll. A staff auditor has drafted the memo below on the use of the two service organizations' reports.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "soc-memo",
        rfields(
          ["To:", "Audit file, Marrowstone Physical Therapy Group, Inc."],
          ["From:", "Staff auditor"],
          ["Date:", "November 21, Year 2"],
          ["Subject:", "Use of service organization reports (DRAFT)"],
        ),
        rp("**Nettlebrook Payroll Services LLC (payroll)**"),
        rp(
          segment(
            "type-2",
            "Nettlebrook's report is a Type 2 report: besides the description and the design of controls, it gives the service auditor's opinion on whether the controls operated effectively from October 1, Year 1, through September 30, Year 2.",
            [
              "Nettlebrook's report is a Type 2 report: it gives the service auditor's opinion on whether the controls were suitably designed as of September 30, Year 2, but not on whether they operated effectively.",
              "Nettlebrook's report is a Type 2 report: it gives the service auditor's opinion on whether Marrowstone's payroll expense is fairly stated for the period it covers.",
            ],
            "original",
            "A Type 2 report covers the fairness of the description, the suitability of design and the operating effectiveness of the controls throughout a specified period, here October 1, Year 1, through September 30, Year 2. The first alternative describes a Type 1 report. A SOC 1 report is on the service organization's controls, never on the user entity's account balances.",
          ),
          " ",
          segment(
            "service-auditor",
            "We considered the service auditor's professional competence and independence from Nettlebrook, and the standards under which the report was issued.",
            [
              "Because the report was issued by a CPA firm, no evaluation of the service auditor or of the report is needed.",
              "We will obtain the service auditor's working papers and reperform its tests before using the report.",
            ],
            "original",
            "Before using a service auditor's report, the user auditor is satisfied about the service auditor's professional competence and independence from the service organization and about the adequacy of the standards under which the report was issued (AU-C 402). It does not need to reperform the service auditor's tests, and a CPA's license alone is not that evaluation.",
          ),
        ),
        rp(
          segment(
            "deviations",
            "Because the service auditor's opinion is unmodified, the two deviations in control 3.2 do not affect our plan to rely on that control.",
            [
              "Although the opinion is unmodified, we will consider the nature and cause of the two deviations in control 3.2, which we plan to rely on, and decide whether we need more evidence about pay rate changes at Marrowstone.",
              "Because deviations were reported, we will treat the opinion as modified and will not use any part of Nettlebrook's report.",
              "The deviations occurred at Nettlebrook, so they are the service auditor's concern and need not be considered in our audit.",
            ],
            "Although the opinion is unmodified, we will consider the nature and cause of the two deviations in control 3.2, which we plan to rely on, and decide whether we need more evidence about pay rate changes at Marrowstone.",
            "The service auditor's opinion is on control objectives as a whole; the user auditor's question is whether the specific controls it relies on operated well enough. Deviations in a control it plans to rely on call for a look at their nature and cause, and may call for more evidence at the user entity, such as testing Marrowstone's approval of rate changes. The deviations do not make the whole report unusable.",
          ),
          " ",
          segment(
            "gap",
            "The report does not cover October through December, Year 2, but because the gap is only three months, no further procedures are needed for those months.",
            [
              "To cover October through December, Year 2, we will obtain Nettlebrook management's bridge letter and test Marrowstone's review of the payroll registers for those months.",
              "To cover October through December, Year 2, we will ask the service auditor to express an opinion on Nettlebrook management's bridge letter.",
              "Because the opinion is unmodified, the report can be treated as covering all of Year 2.",
            ],
            "To cover October through December, Year 2, we will obtain Nettlebrook management's bridge letter and test Marrowstone's review of the payroll registers for those months.",
            "When the report period leaves part of the year uncovered, the user auditor obtains evidence about the remaining months. A bridge letter is a representation by the service organization's management, not examined by the service auditor, so the team adds procedures at Marrowstone, such as testing its review of each payroll register for the last quarter.",
          ),
        ),
        rp(
          segment(
            "cuecs",
            "The complementary user entity controls listed in the report are Nettlebrook's responsibility, because the service auditor tested Nettlebrook's controls, so we will not consider them.",
            [
              "Because we plan to rely on Nettlebrook's controls, we will determine whether Marrowstone has implemented the complementary user entity controls listed in the report, such as its approval of payroll changes and its review of each payroll register, and test their operating effectiveness.",
              "We will ask the service auditor to test the complementary user entity controls at Marrowstone.",
              "Complementary user entity controls matter only when a service organization issues a Type 1 report, so we will not consider them.",
            ],
            "Because we plan to rely on Nettlebrook's controls, we will determine whether Marrowstone has implemented the complementary user entity controls listed in the report, such as its approval of payroll changes and its review of each payroll register, and test their operating effectiveness.",
            "Nettlebrook's controls meet their objectives only if each user entity performs the complementary controls the description assumes. They are Marrowstone's controls, not Nettlebrook's, so the user auditor determines whether they are in place and tests them when it relies on the service organization's controls. The service auditor does not test controls at user entities.",
          ),
          " ",
          segment(
            "carve-out",
            "The report uses the carve-out method for Quarrystone Hosting Inc., so Quarrystone's controls over physical access and backups were tested by Nettlebrook's service auditor.",
            [
              "The report uses the carve-out method for Quarrystone Hosting Inc., so Quarrystone's controls were excluded from the service auditor's tests; we will consider whether we need evidence about them, such as Quarrystone's own SOC 1 report.",
              "The report uses the carve-out method for Quarrystone Hosting Inc., so Quarrystone's controls are described and tested in a separate section of Nettlebrook's report.",
              "The report uses the carve-out method for Quarrystone Hosting Inc., so the auditing standards do not permit us to obtain evidence about Quarrystone's controls.",
            ],
            "The report uses the carve-out method for Quarrystone Hosting Inc., so Quarrystone's controls were excluded from the service auditor's tests; we will consider whether we need evidence about them, such as Quarrystone's own SOC 1 report.",
            "Under the carve-out method the subservice organization's services are described but its controls are left out of the description and the testing. Including and testing them is the inclusive method. The user auditor decides whether it needs evidence about those controls from another source, such as the subservice organization's own report.",
          ),
        ),
        rp("**Tallowmere Revenue Services LLC (patient billing)**"),
        rp(
          segment(
            "type-1",
            "Tallowmere's report is a Type 1 report as of June 30, Year 2. We will rely on it as evidence that Tallowmere's controls over billing and payment posting operated effectively during Year 2 and will reduce our substantive testing of patient revenue and receivables.",
            [
              "Tallowmere's report is a Type 1 report as of June 30, Year 2. It helps us understand the design of Tallowmere's controls but provides no evidence that they operated effectively, so we will not rely on them and will design our substantive procedures on patient revenue and receivables accordingly.",
              "Tallowmere's report is a Type 1 report as of June 30, Year 2. We will rely on it for January through June, Year 2, and test Tallowmere's controls ourselves for July through December.",
              "Tallowmere's report is a Type 1 report as of June 30, Year 2. With a bridge letter from Tallowmere's management, we will rely on it as evidence of operating effectiveness for all of Year 2.",
            ],
            "Tallowmere's report is a Type 1 report as of June 30, Year 2. It helps us understand the design of Tallowmere's controls but provides no evidence that they operated effectively, so we will not rely on them and will design our substantive procedures on patient revenue and receivables accordingly.",
            "A Type 1 report covers the description and the suitability of design as of a date, with no tests of operating effectiveness. It supports the understanding of controls but not reliance on them for any part of the year, and a bridge letter cannot add evidence the report never contained. Without other tests of Tallowmere's controls, control risk stays at the maximum.",
          ),
        ),
        rp("**Reporting**"),
        rp(
          segment(
            "reference",
            "Our report on Marrowstone's financial statements will refer to the reports of the two service auditors to show that part of our evidence comes from other auditors.",
            [
              "Our report will refer to the two service auditors' reports and state that the service auditors share responsibility for payroll and revenue.",
              "Our report will include an other-matter paragraph that names the two service auditors.",
            ],
            "delete",
            "The user auditor does not refer to a service auditor's work in a report with an unmodified opinion, because the reference could be read as dividing responsibility or as a qualification. The user auditor alone is responsible for the opinion, so the sentence goes and neither alternative can take its place.",
          ),
        ),
      ),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-AUD-00015",
    title: "Materiality for the financial statements as a whole: benchmarks and amounts",
    blueprint: "II-D-1",
    skill: "Application",
    reference: "/aud/audit-planning-and-risk-assessment/materiality",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policy",
        "Firm Materiality Policy",
        p("**Firm audit methodology (excerpt)**\n**Materiality for the financial statements as a whole**"),
        p("AU-C 320 prescribes no benchmark or percentage. The firm's engagement teams use the following."),
        table(
          ["Entity", "Benchmark", "Percentage"],
          [
            ["For-profit entity with stable earnings", "Income before income taxes", "5%"],
            [
              "For-profit entity whose income before income taxes is less than 2% of revenue, or that reported a pretax loss in either of the two preceding years",
              "Total revenue",
              "0.5%",
            ],
            ["Investment fund, or other entity whose users focus on the assets it holds", "Total assets", "0.5%"],
            ["Not-for-profit entity", "Total expenses", "1%"],
          ],
          { widths: [null, 220, 110], align: ["left", "left", "right"] },
        ),
        ul(
          "Exclude from income before income taxes any gain or loss that is unusual in nature or infrequent and is not expected to recur.",
          "When planning before year end, apply the percentage to management's forecast for the year if the team has evaluated the forecast as reasonable. If there is no such forecast, annualize year-to-date results for a business that is not seasonal.",
          "Do not round the amount.",
        ),
      ),
      exhibit(
        "clients",
        "Client Planning Data",
        p("**Planning data for audits of the year ending December 31, Year 2**\nAll entities are nonissuers."),
        table(
          ["Client", "Data gathered in planning"],
          [
            [
              "Oakhollow Machine Works Inc.",
              "Builds custom machine tools. Management's forecast for Year 2, evaluated as reasonable: revenue $61,200,000; income before income taxes $4,860,000, which includes a $1,260,000 gain on the sale of Oakhollow's only surplus warehouse in May. Income before income taxes was $3,700,000 in Year 1 and $3,550,000 the year before. Total assets at year end are forecast at $38,500,000.",
            ],
            [
              "Lumenhall Analytics Inc.",
              "Licenses data analysis software. Management's forecast for Year 2, evaluated as reasonable: revenue $24,600,000; income before income taxes $85,000. Lumenhall reported a pretax loss of $410,000 in Year 1. Total assets are forecast at $19,800,000.",
            ],
            [
              "Harrowgate Income Fund LP",
              "An investment fund holding corporate bonds and loans. Forecast at December 31, Year 2: total assets $86,400,000; net assets $84,100,000. Net investment income for Year 2 is forecast at $3,900,000.",
            ],
            [
              "Wrenbrook Literacy Foundation",
              "A nongovernmental not-for-profit entity that runs adult literacy programs. Budget for Year 2, evaluated as reasonable: revenue and support $8,300,000; total expenses $7,840,000. Total assets are $12,500,000.",
            ],
            [
              "Corvina Packaging Co.",
              "Makes corrugated packaging; sales are steady through the year, and management does not prepare forecasts. Results for the nine months ended September 30, Year 2: revenue $40,500,000; income before income taxes $2,430,000, with no unusual items. Income before income taxes was $3,180,000 in Year 1 and $2,960,000 the year before.",
            ],
          ],
          { widths: [210, null] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm is planning its audits of five clients for the year ending December 31, Year 2, and you have been asked to set materiality for the financial statements as a whole for each, following the firm's policy.",
      ),
      p("Using the information in the exhibits, complete the table below for each client in column A:"),
      ul(
        "In column B, select the benchmark that the firm's policy calls for. " + ANY_TIMES,
        "In column C, enter materiality for the financial statements as a whole. Enter a whole number, without rounding.",
      ),
      grid("materiality", [260, 300, 260], [
        [head("Client"), head("Benchmark"), head("Materiality ($)")],
        [
          cell("Oakhollow Machine Works Inc."),
          benchmark(
            "Income before income taxes",
            "Oakhollow is profitable with stable earnings: its forecast pretax income, even after removing the gain, is about 6% of revenue ($3,600,000 ÷ $61,200,000), and it has no recent losses. The policy calls for income before income taxes.",
          ),
          num(
            180000,
            "The warehouse gain is infrequent and not expected to recur, so it is excluded: $4,860,000 - $1,260,000 = $3,600,000, in line with prior years. $3,600,000 × 5% = $180,000. Using the unadjusted $4,860,000 would give $243,000.",
          ),
        ],
        [
          cell("Lumenhall Analytics Inc."),
          benchmark(
            "Total revenue",
            "Forecast pretax income of $85,000 is 0.35% of revenue ($85,000 ÷ $24,600,000), below 2%, and Lumenhall lost money in Year 1. Either fact sends it to the revenue benchmark, because a percentage of near-zero earnings would give a meaningless materiality.",
          ),
          num(
            123000,
            "$24,600,000 × 0.5% = $123,000. Applying 5% to pretax income would give only $4,250.",
          ),
        ],
        [
          cell("Harrowgate Income Fund LP"),
          benchmark(
            "Total assets",
            "An investment fund's users focus on the assets it holds, and the policy sets total assets as the benchmark for such entities. Net assets (total equity) is not a benchmark under this policy.",
          ),
          num(
            432000,
            "$86,400,000 × 0.5% = $432,000. Net assets of $84,100,000 and net investment income are not used.",
          ),
        ],
        [
          cell("Wrenbrook Literacy Foundation"),
          benchmark(
            "Total expenses",
            "Wrenbrook is a not-for-profit entity, whose users focus on how it spends its resources on its programs. The policy calls for total expenses.",
          ),
          num(78400, "$7,840,000 × 1% = $78,400. Revenue and support of $8,300,000 is not the benchmark."),
        ],
        [
          cell("Corvina Packaging Co."),
          benchmark(
            "Income before income taxes",
            "Corvina has stable earnings, about 6% of revenue ($2,430,000 ÷ $40,500,000), and no recent losses, so the benchmark is income before income taxes.",
          ),
          num(
            162000,
            "With no forecast and steady sales, the nine-month result is annualized: $2,430,000 ÷ 9 × 12 = $3,240,000, consistent with Year 1's $3,180,000. $3,240,000 × 5% = $162,000. Using the nine months alone would give $121,500.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-AUD-00016",
    title: "Performance materiality, clearly trivial amount and revising materiality",
    blueprint: "II-D-2",
    skill: "Application",
    reference: "/aud/audit-planning-and-risk-assessment/materiality",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policy",
        "Firm Materiality Policy",
        p("**Firm audit methodology (excerpt)**\n**Performance materiality and related amounts (nonissuer audits)**"),
        ol(
          "**Performance materiality.** Set performance materiality for the financial statements as a whole at 75% of overall materiality when none of the following factors applies, 60% when one applies, and 50% when two or more apply: (a) the engagement is a first-year audit; (b) the misstatements identified in the prior-year audit, corrected and uncorrected, totaled more than 25% of that year's overall materiality; (c) circumstances indicate that more misstatements are expected this year, such as a new accounting system or significant turnover in accounting staff.",
          "**Particular items.** The engagement partner may set a lower materiality for particular classes of transactions, account balances or disclosures. Performance materiality for such an item applies the same percentage as for the financial statements as a whole.",
          "**Clearly trivial amount.** 5% of overall materiality. Misstatements at or below this amount are not accumulated.",
          "**Tolerable misstatement.** For each sampling application, the team sets tolerable misstatement at performance materiality and uses it to determine the sample size.",
          "**Revision.** Revise materiality when the team becomes aware of information that would have led it to set a different amount at the start. Recompute performance materiality and the clearly trivial amount from the revised materiality, using the same percentages.",
        ),
      ),
      exhibit(
        "memo",
        "Planning Memo",
        p("**Brightwick Marine Supply Inc.**\n**Materiality: planning memo, Year 2 audit**"),
        ul(
          "Brightwick distributes marine hardware to boatyards and retailers. This is our firm's fourth audit of Brightwick.",
          "Overall materiality is $400,000: 5% of forecast income before income taxes of $8,000,000, the benchmark the bank that lends to Brightwick focuses on.",
          "The Year 1 audit identified misstatements totaling $62,000, all corrected. Year 1 overall materiality was $380,000.",
          "Brightwick replaced its accounting system in July, Year 2. Internal audit found errors in the inventory and customer data converted to the new system, some of which have not yet been corrected.",
          "The controller and the accounting staff have all been with Brightwick for at least five years.",
          "Brightwick leases its main warehouse from a trust for the CEO's family and buys packaging from a company owned by the CFO. Because the bank watches these dealings closely, the engagement partner has set materiality for related party transactions and their disclosure at $50,000.",
        ),
      ),
      exhibit(
        "email",
        "Email from Engagement Partner",
        fields(
          ["From:", "Engagement partner"],
          ["To:", "Audit senior"],
          ["Date:", "February 3, Year 3"],
          ["Subject:", "Brightwick: Year 2 results"],
        ),
        p(
          "Brightwick's draft statements show income before income taxes of $5,600,000 for Year 2, not the $8,000,000 forecast. Sales volume fell in the second half and margins narrowed across all product lines; there are no unusual or nonrecurring items. Had we known this in planning, we would have used the actual figure. Please revise our materiality amounts and update the audit plan before we finish fieldwork.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Brightwick Marine Supply Inc., a nonissuer, for the year ended December 31, Year 2. You are the audit senior responsible for the materiality workpaper.",
      ),
      p(
        "**Part 1.** Using the firm's policy and the planning memo, enter the amounts set at the planning stage. Enter whole numbers.",
      ),
      grid("planning-amounts", [560, 260], [
        [head("Planning amount"), head("Amount ($)")],
        [
          cell("Performance materiality for the financial statements as a whole"),
          num(
            240000,
            "Only factor (c) applies: the new accounting system, with conversion errors not all corrected, means more misstatements are expected. This is not a first-year audit, and Year 1 misstatements of $62,000 were 16% of $380,000, under 25%. One factor gives 60%: $400,000 × 60% = $240,000.",
          ),
        ],
        [
          cell("Clearly trivial amount"),
          num(20000, "$400,000 × 5% = $20,000."),
        ],
        [
          cell("Performance materiality for related party transactions and their disclosure"),
          num(
            30000,
            "The partner set materiality for related party transactions at $50,000. Applying the same 60% used for the statements as a whole: $50,000 × 60% = $30,000.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the engagement partner's email, enter the revised amounts. Enter whole numbers.",
      ),
      grid("revised-amounts", [560, 260], [
        [head("Revised amount"), head("Amount ($)")],
        [
          cell("Overall materiality for the financial statements as a whole"),
          num(
            280000,
            "Actual results differ significantly from the forecast, and the partner confirms that the actual figure would have been used, so materiality is revised: $5,600,000 × 5% = $280,000. With no unusual items, no adjustment to the benchmark is needed.",
          ),
        ],
        [
          cell("Performance materiality for the financial statements as a whole"),
          num(
            168000,
            "The same 60% applies, since the factors have not changed: $280,000 × 60% = $168,000.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each decision in column A, select in column B the amount the engagement team uses to make it. " +
          ANY_TIMES,
      ),
      grid("which-amount", [560, 260], [
        [head("Decision"), head("Amount used")],
        [
          cell("Determining the sample size for a test of the pricing of inventory"),
          amountUsed(
            "Tolerable misstatement",
            "Sample sizes are driven by tolerable misstatement, the application of performance materiality to a particular sampling procedure. The policy sets it at performance materiality, but tolerable misstatement is the amount the sampling plan uses.",
          ),
        ],
        [
          cell("Deciding whether a $12,500 overstatement of prepaid insurance must be accumulated with the other misstatements"),
          amountUsed(
            "Clearly trivial amount",
            "Misstatements above the clearly trivial amount are accumulated; those at or below it are not. $12,500 is below both the planning amount of $20,000 and the revised $14,000 ($280,000 × 5%).",
          ),
        ],
        [
          cell("Evaluating whether the uncorrected misstatements, in total, require a modification of the opinion"),
          amountUsed(
            "Overall materiality",
            "Performance materiality is for planning and performing procedures. At the end, the uncorrected misstatements are evaluated, individually and in the aggregate, against materiality for the financial statements as a whole, as revised.",
          ),
        ],
        [
          cell("Evaluating whether the omission of a $36,000 purchase from the CFO's company from the related party note is material"),
          amountUsed(
            "Materiality for related party transactions",
            "The partner set a lower materiality for related party transactions and their disclosure because the bank watches them. $36,000 is well under overall materiality but is judged against the $50,000 set for these items, along with their nature.",
          ),
        ],
        [
          cell("Effect of the revision on the extent of the substantive procedures still to be performed"),
          pick(
            ["Increase", "Decrease", "No effect"],
            "Increase",
            "Lower materiality and lower performance materiality mean the audit must be able to detect smaller misstatements, so sample sizes and the extent of the remaining procedures increase.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-AUD-00017",
    title: "Fraud risk factors: classifying conditions and choosing responses",
    blueprint: "II-E",
    skill: "Analysis",
    reference: "/aud/audit-planning-and-risk-assessment/fraud-risk",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "discussion",
        "Fraud Risk Discussion Notes",
        p("**Pellham Coatings Inc.**\n**Engagement team discussion of fraud risks, October 14, Year 2**\nAttended by the engagement partner, manager, senior and IT audit manager"),
        table(
          ["Ref", "Matter raised"],
          [
            [
              "F-1",
              "Under a plan the board approved in January, the CEO and the CFO each receive a bonus of 40% of salary if EBITDA for Year 2 reaches $12,000,000. Management's latest forecast is $11,600,000.",
            ],
            [
              "F-2",
              "Pellham's term loan requires a current ratio of at least 1.50 at each year end. The ratio at September 30, Year 2, was 1.52.",
            ],
            [
              "F-3",
              "The CFO has unrestricted access to the ERP system: he can post journal entries and approve his own entries. No one reviews the entries he posts.",
            ],
            [
              "F-4",
              "One accounts payable clerk both adds new vendors to the vendor master file and enters vendor invoices for payment.",
            ],
            [
              "F-5",
              "The controller calls the accounting standards \"guidelines that auditors use to slow us down\" and argued last year that our proposed adjustments were \"noise\".",
            ],
            [
              "F-6",
              "A shipping supervisor who was passed over for promotion in August has told coworkers that Pellham \"owes him\" for years of unpaid overtime.",
            ],
            [
              "F-7",
              "The audit committee, made up of three independent directors, meets each quarter with the internal auditor and with our firm, without management present.",
            ],
          ],
          { widths: [60, null] },
        ),
      ),
      exhibit(
        "observations",
        "Planning Observations",
        p("**Pellham Coatings Inc.**\n**Other planning observations, Year 2 audit**"),
        ul(
          "Pellham makes industrial coatings and sells them to about 900 contractors and distributors. Revenue for Year 2 is forecast at $96,000,000; overall materiality is $700,000.",
          "Sales in December, Year 1, were 14% of that year's revenue, against about 8% in a typical month, and returns in January, Year 2, were three times the monthly average. The sales manager says some distributors \"stocked up\" in December.",
          "Pellham's plant in Tulsa, which the operations manager visits once a month, stores pigment concentrate in drums worth about $4,500 each in an unlocked cage beside the loading dock.",
          "Pellham changed its inventory costing system in Year 1. The change was tested in the Year 1 audit and worked as designed.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Pellham Coatings Inc., a nonissuer, for the year ending December 31, Year 2. You are the audit senior, and you are documenting the team's identification of fraud risk factors and its planned responses.",
      ),
      p(
        "**Part 1.** For each matter in column A, taken from the discussion notes, select in column B the condition of the fraud triangle it represents, or indicate that it is not a fraud risk factor. " +
          ANY_TIMES,
      ),
      grid("triangle", [520, 300], [
        [head("Matter"), head("Condition")],
        [
          cell("F-1 Bonus plan for the CEO and CFO"),
          triangle(
            "Incentive or pressure",
            "A bonus that depends on reaching an EBITDA target, with the forecast $400,000 short of it, gives the two officers who control the accounting a reason to overstate results.",
          ),
        ],
        [
          cell("F-2 Current ratio covenant"),
          triangle(
            "Incentive or pressure",
            "A ratio of 1.52 against a required 1.50 leaves almost no margin. The threat of a default creates pressure to misstate current assets or liabilities at year end.",
          ),
        ],
        [
          cell("F-3 CFO's unreviewed journal entries"),
          triangle(
            "Opportunity",
            "Being able to post and approve his own entries, with no review, is a circumstance that would let the CFO commit and conceal fraudulent financial reporting. It is an opportunity, not a reason or a justification.",
          ),
        ],
        [
          cell("F-4 Accounts payable clerk's access"),
          triangle(
            "Opportunity",
            "A clerk who can both create vendors and enter invoices could set up a fictitious vendor and pay it. Inadequate segregation of duties is an opportunity for misappropriation.",
          ),
        ],
        [
          cell("F-5 The controller's view of accounting standards"),
          triangle(
            "Attitude or rationalization",
            "Disregard for accounting standards and dismissing proposed adjustments are signs of a mindset that could justify a misstatement. The controller's access to the books is not what this matter describes.",
          ),
        ],
        [
          cell("F-6 The shipping supervisor's complaint"),
          triangle(
            "Attitude or rationalization",
            "\"The company owes me\" is a classic rationalization for theft. A grievance like this does not create access to assets, so it is not an opportunity, and it is not a financial pressure.",
          ),
        ],
        [
          cell("F-7 Audit committee meetings"),
          triangle(
            "Not a fraud risk factor",
            "Active, independent oversight by those charged with governance, including private sessions with the auditors, reduces fraud risk. Ineffective oversight would be a risk factor; this is the opposite.",
          ),
        ],
      ]),
      p(
        "**Part 2.** The team has assessed the fraud risks in column A. For each, select in column B the audit response that addresses it most directly. " +
          ANY_TIMES,
      ),
      grid("responses", [400, 420], [
        [head("Assessed fraud risk"), head("Response")],
        [
          cell("Revenue: sales recorded in December under side agreements that let distributors return the goods in January, to reach the EBITDA target"),
          fraudResponse(
            "Confirm with customers the terms of December sales, including any rights of return or side agreements",
            "The risk is in the terms of the sales, which Pellham's own records would not show. Confirming the terms, not only the balances, with the distributors addresses side agreements directly. Confirming balances at September 30 would miss December's sales entirely.",
          ),
        ],
        [
          cell("Management override: entries by the CFO to reach the bonus target or the covenant"),
          fraudResponse(
            "Select journal entries posted by the CFO, particularly near year end, and examine their support",
            "Testing journal entries is required in every audit, and here the selection targets the person who can post and approve his own entries, at the time when the targets are measured. Asking the CFO about unusual entries would rely on the person whose entries are in question.",
          ),
        ],
        [
          cell("Misappropriation: theft of pigment concentrate at the Tulsa plant"),
          fraudResponse(
            "Observe the year-end count at the Tulsa plant, without announcing the visit in advance",
            "Valuable, portable drums in an unlocked cage at a lightly supervised site invite theft. Observing the count there, unannounced, tests whether the drums recorded exist and builds unpredictability into the audit.",
          ),
        ],
        [
          cell("Misappropriation: payments to a fictitious vendor set up by the accounts payable clerk"),
          fraudResponse(
            "Match the addresses and bank accounts in the vendor master file with those in the employee master file",
            "A fictitious vendor usually has to pay someone inside the company. Matching vendor addresses and bank accounts against employees' is a direct search for that scheme.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-AUD-00018",
    title: "Responding to assessed risks: nature, timing and extent of further procedures",
    blueprint: "II-E",
    skill: "Analysis",
    reference: "/aud/audit-planning-and-risk-assessment/risk-assessment-procedures",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "risks",
        "Risk Assessment Summary",
        p("**Pennefold Orthopedic Supply Inc.**\n**Summary of assessed risks of material misstatement, Year 2 audit**\nOverall materiality: $400,000"),
        table(
          ["Area and assertion", "Inherent risk", "Controls the team plans to rely on", "Significant risk"],
          [
            ["Revenue: cutoff", "High (presumed fraud risk)", "None", "Yes"],
            ["Warranty reserve: valuation", "High", "Controller's quarterly review of the reserve, tested in Year 1", "Yes"],
            ["Purchases: occurrence", "Moderate", "Automated three-way match, tested in Year 1", "No"],
            ["Accounts receivable: existence", "Low", "Credit and billing controls, tested through September 30, Year 2, with no deviations", "No"],
            ["Inventory: valuation", "High", "None", "No"],
            ["Payroll: occurrence", "Low", "None (substantive approach)", "No"],
            ["Prepaid expenses ($640,000)", "No risk of material misstatement identified", "None", "No"],
          ],
          { widths: [190, 160, null, 100] },
        ),
        p(
          "**Financial statement level.** Pennefold's owners are negotiating a sale of the company to a private equity buyer at a price based on Year 2 EBITDA. The team has identified a risk of material misstatement due to fraud at the financial statement level.",
        ),
      ),
      exhibit(
        "controls",
        "Notes on Controls",
        p("**Pennefold Orthopedic Supply Inc.**\n**Notes on controls, Year 2**"),
        ul(
          "The controller's review of the warranty reserve and the three-way match were tested in the Year 1 audit with no deviations. Inquiry of the controller, and inspection of the ERP's change log and the controller's review checklist, show that neither control changed in Year 2.",
          "The credit and billing controls were tested at an interim date, September 30, Year 2. No deviations were found.",
          "Pennefold's sales are recorded when products ship, on terms FOB shipping point. Shipping records are kept in a separate warehouse system.",
          "Pennefold moved its payroll processing to a new bank in May, Year 2. Payroll is processed every two weeks.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Pennefold Orthopedic Supply Inc., a nonissuer, for the year ending December 31, Year 2. A staff auditor has drafted the memo below, which sets out the planned responses to the assessed risks of material misstatement. You have been asked to review it against the exhibits.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "response-memo",
        rfields(
          ["To:", "Audit file, Pennefold Orthopedic Supply Inc."],
          ["From:", "Staff auditor"],
          ["Date:", "October 20, Year 2"],
          ["Subject:", "Planned responses to assessed risks (DRAFT)"],
        ),
        rp("**Overall responses**"),
        rp(
          segment(
            "overall",
            "Because the team knows Pennefold well, we will staff the engagement as in Year 1 and keep supervision at the Year 1 level.",
            [
              "In response to the risk at the financial statement level, we will assign more experienced staff to the higher-risk areas, increase supervision, and emphasize professional skepticism.",
              "In response to the risk at the financial statement level, we will rely more heavily on management's written representations about revenue and estimates.",
              "In response to the risk at the financial statement level, we will perform more of our procedures at an interim date, so that results are ready before the sale closes.",
            ],
            "In response to the risk at the financial statement level, we will assign more experienced staff to the higher-risk areas, increase supervision, and emphasize professional skepticism.",
            "A risk at the financial statement level, here a fraud risk created by a sale priced on EBITDA, calls for overall responses: more experienced staff, closer supervision and heightened skepticism. Representations from the people with the incentive add little, and moving work to an interim date weakens the evidence about year end.",
          ),
          " ",
          segment(
            "unpredictability",
            "We will also build unpredictability into the audit, for example by observing inventory at a branch we have not visited before, without advance notice.",
            [
              "We will also tell management in advance which branches and accounts we plan to test, so that records are ready for us.",
              "We will also test the same branches and accounts as in Year 1, so that results can be compared between years.",
            ],
            "original",
            "Incorporating an element of unpredictability in the selection of procedures is a required overall response to fraud risk. Announcing or repeating the same tests makes them easier for management to anticipate and work around.",
          ),
        ),
        rp("**Assertion-level responses**"),
        rp(
          segment(
            "cutoff",
            "Revenue cutoff: our response to this significant risk will consist of substantive analytical procedures comparing monthly revenue with Year 1 and with budget.",
            [
              "Revenue cutoff: our response to this significant risk will include tests of details, such as comparing shipping records with sales recorded in the last ten days of December and the first ten days of January.",
              "Revenue cutoff: our response to this significant risk will consist of inquiry of the sales manager about shipments near year end.",
              "Revenue cutoff: because the risk is significant, we will test the controls over shipping instead of performing substantive procedures.",
            ],
            "Revenue cutoff: our response to this significant risk will include tests of details, such as comparing shipping records with sales recorded in the last ten days of December and the first ten days of January.",
            "When the response to a significant risk consists only of substantive procedures, as here with no controls relied on, it must include tests of details. Analytical procedures alone, or inquiry, are not enough, and testing controls never removes the need for substantive procedures.",
          ),
          " ",
          segment(
            "warranty",
            "Warranty reserve: we will rely on our Year 1 tests of the controller's review, because the review has not changed.",
            [
              "Warranty reserve: because we plan to rely on the controller's review of a significant risk, we will test its operating effectiveness in Year 2.",
              "Warranty reserve: we will rely on our Year 1 tests of the controller's review and test it again in Year 3, as the three-year rotation allows.",
              "Warranty reserve: because we will also perform substantive procedures, we need not consider the controller's review.",
            ],
            "Warranty reserve: because we plan to rely on the controller's review of a significant risk, we will test its operating effectiveness in Year 2.",
            "Evidence from a prior audit can support reliance on an unchanged control only when the control does not address a significant risk. A control relied on for a significant risk must be tested in the current period, and its design and implementation must be evaluated in any case.",
          ),
        ),
        rp(
          segment(
            "three-way-match",
            "Purchases: having confirmed through inquiry and inspection of the change log that the three-way match has not changed since we tested it in Year 1, we will use the Year 1 evidence of its operating effectiveness.",
            [
              "Purchases: having confirmed through inquiry of the controller alone that the three-way match has not changed, we will use the Year 1 evidence of its operating effectiveness.",
              "Purchases: because evidence from a prior audit can never be used, we will test the operating effectiveness of the three-way match again in Year 2.",
            ],
            "original",
            "Under AU-C 330, evidence from a prior audit about a control that does not address a significant risk may be used if the auditor confirms, through inquiry combined with observation or inspection, that the control has not changed. The control must still be tested at least once in every third audit. Inquiry alone is not enough, and the annual testing requirement is the PCAOB's, not the AICPA's.",
          ),
          " ",
          segment(
            "interim",
            "Accounts receivable: we will confirm balances as of September 30, Year 2. Because the risk is low and the controls are effective, no further procedures are needed for October through December.",
            [
              "Accounts receivable: we will confirm balances as of September 30, Year 2, and cover October through December with further substantive procedures, together with tests of the credit and billing controls for those months.",
              "Accounts receivable: because confirmations at an interim date are never acceptable, we will confirm balances as of December 31, Year 2, only.",
              "Accounts receivable: we will confirm balances as of September 30, Year 2, and rely on management's representation that nothing changed after that date.",
            ],
            "Accounts receivable: we will confirm balances as of September 30, Year 2, and cover October through December with further substantive procedures, together with tests of the credit and billing controls for those months.",
            "Interim testing suits a low risk with effective controls, but the conclusion must be extended to year end. The auditor covers the remaining period with substantive procedures, combined with tests of controls for that period, or with further substantive procedures alone if they are enough.",
          ),
        ),
        rp(
          segment(
            "inventory",
            "Inventory valuation: because the risk is high, we will test fewer items for lower of cost and net realizable value than in Year 1 and rely mainly on an analysis of gross margins.",
            [
              "Inventory valuation: because the risk is high, we will test more items for lower of cost and net realizable value than in Year 1, comparing costs with selling prices after year end.",
              "Inventory valuation: because the risk is high, we will test the same number of items as in Year 1, since the extent of testing does not depend on risk.",
              "Inventory valuation: because the risk is high, we will perform the valuation tests at September 30, Year 2, when staff are available.",
            ],
            "Inventory valuation: because the risk is high, we will test more items for lower of cost and net realizable value than in Year 1, comparing costs with selling prices after year end.",
            "A higher assessed risk calls for more persuasive evidence: more reliable procedures, closer to year end, over more items. Testing fewer items, or moving the work to an interim date, moves the wrong way.",
          ),
          " ",
          "Payroll: we will perform substantive analytical procedures on payroll expense, using headcount and approved pay rates. ",
          segment(
            "payroll",
            "Because control risk for payroll is assessed at the maximum, we will test the operating effectiveness of the payroll controls to confirm that assessment.",
            [
              "Because control risk for payroll is assessed at the maximum, we will rely on the payroll controls and reduce our substantive procedures.",
              "Because control risk for payroll is assessed at the maximum, no substantive procedures are needed for payroll.",
            ],
            "delete",
            "With a substantive approach, control risk is set at the maximum without testing controls; tests of operating effectiveness are needed only to support an assessment below the maximum. The sentence plans work that supports nothing, and neither alternative is right, so it should be deleted.",
          ),
        ),
        rp(
          segment(
            "prepaid",
            "Prepaid expenses: because no risk of material misstatement was identified, no substantive procedures are planned.",
            [
              "Prepaid expenses: although no risk of material misstatement was identified, the balance of $640,000 is material, so we will perform substantive procedures on it.",
              "Prepaid expenses: because no risk was identified, we will test the controls over prepaid expenses instead of performing substantive procedures.",
              "Prepaid expenses: because no risk was identified, we will obtain a written representation from management about the balance instead of performing procedures.",
            ],
            "Prepaid expenses: although no risk of material misstatement was identified, the balance of $640,000 is material, so we will perform substantive procedures on it.",
            "Whatever the assessed risks, the auditor designs and performs substantive procedures for each material class of transactions, account balance and disclosure. Prepaid expenses of $640,000 exceed materiality of $400,000, so some substantive work is required.",
          ),
        ),
      ),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-AUD-00019",
    title: "Using the work of internal auditors and specialists",
    blueprint: "II-F",
    skill: "Application",
    reference: "/aud/audit-evidence-and-procedures/using-the-work-of-others",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "internal-audit",
        "Internal Audit Profile",
        p("**Thornlea Cold Chain Logistics Inc.**\n**Internal audit function: summary prepared by the audit senior**"),
        ul(
          "**Status.** The director of internal audit, Celia Marsh, CIA, reports to the audit committee, which approves the internal audit plan and budget and decides on the director's appointment, pay and removal. Internal audit has no operating responsibilities.",
          "**Approach.** Internal audit follows a written methodology with documented programs, and the director reviews all working papers. An external quality assessment in Year 1 found that the function generally conforms with the IIA's standards.",
          "**Staff.** Omar Reyes, CPA, has been in internal audit for five years and Lin Patel for two. Dana Whitcomb, CIA, joined internal audit in July, Year 2; for the four years before that she was Thornlea's accounts receivable supervisor.",
          "**Year 2 work.** Tests of the three-way match over purchases, January through October (60 items, no exceptions), by Omar Reyes. A review of the credit memo process in accounts receivable, led by Dana Whitcomb and reported to the audit committee in October, Year 2. A review of the warehouses' compliance with food safety regulations.",
          "Thornlea and its internal auditors have not yet been asked for any written agreement about assisting the engagement team.",
        ),
      ),
      exhibit(
        "planning",
        "Planning Memo Excerpt",
        p("**Thornlea Cold Chain Logistics Inc.**\n**Planning memo: use of the work of others, Year 2 audit**\nOverall materiality: $500,000"),
        table(
          ["Ref", "Matter"],
          [
            [
              "P-1",
              "Use internal audit's tests of the three-way match as part of our evidence of its operating effectiveness, after the team reperforms a sample of those tests, and reduce our own tests accordingly. The risk for the occurrence of purchases is assessed as moderate.",
            ],
            [
              "P-2",
              "Ask Dana Whitcomb to provide direct assistance by sending and following up the accounts receivable confirmations and investigating the credit memos that replies point to.",
            ],
            [
              "P-3",
              "Ask internal audit to provide direct assistance by evaluating the significant assumptions in management's impairment analysis of the Riverside cold storage facility, which the team has assessed as a significant risk.",
            ],
            [
              "P-4",
              "Ask Omar Reyes and Lin Patel to provide direct assistance by vouching a sample of fuel expense transactions that we select, under our direction, supervision and review.",
            ],
            [
              "S-1",
              "Thornlea engaged Ostley Actuarial LLP to measure its defined benefit pension obligation, $22,400,000 at December 31, Year 2.",
            ],
            [
              "S-2",
              "Our firm engaged Wendmoor Appraisal Group to develop an independent estimate of the fair value of the Riverside facility. Its draft report projects cash flows from Riverside's throughput in Year 1. Thornlea's largest customer at Riverside moved its business to a competitor in March, Year 2, and Riverside's throughput has since fallen 35%.",
            ],
            [
              "S-3",
              "The draft auditor's report, which expresses an unmodified opinion, includes a sentence stating that the fair value of the Riverside facility was evaluated with the help of Wendmoor Appraisal Group.",
            ],
            [
              "S-4",
              "IT auditors from our firm's IT assurance group will test the general IT controls over Thornlea's warehouse management and billing systems.",
            ],
          ],
          { widths: [60, null] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Thornlea Cold Chain Logistics Inc., a nonissuer, for the year ending December 31, Year 2. Thornlea operates refrigerated warehouses and a fleet of trucks. The audit senior has drafted a plan for using the work of Thornlea's internal auditors and of specialists, and you are reviewing it for the engagement manager.",
      ),
      p(
        "Using the information in the exhibits, select in column B the most appropriate conclusion or action for each matter in column A.",
      ),
      grid("work-of-others", [300, 520], [
        [head("Matter"), head("Conclusion or action")],
        [
          cell("P-1 Internal audit's tests of the three-way match"),
          pick(
            [
              "Appropriate as proposed",
              "Appropriate without reperforming any of the tests, because the function is objective and competent",
              "Not appropriate, because work internal audit performed for its own purposes cannot be used",
              "Not appropriate, because internal audit's tests were not performed under our supervision",
            ],
            "Appropriate as proposed",
            "The function's status supports its objectivity (it reports to the audit committee and has no operating duties), its staff are competent, and it works in a systematic and disciplined way, so its work can be used for a moderate-risk routine control. AU-C 610 requires procedures on the work used, including reperformance of some of it, which the proposal includes.",
          ),
        ],
        [
          cell("P-2 Dana Whitcomb and the receivables confirmations"),
          pick(
            [
              "Appropriate, if her work is directed, supervised and reviewed by the engagement team",
              "Appropriate, because she has been in internal audit since July and is no longer the receivables supervisor",
              "Appropriate, because she holds the CIA designation",
              "Not appropriate, because of the threats to her objectivity in receivables work",
            ],
            "Not appropriate, because of the threats to her objectivity in receivables work",
            "She supervised receivables until June, Year 2, so the year-end balances and credit memos include her own work, and she led the credit memo review internal audit reported to the audit committee. AU-C 610 bars direct assistance from an internal auditor facing significant threats to objectivity and on work the internal auditor was involved in that internal audit has reported. Supervision cannot cure that.",
          ),
        ],
        [
          cell("P-3 Evaluating the assumptions in the impairment analysis"),
          pick(
            [
              "Appropriate, if the engagement team reviews their conclusions",
              "Appropriate, because the internal audit function reports to the audit committee",
              "Not appropriate, because the work requires significant judgments about a significant risk",
            ],
            "Not appropriate, because the work requires significant judgments about a significant risk",
            "Evaluating significant assumptions in an impairment analysis assessed as a significant risk calls for significant judgments, which the external auditor must make itself. Internal auditors may not provide direct assistance with procedures that involve significant judgments or higher assessed risks needing more than limited judgment, however good their reporting line.",
          ),
        ],
        [
          cell("P-4 Vouching fuel expense"),
          pick(
            [
              "Appropriate, once Thornlea and the internal auditors give the written agreements that direct assistance requires",
              "Appropriate without any written agreements, because the work will be supervised",
              "Not appropriate, because direct assistance is not permitted in an audit of a nonissuer",
              "Not appropriate, because internal auditors may provide direct assistance only with tests of controls",
            ],
            "Appropriate, once Thornlea and the internal auditors give the written agreements that direct assistance requires",
            "Vouching a sample the team selects is a low-judgment procedure, the two auditors face no stated threat to objectivity, and internal audit has not reported on fuel expense. Before using direct assistance, the auditor obtains Thornlea's written agreement that the internal auditors may follow its instructions without interference, and the internal auditors' written agreement to keep the matters confidential and report threats to their objectivity. None has been obtained yet.",
          ),
        ],
        [
          cell("S-1 Management's actuary"),
          pick(
            [
              "Evaluate the actuary's competence, capabilities and objectivity, understand the work, and evaluate it as audit evidence",
              "Agree in writing with the actuary on the nature, scope and objectives of the work, as for an auditor's specialist",
              "Accept the actuary's measurement without further evaluation, because the actuary is credentialed",
              "Treat the pension obligation as a scope limitation, because it was measured by management's specialist",
            ],
            "Evaluate the actuary's competence, capabilities and objectivity, understand the work, and evaluate it as audit evidence",
            "Ostley works for Thornlea, so it is a management's specialist. Under AU-C 500 the auditor evaluates its competence, capabilities and objectivity, obtains an understanding of its work, and evaluates whether the work is appropriate evidence for the pension assertions. A written agreement on scope is for an auditor's own specialist.",
          ),
        ],
        [
          cell("S-2 The appraiser's projections"),
          pick(
            [
              "Ask the appraiser to update the projections for current throughput, or perform additional procedures, before using the findings",
              "Accept the findings, because the appraiser has the expertise the engagement team lacks",
              "Use management's impairment analysis instead, because the appraiser's findings are inconsistent with other evidence",
              "Express a qualified opinion because of a scope limitation",
            ],
            "Ask the appraiser to update the projections for current throughput, or perform additional procedures, before using the findings",
            "The auditor evaluates whether an auditor's specialist's findings, assumptions and source data are relevant and reasonable and consistent with other evidence. Throughput from Year 1 ignores the 35% decline after the largest customer left, so the auditor agrees with the appraiser on further work or performs more procedures itself. A scope limitation arises only if the matter cannot be resolved.",
          ),
        ],
        [
          cell("S-3 Reference to the appraiser in the draft report"),
          pick(
            [
              "Remove the reference to the appraiser",
              "Keep the reference, because it shows that responsibility for the valuation is shared",
              "Keep the reference, and name the appraiser in an other-matter paragraph",
              "Keep the reference, because the appraiser was engaged by our firm",
            ],
            "Remove the reference to the appraiser",
            "The auditor does not refer to an auditor's specialist in a report with an unmodified opinion: readers might take it as a qualification or as a division of responsibility, and the auditor alone is responsible for the opinion.",
          ),
        ],
        [
          cell("S-4 The firm's IT auditors"),
          pick(
            [
              "Direct, supervise and review their work as members of the engagement team",
              "Evaluate their work as the work of a management's specialist",
              "Evaluate their work as the work of the internal audit function",
              "Refer to their work in the auditor's report",
            ],
            "Direct, supervise and review their work as members of the engagement team",
            "IT auditors from the audit firm are members of the engagement team. Their work is directed, supervised and reviewed like that of any other team member, and they are subject to the firm's independence and quality management requirements.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-AUD-00020",
    title: "Related parties and accounting estimates: identifying risks",
    blueprint: "II-G-3",
    skill: "Application",
    reference: "/aud/auditing-specific-accounts-and-transactions/auditing-related-parties",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "list",
        "Management's Related Party List",
        fields(
          ["From:", "Gordon Pryce, CFO, Ravelston Hardwood Flooring Inc."],
          ["To:", "Audit senior"],
          ["Date:", "November 2, Year 2"],
          ["Subject:", "Related parties for Year 2"],
        ),
        p("As you requested, these are our related parties and our dealings with them in Year 2:"),
        ol(
          "Marcus Ravelston, our founder and CEO, owns 62% of our voting shares.",
          "RLM Properties LLC, which Marcus owns, leases our main plant to us for $480,000 a year.",
        ),
        p("There are no other related parties or related party transactions."),
        p("Gordon"),
      ),
      exhibit(
        "findings",
        "Notes from Audit Procedures",
        p("**Ravelston Hardwood Flooring Inc.**\n**Matters noted during interim procedures, Year 2 audit**"),
        table(
          ["Ref", "Source", "Matter"],
          [
            [
              "N-1",
              "Lease file",
              "The lease with RLM Properties LLC runs to Year 9 at $40,000 a month. Management's draft note describes the lease and the rent.",
            ],
            [
              "N-2",
              "Bank confirmation",
              "Ravelston guarantees a $1,500,000 line of credit of Ashvale Cabinetry LLC. State business records list Ashvale's sole owner as Elena Voss, the wife of Gordon Pryce, Ravelston's CFO.",
            ],
            [
              "N-3",
              "Sales analysis",
              "Dunmore Home Centers bought 32% of Ravelston's output in Year 2, on Ravelston's standard terms. Dunmore owns no Ravelston shares and has no seat on its board.",
            ],
            [
              "N-4",
              "Board minutes, December 18, Year 2",
              "The board approved the sale of 40 acres of undeveloped land, carried at $1,800,000, to Thistlecombe Holdings LLC for $2,900,000, payable in five years with no interest. Thistlecombe was organized in November, Year 2, and its registered address is Marcus Ravelston's home address.",
            ],
            [
              "N-5",
              "Shareholder register",
              "Sallowfield Ventures LP holds 7% of the voting shares. It has no board seat, no other agreement with Ravelston, and no dealings with it.",
            ],
          ],
          { widths: [50, 150, null] },
        ),
      ),
      exhibit(
        "estimates",
        "Significant Estimates",
        p("**Ravelston Hardwood Flooring Inc.**\n**Summary of significant accounting estimates, December 31, Year 2 (draft)**\nOverall materiality: $350,000"),
        table(
          ["Ref", "Estimate", "Amount ($)", "Notes"],
          [
            [
              "E-1",
              "Depreciation of plant machinery",
              "1,140,000",
              "Straight-line over 5 to 15 years. Lives and method unchanged; recent disposals occurred close to the end of their estimated lives.",
            ],
            [
              "E-2",
              "Remediation of the former finishing plant",
              "800,000",
              "The state regulator will choose one of three cleanup methods, probably in Year 4. An environmental engineering firm has estimated their costs at $800,000, $2,700,000 and $6,000,000. No amount in the range is a better estimate than any other, so the minimum is accrued.",
            ],
            [
              "E-3",
              "Allowance for credit losses",
              "1,620,000",
              "Produced by a spreadsheet model that consultants built, with more than 30 linked inputs: probabilities of default and loss rates from three outside data providers, mapped to each customer by credit rating and combined with Ravelston's aging data invoice by invoice. Management applies the providers' rates without adjustment. Write-offs have been small and steady for ten years.",
            ],
            [
              "E-4",
              "Goodwill of the Portland retail reporting unit",
              "2,600,000",
              "Annual impairment test. The unit's fair value, from a discounted cash flow model built on its steady results of the last five years, exceeds its carrying amount, so no impairment is recorded. Market data supports discount rates of 8% to 11% for comparable companies; management used 9.5%, the midpoint, as in prior years. At 10%, the unit's carrying amount would exceed its fair value by $1,200,000, and that impairment would be recorded.",
            ],
            [
              "E-5",
              "Inventory obsolescence reserve",
              "410,000",
              "Reduced in December from 6% to 2% of inventory, with no change in method. Slow-moving items rose 20% during Year 2, and sales patterns did not change. The reduction lifts pretax income just above the level that triggers the CEO's bonus.",
            ],
          ],
          { widths: [50, 190, 110, null], align: ["left", "left", "right", "left"] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Ravelston Hardwood Flooring Inc., a nonissuer, for the year ending December 31, Year 2. You are the audit senior, completing the team's identification of risks related to related parties and to accounting estimates.",
      ),
      p(
        "**Part 1.** For each matter in column A, select in column B how it bears on Ravelston's related party relationships. " +
          ANY_TIMES,
      ),
      grid("related-parties", [400, 420], [
        [head("Matter"), head("Related party assessment")],
        [
          cell("N-1 Lease of the main plant from RLM Properties LLC"),
          relatedParty(
            "Related party that management identified",
            "RLM is owned by the CEO, a member of management and a principal owner, so it is a related party, and it is on the CFO's list. The team still reads the lease and tests the disclosure, but the relationship itself was disclosed.",
          ),
        ],
        [
          cell("N-2 Guarantee of Ashvale Cabinetry LLC's line of credit"),
          relatedParty(
            "Related party, or an indicator of one, that management did not identify",
            "The CFO's wife is a member of management's immediate family, and Ashvale, which she owns outright, is under her control, so a guarantee of its debt is a related party transaction. The CFO's list leaves it out, so the team asks management to identify all dealings with Ashvale and why its controls did not identify them.",
          ),
        ],
        [
          cell("N-3 Sales to Dunmore Home Centers"),
          relatedParty(
            "Not a related party",
            "Heavy dependence on a customer is a concentration, not a related party relationship. Dunmore has no ownership, board seat or other means of influencing Ravelston's policies and buys on standard terms.",
          ),
        ],
        [
          cell("N-4 Sale of land to Thistlecombe Holdings LLC"),
          relatedParty(
            "Related party, or an indicator of one, that management did not identify",
            "A newly formed buyer registered at the CEO's home address, a price $1,100,000 above carrying amount ($2,900,000 - $1,800,000) approved in the last two weeks of the year, and five years to pay with no interest are strong indicators that Thistlecombe is related to the CEO. It is a significant unusual transaction that is missing from the list.",
          ),
        ],
        [
          cell("N-5 Sallowfield Ventures LP"),
          relatedParty(
            "Not a related party",
            "Principal owners are those holding more than 10% of the voting interests. Sallowfield holds 7%, with no board seat or other means of influence, so it is not a related party.",
          ),
        ],
      ]),
      p("**Part 2.** Select the most appropriate next step for matter N-4."),
      grid("next-step", [400, 420], [
        [head("Matter"), head("Next step")],
        [
          cell("N-4 Sale of land to Thistlecombe Holdings LLC"),
          pick(
            [
              "Ask management who owns Thistlecombe and why the sale was made, read the sale agreement, and evaluate the business purpose, authorization and accounting of the sale",
              "Confirm the $2,900,000 note receivable with Thistlecombe and, if the reply agrees, take no further action",
              "Accept the CFO's statement that Thistlecombe is not related to Ravelston",
              "Disclaim an opinion, because a related party that management did not disclose has been found",
            ],
            "Ask management who owns Thistlecombe and why the sale was made, read the sale agreement, and evaluate the business purpose, authorization and accounting of the sale",
            "For a significant unusual transaction that may involve an undisclosed related party, the auditor inquires, reads the underlying agreement, and evaluates whether the transaction has a business purpose and was properly authorized and accounted for. A confirmation from a party that may be controlled by the CEO, or the word of the officer who left Ashvale off the list, is not enough, and an opinion is considered only after the facts are known.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each estimate in column A, select in column B the inherent risk factor that the facts point to most strongly, or indicate that none stands out. " +
          ANY_TIMES,
      ),
      grid("estimates", [400, 420], [
        [head("Estimate"), head("Inherent risk factor")],
        [
          cell("E-1 Depreciation of plant machinery"),
          riskFactor(
            "None stands out: lower inherent risk",
            "Straight-line depreciation of standard machinery, with unchanged lives that disposals have borne out, is simple to compute, depends on little judgment and has a narrow range of outcomes. It sits at the lower end of the spectrum.",
          ),
        ],
        [
          cell("E-2 Remediation of the former finishing plant"),
          riskFactor(
            "Estimation uncertainty",
            "The amount depends on a regulator's future decision that management does not control, and the engineers' costs run from $800,000 to $6,000,000. However carefully it is made, the estimate cannot be measured precisely, which is estimation uncertainty. The costs come from the engineers rather than from management's judgment, and accruing the minimum when no amount in the range is a better estimate follows GAAP, so neither subjectivity nor bias stands out.",
          ),
        ],
        [
          cell("E-3 Allowance for credit losses"),
          riskFactor(
            "Complexity",
            "A spreadsheet model with more than 30 linked inputs, drawing rates from three outside providers, mapping each customer to them and combining them with invoice-level aging, is complex in both method and data, which raises the risk of error in building or running it. Management makes no adjustments of its own and losses have been steady, so subjectivity and estimation uncertainty do not stand out.",
          ),
        ],
        [
          cell("E-4 Goodwill of the Portland retail reporting unit"),
          riskFactor(
            "Subjectivity",
            "The test turns on the discount rate chosen from the 8% to 11% range that market data supports, and the choice decides whether an impairment of $1,200,000 is recorded: none at 9.5%, $1,200,000 at 10%. Judgment in selecting an assumption is subjectivity. Management used the midpoint, as in prior years, so the facts do not point to bias, and the cash flows rest on steady results.",
          ),
        ],
        [
          cell("E-5 Inventory obsolescence reserve"),
          riskFactor(
            "Susceptibility to management bias",
            "Cutting the reserve from 6% to 2% while slow-moving items rose 20% and circumstances did not change, in a way that lifts income just past the CEO's bonus threshold, is an indicator of possible management bias, and possibly fraud.",
          ),
        ],
      ]),
    ],
  },
];
