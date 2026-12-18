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
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/**
 * ISC task-based simulations, TBS-ISC-00001 to TBS-ISC-00010: the
 * customer's security controls over its cloud systems (II-B-2), then Area
 * I-A, information systems (processes, availability and change management).
 */

const DRS =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-ISC-00001: the customer's controls over its cloud systems ------- */

const CLOUD_CONTROLS = [
  "Apply the vendor's security patch to the operating system",
  "Ask the provider to patch the operating system",
  "Harden the servers to a secure configuration baseline",
  "Correct the flaw in the application's code",
  "Ask the provider to fix the flaw in the application",
  "Turn on multi-factor authentication for the users",
  "Feed the system's logs into a SIEM with alert rules",
  "Review a bank account change report before each payroll",
  "Place an intrusion prevention system in front of the system",
  "Quarantine infected files with anti-malware software",
  "Restore the system from backups kept in a separate account",
  "Rely on the provider's SOC 2 report for the system",
];
const cloudControl = picker(CLOUD_CONTROLS);

const TIMING = ["Preventive", "Detective", "Corrective"];
const timing = picker(TIMING);

/* ---- TBS-ISC-00003: RPA and outsourcing --------------------------------- */

const RPA_CONTROLS = [
  "Give the bot its own account with only the access its task needs",
  "Route every change to the bot's rules through change management",
  "Review the bot's run log and exception queue each business day",
  "Obtain Keystone's SOC 1 Type 2 report each year",
  "Perform the user entity controls listed in Keystone's report",
  "Obtain Keystone's SOC 2 Type 2 report on security and availability",
  "Have two staff accountants approve each bot run before it starts",
  "Have internal audit reperform every settlement match at year-end",
];
const rpaControl = picker(RPA_CONTROLS);

/* ---- TBS-ISC-00004: recovery objectives and availability ---------------- */

const RECOVERY = [
  "Meets both objectives",
  "Meets the RTO but not the RPO",
  "Meets the RPO but not the RTO",
  "Meets neither objective",
];
const recovery = picker(RECOVERY);

/* ---- TBS-ISC-00006: SOC 2 availability controls -------------------------- */

const FINDING = [
  "Design deficiency",
  "Operating deviation",
  "No exception noted",
  "Not tested: the circumstances did not occur",
];
const finding = picker(FINDING);

const CRITERIA = ["A1.1", "A1.2", "A1.3"];
const criterion = picker(CRITERIA);

/* ---- TBS-ISC-00007: environments and testing ----------------------------- */

const TESTS = [
  "Unit testing",
  "Integration testing",
  "System testing",
  "User acceptance testing",
  "Regression testing",
  "Parallel conversion",
  "Pilot conversion",
];
const testType = picker(TESTS);

const ENVIRONMENT_ISSUES = [
  "No weakness",
  "Developers can change production directly",
  "Sensitive production data is exposed in a test environment",
  "The test environment does not mirror production",
  "Acceptance criteria were set after the change was built",
  "Acceptance was signed off by IT rather than by the business",
];
const environmentIssue = picker(ENVIRONMENT_ISSUES);

/* ---- TBS-ISC-00008: testing change control policies ---------------------- */

const CHANGE_RESULTS = [
  "No exception",
  "Approved only after deployment",
  "No evidence of testing in staging",
  "Deployed by its own developer",
  "Emergency change not completed by the next business day",
  "Normal change logged as a standard change",
];
const changeResult = picker(CHANGE_RESULTS);

const PIPELINE_RESULTS = [
  "Consistent with the policy",
  "Lets a change reach production without independent review",
  "Lets a change that fails a test reach production",
  "Lets the pipeline's gates be changed without approval",
];
const pipelineResult = picker(PIPELINE_RESULTS);

/* ---- TBS-ISC-00009: patches and configuration parameters ----------------- */

const PATCH_RESULTS = [
  "Complies with the standard",
  "Deployed after the deadline",
  "Deployed without testing in staging",
  "Ticket closed without confirming installation",
  "Not applied, with no approved exception",
];
const patchResult = picker(PATCH_RESULTS);

const PARAMETER_RESULTS = [
  "No exception",
  "Approved change that the baseline does not yet reflect",
  "Changed without an approved change request",
  "New setting left at its vendor default without a decision",
];
const parameterResult = picker(PARAMETER_RESULTS);

