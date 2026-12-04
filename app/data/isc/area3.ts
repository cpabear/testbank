import type { McqQuestion } from "~/exam/types";
import { choices, p } from "../build";

/**
 * ISC Area III: Considerations for System and Organization Controls (SOC)
 * Engagements (15-25% of the section). Written for this project.
 */
const soc = "/isc/soc-engagements";
const plan = `${soc}/planning-and-performing-soc-engagements`;
const desc = `${soc}/the-system-description`;
const report = `${soc}/reporting-on-soc-engagements`;

export const iscArea3: McqQuestion[] = [
  // III-A Considerations specific to planning and performing a SOC engagement
  {
    id: "isc-tsc-common-criteria-coso",
    blueprint: "III-A",
    skill: "Remembering and Understanding",
    reference: plan,
    stem: [
      p("In the 2017 Trust Services Criteria, the common criteria CC1 through CC5 are organized around:"),
    ],
    choices: choices(
      "the six Functions of the NIST Cybersecurity Framework.",
      "the 17 principles of the COSO Internal Control - Integrated Framework (2013).",
      "the 12 requirements of the PCI Data Security Standard.",
      "the five domains of COBIT 2019's governance and management objectives.",
    ),
    answer: "B",
    explanation:
      "CC1 through CC5 restate COSO's 17 internal control principles, grouped under its five components (control environment, communication and information, risk assessment, monitoring activities, and control activities). CC6 through CC9 are supplemental criteria for logical and physical access, system operations, change management, and risk mitigation, and additional specific criteria apply to availability, processing integrity, confidentiality, and privacy.",
  },
  {
    id: "isc-soc3-general-use",
    blueprint: "III-A",
    skill: "Remembering and Understanding",
    reference: plan,
    stem: [
      p("Brightline Hosting wants a CPA's report on its controls relevant to security and availability that it can post on its public website for prospective customers to read."),
      p("Which report best meets this need?"),
    ],
    choices: choices(
      "A SOC 1 Type 2 report.",
      "A SOC 2 Type 2 report.",
      "A SOC 3 report.",
      "A SOC 1 Type 1 report.",
    ),
    answer: "C",
    explanation:
      "A SOC 3 report covers the same Trust Services categories as a SOC 2 report but omits the detailed system description and tests, and it is a general-use report that can be posted publicly. SOC 2 reports are restricted to specified parties with enough knowledge to understand them, and SOC 1 reports address controls relevant to user entities' financial reporting and are restricted to user entities and their auditors.",
  },
  {
    id: "isc-soc1-type2-user-auditor",
    blueprint: "III-A",
    skill: "Remembering and Understanding",
    reference: plan,
    stem: [
      p("The auditor of Linnet Co.'s financial statements plans to rely on controls at the company's outsourced payroll processor to reduce control risk for the year's payroll expense."),
      p("Which report from the processor's service auditor would be most useful?"),
    ],
    choices: choices(
      "A SOC 1 Type 2 report covering a period that overlaps Linnet's fiscal year.",
      "A SOC 1 Type 1 report as of the last day of Linnet's fiscal year.",
      "A SOC 2 Type 2 report covering security and availability.",
      "A SOC 3 report posted on the processor's website.",
    ),
    answer: "A",
    explanation:
      "A SOC 1 report addresses controls relevant to user entities' internal control over financial reporting, and only a Type 2 report gives an opinion on operating effectiveness over a period, which a user auditor needs to rely on controls. A Type 1 report covers design as of a date only. SOC 2 and SOC 3 reports address the Trust Services categories, not financial reporting objectives.",
  },
  {
    id: "isc-soc-for-cybersecurity",
    blueprint: "III-A",
    skill: "Remembering and Understanding",
    reference: plan,
    stem: [
      p("Which statement best describes a SOC for Cybersecurity examination?"),
    ],
    choices: choices(
      "It reports on a service organization's controls relevant to user entities' internal control over financial reporting.",
      "Its report is restricted to user auditors and to the management of user entities.",
      "It can be performed only for service organizations that host systems for other entities.",
      "It reports on an entity's cybersecurity risk management program, and its report is intended for general use.",
    ),
    answer: "D",
    explanation:
      "A SOC for Cybersecurity examination covers management's description of an entity's cybersecurity risk management program and the effectiveness of the program's controls, using description criteria and control criteria such as the Trust Services Criteria. Any type of entity can have one, and the report is designed for general use by boards, investors, business partners, and others. Reports on controls relevant to financial reporting are SOC 1 reports.",
  },
  {
    id: "isc-soc2-type1-assertion",
    blueprint: "III-A",
    skill: "Remembering and Understanding",
    reference: plan,
    stem: [
      p("In a SOC 2 Type 1 examination, management's written assertion states that:"),
    ],
    choices: choices(
      "the description fairly presents the system, and the controls achieved the specified control objectives throughout the period.",
      "the description is presented in accordance with the description criteria, and the controls were suitably designed as of a specified date.",
      "the description is presented in accordance with the description criteria, and the controls were suitably designed and operated effectively throughout the period.",
      "the controls within the system were effective throughout the period, without a detailed description of the system.",
    ),
    answer: "B",
    explanation:
      "A SOC 2 description is evaluated against the description criteria (DC section 200), and a Type 1 assertion covers the description and the suitability of design as of a date. Adding operating effectiveness throughout a period makes it a Type 2 assertion. \"Fairly presents\" and control objectives are SOC 1 language, and a single statement about the effectiveness of controls over a period without a detailed description is the SOC 3 assertion.",
  },
  {
    id: "isc-independence-inclusive-method",
    blueprint: "III-A",
    skill: "Remembering and Understanding",
    reference: plan,
    stem: [
      p("Alder Payroll engages a service auditor for a SOC 2 examination and presents its data center provider, a subservice organization, using the inclusive method."),
      p("From which parties must the service auditor be independent?"),
    ],
    choices: choices(
      "Alder Payroll only.",
      "Alder Payroll and each user entity that receives the report.",
      "Alder Payroll and the data center provider.",
      "The data center provider only.",
    ),
    answer: "C",
    explanation:
      "The service auditor must be independent of the service organization. Under the inclusive method, the subservice organization's controls are part of the subject matter and its management also provides an assertion, so the service auditor should be independent of it as well; under the carve-out method that is not required. The service auditor need not be independent of each user entity.",
  },
  {
    id: "isc-soc-materiality",
    blueprint: "III-A",
    skill: "Remembering and Understanding",
    reference: plan,
    stem: [
      p("Which of the following statements about materiality in a SOC 2 examination is most accurate?"),
    ],
    choices: choices(
      "It is set as a percentage of the service organization's annual revenue.",
      "It is based on the materiality used in audits of the user entities' financial statements.",
      "It does not apply, because the subject matter cannot be measured in dollars.",
      "It relates to the description and the controls, and qualitative factors weigh heavily.",
    ),
    answer: "D",
    explanation:
      "Materiality in a SOC engagement relates to the subject matter (the system description and the controls), not to any entity's financial statements. Because much of the subject matter cannot be measured quantitatively, qualitative factors such as the nature of the criterion, the sensitivity of the data, and whether a deviation was intentional carry great weight, alongside quantitative measures such as tolerable deviation rates.",
  },
  {
    id: "isc-subservice-organization-test",
    blueprint: "III-A",
    skill: "Remembering and Understanding",
    reference: plan,
    stem: [
      p("Which of the following vendors of a cloud payroll service organization is most likely a subservice organization for purposes of its SOC 2 examination?"),
    ],
    choices: choices(
      "A colocation provider whose physical access controls protect the servers that run the payroll system.",
      "A law firm that reviews the service organization's customer contracts.",
      "A cleaning company that services the service organization's offices after hours.",
      "A printing company that produces the service organization's marketing brochures.",
    ),
    answer: "A",
    explanation:
      "A vendor is a subservice organization when it performs services that are part of the system provided to user entities and its controls are needed, together with the service organization's, to meet the service commitments and system requirements. The colocation provider's physical access controls protect the system's infrastructure. Legal, cleaning, and marketing services are not part of the payroll system.",
  },
  {
    id: "isc-service-commitment",
    blueprint: "III-A",
    skill: "Remembering and Understanding",
    reference: plan,
    stem: [
      p("Which of the following is a service commitment, rather than a system requirement, of a service organization in a SOC 2 examination?"),
    ],
    choices: choices(
      "An internal policy requiring encryption keys to be rotated every year.",
      "An internal standard requiring critical patches to be applied within 14 days.",
      "A promise in customer contracts of 99.9% availability each month.",
      "A design specification calling for redundant power at each data center.",
    ),
    answer: "C",
    explanation:
      "Service commitments are declarations management makes to user entities and others about the system, in contracts, service level agreements, or published statements. System requirements are specifications about how the system should function to meet those commitments and other objectives, set in policies, standards, and designs. In a SOC 2 examination, the entity's objectives in the Trust Services Criteria are achieving these commitments and requirements.",
  },
  {
    id: "isc-system-boundary-billing",
    blueprint: "III-A",
    skill: "Application",
    reference: desc,
    stem: [
      p("Corvid Payroll is preparing the description for a SOC 2 examination of its payroll processing system, covering security. The service auditor is obtaining an understanding of the boundaries of the system."),
      p("Which of the following would the description most likely identify as outside the boundaries of the system?"),
    ],
    choices: choices(
      "The security information and event management tool that monitors the payroll servers.",
      "The nightly process that copies payroll data to a secondary site.",
      "The support portal through which clients report errors and security concerns.",
      "The billing system that Corvid uses to invoice its clients for payroll services.",
    ),
    answer: "D",
    explanation:
      "The boundaries of the system include the infrastructure, software, people, procedures, and data necessary to provide the payroll service. Invoicing clients is not needed to provide that service, and because users could assume it was covered, the description should say clearly that it is excluded. Tools that operate security controls, the backups that protect payroll data, and the channel clients use to report problems are part of the system.",
  },
  {
    id: "isc-subsequent-event-new-system",
    blueprint: "III-A",
    skill: "Application",
    reference: plan,
    stem: [
      p("A SOC 2 Type 2 report covers January 1 through December 31, 2026, and the service auditor's report will be dated March 5, 2027. On February 10, 2027, the service organization replaced its ticketing system. Nothing suggests any problem with controls during 2026."),
      p("How should the service auditor consider this event?"),
    ],
    choices: choices(
      "It does not affect the opinion on 2026, but it should be disclosed if users would otherwise be misled.",
      "It requires a qualified opinion on operating effectiveness, because the controls tested no longer exist.",
      "It requires the examination period to be extended through the date of the service auditor's report.",
      "It should be ignored, because it occurred after the end of the period covered by the report.",
    ),
    answer: "A",
    explanation:
      "This is a subsequent event that reflects a condition arising after the period. It does not change the opinion on how the system and controls were designed and operated during 2026. If it is significant enough that users could be misled without knowing about it, it should be disclosed, by management in the description or, if management does not, by the service auditor in the report. An event revealing a problem that existed during the period would instead be evaluated for its effect on the description and the opinion.",
  },
  {
    id: "isc-reporting-channels-procedure",
    blueprint: "III-A",
    skill: "Application",
    reference: plan,
    stem: [
      p("In a SOC 2 examination, the service auditor wants to understand how the service organization tells its customers how to report system failures, incidents, concerns, and complaints."),
      p("Which procedure is most appropriate?"),
    ],
    choices: choices(
      "Read the internal whistleblower policy distributed to the service organization's employees.",
      "Inspect customer contracts, user guides, and the support portal, and trace sampled customer reports to resolution.",
      "Inspect the incident response plan to determine which internal team investigates security incidents.",
      "Inquire of the head of customer support about the volume of complaints received during the period.",
    ),
    answer: "B",
    explanation:
      "External communication (criterion CC2.3) includes telling customers how to report failures, incidents, and complaints. Inspecting the documents and channels customers actually use, then tracing reported matters through the tracking system to resolution, shows both what customers are told and whether reports reach the right people. The whistleblower policy addresses personnel (internal communication), the response plan addresses investigation rather than reporting channels, and inquiry alone is not enough.",
  },
  {
    id: "isc-description-unverifiable-claim",
    blueprint: "III-A",
    skill: "Application",
    reference: desc,
    stem: [
      p("In comparing a draft SOC 2 system description with the description criteria, which statement would the service auditor most likely ask management to remove or revise?"),
    ],
    choices: choices(
      "\"Production data is encrypted at rest using AES-256.\"",
      "\"User entities are responsible for removing access for their own employees who leave.\"",
      "\"Our security is unbreakable and the best in the industry.\"",
      "\"Data center hosting is provided by Ostrava DC, presented using the carve-out method.\"",
    ),
    answer: "C",
    explanation:
      "A description is not presented in accordance with the description criteria if it contains statements that cannot be objectively evaluated, such as advertising claims. A specific, verifiable control statement belongs in the description (if the control is implemented), complementary user entity controls must be disclosed, and the description must identify carved-out subservice organizations and the method used.",
  },

  // III-B Considerations specific to reporting on a SOC engagement
  {
    id: "isc-cuec-effect-on-report",
    blueprint: "III-B",
    skill: "Remembering and Understanding",
    reference: report,
    stem: [
      p("A service organization's SOC 1 Type 2 description lists several complementary user entity controls (CUECs)."),
      p("Which statement about their effect on the service auditor's report is correct?"),
    ],
    choices: choices(
      "Their presence requires a qualified opinion, because the service auditor did not test them.",
      "The service auditor tests the CUECs at a sample of user entities before issuing the report.",
      "The opinion states that the control objectives are achieved only if user entities apply the CUECs.",
      "The CUECs are listed in the user auditor's report rather than in the service organization's description.",
    ),
    answer: "C",
    explanation:
      "CUECs are disclosed in the description, are not evaluated by the service auditor, and condition the opinion: the controls achieve the control objectives if user entities apply the complementary controls assumed in the design. Nearly every SOC report has CUECs, so their existence does not modify the opinion. A user auditor relying on the report must consider whether its client actually performs the relevant CUECs.",
  },
  {
    id: "isc-inclusive-method-assertions",
    blueprint: "III-B",
    skill: "Remembering and Understanding",
    reference: report,
    stem: [
      p("Which of the following is a feature of a SOC 2 report in which a subservice organization is presented using the inclusive method?"),
    ],
    choices: choices(
      "The description lists complementary subservice organization controls that the service auditor did not test.",
      "The report includes a written assertion from the subservice organization's management as well as the service organization's.",
      "Users must obtain the subservice organization's own SOC report to gain assurance over its controls.",
      "The opinion is conditioned on the subservice organization's controls operating as the service organization assumed.",
    ),
    answer: "B",
    explanation:
      "Under the inclusive method, the subservice organization's relevant controls are described, tested, and covered by the opinion, and its management provides its own written assertion. Listing untested complementary subservice organization controls, conditioning the opinion on them, and leaving users to obtain the vendor's own report are features of the carve-out method.",
  },
  {
    id: "isc-qualified-opinion-one-criterion",
    blueprint: "III-B",
    skill: "Remembering and Understanding",
    reference: report,
    stem: [
      p("In a SOC 2 Type 2 examination, the service auditor concludes that controls did not operate effectively to meet criterion CC6.2 during the period. The effect is material but confined to that criterion; the description meets the description criteria, and every other criterion is met."),
      p("Which opinion should the service auditor express?"),
    ],
    choices: choices(
      "An unmodified opinion with an emphasis-of-matter paragraph.",
      "A qualified opinion.",
      "An adverse opinion.",
      "A disclaimer of opinion.",
    ),
    answer: "B",
    explanation:
      "Under AT-C 205, a material matter that is confined to a specific part of the subject matter, such as one criterion, leads to a qualified (\"except for\") opinion, with a paragraph before the opinion describing the matter. An adverse opinion is for effects that are both material and pervasive, and a disclaimer is for a pervasive inability to obtain sufficient appropriate evidence. A material failure cannot be handled with an unmodified opinion.",
  },
  {
    id: "isc-disclaimer-scope-limitation",
    blueprint: "III-B",
    skill: "Remembering and Understanding",
    reference: report,
    stem: [
      p("Management of a service organization refuses to let the service auditor inspect access logs and change records for most of the systems in scope, and the service auditor cannot obtain sufficient appropriate evidence by other means. The possible effects are pervasive."),
      p("If the service auditor does not withdraw, which report should it issue?"),
    ],
    choices: choices(
      "An unmodified opinion with a paragraph describing the restriction.",
      "A qualified opinion on operating effectiveness only.",
      "An adverse opinion.",
      "A disclaimer of opinion.",
    ),
    answer: "D",
    explanation:
      "A scope limitation whose possible effects are pervasive leads to a disclaimer of opinion (or withdrawal where permitted). A qualified opinion fits a scope limitation whose possible effects are material but not pervasive. An adverse opinion requires the service auditor to have concluded that the description or controls fail to meet the criteria, which it cannot do without evidence.",
  },
  {
    id: "isc-test-result-exception-wording",
    blueprint: "III-B",
    skill: "Application",
    reference: report,
    stem: [
      p("A service organization's control requires user access to be removed within 24 hours of an employee's termination. The service auditor inspects access removal records for 40 terminations and finds that access was removed 3 days after termination in one case and 6 days after termination in another."),
      p("Which entry should appear in the results column of the SOC 2 Type 2 report for this test?"),
    ],
    choices: choices(
      "\"No exceptions noted.\"",
      "\"Minor exceptions noted, which are not considered significant to the criterion.\"",
      "\"Exceptions noted; management has since automated access removal, and the control now operates effectively.\"",
      "\"Exception noted: For 2 of the 40 terminations sampled, access was removed 3 and 6 days after termination.\"",
    ),
    answer: "D",
    explanation:
      "Test results state the number of items tested and the number and nature of the deviations, factually and without minimizing them, whether or not the service auditor concludes that the criterion was still met. Management's remediation is management's statement, not a finding of the service auditor, and belongs in a separate section of other information if management wants it included.",
  },
  {
    id: "isc-management-response-placement",
    blueprint: "III-B",
    skill: "Application",
    reference: report,
    stem: [
      p("Management of a service organization wants its SOC 2 Type 2 report to explain how it has remediated an exception the service auditor found in testing."),
      p("Where does that explanation ordinarily belong?"),
    ],
    choices: choices(
      "In a separate section of other information provided by the service organization, which the opinion does not cover.",
      "In the service auditor's description of tests and results, directly after the exception.",
      "In the opinion paragraph of the service auditor's report.",
      "In the restricted use paragraph of the service auditor's report.",
    ),
    answer: "A",
    explanation:
      "Management's responses to exceptions are management's statements, not the service auditor's findings, so they do not belong in the service auditor's tests and results or report. They are usually presented in a separate section of other information provided by the service organization, which the service auditor reads for material inconsistencies but does not cover in the opinion.",
  },
  {
    id: "isc-type2-report-elements",
    blueprint: "III-B",
    skill: "Application",
    reference: report,
    stem: [
      p("Which of the following would be included in a SOC 2 Type 2 service auditor's report but not in a SOC 2 Type 1 report?"),
    ],
    choices: choices(
      "An opinion on operating effectiveness throughout the period, and a reference to the description of tests and results.",
      "A statement that controls have inherent limitations, including the risk of projecting conclusions to future periods.",
      "An opinion on whether the controls were suitably designed to meet the applicable Trust Services Criteria.",
      "A paragraph that restricts the use of the report to the specified parties who understand the system.",
    ),
    answer: "A",
    explanation:
      "A Type 1 report covers the description and the suitability of design as of a date. A Type 2 report adds an opinion on operating effectiveness throughout the period and refers to the service auditor's description of tests of controls and results. Both types include a statement of inherent limitations, an opinion on design, and a restricted use paragraph.",
  },
];
