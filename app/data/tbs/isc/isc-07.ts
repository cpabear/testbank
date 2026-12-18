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
  rp,
  rul,
  segment,
  table,
  ul,
} from "../build";

/*
 * ISC task-based simulations TBS-ISC-00061 to TBS-ISC-00070: reconciling a
 * procure-to-pay process to its documentation, choosing work for RPA and
 * outsourcing, backup schedules against recovery objectives, change control
 * in a CI/CD pipeline, threats from outside connections, identity and access
 * design, controls over personal data, SOC 2 access control test results, a
 * draft SOC 2 system description, and modifications to a SOC 1 opinion.
 */

const DRS =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-ISC-00061: reconciling procure-to-pay to its documentation ------ */

const FINDING = ["No difference", "Documentation update", "Process inefficiency", "Control gap", "Deviation"];
const finding = picker(FINDING);

const P2P_CONTROLS = [
  "Purchasing manager approval, in ERP workflow, of each purchase order of $25,000 or more before it is sent",
  "Release of held invoices only by the two users in the AP Supervisor role, once the buyer confirms in writing",
  "A duplicate check that strips prefixes, spaces, and leading zeros from invoice numbers before comparing them",
  "A sequence check on the check numbers used in each weekly payment run",
  "Monthly reconciliation of the AP subledger to the general ledger control account",
  "A range check that rejects any vendor invoice of more than $100,000",
  "A 2% unit price tolerance in the ERP's three-way match, with changes to it approved and tested",
  "The daily printout of the Invoices Entered report, filed in the AP office",
  "The treasurer's agreement of the bank batch's record count and total to the approved payment proposal",
];
const p2pControl = picker(P2P_CONTROLS);

/* ---- TBS-ISC-00062: choosing work for RPA, bot controls, and outsourcing -- */

const BOT_FIT = [
  "Suitable for a bot",
  "Not suitable: the work calls for judgment",
  "Not suitable: the inputs are not in a consistent electronic format",
  "Not suitable: the screens or files it uses are about to change",
  "Not suitable: the work runs too few times a year to be worth a bot",
  "Configure the existing system's feature instead of building a bot",
];
const botFit = picker(BOT_FIT);

const BOT_CONTROLS = [
  "Require multifactor authentication for the senior accountant's ERP account and review its sign-ins each quarter",
  "Route unmatched statements to a queue owned by a named accounts payable team with a deadline for clearing it",
  "Obtain a SOC 1 Type 2 report from Botwright Automation each year",
  "Give the bot its own service account with only the ERP rights needed to post commissions",
  "Have the bot retry each unmatched statement every night until it matches",
  "Keep the bot's password in the enterprise vault, which supplies it at run time, and change the exposed password",
  "Have an accountant re-key a sample of the bot's postings each month",
  "Make changes in the automation test environment, approved by the process owner and moved to production by IT",
];
const botControl = picker(BOT_CONTROLS);

/* ---- TBS-ISC-00063: backup schedules against the RPO and RTO ------------- */

const OBJECTIVES_MET = ["The RPO only", "The RTO only", "Both", "Neither"];
const objectivesMet = picker(OBJECTIVES_MET);

/* ---- TBS-ISC-00064: testing change control in a CI/CD pipeline ----------- */

const DEPLOY_RESULT = [
  "No exception",
  "Pipeline configuration changed without an approved pull request",
  "Handled as an emergency although it did not qualify as one",
  "Merged without approval by an engineer other than the author",
  "Emergency change not approved until after the next business day",
  "Emergency change with no approval from the on-call manager",
  "Reached production outside the pipeline, with no ticket",
  "Deployed although a required pipeline stage failed",
];
const deployResult = picker(DEPLOY_RESULT);

const PARAM_RESULT = [
  "No exception",
  "Changed with no approved ticket",
  "Approved, but not through a change ticket",
  "Approved first, but not by the chief credit officer",
  "Changed before the chief credit officer approved it",
];
const paramResult = picker(PARAM_RESULT);

/* ---- TBS-ISC-00065: threats from outside connections and to assets ------- */

const THREATS = [
  "Credential stuffing against a customer portal",
  "A compromised partner system sending bad data or commands",
  "Business email compromise",
  "Misconfigured cloud storage that anyone online can read",
  "A software supply chain compromise",
  "A compromised vendor used as a way into Varrick's network",
  "Denial of service against Varrick's internet connection",
  "A shared responsibility gap in the cloud",
  "Default credentials on connected plant devices",
];
const threat = picker(THREATS);

const RESPONSES = [
  "Make Varrick's IT team responsible for patching the virtual servers' operating system",
  "Add a web application firewall and rate limiting in front of the customer portal",
  "Call the customer at a number already on file before acting on new payment details",
  "Install updates only from the vendor's own site after verifying the digital signature",
  "Train every employee each year to spot phishing emails and phone scams before acting",
  "Cut the vendor's rights to what its contract needs and require MFA on its console",
  "Rely on Altamira Cloud's SOC 2 Type 2 report to cover patching of the design servers",
  "Limit the partner's API account to posting shipment status and authenticate each call",
  "Change the default passwords and move the controllers to a separate plant network",
];
const response = picker(RESPONSES);

/* ---- TBS-ISC-00066: authentication, authorization models, P/D/C ----------- */

const IAM_DESIGNS = [
  "Role-based access control, with one role for each job function",
  "Push notifications to an authenticator app, with number matching",
  "A separate administrator account for each person, checked out from a vault for a limited time, with sessions recorded",
  "Federation with the partner's identity provider under the trust agreement",
  "Discretionary access control, with each record's owner granting access",
  "FIDO2 security keys for every sign-in",
  "A Castlemere account for every outside person, created and removed by the help desk when the partner emails a request",
  "Single sign-on through the corporate identity provider, with MFA at that sign-in",
  "One-time codes sent by text message at every sign-in",
  "Attribute-based access control, evaluated on each request",
];
const iamDesign = picker(IAM_DESIGNS);

const PDC = ["Preventive", "Detective", "Corrective"];
const pdc = picker(PDC);

/* ---- TBS-ISC-00067: reviewing a member data handling procedure ----------- */

/* ---- TBS-ISC-00068: SOC 2 CC6.2 test results, design and operation ------- */

const CONTROL_CONCLUSION = ["Operated effectively", "Did not operate effectively", "Test 15 more, then conclude"];
const controlConclusion = picker(CONTROL_CONCLUSION);

/* ---- TBS-ISC-00069: reviewing a draft SOC 2 system description ----------- */

/* ---- TBS-ISC-00070: forming the opinion in a SOC 1 Type 2 report --------- */

const SOC1_OPINION = [
  "Unmodified",
  "Unmodified, adding an emphasis-of-matter paragraph on it",
  "Qualified: except for the effects of the matter",
  "Qualified: except for the possible effects of the matter",
  "Adverse",
  "Disclaimer of opinion",
];
const soc1Opinion = picker(SOC1_OPINION);

