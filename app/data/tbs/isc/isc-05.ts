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
  rp,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-ISC-00041: mapping controls to the Trust Services Criteria ------ */

const CRITERIA = [
  "CC1.2",
  "CC2.3",
  "CC6.2",
  "CC6.6",
  "CC6.7",
  "CC7.2",
  "CC8.1",
  "CC9.1",
  "CC9.2",
  "A1.2",
  "A1.3",
  "C1.2",
];
const criterion = picker(CRITERIA);

const CATEGORIES = [
  "Security (common criteria only)",
  "Availability",
  "Processing integrity",
  "Confidentiality",
  "Privacy",
];
const category = picker(CATEGORIES);

/* ---- TBS-ISC-00042: choosing the SOC report ------------------------------ */

const REPORTS = [
  "SOC 1 Type 1",
  "SOC 1 Type 2",
  "SOC 2 Type 1",
  "SOC 2 Type 2",
  "SOC 3",
  "SOC for Cybersecurity",
];
const report = picker(REPORTS);

const RECIPIENTS = [
  "The SOC 1 Type 2 report only",
  "The SOC 2 Type 2 report only",
  "Both reports",
  "Neither report",
];
const recipient = picker(RECIPIENTS);

/* ---- TBS-ISC-00043: subservice organizations ----------------------------- */

const VENDOR_STATUS = [
  "Yes: its services are part of the system, and its controls are needed with Tidewell's to meet the commitments",
  "No: its services are not part of the system that Tidewell provides to user entities",
  "No: Tidewell's own controls over its work meet the commitments without relying on its controls",
];
const vendorStatus = picker(VENDOR_STATUS);

const TREATMENT = [
  "Tidewell's own control: described and tested",
  "Affiliate's control: described and tested under the inclusive method",
  "Complementary subservice organization control: listed, not tested",
  "Complementary user entity control: listed, not tested",
];
const treatment = picker(TREATMENT);

/* ---- TBS-ISC-00044: complementary user entity controls ------------------- */

const RESPONSIBILITY = [
  "Pellmore control, tested by the service auditor",
  "Complementary user entity control",
  "Complementary subservice organization control",
  "Not a control needed to achieve the control objectives",
];
const responsibility = picker(RESPONSIBILITY);

/* ---- TBS-ISC-00045: Type 1 and Type 2 reports ----------------------------- */

const AS_OF = [
  "As of June 30, Year 1",
  "Throughout April 1 to June 30, Year 1",
  "Throughout July 1, Year 1, to March 31, Year 2",
  "As of March 31, Year 2",
];
const asOf = picker(AS_OF);

const OPINION_COVERS = [
  "Suitability of design only",
  "Suitability of design and operating effectiveness",
  "Operating effectiveness only",
  "Neither: the opinion covers only the description",
];
const opinionCovers = picker(OPINION_COVERS);

const RATE_CHANGE = [
  "Not covered, because the change took place after the report's date",
  "Described with its date and the controls before and after it, and both are tested",
  "Described as in place at the end of the period, and only the automated workflow is tested",
  "Described as part of the system, because management planned it before the report was issued",
];
const rateChange = picker(RATE_CHANGE);

const LETTER_DATE = [
  "June 30, Year 1",
  "August 12, Year 1",
  "August 15, Year 1",
  "March 31, Year 2",
  "April 25, Year 2",
  "May 9, Year 2",
  "May 12, Year 2",
];
const letterDate = picker(LETTER_DATE);

const USER_AUDITOR = [
  "An understanding of the controls and their design, but no evidence that they operated effectively",
  "Evidence of operating effectiveness for July 1 to December 31, Year 1; the auditor considers what other evidence it needs for January to June",
  "Evidence that the controls operated effectively throughout Year 1",
  "No use, because Calder Mills' fiscal year differs from Ostrander's",
];
const userAuditor = picker(USER_AUDITOR);

/* ---- TBS-ISC-00046: sample sizes and deviations --------------------------- */

const CONCLUSION = [
  "Operated effectively",
  "Did not operate effectively",
  "Test 15 more items before concluding",
  "Not tested, because no instances occurred",
];
const conclusion = picker(CONCLUSION);

/* ---- TBS-ISC-00047: deviations and the opinion ---------------------------- */

const FINDING_TYPE = [
  "Design deficiency",
  "Operating deviation",
  "Neither: the control operated as designed",
  "Not a control of Thistledown",
];
const findingType = picker(FINDING_TYPE);