export const simulations: TbsQuestion[] = [
  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00001",
    title: "Cloud systems: the customer's preventive, detective and corrective controls by service model",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "plan",
        "Cloud Migration Plan",
        p("**Ostrander Valve Co.**\n**Cloud migration plan, approved by the IT steering committee on February 10, Year 2**"),
        table(
          ["System", "Provider", "Service model", "Arrangement"],
          [
            [
              "Payroll",
              "Brindmoor Payroll Online",
              "Software as a service (SaaS)",
              "Ostrander's payroll staff sign in through a web browser to Brindmoor's payroll application, which Brindmoor develops, hosts, and maintains. Ostrander enters employees, pay rates, bank accounts, and hours, and sets up its own users and their permissions.",
            ],
            [
              "Quoting",
              "Quenby Cloud Platform",
              "Platform as a service (PaaS)",
              "Ostrander's two developers write the code of its custom quoting application and deploy it to Quenby's platform, which supplies the servers, operating systems, database engine, and development tools. Customers may not install network devices or security software on the platform.",
            ],
            [
              "Cost accounting",
              "Sablecrest Compute",
              "Infrastructure as a service (IaaS)",
              "Ostrander rents two virtual servers, storage, and networking. Its IT staff install the operating system, a database product that Ostrander already licenses, and the legacy cost accounting software, and they set up the storage that holds the system's backup files.",
            ],
          ],
          { widths: [100, 140, 130, null] },
        ),
        p(
          "All three providers run public clouds from their own data centers. Each contract runs for three years, and each provider commits to 99.9% monthly availability. Go-live for all three systems is planned for June 1, Year 2.",
        ),
      ),
      exhibit(
        "findings",
        "Security Assessment Findings",
        p(
          "**Harwick Lane Security LLC**\n**Security assessment of Ostrander Valve Co.'s cloud systems: findings**\n**Fieldwork September 8 to 19, Year 2; report dated September 26, Year 2**",
        ),
        table(
          ["Finding", "System", "Observation"],
          [
            [
              "F-1",
              "Cost accounting",
              "On September 10, Ostrander's intrusion detection system alerted its IT staff that an outside address was using a critical, remotely exploitable flaw in the operating system to run commands on one cost accounting server. The staff ended the session within the hour and found no change to programs or data. The September 15 vulnerability scan found that both servers still lack the vendor's security patch for the flaw, which the vendor released on July 30. Ostrander's patch standard requires critical patches to be applied within 30 days of release.",
            ],
            [
              "F-2",
              "Cost accounting",
              "Both servers were built from the operating system vendor's default image. Remote desktop and file-sharing services are running, and the image's default administrator account is enabled with its default password. The cost accounting software uses none of them.",
            ],
            [
              "F-3",
              "Quoting",
              "A penetration test found that the quoting application builds its database queries directly from the text users type in the quote request form, so a crafted entry can read or change the quote database (SQL injection). The platform's logs show that on August 22 someone used the flaw to read the full list of customer quotes. No quote was changed.",
            ],
            [
              "F-4",
              "Quoting",
              "The platform logs every sign-in to the quoting application and every change to its code and settings, and Ostrander can export the logs at any time. No one at Ostrander reviews them, so an attack on the application could go unnoticed until it caused visible harm. Sign-ins to the platform already require multi-factor authentication.",
            ],
            [
              "F-5",
              "Payroll",
              "In August a phishing email led two payroll clerks to enter their passwords on a fake Brindmoor sign-in page. Three days later someone signed in to one clerk's account from another country with the password alone. Brindmoor's application offers multi-factor authentication as a setting that each customer controls, and Ostrander has not turned it on.",
            ],
            [
              "F-6",
              "Payroll",
              "Any of Ostrander's four payroll clerks can change an employee's direct deposit bank account. Brindmoor's application cannot require a second person to approve the change, but it produces a report of every bank account change and the user who made it. No one at Ostrander reviews the report.",
            ],
          ],
          { widths: [70, 120, null] },
        ),
        p(
          "Note: Sablecrest's SOC 2 Type 2 report for the year ended June 30, Year 2, covers its data centers, network, and virtualization layer and reports no exceptions. Brindmoor's and Quenby's reports are due in November.",
        ),
      ),
      exhibit(
        "email",
        "Email from Controller",
        fields(
          ["From:", "Renata Szabo, Controller"],
          ["To:", "IT audit senior"],
          ["Sent:", "October 1, Year 2"],
          ["Subject:", "Responding to the security assessment"],
        ),
        p(
          "Harwick Lane's findings came in last week. Before the audit committee meets on October 20, I need a response plan that names, for each finding, the control Ostrander itself will put in place and whether that control is preventive, detective, or corrective.",
        ),
        p(
          "Our IT director's view is that security is the providers' job now that the systems are in the cloud. The director suggests that we forward the findings to Brindmoor, Quenby, and Sablecrest and rely on their SOC 2 reports. Please check that view before the plan goes to the committee.",
        ),
        p("Renata"),
      ),
    ],
    body: [
      p(
        "Ostrander Valve Co., a manufacturer of industrial valves, moved three of its systems to the cloud on June 1, Year 2. You are the IT audit senior in Ostrander's internal audit department. The controller has asked you to help prepare Ostrander's response to an outside firm's security assessment of the three systems.",
      ),
      p(
        "Using the information in the exhibits above, select in column B the control that Ostrander itself should put in place to address each finding in column A, and in column C whether that control is primarily preventive, detective, or corrective. " +
          ANY_TIMES,
      ),
      grid("controls", [220, 420, 180], [
        [head("Finding"), head("Control Ostrander should put in place"), head("Classification")],
        [
          cell("F-1: Missing operating system patch on the cost accounting servers"),
          cloudControl(
            "Apply the vendor's security patch to the operating system",
            "Cost accounting runs on IaaS: Ostrander's IT staff installed the operating system on servers rented from Sablecrest, so patching it is Ostrander's job, and the 30-day deadline in its patch standard passed on August 29. Sablecrest's responsibility stops at the virtualization layer, so asking it to patch leaves the flaw open. An intrusion prevention system might block some attempts to exploit the flaw, but the flaw would remain, and with no change to programs or data there is nothing to restore or quarantine.",
          ),
          timing(
            "Corrective",
            "The patch removes the flaw that the attacker used on September 10, a known weakness in software already in use. Acting after the event to fix its cause makes it a corrective control, as patches, virus quarantining, and restoring from backups are.",
          ),
        ],
        [
          cell("F-2: Default services and administrator account on the cost accounting servers"),
          cloudControl(
            "Harden the servers to a secure configuration baseline",
            "Turning off services the system does not use, disabling the default administrator account, and changing default passwords is system hardening, done against a secure configuration baseline such as a CIS Benchmark. Under IaaS the configuration of the virtual servers is Ostrander's, not Sablecrest's.",
          ),
          timing(
            "Preventive",
            "Hardening removes ways in before an attack can use them, shrinking the attack surface, so it is a preventive control.",
          ),
        ],
        [
          cell("F-3: Database queries built from user input in the quoting application"),
          cloudControl(
            "Correct the flaw in the application's code",
            "Under PaaS, Quenby runs the servers, operating systems, and database engine, but Ostrander's developers wrote the quoting code, so they must correct it, for example by passing user input to the database only as data. Quenby has no part in Ostrander's code. An intrusion prevention system is ruled out: customers may not install network devices on Quenby's platform, and the flaw would remain in any case. No quote was changed, so there is nothing to restore.",
          ),
          timing(
            "Corrective",
            "Correcting the code removes the flaw that was used on August 22 in software already in production. Like a patch, it acts after the event to fix its cause, so it is a corrective control.",
          ),
        ],
        [
          cell("F-4: Quoting platform logs that no one reviews"),
          cloudControl(
            "Feed the system's logs into a SIEM with alert rules",
            "A log detects nothing until someone, or something, reviews it. Sending the exported logs to a security information and event management (SIEM) system, with rules that alert on unusual sign-ins and changes, turns them into log analysis. Quenby produces the logs, but watching them for attacks on Ostrander's own application is Ostrander's job. Multi-factor authentication is already in place, so the gap the finding describes is detection.",
          ),
          timing(
            "Detective",
            "Log analysis discovers an attack while it is under way or after it has happened, so it is a detective control.",
          ),
        ],
        [
          cell("F-5: Sign-in to the payroll application with a captured password"),
          cloudControl(
            "Turn on multi-factor authentication for the users",
            "The attacker needed only the captured password. With multi-factor authentication, a sign-in also needs a second factor the attacker does not have. Brindmoor offers it as a setting each customer controls, and identity and access management stays with the customer even under SaaS, so turning it on is Ostrander's job, not Brindmoor's.",
          ),
          timing(
            "Preventive",
            "Multi-factor authentication is an access control that stops each unauthorized sign-in before the attacker gets in, so its primary purpose is preventive, even though Ostrander turns it on after the August sign-in.",
          ),
        ],
        [
          cell("F-6: Bank account changes by payroll clerks"),
          cloudControl(
            "Review a bank account change report before each payroll",
            "The application cannot require a second approver, so Ostrander cannot stop a clerk's change in the system. It can find an unauthorized change before money is paid by having someone other than the clerks review the change report before each payroll is released. Multi-factor authentication would not help, because the risk is clerks using their own valid accounts.",
          ),
          timing(
            "Detective",
            "Reviewing changes that have already been made discovers unauthorized ones after the fact, in time to stop the payment, so the review is a detective control.",
          ),
        ],
      ]),
    ],
  },
  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00002",
    title: "Reconciling a process to its documentation: revising a cash receipts narrative",
    blueprint: "I-A-2",
    skill: "Analysis",
    reference: "/isc/data-management/reconciling-and-improving-processes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "narrative",
        "Cash Receipts Narrative",
        p("**Halloway Industrial Supply Co.**\n**Cash receipts narrative**\nApproved by the controller. Last revised March 15, Year 1."),
        ol(
          "Customers mail checks to Halloway's office. Two mailroom clerks open the mail together, restrictively endorse each check, and list it on a remittance list, which both clerks sign.",
          "The mailroom sends the checks and a copy of the remittance list to the cashier, who prepares and makes the daily deposit, and sends the remittance advices to the accounts receivable (AR) clerk.",
          "The AR clerk applies each payment to customer invoices by hand from the remittance advices.",
          "Each day, the general accountant, who does not handle cash or post to accounts receivable, compares the deposit total on the bank's daily report with the total posted to accounts receivable, investigates any difference, and initials the comparison.",
          "The AR clerk prints the daily cash receipts journal and files it in the cash receipts binder.",
          "Payments that cannot be applied are posted to unapplied cash. Each week, the AR manager reviews the unapplied cash report and resolves items older than 30 days.",
          "Only the AR manager can issue credit memos in the ERP system.",
          "The general accountant prepares the monthly bank reconciliation within 10 business days after month-end, and the controller reviews and signs it.",
        ),
      ),
      exhibit(
        "walkthrough",
        "Walkthrough Notes",
        p("**Halloway Industrial Supply Co.**\n**Walkthrough of cash receipts, prepared by internal audit on November 24, Year 2**"),
        p("We traced the receipts of November 12, Year 2, through the process and inspected the evidence noted below."),
        table(
          ["Narrative paragraph", "What we observed and inspected"],
          [
            [
              "1 and 2",
              "Since July 1, Year 2, customers have paid through a lockbox at Pinecrest National Bank, which the CFO approved in May, Year 2. The bank deposits each check on the day it arrives and sends a daily file of payment details and check images, which the AR clerk uploads to the ERP system. The mailroom and the cashier no longer handle customer checks. About 30 checks a month still arrive at the office. Under a procedure the controller set up when the lockbox began, the receptionist logs each one and sends it to the lockbox by courier the same day, and each week the AR manager agrees the log to the lockbox deposit records. We inspected the log and the AR manager's weekly agreements for October and November.",
            ],
            [
              "3",
              "Since June, Year 2, the ERP system has applied each payment whose invoice number and amount match an open invoice. The setting was turned on under change ticket CHG-0412, which the controller approved. The AR clerk applies the rest from the check images and payment details. Of the 212 payments received on November 12, the system applied 181 and the AR clerk applied 31.",
            ],
            [
              "4",
              "The general accountant left Halloway in August, Year 2. Since then, the AR clerk has performed the daily comparison and initialed it herself. The controller told us that a new general accountant starts in January, Year 3, and that the comparison must still be performed by someone who does not post receipts.",
            ],
            [
              "5",
              "The AR clerk still prints the journal each day. No one has opened the binder since Year 1, and the journal is kept in the ERP system. On November 20, Year 2, the controller approved stopping the printout.",
            ],
            [
              "6",
              "We inspected the AR manager's reviews of the unapplied cash report for the weeks of October 26 and November 2, Year 2. Items older than 30 days were researched and resolved, as the narrative describes.",
            ],
            [
              "7",
              "The ERP access listing shows that the AR clerk's role, like the AR manager's, can issue credit memos. IT told us that the clerk's role was copied from the AR manager's when she was hired. The credit memo register shows that the AR manager issued all 64 credit memos in Year 2, and the AR clerk told us she has never issued one.",
            ],
            [
              "8",
              "The September, Year 2, bank reconciliation was completed and signed by the controller on October 27, Year 2, more than 10 business days after month-end. The controller explained that the work fell behind after the general accountant left, and that the 10-business-day requirement remains.",
            ],
          ],
          { widths: [110, null] },
        ),
      ),
      exhibit(
        "standard",
        "Process Documentation Standard",
        p("**Halloway Industrial Supply Co.**\n**Process Documentation Standard, Section 3 (excerpt)**"),
        p(
          "**3.1** A process narrative describes the process as it operates with management's approval: each step, each control, who performs it, and the evidence it leaves. System access is described as it is set up in the system.",
        ),
        p("**3.2** When a walkthrough finds that practice differs from the narrative:"),
        ul(
          "(a) If the process changed with management's approval and the risks the old steps addressed are still covered, revise the narrative to describe current practice.",
          "(b) If a documented control was skipped, performed late, or performed by someone other than the person the narrative names, keep the control in the narrative as written, and report the difference to management as a deviation.",
          "(c) If a step adds no control and management has approved stopping it, remove it from the narrative.",
          "(d) Do not describe a control that is not in place. Report the missing control to management as a control gap, and add it to the narrative once it is in place.",
        ),
      ),
    ],
    body: [
      p(
        "Halloway Industrial Supply Co. distributes fasteners and fittings to manufacturers and collects about $96 million a year from its customers. You are a senior internal auditor. In November, Year 2, internal audit walked through the cash receipts process and compared each step with the narrative last revised in March, Year 1. The results are in the *Walkthrough Notes* exhibit.",
      ),
      p(
        "The accounts receivable (AR) manager has drafted the revised narrative below. Review the draft against the exhibits and revise it so that it follows Halloway's *Process Documentation Standard*.",
      ),
      p(DRS),
      review(
        "narrative-draft",
        rfields(
          ["Document:", "Cash receipts narrative"],
          ["Status:", "DRAFT revision, prepared by the AR manager on December 1, Year 2"],
        ),
        rp(
          "1. ",
          segment(
            "lockbox",
            "Customers mail payments to a lockbox at Pinecrest National Bank, which deposits each check on the day it arrives and sends a daily file of payment details and check images that the AR clerk uploads to the ERP system.",
            [
              "Customers mail checks to Halloway's office, where two mailroom clerks open the mail together, restrictively endorse each check, and list it on a remittance list that both clerks sign.",
              "Customers mail payments to a lockbox at Pinecrest National Bank, which forwards the checks to Halloway's cashier to prepare the daily deposit.",
            ],
            "original",
            "The lockbox replaced the mailroom and the cashier with the CFO's approval, and the risk the old steps addressed, loss or theft of checks before deposit, is still covered, because the bank deposits the checks and employees no longer handle them. Under section 3.2(a) the narrative describes current practice, and the draft does so accurately.",
          ),
          " ",
          segment(
            "office-checks",
            "Checks that still arrive at the office are logged by the receptionist and sent to the lockbox by courier the same day, and each week the AR manager agrees the log to the lockbox deposit records.",
            [
              "Checks that still arrive at the office are given to the AR clerk, who deposits them with the next day's receipts.",
              "Checks that still arrive at the office are opened by two mailroom clerks, who list them on a remittance list that both clerks sign.",
            ],
            "original",
            "The walkthrough found this procedure, set up by the controller when the lockbox began, and inspected the log and the AR manager's weekly agreements. It covers the risk for the few checks that bypass the lockbox, so under 3.2(a) the narrative describes it as it operates. Handing checks to the AR clerk is neither the practice nor a sound one, and the mailroom steps have ended.",
          ),
        ),
        rp(
          "2. ",
          segment(
            "apply",
            "The AR clerk applies each payment to customer invoices by hand from the payment details.",
            [
              "The ERP system applies each payment whose invoice number and amount match an open invoice, and the AR clerk applies the rest from the check images and payment details.",
              "The ERP system applies every payment, and the AR clerk no longer applies payments.",
              "The AR clerk applies each payment by hand, and the ERP system then checks her work against the open invoices.",
            ],
            "The ERP system applies each payment whose invoice number and amount match an open invoice, and the AR clerk applies the rest from the check images and payment details.",
            "Automatic application was turned on under an approved change ticket, and the payments the system cannot match still go to the AR clerk, so the change is approved and the risk is covered: under 3.2(a) the narrative is revised to current practice. On November 12 the system applied 181 of 212 payments, so neither 'by hand' nor 'every payment' describes the process.",
          ),
        ),
        rp(
          "3. ",
          segment(
            "comparison",
            "Each day, the AR clerk compares the deposit total on the bank's daily report with the total posted to accounts receivable, investigates any difference, and initials the comparison.",
            [
              "Each day, the general accountant, who does not handle cash or post to accounts receivable, compares the deposit total on the bank's daily report with the total posted to accounts receivable, investigates any difference, and initials the comparison.",
              "Each month, the AR clerk compares the deposit totals on the bank's reports with the totals posted to accounts receivable, investigates any difference, and initials the comparison.",
              "Each day, the AR clerk compares the deposit total with the total posted to accounts receivable, and the AR manager reviews her comparisons at month-end.",
            ],
            "Each day, the general accountant, who does not handle cash or post to accounts receivable, compares the deposit total on the bank's daily report with the total posted to accounts receivable, investigates any difference, and initials the comparison.",
            "The comparison is meant to be independent of the person who posts receipts, and the controller confirmed that it still must be. The AR clerk performing it since August is a documented control performed by someone other than the person the narrative names, a deviation under 3.2(b). The narrative keeps the control as written and the deviation is reported; writing the AR clerk, or a month-end review no one performs, into the narrative would document the weakness as the approved process.",
          ),
        ),
        rp(
          "4. ",
          segment(
            "printout",
            "The AR clerk prints the daily cash receipts journal and files it in the cash receipts binder.",
            [
              "The AR manager prints the daily cash receipts journal and files it in the cash receipts binder.",
              "The AR clerk prints the daily cash receipts journal, and the controller reviews the binder each month.",
            ],
            "delete",
            "The printout adds no control: no one has opened the binder since Year 1, and the journal is kept in the ERP system. The controller approved stopping it, so under 3.2(c) the step comes out of the narrative. Adding a monthly review by the controller would describe a control that is not in place, which 3.2(d) forbids.",
          ),
        ),
        rp(
          "5. Payments that cannot be applied are posted to unapplied cash. ",
          segment(
            "unapplied",
            "Each week, the AR manager reviews the unapplied cash report and resolves items older than 30 days.",
            [
              "Each month, the AR manager reviews the unapplied cash report and resolves items older than 60 days.",
              "Each week, the AR clerk reviews the unapplied cash report and resolves items older than 30 days.",
            ],
            "original",
            "The walkthrough found the weekly review performed by the AR manager for items older than 30 days, exactly as the narrative describes. Nothing in this step changed, so the draft states it correctly.",
          ),
        ),
        rp(
          "6. ",
          segment(
            "credit-memos",
            "Only the AR manager can issue credit memos in the ERP system.",
            [
              "The AR manager issues credit memos. The ERP roles of both the AR manager and the AR clerk allow credit memos to be issued.",
              "The AR clerk issues credit memos, and the AR manager reviews them each month.",
              "Only the AR manager can issue credit memos in the ERP system, and the AR clerk has never issued one.",
            ],
            "The AR manager issues credit memos. The ERP roles of both the AR manager and the AR clerk allow credit memos to be issued.",
            "The restriction was never set up: the clerk's role, copied from the AR manager's, can issue credit memos. That is a control gap, and under 3.1 and 3.2(d) the narrative describes access as it is set up and does not claim a control that is not in place. That the clerk has never used the access does not close the gap, since a clerk who applies payments and can issue credit memos could hide a diverted payment; the gap is reported to management.",
          ),
        ),
        rp(
          "7. ",
          segment(
            "bank-rec",
            "The general accountant prepares the monthly bank reconciliation within 20 business days after month-end, and the controller reviews and signs it.",
            [
              "The general accountant prepares the monthly bank reconciliation within 10 business days after month-end, and the controller reviews and signs it.",
              "The controller prepares and signs the monthly bank reconciliation within 20 business days after month-end.",
              "The general accountant prepares the monthly bank reconciliation when time permits, and the controller reviews and signs it.",
            ],
            "The general accountant prepares the monthly bank reconciliation within 10 business days after month-end, and the controller reviews and signs it.",
            "The September reconciliation was completed after the 10-business-day deadline: a documented control performed late, which is a deviation under 3.2(b). The controller confirmed that the requirement remains, so the narrative keeps it as written. Changing the deadline to 20 days would rewrite the control to fit the deviation.",
          ),
        ),
      ),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00003",
    title: "Improving a process: RPA or outsourcing for settlement processing",
    blueprint: "I-A-2",
    skill: "Application",
    reference: "/isc/data-management/reconciling-and-improving-processes",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "process",
        "Settlement Process Summary",
        p("**Pell & Rowan Home Goods, Inc.**\n**Daily settlement processing, prepared by the assistant controller, September, Year 2**"),
        table(
          ["Item", "Detail"],
          [
            ["Settlement sources", "9: six card processors and three online marketplaces. Each source settles once every business day."],
            ["Business days", "260 a year"],
            [
              "Current process",
              "For each settlement, a staff accountant signs in to the source's web portal, downloads the settlement report, keys gross sales, fees, and refunds into a journal entry in the ERP system, and matches the net amount to the deposit in the bank feed. None of the portals offers a file transfer or an interface to the ERP system.",
            ],
            ["Time", "An average of 30 minutes per settlement"],
            ["Staff cost", "$45 an hour, including benefits"],
            ["Net deposits", "About $84 million a year"],
          ],
          { widths: [150, null] },
        ),
      ),
      exhibit(
        "proposals",
        "Proposals",
        p("**Option A: Robotic process automation, proposed by Ardent Automation**"),
        ul(
          "A software bot signs in to each portal, downloads the settlement report, posts the journal entry, and matches the net amount to the bank deposit.",
          "Ardent expects 90% of settlements to post and match with no human work. The other 10% go to an exception queue, where a staff accountant resolves each in an average of 40 minutes.",
          "A staff accountant reviews the bot's run log and exception queue for 15 minutes each business day.",
          "Build cost: $26,000, one time. License and support: $14,000 a year.",
        ),
        p("**Option B: Outsourcing to Keystone Ledger Services**"),
        ul(
          "Keystone's staff process each settlement, from download to matching, for $17 a settlement.",
          "Pell & Rowan's staff keep 120 hours a year of oversight: researching the exceptions Keystone reports, reviewing Keystone's SOC 1 report, and reviewing the monthly settlement summary Keystone sends.",
          "Transition cost: $12,000, one time.",
          "Keystone's SOC 1 Type 2 report states that its controls achieve their objectives only if each user entity notifies Keystone of new settlement sources and bank accounts and reviews the monthly settlement summary.",
        ),
      ),
      exhibit(
        "email",
        "Email from Assistant Controller",
        fields(
          ["From:", "Dana Whitfield, Assistant Controller"],
          ["To:", "Internal audit"],
          ["Sent:", "September 22, Year 2"],
          ["Subject:", "Settlement options: controls"],
        ),
        p("A few things to consider before the steering committee meets:"),
        ul(
          "For Ardent's two-week pilot, the bot ran under my user ID, because a bot account had not been set up. My ID can also post manual journal entries and approve vendor payments.",
          "Ardent set the bot to treat a settlement and a deposit as matched when they differ by $5 or less. Ardent's developer can change that tolerance.",
          "One of the marketplaces redesigned its seller portal twice last year, each time without notice.",
          "We lost one of our three staff accountants in August and have not replaced her.",
        ),
        p("Dana"),
      ),
    ],
    body: [
      p(
        "Pell & Rowan Home Goods, Inc. sells kitchen and home goods through its own website and three online marketplaces. You are on the internal audit team, and the steering committee has asked you to evaluate two proposals for improving the daily processing of card and marketplace settlements.",
      ),
      p(
        "**Part 1.** Using the exhibits, enter the amounts in column B. Enter whole dollars, and ignore income taxes and the time value of money.",
      ),
      ul(
        "Annual cost is staff time at $45 an hour plus any annual fees. It excludes one-time costs.",
        "The 3-year net benefit is three years of annual savings compared with the current process, less the option's one-time cost. Enter a negative amount with a leading minus sign.",
      ),
      grid("costs", [560, 255], [
        [head("Measure"), head("Amount ($)")],
        [
          cell("Annual cost of the current process"),
          num(
            52650,
            "9 sources × 260 business days = 2,340 settlements a year. 2,340 × 30 minutes = 1,170 hours, and 1,170 × $45 = $52,650. The $84 million of deposits does not enter the cost.",
          ),
        ],
        [
          cell("Option A: annual cost after the change"),
          num(
            23945,
            "Exceptions: 2,340 × 10% = 234, at 40 minutes each = 156 hours. Daily review: 260 days × 15 minutes = 65 hours. (156 + 65) × $45 = $9,945, plus $14,000 of license and support = $23,945. The $26,000 build cost is one-time and is left out.",
          ),
        ],
        [
          cell("Option A: 3-year net benefit"),
          num(
            60115,
            "Annual saving: $52,650 - $23,945 = $28,705. Three years: 3 × $28,705 = $86,115, less the $26,000 build cost = $60,115.",
          ),
        ],
        [
          cell("Option B: annual cost after the change"),
          num(
            45180,
            "Fees: 2,340 × $17 = $39,780. Oversight: 120 hours × $45 = $5,400. Total: $39,780 + $5,400 = $45,180. The $12,000 transition cost is one-time and is left out.",
          ),
        ],
        [
          cell("Option B: 3-year net benefit"),
          num(
            10410,
            "Annual saving: $52,650 - $45,180 = $7,470. Three years: 3 × $7,470 = $22,410, less the $12,000 transition cost = $10,410.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Whichever option is chosen, the steering committee wants the control that most directly addresses each risk in column A. Using the exhibits, select in column B the most appropriate control. " +
          ANY_TIMES,
      ),
      grid("controls", [430, 385], [
        [head("Risk"), head("Control")],
        [
          cell("Option A: the bot runs under the assistant controller's user ID, as it did in the pilot."),
          rpaControl(
            "Give the bot its own account with only the access its task needs",
            "A bot needs credentials of its own that carry only the access its task requires (least privilege). Under the assistant controller's ID, software that only posts settlement entries could post any journal entry and approve vendor payments, and its actions could not be told apart from hers in the logs.",
          ),
        ],
        [
          cell("Option A: Ardent's developer raises the tolerance within which the bot treats a settlement and a deposit as matched."),
          rpaControl(
            "Route every change to the bot's rules through change management",
            "The tolerance decides which differences are posted with no one looking at them, so a change to it needs authorization, testing, and approval like any program change. A daily review of the exception queue would not catch a wider tolerance, because the bot would stop sending those differences to the queue.",
          ),
        ],
        [
          cell("Option A: a marketplace redesigns its portal, the bot can no longer download that marketplace's reports, and its settlements go unrecorded."),
          rpaControl(
            "Review the bot's run log and exception queue each business day",
            "Bots break when the screens they read change, and one marketplace redesigned its portal twice last year without notice. A daily review of the run log and exception queue finds a failed download within a day. Change management cannot help here, because the change is made by the marketplace, not by Pell & Rowan.",
          ),
        ],
        [
          cell("Option B: Pell & Rowan's financial statements depend on Keystone's controls over posting and matching throughout the year."),
          rpaControl(
            "Obtain Keystone's SOC 1 Type 2 report each year",
            "Outsourcing moves the work but not the responsibility for it. Keystone's controls affect Pell & Rowan's financial reporting, so the relevant report is a SOC 1 report, and a Type 2 report tests whether the controls operated effectively over a period. A SOC 2 report addresses the trust services categories, not controls over financial reporting.",
          ),
        ],
        [
          cell("Option B: Keystone's controls work only if Pell & Rowan reports new settlement sources and bank accounts and reviews Keystone's monthly summary."),
          rpaControl(
            "Perform the user entity controls listed in Keystone's report",
            "These are complementary user entity controls: Keystone's report assumes Pell & Rowan performs them. Obtaining the report does not perform them, and if Pell & Rowan does not, a new marketplace or bank account could go unreconciled with no one noticing.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00004",
    title: "Business continuity and disaster recovery: recovery objectives and availability",
    blueprint: "I-A-3",
    skill: "Application",
    reference: "/isc/information-systems/availability",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "bia",
        "Business Impact Analysis",
        p("**Ashgrove Furniture Makers, Inc.**\n**Business impact analysis: recovery objectives, approved by the risk committee on January 28, Year 2**"),
        table(
          ["System", "Recovery time objective", "Recovery point objective", "Maximum tolerable downtime"],
          [
            ["Online order entry", "2 hours", "15 minutes", "12 hours"],
            ["Warehouse management", "8 hours", "4 hours", "48 hours"],
            ["General ledger", "24 hours", "24 hours", "72 hours"],
            ["Payroll", "72 hours", "24 hours", "48 hours"],
            ["Fixed assets", "120 hours", "168 hours", "240 hours"],
          ],
          { widths: [190, null, null, null], align: ["left", "right", "right", "right"] },
        ),
      ),
      exhibit(
        "drp",
        "Disaster Recovery Plan",
        p("**Ashgrove Furniture Makers, Inc.**\n**Disaster recovery plan, Section 4: data protection and recovery (excerpt)**"),
        table(
          ["System", "Data protection", "Recovery arrangement and latest test"],
          [
            [
              "Online order entry",
              "Synchronous replication to the hot site; each transaction is confirmed at both sites before it completes.",
              "Fail over to the hot site. In the failover test on March 14, Year 2, the system was available at the hot site 3 hours after the test began.",
            ],
            [
              "Warehouse management",
              "Full backup each night at 10:00 p.m. and incremental backups at 4:00 a.m., 10:00 a.m., and 4:00 p.m., each copied to cloud storage in another region as it finishes.",
              "Restore at the hosting provider's second data center from the cloud copies. In the restore test on April 9, Year 2, the system was available 5 hours after the test began.",
            ],
            [
              "General ledger",
              "Full backup each night at midnight, written to a backup appliance at the recovery site.",
              "Restore at the warm site. In the restore test on May 20, Year 2, the system was available 20 hours after the test began.",
            ],
            [
              "Fixed assets",
              "Full backup every other Sunday, copied to tape and sent to an off-site vault the next day.",
              "Restore at a cold site. Delivery and setup of equipment is estimated at 7 days.",
            ],
            [
              "Payroll",
              "Processed by Fennimore Payroll, a SaaS provider.",
              "Fennimore's contract commits to restoring service within 24 hours of a disruption.",
            ],
          ],
          { widths: [150, null, null] },
        ),
      ),
      exhibit(
        "hosting",
        "Hosting Report",
        p("**Harlan Hosting Services**\n**Monthly service report for Ashgrove Furniture Makers, Inc.: warehouse management system, June, Year 2**"),
        p(
          "Service level agreement: agreed service time is 6:00 a.m. to 10:00 p.m. every day. Harlan commits to availability of 99.5% of the agreed service time each month. June has 30 days.",
        ),
        table(
          ["Date", "Unavailable from", "Unavailable until", "Cause"],
          [
            ["June 4", "1:30 a.m.", "4:00 a.m.", "Planned database upgrade"],
            ["June 11", "8:15 a.m.", "9:45 a.m.", "Storage controller failure"],
            ["June 19", "9:00 p.m.", "11:30 p.m.", "Network outage at Harlan's data center"],
            ["June 26", "5:30 a.m.", "6:15 a.m.", "Utility power failure; generator start delayed"],
          ],
          { widths: [110, 150, 150, null] },
        ),
        p(
          "Reliability, last 36 months: the servers that run the warehouse management system have run an average of 594 hours between failures, and failures have taken an average of 6 hours to repair.",
        ),
      ),
    ],
    body: [
      p(
        "Ashgrove Furniture Makers, Inc. makes and sells furniture through its website and a network of dealers. Its warehouse management system is hosted by Harlan Hosting Services; its other systems run in Ashgrove's own data center. You are an IT auditor in Ashgrove's internal audit department, reviewing business continuity and disaster recovery arrangements as of June 30, Year 2.",
      ),
      p("**Part 1.** Using the *Hosting Report* exhibit, enter the amounts in column B for the warehouse management system for June, Year 2."),
      ul(
        "Enter minutes as whole numbers.",
        "Enter percentages rounded to two decimal places, without the percent sign (for example, 97.25).",
      ),
      grid("availability", [560, 255], [
        [head("Measure"), head("Amount")],
        [
          cell("Downtime counted under the service level agreement (minutes)"),
          num(
            165,
            "Only time inside the agreed service time (6:00 a.m. to 10:00 p.m.) counts. June 4 falls wholly outside it: 0. June 11: 8:15 to 9:45 a.m. = 90 minutes. June 19: 9:00 to 10:00 p.m. = 60 minutes (the rest is after 10:00 p.m.). June 26: 6:00 to 6:15 a.m. = 15 minutes. Total 90 + 60 + 15 = 165 minutes.",
          ),
        ],
        [
          cell("Availability for the month under the service level agreement (%)"),
          num(
            99.43,
            "Agreed service time is 16 hours × 30 days = 480 hours, or 28,800 minutes. Availability = (28,800 - 165) ÷ 28,800 = 99.43%. Measuring against all 720 hours, or counting all 435 minutes of outage, uses the wrong base.",
            decimals(2),
          ),
        ],
        [
          cell("Most downtime the 99.5% commitment allowed for the month (minutes)"),
          num(
            144,
            "28,800 minutes × (100% - 99.5%) = 144 minutes. Harlan's 165 minutes of downtime exceed it, so Harlan missed its commitment for June.",
          ),
        ],
        [
          cell("Availability implied by the mean time between failures and mean time to repair (%)"),
          num(
            99,
            "Availability = MTBF ÷ (MTBF + MTTR) = 594 ÷ (594 + 6) = 594 ÷ 600 = 99.00%. This describes reliability over time; whether Harlan met its SLA in June is measured from the downtime within the agreed service time.",
            decimals(2),
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the *Business Impact Analysis* and *Disaster Recovery Plan* exhibits, evaluate the recovery design of each system in column A against its recovery time objective (RTO) and recovery point objective (RPO), based on its data protection and its latest test or estimate. Select the evaluation in column B. " +
          ANY_TIMES,
      ),
      grid("objectives", [400, 415], [
        [head("System"), head("Evaluation of the recovery design")],
        [
          cell("Online order entry"),
          recovery(
            "Meets the RPO but not the RTO",
            "Synchronous replication confirms each transaction at both sites, so no data is lost, within the 15-minute RPO. But the failover test took 3 hours, longer than the 2-hour RTO. Meeting the 12-hour maximum tolerable downtime does not meet the RTO.",
          ),
        ],
        [
          cell("Warehouse management"),
          recovery(
            "Meets the RTO but not the RPO",
            "Backups run at 10:00 p.m., 4:00 a.m., 10:00 a.m., and 4:00 p.m., 6 hours apart, so a failure just before a backup loses up to 6 hours of data, more than the 4-hour RPO. The 5-hour restore is within the 8-hour RTO.",
          ),
        ],
        [
          cell("General ledger"),
          recovery(
            "Meets both objectives",
            "A nightly backup written directly to the recovery site loses at most 24 hours of data, which the 24-hour RPO accepts. The 20-hour restore test is within the 24-hour RTO.",
          ),
        ],
        [
          cell("Fixed assets"),
          recovery(
            "Meets neither objective",
            "A full backup every other Sunday can leave 14 days (336 hours) of changes unprotected, more than the 168-hour RPO. A cold site estimated at 7 days (168 hours) exceeds the 120-hour RTO.",
          ),
        ],
      ]),
      p("**Part 3.** Select the response in column B."),
      grid("revise", [460, 355], [
        [head("Question"), head("Response")],
        [
          cell("Which system's recovery objectives are inconsistent with each other, so that the business impact analysis must be revised?"),
          pick(
            ["Online order entry", "Warehouse management", "General ledger", "Payroll", "Fixed assets"],
            "Payroll",
            "The RTO can be no longer than the maximum tolerable downtime, and is usually shorter. Payroll's RTO of 72 hours exceeds its 48-hour maximum tolerable downtime, so recovery could meet the objective and still finish after the damage becomes severe. Fixed assets' RPO is longer than its RTO, but the two measure different things, data loss and downtime, so neither limits the other.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00005",
    title: "Backup types and schedules: restoring databases to a point",
    blueprint: "I-A-3",
    skill: "Application",
    reference: "/isc/information-systems/availability",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "standard",
        "Backup Standard",
        p("**Greywater Outfitters, Inc.**\n**IT backup standard (excerpt), effective January 1, Year 2**"),
        table(
          ["Item", "Standard"],
          [
            [
              "Sales database",
              "Full backup every Sunday at 11:00 p.m. Incremental backup Monday through Saturday at 11:00 p.m.",
            ],
            [
              "Inventory database",
              "Full backup every Saturday at 10:00 p.m. Differential backup Sunday through Friday at 10:00 p.m.",
            ],
            [
              "Storage",
              "Every backup is written to a disk backup appliance in the headquarters server room. Each Monday at 7:00 a.m., the backup administrator copies the weekend's two full backups to tape, and a courier takes the tapes to an off-site vault that afternoon.",
            ],
            [
              "Retention",
              "Incremental and differential backups are kept on the appliance for 14 days. Full backups are kept on the appliance and in the vault for 5 weeks.",
            ],
          ],
          { widths: [150, null] },
        ),
      ),
      exhibit(
        "log",
        "Backup Job Log",
        p("**Greywater Outfitters, Inc.**\n**Backup job log: sales database, March 21 to March 25, Year 2**"),
        table(
          ["Backup started", "Type", "Data copied (GB)", "Status"],
          [
            ["Saturday, March 21, 11:00 p.m.", "Incremental", "20", "Completed"],
            ["Sunday, March 22, 11:00 p.m.", "Full", "600", "Completed"],
            ["Monday, March 23, 11:00 p.m.", "Incremental", "18", "Completed"],
            ["Tuesday, March 24, 11:00 p.m.", "Incremental", "22", "Completed"],
            ["Wednesday, March 25, 11:00 p.m.", "Incremental", "15", "Completed"],
          ],
          { widths: [250, 130, 150, null], align: ["left", "left", "right", "left"] },
        ),
        p("Every backup of the inventory database since January 1, Year 2, has also completed. Its full backup of Saturday, March 21, copied 320 GB."),
      ),
      exhibit(
        "activity",
        "Inventory Database Activity",
        p("**Greywater Outfitters, Inc.**\n**Inventory database: data changed each day, week of March 22, Year 2**"),
        table(
          ["Day", "Data changed (GB)"],
          [
            ["Sunday, March 22", "6"],
            ["Monday, March 23", "14"],
            ["Tuesday, March 24", "12"],
            ["Wednesday, March 25", "9"],
            ["Thursday, March 26 (to noon)", "4"],
          ],
          { widths: [300, 180], align: ["left", "right"] },
        ),
        p(
          "Each day's changes were made between 7:00 a.m. and 9:00 p.m., to records that had not been changed earlier in the week. The database stayed at about 320 GB.",
        ),
      ),
    ],
    body: [
      p(
        "Greywater Outfitters, Inc. sells outdoor equipment through 40 stores and its website. You are an IT auditor in Greywater's internal audit department. Today is Thursday, March 26, Year 2, and IT has asked you to check its recovery runbook against four scenarios. Treat each scenario separately, as if it happened today and nothing else went wrong.",
      ),
      p("**Part 1.** For each scenario in column A, select in column B the backups that IT should restore."),
      grid("restore", [400, 415], [
        [head("Scenario"), head("Backups to restore")],
        [
          cell("1. At 9:00 a.m., a disk controller failure corrupts the sales database. The backup appliance is not affected."),
          pick(
            [
              "The full backup of March 22 only",
              "The full backup of March 22 and the incremental of March 25",
              "The full backup of March 22, then the incrementals of March 23, 24, and 25, in order",
              "The incrementals of March 23, 24, and 25, in order",
            ],
            "The full backup of March 22, then the incrementals of March 23, 24, and 25, in order",
            "Each incremental holds only the changes since the previous backup of any type, so the restore starts from the last full backup, Sunday's, and applies every incremental since, in order. Without the full backup underneath, the data that did not change during the week would be missing.",
          ),
        ],
        [
          cell("2. At 2:00 p.m., a hardware fault corrupts the inventory database. The backup appliance is not affected."),
          pick(
            [
              "The full backup of March 21 only",
              "The full backup of March 21 and the differential of March 25",
              "The full backup of March 14, then the differential of March 25",
              "The differential of March 25 only",
            ],
            "The full backup of March 21 and the differential of March 25",
            "A differential holds every change since the last full backup, so Wednesday's differential already contains Sunday's through Wednesday's changes. The restore needs only the full backup it was taken against, Saturday's, and the latest differential. Paired with the March 14 full backup, it would miss the changes made from March 15 to March 21, which only the March 21 full backup holds.",
          ),
        ],
        [
          cell("3. At 5:00 a.m., a fire destroys the headquarters server room, including the sales database server and the backup appliance."),
          pick(
            [
              "The full backup of March 22 only, from the vault",
              "The full backup of March 22 from the vault, then the incrementals of March 23, 24, and 25",
              "The full backup of March 15 only, from the vault",
              "None, because no backup of the sales database survives",
            ],
            "The full backup of March 22 only, from the vault",
            "Only full backups leave the building: Sunday's full backup was copied to tape on Monday morning and reached the vault that afternoon. The incrementals were kept only on the appliance, which burned. The newest restorable copy is the March 22 full backup.",
          ),
        ],
        [
          cell("4. The sales manager finds that a faulty price update, deployed on Tuesday, March 10, at 2:00 p.m., has been corrupting sales records ever since."),
          pick(
            [
              "The full backup of March 22, then the incrementals since",
              "The full backup of March 8, then the incremental of March 9",
              "The full backup of March 8 only",
              "The full backup of March 1 only",
            ],
            "The full backup of March 8 only",
            "Only a backup taken before 2:00 p.m. on March 10 is clean. The March 9 incremental was clean, but incrementals are kept 14 days, so it was deleted around March 23. The newest clean backup still kept is Sunday, March 8's full backup (18 days old, within 5 weeks). The March 1 full backup is clean but would mean redoing a week more of work.",
          ),
        ],
      ]),
      p("**Part 2.** Using the exhibits, enter the amounts in column B. Enter whole numbers."),
      grid("amounts", [560, 255], [
        [head("Measure"), head("Amount")],
        [
          cell("Data restored in scenario 1 (GB)"),
          num(
            655,
            "The March 22 full backup, 600 GB, plus the incrementals of March 23, 24, and 25: 18 + 22 + 15 = 55 GB, for 655 GB. The March 21 incremental belongs to the previous week's chain, which the March 22 full backup replaced.",
          ),
        ],
        [
          cell("Data copied by the inventory database's differential backup of Wednesday, March 25 (GB)"),
          num(
            41,
            "A differential copies everything changed since the last full backup, Saturday's: 6 + 14 + 12 + 9 = 41 GB. An incremental on Wednesday would have copied only Wednesday's 9 GB. Thursday's 4 GB came after the backup ran.",
          ),
        ],
        [
          cell("Hours of sales data that cannot be restored from backups in scenario 3, counted from the last backup that can be restored to the time of the fire"),
          num(
            78,
            "The newest restorable backup is the full backup of Sunday, March 22, at 11:00 p.m. From then to the fire at 5:00 a.m. on Thursday, March 26, is 3 days and 6 hours: 72 + 6 = 78 hours.",
          ),
        ],
      ]),
      p("**Part 3.** Select the response in column B."),
      grid("improve", [460, 355], [
        [head("Question"), head("Response")],
        [
          cell("Which change would most directly let IT restore the sales database to Wednesday night's backup after a fire like the one in scenario 3?"),
          pick(
            [
              "Copy each night's backup off site as soon as it finishes",
              "Take differential rather than incremental backups of the sales database",
              "Keep incremental backups on the appliance for 30 days",
              "Mirror the sales database to a second server in the server room",
            ],
            "Copy each night's backup off site as soon as it finishes",
            "The fire destroyed every backup kept only at headquarters. Sending each night's backup off site as it finishes would have put Wednesday's incremental beyond the fire's reach. Differentials, longer retention, and a mirror in the same room all stay in the building that burned.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00006",
    title: "SOC 2 availability controls: design deficiencies and operating deviations",
    blueprint: "I-A-3",
    skill: "Analysis",
    reference: "/isc/soc-engagements/evaluating-soc-2-controls",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "commitments",
        "Availability Commitments",
        p("**Fairhaven Routing Systems, Inc.**\n**Excerpt from the description of the system: availability commitments**"),
        ul(
          "The routing platform will be available at least 99.9% of the time each month.",
          "If the primary data center fails, the platform will be restored in the secondary region within 4 hours.",
          "No more than 1 hour of customer data will be lost in a failure.",
        ),
      ),
      exhibit(
        "criteria",
        "Availability Criteria",
        p("**Trust services criteria for availability, in summary**"),
        table(
          ["Criterion", "In summary"],
          [
            ["A1.1", "The entity monitors and manages its processing capacity and the use of its system components so that it can meet demand, adding capacity when it is needed."],
            ["A1.2", "The entity puts in place and maintains environmental protections, software, data backup processes, and recovery infrastructure, including off-site backups and alternate processing sites."],
            ["A1.3", "The entity tests its recovery plan procedures, including whether backup data is complete and can be restored."],
          ],
          { widths: [100, null] },
        ),
      ),
      exhibit(
        "results",
        "Controls and Test Results",
        p("**Fairhaven Routing Systems, Inc.**\n**Availability controls: tests performed for the period January 1 to December 31, Year 2**"),
        table(
          ["Control", "Control as described", "Test performed and what it found"],
          [
            [
              "AV-1",
              "Monitoring sends an alert when database storage use reaches 85% of capacity, and the operations team orders and installs additional storage.",
              "Inspected the alert setting. Capacity reports show that at peak, storage use grew 5 percentage points a day. Operations staff told us, and purchase records confirm, that storage takes 5 days to arrive and be installed after it is ordered. For each of the 25 alerts we tested, of the 31 in the period, storage was ordered the day of the alert. Storage use never reached 100%.",
            ],
            [
              "AV-2",
              "Database snapshots are copied to the secondary region every 2 hours.",
              "Inspected the job schedule and the copy history for 25 days selected from the period. Every copy ran on schedule.",
            ],
            [
              "AV-3",
              "When a snapshot copy fails, the on-call engineer reruns it within 1 hour and records the rerun in a ticket.",
              "Obtained the copy history for the entire period from the backup system and agreed it to the job scheduler's logs. No copy failed during the period.",
            ],
            [
              "AV-4",
              "Each month, the facilities team runs the primary data center's backup generator under load for 30 minutes and records the run in the maintenance log.",
              "Selected 2 of the 12 months, March and August. The log records the March run. It has no record for August; the facilities manager told us the run was skipped while a fuel delivery was delayed.",
            ],
            [
              "AV-5",
              "Each quarter, the infrastructure team restores a production database from backup to an isolated environment, compares row counts and checksums with the source, and the director of infrastructure signs the test record.",
              "Selected 2 of the 4 quarters, the first and the third. Each test record was complete, showed matching row counts and checksums, and was signed.",
            ],
            [
              "AV-6",
              "Each year, the platform is failed over to the secondary region and restored, and the time to restore is compared with the 4-hour commitment.",
              "Inspected the exercise schedule and inquired of the director of infrastructure. The Year 2 exercise, planned for November, was postponed to February, Year 3, because of a customer's peak season. No exercise was performed during Year 2.",
            ],
          ],
          { widths: [70, 260, null] },
        ),
      ),
    ],
    body: [
      p(
        "Fairhaven Routing Systems, Inc. provides a hosted dispatch and routing platform to trucking companies. Your firm is performing Fairhaven's SOC 2 Type 2 examination for the period January 1 to December 31, Year 2, covering the security and availability categories, and you are reviewing the engagement team's work on the availability controls.",
      ),
      p("For each control in column A, use the exhibits to select:"),
      ul(
        "In column B, how the matter the test found should be classified.",
        "In column C, the availability criterion the control addresses.",
      ),
      p(ANY_TIMES),
      grid("availability-controls", [250, 340, 225], [
        [head("Control"), head("Classification"), head("Criterion")],
        [
          cell("AV-1: storage capacity alert"),
          finding(
            "Design deficiency",
            "Ask whether the control would meet the commitment if it operated perfectly. An alert at 85% leaves 15 points of headroom, which at 5 points a day is (100 - 85) ÷ 5 = 3 days of warning, but new storage takes 5 days. Even with storage ordered the day of every alert, as in all 25 tested, storage could fill 2 days before the new storage is in place. That storage never filled was good fortune, not a control.",
          ),
          criterion(
            "A1.1",
            "Monitoring storage use and adding capacity before it runs out is the capacity management A1.1 calls for.",
          ),
        ],
        [
          cell("AV-2: snapshot copies to the secondary region"),
          finding(
            "Design deficiency",
            "Copies every 2 hours can lose up to 2 hours of data, twice the 1 hour Fairhaven commits to. The copies ran on schedule on every day tested, but a control that cannot meet the commitment even when it operates exactly as described is a design deficiency.",
          ),
          criterion(
            "A1.2",
            "Copying backups to another region is part of the data backup processes and recovery infrastructure that A1.2 covers.",
          ),
        ],
        [
          cell("AV-3: rerun of failed snapshot copies"),
          finding(
            "Not tested: the circumstances did not occur",
            "The control acts only when a copy fails, and the backup system's history for the whole period, agreed to the scheduler's logs, shows no failures. Nothing went unhandled, so there is no deviation, and the design is not in question, but operation could not be tested. The results say that no copies failed and the control was not tested, rather than 'No exceptions noted,' which would claim a test that never happened.",
          ),
          criterion(
            "A1.2",
            "Rerunning failed copies keeps the backup process complete, which is part of the data backup processes in A1.2.",
          ),
        ],
        [
          cell("AV-4: monthly generator test"),
          finding(
            "Operating deviation",
            "A monthly load test is a suitably designed protection, but it was not performed in August. With 2 months tested, one missed month is a deviation, and the control did not operate effectively. The fuel delay explains the deviation; it does not remove it.",
          ),
          criterion(
            "A1.2",
            "A backup generator is an environmental protection, which A1.2 lists beside backups and recovery infrastructure.",
          ),
        ],
        [
          cell("AV-5: quarterly restore test"),
          finding(
            "No exception noted",
            "Both quarters selected were performed as described, with matching row counts and checksums and the director's signature. The control operated as designed in every instance tested.",
          ),
          criterion(
            "A1.3",
            "Restoring from backup and checking that the data is complete tests the recovery procedures, which is A1.3.",
          ),
        ],
        [
          cell("AV-6: annual failover exercise"),
          finding(
            "Operating deviation",
            "An annual exercise has one occurrence in the period, and it did not happen. The control is suitably designed for the 4-hour commitment, so its absence is a failure to operate. The exercise planned for Year 3 does not cover Year 2, and the control was not event-driven, so 'not tested' does not apply.",
          ),
          criterion(
            "A1.3",
            "Failing over and restoring against the 4-hour objective tests the recovery plan, which is A1.3.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00007",
    title: "Change management: environments and kinds of testing",
    blueprint: "I-A-4",
    skill: "Application",
    reference: "/isc/information-systems/change-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "test-plan",
        "Release R-14 Test Plan",
        p("**Calloway Building Products, Inc.**\n**Release R-14 test plan: volume rebates in the billing module**"),
        fields(
          ["Business owner:", "Teresa Mauldin, sales operations manager"],
          ["Change requested:", "August 4, Year 2"],
          ["Build completed:", "September 25, Year 2"],
          ["Planned go-live:", "November 2, Year 2"],
        ),
        table(
          ["Step", "Activity", "Performed by", "Environment"],
          [
            [
              "1",
              "Test the new rebate calculation by itself, feeding it quarterly purchase totals at and around each tier: no rebate below $50,000, 2% from $50,000 to $199,999, and 3.5% from $200,000.",
              "Kenji Iwata, developer",
              "Development",
            ],
            [
              "2",
              "Confirm that a rebate calculated in billing reaches the accounts receivable module as a credit memo on the right customer's account and posts to the sales rebates account in the general ledger.",
              "QA team",
              "Staging",
            ],
            [
              "3",
              "Run a full billing cycle, from order entry through invoicing, quarter-end rebates, and customer statements, and compare the results with each requirement in the functional specification.",
              "QA team",
              "Staging",
            ],
            [
              "4",
              "Rerun the 340 billing test cases kept in the test library from earlier releases, none of which involves rebates, and compare the results with those recorded before.",
              "QA team",
              "Staging",
            ],
            [
              "5",
              "Run the cases listed in the ticket's acceptance criteria and record the acceptance in the ticket.",
              "Teresa Mauldin and two billing clerks",
              "Staging",
            ],
            [
              "6",
              "For November and December, keep calculating each customer's rebate accrual in the old rebate spreadsheet as well as in the new module, compare the two each week, and retire the spreadsheet only when they agree.",
              "Billing supervisor",
              "Production",
            ],
          ],
          { widths: [50, null, 150, 110] },
        ),
      ),
      exhibit(
        "memo",
        "IT Environment Notes",
        p("**Calloway Building Products, Inc.**\n**Memo**"),
        fields(
          ["To:", "Internal Audit"],
          ["From:", "Marcus Hale, IT manager"],
          ["Date:", "October 9, Year 2"],
          ["Subject:", "Environments and access for Release R-14"],
        ),
        p("You asked how our environments and access are set up for R-14. In brief:"),
        ol(
          "Staging is refreshed every Sunday night from a copy of the production billing database. Before the copy is loaded, a script replaces customer names, bank account numbers, and tax identification numbers with fictitious values in the same format.",
          "Production moved to version 12 of the database software in July, Year 2, for its faster reporting. Staging is still on version 11; its upgrade is planned for the first quarter of Year 3.",
          "Since the Year 1 data conversion, two senior developers have kept update rights to the production billing database, so they can correct data problems without waiting for a ticket.",
          "Teresa wrote the acceptance criteria for R-14 on September 30, Year 2, after Kenji demonstrated the finished module to her. The criteria list the rebate amounts the module calculated for her sample customers.",
          "The release manager, who does not write code, will move R-14 from staging to production after Teresa's acceptance, using the same build package that passed in staging.",
          "The billing module runs on four virtual servers, and the billing database is backed up nightly to our off-site data center.",
        ),
      ),
    ],
    body: [
      p(
        "Calloway Building Products, Inc. distributes lumber, roofing, and insulation to contractors and sells about $310 million a year. Its billing staff calculate quarterly volume rebates in a spreadsheet. Release R-14 moves the calculation into the billing module. You are an IT auditor in Calloway's internal audit department, reviewing the release before it goes live.",
      ),
      p(
        "**Part 1.** For each step of the *Release R-14 Test Plan* in column A, select from the list in column B the kind of testing or conversion the step is. " +
          ANY_TIMES,
      ),
      grid("steps", [380, 435], [
        [head("Test plan step"), head("Kind of testing or conversion")],
        [
          cell("Step 1: the developer's tests of the rebate calculation"),
          testType(
            "Unit testing",
            "Unit testing checks one component on its own. The developer tests the rebate calculation alone, in development, with inputs at and around each tier, which is unit testing, and unit tests are the developer's job.",
          ),
        ],
        [
          cell("Step 2: rebates passed from billing to receivables and the ledger"),
          testType(
            "Integration testing",
            "Integration testing confirms that components work correctly together. The step follows a rebate from billing into accounts receivable and the general ledger, the hand-offs between modules, where each module could work alone and still pass the wrong figure to the next.",
          ),
        ],
        [
          cell("Step 3: the full billing cycle against the functional specification"),
          testType(
            "System testing",
            "System testing checks the complete system against its specifications. Running the whole billing cycle end to end and comparing the results with every requirement in the functional specification is system testing.",
          ),
        ],
        [
          cell("Step 4: the 340 test cases from earlier releases"),
          testType(
            "Regression testing",
            "Regression testing reruns tests the system has already passed to confirm that a change did not break something that used to work. None of the 340 cases involves rebates; they check that R-14 left existing billing intact.",
          ),
        ],
        [
          cell("Step 5: the cases run by the sales operations manager and billing clerks"),
          testType(
            "User acceptance testing",
            "User acceptance testing asks whether the change does what the business needs, measured against its acceptance criteria, and it is run by the users and the business owner. Here the sales operations manager and two billing clerks run the cases and the manager records the acceptance.",
          ),
        ],
        [
          cell("Step 6: November and December in both the spreadsheet and the module"),
          testType(
            "Parallel conversion",
            "In a parallel conversion, the old and new methods run side by side on the same work and their results are compared before the old one is retired. A pilot conversion would put the module into use for one group or location first, but here every customer's rebate is calculated both ways.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each item of the IT manager's memo in column A, select from the list in column B the weakness the item shows, if any. " +
          ANY_TIMES,
      ),
      grid("environment", [380, 435], [
        [head("Memo item"), head("Weakness")],
        [
          cell("Item 1: the weekly staging refresh"),
          environmentIssue(
            "No weakness",
            "Production data may be copied into a test environment once its sensitive fields are masked or anonymized. The script replaces names, bank account numbers, and tax identification numbers with fictitious values in the same format before the copy is loaded, so testing stays realistic while the real values stay in production.",
          ),
        ],
        [
          cell("Item 2: the database software versions"),
          environmentIssue(
            "The test environment does not mirror production",
            "Staging exists to test changes in conditions that mirror production as closely as possible. With staging on version 11 and production on version 12 since July, a change that passes in staging may still behave differently in production, so R-14's test results are weaker evidence until staging is upgraded.",
          ),
        ],
        [
          cell("Item 3: the senior developers' rights to the production database"),
          environmentIssue(
            "Developers can change production directly",
            "Developers should not be able to change production directly. Standing update rights to the production billing database let two developers change billing data at any time, outside the change process and with no ticket. Urgent fixes belong in a temporary, logged emergency account, not standing access.",
          ),
        ],
        [
          cell("Item 4: the acceptance criteria for R-14"),
          environmentIssue(
            "Acceptance criteria were set after the change was built",
            "Acceptance criteria are agreed with the business owner when the change is requested, before anyone builds it. These were written on September 30, five days after the build was completed, from the amounts the module itself calculated, so acceptance would show only that the module does what it does, not what the business asked for in August. The business owner did write them, so who signed is not the problem.",
          ),
        ],
        [
          cell("Item 5: the move from staging to production"),
          environmentIssue(
            "No weakness",
            "Separate environments call for a controlled promotion step performed by someone other than the developer. The release manager writes no code and deploys the same build package that passed in staging, so the tested version is the version that reaches production.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00008",
    title: "Testing change control policies: exceptions in a change sample and a CI/CD pipeline",
    blueprint: "I-A-4",
    skill: "Application",
    reference: "/isc/information-systems/change-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policy",
        "Change Control Policy",
        p("**Lindqvist Outdoor Gear, Inc.**\n**IT Change Control Policy, Section 4 (excerpt), approved by the IT steering committee, January 15, Year 2**"),
        p(
          "**4.1 Normal changes.** Each normal change is requested in a ticket and approved in the ticket by the application owner before it is deployed. It is tested in staging, and the test results are attached to the ticket. The release manager deploys normal changes to production. A developer may not deploy his or her own change.",
        ),
        p(
          "**4.2 Emergency changes.** When a production system is down or a security flaw is being actively exploited, the on-call IT manager may approve a change by phone, and the developer makes it through the logged emergency account. By the end of the next business day, the developer attaches the testing performed to the ticket, and the application owner approves the change in the ticket.",
        ),
        p(
          "**4.3 Standard changes.** The change types below are pre-authorized. Each instance is logged in a ticket and follows the written procedure for its type, but needs no approval of its own and no staging test.",
        ),
        table(
          ["Catalog item", "Standard change type"],
          [
            ["SC-01", "Add storage to a virtual server"],
            ["SC-02", "Apply the anti-malware vendor's signature updates"],
            ["SC-03", "Replace a failed disk in the storage array"],
          ],
          { widths: [120, null] },
        ),
        p(
          "**4.4 Customer portal pipeline.** The customer portal is deployed through a CI/CD pipeline. A change may be merged into the main branch only after a developer other than its author approves it. The pipeline runs unit, integration, and regression tests on every merged change and deploys to production only changes that pass all three; no test stage may be skipped. Changes to the pipeline's configuration require the approval of the information security lead.",
        ),
      ),
      exhibit(
        "sample",
        "Sample of Changes",
        p("**Lindqvist Outdoor Gear, Inc.**\n**Changes to the order management and ERP systems selected for testing, Year 2**"),
        table(
          ["Ticket", "Logged as", "Change", "Developer", "Approval", "Testing", "Deployment"],
          [
            [
              "CHG-2214",
              "Normal",
              "Add a field for the customer's tax-exemption certificate number to the order screen",
              "A. Ruiz",
              "M. Vance, application owner, Monday, April 20",
              "Staging test results attached",
              "P. Nakamura, release manager, Thursday, April 16",
            ],
            [
              "CHG-2222",
              "Normal",
              "Change the layout of the monthly customer statement",
              "S. Okafor",
              "M. Vance, Monday, May 4",
              "None attached; developer's note: \"Tested on my machine\"",
              "P. Nakamura, Thursday, May 7",
            ],
            [
              "CHG-2231",
              "Normal",
              "Correct the rounding of sales tax on discounted orders",
              "L. Brandt",
              "M. Vance, Tuesday, May 26",
              "Staging test results attached",
              "L. Brandt, Thursday, May 28",
            ],
            [
              "CHG-2240",
              "Emergency",
              "Restore checkout after the payment processor changed its security certificate; checkout down",
              "A. Ruiz",
              "On-call IT manager by phone, Tuesday, June 30; M. Vance in ticket, Wednesday, July 1",
              "Testing attached Wednesday, July 1",
              "A. Ruiz, emergency account, Tuesday, June 30",
            ],
            [
              "CHG-2247",
              "Emergency",
              "Close a flaw in the login page that attackers were actively exploiting",
              "S. Okafor",
              "On-call IT manager by phone, Monday, August 10; M. Vance in ticket, Tuesday, August 18",
              "Testing attached Tuesday, August 18",
              "S. Okafor, emergency account, Monday, August 10",
            ],
            [
              "CHG-2252",
              "Standard",
              "Raise the ERP system's three-way match tolerance from 2% to 5%",
              "L. Brandt",
              "Pre-authorized",
              "Staging test results attached",
              "P. Nakamura, Monday, September 14",
            ],
            [
              "CHG-2258",
              "Standard",
              "Add 200 GB of storage to the reporting server's virtual disk, following the SC-01 procedure",
              "None (operations)",
              "Pre-authorized",
              "None (standard change)",
              "P. Nakamura, Thursday, October 22",
            ],
          ],
          { widths: [80, 80, 190, 80, 150, 120, 140] },
        ),
      ),
      exhibit(
        "pipeline",
        "Customer Portal Pipeline Settings",
        p("**Customer portal repository: settings report generated December 4, Year 2**"),
        table(
          ["Setting", "Value", "Last changed"],
          [
            ["Main branch: approvals required to merge", "1, from a developer other than the author", "February 2, Year 1"],
            ["Main branch: administrators may bypass approval", "No", "February 2, Year 1"],
            ["Unit test stage", "Required", "February 2, Year 1"],
            ["Integration test stage", "Required", "February 2, Year 1"],
            ["Regression test stage", "Allow failure: Yes (note: \"flaky tests, temporary\")", "March 3, Year 2, by L. Brandt"],
            ["Deployment to production", "Automatic when every required stage passes", "February 2, Year 1"],
            ["Pipeline configuration file: who may edit", "All 14 developers", "June 8, Year 2"],
            ["Pipeline configuration file: review required for edits", "No", "June 8, Year 2"],
            ["Build history kept", "400 days", "February 2, Year 1"],
          ],
          { widths: [280, 300, null] },
        ),
      ),
    ],
    body: [
      p(
        "Lindqvist Outdoor Gear, Inc. sells camping and climbing equipment through its stores and its customer portal. You are an IT auditor in Lindqvist's internal audit department, testing the design and operation of its change control policy for Year 2.",
      ),
      p(
        "**Part 1.** For each change in column A, compare the evidence in the *Sample of Changes* exhibit with the *Change Control Policy* and select from the list in column B the result. If a change has more than one exception, select the one that best describes it. " +
          ANY_TIMES,
      ),
      grid("changes", [380, 435], [
        [head("Change"), head("Result")],
        [
          cell("CHG-2214: tax-exemption certificate field"),
          changeResult(
            "Approved only after deployment",
            "Policy 4.1 requires the application owner's approval before deployment. The change went live on April 16 and was approved on April 20, so it reached production unauthorized; an approval signed afterward only acknowledges it. It was a normal change, not an emergency.",
          ),
        ],
        [
          cell("CHG-2222: customer statement layout"),
          changeResult(
            "No evidence of testing in staging",
            "Policy 4.1 requires testing in staging with the results attached to the ticket. A developer's note that the change was tested on his or her own machine is neither a staging test nor documented results. Approval came before deployment, and the release manager deployed it.",
          ),
        ],
        [
          cell("CHG-2231: sales tax rounding"),
          changeResult(
            "Deployed by its own developer",
            "L. Brandt wrote the change and deployed it, which policy 4.1 forbids: the release manager deploys normal changes. Approval on May 26 came before the May 28 deployment and the staging results are attached, so segregation of duties is the exception.",
          ),
        ],
        [
          cell("CHG-2240: checkout certificate fix"),
          changeResult(
            "No exception",
            "Checkout was down, so the change qualified as an emergency. The on-call IT manager approved it by phone, it went in through the emergency account on Tuesday, June 30, and the testing and the application owner's approval were in the ticket on Wednesday, July 1, the next business day, as policy 4.2 requires.",
          ),
        ],
        [
          cell("CHG-2247: login page flaw"),
          changeResult(
            "Emergency change not completed by the next business day",
            "An actively exploited flaw qualifies as an emergency, and the phone approval and emergency account were proper. But the change was made on Monday, August 10, so testing and the application owner's approval were due by Tuesday, August 11; they arrived on Tuesday, August 18, a week late.",
          ),
        ],
        [
          cell("CHG-2252: three-way match tolerance"),
          changeResult(
            "Normal change logged as a standard change",
            "Only the types in the catalog (SC-01 to SC-03) are pre-authorized. Raising the match tolerance weakens a payment control for every invoice and is not in the catalog, so it was a normal change that needed the application owner's approval before deployment. It was tested in staging and deployed by the release manager; logging it as standard is what let it reach production with no approval at all.",
          ),
        ],
        [
          cell("CHG-2258: storage for the reporting server"),
          changeResult(
            "No exception",
            "Adding storage to a virtual server is catalog item SC-01, approved as a type on January 15, Year 2. The change was logged in a ticket and followed the SC-01 procedure, so it needed no approval of its own and no staging test.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each setting in column A, use the *Customer Portal Pipeline Settings* exhibit and section 4.4 of the policy to select from the list in column B the effect of the setting. " +
          ANY_TIMES,
      ),
      grid("pipeline-settings", [380, 435], [
        [head("Pipeline setting"), head("Effect")],
        [
          cell("Approvals required to merge into the main branch"),
          pipelineResult(
            "Consistent with the policy",
            "With no manual release step, authorization moves to the merge. One approval from a developer other than the author, which administrators cannot bypass, is the independent review policy 4.4 requires. The reviewer need not be a manager.",
          ),
        ],
        [
          cell("Regression test stage"),
          pipelineResult(
            "Lets a change that fails a test reach production",
            "Automated tests are gates only if a failure stops the change. With the regression stage set to allow failure, the pipeline deploys a change whose regression tests fail, and policy 4.4 says no stage may be skipped. A temporary note does not make the setting temporary: it has stood since March.",
          ),
        ],
        [
          cell("Deployment to production"),
          pipelineResult(
            "Consistent with the policy",
            "Continuous deployment of changes that have passed independent review and every required test is an acceptable design: the controls move into the pipeline rather than a person pressing a button. Policy 4.4 calls for automatic deployment of changes that pass.",
          ),
        ],
        [
          cell("Who may edit the pipeline configuration file, and its review"),
          pipelineResult(
            "Lets the pipeline's gates be changed without approval",
            "Whoever can edit the pipeline's configuration can remove its review and test gates. Since June 8, all 14 developers can edit the file with no review, though policy 4.4 requires the information security lead's approval, so any developer could switch off a gate and deploy whatever he or she likes.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00009",
    title: "Patch management and configuration parameters: testing against the standard and the baseline",
    blueprint: "I-A-4",
    skill: "Application",
    reference: "/isc/information-systems/change-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "standard",
        "Patch Management Standard",
        p("**Ferrell & Dunn Logistics, Inc.**\n**IT Patch Management Standard, Section 2 (excerpt)**"),
        p(
          "**2.1 Deadlines.** IT rates each patch by the vendor's severity rating and deploys it to production within these periods after the vendor releases it: critical, 14 days; high, 30 days; medium and low, 90 days.",
        ),
        p(
          "**2.2 Testing.** Each patch is tested in staging before it is deployed to production. A critical patch for a vulnerability that attackers are actively exploiting may instead be deployed at once under the emergency change process and tested in staging by the end of the next business day.",
        ),
        p(
          "**2.3 Validation.** After deployment, IT runs a vulnerability scan of every server the patch applies to, and closes the patch ticket only when the scan shows the patch installed on all of them.",
        ),
        p(
          "**2.4 Exceptions.** A patch that cannot be deployed by its deadline requires a written exception, approved before the deadline by the business owner of the affected system, that states the reason, the compensating controls, and an expiration date no more than 180 days after approval.",
        ),
      ),
      exhibit(
        "log",
        "Patch Log",
        p("**Ferrell & Dunn Logistics, Inc.**\n**Patch log, second quarter, Year 2 (status as of June 30, Year 2)**"),
        table(
          ["Ticket", "Patch and severity", "Vendor release", "Staging test", "Production deployment", "Scan and status"],
          [
            [
              "P-0411",
              "Operating system security update, database servers. Critical",
              "April 7",
              "April 9, passed",
              "April 14",
              "Scan April 15: installed on 12 of 12 servers. Closed April 15.",
            ],
            [
              "P-0418",
              "Web server update, customer shipment tracking portal. High",
              "April 21",
              "April 24, passed",
              "June 2",
              "Scan June 3: installed on 6 of 6 servers. Closed June 3.",
            ],
            [
              "P-0426",
              "Operating system security update, application servers. Critical",
              "May 5",
              "May 7, passed",
              "May 12",
              "Closed May 12, at deployment, with no scan. The routine monthly scan of June 9 shows the patch installed on 20 of 20 servers.",
            ],
            [
              "P-0429",
              "Firewall firmware update. High",
              "May 11",
              "None. Note: \"Applied directly; vendor rates installation as low risk.\"",
              "May 19",
              "Scan May 20: installed on 4 of 4 firewalls. Closed May 20.",
            ],
            [
              "P-0433",
              "Operating system security update, issued for supported versions only. Handheld dock scanners. Critical",
              "May 18",
              "Not applicable",
              "Not deployed",
              "The vendor has ended support for the version the scanners run and will issue no patch for it. Exception EX-07, approved May 26 by the vice president of operations, business owner of the warehouse systems: scanners moved to a network segment that can reach only the warehouse management server, and the affected service blocked at the firewall. Expires November 15, Year 2, when replacement scanners arrive.",
            ],
            [
              "P-0440",
              "Database software update, timekeeping server. Critical",
              "June 2",
              "June 4, failed: the patch breaks the interface that sends hours to payroll",
              "Not deployed",
              "The IT manager is waiting for the timekeeping vendor to fix the interface. No exception has been requested.",
            ],
            [
              "P-0447",
              "Remote access gateway update. Critical; the vendor reports active exploitation",
              "June 16",
              "June 17, passed",
              "June 16, under emergency change CHG-3120",
              "Scan June 17: installed on 2 of 2 gateways. Closed June 17.",
            ],
          ],
          { widths: [70, 180, 80, 150, 120, null] },
        ),
      ),
      exhibit(
        "configuration",
        "Configuration Comparison Report",
        p("**Ferrell & Dunn Logistics, Inc.**\n**ERP system: live settings compared with the approved baseline configuration, run July 6, Year 2**"),
        table(
          ["Parameter", "Baseline value", "Live value", "Last changed", "Change record"],
          [
            ["Three-way match price tolerance", "2%", "2%", "March 9, Year 1", "CHG-1877"],
            [
              "Payment amount requiring a second approval",
              "$25,000",
              "$50,000",
              "June 3, Year 2, by J. Patel, ERP administrator",
              "CHG-3091, approved by the controller on May 29, Year 2",
            ],
            [
              "Duplicate vendor invoice check",
              "Block",
              "Warn only",
              "June 20, Year 2, by J. Patel, ERP administrator",
              "None found",
            ],
            [
              "Allow a user to approve his or her own journal entries (new in version 9.2)",
              "Not in baseline",
              "Yes (vendor default)",
              "June 27, Year 2, upgrade to version 9.2",
              "CHG-3104, upgrade to version 9.2. Ticket note: \"Review of new settings to follow after go-live.\"",
            ],
            ["Minimum password length", "12 characters", "12 characters", "March 9, Year 1", "CHG-1877"],
          ],
          { widths: [220, 110, 130, 190, null] },
        ),
      ),
    ],
    body: [
      p(
        "Ferrell & Dunn Logistics, Inc. runs warehouses and a trucking fleet for retailers and has about 1,900 employees. You are an IT auditor in its internal audit department, testing patch management for the second quarter of Year 2 and the controls over the ERP system's configuration parameters.",
      ),
      p(
        "**Part 1.** For each patch in column A, compare the *Patch Log* with the *Patch Management Standard* and select from the list in column B the result. If a patch has more than one exception, select the one that best describes it. " +
          ANY_TIMES,
      ),
      grid("patches", [380, 435], [
        [head("Patch"), head("Result")],
        [
          cell("P-0411: database servers"),
          patchResult(
            "Complies with the standard",
            "The critical patch was tested in staging on April 9, deployed 7 days after its April 7 release, within the 14-day deadline, and the ticket was closed only after the scan showed it on all 12 servers.",
          ),
        ],
        [
          cell("P-0418: tracking portal web servers"),
          patchResult(
            "Deployed after the deadline",
            "A high patch is due within 30 days of release: April 21 plus 30 days is May 21. It was deployed on June 2, 42 days after release, with no exception. It was tested and validated, so lateness is the exception.",
          ),
        ],
        [
          cell("P-0426: application servers"),
          patchResult(
            "Ticket closed without confirming installation",
            "Section 2.3 allows a ticket to close only when a scan shows the patch on every server. This ticket closed at deployment with no scan, so for four weeks nothing showed that the patch had installed. The routine June 9 scan later found it on all 20 servers, but a later scan that happens to come out clean does not replace the validation the standard requires before closing. It was tested in staging and deployed on May 12, within the 14-day deadline of May 19.",
          ),
        ],
        [
          cell("P-0429: firewalls"),
          patchResult(
            "Deployed without testing in staging",
            "Section 2.2 requires a staging test before deployment, and the only exception is an actively exploited critical vulnerability. This was a high patch with no exploitation reported, so the vendor's view that installation is low risk does not excuse the missing test. It met its deadline and was validated.",
          ),
        ],
        [
          cell("P-0433: dock scanners"),
          patchResult(
            "Complies with the standard",
            "When no patch can be applied, the accepted response is a documented, time-limited exception with compensating controls. EX-07 was approved by the business owner on May 26, before the June 1 deadline (May 18 plus 14 days), isolates the scanners and blocks the affected service, and expires November 15, 173 days after approval, within the 180-day limit, when the replacements arrive.",
          ),
        ],
        [
          cell("P-0440: timekeeping server"),
          patchResult(
            "Not applied, with no approved exception",
            "Holding back a patch that breaks a business interface can be reasonable, but section 2.4 requires the business owner's approval of a written exception, with compensating controls, before the June 16 deadline (June 2 plus 14 days). The IT manager's decision to wait is not an approved exception, so a critical vulnerability remains open with no one accountable for the risk.",
          ),
        ],
        [
          cell("P-0447: remote access gateways"),
          patchResult(
            "Complies with the standard",
            "An actively exploited critical vulnerability may be patched at once under the emergency change process, with the staging test by the end of the next business day. It was deployed on June 16 under CHG-3120, tested in staging on June 17, the day after deployment and so no later than the next business day, and closed after the scan showed it on both gateways.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each parameter in column A, use the *Configuration Comparison Report* to select from the list in column B the result. " +
          ANY_TIMES,
      ),
      grid("parameters", [380, 435], [
        [head("Parameter"), head("Result")],
        [
          cell("Three-way match price tolerance"),
          parameterResult(
            "No exception",
            "The live setting agrees with the approved baseline of 2%, and its last change traces to a change record. A comparison with the baseline is the detective control, and here it found nothing to investigate.",
          ),
        ],
        [
          cell("Payment amount requiring a second approval"),
          parameterResult(
            "Approved change that the baseline does not yet reflect",
            "The live value differs from the baseline, but the difference traces to CHG-3091, approved by the controller on May 29, before the June 3 change. The change was authorized; the baseline should now be updated to $50,000 so that later comparisons test against the approved value.",
          ),
        ],
        [
          cell("Duplicate vendor invoice check"),
          parameterResult(
            "Changed without an approved change request",
            "The check was weakened from blocking duplicates to warning only, and no change record supports it. An unapproved parameter change switches a control off for every invoice, so payments since June 20 have had weaker protection against duplicates than management approved.",
          ),
        ],
        [
          cell("Approval of one's own journal entries"),
          parameterResult(
            "New setting left at its vendor default without a decision",
            "An upgrade can add parameters with default values, so testing an upgrade includes comparing the settings with the baseline afterward. The setting arrived with version 9.2 at the vendor's default, which lets a user approve his or her own entries, and the ticket shows the review of new settings never happened. No one decided the value, so it is not a change to an approved setting.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00010",
    title: "Walkthrough of a change management process: reviewing the walkthrough memo",
    blueprint: "I-A-4",
    skill: "Analysis",
    reference: "/isc/information-systems/change-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policy",
        "Change Management Policy",
        p("**Westbrook Specialty Foods, Inc.**\n**Change Management Policy for the order management application (excerpt)**"),
        table(
          ["Policy", "Requirement"],
          [
            ["CM-1", "Each change is requested in a ticket. The business owner records the acceptance criteria in the ticket before development begins."],
            ["CM-2", "The application owner approves the change in the ticket before it is deployed to production."],
            ["CM-3", "The developer performs unit tests; the QA team performs system and regression tests in staging; and the business owner performs user acceptance testing in staging. All results are attached to the ticket."],
            ["CM-4", "The release manager deploys to production the build package that passed testing in staging. Developers have no access to deploy to production."],
            ["CM-5", "For 24 hours after a deployment, the release manager monitors the application's error log and records the result in the ticket."],
          ],
          { widths: [80, null] },
        ),
      ),
      exhibit(
        "evidence",
        "Evidence for CHG-3318",
        p("**Change CHG-3318: hold orders from customers over their credit limit**\n**Selected from the ticketing system's list of Year 2 changes to the order management application**"),
        table(
          ["Date, Year 2", "What happened", "Evidence inspected"],
          [
            [
              "April 6",
              "K. Lindahl, credit manager and business owner, requested the change and recorded five acceptance criteria.",
              "Ticket",
            ],
            ["April 9", "D. Ferrante, application owner, approved the change.", "Ticket"],
            ["April 10 to 13", "J. Kwan, developer, built the change and ran unit tests; results attached.", "Ticket"],
            [
              "April 15",
              "The QA team ran system and regression tests on build 4.7.2 in staging; all passed. The build package's hash value was recorded.",
              "Ticket",
            ],
            [
              "April 16",
              "K. Lindahl ran the five acceptance cases in staging; all passed. She recorded her acceptance.",
              "Ticket",
            ],
            [
              "April 18, 9:02 p.m.",
              "R. Osei, release manager, deployed build 4.7.2 to production. Its hash value matches the one recorded on April 15.",
              "Deployment log",
            ],
            [
              "April 18 to 19",
              "The ticket has no monitoring entry. R. Osei told us he looked at the error log the next morning but did not record it.",
              "Ticket; inquiry of R. Osei",
            ],
          ],
          { widths: [120, null, 150] },
        ),
      ),
      exhibit(
        "access",
        "Production Deployment Rights",
        p("**Order management application: members of the Prod-Deploy group, listing generated May 4, Year 2**"),
        table(
          ["Member", "Job title", "Added to group"],
          [
            ["R. Osei", "Release manager", "January 12, Year 1"],
            ["T. Ambler", "Backup release manager", "August 3, Year 1"],
            ["J. Kwan", "Developer", "March 2, Year 2 (request note: \"temporary, for data fix\")"],
            ["M. Ferris", "Developer", "October 19, Year 1"],
          ],
          { widths: [120, 200, null] },
        ),
      ),
    ],
    body: [
      p(
        "Westbrook Specialty Foods, Inc. makes sauces and baked goods for grocery chains and takes about 1,200 orders a day through its order management application. You are the IT audit senior in Westbrook's internal audit department. A staff auditor has walked one change through the change management process and drafted the memo below.",
      ),
      p(
        "Review the draft against the exhibits and revise it so that it accurately describes what the walkthrough found and what it can support.",
      ),
      p(DRS),
      review(
        "walkthrough-memo",
        rfields(
          ["To:", "IT audit senior"],
          ["From:", "Staff auditor"],
          ["Date:", "May 6, Year 2"],
          ["Subject:", "Walkthrough of change management, order management application"],
        ),
        rp(
          "**Selection.** ",
          segment(
            "selection",
            "I selected change CHG-3318 from the ticketing system's list of Year 2 changes and followed it from the request through deployment and monitoring.",
            [
              "I selected change CHG-3318 from the production deployment log and traced it back to its approved ticket.",
              "I selected a sample of 25 changes from the ticketing system and followed each one from the request through deployment and monitoring.",
            ],
            "original",
            "The memo should say what was done, and the evidence exhibit shows that one change was selected from the ticketing system's list and followed forward. That is the usual way to walk a change through the process. Either alternative would describe work that was not performed: the evidence shows neither a sample of 25 nor a selection from the deployment log.",
          ),
        ),
        rp(
          "**Request and authorization.** ",
          segment(
            "criteria",
            "K. Lindahl, the business owner, recorded five acceptance criteria in the ticket on April 6, before development began, as CM-1 requires.",
            [
              "J. Kwan, the developer, recorded five acceptance criteria in the ticket on April 13, after unit testing, which CM-1 allows.",
              "The ticket had no acceptance criteria, which is an exception to CM-1.",
            ],
            "original",
            "The ticket shows the credit manager, the business owner, recording five criteria when she made the request on April 6, and development began April 10. Criteria agreed with the business owner before anyone builds the change are what CM-1 asks for, so the passage is accurate.",
          ),
          " ",
          segment(
            "approval",
            "D. Ferrante, the application owner, approved the change on April 9, before any testing was performed, which is an exception to CM-2, because approval should follow testing.",
            [
              "D. Ferrante, the application owner, approved the change on April 9, before it was deployed on April 18, as CM-2 requires.",
              "The ticket does not show that the application owner approved the change, which is an exception to CM-2.",
            ],
            "D. Ferrante, the application owner, approved the change on April 9, before it was deployed on April 18, as CM-2 requires.",
            "CM-2 requires approval before deployment, and the April 9 approval came nine days before the April 18 deployment. Authorizing a change before it is built and tested is the normal order, so the staff auditor's exception is not one, and the ticket does show the approval.",
          ),
        ),
        rp(
          "**Testing.** ",
          segment(
            "testing",
            "The developer's unit test results, the QA team's system and regression test results from staging, and the business owner's acceptance test results from staging are all attached to the ticket, as CM-3 requires.",
            [
              "The unit and QA test results are attached, but the acceptance tests were run by the QA team, which is an exception to CM-3.",
              "The QA team's tests were run in production rather than in staging, which is an exception to CM-3.",
            ],
            "original",
            "Each level of testing was done by its owner in the right environment: the developer's unit tests, QA's system and regression tests in staging on April 15, and the credit manager's acceptance tests in staging on April 16, all attached. The alternatives describe facts the evidence contradicts.",
          ),
        ),
        rp(
          "**Deployment.** ",
          segment(
            "deployment",
            "R. Osei, the release manager, deployed build 4.7.2 on April 18, and its hash value matches the one recorded when QA tested it.",
            [
              "J. Kwan, the developer, deployed build 4.7.2 on April 18, which is an exception to CM-4.",
              "R. Osei, the release manager, deployed build 4.7.3 on April 18, a later build than the one QA tested, which is an exception to CM-4.",
            ],
            "original",
            "The deployment log shows R. Osei deploying build 4.7.2, and the matching hash value shows that the package that reached production is the one tested in staging, which is what CM-4 requires. The passage is accurate as written.",
          ),
          " ",
          segment(
            "access",
            "Because the release manager deployed the change, developers have no access to deploy to production, as CM-4 requires.",
            [
              "However, the Prod-Deploy group includes two developers, J. Kwan and M. Ferris, who can deploy to production contrary to CM-4, and J. Kwan wrote this change. This should be reported.",
              "Because only the release manager deploys changes, the two developers' membership in the Prod-Deploy group does not affect CM-4.",
              "Developers' access was not examined, because a walkthrough covers only the change selected.",
            ],
            "However, the Prod-Deploy group includes two developers, J. Kwan and M. Ferris, who can deploy to production contrary to CM-4, and J. Kwan wrote this change. This should be reported.",
            "Seeing the release manager deploy one change shows who deployed it, not who could. The access listing shows two developers who can deploy to production, one of them the author of this change, whose \"temporary\" access has stood since March 2. CM-4 says developers have no such access, so the memo must report it rather than infer the opposite.",
          ),
        ),
        rp(
          "**Monitoring.** ",
          segment(
            "monitoring",
            "The release manager monitored the error log for 24 hours after deployment, as CM-5 requires.",
            [
              "The ticket has no record of monitoring after deployment. R. Osei said he looked at the error log the next morning but did not record it, so there is no evidence that CM-5 was performed, and this should be reported as a deviation.",
              "Monitoring after deployment is outside change management, so CM-5 was not tested.",
            ],
            "The ticket has no record of monitoring after deployment. R. Osei said he looked at the error log the next morning but did not record it, so there is no evidence that CM-5 was performed, and this should be reported as a deviation.",
            "CM-5 requires the release manager to monitor for 24 hours and record the result in the ticket, and the ticket has no entry. Inquiry alone is not enough evidence that the control operated, and a look the next morning is not 24 hours of monitoring. Monitoring after deployment is one of the steps a change walkthrough checks.",
          ),
        ),
        rp(
          "**Conclusion.** ",
          segment(
            "conclusion",
            "Based on this walkthrough, the change management controls for the order management application operated effectively throughout Year 2.",
            [
              "Based on this walkthrough, and except for the matters noted above, the change management controls for the order management application are implemented as documented.",
              "Based on this walkthrough, the change management controls for the order management application are not implemented, and no further testing is needed.",
            ],
            "Based on this walkthrough, and except for the matters noted above, the change management controls for the order management application are implemented as documented.",
            "Following one change through the process shows whether the controls are implemented as documented. It cannot show that they operated throughout the year, which takes a sample of changes from across the period. Most steps agreed with the policy, so 'not implemented' overstates the two matters noted.",
          ),
          " ",
          segment(
            "bypass",
            "Because CHG-3318 followed the process, no changes bypassed the ticketing system during Year 2.",
            [
              "Because CHG-3318 followed the process, few changes are likely to have bypassed the ticketing system during Year 2.",
              "Because CHG-3318 was deployed by the release manager, no changes bypassed the ticketing system during Year 2.",
            ],
            "delete",
            "A change selected from the ticketing system is, by definition, one that went through it, so the walkthrough says nothing about changes that bypassed it, and two developers could deploy without the release manager. No rewording makes the claim supportable, so it comes out; the next steps cover how to test it.",
          ),
        ),
        rp(
          "**Next steps.** To test whether the controls operated throughout Year 2, select a sample of changes from across the year and inspect the evidence for each policy. ",
          segment(
            "next-steps",
            "To find changes that bypassed the process, select tickets from the ticketing system and trace each one to the deployment log.",
            [
              "To find changes that bypassed the process, select deployments from the production deployment log and trace each one back to an approved ticket.",
              "To find changes that bypassed the process, ask the release manager whether any change was deployed without a ticket.",
            ],
            "To find changes that bypassed the process, select deployments from the production deployment log and trace each one back to an approved ticket.",
            "Tickets list only the changes that went through the process, so tracing tickets forward can never find one that skipped it. The production deployment log records every change actually made; tracing it back to approved tickets finds any change with none. Asking the release manager is inquiry, and he cannot know about deployments by the developers in the Prod-Deploy group.",
          ),
        ),
      ),
    ],
  },
];
