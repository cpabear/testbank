import type { McqQuestion } from "~/exam/types";
import { choices, p, table, ul } from "../build";

/**
 * ISC Area I: Information Systems and Data Management (35-45% of the
 * section). Written for this project.
 */
const sys = "/isc/information-systems";
const data = "/isc/data-management";

export const iscArea1: McqQuestion[] = [
  // I-A-1 IT infrastructure
  {
    id: "isc-iaas-guest-os-patching",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: `${sys}/it-infrastructure`,
    stem: [
      p("Larkspur Co. rents virtual servers from a public cloud provider. Larkspur installs and runs its own operating systems, database software, and ERP application on those servers."),
      p("Under the shared responsibility model, which of the following is most likely Larkspur's responsibility rather than the provider's?"),
    ],
    choices: choices(
      "Physical security of the provider's data centers.",
      "Maintenance of the hypervisor layer that hosts and isolates the virtual servers.",
      "Applying security patches to the operating systems on the virtual servers.",
      "Replacement of failed storage hardware in the provider's facilities.",
    ),
    answer: "C",
    explanation:
      "This is infrastructure as a service (IaaS). The provider runs the facilities, hardware, network, and virtualization layer; the customer manages everything it installs on top, including the operating systems, middleware, applications, and data. Patching the guest operating systems is therefore Larkspur's job. Physical security, the hypervisor, and hardware replacement stay with the provider under every cloud service model.",
  },
  {
    id: "isc-paas-service-model",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: `${sys}/it-infrastructure`,
    stem: [
      p("Tamsin Corp. wants its developers to build a custom expense-reporting application. A cloud provider will supply and patch the servers, operating systems, runtime environment, and database engine. Tamsin will write, deploy, and maintain only its own code and data."),
      p("This arrangement is best described as which cloud service model?"),
    ],
    choices: choices(
      "Infrastructure as a service (IaaS).",
      "Platform as a service (PaaS).",
      "Software as a service (SaaS).",
      "A hybrid cloud deployment.",
    ),
    answer: "B",
    explanation:
      "Under PaaS the provider supplies the infrastructure plus the operating systems, middleware, and development tools, and the customer builds and manages its own applications and data. Under IaaS Tamsin would manage the operating systems itself, and under SaaS it would use the provider's finished application rather than build one. Hybrid cloud is a deployment model (who shares the environment), not a service model.",
  },
  {
    id: "isc-community-cloud",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: `${sys}/it-infrastructure`,
    stem: [
      p("Six regional water utilities share a cloud environment that a third party operates for them alone. The environment was built to meet the security and compliance requirements the utilities have in common, and no other customers may use it."),
      p("Which deployment model does this describe?"),
    ],
    choices: choices(
      "Public cloud.",
      "Private cloud.",
      "Hybrid cloud.",
      "Community cloud.",
    ),
    answer: "D",
    explanation:
      "A community cloud is shared by a specific group of organizations with common concerns, such as compliance requirements, and may be run by one of them or by a third party. A public cloud is open to the general public, a private cloud serves a single organization, and a hybrid cloud combines two or more deployment models.",
  },
  {
    id: "isc-saas-provider-patching",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: `${sys}/it-infrastructure`,
    stem: [
      p("Oriel Health subscribes to a software-as-a-service (SaaS) billing application."),
      p("Which of the following is ordinarily the responsibility of the SaaS provider rather than of Oriel?"),
    ],
    choices: choices(
      "Testing and applying security patches to the billing application.",
      "Deciding which Oriel employees receive administrator rights in the application.",
      "Classifying the patient data that Oriel uploads to the application.",
      "Removing application access for Oriel employees who leave the company.",
    ),
    answer: "A",
    explanation:
      "Under SaaS the provider runs the whole technology stack, including the application, so it patches the application. Identity and access management and data classification remain the customer's responsibility under every service model, and removing access for the customer's own departing employees is a typical complementary user entity control listed in the provider's SOC report.",
  },
  {
    id: "isc-coso-cloud-accountability",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: `${sys}/it-infrastructure`,
    stem: [
      p("According to COSO's guidance on enterprise risk management for cloud computing, which of the following statements is most accurate?"),
    ],
    choices: choices(
      "Once a provider's SOC 2 report is obtained, oversight of cloud risks can be delegated entirely to the provider.",
      "Cloud risks should be assessed apart from the entity's strategy and risk appetite because they are technical in nature.",
      "The board and management remain accountable for governing cloud risks, even though a provider operates the technology.",
      "Contract terms such as exit plans and rights to receive SOC reports are matters for the provider's governance, not the customer's.",
    ),
    answer: "C",
    explanation:
      "COSO's Enterprise Risk Management for Cloud Computing applies the 2017 ERM framework to the use of cloud services. Its central point is that outsourcing technology does not outsource accountability: the board and management still govern cloud risks, align cloud use with strategy and risk appetite, negotiate suitable contract terms, and monitor the provider, using SOC reports as one input rather than a substitute for oversight.",
  },
  {
    id: "isc-load-balancer",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: `${sys}/it-infrastructure`,
    stem: [
      p("An online retailer's web traffic spikes sharply during holiday sales. Which network component would the retailer use to spread incoming requests across several web servers so that no single server is overwhelmed?"),
    ],
    choices: choices(
      "A router.",
      "A load balancer.",
      "A switch.",
      "A network firewall.",
    ),
    answer: "B",
    explanation:
      "A load balancer distributes traffic across a pool of servers, which supports availability and capacity. A router directs traffic between networks, a switch connects devices within one network, and a firewall allows or blocks traffic according to rules.",
  },

  // I-A-2 Enterprise and accounting information systems
  {
    id: "isc-erp-shared-database",
    blueprint: "I-A-2",
    skill: "Remembering and Understanding",
    reference: `${sys}/enterprise-and-accounting-information-systems`,
    stem: [
      p("Which of the following best describes a defining characteristic of an enterprise resource planning (ERP) system?"),
    ],
    choices: choices(
      "Each module keeps its own copy of master data, so an error in one module cannot affect the others.",
      "Transactions are keyed again into the general ledger after each module completes its processing.",
      "Application controls are unnecessary because all of the modules come from a single vendor.",
      "Integrated modules share a common database, so one entry updates every affected module.",
    ),
    answer: "D",
    explanation:
      "An ERP system runs finance, purchasing, sales, human resources, and other processes from one shared database, so a single entry, such as a sales order, updates receivables, inventory, and the general ledger without re-keying. The same integration means a weakness in one module flows into every module it feeds, so application controls remain essential.",
  },
  {
    id: "isc-edi-risk",
    blueprint: "I-A-2",
    skill: "Remembering and Understanding",
    reference: `${sys}/enterprise-and-accounting-information-systems`,
    stem: [
      p("Corbel Industries replaces mailed purchase orders with electronic data interchange (EDI). Orders from customers' systems now post to Corbel's ERP system in a standard format without being re-keyed."),
      p("Which risk is most likely to increase as a result?"),
    ],
    choices: choices(
      "Unauthorized or duplicate orders may be processed with little human review.",
      "Order details may be mistyped when clerks enter them into the ERP system.",
      "Orders may be delayed while paper documents move between departments.",
      "Trading partners may be unable to transmit their orders outside business hours.",
    ),
    answer: "A",
    explanation:
      "EDI removes keying errors and paper delays and runs around the clock, so those risks fall. It also removes the paper trail and lets transactions flow with little human review, which raises the risk of unauthorized, fictitious, or duplicate transactions. Typical controls are trading partner agreements, authentication of partners, acknowledgments, duplicate checks, and control totals compared on both sides.",
  },
  {
    id: "isc-blockchain-recognition",
    blueprint: "I-A-2",
    skill: "Remembering and Understanding",
    reference: `${sys}/enterprise-and-accounting-information-systems`,
    stem: [
      p("A food distributor's ERP system receives shipment records through an interface from a permissioned blockchain that the distributor shares with its growers and carriers."),
      p("Which of the following statements about that blockchain is most accurate?"),
    ],
    choices: choices(
      "Any member of the public can validate transactions and add blocks to the ledger.",
      "The blockchain replaces the distributor's general ledger, so no reconciliation is needed.",
      "Each block carries a hash of the previous block, so an altered entry would be evident to participants.",
      "Because participants reach consensus, data received through the interface needs no completeness or accuracy checks.",
    ),
    answer: "C",
    explanation:
      "Each block includes a cryptographic hash of the one before it, so changing an earlier record breaks the chain in a way every participant can see. A permissioned blockchain limits participation to approved members. The blockchain is another system that exchanges data with the ERP system; it does not replace the entity's books, and the interface still needs completeness, accuracy, and reconciliation controls.",
  },
  {
    id: "isc-rpa-invoice-matching",
    blueprint: "I-A-2",
    skill: "Application",
    reference: `${sys}/enterprise-and-accounting-information-systems`,
    stem: [
      p("Accounts payable clerks at Wexford Co. spend about 250 hours a month matching vendor invoices to purchase orders and receiving reports in the ERP system. The matching follows fixed rules, the source systems rarely change, and most errors come from clerk fatigue."),
      p("Which change would most likely improve the performance of this process while keeping the related control intact?"),
    ],
    choices: choices(
      "Raise the price tolerance for a match from 2% to 10% so that fewer invoices need manual follow-up.",
      "Require the purchasing manager to approve every invoice before the clerks begin matching.",
      "Load the invoices into a data lake so that analysts can review them after payment.",
      "Use a robotic process automation bot to perform the match and route exceptions to a clerk.",
    ),
    answer: "D",
    explanation:
      "Robotic process automation (RPA) suits high-volume, rule-based work on stable systems: the bot performs the three-way match consistently and leaves only exceptions for people. The bot needs its own controls, such as change management over its rules, least-privilege credentials, and daily review of the exception queue. Raising the tolerance weakens the control, adding an approval adds work, and a review after payment detects errors only after the cash is gone.",
  },
  {
    id: "isc-pi-input-deviation",
    blueprint: "I-A-2",
    skill: "Analysis",
    reference: "/isc/soc-engagements/evaluating-soc-2-controls",
    stem: [
      p("A claims processor's SOC 2 Type 2 examination includes processing integrity. Its description states that each day an operations analyst compares the record count and dollar total of claims loaded with the totals in the client's control file, and investigates any difference before processing continues."),
      p("The service auditor selects 40 days. For 3 of them there is no evidence that the comparison was performed; on those days the analyst was on leave and no one else performed it."),
      p("Which of the following best describes this finding?"),
    ],
    choices: choices(
      "A design deficiency, because a comparison of control totals cannot address the completeness of inputs.",
      "Operating deviations in a suitably designed input control, related to criterion PI1.2.",
      "A failure of a complementary user entity control, because the client prepares the control file.",
      "No exception, because the claims loaded on those days were later found to be correct.",
    ),
    answer: "B",
    explanation:
      "Comparing record counts and dollar totals with the client's control file is a suitable control over complete and accurate inputs (PI1.2), so the control is well designed. On 3 days it was not performed, and missing evidence counts as a deviation. The service auditor investigates the cause, considers whether the rate exceeds what is tolerable, and reports the deviations in the test results. The control is the service organization's own, and the absence of harm does not cure a deviation.",
  },
  {
    id: "isc-pi-design-partial-population",
    blueprint: "I-A-2",
    skill: "Analysis",
    reference: "/isc/soc-engagements/evaluating-soc-2-controls",
    stem: [
      p("A service organization produces monthly investment statements for its clients. Its SOC 2 Type 2 examination includes processing integrity, and the service auditor notes the findings below."),
      p("Which finding most likely represents a deficiency in the suitability of design rather than a deviation in operation?"),
    ],
    choices: choices(
      "Statement totals are reconciled to the accounting records only for clients with assets over $50 million, though statements go to all clients.",
      "For 2 of the 25 months sampled, the reconciliation of statement totals was signed off after the statements were mailed.",
      "The edit check that rejects trades with invalid security identifiers was switched off for four days while the trading application was upgraded.",
      "For 1 of the 60 batches sampled, the reviewer did not initial the exception report as evidence of review.",
    ),
    answer: "A",
    explanation:
      "A control that covers only part of the population could not meet the output criterion (PI1.4) for the smaller clients even if it were performed perfectly, so it is a design deficiency. Late sign-offs, an automated control switched off for a time, and a missing initial are instances in which suitably designed controls did not operate as described, which are operating deviations.",
  },
  {
    id: "isc-walkthrough-credit-hold",
    blueprint: "I-A-2",
    skill: "Analysis",
    reference: `${data}/business-process-models`,
    stem: [
      p("Pembury Co.'s documented sales process states that orders that would put a customer over its credit limit are held in the ERP system until the credit manager approves them, and only then are released to shipping."),
      p("In a walkthrough, the auditor traces an over-limit order and observes that the shipping supervisor released it so that a truck could leave on time. The credit manager approved it by email the next day. The ERP system lets shipping supervisors release held orders."),
      p("How should the auditor classify the difference between the observed and the documented process?"),
    ],
    choices: choices(
      "A documentation update only, because the credit manager did approve the order the following day.",
      "An inefficiency only, because the credit hold delays shipments without reducing any risk.",
      "A deviation that also reveals a design gap, since the system lets held orders ship unapproved.",
      "No difference, because the documentation does not state who may release a held order.",
    ),
    answer: "C",
    explanation:
      "The documented control (credit approval before release) was not performed as designed, which is a deviation; approval after shipment cannot prevent sales to customers who exceed their limits. Because the system lets a shipping supervisor override the hold, the control is also not enforced by design, so the walkthrough reveals a control gap as well. The documentation clearly requires approval before release, and the hold addresses credit risk, so it is not merely an inefficiency.",
  },

  // I-A-3 Availability
  {
    id: "isc-drp-versus-bcp",
    blueprint: "I-A-3",
    skill: "Remembering and Understanding",
    reference: `${sys}/availability`,
    stem: [
      p("Which of the following best distinguishes a disaster recovery plan from a business continuity plan?"),
    ],
    choices: choices(
      "A disaster recovery plan covers the whole organization, while a business continuity plan covers only IT systems.",
      "A disaster recovery plan restores IT systems and data; a business continuity plan sustains critical business functions.",
      "A disaster recovery plan must be tested, while a business continuity plan is a policy that is not tested.",
      "A disaster recovery plan addresses cyberattacks, while a business continuity plan addresses natural disasters and pandemics.",
    ),
    answer: "B",
    explanation:
      "The business continuity plan keeps critical business functions running during and after a disruption (people, processes, and facilities), and the disaster recovery plan, usually a component of it, restores the technology behind those functions. Both plans should be tested, and both apply whatever the cause of the disruption.",
  },
  {
    id: "isc-mirroring-limitation",
    blueprint: "I-A-3",
    skill: "Remembering and Understanding",
    reference: `${sys}/availability`,
    stem: [
      p("Halden Logistics mirrors its production database in real time to a second data center 300 miles away."),
      p("Mirroring is least likely to protect Halden against which of the following?"),
    ],
    choices: choices(
      "Failure of the storage array at the primary data center.",
      "A power outage that shuts down the primary data center.",
      "Extended downtime while a failed server at the primary site is repaired.",
      "An administrator's accidental deletion of a production table.",
    ),
    answer: "D",
    explanation:
      "Mirroring keeps an exact, real-time copy, so it supports fast failover when hardware or a site fails. It copies everything, including mistakes: a deleted table or files encrypted by ransomware are deleted or encrypted on the mirror too. Only a backup taken before the event lets Halden restore the lost data, which is why mirroring does not replace backups.",
  },
  {
    id: "isc-rpo-definition",
    blueprint: "I-A-3",
    skill: "Remembering and Understanding",
    reference: `${sys}/availability`,
    stem: [
      p("During a business impact analysis, management concludes that the order entry system can afford to lose no more than 30 minutes of transactions in a disruption."),
      p("Which metric expresses that conclusion?"),
    ],
    choices: choices(
      "Recovery point objective.",
      "Recovery time objective.",
      "Maximum tolerable downtime.",
      "Mean time to repair.",
    ),
    answer: "A",
    explanation:
      "The recovery point objective (RPO) is the largest acceptable data loss, measured in time, and it sets how often data must be backed up or replicated. The recovery time objective is the longest acceptable time to restore the function, maximum tolerable downtime is how long the function can be unavailable before the damage becomes severe, and mean time to repair is a reliability measure.",
  },
  {
    id: "isc-availability-percentage",
    blueprint: "I-A-3",
    skill: "Remembering and Understanding",
    reference: `${sys}/availability`,
    stem: [
      p("A service level agreement defines the agreed service time for a payroll application as 6:00 a.m. to 10:00 p.m. every day. During a 30-day month, the application was unavailable from 2:00 p.m. to 6:00 p.m. on one day, and for 6 hours during an overnight maintenance window that began at 11:00 p.m."),
      p("What was the application's availability for the month, as measured under the agreement?"),
    ],
    choices: choices(
      "97.92%",
      "98.61%",
      "99.17%",
      "99.44%",
    ),
    answer: "C",
    explanation:
      "Availability = (agreed service time - downtime) / agreed service time. Agreed service time is 16 hours a day for 30 days, or 480 hours. Only the 4 hours lost between 2:00 p.m. and 6:00 p.m. fall within it; the overnight outage ran from 11:00 p.m. to 5:00 a.m., outside the agreed hours. (480 - 4) / 480 = 99.17%. Counting all 10 hours gives 97.92%, and measuring against 720 calendar hours gives 98.61% or 99.44%.",
  },
  {
    id: "isc-differential-restore",
    blueprint: "I-A-3",
    skill: "Application",
    reference: `${sys}/availability`,
    stem: [
      p("Corwin Co. takes a full backup of its ERP database every Saturday night and a differential backup every other night of the week. The database is corrupted on Thursday at 10:00 a.m."),
      p("Which backups are needed to restore the database to its most recent backed-up state?"),
    ],
    choices: choices(
      "Saturday's full backup and Wednesday's differential backup.",
      "Saturday's full backup and the differential backups from Sunday through Wednesday.",
      "Wednesday's differential backup only.",
      "Saturday's full backup only.",
    ),
    answer: "A",
    explanation:
      "A differential backup captures everything changed since the last full backup, so the latest differential (Wednesday night) already contains Sunday's through Tuesday's changes. The restore needs the full backup plus that one differential. Restoring every backup since the full one is the procedure for incremental backups, a differential alone lacks the unchanged data, and the full backup alone loses four days of changes.",
  },
  {
    id: "isc-backup-frequency-rpo",
    blueprint: "I-A-3",
    skill: "Application",
    reference: `${sys}/availability`,
    stem: [
      p("Anselm Co.'s business impact analysis sets a recovery point objective of 1 hour and a recovery time objective of 6 hours for its online ordering system. IT takes a full backup each night at 1:00 a.m., copies it to an offsite cloud vault, and tests a restore each quarter. The most recent test restore took 3 hours."),
      p("Which change is needed for the backup design to meet the recovery objectives?"),
    ],
    choices: choices(
      "Increase the frequency of test restores from quarterly to monthly.",
      "Keep a second copy of the nightly backup at the primary site for faster restores.",
      "Replace the nightly full backup with a nightly differential backup.",
      "Capture changes at least hourly, such as through log backups or replication.",
    ),
    answer: "D",
    explanation:
      "With one backup a night, up to about 24 hours of orders could be lost, far beyond the 1-hour RPO, so data must be captured at least hourly. The 3-hour test restore is within the 6-hour RTO, and the offsite copy protects against site loss. More frequent restore tests, an onsite copy, or a differential instead of a full backup do not change how much data could be lost.",
  },
  {
    id: "isc-hot-site-rto",
    blueprint: "I-A-3",
    skill: "Remembering and Understanding",
    reference: `${sys}/availability`,
    stem: [
      p("A bank's business impact analysis requires its wire transfer system to be running again within 2 hours after the loss of its primary data center."),
      p("Which alternate processing arrangement is most consistent with that objective?"),
    ],
    choices: choices(
      "A cold site.",
      "A hot site.",
      "A warm site.",
      "A reciprocal agreement with a similar bank.",
    ),
    answer: "B",
    explanation:
      "A hot site is fully equipped with current systems and data and can take over within minutes to hours. A warm site needs systems and data loaded and brought up to date, which takes hours to days, and a cold site supplies only space and utilities, which takes days to weeks. Reciprocal agreements depend on another organization's spare capacity and compatible systems, so they are unreliable for a 2-hour objective.",
  },
  {
    id: "isc-soc2-recovery-test-skipped",
    blueprint: "I-A-3",
    skill: "Analysis",
    reference: `${sys}/availability`,
    stem: [
      p("Kestrel Cloud's SOC 2 Type 2 examination covers security and availability for the calendar year. Its description states that the recovery plan is tested every six months by failing production over to a secondary region and restoring a backup."),
      p("The service auditor finds that the March test was performed as described, but the September test was postponed and had not been performed by year-end."),
      p("Which of the following best describes this finding?"),
    ],
    choices: choices(
      "An operating deviation related to criterion A1.3, which addresses testing of recovery plan procedures.",
      "A design deficiency related to criterion A1.1, which addresses monitoring of processing capacity.",
      "An operating deviation related to criterion CC8.1, which addresses changes to infrastructure and software.",
      "A design deficiency related to criterion A1.2, which addresses backup processes and recovery infrastructure.",
    ),
    answer: "A",
    explanation:
      "Semiannual recovery testing is a suitably designed control for criterion A1.3, which calls for testing recovery plan procedures. It was performed once instead of twice, so it did not operate as described during the period: an operating deviation. Had the plan required no testing at all, the finding would be a design deficiency. Capacity monitoring (A1.1), backup and recovery infrastructure (A1.2), and change management (CC8.1) are not the criteria this control addresses.",
  },

  // I-A-4 Change management
  {
    id: "isc-integration-testing",
    blueprint: "I-A-4",
    skill: "Remembering and Understanding",
    reference: `${sys}/change-management`,
    stem: [
      p("Developers have finished and individually tested a new sales tax calculation module. Before release, the team runs tests to confirm that the module correctly passes calculated amounts to the existing invoicing and general ledger modules."),
      p("These tests are best described as:"),
    ],
    choices: choices(
      "Unit testing.",
      "Integration testing.",
      "System testing.",
      "User acceptance testing.",
    ),
    answer: "B",
    explanation:
      "Integration testing confirms that components work correctly together, such as one module passing data to others. Unit testing checks a single component on its own (already done here), system testing checks the complete system against its specifications, and acceptance testing confirms that the system meets users' business requirements, usually as the last step before deployment.",
  },
  {
    id: "isc-parallel-conversion",
    blueprint: "I-A-4",
    skill: "Remembering and Understanding",
    reference: `${sys}/change-management`,
    stem: [
      p("Thornbury Co. is replacing its general ledger system. Management wants to compare the new system's output with the old system's for several closing cycles and to keep a working fallback in case the new system fails. It accepts the extra cost and effort this requires."),
      p("Which conversion approach should Thornbury use?"),
    ],
    choices: choices(
      "Direct (cutover) conversion.",
      "Pilot conversion.",
      "Phased conversion.",
      "Parallel conversion.",
    ),
    answer: "D",
    explanation:
      "Parallel conversion runs both systems side by side and compares their results, which gives the lowest risk and a fallback, at the highest cost. Direct cutover is cheapest but leaves nothing to fall back on. Pilot conversion goes live in one location or group first, and phased conversion introduces the system in stages; neither compares full output from both systems for the same periods.",
  },
  {
    id: "isc-patch-testing-risk",
    blueprint: "I-A-4",
    skill: "Remembering and Understanding",
    reference: `${sys}/change-management`,
    stem: [
      p("To shorten its exposure to known vulnerabilities, an IT department installs every vendor patch on its production servers within 24 hours of release. Patches are not tried anywhere else before they reach production."),
      p("This practice most directly increases the risk that:"),
    ],
    choices: choices(
      "low-severity patches will be applied before the critical ones are applied.",
      "the department will not learn of newly released patches in time.",
      "a patch will disrupt business applications running in production.",
      "installed patches cannot be traced to a vendor advisory.",
    ),
    answer: "C",
    explanation:
      "Patch management calls for testing each patch in a non-production environment before deployment, because a patch can conflict with applications or configurations and cause outages or errors. The practice described skips that step. Prioritizing by severity, monitoring vendor releases, and documenting what was patched are separate steps of the process that the facts do not show to be missing.",
  },
  {
    id: "isc-baseline-configuration",
    blueprint: "I-A-4",
    skill: "Remembering and Understanding",
    reference: `${sys}/change-management`,
    stem: [
      p("Which change management document records the approved settings of a system at a point in time, against which later changes are compared to detect unauthorized modifications?"),
    ],
    choices: choices(
      "Baseline configuration.",
      "System component inventory.",
      "Rollback procedure.",
      "Change request.",
    ),
    answer: "A",
    explanation:
      "A baseline configuration is the approved configuration of a system at a point in time; comparing live settings with it reveals drift and unauthorized changes. A system component inventory lists the hardware, software, and configuration items in the environment, a rollback procedure sets out how to reverse a failed change, and a change request proposes a single change for approval.",
  },
  {
    id: "isc-cicd-bypass-rights",
    blueprint: "I-A-4",
    skill: "Application",
    reference: `${sys}/change-management`,
    stem: [
      p("Fenwick Software deploys code through a continuous integration and continuous deployment (CI/CD) pipeline. A change can be merged to the main branch only after a developer other than its author approves it, and the pipeline deploys merged code automatically if all automated tests pass."),
      p("Five senior engineers hold repository administrator rights that let them merge without review and edit the pipeline's configuration, including its test steps."),
      p("In testing the design of Fenwick's change controls, which matter is the most significant weakness?"),
    ],
    choices: choices(
      "Changes reach production without a manual release step.",
      "Automated tests are relied on in place of manual testing for routine changes.",
      "Some engineers can bypass the review requirement and alter the test gates.",
      "Approval is given when code is merged rather than when it is deployed.",
    ),
    answer: "C",
    explanation:
      "In a CI/CD environment the control objectives move into the pipeline: independent review before merge, test gates that cannot be skipped, and protection of the pipeline itself. Administrator rights that bypass review and allow the test steps to be edited defeat all three, because those engineers can put unreviewed, untested code into production. Automatic deployment, automated testing, and approval at merge are normal features of a well-designed pipeline.",
  },
  {
    id: "isc-config-parameter-evidence",
    blueprint: "I-A-4",
    skill: "Application",
    reference: `${sys}/change-management`,
    stem: [
      p("An ERP system is configured to block payment of any invoice that differs from its purchase order by more than 2%."),
      p("In testing the implementation of controls over this configuration parameter, which procedure provides the most direct evidence that the approved setting is in place?"),
    ],
    choices: choices(
      "Inquire of the accounts payable manager about the tolerance used in matching.",
      "Inspect the live parameter setting and compare it with the approved baseline configuration.",
      "Read the ERP vendor's documentation to determine the default tolerance setting.",
      "Review the change management policy for the rule requiring approval of all parameter changes.",
    ),
    answer: "B",
    explanation:
      "Inspecting the setting in the system and comparing it with the documented baseline shows directly whether the approved 2% tolerance is in effect. Inquiry alone is not sufficient evidence, the vendor default may have been changed, and the policy shows how changes should be controlled, not what the setting actually is. The auditor would also inspect who can change parameters and trace recent changes to approved tickets.",
  },
  {
    id: "isc-emergency-change-test",
    blueprint: "I-A-4",
    skill: "Application",
    reference: `${sys}/change-management`,
    stem: [
      p("Garland Co.'s policy lets on-call engineers fix production failures through a logged emergency account. Each emergency change must be documented in a ticket and approved by the application owner within one business day after it is made."),
      p("Which procedure best tests whether this policy operated as designed during the year?"),
    ],
    choices: choices(
      "Inspect the policy to confirm that it defines what qualifies as an emergency.",
      "Inquire of the on-call engineers about how they use the emergency account.",
      "Observe an engineer log in to the emergency account during a maintenance window.",
      "For sampled emergency account sessions, trace activity to tickets and check approval dates.",
    ),
    answer: "D",
    explanation:
      "Starting from the emergency account's activity log tests both whether every use was ticketed (work with no ticket would surface) and whether approvals came within one business day, across the period. Inspecting the policy addresses design only, inquiry alone is insufficient, and a single observation shows the account works on one occasion, not that the after-the-fact controls operated throughout the year.",
  },
  {
    id: "isc-walkthrough-promotion-rights",
    blueprint: "I-A-4",
    skill: "Analysis",
    reference: `${sys}/change-management`,
    stem: [
      p("Lowther Co.'s change management policy states that only the release manager may promote changes from staging to production. In a walkthrough of one change, the auditor observes that the developer who wrote it promoted it with the release automation tool. The tool's access list shows that all 14 developers hold promotion rights."),
      p("Which is the most appropriate conclusion?"),
    ],
    choices: choices(
      "The access restriction the policy requires was not implemented, so the segregation it relies on is absent for every change, not just this one.",
      "The matter is an isolated deviation, and the auditor should expand the sample of changes before drawing any conclusion about access.",
      "No exception exists, because the automation tool logs each promotion and so takes the place of the release manager.",
      "The policy should be updated to let developers promote changes, because the tool performs the deployment itself.",
    ),
    answer: "A",
    explanation:
      "The walkthrough shows that the policy's segregation of duties was never enforced: every developer can promote their own code to production. Because the cause is the access configuration, more sampling would add little; the weakness affects all changes. Logging records what happened but does not prevent an unauthorized promotion, and loosening the policy would remove the control rather than fix it.",
  },

  // I-B Data management
  {
    id: "isc-data-lake",
    blueprint: "I-B",
    skill: "Remembering and Understanding",
    reference: data,
    stem: [
      p("A company wants a repository that can hold large volumes of raw web logs, sensor readings, scanned contracts, and transaction extracts in their native formats, applying structure only when analysts read the data."),
      p("Which type of data storage best meets this need?"),
    ],
    choices: choices(
      "A data warehouse.",
      "A data mart.",
      "A data lake.",
      "An operational transaction-processing database.",
    ),
    answer: "C",
    explanation:
      "A data lake stores structured, semi-structured, and unstructured data in its native format and applies structure when the data is read. A data warehouse holds cleaned, integrated, structured data organized before loading, a data mart is a subset of a warehouse for one function, and an operational database is built to record transactions, not to hold varied raw data.",
  },
  {
    id: "isc-star-schema",
    blueprint: "I-B",
    skill: "Remembering and Understanding",
    reference: data,
    stem: [
      p("A data warehouse design places a central sales fact table in the middle, joined directly to single, denormalized dimension tables for date, product, customer, and store."),
      p("Which schema does this design use?"),
    ],
    choices: choices(
      "A snowflake schema.",
      "A star schema.",
      "A fully normalized transaction schema.",
      "A hierarchical schema.",
    ),
    answer: "B",
    explanation:
      "In a star schema each dimension is one denormalized table joined directly to the fact table, which keeps joins few and queries fast at the cost of some redundancy. A snowflake schema normalizes the dimensions into sub-tables, such as a separate category table linked to the product dimension, which saves storage but needs more joins.",
  },
  {
    id: "isc-data-life-cycle-archival",
    blueprint: "I-B",
    skill: "Remembering and Understanding",
    reference: data,
    stem: [
      p("Each January, Marlow Co. moves the prior year's closed sales orders out of its production database into lower-cost storage, where they remain retrievable for seven years before being destroyed."),
      p("Moving the records into that storage is part of which stage of the data life cycle?"),
    ],
    choices: choices(
      "Creation.",
      "Active use.",
      "Final disposition.",
      "Archival storage.",
    ),
    answer: "D",
    explanation:
      "Data no longer in active use but still required is archived in long-term storage, where the key controls are retention policies, access controls, and retrieval procedures. Final disposition comes later, when the seven-year retention period ends and the records are securely destroyed. Creation is when data is generated or collected, and active use is when it is processed and shared.",
  },
  {
    id: "isc-change-data-capture",
    blueprint: "I-B",
    skill: "Remembering and Understanding",
    reference: data,
    stem: [
      p("An extraction process identifies the rows that were inserted, updated, or deleted since its last run by reading the database's own log of changes, rather than relying on timestamp fields."),
      p("Which extraction technique is this?"),
    ],
    choices: choices(
      "Change data capture.",
      "Full extraction.",
      "Manual export through the reporting module.",
      "Screen scraping of the user interface.",
    ),
    answer: "A",
    explanation:
      "Change data capture reads the database's transaction log to find changed records, so it catches changes that a timestamp-based incremental extraction would miss when a process updates rows without updating their timestamp. A full extraction copies every record each time, a manual export relies on a user and the application's reports, and screen scraping reads what the user interface displays.",
  },
  {
    id: "isc-third-normal-form",
    blueprint: "I-B",
    skill: "Application",
    reference: `${data}/relational-databases`,
    stem: [
      p("An auditor examines the following table in a purchasing database. Each purchase order has one vendor, and each vendor's name and tax ID depend only on VendorID."),
      table(
        ["Table", "PurchaseOrders"],
        ["Primary key", "PONumber"],
        ["Other fields", "OrderDate, VendorID, VendorName, VendorTaxID, Amount"],
      ),
      p("Which conclusion about the table's design is correct?"),
    ],
    choices: choices(
      "It violates first normal form because the vendor fields form a repeating group of columns.",
      "It violates second normal form because VendorName depends on only part of the key.",
      "It violates third normal form because vendor fields depend on VendorID, a non-key field.",
      "It is in third normal form because every field can be found from PONumber.",
    ),
    answer: "C",
    explanation:
      "VendorName and VendorTaxID depend on VendorID, which in turn depends on PONumber: a transitive dependency, which third normal form forbids. Vendor details would repeat on every order, so a change to a vendor's tax ID could be made on some rows and not others (an update anomaly). The fix is a Vendors table keyed by VendorID. A single-field key cannot have a partial dependency, and the fields hold single values, so the table meets first and second normal form.",
  },
  {
    id: "isc-orphan-invoices",
    blueprint: "I-B",
    skill: "Application",
    reference: `${data}/relational-databases`,
    stem: [
      p("A query of an invoicing database finds 37 invoices whose CustomerID does not match any record in the Customers table."),
      p("Which data integrity rule was not enforced when those invoices were saved?"),
    ],
    choices: choices(
      "Entity integrity, enforced by a primary key constraint.",
      "Domain integrity, enforced by a CHECK constraint.",
      "Uniqueness, enforced by a UNIQUE constraint on the customer name.",
      "Referential integrity, enforced by a foreign key constraint.",
    ),
    answer: "D",
    explanation:
      "Referential integrity requires every foreign key value to match an existing record in the parent table. An enforced foreign key on Invoices.CustomerID would have rejected these orphaned invoices, which have no credit limit to check and drop out of any report that joins invoices to customers. Entity integrity concerns unique, non-null primary keys, and domain integrity concerns allowed values for a field.",
  },
  {
    id: "isc-data-dictionary-domain",
    blueprint: "I-B",
    skill: "Application",
    reference: `${data}/relational-databases`,
    stem: [
      p("The data dictionary for a receivables database lists the allowed values for the Status field as Open, Paid, and Void. The table definition stores Status as free text with no CHECK constraint or lookup table, and a query of distinct values returns Open, Paid, Void, Opn, and PAID."),
      p("What does this indicate?"),
    ],
    choices: choices(
      "Referential integrity is not enforced between the receivables and customer tables.",
      "A domain integrity rule in the data dictionary is not enforced by the database.",
      "The table violates first normal form because Status holds more than one value.",
      "Entity integrity is violated because several records share the same status.",
    ),
    answer: "B",
    explanation:
      "The dictionary defines the field's domain, but the schema has no constraint to enforce it, and the data proves invalid values were saved. Reports that filter on Status = 'Open' will miss invoices coded 'Opn', so data sets drawn from the table may be incomplete. Each record holds one status value, and many records sharing a status is normal; entity integrity concerns the primary key.",
  },
  {
    id: "isc-sql-inner-join-orphans",
    blueprint: "I-B",
    skill: "Application",
    reference: `${data}/sql-queries`,
    stem: [
      p("An auditor wants the total of all open invoices so that it can be agreed to the accounts receivable control account. The client supplies this query:"),
      p("SELECT SUM(i.Amount) FROM Invoices AS i INNER JOIN Customers AS c ON i.CustomerID = c.CustomerID WHERE i.Status = 'Open'"),
      p("Which feature of the query could cause the total to be incomplete?"),
    ],
    choices: choices(
      "Open invoices whose CustomerID has no match in Customers are excluded by the inner join.",
      "The WHERE clause is applied after SUM, so paid invoices are included in the total.",
      "SUM ignores negative values, so open credit memos are left out of the total.",
      "The join repeats each invoice once for every other open invoice of the same customer.",
    ),
    answer: "A",
    explanation:
      "An inner join returns only rows with a match in both tables, so invoices for customer numbers missing from the Customers table silently drop out. A left join from Invoices, or no join at all (the customer table is not needed for the total), would capture them. WHERE filters rows before aggregation, SUM includes negative amounts, and joining to a table with one row per customer does not duplicate invoices.",
  },
  {
    id: "isc-sql-between-timestamp",
    blueprint: "I-B",
    skill: "Application",
    reference: `${data}/sql-queries`,
    stem: [
      p("For a cutoff test, an auditor needs every journal entry posted in 2026. The PostedAt field stores both the date and the time of posting. The query's filter is:"),
      p("WHERE PostedAt BETWEEN '2026-01-01' AND '2026-12-31'"),
      p("Which entries will the query most likely omit?"),
    ],
    choices: choices(
      "Entries posted at any time on January 1, 2026.",
      "Entries whose Amount field is NULL.",
      "Entries posted on December 31, 2026, at any time after 00:00:00.",
      "None, because BETWEEN includes both of its endpoints in the result.",
    ),
    answer: "C",
    explanation:
      "BETWEEN is inclusive, but on a date-and-time field the upper bound '2026-12-31' means midnight at the start of December 31, so nearly every entry posted that day is excluded, and these are the entries a cutoff test most needs. Writing PostedAt >= '2026-01-01' AND PostedAt < '2027-01-01' captures the whole year. January 1 entries fall after the lower bound, and a NULL amount does not affect a filter on PostedAt.",
  },
  {
    id: "isc-integration-key-format",
    blueprint: "I-B",
    skill: "Analysis",
    reference: data,
    stem: [
      p("To find goods shipped but not billed, an analyst joins 12,400 shipment records from a warehouse management system to 12,250 invoice records from the ERP system on order number. The join returns only 310 matches, so almost every shipment appears unbilled."),
      p("The warehouse system stores order numbers as text with leading zeros (for example, 0004512); the ERP system stores them as integers (4512)."),
      p("What is the most likely cause of the result, and the appropriate response?"),
    ],
    choices: choices(
      "A timing difference between the systems; rerun the join after the next nightly update.",
      "A format difference in the join key; standardize the order numbers before joining.",
      "Duplicate shipment records; remove the duplicates from the warehouse data before joining.",
      "Unbilled shipments; report the unmatched shipments to management as cutoff errors.",
    ),
    answer: "B",
    explanation:
      "Integrating data from different sources means resolving format differences first. '0004512' as text does not equal 4512 as an integer, so most rows fail to match. Converting both keys to one format, then reconciling record counts and totals with each source, would give a reliable result. Timing differences or duplicates would explain a handful of exceptions, not 97% of the population, and reporting the unmatched items as errors would act on an artifact of the join.",
  },
  {
    id: "isc-bpmn-vendor-master",
    blueprint: "I-B",
    skill: "Analysis",
    reference: `${data}/business-process-models`,
    stem: [
      p("A BPMN diagram of Ashdown Co.'s vendor payment process shows these activities in the accounts payable clerk's lane:"),
      ul(
        "Receive vendor invoices by email and key them into the ERP system.",
        "Print each invoice, obtain a purchasing manager's signature on it, and scan the signed copy into the ERP system.",
        "Add vendors and change vendor bank details in the vendor master file.",
        "Release approved invoices for payment to the bank.",
      ),
      p("Which improvement would address the most significant control weakness shown in the diagram?"),
    ],
    choices: choices(
      "Replace the printed approval with an approval workflow in the ERP system.",
      "Capture invoice data from the emails with optical character recognition.",
      "Batch the printing and scanning steps once a day instead of per invoice.",
      "Move vendor master file maintenance to a role outside accounts payable.",
    ),
    answer: "D",
    explanation:
      "BPMN lanes show who performs each activity. One clerk can set up a vendor or change its bank details, record invoices, and release payments, so the clerk could create a fictitious vendor or redirect a real vendor's payments. Moving vendor master maintenance to another role separates those incompatible duties. The other changes would make the process faster or cheaper but leave the segregation of duties problem in place.",
  },
];