const REPORT_EFFECT = [
  "No exception in the results; opinion unmodified",
  "Exception in the results; opinion unmodified",
  "Exception in the results; opinion on operating effectiveness qualified",
  "Opinions on design and on operating effectiveness qualified",
  "Opinions on design and on operating effectiveness adverse",
];
const reportEffect = picker(REPORT_EFFECT);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-ISC-00041",
    title: "Trust Services Criteria: mapping controls to criteria",
    blueprint: "III-A",
    skill: "Application",
    reference: "/isc/soc-engagements/planning-and-performing-soc-engagements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "scope-memo",
        "Engagement Scope Memo",
        fields(
          ["To:", "Engagement file, Quaystone Records, Inc."],
          ["From:", "Engagement senior, Ellery & Marsh LLP"],
          ["Date:", "October 6, Year 2"],
          ["Subject:", "Scope of the SOC 2 Type 2 examination"],
        ),
        p(
          "Quaystone Records, Inc. provides Quaystone Sign, a cloud service for storing documents and collecting electronic signatures. About 2,300 law firms, accounting firms, title companies, and employers use it. Management has engaged us to examine Quaystone Sign for the year ending December 31, Year 2.",
        ),
        ul(
          "**Categories in scope:** security, availability, and confidentiality. Management has not included processing integrity or privacy.",
          "**Principal commitments:** Quaystone Sign is available at least 99.9% of each calendar month; customer documents are encrypted in transit and at rest and can be opened only by users the customer authorizes; a customer's documents are deleted within 60 days after its subscription ends.",
          "**Subservice organization:** Halden Ridge Cloud provides the virtual servers and storage on which Quaystone Sign runs. Management presents it by the carve-out method.",
          "**Controls:** The draft description lists 86 controls. Before planning tests, we map each control to the criterion it most directly addresses.",
        ),
      ),
      exhibit(
        "criteria",
        "Trust Services Criteria Excerpt",
        p(
          "Selected criteria, summarized. The common criteria (the CC series) apply in every SOC 2 examination. The criteria for availability (A1), processing integrity (PI1), confidentiality (C1), and privacy (P1 to P8) apply when their category is in scope.",
        ),
        table(
          ["Criterion", "What the criterion addresses"],
          [
            ["CC1.2", "The board of directors is independent of management and oversees the development and performance of internal control."],
            ["CC2.3", "The entity communicates with external parties about matters that affect the functioning of internal control."],
            ["CC6.2", "Users are registered and authorized before credentials are issued, and credentials are removed when access is no longer authorized."],
            ["CC6.6", "Logical access security measures protect against threats from sources outside the system's boundaries."],
            ["CC6.7", "The transmission, movement, and removal of information are restricted to authorized users and processes, and information is protected while it is transmitted."],
            ["CC7.2", "System components are monitored for anomalies that indicate malicious acts, natural disasters, and errors, and the anomalies are analyzed to decide whether they are security events."],
            ["CC8.1", "Changes to infrastructure, data, software, and procedures are authorized, designed, documented, tested, approved, and implemented."],
            ["CC9.1", "Risk mitigation activities are selected and developed for risks that arise from potential business disruptions."],
            ["CC9.2", "Risks associated with vendors and business partners are assessed and managed."],
            ["A1.2", "Environmental protections, software, data backup processes, and recovery infrastructure are put in place, operated, and maintained."],
            ["A1.3", "Recovery plan procedures that support system recovery are tested."],
            ["C1.2", "Confidential information is disposed of to meet the entity's confidentiality objectives."],
            ["PI1.1 to PI1.5", "Inputs, processing, outputs, and stored data are complete, valid, accurate, timely, and authorized."],
            ["P1 to P8", "Personal information about individuals is collected, used, retained, disclosed, and disposed of in line with the entity's privacy notice and commitments."],
          ],
          { widths: [130, null] },
        ),
      ),
      exhibit(
        "cro-email",
        "Email from Chief Revenue Officer",
        fields(
          ["From:", "Dana Whitcombe, Chief Revenue Officer, Quaystone Records, Inc."],
          ["To:", "Engagement senior, Ellery & Marsh LLP"],
          ["Sent:", "October 3, Year 2"],
          ["Subject:", "Customer questions about next year's report"],
        ),
        p("Two groups of customers have asked whether next year's SOC 2 report could cover more of what we promise them:"),
        ol(
          "Title companies want assurance that the audit certificate attached to each signed document records every signer, signing time, and IP address completely and accurately, and that no signing step is skipped.",
          "Employers send offer letters and benefit forms to new hires for signature. They want assurance that the names, email addresses, and phone numbers we collect from those individuals are used only to complete the signature and are disposed of as our privacy notice says.",
        ),
        p("Which parts of the criteria would we need to add for each request? We would like to decide before the Year 3 engagement letter is signed."),
        p("Dana"),
      ),
    ],
    body: [
      p(
        "Ellery & Marsh LLP is performing a SOC 2 Type 2 examination of Quaystone Records, Inc.'s Quaystone Sign system for the year ending December 31, Year 2. You are the engagement senior. Using the exhibits above, map the controls in management's draft description to the Trust Services Criteria, and answer the chief revenue officer's questions.",
      ),
      p(
        "**Part 1.** For each control in column A, select in column B the criterion in the *Trust Services Criteria Excerpt* that the control most directly addresses. " +
          ANY_TIMES,
      ),
      grid("controls", [560, 250], [
        [head("Control in the draft description"), head("Criterion")],
        [
          cell(
            "The audit committee, whose three members are independent of management, meets each quarter with the chief information security officer to oversee the security program and the results of internal control testing.",
          ),
          criterion(
            "CC1.2",
            "Oversight of internal control by a board or committee that is independent of management is COSO's second principle, restated as CC1.2. The control is about governance, not about a particular system activity such as access, monitoring, or change.",
          ),
        ],
        [
          cell(
            "The online help center states Quaystone's security, availability, and confidentiality commitments and explains how customers report outages, suspected security incidents, and complaints.",
          ),
          criterion(
            "CC2.3",
            "Telling customers what Quaystone commits to and how to report failures and complaints is communication with external parties, CC2.3. CC7.2 covers Quaystone's own monitoring of system components for anomalies, not what it tells outsiders.",
          ),
        ],
        [
          cell(
            "An account for a new employee is created only after human resources confirms the hire and the employee's manager approves an access request listing the roles needed.",
          ),
          criterion(
            "CC6.2",
            "Registering and authorizing a user before credentials are issued is CC6.2. CC6.6 is about threats from outside the system's boundaries, such as internet traffic, not about who receives an account.",
          ),
        ],
        [
          cell(
            "Documents are encrypted with TLS 1.2 or higher whenever they are uploaded, downloaded, or sent to signers, and employee laptops block copying files to removable drives.",
          ),
          criterion(
            "CC6.7",
            "Protecting information while it is transmitted, and keeping it from being copied to removable drives, is CC6.7. CC6.6, the neighboring criterion, covers blocking threats at the boundary, such as firewall rules; here the concern is data on the move.",
          ),
        ],
        [
          cell(
            "Changes to the Quaystone Sign application and its infrastructure are tested in a staging environment and approved by a release manager who did not write the change before they are deployed.",
          ),
          criterion(
            "CC8.1",
            "Testing and approving changes to software and infrastructure before they are implemented is change management, CC8.1, one of the supplemental common criteria.",
          ),
        ],
        [
          cell(
            "Each year, the vendor management team obtains Halden Ridge Cloud's SOC 2 Type 2 report, evaluates the exceptions it reports, and records its conclusions in a memo that the chief information officer approves.",
          ),
          criterion(
            "CC9.2",
            "Assessing and managing the risks of a vendor, here by evaluating its SOC report each year, is CC9.2. CC9.1 covers risks from business disruptions, which an entity mitigates through continuity planning and insurance.",
          ),
        ],
        [
          cell(
            "Twice a year, the operations team restores a full copy of the production database from backup into an isolated environment and verifies that the restored data is complete.",
          ),
          criterion(
            "A1.3",
            "A restore test checks that recovery procedures work, which is A1.3, testing recovery plan procedures. A1.2 is about having the backup processes and recovery infrastructure in place; this control tests whether they can actually recover the data.",
          ),
        ],
        [
          cell(
            "When a subscription ends, the operations team runs a script within 60 days that deletes the customer's documents and destroys the encryption keys that protect its backup copies, and attaches the script log to the deletion ticket.",
          ),
          criterion(
            "C1.2",
            "Disposing of confidential information as committed, here deleting a former customer's documents within 60 days, is C1.2. Confidentiality is in scope, so its additional criteria apply alongside the common criteria.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each request in the *Email from Chief Revenue Officer*, select in column B the Trust Services category whose criteria would address it. " +
          ANY_TIMES,
      ),
      grid("requests", [560, 250], [
        [head("Request"), head("Category")],
        [
          cell("1. Audit certificates record every signer, signing time, and IP address completely and accurately, and no signing step is skipped."),
          category(
            "Processing integrity",
            "Whether system processing is complete, valid, accurate, timely, and authorized is processing integrity (PI1.1 to PI1.5). An audit certificate that must capture every signing step accurately is an output of processing, not a matter of who can see the document.",
          ),
        ],
        [
          cell("2. Signers' names, email addresses, and phone numbers are used only to complete the signature and are disposed of as the privacy notice says."),
          category(
            "Privacy",
            "Names, email addresses, and phone numbers of individuals are personal information, and limiting their use and disposing of them as the privacy notice says is privacy (P1 to P8). Confidentiality covers information designated as confidential, such as customers' documents, rather than personal information about individuals.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00042",
    title: "SOC 1, SOC 2, SOC 3, and SOC for Cybersecurity: choosing the report",
    blueprint: "III-A",
    skill: "Application",
    reference: "/isc/soc-engagements/planning-and-performing-soc-engagements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "inquiry-log",
        "Inquiry Log",
        p("**Thornbury Vale LLP**\n**SOC practice: new inquiries, November, Year 2**"),
        table(
          ["No.", "Organization", "What the caller asked for"],
          [
            [
              "1",
              "Marrowind Claims Services, Inc.",
              "Marrowind administers medical claims for 140 self-insured employers and pays the claims from the employers' bank accounts. The employers' external auditors plan to rely on Marrowind's controls over claim payments to reduce control risk in their audits of the employers' financial statements for calendar Year 2. The claims system has run without significant change since Year 0.",
            ],
            [
              "2",
              "Marrowind Claims Services, Inc.",
              "Separately, the employers' information security officers want a detailed report on how Marrowind kept claims data secure and confidential throughout Year 2, including the tests the CPA performed, for their own vendor risk reviews.",
            ],
            [
              "3",
              "Pickering Payroll Tax, Inc.",
              "Pickering began calculating, depositing, and filing payroll taxes for 260 clients on a new system on September 1, Year 2. The clients' auditors want a report on the system and the design of its controls before they begin year-end fieldwork in January, Year 3.",
            ],
            [
              "4",
              "Ventrice Analytics, Inc.",
              "Ventrice hosts a data analytics platform for retailers and finished putting its security controls in place in November, Year 2. Retailers negotiating contracts want a CPA's report on the platform and the design of its security controls by the end of December, Year 2. They understand that the controls have not yet operated for a period.",
            ],
            [
              "5",
              "Cobaltline Storage, Inc.",
              "Cobaltline wants a CPA's report on the security and availability of its online backup service for Year 2 that it can post on its public website for anyone to read.",
            ],
            [
              "6",
              "Hartsell Outdoor Manufacturing Co.",
              "Hartsell makes camping equipment and provides no services to other entities. Its board wants a CPA's report on the company's entity-wide cybersecurity risk management program and controls that it can give to investors, lenders, and analysts.",
            ],
          ],
          { widths: [50, 210, null] },
        ),
      ),
      exhibit(
        "controller-email",
        "Email from Marrowind's Controller",
        fields(
          ["From:", "Luis Ortega, Controller, Marrowind Claims Services, Inc."],
          ["To:", "SOC practice manager, Thornbury Vale LLP"],
          ["Sent:", "November 19, Year 2"],
          ["Subject:", "Who can see the reports?"],
        ),
        p(
          "If we engage you for both reports we discussed (inquiries 1 and 2 in your log), we expect requests for copies from several parties next year. Before we sign, can you tell us which of the reports we could give to each of them?",
        ),
        ol(
          "The CPA firm that audits the financial statements of Delacroix Foods, an employer whose claims we administered throughout Year 2.",
          "A county government that is deciding whether to hire us to administer its employees' claims starting in Year 3.",
          "The state department of insurance, which licenses and examines us as a third-party administrator.",
          "A private equity fund that is considering buying a stake in Marrowind.",
        ),
        p("Our board meets on December 4, Year 2, and I would like to give them an answer. Thank you, Luis"),
      ),
    ],
    body: [
      p(
        "You are a manager in the SOC practice of Thornbury Vale LLP. The firm's *Inquiry Log* lists six organizations that called in November, Year 2, about reports from a CPA on their systems or controls. Marrowind's controller has also asked who may receive the reports Marrowind is considering.",
      ),
      p(
        "**Part 1.** For each inquiry in column A, select in column B the report that best meets the need the caller described. " + ANY_TIMES,
      ),
      grid("reports", [520, 290], [
        [head("Inquiry"), head("Report that best meets the need")],
        [
          cell("1. Marrowind: employers' auditors plan to rely on controls over claim payments for Year 2 audits"),
          report(
            "SOC 1 Type 2",
            "A SOC 1 report addresses controls relevant to user entities' internal control over financial reporting, and claim payments drive the employers' claims expense and liabilities. Auditors who plan to rely on controls to reduce control risk need evidence that the controls operated throughout the period, which only a Type 2 report gives.",
          ),
        ],
        [
          cell("2. Marrowind: security officers want detail on security and confidentiality controls and tests for Year 2"),
          report(
            "SOC 2 Type 2",
            "Security and confidentiality are Trust Services categories, so the report is a SOC 2 report. The security officers want the detailed description and the tests performed throughout Year 2, which a Type 2 report contains and a SOC 3 report leaves out.",
          ),
        ],
        [
          cell("3. Pickering: new system since September 1; clients' auditors want the system and the design of controls before January"),
          report(
            "SOC 1 Type 1",
            "Payroll taxes affect the clients' financial statements, so the report is a SOC 1 report. A system that began on September 1 has no period of operation to report on by January, and the auditors asked only for the system and the design of its controls, which a Type 1 report covers as of a date.",
          ),
        ],
        [
          cell("4. Ventrice: retailers want the platform and the design of security controls by December"),
          report(
            "SOC 2 Type 1",
            "Security controls over a hosted platform are a SOC 2 subject. The controls were only just put in place, so a report on operating effectiveness over a period is not possible by December; a Type 1 report covers the description and the suitability of design as of a date.",
          ),
        ],
        [
          cell("5. Cobaltline: a report on security and availability to post on its website for anyone"),
          report(
            "SOC 3",
            "A SOC 3 report addresses the same Trust Services categories as a SOC 2 report but without the detailed description and tests, so it is a general-use report that can be posted for anyone. SOC 2 reports are restricted to specified parties.",
          ),
        ],
        [
          cell("6. Hartsell: a report on its entity-wide cybersecurity risk management program for investors, lenders, and analysts"),
          report(
            "SOC for Cybersecurity",
            "A SOC for Cybersecurity examination covers an entity's whole cybersecurity risk management program, for any kind of entity, and its report is for general use. Hartsell provides no services to user entities, so neither a SOC 1 nor a SOC 2 report fits, and a SOC 3 report addresses a service system rather than an entity-wide program.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Assume that Marrowind obtains the reports that meet the needs in inquiries 1 and 2. For each party in the *Email from Marrowind's Controller*, select in column B the report or reports that the party may receive under the reports' restrictions on use. " +
          ANY_TIMES,
      ),
      grid("recipients", [520, 290], [
        [head("Party"), head("May receive")],
        [
          cell("1. The CPA firm that audits Delacroix Foods, a user entity throughout Year 2"),
          recipient(
            "Both reports",
            "A SOC 1 report is restricted to the service organization's management, its user entities during the period, and the auditors of those user entities' financial statements. A SOC 2 report's specified parties include practitioners providing services to user entities. Delacroix's auditor fits both.",
          ),
        ],
        [
          cell("2. A county deciding whether to hire Marrowind for Year 3"),
          recipient(
            "The SOC 2 Type 2 report only",
            "The county is a prospective user entity. The SOC 2 report's specified parties include prospective user entities and business partners; the SOC 1 report's do not, since it is meant for user entities and their auditors assessing the risks of material misstatement.",
          ),
        ],
        [
          cell("3. The state department of insurance that regulates Marrowind"),
          recipient(
            "The SOC 2 Type 2 report only",
            "Regulators with sufficient knowledge of the system are among the specified parties of a SOC 2 report. A SOC 1 report is restricted to management, user entities, and their auditors, so a regulator is not a specified party.",
          ),
        ],
        [
          cell("4. A private equity fund considering an investment in Marrowind"),
          recipient(
            "Neither report",
            "Both reports are restricted-use, and investors are not among the specified parties of either. Readers without a connection to the system, such as investors, are who a general-use SOC 3 report is for.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00043",
    title: "Subservice organizations: inclusive and carve-out methods and CSOCs",
    blueprint: "III-A",
    skill: "Application",
    reference: "/isc/soc-engagements/planning-and-performing-soc-engagements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "vendors",
        "Vendor Summary",
        p("**Tidewell Payroll Services, Inc.**\n**Vendors relevant to the SOC 2 examination, year ending December 31, Year 2**"),
        table(
          ["Vendor", "Services and notes"],
          [
            [
              "Ormond Cloud Services",
              "Infrastructure as a service: the virtual servers, storage, and network on which Tidewell's payroll platform and its databases run. Under Ormond's shared responsibility model, Ormond secures its data centers, hardware, network, and virtualization layer; Tidewell configures and patches the operating systems, databases, and applications on its virtual servers and manages who can reach them. Ormond does not take part in customers' examinations and provides its own SOC 2 Type 2 report. Management presents Ormond by the carve-out method.",
            ],
            [
              "Tidewell Security Operations, LLC",
              "An affiliate owned by Tidewell's parent company. It monitors Tidewell's security alerts every night and weekend and escalates incidents to Tidewell's on-call engineer. It has agreed to be tested and to give a written assertion. Management presents it by the inclusive method.",
            ],
            [
              "Fennick Code Studio",
              "Contract developers who write some features of the payroll platform. Fennick has no access to production. Every change it writes goes through Tidewell's own code review, testing, and approval by a Tidewell engineer before Tidewell deploys it.",
            ],
            [
              "Saltmeadow Cleaning Co.",
              "Cleans Tidewell's headquarters offices at night. No servers, network equipment, or customer records are kept at headquarters.",
            ],
          ],
          { widths: [190, null] },
        ),
        p("Tidewell processes payroll for 820 employers. Its SOC 2 Type 2 examination by Ashby Mertz LLP covers security and availability."),
      ),
      exhibit(
        "draft-controls",
        "Draft Description Excerpt",
        p("**Tidewell Payroll Services, Inc.**\n**Section III, controls and related responsibilities (draft)**"),
        ol(
          "Physical access to the data centers that house the servers running the payroll platform is restricted to authorized personnel by badge readers and guards.",
          "Operating systems on the platform's virtual servers are patched within 14 days after a critical patch is released.",
          "Each year, Tidewell's IT director reads Ormond's SOC 2 Type 2 report, evaluates each exception for its effect on Tidewell, and records the review in a memo that the chief financial officer approves.",
          "Security alerts rated critical that arise at night or on weekends are triaged and escalated to Tidewell's on-call engineer within 30 minutes.",
          "Each employer's payroll administrator removes portal access for the employer's own staff who leave or change jobs.",
        ),
      ),
      exhibit(
        "cfo-email",
        "Email from Tidewell's CFO",
        fields(
          ["From:", "Renata Sorensen, Chief Financial Officer, Tidewell Payroll Services, Inc."],
          ["To:", "Engagement partner, Ashby Mertz LLP"],
          ["Sent:", "November 18, Year 2"],
          ["Subject:", "Security Operations"],
        ),
        p(
          "Your team tells me it found several overnight alerts that Tidewell Security Operations escalated late. Nothing else about our arrangement with the affiliate has changed, but I would rather not have its problems in our report. Please switch it to the carve-out method, like Ormond, so its controls are out of scope. We can list its escalation as a complementary subservice organization control.",
        ),
        p("Renata"),
      ),
    ],
    body: [
      p(
        "Ashby Mertz LLP is performing a SOC 2 Type 2 examination of Tidewell Payroll Services, Inc.'s payroll platform for the year ending December 31, Year 2, covering security and availability. You are the engagement senior. Using the exhibits above, complete the three parts below.",
      ),
      p(
        "**Part 1.** For each vendor in column A, select in column B whether it is a subservice organization of Tidewell for this examination, and why. " +
          ANY_TIMES,
      ),
      grid("vendor-status", [250, 560], [
        [head("Vendor"), head("Subservice organization?")],
        [
          cell("Ormond Cloud Services"),
          vendorStatus(
            "Yes: its services are part of the system, and its controls are needed with Tidewell's to meet the commitments",
            "The platform and its data run on Ormond's infrastructure, and Ormond's physical and environmental controls are needed, with Tidewell's, to meet the security and availability commitments. That it is carved out changes how it is presented, not whether it is a subservice organization.",
          ),
        ],
        [
          cell("Tidewell Security Operations, LLC"),
          vendorStatus(
            "Yes: its services are part of the system, and its controls are needed with Tidewell's to meet the commitments",
            "Overnight and weekend monitoring and escalation are part of how the system detects and responds to security events, and Tidewell relies on the affiliate's controls to do it. Being an affiliate does not keep it from being a subservice organization; it is why the inclusive method is practical.",
          ),
        ],
        [
          cell("Fennick Code Studio"),
          vendorStatus(
            "No: Tidewell's own controls over its work meet the commitments without relying on its controls",
            "Every change Fennick writes passes through Tidewell's own review, testing, and approval before deployment, and Fennick cannot reach production. Tidewell's controls over Fennick's output are enough by themselves, so Fennick's controls are not necessary to meet the commitments.",
          ),
        ],
        [
          cell("Saltmeadow Cleaning Co."),
          vendorStatus(
            "No: its services are not part of the system that Tidewell provides to user entities",
            "Cleaning offices that hold no servers, network equipment, or customer records has nothing to do with the payroll system, so Saltmeadow is an ordinary vendor outside the system.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each control or responsibility in the *Draft Description Excerpt*, select in column B how it is treated in the description and the examination. " +
          ANY_TIMES,
      ),
      grid("treatment", [470, 340], [
        [head("Draft description item"), head("Treatment")],
        [
          cell("1. Physical access to the data centers is restricted by badge readers and guards"),
          treatment(
            "Complementary subservice organization control: listed, not tested",
            "Ormond operates the data centers, and under the carve-out method the description lists the controls Tidewell assumes Ormond performs (CSOCs) without describing or testing them. Users look to Ormond's own SOC report for assurance on them.",
          ),
        ],
        [
          cell("2. Operating systems on the virtual servers are patched within 14 days"),
          treatment(
            "Tidewell's own control: described and tested",
            "Under infrastructure as a service, the customer patches the operating systems on its virtual servers. The patching is Tidewell's control, even though it is performed on Ormond's infrastructure, so it is described and tested like Tidewell's other controls.",
          ),
        ],
        [
          cell("3. The IT director's annual review of Ormond's SOC 2 Type 2 report"),
          treatment(
            "Tidewell's own control: described and tested",
            "Monitoring a carved-out subservice organization is the service organization's own control. The service auditor does not test Ormond's controls, but it does test Tidewell's monitoring of Ormond.",
          ),
        ],
        [
          cell("4. Critical alerts at night and on weekends are triaged and escalated within 30 minutes"),
          treatment(
            "Affiliate's control: described and tested under the inclusive method",
            "The affiliate performs this control, and under the inclusive method its relevant controls are part of the description, its management gives a written assertion, and the service auditor tests its controls along with Tidewell's.",
          ),
        ],
        [
          cell("5. Employers' payroll administrators remove portal access for their own staff who leave"),
          treatment(
            "Complementary user entity control: listed, not tested",
            "Tidewell's access controls assume each employer manages its own users in the portal. The control operates at user entities, so it is listed as a CUEC and not tested, and the opinion is conditioned on user entities performing it.",
          ),
        ],
      ]),
      p("**Part 3.** Read the *Email from Tidewell's CFO*. Select the response that Ashby Mertz LLP should give to the CFO's request."),
      grid("switch", [470, 340], [
        [head("Request"), head("Response")],
        [
          cell("Present Tidewell Security Operations by the carve-out method instead of the inclusive method"),
          pick(
            [
              "Agree, because management may choose the method for each subservice organization at any point",
              "Agree, and remove the late escalations from the results, since the affiliate's controls would no longer be tested",
              "Decline, because a change requested to keep deviations out of the report has no reasonable justification",
              "Decline, because an affiliate must always be presented by the inclusive method",
            ],
            "Decline, because a change requested to keep deviations out of the report has no reasonable justification",
            "Management chooses the method at the outset, but once the engagement is under way the service auditor agrees to a change only with a reasonable justification, such as a change in circumstances affecting users' needs. Nothing about the arrangement changed; the request is meant to keep deviations out of the report, which is not a reasonable justification. No rule requires affiliates to be included.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00044",
    title: "Complementary user entity controls: identifying them in a description",
    blueprint: "III-A",
    skill: "Application",
    reference: "/isc/soc-engagements/the-system-description",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "overview",
        "System Overview",
        p("**Pellmore Payables, Inc.**\n**Draft description of the vendor payment system, Section III (excerpt)**"),
        p(
          "Pellmore pays vendor invoices on behalf of 530 user entities, mostly distributors and manufacturers. Each user entity exports the invoices it wants paid from its own accounting system and sends them to Pellmore through an authenticated file transfer. Pellmore does not have access to user entities' accounting systems or to their approval records.",
        ),
        p(
          "Pellmore keeps a vendor master file for each user entity, adds or changes vendors at the user entity's request, and pays invoices by ACH from the user entity's bank account on the user entity's payment schedule. Each week it posts a payment register to the user entity's portal page. Pellmore's servers are hosted by Westvane Hosting, which management presents by the carve-out method.",
        ),
        p("**Control objectives**"),
        ol(
          "Controls provide reasonable assurance that invoices are paid only when authorized by the user entity.",
          "Controls provide reasonable assurance that additions and changes to vendor master data, including bank accounts, are authorized and recorded accurately.",
          "Controls provide reasonable assurance that payments are processed completely and accurately and reported to user entities.",
          "Controls provide reasonable assurance that logical access to programs and data, including the release of payment runs, is restricted to authorized individuals.",
        ),
      ),
      exhibit(
        "user-auditor-email",
        "Email from a User Auditor",
        fields(
          ["From:", "Audit senior, Brennan Haight LLP"],
          ["To:", "Engagement senior, Corrigan Dale LLP"],
          ["Sent:", "January 22, Year 3"],
          ["Subject:", "Ashwick Supply Co. and Pellmore's SOC 1 report"],
        ),
        p(
          "We audit Ashwick Supply Co., which has used Pellmore for vendor payments since Year 0, and we plan to use Pellmore's SOC 1 Type 2 report for Year 2. In our walkthrough, Ashwick's accounts payable clerk told us she files the weekly payment register from Pellmore without comparing it to anything. Ashwick's controller confirmed that no one reconciles it. Is that something your report will deal with?",
        ),
      ),
      exhibit(
        "cfo-note",
        "Note from Pellmore's CFO",
        fields(
          ["From:", "Chief Financial Officer, Pellmore Payables, Inc."],
          ["To:", "Engagement senior, Corrigan Dale LLP"],
          ["Sent:", "January 15, Year 3"],
          ["Subject:", "Draft description"],
        ),
        p(
          "Can we take out the statement that our customers approve each invoice before sending it to us? Approving invoices is our customers' job, not ours, and the statement makes it look as if our controls over payments are incomplete.",
        ),
      ),
    ],
    body: [
      p(
        "Corrigan Dale LLP is performing a SOC 1 Type 2 examination of Pellmore Payables, Inc.'s vendor payment system for the year ended December 31, Year 2. You are the engagement senior reviewing the section of management's draft description that lists controls and related responsibilities. The exhibits above give the system overview and control objectives, an email from the auditor of one of Pellmore's user entities, and a note from Pellmore's chief financial officer.",
      ),
      p(
        "**Part 1.** For each statement in the draft description in column A, select in column B how it should be presented in the description. " +
          ANY_TIMES,
      ),
      grid("statements", [530, 280], [
        [head("Statement in the draft description"), head("Presentation")],
        [
          cell(
            "1. User entities approve each invoice in their own accounting systems before sending it to Pellmore. Pellmore pays the invoices it receives through the authenticated file transfer and does not check whether they were approved.",
          ),
          responsibility(
            "Complementary user entity control",
            "The objective that invoices are paid only when authorized depends on an approval that happens at the user entity, which Pellmore's design assumes and does not check. A control that the system's design assumes user entities perform, and that is necessary to achieve a control objective, is a CUEC.",
          ),
        ],
        [
          cell("2. The platform rejects any invoice whose vendor is not on the user entity's vendor master file and sends the user entity a rejection notice."),
          responsibility(
            "Pellmore control, tested by the service auditor",
            "Pellmore's platform performs this automated check, so it is one of Pellmore's own controls, described and tested in the examination.",
          ),
        ],
        [
          cell(
            "3. A Pellmore payment specialist confirms each request to change a vendor's bank account by calling the vendor at the phone number already on file before the change is entered.",
          ),
          responsibility(
            "Pellmore control, tested by the service auditor",
            "The call-back is performed by Pellmore's staff and addresses the vendor master objective, so it is Pellmore's own control and is tested.",
          ),
        ],
        [
          cell(
            "4. User entities name in writing the employees who may release payment runs and notify Pellmore within one business day when one of them leaves.",
          ),
          responsibility(
            "Complementary user entity control",
            "Pellmore can restrict the release of payment runs to authorized individuals only if each user entity tells it who is authorized and when someone leaves. The access objective depends on that control at the user entity, so it is a CUEC.",
          ),
        ],
        [
          cell("5. Westvane Hosting restricts physical access to the data center that houses Pellmore's servers to authorized personnel."),
          responsibility(
            "Complementary subservice organization control",
            "Westvane is a subservice organization presented by the carve-out method, so the controls Pellmore assumes Westvane performs are listed as CSOCs and are not tested. A CSOC works like a CUEC one level over, at the vendor rather than at the customer.",
          ),
        ],
        [
          cell(
            "6. User entities compare the weekly payment register that Pellmore posts with their accounts payable and cash disbursement records and report differences to Pellmore within five business days.",
          ),
          responsibility(
            "Complementary user entity control",
            "Reconciling the payment register to the user entity's own records is a review of Pellmore's output that the system assumes user entities perform, and the objective on complete and accurate payments depends on it. It is a CUEC.",
          ),
        ],
        [
          cell("7. User entities pay Pellmore's monthly service fee within 30 days after the invoice date."),
          responsibility(
            "Not a control needed to achieve the control objectives",
            "Paying Pellmore's fee is a term of the commercial relationship. No control objective about authorized, accurate, or restricted payments depends on it, so it is not a CUEC and does not belong in the list.",
          ),
        ],
      ]),
      p("**Part 2.** For each matter in column A, select in column B the best conclusion."),
      grid("effects", [330, 480], [
        [head("Matter"), head("Conclusion")],
        [
          cell("How Corrigan Dale's report addresses the statements you classified as complementary user entity controls"),
          pick(
            [
              "It states that they were not evaluated and that the objectives can be achieved only if user entities apply them, and it conditions the opinion on them",
              "It reports the results of tests of them performed at a sample of user entities, along with the tests of Pellmore's own controls",
              "It qualifies the opinion on the related control objectives, because those objectives depend on controls performed outside Pellmore",
              "It does not mention them, because they appear only in management's description and not in the service auditor's report",
            ],
            "It states that they were not evaluated and that the objectives can be achieved only if user entities apply them, and it conditions the opinion on them",
            "CUECs appear in the description, the service auditor's report says they were not evaluated and that the objectives depend on them, and the opinion is conditioned on user entities applying them. Their existence does not modify the opinion; nearly every SOC report has them.",
          ),
        ],
        [
          cell("What the *Email from a User Auditor* means for Ashwick Supply Co."),
          pick(
            [
              "Corrigan Dale should report an exception for Ashwick in its results of tests of Pellmore's payment controls",
              "Corrigan Dale must qualify its opinion on the objective for complete and accurate payment processing",
              "The payment processing objective may not be achieved for Ashwick, and its auditor considers that gap in assessing control risk",
              "Nothing, since Pellmore's own controls over payment processing were tested and found to operate effectively",
            ],
            "The payment processing objective may not be achieved for Ashwick, and its auditor considers that gap in assessing control risk",
            "A skipped CUEC is not a deviation in Pellmore's controls, so it affects neither Pellmore's results nor its opinion. Its effect falls on the user entity: without the reconciliation, Pellmore's controls alone may not achieve the objective for Ashwick, so Ashwick's auditor must take that into account before relying on them.",
          ),
        ],
        [
          cell("Response to the CFO's proposal in the *Note from Pellmore's CFO*"),
          pick(
            [
              "Agree, because controls at user entities are the user entities' responsibility and do not belong in Pellmore's description",
              "Agree, provided each user entity's contract with Pellmore already requires it to approve its invoices before sending them",
              "Disagree, because the authorization objective cannot be achieved without that control, so leaving it out misstates the description",
              "Disagree, because removing it would require Corrigan Dale to test invoice approval at each of the 530 user entities instead",
            ],
            "Disagree, because the authorization objective cannot be achieved without that control, so leaving it out misstates the description",
            "A fairly presented SOC 1 description includes the CUECs the design assumes, so users know what is expected of them. Invoice approval is necessary for the authorization objective, and dropping it would omit necessary information, whatever the contract says. The service auditor would not test it in either case.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00045",
    title: "Type 1 and Type 2 reports: periods, tests, and coverage",
    blueprint: "III-A",
    skill: "Application",
    reference: "/isc/soc-engagements/planning-and-performing-soc-engagements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "reporting-plan",
        "Memo on SOC 1 Reporting Plan",
        fields(
          ["To:", "Employer clients"],
          ["From:", "Hollis Brandt, Chief Financial Officer, Ostrander Benefit Systems, Inc."],
          ["Date:", "May 2, Year 1"],
          ["Subject:", "SOC 1 reports on the Keel platform"],
        ),
        ul(
          "On April 1, Year 1, we moved premium billing, collection, and remittance for all 310 employer clients from our old system to the Keel platform. The old system's last SOC 1 Type 2 report covered calendar Year 0.",
          "Garrow Linwood LLP will issue a SOC 1 Type 1 report on Keel as of June 30, Year 1.",
          "Garrow Linwood will then examine Keel for the nine months from July 1, Year 1, to March 31, Year 2, the end of our fiscal year, and issue a SOC 1 Type 2 report. After that, each Type 2 report will cover our fiscal year ending March 31.",
          "On November 15, Year 1, we will replace the manual review of employer-requested changes to premium rates with an automated workflow in Keel that requires a second analyst to approve each change.",
        ),
      ),
      exhibit(
        "timeline",
        "Engagement Timeline",
        p("**Garrow Linwood LLP**\n**Ostrander Benefit Systems, Inc.: key dates for the two SOC 1 reports**"),
        table(
          ["Step", "Type 1 report", "Type 2 report"],
          [
            ["As-of date or period", "June 30, Year 1", "July 1, Year 1, to March 31, Year 2"],
            ["Service auditor's procedures completed", "July 22, Year 1", "April 25, Year 2"],
            ["Management's final description and signed assertion received", "August 12, Year 1", "May 9, Year 2"],
            ["Service auditor's report signed and dated", "August 12, Year 1", "May 9, Year 2"],
            ["Report delivered to Ostrander", "August 15, Year 1", "May 12, Year 2"],
          ],
          { widths: [null, 190, 230] },
        ),
      ),
      exhibit(
        "auditor-email",
        "Email from a User Auditor",
        fields(
          ["From:", "Audit senior, Whitcombe Vance LLP"],
          ["To:", "Engagement manager, Garrow Linwood LLP"],
          ["Sent:", "September 3, Year 1"],
          ["Subject:", "Calder Mills Co."],
        ),
        p(
          "We audit Calder Mills Co., one of Ostrander's employer clients, whose fiscal year ends December 31, Year 1. We would like to rely on Ostrander's controls over premium billing and remittance in assessing control risk for benefit expense and the related liabilities. What will each of your reports on Keel give us for that purpose?",
        ),
      ),
    ],
    body: [
      p(
        "Garrow Linwood LLP is the service auditor for Ostrander Benefit Systems, Inc., which bills, collects, and remits employee benefit premiums for employers. You are preparing a summary of what each of the two SOC 1 reports on Ostrander's Keel platform will cover, to answer questions from Ostrander's clients and their auditors. The reporting plan, the key dates, and a user auditor's question are in the exhibits above.",
      ),
      p(
        "For each matter in column A, select in column B the answer for the Type 1 report and in column C the answer for the Type 2 report. Each row has its own list of options. An option may be selected once, more than once, or not at all.",
      ),
      grid("types", [290, 260, 260], [
        [head("Matter"), head("Type 1 report as of June 30, Year 1"), head("Type 2 report for July 1, Year 1, to March 31, Year 2")],
        [
          cell("1. The date as of which, or the period throughout which, the description presents the Keel system"),
          asOf(
            "As of June 30, Year 1",
            "A Type 1 report speaks as of a date: the description presents the system as designed and implemented on June 30, Year 1. The three months since go-live are not a period the report covers.",
          ),
          asOf(
            "Throughout July 1, Year 1, to March 31, Year 2",
            "A Type 2 report covers a period, and the description presents the system as designed and implemented throughout it: the nine months from July 1, Year 1, to March 31, Year 2.",
          ),
        ],
        [
          cell("2. What the service auditor's opinion on the controls addresses"),
          opinionCovers(
            "Suitability of design only",
            "A Type 1 opinion covers the description and whether the controls were suitably designed as of the date. The report states that no procedures were performed on operating effectiveness and expresses no opinion on it.",
          ),
          opinionCovers(
            "Suitability of design and operating effectiveness",
            "A Type 2 opinion adds operating effectiveness throughout the period to the description and the suitability of design, supported by tests of controls across the nine months.",
          ),
        ],
        [
          cell("3. The November 15, Year 1, replacement of the manual review of premium rate changes"),
          rateChange(
            "Not covered, because the change took place after the report's date",
            "The Type 1 report presents the system as designed and implemented on June 30, Year 1, and was delivered on August 15, Year 1. A change made in November is outside what it covers, and a control that was only planned on June 30 cannot be described as part of the system on that date.",
          ),
          rateChange(
            "Described with its date and the controls before and after it, and both are tested",
            "A Type 2 description includes relevant changes during the period. The manual review operated from July 1 to November 15 and the workflow afterward, so the description gives the date and both controls, and the service auditor tests the superseded manual review as well as the workflow, since both bore on the objective during the period.",
          ),
        ],
        [
          cell("4. The date of management's written representation letter"),
          letterDate(
            "August 12, Year 1",
            "Written representations are dated as of the date of the service auditor's report, August 12, Year 1, not the as-of date (June 30), the date procedures ended (July 22), or the delivery date (August 15).",
          ),
          letterDate(
            "May 9, Year 2",
            "The letter carries the date of the service auditor's report, May 9, Year 2, the date on which management's final description and assertion were in hand and the report was signed. The end of the period (March 31) and the delivery date (May 12) are not the report date.",
          ),
        ],
        [
          cell("5. What the report gives Calder Mills' auditor for its audit of the year ended December 31, Year 1"),
          userAuditor(
            "An understanding of the controls and their design, but no evidence that they operated effectively",
            "A Type 1 report helps a user auditor understand the controls and their design, but it contains no tests of operating effectiveness, so it cannot support an assessment of control risk below the maximum on its own.",
          ),
          userAuditor(
            "Evidence of operating effectiveness for July 1 to December 31, Year 1; the auditor considers what other evidence it needs for January to June",
            "The Type 2 period overlaps Calder Mills' year for six months, July through December, Year 1. For January to March (the old system, last reported on for Year 0) and April to June (Keel, covered only by the Type 1 report), the report gives no evidence of operating effectiveness, so the user auditor decides what else it needs.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00046",
    title: "Testing controls in a SOC 2 engagement: sample sizes and deviations",
    blueprint: "III-B",
    skill: "Application",
    reference: "/isc/soc-engagements/evaluating-soc-2-controls",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "methodology",
        "Sampling Methodology",
        p("**Ashcombe & Pryor LLP**\n**SOC examinations: tests of operating effectiveness**"),
        p("Samples are planned on the expectation of no deviations and are selected from the whole period."),
        p("**Table 1. Controls performed on a schedule**"),
        table(
          ["How often the control operates", "Items to test"],
          [
            ["Annually", "1"],
            ["Quarterly", "2"],
            ["Monthly", "2"],
            ["Weekly", "5"],
            ["Daily", "25"],
            ["Many times a day", "25"],
          ],
          { widths: [300, 140], align: ["left", "right"] },
        ),
        p("**Table 2. Controls performed each time an event occurs, such as a new user or a change**"),
        table(
          ["Events in the period", "Items to test"],
          [
            ["1 to 5", "All"],
            ["6 to 50", "10"],
            ["51 to 250", "20"],
            ["More than 250", "25"],
          ],
          { widths: [300, 140], align: ["left", "right"] },
        ),
        p(
          "**Automated controls.** Test each condition the control is designed to handle once, provided that the general IT controls over changes to the control and over access to its settings operated effectively throughout the period.",
        ),
        p(
          "**Deviations.** Investigate the nature and cause of every deviation. If a sample of 20 or 25 items contains 1 deviation with an isolated cause, test 15 more items; the control is supported only if they contain no deviations. Any deviation in a sample of 10 or fewer items, or 2 or more deviations in any sample, means that the control did not operate effectively.",
        ),
        p(
          "**Results.** Report every deviation in the results of tests, stating the number of items tested and the number and nature of the deviations, factually and in the service auditor's own words.",
        ),
      ),
      exhibit(
        "untested",
        "Controls Not Yet Tested",
        p("**Wrenfield Data Services, Inc.**\n**SOC 2 Type 2 examination, year ending December 31, Year 2**"),
        table(
          ["Ref.", "Control", "Criterion", "Frequency and population"],
          [
            ["W-1", "The security analyst on duty reviews the security monitoring dashboard and records the review in the shift log.", "CC7.2", "Every day, including weekends: 365 days"],
            ["W-2", "The infrastructure manager reviews and signs a report of all privileged account activity.", "CC6.1", "Weekly: 52 reports"],
            ["W-3", "The security manager reviews each external vulnerability scan and opens tickets for findings rated high or critical.", "CC7.1", "Monthly: 12 scans"],
            ["W-4", "The identity provider rejects passwords shorter than 14 characters and locks an account after 5 failed sign-in attempts.", "CC6.1", "Automated; settings not changed during the period"],
            ["W-5", "A manager approves each new user's access request before the account is created.", "CC6.2", "Each new user: 38 in the period"],
          ],
          { widths: [60, null, 90, 220] },
        ),
      ),
      exhibit(
        "results",
        "Test Results to Date",
        p("**Wrenfield Data Services, Inc.**\n**Results of tests completed through February 6, Year 3**"),
        p(
          "General IT controls: the tests of change management (CC8.1) and of administrative access to the identity provider's settings (CC6.1) are complete, with no exceptions noted for the period.",
        ),
        table(
          ["Ref.", "Control", "Items tested", "Deviations and follow-up"],
          [
            [
              "W-6",
              "The operations team reviews each day's backup job results and opens a ticket for any failure (A1.2).",
              "25 days, then 15 more",
              "March 14, Year 2: no evidence of review. The assigned analyst was on leave, and no alternate had been named for that day. The leave calendar showed no other day without a named alternate. The 15 additional days had no deviations.",
            ],
            [
              "W-7",
              "The database administrator reviews user access to the production database each quarter, and the security manager approves the review (CC6.3).",
              "2 quarters (the second and the fourth)",
              "No review was performed for the second quarter (April 1 to June 30, Year 2). The database administrator said it was overlooked during a staff change.",
            ],
            [
              "W-8",
              "The on-call engineer triages each critical security alert within 1 hour (CC7.3).",
              "25 of 410 critical alerts",
              "One alert on August 9, Year 2, was triaged after 3 hours because the on-call engineer's phone had failed overnight. No other phone failures were recorded during the period. No further items have been tested.",
            ],
          ],
          { widths: [60, null, 150, 300] },
        ),
      ),
    ],
    body: [
      p(
        "Ashcombe & Pryor LLP is performing a SOC 2 Type 2 examination of Wrenfield Data Services, Inc.'s managed file transfer system for the year ending December 31, Year 2, covering security and availability. You are the engagement senior. The firm's *Sampling Methodology*, the controls still to be tested, and the results of tests completed so far are in the exhibits above.",
      ),
      p(
        "**Part 1.** For each control in the *Controls Not Yet Tested* exhibit, enter in column C the number of items the firm's methodology calls for. Enter whole numbers. For an automated control, enter the number of tests of one that are needed.",
      ),
      grid("sample-sizes", [90, 520, 200], [
        [head("Ref."), head("Control"), head("Items to test")],
        [
          cell("W-1"),
          cell("Daily review of the security monitoring dashboard (365 days)"),
          num(
            25,
            "A control performed every day falls in the daily row of Table 1: 25 items. Frequency sets the sample, so the 365 days in the population do not change it.",
          ),
        ],
        [
          cell("W-2"),
          cell("Weekly review of privileged account activity (52 reports)"),
          num(5, "A weekly control calls for 5 of its 52 reports under Table 1."),
        ],
        [
          cell("W-3"),
          cell("Monthly review of external vulnerability scans (12 scans)"),
          num(
            2,
            "A monthly control calls for 2 of the 12 scans under Table 1. A sample that small cannot absorb a deviation, so one missed review would mean the control did not operate effectively.",
          ),
        ],
        [
          cell("W-4"),
          cell("Automated password length and account lockout settings"),
          num(
            2,
            "An automated control is tested once for each condition it handles: one 13-character password to show it is rejected, and one series of 5 failed sign-ins to show the account locks, 2 tests in all. A test of one suffices because the change and access controls over the identity provider operated effectively all period, per the *Test Results to Date*.",
          ),
        ],
        [
          cell("W-5"),
          cell("Manager approval of each new user's access request (38 new users)"),
          num(
            10,
            "Approval happens each time an event occurs, so Table 2 applies, not Table 1. A population of 38 new users falls in the 6 to 50 band: 10 items.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each control in the *Test Results to Date* exhibit, select in column B the conclusion that the methodology supports and, where testing is complete, select in column C the result to report in Section IV of the SOC 2 report. " +
          ANY_TIMES,
      ),
      grid("evaluation", [90, 270, 450], [
        [head("Ref."), head("Conclusion"), head("Result to report")],
        [
          cell("W-6"),
          conclusion(
            "Operated effectively",
            "One deviation in a sample of 25 with an isolated cause (an analyst on leave with no alternate, on a single day) calls for 15 more items. They had no deviations, so the control is supported, with 1 deviation in 40 items.",
          ),
          pick(
            [
              "No exceptions noted.",
              "Exception noted. For 1 of the 40 days sampled, there was no evidence that the backup job results were reviewed.",
              "Exception noted. For 1 of the 25 days sampled, there was no evidence of review; management has since named an alternate for each day.",
              "Minor exception noted. The deviation was isolated and not significant.",
            ],
            "Exception noted. For 1 of the 40 days sampled, there was no evidence that the backup job results were reviewed.",
            "Every deviation is reported, even when the control is judged effective, with the number of items tested (all 40 days) and the number and nature of the deviations. Words like minor or not significant are conclusions rather than facts, and management's corrective action is its own statement, which belongs in other information.",
          ),
        ],
        [
          cell("W-7"),
          conclusion(
            "Did not operate effectively",
            "The quarterly control was tested with a sample of 2, and the methodology treats any deviation in a sample of 10 or fewer items as a failure of the control. A sample that small cannot absorb a missed review.",
          ),
          pick(
            [
              "No exceptions noted for the fourth quarter, which was the only review performed.",
              "Exception noted. For 1 of the 2 quarters sampled (April 1 to June 30, Year 2), the access review was not performed.",
              "Exception noted. For 1 of the 4 quarters in the period, the access review was not performed.",
              "Exception noted. The second-quarter review was missed during a staff change, and the process has since been corrected.",
            ],
            "Exception noted. For 1 of the 2 quarters sampled (April 1 to June 30, Year 2), the access review was not performed.",
            "The result states the number of items actually tested (2 quarters, not the 4 in the period) and the nature of the deviation, factually. A claim that the process has been corrected is management's statement and does not belong in the results.",
          ),
        ],
        [
          cell("W-8"),
          conclusion(
            "Test 15 more items before concluding",
            "One deviation in a sample of 25 with an isolated cause (a phone failure, with no other failures recorded) calls for 15 more alerts. Until they are tested, the methodology does not support a conclusion either way.",
          ),
          cell("Not yet determined: testing is not complete"),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00047",
    title: "Evaluating deviations and their effect on the service auditor's opinion",
    blueprint: "III-B",
    skill: "Application",
    reference: "/isc/soc-engagements/soc-2-control-cases",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "engagement",
        "Engagement Summary",
        p("**Mallory Keane LLP**\n**Thistledown Health Exchange, Inc.: SOC 2 Type 2 examination, year ended September 30, Year 2**"),
        ul(
          "Thistledown routes claims and payment files between 2,600 medical practices and 45 insurers. The examination covers security and confidentiality.",
          "Coldharbor Cloud hosts the system and is presented by the carve-out method. Restricting physical access to Coldharbor's data centers (CC6.4) is listed as a complementary subservice organization control. Thistledown's infrastructure director reviews Coldharbor's SOC 2 Type 2 report each year.",
          "Principal commitments include: all remote administrative access to production requires multifactor authentication; access is granted only on an approved request; production changes are approved by a second engineer before deployment; and a customer's data is deleted within 90 days after its contract ends unless it is under legal hold.",
        ),
        p(
          "**Methodology.** Samples of 25 are planned on the expectation of no deviations. One deviation with an isolated cause calls for 15 more items, and the control is supported if they contain none. Two or more deviations, or a systematic cause, mean that the control did not operate effectively, and the team then determines whether any other tested control meets the criterion.",
        ),
      ),
      exhibit(
        "findings",
        "Summary of Findings",
        table(
          ["No.", "Criterion and control as described", "What the engagement team found"],
          [
            [
              "F1",
              "CC6.2. A manager approves each new user's access request before the account is created.",
              "25 of 190 new users tested: 1 account was created without an approved request, by an administrator acting on a verbal request during a weekend outage. 15 more new users tested: no deviations. A review of the outage weekend found no other accounts created.",
            ],
            [
              "F2",
              "CC8.1. The code repository blocks deployment of any change that a second engineer has not approved.",
              "25 of 640 changes tested: 4 were deployed without a second approval, all between May 3 and June 14, Year 2. A lead engineer turned off the approval requirement during a repository migration and did not turn it back on until June 14. All 71 changes deployed in that window lacked a second approval. No other control reviews deployed changes.",
            ],
            [
              "F3",
              "CC6.1. Employees reach production through the VPN, which requires multifactor authentication. Contract database administrators, who work off site, reach production remotely through a separate jump server, which requires a password.",
              "Inspection of the VPN and jump server settings, and a test of one sign-in through each, confirmed that both work as described. The 12 contract database administrators had administrative access to production all year. No other control requires a second factor for them.",
            ],
            [
              "F4",
              "CC6.4. Physical access to the data centers is restricted to authorized personnel (Coldharbor Cloud).",
              "Coldharbor's SOC 2 Type 2 report states that its quarterly review of badge access was not performed for one quarter at one data center. Thistledown's infrastructure director identified the exception in the annual review and followed up with Coldharbor. The team tested that review: no exceptions.",
            ],
            [
              "F5",
              "C1.2. A customer's data is deleted within 90 days after its contract ends, unless the general counsel has placed it on legal hold.",
              "25 of 64 ended contracts tested: data remained for 2 customers. For both, the team inspected hold notices signed by the general counsel before the deletion due dates and found them recorded in the legal hold register.",
            ],
          ],
          { widths: [50, 280, null] },
        ),
      ),
    ],
    body: [
      p(
        "Mallory Keane LLP is performing a SOC 2 Type 2 examination of Thistledown Health Exchange, Inc.'s claims exchange system for the year ended September 30, Year 2. You are the engagement senior evaluating the findings in the *Summary of Findings* exhibit before the engagement team drafts its report.",
      ),
      p(
        "For each finding in column A, select in column B how it should be classified and in column C its effect on the service auditor's report. Consider each finding on its own, as if it were the only matter found in the examination, and assume that any matter that calls for a modified opinion is material but confined to the criterion it affects. " +
          ANY_TIMES,
      ),
      grid("findings", [110, 300, 400], [
        [head("Finding"), head("Classification"), head("Effect on the report")],
        [
          cell("F1"),
          findingType(
            "Operating deviation",
            "Approval by a manager before every account is created would meet CC6.2 if it were performed each time. One account created on a verbal request is an instance in which a suitably designed control was not performed, an operating deviation.",
          ),
          reportEffect(
            "Exception in the results; opinion unmodified",
            "One deviation in 40 items, with an isolated cause confirmed by the review of the outage weekend, is within what the methodology tolerates, so CC6.2 is met and the opinion is unmodified. The deviation is still reported in the results, with the number of items tested, because a deviation that does not change the opinion may still matter to a user.",
          ),
        ],
        [
          cell("F2"),
          findingType(
            "Operating deviation",
            "A repository setting that blocks unapproved changes would meet CC8.1 while it is on. It was switched off for six weeks, so a suitably designed control did not operate for part of the period. An automated control turned off for a time is an operating deviation, and its systematic cause is why every change in the window was examined.",
          ),
          reportEffect(
            "Exception in the results; opinion on operating effectiveness qualified",
            "All 71 changes in the window reached production without approval, and no other control reviews deployed changes, so CC8.1 was not met. The design was suitable, so only the opinion on operating effectiveness is qualified, and the deviations are reported in the results.",
          ),
        ],
        [
          cell("F3"),
          findingType(
            "Design deficiency",
            "Both paths worked exactly as described, yet the 12 contract administrators reach production with a password alone, against the commitment that all remote administrative access requires multifactor authentication. A control that covers only part of the population would not meet the commitment even if it operated perfectly, so it is a design deficiency, not a deviation.",
          ),
          reportEffect(
            "Opinions on design and on operating effectiveness qualified",
            "A design deficiency means the controls were not suitably designed to meet CC6.1, and in a Type 2 report a control that could not meet the criterion cannot have operated effectively to meet it, so both opinions are qualified. The matter is confined to one criterion, so the opinions are not adverse.",
          ),
        ],
        [
          cell("F4"),
          findingType(
            "Not a control of Thistledown",
            "Coldharbor is carved out, and restricting physical access to its data centers is a CSOC, which the examination does not test. Thistledown's own control over Coldharbor is its annual review of Coldharbor's report, which operated with no exceptions.",
          ),
          reportEffect(
            "No exception in the results; opinion unmodified",
            "A failure at a carved-out subservice organization is not a deviation in the service organization's controls, so nothing is reported in Thistledown's results. The opinion is already conditioned on the CSOCs operating, and it is unmodified.",
          ),
        ],
        [
          cell("F5"),
          findingType(
            "Neither: the control operated as designed",
            "The control provides for legal holds, and the team did not rely on inquiry: it inspected hold notices signed by the general counsel before the due dates and recorded in the register. Keeping data under an approved hold is the control working as designed.",
          ),
          reportEffect(
            "No exception in the results; opinion unmodified",
            "Items handled as the control provides are not exceptions. The test description covers the inspection of hold notices, the results read no exceptions noted, and the opinion is unmodified.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00048",
    title: "SOC 2 report: reviewing a draft report with a qualified opinion",
    blueprint: "III-B",
    skill: "Application",
    reference: "/isc/soc-engagements/reporting-on-soc-engagements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "completion-memo",
        "Engagement Completion Memo",
        fields(
          ["To:", "Engagement file, Ferrisgate Logistics Software, Inc."],
          ["From:", "Engagement manager, Quintrell & Abbot LLP"],
          ["Date:", "March 4, Year 3"],
          ["Subject:", "Completion of the SOC 2 Type 2 examination of RouteLedger"],
        ),
        ul(
          "**Scope:** RouteLedger, Ferrisgate's cloud transportation management system, for January 1 to December 31, Year 2, covering the security and availability categories. Ferrisgate's board of directors engaged us.",
          "**Subservice organization:** Cirrane Cloud Services hosts RouteLedger. Cirrane declined to take part in the examination, so management presents it by the carve-out method, and the description lists the types of controls assumed at Cirrane.",
          "**User entities:** The description lists four complementary user entity controls, including managing customers' own users in RouteLedger. We did not test controls at user entities.",
          "**Conclusions:** The description is presented in accordance with the description criteria, and the controls were suitably designed throughout the period for every applicable criterion. All controls operated effectively except those addressing A1.2 (see the *Summary of A1.2 Exception*). The A1.2 matter is material but confined to that criterion.",
          "**Section V:** Management has included Management's Response to Exceptions as other information. We read it and found no material inconsistency with the description or the results of tests.",
        ),
        p("**Key dates**"),
        table(
          ["Step", "Date"],
          [
            ["Tests of controls completed", "February 20, Year 3"],
            ["Review of the engagement documentation completed", "February 27, Year 3"],
            ["Management's final description and signed assertion received", "March 4, Year 3"],
            ["Engagement partner's approval to release the report", "March 4, Year 3"],
            ["Planned delivery of the report to Ferrisgate", "March 6, Year 3"],
          ],
          { widths: [null, 200] },
        ),
      ),
      exhibit(
        "exception",
        "Summary of A1.2 Exception",
        table(
          ["Item", "Detail"],
          [
            [
              "Control as described",
              "Each nightly backup of the production databases is replicated to a second region. Each morning, the on-call engineer reviews the backup report, signs it off, and opens a ticket to rerun any failed job the same day.",
            ],
            [
              "Test performed",
              "Selected 25 days in Year 2, inspected the backup report and the sign-off for each day, and traced each failure to a ticket and a successful rerun.",
            ],
            ["Exceptions", "3 of the 25 days had no sign-off. On 1 of them, replication had failed and no ticket was opened."],
            [
              "Cause and extent",
              "All 3 days fell between September 8 and September 30, Year 2. The engineer on the review rotation had left Ferrisgate and was not replaced on the schedule, so no one reviewed the report for those 23 days. We examined all 23: replication failed on 9 of them, and none of the 9 was rerun until October 2, Year 2. We found no day without a sign-off outside that window.",
            ],
            ["Other controls", "No other control detects failed replication."],
            ["Conclusion", "The control is suitably designed but did not operate effectively. A1.2 was not met."],
          ],
          { widths: [170, null] },
        ),
      ),
      exhibit(
        "section-v",
        "Section V: Management's Response",
        p("**Section V. Other Information Provided by Ferrisgate Logistics Software, Inc.**"),
        p("**Management's Response to Exceptions**"),
        p(
          "On October 2, Year 2, Ferrisgate reran the failed replication jobs and assigned a new engineer to the backup review rotation. Failed backup and replication jobs now also page the on-call engineer automatically. Management considers the matter resolved.",
        ),
      ),
    ],
    body: [
      p(
        "Quintrell & Abbot LLP has completed its SOC 2 Type 2 examination of Ferrisgate Logistics Software, Inc.'s RouteLedger system for the year ended December 31, Year 2. A staff accountant has drafted excerpts of the independent service auditor's report, shown below. As the engagement senior, review the draft against the exhibits above.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "draft-report",
        rp("**Independent Service Auditor's Report** (draft, excerpts)"),
        rp("To the Board of Directors of Ferrisgate Logistics Software, Inc."),
        rp("**Scope**"),
        rp(
          "We have examined Ferrisgate Logistics Software, Inc.'s accompanying description of its RouteLedger system ",
          segment(
            "period",
            "throughout the period January 1, Year 2, to December 31, Year 2",
            ["as of December 31, Year 2", "for the period January 1, Year 2, to the date of this report"],
            "original",
            "A Type 2 examination covers the description and the controls throughout a period, here the calendar year in the completion memo. As of a date is Type 1 wording, and the period does not run to the report date: events after December 31 are subsequent events, not part of the period.",
          ),
          " (description), based on the criteria for a description of a service organization's system in DC section 200 (description criteria), and the suitability of the design and operating effectiveness of the controls stated in the description throughout that period to provide reasonable assurance that Ferrisgate's service commitments and system requirements were achieved based on the trust services criteria relevant to security and availability (applicable trust services criteria).",
        ),
        rp(
          segment(
            "carve-out",
            "Ferrisgate uses Cirrane Cloud Services to host RouteLedger. The description includes Cirrane's controls, and our examination included tests of those controls.",
            [
              "Ferrisgate uses Cirrane Cloud Services to host RouteLedger. The description presents Ferrisgate's controls and the types of complementary subservice organization controls assumed at Cirrane, and our examination did not extend to Cirrane's controls.",
              "Ferrisgate uses Cirrane Cloud Services to host RouteLedger. Because Cirrane's controls are excluded, the description does not identify Cirrane or the controls assumed at Cirrane.",
              "Ferrisgate uses Cirrane Cloud Services to host RouteLedger. We tested Cirrane's controls, but Cirrane's management did not provide a written assertion.",
            ],
            "Ferrisgate uses Cirrane Cloud Services to host RouteLedger. The description presents Ferrisgate's controls and the types of complementary subservice organization controls assumed at Cirrane, and our examination did not extend to Cirrane's controls.",
            "Cirrane is presented by the carve-out method, so its controls are excluded and were not tested. Under that method the description still identifies Cirrane and lists the types of controls assumed there, and the report says the examination did not extend to them. Testing Cirrane's controls would be the inclusive method, which also needs Cirrane's assertion.",
          ),
        ),
        rp(
          segment(
            "cuecs",
            "We tested the complementary user entity controls at a sample of five user entities and found them suitably designed and operating effectively.",
            [
              "The description indicates that complementary user entity controls are necessary, along with Ferrisgate's controls, to achieve the service commitments and system requirements. Our examination did not include such controls, and we have not evaluated their design or operating effectiveness.",
              "Because the description relies on complementary user entity controls, we are unable to express an opinion on the operating effectiveness of Ferrisgate's controls.",
              "Complementary user entity controls do not apply in a SOC 2 examination and are not addressed in this report.",
            ],
            "The description indicates that complementary user entity controls are necessary, along with Ferrisgate's controls, to achieve the service commitments and system requirements. Our examination did not include such controls, and we have not evaluated their design or operating effectiveness.",
            "The completion memo says the team did not test controls at user entities, which is normal: CUECs operate outside the examination. The report says the description includes them, that the commitments depend on them, and that they were not evaluated. Their presence neither prevents an opinion nor is limited to SOC 1 reports.",
          ),
        ),
        rp(
          "The information included in Section V, Management's Response to Exceptions, is presented by Ferrisgate's management to provide additional information and is not part of the description. ",
          segment(
            "other-information",
            "It has been subjected to the procedures applied in our examination, and accordingly, we express an opinion on it.",
            [
              "It has not been subjected to the procedures applied in our examination, and accordingly, we express no opinion on it.",
              "Because it describes the corrective action taken, it replaces the exception described in Section IV.",
              "We have examined it and, accordingly, include it within the scope of our opinion on the description.",
            ],
            "It has not been subjected to the procedures applied in our examination, and accordingly, we express no opinion on it.",
            "Management's responses are other information. The service auditor reads them for material inconsistencies, as the memo records, but does not examine them, and the report says it expresses no opinion on them. They never replace an exception in the results.",
          ),
        ),
        rp("**Service Auditor's Responsibilities**"),
        rp(
          "Our examination was conducted in accordance with ",
          segment(
            "standards",
            "attestation standards established by the American Institute of Certified Public Accountants",
            [
              "auditing standards generally accepted in the United States of America",
              "the auditing standards of the Public Company Accounting Oversight Board",
            ],
            "original",
            "A SOC 2 examination is an attestation engagement under the AICPA's attestation standards (AT-C sections 105 and 205). Auditing standards govern audits of financial statements, not examinations of a service organization's controls.",
          ),
          ". Those standards require that we plan and perform the examination to obtain reasonable assurance about whether, in all material respects, the description is presented in accordance with the description criteria and the controls stated in the description were suitably designed and operated effectively to provide reasonable assurance that the service commitments and system requirements were achieved based on the applicable trust services criteria.",
        ),
        rp("**Opinion**"),
        rp(
          "Ferrisgate states in its description that the on-call engineer reviews the backup report each morning and that failed replication jobs are rerun the same day. However, as noted in Section IV, the backup report was not reviewed on the 23 days from September 8 through September 30, Year 2, and replication to the second region failed on 9 of those days without being rerun until October 2, Year 2. As a result, ",
          segment(
            "basis",
            "controls were not suitably designed to provide reasonable assurance that Ferrisgate's service commitments and system requirements would be achieved based on the applicable trust services criterion A1.2.",
            [
              "controls did not operate effectively throughout the period to provide reasonable assurance that Ferrisgate's service commitments and system requirements were achieved based on the applicable trust services criterion A1.2.",
              "the description of RouteLedger is not presented in accordance with the description criteria.",
              "we were unable to obtain sufficient appropriate evidence about whether criterion A1.2 was met.",
            ],
            "controls did not operate effectively throughout the period to provide reasonable assurance that Ferrisgate's service commitments and system requirements were achieved based on the applicable trust services criterion A1.2.",
            "The morning review was suitably designed but was not performed for three weeks, so the problem is one of operation, not design, and the memo concludes that the design was suitable for every criterion. The description is fine, and the team obtained the evidence it needed, so neither the description nor a scope limitation is the matter.",
          ),
          " ",
          segment(
            "remediation",
            "Management assigned a new engineer to the review rotation on October 2, Year 2, and failed jobs now page the on-call engineer, so we consider the matter resolved.",
            [
              "Because management corrected the matter before the end of the period, it does not affect our opinion.",
              "Management's corrective action is described with the results of our tests in Section IV.",
            ],
            "delete",
            "Remediation is management's statement and belongs in Section V, which the opinion does not cover. Fixing the rotation in October does not change the fact that the control did not operate for three weeks of the period, so the matter still affects the opinion, and Section IV reports the service auditor's tests and results, not management's response.",
          ),
        ),
        rp(
          "In our opinion, ",
          segment(
            "lead-in",
            "in all material respects,",
            [
              "except for the effects of the matter described in the preceding paragraph, in all material respects,",
              "because of the significance of the matter described in the preceding paragraph, we do not express an opinion, and",
              "in all material respects, and without regard to the matter described in the preceding paragraph,",
            ],
            "except for the effects of the matter described in the preceding paragraph, in all material respects,",
            "The A1.2 matter is material but confined to one criterion, so the opinion is qualified, with except-for wording that points to the paragraph describing the matter. A disclaimer is for a pervasive scope limitation, and wording that ignores the matter would be an unmodified opinion.",
          ),
          " (a) the description presents RouteLedger as designed and implemented throughout the period January 1, Year 2, to December 31, Year 2, in accordance with the description criteria; (b) the controls stated in the description were suitably designed throughout that period to provide reasonable assurance that Ferrisgate's service commitments and system requirements would be achieved based on the applicable trust services criteria, if its controls operated effectively and if the complementary subservice organization controls and complementary user entity controls assumed in the design of Ferrisgate's controls operated effectively throughout that period; and (c) the controls stated in the description operated effectively throughout that period to provide reasonable assurance that Ferrisgate's service commitments and system requirements were achieved based on the applicable trust services criteria, if those complementary controls operated effectively throughout that period.",
        ),
        rp("**Restricted Use**"),
        rp(
          "This report, including the description of tests of controls and results thereof in Section IV, ",
          segment(
            "restricted-use",
            "is intended solely for the information and use of Ferrisgate; user entities of RouteLedger during some or all of the period; business partners of Ferrisgate subject to risks arising from interactions with RouteLedger; practitioners providing services to such user entities and business partners; prospective user entities and business partners; and regulators who have sufficient knowledge and understanding of the system and the matters described in this report.",
            [
              "is a general-use report and may be posted on Ferrisgate's public website for anyone to read.",
              "is intended solely for the information and use of Ferrisgate's management and board of directors.",
            ],
            "original",
            "A SOC 2 report is restricted to specified parties with enough knowledge to use it: the service organization, user entities, business partners, practitioners serving them, prospective user entities and business partners, and regulators. It is not a general-use report, which is what a SOC 3 report is for, and its users are not limited to management and the board.",
          ),
        ),
        rp("Quintrell & Abbot LLP"),
        rp("Columbus, Ohio"),
        rp(
          segment(
            "date",
            "February 20, Year 3",
            ["February 27, Year 3", "March 4, Year 3", "March 6, Year 3"],
            "March 4, Year 3",
            "The report is dated no earlier than the date on which the service auditor has sufficient appropriate evidence for its opinion, which includes management's final description and signed assertion, received March 4, Year 3. Finishing the tests (February 20) or the documentation review (February 27) is not enough, and the delivery date (March 6) is not the report date.",
          ),
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00049",
    title: "Management's description of the system: reviewing a draft against the description criteria",
    blueprint: "III-A",
    skill: "Application",
    reference: "/isc/soc-engagements/evaluating-the-system-description",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "team-notes",
        "Engagement Team Notes",
        p("**Dunleavy Price LLP**\n**Larkmoor Board Portal, Inc.: understanding of the system, SOC 2 Type 2, year ended December 31, Year 2**\nPrepared from inquiry, inspection of agreements and logs, and observation."),
        ol(
          "**Agreements.** The master subscription agreement, used for every customer, commits Larkmoor to encrypt customer content in transit and at rest, to restrict access to each customer's board books to users that the customer's portal administrator authorizes, and to delete customer content within 30 days after a subscription ends. One customer's agreement also requires its content to be stored in Canada.",
          "**Data flow.** Every board book a customer uploads goes to Larkmoor's document conversion service, which converts it to the portal's viewing format and writes the converted copy to production storage. Larkmoor's engineers built the service and run it on Larkmoor's servers at Pinnacrest Cloud. The subscription billing system receives only customer names, seat counts, and billing contacts, and has no access to board books.",
          "**Incident log.** On August 14, Year 2, a release introduced a sharing-permission error. For about six hours, users at three customers could open one board book belonging to another customer. Larkmoor disabled the sharing feature, notified the affected customer, and added an automated permissions test to its release process.",
          "**Penetration testing.** Larkmoor's security policy requires an independent penetration test each year. Ravensby Security Partners tested the portal in March, Year 2. We inspected its report and the security manager's remediation tracker: all 7 findings were closed by June 30, Year 2.",
          "**Data loss prevention.** The purchase of a data loss prevention tool was approved in June, Year 2, but the tool has not been installed. The IT director expects to install it in Year 3.",
          "**User access.** Larkmoor's staff do not add or remove customers' users. Each customer's portal administrator does, and Larkmoor's access controls rely on that administrator to grant access only to authorized individuals and to remove users promptly when they leave.",
          "**Pinnacrest Cloud.** Pinnacrest hosts the portal's servers and storage, will not take part in the examination, and is presented by the carve-out method. Larkmoor relies on Pinnacrest to restrict physical access to its data centers (CC6.4) and to dispose of storage media securely (CC6.5). Larkmoor's security manager reviews Pinnacrest's SOC 2 Type 2 report each year and follows up on any exceptions.",
          "**Change log.** On July 1, Year 2, Larkmoor moved user sign-in to a new identity provider. Before that date, portal users signed in with a password alone. Since then, every user signs in with multifactor authentication.",
        ),
      ),
      exhibit(
        "criteria",
        "Description Criteria (Summary)",
        table(
          ["Criterion", "The description includes"],
          [
            ["DC1", "The types of services provided"],
            ["DC2", "The principal service commitments and system requirements"],
            ["DC3", "The components of the system used to provide the services (infrastructure, software, people, procedures, and data) and the boundaries of the system"],
            [
              "DC4",
              "System incidents that resulted from controls that were not suitably designed or did not operate effectively, or that otherwise caused a significant failure to achieve the commitments or requirements, with their nature, timing, extent or effect, and disposition",
            ],
            ["DC5", "The applicable trust services criteria and the related controls that are implemented"],
            ["DC6", "Complementary user entity controls"],
            [
              "DC7",
              "For a subservice organization presented by the carve-out method, the nature of its services, the criteria intended to be met by its controls, the types of controls assumed there, and the service organization's monitoring of it",
            ],
            ["DC8", "Any applicable trust services criterion that is not relevant to the system, and why"],
            ["DC9", "In a Type 2 description, significant changes to the system and controls during the period, with their dates and how the system differed before and after"],
          ],
          { widths: [90, null] },
        ),
      ),
    ],
    body: [
      p(
        "Dunleavy Price LLP is performing a SOC 2 Type 2 examination of Larkmoor Board Portal, Inc.'s board portal system for the year ended December 31, Year 2, covering the security and confidentiality categories. Larkmoor's marketing director prepared the draft description excerpted below. As the engagement senior, compare it with the engagement team's notes and the description criteria in the exhibits.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "draft-description",
        rp("**Section III. Larkmoor Board Portal, Inc.'s Description of Its Board Portal System Throughout the Period January 1, Year 2, to December 31, Year 2** (draft, excerpts)"),
        rp("**Overview of Services**"),
        rp(
          "Larkmoor provides a web and tablet portal through which companies and not-for-profit organizations distribute board books, minutes, and voting materials to their directors",
          segment(
            "puffery",
            ", giving Larkmoor's customers the most secure board portal on the market",
            [
              ", which this examination confirmed is the most secure board portal on the market",
              ", which Larkmoor's customers have rated the most secure board portal on the market",
            ],
            "delete",
            "A claim to be the most secure board portal on the market cannot be measured against any description criterion, so it does not belong in the description. Crediting the claim to the examination or to customers does not make it measurable, and the examination supports no such claim. The passage comes out.",
          ),
          ".",
        ),
        rp("**Principal Service Commitments and System Requirements**"),
        rp(
          segment(
            "commitments",
            "Larkmoor's service commitments are set out in each customer's subscription agreement and are not repeated in this description.",
            [
              "Larkmoor commits to customers to encrypt customer content in transit and at rest, to restrict access to each customer's board books to users that the customer's portal administrator authorizes, and to delete customer content within 30 days after a subscription ends.",
              "Larkmoor commits to customers to store all customer content in Canada.",
              "Larkmoor's service commitments are available to readers of this report on request.",
            ],
            "Larkmoor commits to customers to encrypt customer content in transit and at rest, to restrict access to each customer's board books to users that the customer's portal administrator authorizes, and to delete customer content within 30 days after a subscription ends.",
            "DC2 requires the principal service commitments to be stated in the description, and referring readers to the contracts, or offering the commitments on request, does not meet it. The commitments in the master subscription agreement apply to every customer, so they are principal. The Canada storage promise is in one customer's agreement only, so it is not.",
          ),
        ),
        rp("**System Boundaries**"),
        rp(
          "The system consists of the board portal application, its production databases and storage, and the supporting infrastructure hosted by Pinnacrest Cloud. ",
          segment(
            "conversion",
            "Larkmoor's document conversion service is a separate internal tool and is outside the boundaries of the system.",
            [
              "Larkmoor's document conversion service, which converts every uploaded board book to the portal's viewing format, is part of the system.",
              "Larkmoor's document conversion service runs on Pinnacrest Cloud's infrastructure and is therefore outside the boundaries of the system.",
            ],
            "Larkmoor's document conversion service, which converts every uploaded board book to the portal's viewing format, is part of the system.",
            "Every board book passes through the conversion service, which Larkmoor's engineers built and run, and the converted copies are what directors view. It is software and procedures used to provide the service and to meet the confidentiality commitments, so DC3 places it inside the boundaries. Running on servers at Pinnacrest does not move it outside: the service is Larkmoor's, not Pinnacrest's.",
          ),
          " ",
          segment(
            "billing",
            "Larkmoor's subscription billing system, which holds customer names, seat counts, and billing contacts but no board materials, is outside the boundaries of the system.",
            [
              "Larkmoor's subscription billing system is part of the system, because it holds information about customers.",
              "Larkmoor's subscription billing system is outside the boundaries of the system and is presented by the carve-out method.",
            ],
            "original",
            "The billing system never touches board materials and is not needed to provide the portal service or to meet the commitments, so leaving it outside the boundaries is appropriate. Holding customer names does not bring it inside, and the carve-out method applies to subservice organizations, not to the service organization's own systems.",
          ),
        ),
        rp("**System Incidents**"),
        rp(
          segment(
            "incidents",
            "No system incidents occurred during the period.",
            [
              "On August 14, Year 2, a sharing-permission error in a release allowed users at three customers to open one board book belonging to another customer for about six hours. Larkmoor disabled the sharing feature, notified the affected customer, and added an automated permissions test to its release process.",
              "No security breaches by outside parties occurred during the period, so there were no system incidents.",
              "On August 14, Year 2, a sharing-permission error allowed users at three customers to open another customer's board book. The names of the customers involved, the release number, and the code that caused the error are listed in Appendix A.",
            ],
            "On August 14, Year 2, a sharing-permission error in a release allowed users at three customers to open one board book belonging to another customer for about six hours. Larkmoor disabled the sharing feature, notified the affected customer, and added an automated permissions test to its release process.",
            "Letting users open another customer's board book was a significant failure to meet the commitment to restrict access to authorized users, so DC4 requires the incident's nature, timing, extent, and disposition. An incident need not involve an outside attacker, and the disclosure should not name customers or give technical detail that could help an attacker.",
          ),
        ),
        rp("**Controls**"),
        rp(
          segment(
            "pen-test",
            "An independent firm performs a penetration test of the portal each year, and the security manager tracks each finding to remediation.",
            [
              "Larkmoor's engineers perform a penetration test of the portal each year, and the security manager tracks each finding to remediation.",
              "An independent firm certifies each year that the portal is free of security vulnerabilities.",
            ],
            "original",
            "The notes confirm the policy, the March, Year 2, test by an independent firm, and the security manager's tracking of all seven findings to closure, so the statement describes a control that is implemented, as DC5 requires. Larkmoor's own engineers did not perform the test, and no penetration test can certify that a system has no vulnerabilities.",
          ),
          " ",
          segment(
            "dlp",
            "A data loss prevention tool blocks any attempt to email a board book outside the customer's organization.",
            [
              "A data loss prevention tool, to be installed in Year 3, blocks any attempt to email a board book outside the customer's organization.",
              "A data loss prevention tool blocks most attempts to email a board book outside the customer's organization.",
            ],
            "delete",
            "The tool was never installed, and DC5 allows only controls that are actually implemented. The statement comes out, and the engagement team then judges whether the confidentiality criteria are met without it. A tool planned for Year 3 is not a control in Year 2, and softening the claim to most attempts leaves it just as untrue.",
          ),
        ),
        rp("**Complementary User Entity Controls**"),
        rp(
          segment(
            "cuecs",
            "No complementary user entity controls are needed, because Larkmoor manages all access to the portal.",
            [
              "Larkmoor's controls assume that each customer's portal administrator grants access only to authorized individuals and promptly removes users who no longer need it.",
              "Customers are responsible for the accuracy and completeness of the board materials they upload.",
              "Larkmoor's controls assume that Pinnacrest Cloud restricts physical access to its data centers.",
            ],
            "Larkmoor's controls assume that each customer's portal administrator grants access only to authorized individuals and promptly removes users who no longer need it.",
            "Larkmoor does not add or remove customers' users: each customer's portal administrator does, and Larkmoor's access controls assume the administrator acts only for authorized individuals. That is a CUEC, which DC6 requires. The accuracy of uploaded materials is a user entity responsibility, not a control the commitments depend on, and Pinnacrest's physical access controls are CSOCs.",
          ),
        ),
        rp("**Subservice Organization**"),
        rp(
          segment(
            "pinnacrest",
            "Pinnacrest Cloud hosts the portal's servers and storage and is presented by the carve-out method. Larkmoor's controls assume that Pinnacrest restricts physical access to its data centers (CC6.4) and disposes of storage media securely (CC6.5). Larkmoor's security manager reviews Pinnacrest's SOC 2 Type 2 report each year and follows up on any exceptions.",
            [
              "Pinnacrest Cloud hosts the portal's servers and storage. Because Pinnacrest is a separate company, its services are outside the scope of this description and are not discussed further.",
              "Pinnacrest Cloud hosts the portal's servers and storage and is presented by the carve-out method. Pinnacrest's physical access controls are described in detail below, and the service auditor tested them.",
            ],
            "original",
            "Under the carve-out method, DC7 asks for the nature of Pinnacrest's services, the criteria its controls are intended to meet, the types of controls assumed there, and Larkmoor's monitoring of Pinnacrest, and the excerpt gives all four. A carved-out provider is still disclosed, and its controls are neither described in detail nor tested.",
          ),
        ),
        rp("**Significant Changes During the Period**"),
        rp(
          segment(
            "changes",
            "There were no significant changes to the system during the period.",
            [
              "On July 1, Year 2, Larkmoor moved user sign-in to a new identity provider. Before that date, portal users signed in with a password alone; since then, every user signs in with multifactor authentication.",
              "Every portal user signs in with multifactor authentication through Larkmoor's identity provider.",
              "On July 1, Year 2, Larkmoor moved user sign-in to a new identity provider. Because the change strengthened security, it requires no further description.",
            ],
            "On July 1, Year 2, Larkmoor moved user sign-in to a new identity provider. Before that date, portal users signed in with a password alone; since then, every user signs in with multifactor authentication.",
            "Moving every user from a password alone to multifactor authentication is a significant change to the security controls, and a Type 2 description must give its date and how the system worked before and after it. Describing only the current method hides half the period, and a change that strengthens security must still be disclosed.",
          ),
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00050",
    title: "Planning a SOC 2 engagement: acceptance, materiality, risk, and scope",
    blueprint: "III-A",
    skill: "Application",
    reference: "/isc/soc-engagements/planning-and-performing-soc-engagements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "fact-sheet",
        "Coalbrook Fact Sheet",
        p("**Coalbrook Freight Billing, Inc.**"),
        table(
          ["Item", "Detail"],
          [
            ["Services", "Audits carriers' freight invoices against each shipper's contracted rates, pays approved invoices on the shipper's behalf, and gives shippers reports through an online portal"],
            ["Customers", "420 shippers; about 3,800 carriers receive payments"],
            ["Volume", "About 2.6 million invoices and $3.1 billion of carrier payments a year"],
            ["Components", "Invoice audit engine, carrier payment process, customer reporting portal"],
            ["Proposed examination", "First SOC 2 Type 2 examination, for April 1 to December 31, Year 2, covering security, availability, and processing integrity"],
          ],
          { widths: [170, null] },
        ),
      ),
      exhibit(
        "meeting-notes",
        "Planning Meeting Notes",
        fields(
          ["Firm:", "Harwick Sloane LLP"],
          ["Date:", "March 10, Year 2"],
          ["Attendees:", "Coalbrook's CEO, CFO, and CIO; Harwick Sloane's engagement partner and engagement senior"],
          ["Status:", "Engagement letter not yet signed"],
        ),
        ol(
          "Harwick Sloane performed a readiness assessment for Coalbrook in Year 1. It compared Coalbrook's controls with the Trust Services Criteria and listed 14 gaps with recommendations. Coalbrook's CIO, who oversaw the assessment, decided which recommendations to adopt, and Coalbrook's own staff designed and put the new controls in place.",
          "The CEO said Coalbrook will prepare the description but will not sign a written assertion: \"You are the auditors. Your opinion should be enough for our customers.\"",
          "The CFO asked that the examination cover only the customer reporting portal, leaving out the invoice audit engine and the carrier payment process, \"since that is where most of the readiness gaps were.\" Shippers' requests for a SOC 2 report have all asked about invoice audit and payments.",
          "The engagement senior's draft planning memo sets materiality at 1% of annual carrier payments, or $31 million.",
          "Coalbrook plans to move the invoice audit engine to a new rules platform on May 4, Year 2, after the period begins.",
          "Coalbrook's internal audit function tests the quarterly reviews of user access each quarter and has offered its workpapers.",
          "Coalbrook's marketing team will draft the description by copying the system narrative that Coalbrook's CIO wrote for the Year 1 readiness assessment.",
          "Shippers and carriers report billing errors, outages, and suspected security issues through Coalbrook's help center, as the master services agreement describes. Help center staff log each report in a ticketing system.",
        ),
      ),
    ],
    body: [
      p(
        "Coalbrook Freight Billing, Inc. has asked Harwick Sloane LLP to perform its first SOC 2 Type 2 examination. You are the engagement senior. Review the exhibits, which include notes from a planning meeting held before the engagement letter was signed.",
      ),
      p(
        "For each matter in column A, select in column B the most appropriate response for Harwick Sloane.",
      ),
      grid("matters", [300, 500], [
        [head("Matter"), head("Response")],
        [
          cell("1. Harwick Sloane's Year 1 readiness assessment"),
          pick(
            [
              "Independence is impaired, so Harwick Sloane must decline",
              "Independence is impaired unless the gaps are disclosed in the report",
              "Independence is not impaired: Coalbrook decided on and built the controls",
              "Independence is not impaired: a readiness assessment is an attest service",
            ],
            "Independence is not impaired: Coalbrook decided on and built the controls",
            "A firm may perform a readiness assessment and later the examination if it does not take on management responsibilities. Coalbrook's CIO oversaw the work and decided what to adopt, and Coalbrook's staff designed and built the controls, so the firm will not be examining its own work. A readiness assessment is an advisory service, not an attest engagement.",
          ),
        ],
        [
          cell("2. The CEO's refusal to sign a written assertion"),
          pick(
            [
              "Accept, and qualify the opinion for a scope limitation",
              "Accept, if the CEO confirms the description orally",
              "Accept, and write the assertion for the CEO to sign",
              "Decline unless management agrees to give the assertion",
            ],
            "Decline unless management agrees to give the assertion",
            "Management's written assertion is a precondition of a SOC 2 examination, and the opinion addresses the same matters. Its absence is not handled by modifying the opinion, oral assurances do not replace it, and a service auditor that wrote the assertion would be taking on management's responsibility.",
          ),
        ],
        [
          cell("3. The CFO's request to limit the scope to the reporting portal"),
          pick(
            [
              "Accept, since management chooses the system to be examined",
              "Accept, and name the excluded processes in the opinion",
              "Accept, and present the excluded processes by the carve-out method",
              "Decline unless the invoice audit and payment processes are included",
            ],
            "Decline unless the invoice audit and payment processes are included",
            "The service auditor accepts only if the scope is not so limited that the report is unlikely to be useful. Shippers rely on the invoice audit and payment processes, which their requests name, and leaving them out because that is where the gaps were would make the report misleading. The carve-out method applies to subservice organizations, not to the service organization's own processes.",
          ),
        ],
        [
          cell("4. Materiality in the draft planning memo"),
          pick(
            [
              "Use 1% of annual carrier payments, $31 million",
              "Use 5% of Coalbrook's pretax income",
              "Use the annual payments of the largest shipper",
              "Consider it mainly qualitatively, for the description and controls",
            ],
            "Consider it mainly qualitatively, for the description and controls",
            "In a SOC engagement, materiality relates to the subject matter, the description and the controls, not to dollar amounts in anyone's financial statements. Much of it cannot be measured in dollars, so qualitative factors carry great weight, along with tolerable rates of deviation in tests of controls. A percentage of payments, of Coalbrook's income, or of one shipper's payments is the wrong base.",
          ),
        ],
        [
          cell("5. The move of the invoice audit engine on May 4, Year 2"),
          pick(
            [
              "Test controls only after May 4, as they will stand at period end",
              "Test controls before and after May 4, and the controls over the move",
              "Treat the move as outside the examination, as a one-time project",
              "Leave the move out of the description, as it precedes most of the period",
            ],
            "Test controls before and after May 4, and the controls over the move",
            "A Type 2 opinion covers the whole period, and a significant change raises the risk for the controls it touches. The team tests the controls in place before and after the move and the change controls over the move itself, and the description must disclose the change with its date (DC9). A one-time project inside the period is still part of the system.",
          ),
        ],
        [
          cell("6. Internal audit's tests of the quarterly access reviews"),
          pick(
            [
              "Use internal audit's results in place of its own tests",
              "Ignore internal audit's work, since only its own tests count",
              "Cite internal audit's work in the opinion to divide responsibility",
              "Assess the function and consider its work in setting test extent",
            ],
            "Assess the function and consider its work in setting test extent",
            "The work of the internal audit function is part of the service auditor's risk assessment. After evaluating the function's competence and objectivity, the service auditor may consider its work in deciding how extensive its own tests need to be, but the work does not replace those tests, and the opinion does not divide responsibility with internal audit.",
          ),
        ],
        [
          cell("7. The plan to draft the description from the Year 1 readiness narrative"),
          pick(
            [
              "Accept the draft, since management is responsible for it",
              "Write the description for Coalbrook, so that it is complete",
              "Plan more work on whether incidents, vendors, and changes are complete",
              "Plan less work, since the narrative was reviewed in the readiness work",
            ],
            "Plan more work on whether incidents, vendors, and changes are complete",
            "A narrative written for last year's readiness assessment, copied by a marketing team that does not operate the system, is likely to miss what is new: incidents, new vendors, and changes such as the May 4 move. That raises the risk that the description is misstated, so the team plans more procedures there. Management remains responsible for preparing the description, and the service auditor does not take that responsibility over.",
          ),
        ],
        [
          cell("8. How shippers and carriers report errors and issues (CC2.3)"),
          pick(
            [
              "Ask help center staff how they handle reports",
              "Inspect the help center instructions on the website",
              "Get a written representation that each report was resolved",
              "Inspect the agreement and trace a sample of tickets to resolution",
            ],
            "Inspect the agreement and trace a sample of tickets to resolution",
            "CC2.3 expects Coalbrook to tell external users how to report failures and complaints. Inspecting the agreement shows what users are told, and tracing a sample of logged reports to their resolution shows that the mechanism works. Inquiry or the website alone shows only how the process is meant to work, and a representation does not replace evidence.",
          ),
        ],
      ]),
    ],
  },
];