const OPINION_PART = [
  "The opinion on the fair presentation of the description",
  "The opinion on the suitability of the controls' design",
  "The opinion on the operating effectiveness of the controls",
  "All three opinions: the description, design, and operation",
];
const opinionPart = picker(OPINION_PART);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-ISC-00061",
    title: "Reconciling a procure-to-pay process to its documentation: walkthrough differences and processing integrity controls",
    blueprint: "I-A-2",
    skill: "Analysis",
    reference: "/isc/data-management/reconciling-and-improving-processes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "narrative",
        "Procure-to-Pay Narrative",
        p("**Brackenfield Foodservice Supply, Inc.**\n**Process documentation: procure to pay**\nApproved by the controller. Last updated January 15, Year 1."),
        ol(
          "**Purchase orders.** A buyer creates each purchase order (PO) in the ERP system. A PO of $25,000 or more routes through ERP workflow to the purchasing manager, and the ERP will not send it to the vendor until the manager approves it.",
          "**Receiving.** Warehouse staff count the goods that arrive and record the quantity received against the PO in the ERP.",
          "**Invoice entry.** Vendors mail or email their invoices to accounts payable (AP), where a clerk keys each one into the ERP against its PO. The ERP rejects an invoice that does not refer to an open PO.",
          "**Duplicate check.** The ERP blocks an invoice whose vendor number and invoice number match an invoice already recorded.",
          "**Three-way match.** The ERP compares each invoice with its PO and receiving record. An invoice whose unit price is more than 2% above the PO price, or whose quantity is more than 2% above the quantity received, is placed on hold. The AP supervisor releases a held invoice only after the buyer confirms the difference in writing.",
          "**Daily report.** At the end of each day, an AP clerk prints the Invoices Entered report and files it in the AP office.",
          "**Payment.** Each Tuesday, the ERP prepares a payment proposal of approved invoices that are due, and the controller reviews and approves it in the ERP. A treasury analyst exports the ACH payment file and uploads it to the bank portal. Before releasing the batch, the treasurer agrees the bank batch's record count and total to the approved proposal and initials the bank's batch report.",
          "**Reconciliation.** Within 10 business days after each month-end, the AP supervisor reconciles the AP subledger to the general ledger control account, and the controller reviews and signs the reconciliation.",
        ),
      ),
      exhibit(
        "config",
        "ERP Configuration Report",
        p("**Brackenfield Foodservice Supply, Inc.**\n**ERP settings: purchasing and accounts payable**\nPrinted November 9, Year 2. The ERP went live on February 2, Year 1."),
        table(
          ["Setting", "Value", "Last changed"],
          [
            ["PO approval workflow threshold", "$25,000", "Go-live"],
            ["Invoice must refer to an open PO", "Yes", "Go-live"],
            ["Invoice entry channels", "Manual entry; EDI (40 vendors)", "April 6, Year 2 (change CHG-0688, tested and approved by the CFO)"],
            ["Validations applied to EDI invoices", "Same as manual entry: open PO, duplicate check, three-way match", "April 6, Year 2 (CHG-0688)"],
            ["Duplicate check fields", "Vendor number and invoice number, exact match", "Go-live"],
            ["Price tolerance (unit price above PO price)", "10%", "Go-live"],
            ["Quantity tolerance (quantity above quantity received)", "2%", "Go-live"],
            ["Role allowed to release held invoices", "AP Supervisor (2 users)", "Go-live"],
          ],
          { widths: [250, 250, null] },
        ),
      ),
      exhibit(
        "walkthrough",
        "Walkthrough Notes",
        p("**Brackenfield Foodservice Supply, Inc.: internal audit**\n**Procure-to-pay walkthrough, November 10 to 13, Year 2**\nAP processes about 2,300 invoices a month from 640 active vendors."),
        table(
          ["Ref.", "What we traced, observed, or inspected"],
          [
            [
              "W-1",
              "PO 40-2291 for $41,800 of frozen seafood from Penmore Seafood Co. The ERP workflow log shows the purchasing manager's approval on November 3, before the PO was sent the same day. Receiving recorded the full quantity, and the invoice matched the PO and the receipt.",
            ],
            [
              "W-2",
              "About 40% of invoices now arrive by EDI from 40 large vendors and post to the ERP without being keyed. We traced an EDI invoice from Kinsale Paper Products: the ERP checked it against an open PO and its receipt and placed it on hold for a quantity difference until the buyer confirmed it. The narrative mentions only mailed and emailed invoices.",
            ],
            [
              "W-3",
              "Fenmarsh Produce invoice 77104 billed 600 cases of romaine at $32.10 a case against a PO price of $30.00 a case for 600 cases received. The ERP matched the invoice without a hold, and it was paid in full on October 21.",
            ],
            [
              "W-4",
              "Skelton Dairy's invoice for $14,260 was keyed as INV-58817 on September 8 and again as 58817 on September 22. The ERP accepted both, and both were paid. Skelton refunded the second payment on October 30 after AP asked about a credit balance.",
            ],
            [
              "W-5",
              "The AP clerk prints the Invoices Entered report each evening and files it in a binder. No one reviews the binder, and the same report can be run in the ERP for any date.",
            ],
            [
              "W-6",
              "We inspected the bank's batch reports for the four October payment runs. The treasurer's initials and agreement to the approved proposal appear on the October 6 and October 20 reports only. The treasurer said that on October 13 and October 27 the bank's cutoff was near, so the batch was released first and not compared afterward.",
            ],
          ],
          { widths: [60, null] },
        ),
      ),
    ],
    body: [
      p(
        "Brackenfield Foodservice Supply, Inc., a privately held distributor of food and kitchen supplies to restaurants, has a December 31 year-end. You are an internal auditor. The audit committee asked internal audit to walk through the procure-to-pay process, compare it with the process documentation and the ERP's settings, and recommend improvements to the controls that keep invoice and payment processing complete, valid, and accurate.",
      ),
      p(
        "**Part 1.** For each walkthrough note in column A, select in column B how internal audit should classify the difference between the process as documented in the narrative and the process as it operates. " +
          ANY_TIMES,
      ),
      grid("differences", [470, 345], [
        [head("Walkthrough note"), head("Classification")],
        [
          cell("W-1. Approval of PO 40-2291 for $41,800"),
          finding(
            "No difference",
            "The PO was over $25,000, and the ERP workflow log shows the purchasing manager's approval before it was sent, exactly as step 1 and the configured $25,000 threshold require. The process matches the documentation.",
          ),
        ],
        [
          cell("W-2. Invoices received by EDI"),
          finding(
            "Documentation update",
            "EDI is a new channel the narrative does not describe, but it came in through a tested change approved by the CFO, and the configuration report and the traced invoice show it applies the same open PO, duplicate, and three-way match validations. The process changed for a good reason and the risk is still covered, so the narrative should be updated. It is not a control gap, because no control was lost.",
          ),
        ],
        [
          cell("W-3. Fenmarsh Produce invoice 77104"),
          finding(
            "Control gap",
            "The invoice price was ($32.10 - $30.00) ÷ $30.00 = 7% above the PO, over the documented 2% tolerance, yet the ERP matched it because the tolerance has been set at 10% since go-live. The documented control was never put in place, so the match would pass such invoices however well it ran: a design problem, not a deviation.",
          ),
        ],
        [
          cell("W-4. Skelton Dairy invoice paid twice"),
          finding(
            "Control gap",
            "The duplicate check worked exactly as configured: it compares vendor and invoice number for an exact match, and INV-58817 and 58817 are not identical. A check that misses a duplicate keyed in a different format would fail even when performed perfectly, which is a design gap, not a deviation.",
          ),
        ],
        [
          cell("W-5. Daily printout of the Invoices Entered report"),
          finding(
            "Process inefficiency",
            "Nobody reviews the binder, so the printout prevents and detects nothing, and the same report is available in the ERP for any date. A step that adds cost but no control is an inefficiency to eliminate, not a control gap.",
          ),
        ],
        [
          cell("W-6. Bank batches released on October 13 and October 27"),
          finding(
            "Deviation",
            "Agreeing the batch's record count and total to the approved proposal before release is a well-designed control, and it was performed on October 6 and 20. Skipping it on the other two runs is a failure in operation, a deviation, not a missing control.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each risk in column A, select in column B the control that would most directly prevent or detect it. " +
          ANY_TIMES,
      ),
      grid("controls", [380, 435], [
        [head("Risk"), head("Control")],
        [
          cell("An invoice priced well above its PO is matched and paid without anyone questioning the price."),
          p2pControl(
            "A 2% unit price tolerance in the ERP's three-way match, with changes to it approved and tested",
            "The match is the control that compares the invoice price with the PO, so setting its tolerance at the documented 2% would have held the Fenmarsh invoice. Bringing the setting under change management keeps it from drifting again. The hold release role matters only once an invoice is held, and the 10% setting means it never is.",
          ),
        ],
        [
          cell("The same vendor invoice is recorded twice, with its number keyed in a different format."),
          p2pControl(
            "A duplicate check that strips prefixes, spaces, and leading zeros from invoice numbers before comparing them",
            "Comparing invoice numbers only after removing prefixes, spaces, and leading zeros would have matched INV-58817 with 58817 and blocked the second Skelton invoice. The subledger reconciliation would not find it, because a duplicate is recorded in both ledgers.",
          ),
        ],
        [
          cell("Payments are added to or dropped from the payment file after the controller approves the proposal."),
          p2pControl(
            "The treasurer's agreement of the bank batch's record count and total to the approved payment proposal",
            "Agreeing the count and total of what the bank will pay to what the controller approved, before release, detects added or dropped payments. This control already exists; W-6 shows it must be enforced. Brackenfield pays by ACH, so a check sequence test does not apply.",
          ),
        ],
        [
          cell("Invoices recorded in the AP subledger never reach the general ledger because an interface batch fails."),
          p2pControl(
            "Monthly reconciliation of the AP subledger to the general ledger control account",
            "Reconciling the subledger to the control account each month detects invoices that reached one ledger but not the other. The control is in step 8 and nothing in the walkthrough suggests a difference.",
          ),
        ],
      ]),
      p("**Part 3.** Select the response in column B."),
      grid("next-step", [380, 435], [
        [head("Question"), head("Response")],
        [
          cell("What should internal audit do next about W-6?"),
          pick(
            [
              "Conclude that the control operated effectively in Year 2, since the treasurer releases every batch personally",
              "Rely on the monthly AP subledger reconciliation to compensate for the comparisons that were skipped",
              "Select payment runs from across Year 2 and inspect each batch report for the treasurer's comparison",
              "Reclassify W-6 as a control gap and recommend that the comparison be redesigned before any testing",
            ],
            "Select payment runs from across Year 2 and inspect each batch report for the treasurer's comparison",
            "A walkthrough that finds a deviation shows the control failed at least once; the next question is how often, which takes inspecting payment runs from across the period. The subledger reconciliation cannot compensate, because the subledger and the ledger both record what the ERP approved, not what the bank paid. The design is sound, so it is not a gap.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00062",
    title: "Improving finance processes: selecting work for RPA, bot controls and outsourcing",
    blueprint: "I-A-2",
    skill: "Application",
    reference: "/isc/data-management/reconciling-and-improving-processes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "standard",
        "Finance Automation Standard",
        p("**Alderwick Hotel Group, Inc.**\n**Finance automation standard (excerpt)**\nOwner: chief financial officer. Effective March 1, Year 2."),
        p("**1. Purpose.** This standard sets how Finance chooses, builds, and runs software robots (bots) and how it engages outside providers to perform finance processes."),
        p(
          "**2. Selecting work for a bot.** A process may be proposed for a bot when every decision in it follows written rules, its inputs arrive in a consistent electronic format, the screens and files it uses are not scheduled to change within the next 12 months, and it runs at least 200 times a year. Before approving a bot, the Automation Review Board confirms that no standard feature of a system Alderwick already licenses can do the work. Where one can, the feature is configured instead.",
        ),
        p(
          "**3. Ownership.** Each bot has a process owner in Finance who is accountable for its output. Bots are built and maintained by Botwright Automation, LLC under a time-and-materials contract.",
        ),
        p(
          "**4. Outside providers.** A provider that will process transactions affecting Alderwick's financial statements must give Alderwick, each year, a service auditor's report that covers the provider's controls over that processing. Internal Audit reviews each report within 30 days after it is received.",
        ),
      ),
      exhibit(
        "candidates",
        "Automation Candidates",
        p("**Alderwick Hotel Group, Inc.: finance transformation**\n**Candidates submitted for the Automation Review Board, June 2, Year 2**"),
        table(
          ["Ref.", "Process", "What the work involves"],
          [
            [
              "T-1",
              "Online travel agency commissions",
              "Each week, each of the 26 hotels downloads a commission statement from each of 3 online travel agencies, a CSV file whose layout has not changed since Year 1, matches each booking to the central reservation system by confirmation number, and keys the commission into the ERP. About 4,000 statements a year. The agencies' systems cannot connect to the ERP.",
            ],
            [
              "T-2",
              "Guest damage charges",
              "The front office manager reviews housekeeping photos and notes and decides whether to charge a guest for room damage, and how much, under guidelines that leave the amount to the manager. About 900 cases a year.",
            ],
            [
              "T-3",
              "Local supplier invoices",
              "About 30,000 paper invoices a year from 300 local food and beverage suppliers, each with its own layout, are scanned at the hotels and keyed by accounts payable clerks.",
            ],
            [
              "T-4",
              "Matching supply invoices",
              "Clerks compare each hotel supply invoice with its purchase order and receiving record on screen, about 18,000 a year. Alderwick's licensed ERP purchasing module includes an automatic three-way match with tolerances, which has never been turned on.",
            ],
            [
              "T-5",
              "Nightly revenue posting",
              "Each night, a night auditor copies each hotel's revenue totals from the property management system's daily report into a journal entry in the ERP, about 9,500 entries a year. Every hotel moves to a new property management system, with new screens and reports, in October, Year 2.",
            ],
            [
              "T-6",
              "Utility accruals",
              "Each month, each hotel's chief engineer estimates the utility cost not yet billed, using meter readings, the weather, and occupancy, and accounting records the accrual. 312 accruals a year.",
            ],
          ],
          { widths: [55, 170, null] },
        ),
      ),
      exhibit(
        "pilot",
        "Pilot Review Notes",
        p("**Alderwick Hotel Group, Inc.: internal audit**\n**Review of the COMM-BOT pilot (commission statements at 3 hotels), July 14, Year 2**"),
        ol(
          "COMM-BOT signs in to the ERP as the senior accountant who requested it. The accountant's ERP role can also approve vendor invoices and change vendor records. The ERP's logs cannot show which postings the bot made and which the accountant made.",
          "The ERP password the bot uses is written in its script, which the 5 Botwright developers who work on Alderwick's bots can read.",
          "On May 12, a Botwright developer changed the bot's field mapping directly in production to fix a failed run. The change was not tested, and the process owner learned of it afterward.",
          "Statements the bot cannot match are emailed to a shared mailbox that no team monitors. On July 10, it held 31 statements, the oldest 6 weeks old.",
          "The bot posted 1,140 commission lines in June, and the 25 lines we traced to the agencies' statements were posted correctly.",
        ),
      ),
      exhibit(
        "outsourcing",
        "Outsourcing Proposal",
        fields(
          ["From", "Treasurer"],
          ["To", "Chief financial officer; internal audit director"],
          ["Date", "November 30, Year 2"],
          ["Subject", "Outsourcing group sales billing and collections"],
        ),
        p(
          "Starting January 1, Year 3, Calderon Receivables Partners, Inc. would bill our group sales customers, apply their payments, and send us the cash and a daily file that updates our accounts receivable. Group sales billed $46 million last year. Calderon runs its billing system on servers operated by Cressing Cloud Hosting, Inc.",
        ),
        p(
          "Calderon gave us its most recent report, a SOC 1 Type 2 report on its billing and collections system for October 1, Year 1, to September 30, Year 2, with an unmodified opinion. Calderon's examinations always cover the twelve months to September 30. The report presents Cressing by the carve-out method and lists complementary user entity controls, including one that user entities review each month's aging report and approve the write-offs Calderon proposes. Calderon also has a SOC 2 Type 2 report on security and availability and a SOC 3 report. Our fiscal year ends December 31.",
        ),
      ),
    ],
    body: [
      p(
        "Alderwick Hotel Group, Inc. owns and operates 26 hotels and has a December 31 year-end. You are an IT auditor in Alderwick's internal audit department, advising the finance transformation team, which is choosing processes to automate, fixing a pilot bot, and considering outsourcing group sales billing and collections.",
      ),
      p(
        "**Part 1.** For each candidate in column A, select in column B the decision that Alderwick's standard and the facts support. " + ANY_TIMES,
      ),
      grid("candidates", [330, 485], [
        [head("Candidate"), head("Decision")],
        [
          cell("T-1. Online travel agency commissions"),
          botFit(
            "Suitable for a bot",
            "The work follows fixed rules (match by confirmation number, key the commission), arrives as CSV files in a layout unchanged since Year 1, runs about 4,000 times a year, and moves data between systems that cannot connect. It reads the central reservation system, not the property management systems being replaced in October. That is the stable, high-volume, rule-based work RPA suits.",
          ),
        ],
        [
          cell("T-2. Guest damage charges"),
          botFit(
            "Not suitable: the work calls for judgment",
            "Whether to charge, and how much, is left to the manager's judgment of photos and notes. A bot follows fixed rules and cannot weigh each case, so the volume of 900 a year does not help.",
          ),
        ],
        [
          cell("T-3. Local supplier invoices"),
          botFit(
            "Not suitable: the inputs are not in a consistent electronic format",
            "The invoices are paper scans in 300 different layouts. A bot reads screens and files the way a person does and needs inputs in a consistent electronic format, which these are not, however high the volume.",
          ),
        ],
        [
          cell("T-4. Matching supply invoices"),
          botFit(
            "Configure the existing system's feature instead of building a bot",
            "The licensed ERP purchasing module already has an automatic three-way match, so the standard requires configuring it instead of a bot. The control then lives in the system of record, under the ERP's IT general controls, rather than in a bot that reads screens.",
          ),
        ],
        [
          cell("T-5. Nightly revenue posting"),
          botFit(
            "Not suitable: the screens or files it uses are about to change",
            "The work is rule-based and frequent, but every hotel moves to a new property management system with new screens and reports in October, Year 2, within 12 months. A bot built on the old screens would break and need rebuilding.",
          ),
        ],
        [
          cell("T-6. Utility accruals"),
          botFit(
            "Not suitable: the work calls for judgment",
            "Each accrual is the chief engineer's estimate from meter readings, weather, and occupancy, which is judgment, not a written rule. Its 312 accruals a year are above the 200 the standard asks for, so volume is not the reason.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each pilot review note in column A, select in column B the control that would best correct it. " + ANY_TIMES,
      ),
      grid("bot-controls", [330, 485], [
        [head("Pilot review note"), head("Control")],
        [
          cell("Note 1. The bot signs in as the senior accountant."),
          botControl(
            "Give the bot its own service account with only the ERP rights needed to post commissions",
            "A bot needs its own account, so the logs separate its work from the accountant's, with least privilege: it only posts, so it needs no rights to approve invoices or change vendors. Strengthening the accountant's sign-in does nothing about the bot sharing those rights.",
          ),
        ],
        [
          cell("Note 2. The bot's password is in its script."),
          botControl(
            "Keep the bot's password in the enterprise vault, which supplies it at run time, and change the exposed password",
            "Credentials belong in a secured vault the bot draws on at run time, never in a script. Because 5 developers could already read it, the exposed password must also be changed.",
          ),
        ],
        [
          cell("Note 3. A developer changed the mapping in production."),
          botControl(
            "Make changes in the automation test environment, approved by the process owner and moved to production by IT",
            "A bot's rules and mappings need change management like any program: tested outside production, approved by the process owner, and moved by someone other than the developer. Re-keying a sample would only detect errors after they were posted.",
          ),
        ],
        [
          cell("Note 4. Unmatched statements sit in an unmonitored mailbox."),
          botControl(
            "Route unmatched statements to a queue owned by a named accounts payable team with a deadline for clearing it",
            "A bot needs monitoring of its exceptions: someone named must own the items it cannot process and clear them promptly, or commissions go unrecorded, as the 31 statements did. Retrying a statement the bot could not match only repeats the same rule, and accurate postings in note 5 do not help the items the bot never posted.",
          ),
        ],
      ]),
      p("**Part 3.** For each question about the outsourcing proposal in column A, select the best response in column B."),
      grid("outsourcing", [330, 485], [
        [head("Question"), head("Response")],
        [
          cell("Which of Calderon's reports meets section 4 of the standard?"),
          pick(
            [
              "The SOC 3 report, because it is the report Calderon makes available to all of its customers",
              "Either SOC report, because both were examined by a service auditor over a period",
              "The SOC 1 Type 2 report, because it covers the operating effectiveness of controls over the billing that feeds Alderwick's receivables",
              "The SOC 2 Type 2 report, because it is the most detailed of the three and covers Calderon's security and availability controls in full",
            ],
            "The SOC 1 Type 2 report, because it covers the operating effectiveness of controls over the billing that feeds Alderwick's receivables",
            "Calderon will process transactions that enter Alderwick's financial statements, so the relevant report is on controls over financial reporting, a SOC 1, and a Type 2 tests operating effectiveness over a period. A SOC 2 addresses security and availability, not the accuracy of billing, and a SOC 3 is a general-use summary.",
          ),
        ],
        [
          cell("How should Alderwick cover the controls at Cressing Cloud Hosting?"),
          pick(
            [
              "Obtain a letter from Cressing's management stating that its controls operated effectively throughout the period",
              "Nothing, because Cressing provides only servers and does not process Alderwick's transactions",
              "Rely on Calderon's SOC 1 Type 2 report, because the carve-out method brings Cressing's controls within the scope of Calderon's examination",
              "Obtain and review Cressing's own service auditor's report, because Calderon's report leaves out Cressing's controls",
            ],
            "Obtain and review Cressing's own service auditor's report, because Calderon's report leaves out Cressing's controls",
            "Under the carve-out method, the subservice organization's controls are excluded from the service organization's report, so the user entity looks to the subservice organization's own report. Calderon's billing runs on Cressing's servers, so Cressing's controls over them matter even though Cressing does not process transactions itself. A management letter is not an examined report.",
          ),
        ],
        [
          cell("Once Calderon starts, what should Alderwick do each year about October 1 to December 31?"),
          pick(
            [
              "Obtain a bridge letter from Calderon's management and decide whether its own procedures are needed",
              "Nothing, because Calderon's report covers 9 months of Alderwick's year and its opinion is unmodified",
              "Wait for the next report, because a report period must match the user entity's fiscal year",
              "Ask Calderon's service auditor to extend its opinion to December 31 each year in a bridge letter",
            ],
            "Obtain a bridge letter from Calderon's management and decide whether its own procedures are needed",
            "Calderon's reports end September 30, so they say nothing about the last 3 months of each Alderwick year. A bridge letter is a statement by the provider's management, not the service auditor, that it knows of no changes or problems since the report period, and because it is not examined, Alderwick considers its own procedures for those months.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00063",
    title: "Backup schedules: restore chains, data loss and restore time against the RPO and RTO",
    blueprint: "I-A-3",
    skill: "Application",
    reference: "/isc/information-systems/availability",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "bia",
        "Recovery Objectives",
        p("**Tansyfield Fresh, Inc.**\n**Business impact analysis: recovery objectives (excerpt)**\nApproved by the chief operating officer, February 26, Year 2."),
        table(
          ["System", "Recovery point objective", "Recovery time objective", "Maximum tolerable downtime"],
          [
            ["OrderHub order database", "2 hours", "6 hours", "12 hours"],
            ["Warehouse management system", "24 hours", "12 hours", "48 hours"],
            ["Payroll", "24 hours", "72 hours", "5 days"],
          ],
          { widths: [220, 150, 150, null] },
        ),
      ),
      exhibit(
        "schedules",
        "Backup Schedules",
        fields(
          ["From", "IT infrastructure manager"],
          ["To", "Internal audit"],
          ["Date", "April 6, Year 2"],
          ["Subject", "OrderHub backup schedules"],
        ),
        p("These are the schedule we run today, the schedule I propose, and the security manager's revision of my proposal. A backup week starts with the full backup at 1:00 a.m. on Sunday."),
        table(
          ["Schedule", "Full backup", "Differential backups", "Incremental backups"],
          [
            ["Current", "Sunday, 1:00 a.m.", "None", "Monday through Saturday, 1:00 a.m."],
            ["Proposed", "Sunday, 1:00 a.m.", "Monday through Saturday, 1:00 a.m.", "Every day at 3:00 a.m. and every 2 hours after, through 11:00 p.m. (11 a day)"],
            [
              "Revised",
              "Sunday, 1:00 a.m.",
              "Every day at 1:00 a.m., 7:00 a.m., 1:00 p.m., and 7:00 p.m., except Sunday at 1:00 a.m., when the full backup runs",
              "Every day at 3:00, 5:00, 9:00, and 11:00, both a.m. and p.m. (8 a day)",
            ],
          ],
          { widths: [90, 130, 250, null] },
        ),
        p(
          "Each backup captures every change made before it starts. Backups are encrypted and written to the backup appliance in the main server room, next to OrderHub's servers. Every night at 2:00 a.m., the appliance copies the backups taken in the previous 24 hours to cloud storage in another region, where they cannot be changed or deleted for 35 days.",
        ),
      ),
      exhibit(
        "restore-test",
        "Restore Test Results",
        p("**Tansyfield Fresh, Inc.: IT operations**\n**OrderHub restore test, March 18, Year 2**"),
        table(
          ["Item", "Measured"],
          [
            ["Size of a full backup", "600 GB"],
            ["Data changed in OrderHub", "2 GB an hour, around the clock, every day; each hour's changes are to different records"],
            ["Reading backup data during a restore, any backup type", "4 GB a minute"],
            ["Mounting, verifying, and applying each backup set, in addition to reading its data", "10 minutes a set"],
            ["Consistency check after the last set, before OrderHub reopens", "30 minutes"],
          ],
          { widths: [330, null] },
        ),
        p("The test restored the full backup and Monday's incremental to a test server. The test server has since been reassigned to the data analytics team."),
      ),
    ],
    body: [
      p(
        "Tansyfield Fresh, Inc., an online grocer that delivers in three metropolitan areas, takes orders around the clock through OrderHub, its order database. You are an IT auditor in Tansyfield's internal audit department. The audit committee has asked you to evaluate IT's proposed backup schedule for OrderHub, and the security manager's revision of it, against the recovery objectives in the business impact analysis.",
      ),
      p(
        "**Part 1.** Assume a hardware fault corrupts OrderHub at 11:50 p.m. on a Saturday, at the end of a backup week, and the backup appliance is not affected. For each schedule, enter the amounts in columns B and C. Count the minutes of orders lost from the start of the most recent backup that can be restored to the time of the fault. Count the minutes to restore from the start of the restore to the time OrderHub reopens. Enter whole numbers.",
      ),
      grid("saturday", [415, 200, 200], [
        [head("Measure"), head("Current schedule"), head("Proposed schedule")],
        [
          cell("Number of backup sets to restore"),
          num(
            7,
            "With incrementals only, IT restores the last full backup and every incremental since, in order: Sunday's full backup and the incrementals of Monday through Saturday, 1 + 6 = 7 sets.",
          ),
          num(
            13,
            "IT restores Sunday's full backup, the latest differential (Saturday, 1:00 a.m.), which holds every change since the full backup, and each incremental taken after it: 3:00 a.m. through 11:00 p.m., 11 of them. 1 + 1 + 11 = 13 sets.",
          ),
        ],
        [
          cell("Minutes of orders lost"),
          num(
            1370,
            "The most recent backup is Saturday's 1:00 a.m. incremental. From 1:00 a.m. to 11:50 p.m. is 22 hours 50 minutes: 22 × 60 + 50 = 1,370 minutes.",
          ),
          num(
            50,
            "The most recent backup is the 11:00 p.m. incremental, so only the 50 minutes from 11:00 p.m. to 11:50 p.m. are lost.",
          ),
        ],
        [
          cell("Minutes to restore OrderHub"),
          num(
            322,
            "Data read: the 600 GB full backup plus 6 incrementals of 24 hours × 2 GB = 48 GB each, 600 + 288 = 888 GB, at 4 GB a minute = 222 minutes. Add 7 sets × 10 = 70 minutes and the 30-minute check: 222 + 70 + 30 = 322 minutes.",
          ),
          num(
            393,
            "Data read: the 600 GB full backup, Saturday's differential holding 6 days of changes (6 × 24 × 2 GB = 288 GB), and 11 incrementals of 2 hours × 2 GB = 4 GB each (44 GB): 932 GB ÷ 4 = 233 minutes. Add 13 sets × 10 = 130 minutes and the 30-minute check: 233 + 130 + 30 = 393 minutes.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each schedule in column A, select in column B the recovery objectives for OrderHub that the schedule meets whenever in the week a failure occurs, assuming the backup appliance is not affected. " +
          ANY_TIMES,
      ),
      grid("objectives", [415, 400], [
        [head("Schedule"), head("Objectives met in every case")],
        [
          cell("Current schedule"),
          objectivesMet(
            "The RTO only",
            "Backups run once a day, so a failure just before 1:00 a.m. loses almost 24 hours of orders, far beyond the 2-hour RPO. The longest restore is at the end of the week, 322 minutes, within the RTO of 6 × 60 = 360 minutes.",
          ),
        ],
        [
          cell("Proposed schedule"),
          objectivesMet(
            "The RPO only",
            "A backup runs every 2 hours, so no more than 2 hours of orders can be lost, which meets the RPO. But late on Saturday the restore takes 393 minutes, more than the 360-minute RTO, because each of the 13 sets adds 10 minutes.",
          ),
        ],
        [
          cell("Revised schedule"),
          objectivesMet(
            "Both",
            "A backup still runs every 2 hours, so the RPO is met. With a differential every 6 hours, no restore needs more than the full backup, one differential, and 2 incrementals. The worst case, late Saturday, reads 600 + 324 (162 hours × 2 GB) + 8 = 932 GB: 233 + 4 × 10 + 30 = 303 minutes, within 360.",
          ),
        ],
      ]),
      p("**Part 3.** Under the proposed schedule, ransomware encrypts both OrderHub and the backup appliance at 4:30 p.m. on a Thursday. For each question in column A, select the best response in column B."),
      grid("ransomware", [415, 400], [
        [head("Question"), head("Response")],
        [
          cell("To what point can IT restore OrderHub?"),
          pick(
            ["Sunday, 1:00 a.m.", "Wednesday, 11:00 p.m.", "Thursday, 1:00 a.m.", "Thursday, 3:00 p.m."],
            "Thursday, 1:00 a.m.",
            "With the appliance lost, only the cloud copies survive. The 2:00 a.m. Thursday copy took the backups of the previous 24 hours, including Thursday's 1:00 a.m. differential, so IT can restore Sunday's full backup and that differential. Thursday's incrementals were still only on the appliance. About 15.5 hours of orders are lost.",
          ),
        ],
        [
          cell("Which change would let the proposed schedule meet the RPO even if the appliance is lost?"),
          pick(
            [
              "Keep a second copy of every backup on another disk within the same backup appliance",
              "Copy each backup to the cloud storage as soon as it finishes, instead of once a night",
              "Take a full backup every night at 1:00 a.m. in place of the differential and copy it to the cloud at 2:00 a.m.",
              "Encrypt every backup on the appliance with a key that only the security manager holds",
            ],
            "Copy each backup to the cloud storage as soon as it finishes, instead of once a night",
            "The RPO fails here because the off-site copy is made only once a night. Copying each backup off site as it finishes keeps no more than about 2 hours of orders out of reach. A second disk in the same appliance is lost with it, nightly full backups copied nightly still leave almost a day exposed, and encryption does not create a copy.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00064",
    title: "Testing change control in a CI/CD pipeline: deployments, emergency changes and credit parameters",
    blueprint: "I-A-4",
    skill: "Application",
    reference: "/isc/information-systems/change-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policy",
        "Change Management Policy",
        p("**Harlowe Lending, Inc.**\n**Change management policy for the LoanPath platform (excerpt)**\nOwner: chief technology officer. Effective January 1, Year 2."),
        p("**4.1** Every change to LoanPath's code, to its deployment pipeline, or to its credit policy parameters is recorded in a change ticket in the service desk system."),
        p(
          "**4.2** Code reaches production only through the deployment pipeline. A pull request may be merged into the main branch only after an engineer other than its author approves it.",
        ),
        p("**4.3** The pipeline deploys a build only after it passes the unit test, integration test, and security scan stages."),
        p("**4.4** Changes to the pipeline's own configuration are made by pull request under section 4.2."),
        p(
          "**4.5** An emergency change is one needed to restore loan processing that has stopped or to close a vulnerability that is being actively exploited. The on-call engineering manager may approve it by phone, and the engineer deploys it through the pipeline's emergency path, which omits the integration test stage. The LoanPath application owner reviews and approves each emergency change in its ticket by the end of the next business day.",
        ),
        p(
          "**4.6** Credit policy parameters (the minimum credit score, the maximum debt-to-income ratio, and the maximum loan amount) are changed in the LoanPath admin console only after the chief credit officer approves the change ticket. Each Monday, the risk team compares the live parameters with the approved baseline and investigates any difference.",
        ),
      ),
      exhibit(
        "deployments",
        "Production Change Log",
        p(
          "**Harlowe Lending, Inc.: LoanPath production changes, October 1 to December 31, Year 2 (selected entries)**\nCompiled by internal audit from the pipeline's deployment records and the file integrity monitoring tool on LoanPath's production servers. LoanPath had 126 production deployments in the quarter.",
        ),
        table(
          ["Ref.", "Date", "What changed", "How it reached production", "Pull request", "Ticket"],
          [
            ["D-1", "Tuesday, October 6", "Added a field for co-borrower income", "Pipeline; all stages passed", "Author P. Iyer; approved by R. Dyal", "CHG-5101"],
            ["D-2", "Wednesday, October 14", "Changed the wording of the adverse action notice", "Pipeline; all stages passed", "Author R. Dyal; approved by R. Dyal, repository administrator", "CHG-5117"],
            [
              "D-3",
              "Thursday, October 22",
              "Upgraded the PDF library used for loan agreements",
              "Pipeline; security scan failed with 2 high-severity findings; deployed on an override by S. Novak, pipeline administrator",
              "Author C. Mbeki; approved by P. Iyer",
              "CHG-5126",
            ],
            [
              "D-4",
              "Tuesday, November 3",
              "Fixed the payment due date shown in the borrower portal",
              "Files copied to the production servers from C. Mbeki's workstation, using a server administrator account that C. Mbeki holds",
              "None",
              "None",
            ],
            ["D-5", "Wednesday, November 18", "Pipeline configuration: lengthened the integration test stage's time limit", "Committed directly to the main branch by S. Novak", "None", "CHG-5160"],
            [
              "D-6",
              "Tuesday, December 8",
              "Restored loan funding after a bank file format change stopped all disbursements",
              "Emergency path; unit tests and security scan passed",
              "Phone approval by the on-call engineering manager; application owner approved in the ticket on Wednesday, December 9",
              "CHG-5188 (emergency)",
            ],
            [
              "D-7",
              "Thursday, December 10",
              "Updated the holiday promotion banner on the loan application page",
              "Emergency path; unit tests and security scan passed",
              "Phone approval by the on-call engineering manager; application owner approved in the ticket on Friday, December 11",
              "CHG-5191 (emergency)",
            ],
          ],
          { widths: [45, 110, 160, 180, 170, null] },
        ),
      ),
      exhibit(
        "parameters",
        "Credit Parameter Change Log",
        p("**Harlowe Lending, Inc.: LoanPath admin console audit log, credit policy parameters, October 1 to December 31, Year 2**\nWith the related change tickets. No other parameter changes were logged in the quarter."),
        table(
          ["Ref.", "Parameter", "Old value", "New value", "Changed", "Ticket and approval"],
          [
            ["P-1", "Minimum credit score", "620", "640", "Friday, October 9, by L. Sato, credit operations", "CHG-5120, approved by the chief credit officer on Thursday, October 8"],
            ["P-2", "Maximum debt-to-income ratio", "43%", "50%", "Thursday, November 12, by L. Sato", "CHG-5149, approved by the chief credit officer on Monday, November 16"],
            ["P-3", "Maximum loan amount", "$35,000", "$40,000", "Wednesday, December 2, by lp-vendor-support, the software vendor's support account", "None"],
            [
              "P-4",
              "Maximum loan amount",
              "$40,000",
              "$35,000",
              "Monday, December 7, by L. Sato, after the risk team's weekly comparison flagged P-3",
              "CHG-5186, approved by the chief credit officer on Monday, December 7, before the change",
            ],
          ],
          { widths: [45, 150, 75, 75, 200, null] },
        ),
      ),
    ],
    body: [
      p(
        "Harlowe Lending, Inc., a nonbank lender that makes personal installment loans online, originates its loans on LoanPath, a platform it licenses and extends with its own code. You are an IT auditor in Harlowe's internal audit department, testing whether LoanPath changes in the fourth quarter of Year 2 complied with the change management policy.",
      ),
      p(
        "**Part 1.** For each production change in column A, select in column B the result of comparing it with the policy. " +
          ANY_TIMES,
      ),
      grid("deployments", [330, 485], [
        [head("Production change"), head("Result")],
        [
          cell("D-1. Co-borrower income field"),
          deployResult(
            "No exception",
            "The change had a ticket, was approved by an engineer other than its author, and passed every stage before deployment, as sections 4.1 to 4.3 require.",
          ),
        ],
        [
          cell("D-2. Adverse action notice wording"),
          deployResult(
            "Merged without approval by an engineer other than the author",
            "R. Dyal wrote and approved the pull request. Section 4.2 requires an approver other than the author, and being a repository administrator does not change that; it is how the self-approval got through.",
          ),
        ],
        [
          cell("D-3. PDF library upgrade"),
          deployResult(
            "Deployed although a required pipeline stage failed",
            "The security scan failed, yet the build reached production on an administrator's override. Section 4.3 deploys a build only after every stage passes, so a gate that can be overridden is not a gate. The pull request itself was properly approved.",
          ),
        ],
        [
          cell("D-4. Payment due date fix"),
          deployResult(
            "Reached production outside the pipeline, with no ticket",
            "The files were copied straight to the servers from a developer's workstation, bypassing review, testing, and the ticket that sections 4.1 and 4.2 require. Only the file integrity monitoring record shows it, which is why the auditor starts from what changed in production.",
          ),
        ],
        [
          cell("D-5. Integration test time limit"),
          deployResult(
            "Pipeline configuration changed without an approved pull request",
            "Section 4.4 puts changes to the pipeline under the pull request review of section 4.2, because whoever edits the pipeline can remove its gates. S. Novak committed directly to the main branch, so no one else reviewed it, though a ticket exists.",
          ),
        ],
        [
          cell("D-6. Loan funding restored"),
          deployResult(
            "No exception",
            "Disbursements had stopped, so the change qualified under section 4.5. It used the emergency path, which may omit the integration test, had phone approval, and the application owner approved it on Wednesday, the next business day.",
          ),
        ],
        [
          cell("D-7. Holiday promotion banner"),
          deployResult(
            "Handled as an emergency although it did not qualify as one",
            "A promotional banner neither restores stopped loan processing nor closes an exploited vulnerability, so it was a normal change that skipped the integration test and prior approval. The owner's next-day approval was on time, so timing is not the exception.",
          ),
        ],
      ]),
      p("**Part 2.** For each parameter change in column A, select in column B the result of comparing it with the policy. " + ANY_TIMES),
      grid("parameters", [330, 485], [
        [head("Parameter change"), head("Result")],
        [
          cell("P-1. Minimum credit score raised to 640"),
          paramResult(
            "No exception",
            "The chief credit officer approved the ticket on Thursday, October 8, and the change was made on Friday, October 9, after approval, as section 4.6 requires.",
          ),
        ],
        [
          cell("P-2. Maximum debt-to-income ratio raised to 50%"),
          paramResult(
            "Changed before the chief credit officer approved it",
            "The ratio changed on Thursday, November 12, and the approval is dated Monday, November 16. An approval after the change does not authorize it; for four days loans were approved under a policy no one had authorized.",
          ),
        ],
        [
          cell("P-3. Maximum loan amount raised to $40,000"),
          paramResult(
            "Changed with no approved ticket",
            "The vendor's support account raised the limit with no ticket at all. The weekly comparison caught it, and P-4 reversed it, but a detected unauthorized change is still an exception.",
          ),
        ],
        [
          cell("P-4. Maximum loan amount returned to $35,000"),
          paramResult(
            "No exception",
            "The reversal had a ticket approved by the chief credit officer on Monday, December 7, before the change was made that day.",
          ),
        ],
      ]),
      p("**Part 3.** For each question in column A, select the best response in column B."),
      grid("procedures", [330, 485], [
        [head("Question"), head("Response")],
        [
          cell("To find changes that bypassed the change ticket process, which population should the auditor start from?"),
          pick(
            [
              "The pull requests merged into the main branch, traced to the pipeline's test results",
              "A sample of developers, asked whether they made any change outside the pipeline",
              "The production change log and the admin console log, traced back to tickets",
              "The change tickets closed during the quarter, traced forward to production",
            ],
            "The production change log and the admin console log, traced back to tickets",
            "Tickets list only the changes that went through the process, so tracing them forward tests authorization, not completeness. Starting from what actually changed in production and in the parameters and tracing back finds changes with no ticket, such as D-4 and P-3. Merged pull requests would miss both.",
          ),
        ],
        [
          cell("Which control would best prevent another change like D-4?"),
          pick(
            [
              "Remove developers' standing administrator access to the production servers",
              "Require developers to open a ticket before copying any file to production",
              "Review the file integrity monitoring log each month for any unexpected changes",
              "Add a second security scan stage to the deployment pipeline",
            ],
            "Remove developers' standing administrator access to the production servers",
            "D-4 was possible because a developer holds an administrator account on production. Removing that standing access, with any emergency access granted through a temporary, logged account, prevents the bypass. A monthly log review only detects it afterward, and a ticket or a pipeline stage does not stop someone who never uses the pipeline.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00065",
    title: "Threats from vendor, customer and partner connections and to on-premises and cloud assets",
    blueprint: "II-B-1",
    skill: "Application",
    reference: "/isc/security/threats-and-attacks",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "inventory",
        "Connections and Assets",
        p("**Varrick Precision Castings, Inc.**\n**Inventory of outside connections and key assets, prepared by IT, August 3, Year 2**"),
        table(
          ["Item", "Description"],
          [
            [
              "Ironvale Managed IT",
              "Managed service provider for Varrick's 300 office and plant computers. Its remote monitoring and management agent runs on every computer with full administrator rights, so Ironvale can push software and scripts to all 300 at once. Ironvale's technicians sign in to the agent's web console with a password alone. Ironvale serves about 80 other clients from the same console.",
            ],
            [
              "Furnace and pour controllers",
              "14 network-connected controllers made by Nettleton Furnace Systems run the melt furnaces and pouring lines. They sit on the same network as the office computers and still use the administrator password printed in Nettleton's installation manual.",
            ],
            [
              "Rateway Freight integration",
              "Rateway's system sends shipment status updates to Varrick's cloud ERP through an API. The API account Varrick set up for Rateway can also create and change sales orders and customer records. Rateway was hacked in March, Year 2, according to news reports.",
            ],
            [
              "Design file servers",
              "Varrick's CAD drawings and casting designs are on 4 virtual servers that Varrick rents from Altamira Cloud (infrastructure as a service). Altamira's contract makes the customer responsible for the servers' operating systems. Varrick's IT staff believed Altamira patched them, and none has been patched since they were set up in January, Year 2.",
            ],
            [
              "Machining center software",
              "Feldspar Machine Tools' sales representative emails a file-sharing link to each firmware update for Varrick's 6 machining centers. The maintenance lead downloads and installs each update without checking its digital signature.",
            ],
          ],
          { widths: [190, null] },
        ),
      ),
      exhibit(
        "email",
        "Forwarded Email",
        fields(
          ["From", "Accounts receivable clerk"],
          ["To", "Controller"],
          ["Date", "August 10, Year 2"],
          ["Subject", "FW: Refund of overpayment"],
        ),
        p("Can I process this today? Ardwick is one of our biggest customers, and the email came from Dana Brockley, their accounts payable manager, whom I know."),
        p("**Forwarded message from Dana Brockley (d.brockley@ardwickpumps-co.com), August 10, Year 2**"),
        p(
          "Our payment of $38,400 on invoice 61877 was a duplicate. Please refund it by wire today to our new account at Ventnor Bank, details attached, as our old account is being closed. Please don't call our main line, as our phones are being moved.",
        ),
        p("Ardwick Pump Company's customer record lists its domain as ardwickpump.com. Varrick's records show that Ardwick did pay invoice 61877 twice."),
      ),
      exhibit(
        "profile",
        "Company Profile",
        p("**Varrick Precision Castings, Inc.**"),
        ul(
          "Makes steel and aluminum castings for pump, valve, and aerospace customers from one foundry. Annual sales are about $140 million.",
          "Customers order by email and EDI; Varrick has no customer portal or online ordering site.",
          "Its main risks, as the board sees them, are theft of customers' designs, sabotage of production, and fraudulent payments.",
        ),
      ),
    ],
    body: [
      p(
        "Varrick Precision Castings, Inc., a privately held foundry, has engaged your firm to assess the threats that come through its connections with vendors, customers, and partners and the threats to its on-premises and cloud assets. You are the senior on the assessment.",
      ),
      p(
        "For each item in column A, select in column B the threat it most directly exposes Varrick to, and select in column C the response that would best address that threat. " +
          ANY_TIMES,
      ),
      grid("threats", [205, 300, 310], [
        [head("Item"), head("Threat"), head("Response")],
        [
          cell("Ironvale Managed IT"),
          threat(
            "A compromised vendor used as a way into Varrick's network",
            "Ironvale can push software to all 300 computers with administrator rights, and its console is protected by a password alone and shared with 80 other clients. An attacker who takes over Ironvale's console would reach Varrick through a trusted vendor connection. Nothing was inserted into a product, so it is not a supply chain compromise.",
          ),
          response(
            "Cut the vendor's rights to what its contract needs and require MFA on its console",
            "Vendors with access call for least-privilege access and strong authentication, confirmed through a vendor risk assessment. Removing standing rights Ironvale does not need, and requiring MFA on the console, shrinks both the chance and the reach of a compromise.",
          ),
        ],
        [
          cell("Furnace and pour controllers"),
          threat(
            "Default credentials on connected plant devices",
            "The controllers are internet of things devices still using the administrator password printed in the maker's manual, which anyone can look up. Anyone on the office network could take them over and sabotage production.",
          ),
          response(
            "Change the default passwords and move the controllers to a separate plant network",
            "IoT devices call for credential management and network isolation. A unique password closes the published one, and a separate plant network keeps an attacker who gets into an office computer from reaching the furnaces.",
          ),
        ],
        [
          cell("Email from Dana Brockley"),
          threat(
            "Business email compromise",
            "The email comes from ardwickpumps-co.com, not Ardwick's domain, ardwickpump.com, asks for money to go to a new bank account, presses for speed, and discourages a call. That is an impersonated customer trying to redirect a refund. The real duplicate payment makes the story believable.",
          ),
          response(
            "Call the customer at a number already on file before acting on new payment details",
            "A call to a known number at the real company, not one in the email, defeats the impersonation however convincing the email is. Annual training helps people spot such emails but does not stop this refund.",
          ),
        ],
        [
          cell("Rateway Freight integration"),
          threat(
            "A compromised partner system sending bad data or commands",
            "Rateway's system talks to the ERP through a trusted API, and Rateway has already been hacked. Because the API account can create and change orders and customer records, an attacker in Rateway's system could send commands well beyond shipment updates.",
          ),
          response(
            "Limit the partner's API account to posting shipment status and authenticate each call",
            "Partner integrations call for strong authentication between systems and sharing only what is needed. An account that can only post shipment status limits what a compromised partner can do.",
          ),
        ],
        [
          cell("Design file servers"),
          threat(
            "A shared responsibility gap in the cloud",
            "Under infrastructure as a service, the contract leaves the servers' operating systems to Varrick, yet Varrick's staff assumed Altamira patched them, so no one did for seven months. Nothing was left readable to the public, so it is not misconfigured storage.",
          ),
          response(
            "Make Varrick's IT team responsible for patching the virtual servers' operating system",
            "The gap closes when the customer takes on its part: Varrick's patch management must include the 4 servers. Altamira's SOC 2 report covers Altamira's controls, and patching the guest operating system is not one of them.",
          ),
        ],
        [
          cell("Machining center software"),
          threat(
            "A software supply chain compromise",
            "Firmware that arrives through an emailed file-sharing link and is installed unchecked is the way malicious code inserted into a trusted product, or substituted for it, reaches the machines. The threat travels in the product, not through a vendor's access.",
          ),
          response(
            "Install updates only from the vendor's own site after verifying the digital signature",
            "Verifying software integrity is the supply chain control: getting the update from the vendor's official source and checking its signature shows it came from Feldspar unchanged.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00066",
    title: "Identity and access design: SSO, federation, phishing-resistant MFA, ABAC and privileged access",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "standard",
        "Identity and Access Standard",
        p("**Castlemere Mutual Insurance Company**\n**Identity and access standard (excerpt)**\nOwner: chief information security officer. Effective January 1, Year 2."),
        ol(
          "**Authentication.** Every person signs in with a user ID of their own. Applications that support it are reached through the corporate identity provider rather than through their own passwords.",
          "**Phishing resistance.** Privileged accounts, and users who can approve or release payments, must use a sign-in method that a look-alike website cannot capture and replay.",
          "**Partners.** Where a partner organization employs people who need Castlemere systems, Castlemere prefers federation: under a trust agreement, Castlemere's applications accept sign-ins that the partner's identity provider has authenticated with MFA, and the partner remains responsible for disabling its people's identities when they leave.",
          "**Authorization.** Access follows least privilege. Where access depends only on job function, it is granted through roles. Where it must also depend on facts that change from one request to the next, it is decided by policy at the time of each request.",
          "**Privileged access.** No one uses an administrator account for email or web browsing, and standing administrator rights are not permitted.",
        ),
      ),
      exhibit(
        "requirements",
        "Access Requirements",
        p("**Castlemere Mutual Insurance Company: identity and access project**\n**Requirements gathered from the business, March, Year 2**"),
        table(
          ["Ref.", "Requirement"],
          [
            [
              "R-1",
              "Castlemere's 1,900 employees use 22 cloud applications, each with its own password. The help desk resets about 1,100 passwords a month, at an average cost of $18 a reset, and a survey found that most employees reuse one password across several applications.",
            ],
            [
              "R-2",
              "60 independent adjusters employed by Inchcape Claims Services handle Castlemere's storm claims and need its claims system. Inchcape hires and releases adjusters every week during storm season and runs its own identity provider with MFA, and Castlemere and Inchcape have signed a trust agreement.",
            ],
            [
              "R-3",
              "Six treasury staff approve and release wire payments, about $40 million a month. See the April incident summary.",
            ],
            [
              "R-4",
              "240 staff adjusters may approve a claim payment only for a policy in a state where they hold a license, only up to their own authority limit, which ranges from $5,000 to $250,000, and only from a company-managed device.",
            ],
            [
              "R-5",
              "140 underwriting assistants work in 4 job functions. Everyone in a function needs exactly the same access to the policy administration system.",
            ],
            [
              "R-6",
              "Six database administrators hold domain administrator rights on their everyday accounts, which they also use for email and browsing. They need administrator rights for about an hour a day in total.",
            ],
          ],
          { widths: [55, null] },
        ),
      ),
      exhibit(
        "incident",
        "April Incident Summary",
        fields(
          ["From", "Security operations manager"],
          ["To", "Chief information security officer"],
          ["Date", "April 22, Year 2"],
          ["Subject", "Treasury sign-in incident, April 20"],
        ),
        p(
          "A treasury analyst received an email that appeared to come from our bank and followed its link to a page that looked exactly like our sign-in page. The analyst entered a password and then the 6-digit code from the authenticator app. Within 20 seconds, the attacker's tool passed both to our real sign-in page and signed in as the analyst, then started a $212,000 wire, which the bank held for callback. Our push notification pilot would not have helped: the page can show the same number to the user that our sign-in page shows the attacker.",
        ),
      ),
    ],
    body: [
      p(
        "Castlemere Mutual Insurance Company, a mutual property and casualty insurer, is redesigning how its people and partners sign in and what they may access. You are an IT auditor in Castlemere's internal audit department, advising the identity and access project.",
      ),
      p(
        "**Part 1.** For each requirement in column A, select in column B the design that best meets it under Castlemere's standard. " + ANY_TIMES,
      ),
      grid("designs", [290, 525], [
        [head("Requirement"), head("Design")],
        [
          cell("R-1. Employees' access to 22 cloud applications"),
          iamDesign(
            "Single sign-on through the corporate identity provider, with MFA at that sign-in",
            "SSO gives one authentication for many applications, which ends the 22 passwords, the resets, and the reuse, and section 1 sends applications through the identity provider. Because one stolen SSO login would open all 22, SSO is paired with MFA at that sign-in.",
          ),
        ],
        [
          cell("R-2. Inchcape's adjusters"),
          iamDesign(
            "Federation with the partner's identity provider under the trust agreement",
            "Inchcape runs its own identity provider with MFA, a trust agreement is signed, and section 3 prefers federation. Inchcape then disables each adjuster it releases. Accounts that Castlemere's help desk creates on emailed requests would lag Inchcape's weekly hiring and releasing and leave access open after adjusters go.",
          ),
        ],
        [
          cell("R-3. Treasury staff who approve and release wires"),
          iamDesign(
            "FIDO2 security keys for every sign-in",
            "The April attack relayed both the password and the app code in real time, so any factor a user can type or approve can be captured the same way, and the summary notes that number matching would not have helped. A FIDO2 key answers only the genuine site, which is the phishing resistance section 2 requires. Text message codes are weaker still.",
          ),
        ],
        [
          cell("R-4. Staff adjusters approving claim payments"),
          iamDesign(
            "Attribute-based access control, evaluated on each request",
            "Each approval depends on the policy's state against the adjuster's licenses, the amount against the adjuster's own limit, and the device in use, facts that change with every request. ABAC weighs those attributes in one policy; roles would need a separate role for every combination and cannot see the device.",
          ),
        ],
        [
          cell("R-5. Underwriting assistants"),
          iamDesign(
            "Role-based access control, with one role for each job function",
            "Access depends only on job function and everyone in a function needs the same access, which is what roles are for under section 4. Four roles are simple to manage and review. Letting each owner grant access gives up central control.",
          ),
        ],
        [
          cell("R-6. Database administrators"),
          iamDesign(
            "A separate administrator account for each person, checked out from a vault for a limited time, with sessions recorded",
            "Section 5 bars administrator rights on accounts used for email and browsing and bars standing rights. A separate privileged account for each administrator, checked out for the hour it is needed and recorded, keeps one person to one ID and leaves nothing for a phished everyday account to use.",
          ),
        ],
      ]),
      p("**Part 2.** For each control the project plans in column A, select in column B its primary classification. " + ANY_TIMES),
      grid("pdc", [590, 225], [
        [head("Planned control"), head("Classification")],
        [
          cell("A conditional access policy blocks any sign-in from a device that is not company-managed."),
          pdc("Preventive", "The policy stops the sign-in before access is granted, so it acts before an event: preventive."),
        ],
        [
          cell("The SIEM raises an alert when one account signs in from two countries within an hour."),
          pdc("Detective", "The alert discovers sign-ins that have already happened and look like a stolen credential in use. It does not stop them, so it is detective."),
        ],
        [
          cell("When an account is confirmed compromised, an automated playbook ends all of its sessions, disables it, and forces a password reset."),
          pdc("Corrective", "The playbook acts after the compromise to limit the damage and restore the account to a safe state, which makes it corrective, part of incident response."),
        ],
        [
          cell("Each quarter, application owners review the list of users with access and remove anyone who no longer needs it."),
          pdc("Detective", "The review finds access that was already granted and is no longer appropriate. It discovers problems after the fact rather than preventing the grant, so its primary classification is detective."),
        ],
        [
          cell("An account is locked for 30 minutes after 5 failed sign-in attempts within 15 minutes."),
          pdc("Preventive", "Lockout stops an attacker from continuing to guess passwords, so it prevents the break-in rather than reporting it."),
        ],
        [
          cell("If the identity provider's settings are changed without approval, they are restored from the approved baseline."),
          pdc("Corrective", "Restoring the approved settings after an unauthorized change returns the system to normal operation, like restoring from backup, so it is corrective. Finding the change is a separate detective step."),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00067",
    title: "Controls to collect, process, store, transmit and delete personal data: reviewing a draft procedure",
    blueprint: "II-C",
    skill: "Application",
    reference: "/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "standard",
        "Data Protection Standard",
        p("**Strideline Fitness, Inc.**\n**Data protection standard (excerpt)**\nApproved by the chief information officer and the general counsel. Effective January 1, Year 2."),
        p("**1. Classification.** Data is classified as Restricted, Confidential, Internal, or Public."),
        table(
          ["Class", "Strideline data in the class"],
          [
            ["Restricted", "Payment card numbers, health information, government identification numbers"],
            ["Confidential", "Member names, contact details, membership status, and visit history"],
            ["Internal", "Club schedules, staffing rosters, internal policies"],
            ["Public", "Class timetables, prices, and marketing materials"],
          ],
          { widths: [120, null] },
        ),
        p(
          "**2. Payment cards.** Card numbers are entered only in Paygrove's hosted payment form. Paygrove keeps each number in its vault and returns a token, and Strideline's systems keep only tokens.",
        ),
        p(
          "**3. Encryption keys.** Restricted and Confidential data are encrypted at rest. Keys are generated and held in the cloud key management service, which the information security team administers.",
        ),
        p("**4. Transfers.** Restricted and Confidential data leave Strideline only by SFTP or by an API protected by TLS."),
        table(
          ["Record", "Retention"],
          [
            ["Member profile and visit history", "24 months after the membership ends"],
            ["Health questionnaire answers", "24 months after the membership ends"],
            ["Dues payment history (dates, amounts, and Paygrove tokens)", "7 years after the end of the year of payment"],
          ],
          { widths: [330, null] },
        ),
        p(
          "**5. Retention and disposal.** Records are kept as the schedule above requires, unless the general counsel has placed them under a legal hold, and are then deleted from every production database and analytics store. Backups expire 35 days after they are taken.",
        ),
      ),
      exhibit(
        "notes",
        "Data Inventory Notes",
        p("**Strideline Fitness, Inc.: legal and compliance**\n**Notes from interviews for the member data inventory, October, Year 2**"),
        ol(
          "**Sign-up.** Strideline asks for a date of birth only to confirm that a new member is at least 18, as its insurer requires. No report or process uses the date afterward.",
          "**Health questionnaire.** Members answer a health questionnaire before their first session. Only the personal trainer assigned to a member needs the answers. Customer service agents handle billing and membership questions and never need them.",
          "**Testing.** The developers test new versions of the member app in a test environment that 14 developers and 6 contractors can reach. They need realistic records but no real member's data.",
          "**Analytics.** The analytics team studies visit patterns using a member ID that replaces names and member numbers. The table that links the IDs back to members is held by the membership system team.",
          "**Marketing.** Pennant Mail Services sends Strideline's welcome emails. Its contract limits its use of the data to those emails.",
          "**Members.** Strideline has 210,000 active members at 48 clubs.",
        ),
      ),
    ],
    body: [
      p(
        "Strideline Fitness, Inc. operates 48 fitness clubs and a member app. You are a privacy analyst in Strideline's legal and compliance department. The membership operations manager has drafted a procedure for handling member data, excerpted below. Review it against Strideline's data protection standard and the inventory notes in the exhibits.",
      ),
      p(DRS),
      review(
        "procedure",
        rp("**Member Data Handling Procedure** (draft 0.3, excerpt)"),
        rp("**1. Collect**"),
        rp(
          segment(
            "dob",
            "The sign-up form asks for each member's full date of birth, which is kept on the member's profile.",
            [
              "The sign-up form asks the new member to confirm being at least 18, and the profile keeps only that confirmation.",
              "The sign-up form asks for each member's full date of birth, which is encrypted at rest and kept on the member's profile.",
              "The sign-up form asks for each member's date of birth and a government identification number to confirm the member's age.",
            ],
            "The sign-up form asks the new member to confirm being at least 18, and the profile keeps only that confirmation.",
            "Strideline needs only to know that the member is at least 18, and nothing uses the date afterward, so collecting and keeping the full date of birth is more than the purpose needs. Collection should be limited to what is needed. Encrypting the date protects data that should not be kept, and adding an ID number collects Restricted data for no purpose.",
          ),
          " Members answer the health questionnaire in the app before their first session.",
        ),
        rp("**2. Process**"),
        rp(
          segment(
            "card",
            "Members enter their card number in the Strideline app, which stores it encrypted in the member database so the billing system can charge monthly dues.",
            [
              "Members enter their card number in the Strideline app, which stores it masked to its final 4 digits in the member database so that the billing system can charge members' dues.",
              "Members enter their card number in the Strideline app, which stores it as a salted hash in the member database so the billing system can charge monthly dues.",
              "Members enter their card number in Paygrove's hosted payment form, and Strideline's systems keep only the token Paygrove returns, which the billing system uses to charge dues.",
            ],
            "Members enter their card number in Paygrove's hosted payment form, and Strideline's systems keep only the token Paygrove returns, which the billing system uses to charge dues.",
            "Section 2 of the standard sends card numbers only to Paygrove's hosted form and lets Strideline keep only tokens. An encrypted card number is still card data, because the key recovers it. A number masked to 4 digits or hashed cannot be charged, because neither can be turned back into the full number.",
          ),
          " ",
          segment(
            "health-access",
            "Customer service agents can view members' health questionnaire answers so that they can answer any question a member asks.",
            [
              "Customer service agents can view members' health questionnaire answers, and each time an agent opens them the view is logged.",
              "Only the personal trainer assigned to a member can view that member's health questionnaire answers.",
              "Customer service agents can view members' health questionnaire answers after they complete the annual privacy training course.",
            ],
            "Only the personal trainer assigned to a member can view that member's health questionnaire answers.",
            "Health information is Restricted, and only the assigned trainer needs it; agents handle billing and membership questions. Least privilege and need to know limit viewing to the trainer. Logging the agents' views or training them detects or discourages misuse but still gives access to people who never need it.",
          ),
        ),
        rp("**3. Store**"),
        rp(
          segment(
            "keys",
            "Member data is encrypted at rest, and the database administrators generate, store, and rotate the encryption keys on the database server.",
            [
              "Member data is encrypted at rest under keys generated and held in the cloud key management service that the information security team administers.",
              "Member data is encrypted at rest, and the database administrators generate and rotate the keys and keep them in the cloud key management service, apart from the data.",
              "Member data is encrypted at rest, and the database administrators store the encryption keys in a separate folder on the database server.",
            ],
            "Member data is encrypted at rest under keys generated and held in the cloud key management service that the information security team administers.",
            "Keys must be stored apart from the data, and the people who run the database should not also control the keys that protect it, as section 3 provides. Moving the keys into the key service while the database administrators still control them keeps the separation problem, and a separate folder on the same server leaves the keys beside the data.",
          ),
          " ",
          segment(
            "test-data",
            "Each quarter, the developers refresh the test environment with a full copy of the production member database so that testing reflects real conditions.",
            [
              "Each quarter, the developers refresh the test environment with a full copy of the production member database, encrypted at rest, so testing reflects real conditions.",
              "Each quarter, the developers refresh the test environment with a full copy of the production member database, and each developer's access to it is logged.",
              "Each quarter, the developers refresh the test environment with synthetic member records built to the production database's layout.",
            ],
            "Each quarter, the developers refresh the test environment with synthetic member records built to the production database's layout.",
            "Testing should use masked, tokenized, or synthetic data, not real production data, and the notes say the developers need realistic records but no real member's data. Synthetic records meet that need. Encryption at rest and access logging still put 210,000 members' real data in front of 20 developers and contractors.",
          ),
        ),
        rp("**4. Transmit**"),
        rp(
          segment(
            "pennant",
            "Each week, marketing sends the names and email addresses of new members to Pennant Mail Services by SFTP for welcome emails.",
            [
              "Each week, marketing emails the names and email addresses of new members to Pennant Mail Services as a password-protected spreadsheet.",
              "Each week, marketing sends the names, email addresses, and health questionnaire answers of new members to Pennant Mail Services by SFTP.",
            ],
            "original",
            "Names and contact details are Confidential, and section 4 allows them to leave Strideline by SFTP, which the passage uses, and the welcome emails need only names and addresses. An emailed spreadsheet is not an approved method, and the health answers are Restricted data that Pennant has no use for.",
          ),
          " ",
          segment(
            "tls",
            "Because the member app connects over TLS, member data also remains encrypted once it is stored in Strideline's databases.",
            [
              "Because the member app connects over TLS, member data is also protected against changes once it is stored in Strideline's databases.",
              "Because the member app connects over TLS, member data does not need to be classified before it is stored in Strideline's databases.",
            ],
            "delete",
            "TLS protects data only while it crosses the network; the server decrypts it on arrival, and stored data needs its own encryption, which section 3 already covers. Each alternative still credits TLS with protecting stored data, so the sentence should come out.",
          ),
          " ",
          segment(
            "analytics",
            "Visit histories sent to the analytics team carry a member ID in place of each member's name and member number, and the table that links IDs to members stays with the membership system team.",
            [
              "Visit histories sent to the analytics team carry each member's name and member number, so the team can match visits to members.",
              "Visit histories sent to the analytics team carry a member ID in place of each member's name and member number, and the table that links IDs to members is sent to the analytics team as well.",
            ],
            "original",
            "Replacing identifiers with an ID and keeping the link elsewhere is pseudonymization, which lets the analysts study visit patterns without seeing who the members are, as the notes describe. Sending the linking table with the data, or sending names, would undo it.",
          ),
          " ",
          segment(
            "anonymized",
            "Because the analytics data no longer shows names, it is anonymized and is not subject to the retention schedule.",
            [
              "Because the analytics data no longer shows names, it is classified as Public and is not subject to the retention schedule.",
              "Because the analytics data no longer shows names, it is kept for 7 years, like dues payment records.",
            ],
            "delete",
            "The analytics data is pseudonymized, not anonymized: the linking table still exists, so the visits can be traced back to members, and it remains personal data covered by the 24-month schedule. Section 5 also requires deletion from analytics stores. Calling it Public, or giving it the 7-year period for payment records, is just as wrong, so the sentence comes out.",
          ),
        ),
        rp("**5. Delete**"),
        rp(
          segment(
            "retention",
            "Member records are kept for 7 years after a membership ends and are then deleted.",
            [
              "All member records, including dues payment history, are deleted 24 months after a membership ends.",
              "Member profiles, visit histories, and health answers are deleted 24 months after a membership ends unless under a legal hold; dues payment history is kept 7 years.",
              "Member profiles, visit histories, health answers, and dues payment history are deleted 24 months after a membership ends, including any records under a legal hold.",
            ],
            "Member profiles, visit histories, and health answers are deleted 24 months after a membership ends unless under a legal hold; dues payment history is kept 7 years.",
            "The schedule keeps profiles, visits, and health answers 24 months after a membership ends and dues payment history 7 years, and a legal hold overrides deletion. Keeping everything 7 years keeps personal data longer than needed, and deleting held records would destroy evidence.",
          ),
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00068",
    title: "SOC 2 security controls: evaluating access provisioning and removal test results",
    blueprint: "II-B-3",
    skill: "Analysis",
    reference: "/isc/soc-engagements/evaluating-soc-2-controls",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "controls",
        "Controls and Methodology",
        p("**Wrexley Workforce Cloud, Inc.: SOC 2 Type 2 examination, year ended December 31, Year 2**\n**Controls tested for CC6.2, from Wrexley's description of its system**"),
        p(
          "**Commitment.** Wrexley disables the access of every employee and contractor who leaves by the end of the next business day after the person's last day. Business days are Monday through Friday, other than Wrexley's holidays: January 1, May 25, July 3, September 7, November 26 and 27, and December 25 of Year 2.",
        ),
        table(
          ["Control", "Description"],
          [
            ["CC6.2-01", "Before a user account is created in the production environment, the user's manager approves the access request in the service desk system. The identity team creates the account only after that approval."],
            [
              "CC6.2-02",
              "When HR records the end of a person's employment or engagement in the HR system, a workflow opens a ticket, and the identity team disables the person's network and production accounts by the end of the next business day after the last day worked.",
            ],
            ["CC6.2-03", "Each quarter, system owners review the users with access to each production system and remove any access that is no longer needed."],
          ],
          { widths: [100, null] },
        ),
        p("**Hollinshead & Lindell LLP: testing methodology (excerpt)**"),
        ul(
          "Controls that operate daily or many times a day: test 25 items. Quarterly: test 2.",
          "Samples are planned on the expectation of no deviations. If the first 25 items contain 1 deviation with an isolated cause, test 15 more; the control is supported only if those 15 contain none. Two or more deviations in the first 25 items mean the control did not operate effectively.",
          "Deviations the engagement team learns of from other sources, such as internal audit, are evaluated with the test results and reported.",
          "Another control can support a criterion only if it is in the description, was tested and operated effectively, and addresses the same risk in time to meet the commitment.",
        ),
      ),
      exhibit(
        "sample",
        "Termination Sample",
        p("**Hollinshead & Lindell LLP: test of CC6.2-02**\n**25 employees selected from the 64 whose employment ended in Year 2. Dates from HR records and the identity system's audit log.**"),
        table(
          ["Item", "Last day worked", "Accounts disabled"],
          [
            ["1", "Friday, January 9", "Friday, January 9"],
            ["2", "Friday, January 23", "Monday, January 26"],
            ["3", "Wednesday, February 4", "Thursday, February 5"],
            ["4", "Friday, February 20", "Friday, February 20"],
            ["5", "Tuesday, March 10", "Thursday, March 12"],
            ["6", "Friday, March 27", "Monday, March 30"],
            ["7", "Wednesday, April 8", "Wednesday, April 8"],
            ["8", "Friday, April 24", "Monday, April 27"],
            ["9", "Wednesday, May 13", "Thursday, May 14"],
            ["10", "Friday, May 22", "Tuesday, May 26"],
            ["11", "Friday, June 5", "Friday, June 5"],
            ["12", "Friday, June 19", "Monday, June 22"],
            ["13", "Thursday, July 2", "Monday, July 6"],
            ["14", "Tuesday, July 21", "Wednesday, July 22"],
            ["15", "Friday, August 14", "Tuesday, August 18"],
            ["16", "Friday, August 28", "Friday, August 28"],
            ["17", "Friday, September 4", "Tuesday, September 8"],
            ["18", "Wednesday, September 23", "Thursday, September 24"],
            ["19", "Friday, October 9", "Monday, October 12"],
            ["20", "Friday, October 30", "Friday, October 30"],
            ["21", "Wednesday, November 11", "Thursday, November 12"],
            ["22", "Wednesday, November 25", "Monday, November 30"],
            ["23", "Friday, December 4", "Monday, December 7"],
            ["24", "Wednesday, December 16", "Wednesday, December 16"],
            ["25", "Wednesday, December 30", "Thursday, December 31"],
          ],
          { widths: [70, 260, null] },
        ),
      ),
      exhibit(
        "evidence",
        "Other Evidence",
        p("**Hollinshead & Lindell LLP: engagement team notes, February, Year 3**"),
        ol(
          "**Test of CC6.2-01.** In the first 25 of the 412 accounts created in Year 2, one account was created at 10:05 a.m. on March 3, Year 2, and its manager approved the request at 1:20 p.m. that day. The technician misread the ticket's status; the technician's 4 other tickets in the sample were in order. We tested 15 more accounts, and each was created after its manager's approval.",
          "**Internal audit report, October, Year 2.** Internal audit found that an employee whose last day was Monday, June 15, Year 2, kept production access until Monday, June 29. The employee was not in our sample.",
          "**Contractors.** Contractors are engaged through procurement's vendor management system, which does not feed the HR system, so no ticket opens when a contract ends; the identity team disables a contractor's accounts only if the contractor's manager asks. Of the 31 contracts that ended in Year 2, the accounts of 4 contractors stayed active 12 to 40 days after the contract ended.",
          "**Management's comments.** Management notes that CC6.2-03, the quarterly access review, is in the description and that our tests of it found no exceptions, so any departed person's access would be removed at the next review. Management also notes that sign-in logs show no account was used after its owner left.",
        ),
      ),
    ],
    body: [
      p(
        "Hollinshead & Lindell LLP is performing a SOC 2 Type 2 examination of Wrexley Workforce Cloud, Inc.'s workforce scheduling system for the year ended December 31, Year 2, covering the security category. You are the engagement senior evaluating the results of testing for CC6.2, which addresses registering and authorizing users before access is granted and removing access that is no longer authorized.",
      ),
      p(
        "**Part 1.** Using the exhibits, enter the amounts in column B. Enter whole numbers, except that a rate is entered as a percentage to one decimal place (for example, 12.5).",
      ),
      grid("amounts", [575, 240], [
        [head("Measure"), head("Amount")],
        [
          cell("CC6.2-01: total accounts tested"),
          num(40, "The first 25 contained 1 deviation with an isolated cause, so the methodology called for 15 more: 25 + 15 = 40."),
        ],
        [
          cell("CC6.2-01: deviation rate in the accounts tested (%)"),
          num(2.5, "1 deviation ÷ 40 accounts = 2.5%. The 15 added accounts had none.", decimals(1)),
        ],
        [
          cell("CC6.2-02: deviations in the sample of 25"),
          num(
            2,
            "Item 5 (Tuesday, March 10, disabled Thursday, March 12) missed the Wednesday deadline, and item 15 (Friday, August 14, disabled Tuesday, August 18) missed Monday's. Items 10, 13, 17, and 22 look late but are on time, because May 25, July 3, September 7, and November 26 and 27 are holidays, and a Friday's deadline is the next Monday.",
          ),
        ],
        [
          cell("CC6.2-02: deviation rate in the sample (%)"),
          num(8, "2 deviations ÷ 25 items = 8.0%. The internal audit finding is evaluated with the results but is not part of the sample, so it does not enter the sample rate.", decimals(1)),
        ],
        [
          cell("CC6.2-02: deviations for employees to evaluate and report, including any found outside the sample"),
          num(
            3,
            "The 2 deviations in the sample plus the employee internal audit found, whose access stayed until June 29 although the deadline was Tuesday, June 16: 2 + 1 = 3. A deviation found outside the sample still counts. The contractors are a separate matter, since their departures never reach the control.",
          ),
        ],
      ]),
      p("**Part 2.** For each control in column A, select in column B the conclusion the methodology supports. " + ANY_TIMES),
      grid("conclusions", [575, 240], [
        [head("Control"), head("Conclusion")],
        [
          cell("CC6.2-01, account creation after the manager's approval"),
          controlConclusion(
            "Operated effectively",
            "One deviation with an isolated cause in the first 25, and none in the 15 added items, is what the methodology needs to support the control. The deviation is still reported, with the 40 items tested.",
          ),
        ],
        [
          cell("CC6.2-02, disabling access after a person's last day"),
          controlConclusion(
            "Did not operate effectively",
            "Two deviations in the first 25 items mean the control did not operate effectively under the methodology, so extending the sample would not help. The deviation internal audit found adds to the evidence.",
          ),
        ],
      ]),
      p("**Part 3.** For each matter in column A, select the best response in column B."),
      grid("matters", [330, 485], [
        [head("Matter"), head("Response")],
        [
          cell("How should the engagement team classify the contractor accounts left active?"),
          pick(
            [
              "As no exception, because contractors are not employees, and CC6.2-02 acts only on departures that HR records",
              "As 4 operating deviations in CC6.2-02 with an isolated cause",
              "As 4 operating deviations in CC6.2-02 with a systematic cause",
              "As a design deficiency, because CC6.2-02 works from HR records and can never act on a contractor's departure",
            ],
            "As a design deficiency, because CC6.2-02 works from HR records and can never act on a contractor's departure",
            "The control starts when HR records a departure, but contractors are never in the HR system, so it would miss every contractor even if it worked perfectly. A control that cannot cover part of the population it must cover is a design deficiency, not a set of operating deviations, and the commitment covers contractors.",
          ),
        ],
        [
          cell("Does CC6.2-03, the quarterly access review, support the commitment for departed users?"),
          pick(
            [
              "Yes, because it is in the description, covers every user, and was tested with no exceptions",
              "No, because a review performed by system owners can never make up for a control the identity team performs",
              "No, because a quarterly review cannot remove access by the end of the next business day",
              "Yes, because no account was used after its owner left Wrexley",
            ],
            "No, because a quarterly review cannot remove access by the end of the next business day",
            "Another control counts only if it is in the description, operated effectively, and addresses the risk in time. The review meets the first two, but removing access up to three months later cannot meet a next-business-day commitment. Who performs a control is not the test, and whether harm occurred is not either.",
          ),
        ],
        [
          cell("What is the conclusion on CC6.2?"),
          pick(
            [
              "Not met, because access removal failed for employees and does not reach contractors",
              "Met, because the account creation control operated effectively",
              "Cannot be concluded until Wrexley corrects the contractor process",
              "Met, because sign-in logs show that no account disabled late, employee or contractor, was ever used after its owner left",
            ],
            "Not met, because access removal failed for employees and does not reach contractors",
            "CC6.2 covers removing access as well as granting it. The removal control did not operate effectively for employees, it is not designed to cover contractors, and the quarterly review does not act in time, so nothing supports the removal commitment. Clean sign-in logs show luck, not control, and a later fix does not change the period.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00069",
    title: "SOC 2 system description: boundaries, subservice organizations, CSOCs and CUECs in a draft",
    blueprint: "III-A",
    skill: "Application",
    reference: "/isc/soc-engagements/the-system-description",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "notes",
        "Understanding of the System",
        p("**Hadley Voss LLP**\n**Larchwood Property Software, Inc.: TenantDesk, SOC 2 Type 2, year ended December 31, Year 2**\nNotes from inquiry, inspection, and observation, September, Year 2."),
        ol(
          "**Service and commitments.** About 900 property management companies use TenantDesk to keep leases, tenant records, and rent payments. Larchwood commits to every customer to encrypt customer data in transit and at rest, to restrict each customer's data to the users the customer's administrator authorizes, and to delete a customer's data, including backup copies, within 60 days after its subscription ends.",
          "**Sterncliff Cloud.** TenantDesk runs on virtual servers that Larchwood rents from Sterncliff Cloud under an infrastructure-as-a-service contract. Sterncliff will not take part in the examination and is presented by the carve-out method. Larchwood relies on Sterncliff for physical access to its data centers and for the security of the hardware and virtualization layer (CC6.4 and CC6.1). Larchwood's infrastructure team patches the servers' operating systems each month.",
          "**Vaultline Backup.** Each night, TenantDesk's databases are backed up to Vaultline Backup, Inc., which encrypts the backups and, when Larchwood instructs it, purges a departed customer's backups. Vaultline agreed to take part in the examination and is presented by the inclusive method. Vaultline's management has given us its written assertion, and we are testing its controls over encryption and purging.",
          "**Onboarding.** For each new customer, Larchwood's onboarding team sets up lease templates, fee schedules, and report formats and trains the customer's staff, using a separate configuration tool on the team's own servers. The tool holds no tenant data: customers load their own tenant records through TenantDesk's import screen. Management has decided that onboarding is not part of the system for this examination.",
          "**Monitoring.** Each year, within 30 days after receiving Sterncliff's SOC 2 Type 2 report, Larchwood's security manager reads it, evaluates each deviation for its effect on Larchwood, confirms that Larchwood performs the user entity controls the report lists, and records the review in a memo that the chief information officer approves. We inspected the memo for the report received in March, Year 2.",
          "**Customer administrators.** Larchwood's staff do not add or remove customers' users. Each customer's TenantDesk administrator does, and Larchwood's access controls rely on that administrator to grant access only to authorized individuals and to remove users who leave.",
          "**Contracts.** The subscription agreement requires customers to pay invoices within 30 days and makes them responsible for the accuracy of the rent amounts they enter.",
        ),
      ),
      exhibit(
        "criteria",
        "Description Criteria (Excerpt)",
        table(
          ["Criterion", "The description includes"],
          [
            ["DC3", "The components of the system used to provide the services, including the infrastructure, software, people, procedures, and data, and the boundaries of the system"],
            ["DC5", "The applicable trust services criteria and the related controls designed to provide reasonable assurance that the service commitments and system requirements were achieved"],
            ["DC6", "Complementary user entity controls contemplated in the design of the service organization's system, if any"],
            [
              "DC7",
              "If a subservice organization is used: under the inclusive method, its services and controls, with the portions of the system attributable to it separately identified; under the carve-out method, the nature of its services, the criteria intended to be met by its controls, and the types of controls assumed; and, under either method, the service organization's monitoring of it",
            ],
          ],
          { widths: [90, null] },
        ),
      ),
    ],
    body: [
      p(
        "Hadley Voss LLP is performing a SOC 2 Type 2 examination of Larchwood Property Software, Inc.'s TenantDesk system for the year ended December 31, Year 2, covering the security and confidentiality categories. Larchwood's compliance manager prepared the draft description of the system excerpted below. As the engagement senior, compare it with the engagement team's understanding of the system and the description criteria.",
      ),
      p(DRS),
      review(
        "description",
        rp("**Section III. Larchwood Property Software, Inc.'s Description of Its TenantDesk System Throughout the Period January 1, Year 2, to December 31, Year 2** (draft, excerpts)"),
        rp("**System Boundaries**"),
        rp(
          segment(
            "boundaries",
            "The system consists of the TenantDesk application and its production databases.",
            [
              "The system consists of the TenantDesk application and its production databases. Backups are outside the system, because customers never use them.",
              "The system consists of the TenantDesk application, its production databases, and Sterncliff Cloud's servers, storage, and data centers, all of which Larchwood itself runs and secures.",
              "The system consists of the TenantDesk application, its production databases, the nightly backups held by Vaultline Backup, and the deletion of customer data after a subscription ends.",
            ],
            "The system consists of the TenantDesk application, its production databases, the nightly backups held by Vaultline Backup, and the deletion of customer data after a subscription ends.",
            "With confidentiality in scope, the boundaries cover the data's whole life cycle, and Larchwood commits to deleting customer data, backups included, within 60 days. The backups and the deletion process handle the same confidential data, so they are inside. Larchwood does not operate Sterncliff's data centers.",
          ),
          " ",
          segment(
            "onboarding",
            "Larchwood's onboarding team sets up each new customer's lease templates, fee schedules, and report formats and trains the customer's staff.",
            [
              "Onboarding, in which each new customer's templates are set up and its staff trained, is performed by a subservice organization presented by the carve-out method.",
              "Onboarding, in which Larchwood's onboarding team sets up each new customer's templates and trains its staff, is outside the boundaries of the system.",
              "Onboarding, in which Larchwood's onboarding team sets up each new customer's templates and trains its staff, is within the boundaries of the system, and its controls are tested.",
            ],
            "Onboarding, in which Larchwood's onboarding team sets up each new customer's templates and trains its staff, is outside the boundaries of the system.",
            "Management has excluded onboarding, and customers could assume that the setup work they see at the start is covered, so the description must say clearly that it is outside the boundaries. Placed in the boundaries paragraph, the sentence implies it is part of the system. The tool holds no tenant data, so the confidentiality life cycle does not pull it in, and the onboarding team is Larchwood's own staff, not a subservice organization.",
          ),
        ),
        rp("**Subservice Organizations**"),
        rp(
          segment(
            "sterncliff",
            "Sterncliff Cloud provides the virtual servers on which TenantDesk runs and is presented by the carve-out method. Larchwood's controls assume that Sterncliff restricts physical access to its data centers (CC6.4) and secures its hardware and virtualization layer (CC6.1).",
            [
              "Sterncliff Cloud provides the virtual servers on which TenantDesk runs. Because Sterncliff is a separate company, its services are outside the scope of this description.",
              "Sterncliff Cloud provides the virtual servers on which TenantDesk runs and is presented by the carve-out method. Its controls over physical access and over its hardware and virtualization layer are described in detail below, and the service auditor found no exceptions.",
            ],
            "original",
            "Under the carve-out method, DC7 asks for the nature of the services, the criteria Sterncliff's controls are meant to meet, and the types of controls assumed there, the CSOCs, which the passage gives. A carved-out provider is still disclosed, and its controls are neither described in detail nor tested.",
          ),
          " ",
          segment(
            "patching",
            "Because Sterncliff Cloud provides the infrastructure, patching the servers' operating systems is a complementary subservice organization control.",
            [
              "Because Sterncliff Cloud provides the infrastructure, patching the servers' operating systems is a complementary user entity control.",
              "Sterncliff Cloud patches the operating systems of Larchwood's virtual servers each month, and the service auditor tested the patching.",
              "Larchwood's infrastructure team applies operating system patches to its virtual servers each month.",
            ],
            "Larchwood's infrastructure team applies operating system patches to its virtual servers each month.",
            "Under infrastructure as a service, the customer manages the operating systems on its virtual servers, and Larchwood's team does the patching. It is Larchwood's own control under DC5, not a CSOC, even though the servers sit at Sterncliff. Customers do not patch Larchwood's servers, and Sterncliff does not either.",
          ),
          " ",
          segment(
            "vaultline",
            "Vaultline Backup stores TenantDesk's nightly backups and is presented by the carve-out method. Larchwood's controls assume that Vaultline encrypts the backups and purges them when instructed.",
            [
              "Vaultline Backup stores TenantDesk's nightly backups and is presented by the inclusive method. Its controls over encrypting and purging the backups are described below and identified as Vaultline's.",
              "Vaultline Backup stores TenantDesk's nightly backups and is presented by the inclusive method. Its controls over encrypting and purging the backups are described below with Larchwood's own controls.",
              "Vaultline Backup stores TenantDesk's nightly backups and is presented by the inclusive method. Vaultline management's written assertion is reproduced below in place of a description of its controls.",
            ],
            "Vaultline Backup stores TenantDesk's nightly backups and is presented by the inclusive method. Its controls over encrypting and purging the backups are described below and identified as Vaultline's.",
            "Vaultline is taking part, has given its assertion, and its controls are being tested, so it is presented by the inclusive method, which describes its controls with the portions attributable to it separately identified. Blending them into Larchwood's controls hides who performs them, and an assertion is not part of the description.",
          ),
          " ",
          segment(
            "monitoring",
            "Larchwood's contract with Sterncliff Cloud requires Sterncliff to maintain effective physical and environmental controls.",
            [
              "Larchwood's contract with Sterncliff Cloud requires Sterncliff to maintain effective physical and environmental controls and to send Larchwood a SOC 2 Type 2 report each year, which Larchwood keeps on file and gives to any customer that asks for a copy.",
              "Each year, within 30 days after receiving Sterncliff's SOC 2 Type 2 report, Larchwood's security manager reviews it, evaluates each deviation, confirms the CUECs it lists, and records the review in a memo the CIO approves.",
            ],
            "Each year, within 30 days after receiving Sterncliff's SOC 2 Type 2 report, Larchwood's security manager reviews it, evaluates each deviation, confirms the CUECs it lists, and records the review in a memo the CIO approves.",
            "DC7 asks for Larchwood's monitoring of Sterncliff, described like any control. A contract clause is a promise by Sterncliff, not something Larchwood does, and keeping a report on file is not a review. The security manager's documented review is the monitoring control the team observed.",
          ),
          " ",
          segment(
            "tested",
            "Hadley Voss LLP tested Sterncliff Cloud's physical access controls and found no exceptions.",
            [
              "Hadley Voss LLP tested Sterncliff Cloud's physical access controls and found exceptions, which Larchwood has evaluated.",
              "Larchwood's security manager tested Sterncliff Cloud's physical access controls and found no exceptions.",
            ],
            "delete",
            "Under the carve-out method, the service auditor does not test the subservice organization's controls, and the service auditor's tests are never part of management's description in any case. No version of the sentence belongs, so it comes out.",
          ),
        ),
        rp("**Complementary User Entity Controls**"),
        rp("Larchwood's controls were designed on the assumption that user entities would implement the following controls:"),
        rul(
          [
            segment(
              "cuec-admin",
              "Each customer's TenantDesk administrator grants access only to authorized individuals and removes users promptly when they no longer need access.",
              [
                "Larchwood's staff add and remove each customer's TenantDesk users when the customer sends a written request, and Larchwood reviews each customer's user list every quarter.",
                "Each customer's TenantDesk administrator reviews Larchwood's SOC 2 report each year.",
              ],
              "original",
              "Larchwood's access controls rely on each customer's administrator, who alone adds and removes the customer's users, so the assumption is a CUEC that DC6 requires. Larchwood's staff do not manage customers' users, and reading the SOC 2 report is not a control the system's design depends on.",
            ),
          ],
          [
            segment(
              "cuec-invoices",
              "Customers pay Larchwood's invoices within 30 days.",
              [
                "Customers pay Larchwood's invoices within 30 days and are responsible for the accuracy of the rent amounts they enter.",
                "Customers' finance departments approve each Larchwood invoice before it is paid.",
              ],
              "delete",
              "Paying invoices is a contract term, not a control Larchwood's system assumes in meeting its security and confidentiality commitments. Accuracy of the rent amounts entered is a user entity responsibility, communicated in the agreement, not a CUEC. The item comes out.",
            ),
          ],
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00070",
    title: "SOC 1 Type 2 report: choosing and placing modifications to the service auditor's opinion",
    blueprint: "III-B",
    skill: "Application",
    reference: "/isc/soc-engagements/reporting-on-soc-engagements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "summary",
        "Engagement Summary",
        p("**Brightmore & Kade LLP**\n**Ellingham Loan Servicing, Inc.: SOC 1 Type 2 examination, October 1, Year 1, to September 30, Year 2**"),
        p(
          "Ellingham services about 82,000 residential mortgage loans, with balances of about $9.4 billion, for 40 community banks and credit unions. It collects borrowers' payments, pays property taxes and insurance from escrow, and remits collections to the loan owners. The user entities' auditors rely on the report.",
        ),
        table(
          ["Ref.", "Control objective stated in the description"],
          [
            ["CO1", "New loans are boarded completely and accurately."],
            ["CO2", "Borrower payments and payment adjustments are recorded completely, accurately, and only with authorization."],
            ["CO3", "Escrow disbursements for property taxes and insurance are authorized and paid accurately and on time."],
            ["CO4", "Collections are remitted to loan owners completely and accurately."],
            ["CO5", "Logical access to the servicing system is restricted to authorized users."],
            ["CO6", "Changes to the servicing system are authorized, tested, and approved before they are put into production."],
          ],
          { widths: [70, null] },
        ),
      ),
      exhibit(
        "matters",
        "Matters Under Evaluation",
        p("**Brightmore & Kade LLP: matters for the engagement partner, November, Year 2**\nIn each, the matter is material unless stated otherwise."),
        table(
          ["Ref.", "Matter"],
          [
            [
              "M-1",
              "Ellingham's escrow manager must approve each tax and insurance disbursement before it is paid (CO3). Of 40 disbursements tested, 5 were paid without approval. No other control addresses CO3. All other control objectives were achieved.",
            ],
            [
              "M-2",
              "The description states that a treasury analyst reconciles each day's remittances to the bank account (CO4). That reconciliation was never put in place, and management declines to remove it from the description. CO4 was achieved through Ellingham's other described controls, which were suitably designed and operated effectively.",
            ],
            [
              "M-3",
              "Developers had unrestricted access to the production servicing system all period (CO5), and 18 of 40 changes tested were put into production without approval (CO6). Every other control objective depends on the servicing system's programmed controls, and no other control makes up for the failures. The effects are material and pervasive.",
            ],
            [
              "M-4",
              "A server failure destroyed the supervisor approvals of payment adjustments for March through June, Year 2 (CO2), and no other evidence shows whether those adjustments were approved. The matter is confined to CO2.",
            ],
            [
              "M-5",
              "Of 40 new loans tested for CO1, 1 was boarded with a wrong interest rate, which the boarding reviewer missed. The cause was isolated, and CO1 was achieved.",
            ],
            [
              "M-6",
              "In August, Year 2, ransomware destroyed Ellingham's tickets, logs, and approval records for the whole period, and no copy survived. Brightmore & Kade cannot obtain evidence about the operation of controls for most of the control objectives.",
            ],
          ],
          { widths: [60, null] },
        ),
      ),
      exhibit(
        "outline",
        "Draft Report Outline",
        p("**Ellingham Loan Servicing, Inc.: SOC 1 Type 2 report (outline of draft)**"),
        table(
          ["Section", "Contents"],
          [
            ["I", "Independent service auditor's report, by Brightmore & Kade LLP"],
            ["II", "Ellingham's assertion"],
            ["III", "Ellingham's description of its loan servicing system"],
            ["IV", "Control objectives, related controls, and Brightmore & Kade's tests of controls and results of tests"],
            ["V", "Other information provided by Ellingham (not yet drafted)"],
          ],
          { widths: [90, null] },
        ),
      ),
    ],
    body: [
      p(
        "Brightmore & Kade LLP is completing a SOC 1 Type 2 examination of Ellingham Loan Servicing, Inc.'s loan servicing system. You are the engagement manager preparing the partner's decisions on the form and content of the service auditor's report. Consider each matter in the *Matters Under Evaluation* exhibit as if it were the only matter found in the examination.",
      ),
      p("**Part 1.** For each matter in column A, select in column B the opinion that results. " + ANY_TIMES),
      grid("opinions", [415, 400], [
        [head("Matter"), head("Opinion")],
        [
          cell("M-1. Escrow disbursements without approval"),
          soc1Opinion(
            "Qualified: except for the effects of the matter",
            "The evidence shows the controls failed to achieve CO3, a material problem confined to one control objective. That calls for a qualified opinion for the effects of the matter, not an adverse one, because the other objectives were achieved.",
          ),
        ],
        [
          cell("M-2. Remittance reconciliation never put in place"),
          soc1Opinion(
            "Qualified: except for the effects of the matter",
            "A description that states a control was in place when it was not is materially misstated, and management will not correct it. The misstatement is confined to one control, so the opinion on the description is qualified for its effects. The service auditor knows the effect, so this is not a matter of possible effects.",
          ),
        ],
        [
          cell("M-3. Access and change controls failed"),
          soc1Opinion(
            "Adverse",
            "The service auditor obtained the evidence, and it shows control failures whose effects are material and pervasive, because every objective depends on the programmed controls these failures expose. That is an adverse opinion. A disclaimer is for a lack of evidence, not for evidence that controls failed.",
          ),
        ],
        [
          cell("M-4. Adjustment approvals destroyed"),
          soc1Opinion(
            "Qualified: except for the possible effects of the matter",
            "The service auditor cannot tell whether the adjustments were approved, a scope limitation, not evidence of failure. Its possible effects are material but confined to CO2, so the opinion is qualified for the possible effects of the matter.",
          ),
        ],
        [
          cell("M-5. One loan boarded with a wrong rate"),
          soc1Opinion(
            "Unmodified",
            "A deviation does not by itself modify the opinion. The cause was isolated and CO1 was achieved, so the opinion is unmodified, and the deviation is reported in the results of tests in Section IV with the 40 items tested.",
          ),
        ],
        [
          cell("M-6. Records destroyed by ransomware"),
          soc1Opinion(
            "Disclaimer of opinion",
            "The service auditor cannot obtain evidence for most control objectives, so the possible effects of the scope limitation are pervasive, and no opinion can be expressed: a disclaimer. Adverse would wrongly claim evidence that the controls failed.",
          ),
        ],
      ]),
      p("**Part 2.** For each matter in column A, select in column B the part of the opinion that is modified. " + ANY_TIMES),
      grid("parts", [415, 400], [
        [head("Matter"), head("Part of the opinion modified")],
        [
          cell("M-1. Escrow disbursements without approval"),
          opinionPart(
            "The opinion on the operating effectiveness of the controls",
            "The approval control was suitably designed and described accurately; it was skipped for 5 of 40 disbursements. Failures in operation affect the opinion on operating effectiveness.",
          ),
        ],
        [
          cell("M-2. Remittance reconciliation never put in place"),
          opinionPart(
            "The opinion on the fair presentation of the description",
            "The problem is a description that states a control was implemented when it was not. CO4 was achieved through other controls that were suitably designed and operated effectively, so the design and operating effectiveness opinions are not affected.",
          ),
        ],
        [
          cell("M-4. Adjustment approvals destroyed"),
          opinionPart(
            "The opinion on the operating effectiveness of the controls",
            "The missing approvals keep the service auditor from testing whether the control operated from March through June. Nothing suggests the control was designed badly or described wrongly, so only the operating effectiveness opinion is qualified.",
          ),
        ],
      ]),
      p("**Part 3.** For each question in column A, select the best response in column B."),
      grid("content", [415, 400], [
        [head("Question"), head("Response")],
        [
          cell("For M-1, where does the report explain why the opinion is modified?"),
          pick(
            [
              "Only in Section IV, in the results of the tests of the escrow manager's approval of each disbursement",
              "In an emphasis-of-matter paragraph placed after the opinion, which draws attention to the deviations",
              "In a paragraph immediately before the opinion, describing the matter that gives rise to the modification",
              "In Section II, which management revises to describe the deviations, so the opinion need not mention them",
            ],
            "In a paragraph immediately before the opinion, describing the matter that gives rise to the modification",
            "When the opinion is modified, a paragraph before the opinion describes the reasons, and the opinion refers to it. The results in Section IV still report the deviations, but they do not replace that paragraph. Emphasis applies only to matters that are appropriately presented, and the opinion is expressed directly on the subject matter even if management revises its assertion.",
          ),
        ],
        [
          cell("Ellingham wants to tell readers that it added a second escrow approver on October 19, Year 2. Where does that belong?"),
          pick(
            [
              "In Section IV, as part of the service auditor's results for the escrow approval control",
              "In the paragraph before the opinion, so readers see the remedy beside the modification",
              "In Section III, as a control that operated throughout the period",
              "In Section V, as other information from Ellingham that the opinion does not cover",
            ],
            "In Section V, as other information from Ellingham that the opinion does not cover",
            "Management's responses and remedies are management's statements, not the service auditor's findings, so they go in a separate section of other information, which the service auditor reads for inconsistencies but does not opine on. The second approver began on October 19, after the period ended, so presenting it in the description as a control that operated during the period would misstate the description.",
          ),
        ],
        [
          cell("If M-6 occurred, what would the service auditor's report contain?"),
          pick(
            [
              "An adverse opinion, because the missing records show the controls did not operate",
              "A statement that no opinion is expressed, without a description of the procedures performed, but identifying any deficiencies found",
              "A description of every procedure performed, so readers can judge the evidence, followed by a statement that no opinion is expressed",
              "An unmodified opinion, with an emphasis-of-matter paragraph about the ransomware attack",
            ],
            "A statement that no opinion is expressed, without a description of the procedures performed, but identifying any deficiencies found",
            "A disclaimer says that the service auditor does not express an opinion. It does not describe the procedures performed, which could overshadow the disclaimer, but it still identifies any deficiencies the service auditor found. Missing records are a lack of evidence, not evidence of failure, so an adverse opinion does not fit.",
          ),
        ],
      ]),
    ],
  },
];
