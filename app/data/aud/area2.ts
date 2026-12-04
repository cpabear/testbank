import type { McqQuestion } from "~/exam/types";
import { choices, p } from "../build";

/**
 * AUD Area II: Assessing Risk and Developing a Planned Response (25-35% of the
 * section). Written for this project.
 */
const plan = "/aud/audit-planning-and-risk-assessment";
const ic = "/aud/internal-control";

export const audArea2: McqQuestion[] = [
  {
    id: "aud-overall-strategy-content",
    blueprint: "II-A-1",
    skill: "Remembering and Understanding",
    reference: `${plan}/planning-the-audit`,
    stem: [
      p("In an audit of a nonissuer, which of the following is most likely to be set out in the overall audit strategy rather than in the detailed audit plan?"),
    ],
    choices: choices(
      "The sample size to use when testing cash disbursements for proper authorization.",
      "Assigning experienced staff and a valuation specialist to the high-risk goodwill area.",
      "The specific further audit procedures to be performed for the existence assertion for accounts receivable.",
      "The timing of the tests of details of inventory pricing at the warehouse locations.",
    ),
    answer: "B",
    explanation:
      "The overall strategy sets the scope, timing, and direction of the audit, including the nature, timing, and extent of resources to deploy for specific areas (AU-C 300). The audit plan sets out the nature, timing, and extent of the planned procedures at the assertion level, such as sample sizes and specific tests.",
  },
  {
    id: "aud-gross-margin-analytics",
    blueprint: "II-A-2",
    skill: "Analysis",
    reference: "/aud/audit-evidence-and-procedures/analytical-procedures",
    stem: [
      p("While performing planning analytical procedures for a nonissuer distributor, an auditor notes that gross margin rose from 32% last year to 41% this year. Selling prices, product mix, and purchase costs were stable throughout both years."),
      p("Which of the following misstatements would best explain the change?"),
    ],
    choices: choices(
      "Purchases received in the last week of the year were recorded but excluded from the physical count.",
      "Sales returns processed in December were recorded twice.",
      "Freight-in costs were charged to cost of goods sold instead of being added to inventory.",
      "Ending inventory is overstated.",
    ),
    answer: "D",
    explanation:
      "Overstated ending inventory understates cost of goods sold and so raises gross margin. Recording purchases while leaving the goods out of the count, recording returns twice, and charging freight-in straight to cost of goods sold would all lower gross margin.",
  },
  {
    id: "aud-elastic-demand-inventory",
    blueprint: "II-B-1",
    skill: "Analysis",
    reference: `${plan}/understanding-the-entity-and-its-environment`,
    stem: [
      p("An auditor learns that demand for a client's main product is highly price elastic. During the year a competitor began selling a close substitute at a lower price, and the client has kept its prices unchanged."),
      p("For which of the following is the risk of material misstatement most likely to have increased?"),
    ],
    choices: choices(
      "Valuation of inventory.",
      "Completeness of accounts payable.",
      "Occurrence of payroll expense.",
      "Existence of property and equipment.",
    ),
    answer: "A",
    explanation:
      "With elastic demand, holding prices above a cheaper substitute should cause a large drop in units sold. Unsold or slow-moving goods may need to be written down to net realizable value, which raises the risk for the valuation of inventory.",
  },
  {
    id: "aud-governance-oversight",
    blueprint: "II-B-2",
    skill: "Remembering and Understanding",
    reference: `${plan}/understanding-the-entity-and-its-environment`,
    stem: [
      p("Which of the following would an auditor most likely regard as evidence of effective oversight by those charged with governance?"),
    ],
    choices: choices(
      "The chief executive officer also chairs the board of directors and its audit committee.",
      "The board of directors meets once each year and relies on summaries prepared by management to perform its oversight.",
      "An audit committee of independent directors meets regularly with the auditors without management present.",
      "The audit committee is made up of former officers who retired from the company during the past year.",
    ),
    answer: "C",
    explanation:
      "Effective oversight comes from independent members who are active and can raise concerns away from management. A chief executive who leads the oversight bodies, infrequent meetings that depend on management's summaries, and recently retired officers all weaken independence from management.",
  },
  {
    id: "aud-coso-control-activities",
    blueprint: "II-C-1",
    skill: "Remembering and Understanding",
    reference: `${ic}/coso-framework`,
    stem: [
      p("Under the COSO Internal Control - Integrated Framework, the principle that an organization selects and develops general control activities over technology to support the achievement of objectives belongs to which component of internal control?"),
    ],
    choices: choices(
      "Control environment.",
      "Risk assessment.",
      "Information and communication.",
      "Control activities.",
    ),
    answer: "D",
    explanation:
      "Control activities carry three COSO principles: selecting and developing control activities, selecting and developing general controls over technology, and deploying control activities through policies and procedures.",
  },
  {
    id: "aud-itgc-program-change",
    blueprint: "II-C-2",
    skill: "Remembering and Understanding",
    reference: `${ic}/information-technology-controls`,
    stem: [
      p("Which of the following is an IT general control rather than an application control?"),
    ],
    choices: choices(
      "An edit check that rejects sales orders with an invalid customer number.",
      "A requirement that program changes be tested and approved before they are moved into production.",
      "Batch totals that are compared before and after payroll data is processed.",
      "An automated match of purchase orders, receiving reports, and invoices before payment.",
    ),
    answer: "B",
    explanation:
      "IT general controls apply across systems and support the continued operation of application controls. Program change management, access security, and computer operations are examples. Edit checks, batch totals, and automated three-way matches operate within a specific application.",
  },
  {
    id: "aud-weak-control-environment-response",
    blueprint: "II-C-2",
    skill: "Analysis",
    reference: `${plan}/risk-assessment-procedures`,
    stem: [
      p("In an audit of a nonissuer, the auditor concludes that the entity's control environment is ineffective. Which of the following is the most appropriate response?"),
    ],
    choices: choices(
      "Perform more audit procedures as of the period end rather than at an interim date.",
      "Rely more heavily on tests of controls performed at an interim date.",
      "Replace substantive analytical procedures with inquiries of management.",
      "Assess control risk below the maximum, because entity-level controls do not affect relevant assertions.",
    ),
    answer: "A",
    explanation:
      "Deficiencies in the control environment reduce the auditor's confidence in internal control and in evidence generated within the entity. AU-C 330 lists responses such as performing more procedures as of the period end, obtaining more extensive evidence from substantive procedures, and including more locations.",
  },
  {
    id: "aud-segregation-cash-receipts",
    blueprint: "II-C-3",
    skill: "Analysis",
    reference: `${ic}/business-processes-and-walkthroughs`,
    stem: [
      p("Which of the following situations represents the most serious weakness in segregation of duties?"),
    ],
    choices: choices(
      "The treasurer signs checks after reviewing the supporting documents and mails the checks directly to payees.",
      "The payroll department prepares the payroll from approved time records, and the treasurer signs the payroll checks.",
      "An employee who receives customer remittances also posts them to customer accounts and issues credit memos.",
      "Warehouse employees count the inventory, and the controller compares the counts with the perpetual records.",
    ),
    answer: "C",
    explanation:
      "Custody of cash combined with recording receipts and authorizing credit memos lets one person take payments and hide the theft, for example by lapping or by writing off the balance. The other arrangements keep authorization, custody, and recording apart.",
  },
  {
    id: "aud-three-way-match",
    blueprint: "II-C-3",
    skill: "Application",
    reference: `${ic}/business-processes-and-walkthroughs`,
    stem: [
      p("Which of the following controls would most effectively prevent an entity from paying for goods that it has not received?"),
    ],
    choices: choices(
      "Purchase orders are prenumbered, and the purchasing manager accounts for the numerical sequence each month.",
      "Before payment, a clerk matches each vendor invoice to the purchase order and the receiving report.",
      "Supporting documents are stamped paid and canceled when the treasurer signs the related checks.",
      "Changes to the vendor master file are restricted to the purchasing manager and logged by the system.",
    ),
    answer: "B",
    explanation:
      "Matching the invoice to an approved purchase order and to a receiving report before payment confirms that the goods were ordered and received. Accounting for prenumbered purchase orders addresses completeness, canceling documents prevents duplicate payment, and giving master-file changes to the purchasing manager is itself a segregation concern.",
  },
  {
    id: "aud-billing-on-shipment-occurrence",
    blueprint: "II-C-3",
    skill: "Application",
    reference: `${ic}/business-processes-and-walkthroughs`,
    stem: [
      p("An entity's billing system generates an invoice and records a sale only when the shipping department enters a bill of lading for goods that have left the warehouse."),
      p("This control most directly addresses which assertion about sales?"),
    ],
    choices: choices(
      "Completeness.",
      "Classification.",
      "Valuation.",
      "Occurrence.",
    ),
    answer: "D",
    explanation:
      "Recording a sale only when there is evidence of shipment prevents fictitious sales, which addresses occurrence. Completeness would be addressed by a control that every shipment is billed, such as accounting for the sequence of prenumbered bills of lading.",
  },
  {
    id: "aud-soc1-carve-out",
    blueprint: "II-C-4",
    skill: "Analysis",
    reference: `${ic}/soc-reports`,
    stem: [
      p("A user auditor obtains a SOC 1 type 2 report on a payroll service organization. The service organization uses a subservice organization for data hosting, and the report presents that subservice organization using the carve-out method."),
      p("Which of the following is correct?"),
    ],
    choices: choices(
      "The subservice organization's controls are tested by the service auditor as if they were the service organization's own.",
      "The user auditor may not use the report, because a carve-out report is restricted to the service organization's management.",
      "The subservice organization's controls are excluded, so the user auditor may need evidence about them from another source.",
      "The user auditor should refer to the service auditor's report in an unmodified opinion on the user entity's statements.",
    ),
    answer: "C",
    explanation:
      "Under the carve-out method, the subservice organization's control objectives and related controls are excluded from the description and from the service auditor's tests. If those controls matter, the user auditor obtains evidence elsewhere, such as the subservice organization's own SOC 1 report. The inclusive method would include them, and the user auditor does not refer to the service auditor in an unmodified opinion.",
  },
  {
    id: "aud-soc2-type2",
    blueprint: "II-C-4",
    skill: "Remembering and Understanding",
    reference: `${ic}/soc-reports`,
    stem: [
      p("A company's management wants a detailed report on whether a cloud provider's controls over the security, availability, and confidentiality of customer data were suitably designed and operated effectively over the past year. The report should include a description of the service auditor's tests of controls and their results."),
      p("Which report best meets this need?"),
    ],
    choices: choices(
      "A SOC 2 type 2 report.",
      "A SOC 2 type 1 report.",
      "A SOC 1 type 2 report.",
      "A SOC 3 report.",
    ),
    answer: "A",
    explanation:
      "SOC 2 reports address controls relevant to the trust services criteria (security, availability, processing integrity, confidentiality, and privacy). A type 2 report covers operating effectiveness over a period and describes the tests and results. A type 1 report stops at design as of a date, SOC 1 addresses controls relevant to user entities' financial reporting, and a SOC 3 report is a general-use report without the detailed tests.",
  },
  {
    id: "aud-override-journal-entries",
    blueprint: "II-C-5",
    skill: "Remembering and Understanding",
    reference: `${ic}/limitations-of-controls-and-management-override`,
    stem: [
      p("Which of the following procedures must an auditor of a nonissuer perform in every audit to address the risk of management override of controls?"),
    ],
    choices: choices(
      "Confirm every customer balance that exceeds performance materiality at year end.",
      "Perform a surprise count of petty cash and undeposited receipts at the main office.",
      "Interview every employee who has access to post entries in the general ledger system.",
      "Test the appropriateness of journal entries and other adjustments.",
    ),
    answer: "D",
    explanation:
      "AU-C 240 requires three responses to management override in every audit: testing journal entries and other adjustments, reviewing accounting estimates for bias, and evaluating the business rationale for significant unusual transactions. The other procedures may be useful but are not required in every audit.",
  },
  {
    id: "aud-materiality-nfp-benchmark",
    blueprint: "II-D-1",
    skill: "Application",
    reference: `${plan}/materiality`,
    stem: [
      p("An auditor is determining materiality for the financial statements as a whole of a not-for-profit organization that is funded mainly by contributions and spends nearly all of them on programs each year."),
      p("Which of the following benchmarks is most appropriate?"),
    ],
    choices: choices(
      "Change in net assets.",
      "Cash and cash equivalents.",
      "Total expenses.",
      "Net assets with donor restrictions.",
    ),
    answer: "C",
    explanation:
      "For a not-for-profit entity, users focus on how resources are raised and spent, so total revenues or total expenses are common benchmarks (AU-C 320). The change in net assets is small and volatile for an organization that spends what it raises, and the other amounts do not reflect its activity.",
  },
  {
    id: "aud-materiality-normalized-income",
    blueprint: "II-D-1",
    skill: "Application",
    reference: `${plan}/materiality`,
    stem: [
      p("A nonissuer reports pretax income of $2,400,000, which includes a $600,000 gain on the sale of a division. The auditor concludes that normalized pretax income, which excludes the unusual and nonrecurring gain, is the appropriate benchmark, and sets overall materiality at 5% of it."),
      p("What amount is overall materiality?"),
    ],
    choices: choices("$30,000", "$90,000", "$120,000", "$150,000"),
    answer: "B",
    explanation:
      "Normalized pretax income is $2,400,000 - $600,000 = $1,800,000, and 5% of that is $90,000. $120,000 uses reported income, $150,000 adds the gain instead of removing it, and $30,000 is 5% of the gain alone.",
  },
  {
    id: "aud-performance-materiality-factors",
    blueprint: "II-D-2",
    skill: "Analysis",
    reference: `${plan}/materiality`,
    stem: [
      p("Which of the following circumstances would most likely lead an auditor to set performance materiality at a lower percentage of overall materiality?"),
    ],
    choices: choices(
      "Numerous misstatements were identified in the prior-year audit, several of them late in the engagement.",
      "The entity's accounting staff has had very little turnover for several years, including the controller.",
      "Management has promptly corrected all misstatements identified in the audits of prior years.",
      "Few misstatements were found in prior audits, and controls over financial reporting are effective.",
    ),
    answer: "A",
    explanation:
      "Performance materiality reflects the auditor's understanding of the entity and the nature and extent of misstatements found in previous audits, and so the auditor's expectations for the current period (AU-C 320). A history of many misstatements calls for a lower percentage. The other circumstances support a higher one.",
  },
  {
    id: "aud-inherent-risk-factors",
    blueprint: "II-E",
    skill: "Remembering and Understanding",
    reference: `${plan}/risk-assessment-procedures`,
    stem: [
      p("Under AICPA standards, which of the following is an inherent risk factor that an auditor considers when assessing the risk of material misstatement at the assertion level?"),
    ],
    choices: choices(
      "Detection risk.",
      "Sampling risk.",
      "Tolerable deviation rate.",
      "Subjectivity.",
    ),
    answer: "D",
    explanation:
      "AU-C 315, as revised by SAS 145, names complexity, subjectivity, change, uncertainty, and susceptibility to misstatement due to management bias or fraud as inherent risk factors. Detection risk and sampling risk concern the auditor's procedures, and a tolerable deviation rate is a sampling parameter.",
  },
  {
    id: "aud-significant-risk-definition",
    blueprint: "II-E",
    skill: "Remembering and Understanding",
    reference: `${plan}/risk-assessment-procedures`,
    stem: [
      p("Under AICPA standards, a significant risk is best described as an identified risk of material misstatement"),
    ],
    choices: choices(
      "for which the combined assessment of inherent and control risk is the highest of all the risks identified.",
      "for which the assessment of inherent risk is close to the upper end of the spectrum of inherent risk.",
      "for which the auditor has concluded that internal control is ineffective.",
      "that relates to an account whose balance exceeds overall materiality.",
    ),
    answer: "B",
    explanation:
      "SAS 145 defines a significant risk by its inherent risk: the combination of likelihood and magnitude places it close to the upper end of the spectrum of inherent risk, or another AU-C section requires it to be treated as significant. Controls do not enter into the determination, and an account's size alone does not make a risk significant.",
  },
  {
    id: "aud-significant-risk-tests-of-details",
    blueprint: "II-E",
    skill: "Application",
    reference: `${plan}/risk-assessment-procedures`,
    stem: [
      p("An auditor of a nonissuer has identified a significant risk relating to revenue cutoff. The auditor does not plan to rely on controls, so the response will consist only of substantive procedures."),
      p("Those substantive procedures must include"),
    ],
    choices: choices(
      "substantive analytical procedures only.",
      "inquiries of management and those charged with governance.",
      "tests of details.",
      "tests of the operating effectiveness of controls in the current period.",
    ),
    answer: "C",
    explanation:
      "When the approach to a significant risk consists only of substantive procedures, those procedures must include tests of details (AU-C 330). Analytical procedures alone are not enough, inquiry alone is never sufficient, and testing controls is required only if the auditor plans to rely on them.",
  },
  {
    id: "aud-control-risk-maximum",
    blueprint: "II-E",
    skill: "Application",
    reference: `${plan}/risk-assessment-procedures`,
    stem: [
      p("In an audit of a nonissuer, the auditor has evaluated the design and implementation of controls over payroll but does not plan to test their operating effectiveness."),
      p("How should the auditor assess control risk for the related assertions?"),
    ],
    choices: choices(
      "So that the assessed risk of material misstatement equals the assessment of inherent risk.",
      "Below the maximum, because the controls were found to be suitably designed and implemented.",
      "At a low level, provided that walkthroughs revealed no exceptions.",
      "Control risk is not assessed when controls are not tested; only detection risk is set.",
    ),
    answer: "A",
    explanation:
      "Under AU-C 315, as revised by SAS 145, if the auditor does not plan to test the operating effectiveness of controls, control risk is assessed so that the risk of material misstatement equals the inherent risk assessment, which is in effect the maximum. Evidence of design and implementation does not show that a control operated effectively.",
  },
  {
    id: "aud-fraud-incentive-pressure",
    blueprint: "II-E",
    skill: "Remembering and Understanding",
    reference: `${plan}/fraud-risk`,
    stem: [
      p("Which of the following is a fraud risk factor relating to incentives or pressures to commit fraudulent financial reporting?"),
    ],
    choices: choices(
      "Significant transactions with related parties outside the normal course of business.",
      "A large part of management's compensation depends on meeting aggressive earnings targets.",
      "Ineffective monitoring of controls by those charged with governance.",
      "Management shows little regard for the importance of internal control.",
    ),
    answer: "B",
    explanation:
      "Compensation tied to aggressive targets creates an incentive or pressure. Significant unusual related party transactions and ineffective monitoring create opportunities, and disregard for internal control reflects attitudes or rationalizations.",
  },
  {
    id: "aud-fraud-response-inventory",
    blueprint: "II-E",
    skill: "Analysis",
    reference: `${plan}/fraud-risk`,
    stem: [
      p("An auditor of a nonissuer identifies a risk of material misstatement due to fraud relating to the existence of inventory held at several warehouses. Which of the following is the most appropriate response?"),
    ],
    choices: choices(
      "Observe the counts at all locations, at or near the period end, and visit some locations unannounced.",
      "Accept management's count results for locations the auditor does not visit.",
      "Observe counts at an interim date and roll them forward using the perpetual records without further testing.",
      "Raise the threshold for investigating differences between test counts and the client's counts.",
    ),
    answer: "A",
    explanation:
      "AU-C 240 gives as examples of responses to a fraud risk over inventory quantities observing counts at all locations simultaneously or unannounced and counting at or near the period end. The other options reduce the persuasiveness of the evidence when the assessed risk calls for more.",
  },
  {
    id: "aud-detection-risk-calculation",
    blueprint: "II-E",
    skill: "Application",
    reference: `${plan}/risk-assessment-procedures`,
    stem: [
      p("An auditor wants to limit audit risk for an assertion to 3%. The auditor assesses inherent risk at 60% and control risk at 50%."),
      p("Using the audit risk model, what is the acceptable level of detection risk?"),
    ],
    choices: choices("0.9%", "1.8%", "6%", "10%"),
    answer: "D",
    explanation:
      "Audit risk = inherent risk x control risk x detection risk, so detection risk = 3% / (60% x 50%) = 3% / 30% = 10%. Multiplying instead of dividing gives 0.9%, and ignoring one of the two risks gives 1.8% or 6%.",
  },
  {
    id: "aud-internal-audit-direct-assistance",
    blueprint: "II-F",
    skill: "Application",
    reference: "/aud/audit-evidence-and-procedures/using-the-work-of-others",
    stem: [
      p("An external auditor of a nonissuer plans to use internal auditors to provide direct assistance. For which of the following tasks may the external auditor not use them?"),
    ],
    choices: choices(
      "Performing tests of controls that the external auditor designs, directs, supervises, and reviews.",
      "Making test counts during the observation of the physical inventory.",
      "Evaluating the significant assumptions in management's goodwill impairment estimate.",
      "Compiling schedules of data that the external auditor will then test.",
    ),
    answer: "C",
    explanation:
      "AU-C 610 prohibits using internal auditors for direct assistance on procedures that involve significant judgments in the audit, such as evaluating significant estimates, or that relate to higher assessed risks needing more than limited judgment. Directed and supervised tests, test counts, and compiling schedules are acceptable.",
  },
  {
    id: "aud-specialist-objectivity",
    blueprint: "II-F",
    skill: "Application",
    reference: "/aud/audit-evidence-and-procedures/using-the-work-of-others",
    stem: [
      p("An auditor engages an external valuation specialist to help evaluate the fair value of a client's real estate. The auditor learns that the specialist's brother is the client's chief financial officer."),
      p("This information is most relevant to the auditor's evaluation of the specialist's"),
    ],
    choices: choices(
      "competence.",
      "objectivity.",
      "capabilities.",
      "understanding of the field of expertise.",
    ),
    answer: "B",
    explanation:
      "AU-C 620 requires the auditor to evaluate an auditor's specialist's competence, capabilities, and objectivity. A family relationship with the client's management is an interest or relationship that may threaten objectivity. It says nothing about the specialist's skill.",
  },
  {
    id: "aud-direct-effect-law",
    blueprint: "II-G-1",
    skill: "Remembering and Understanding",
    reference: `${plan}/compliance-with-laws-and-regulations`,
    stem: [
      p("Which of the following laws is generally recognized as having a direct effect on the determination of material amounts and disclosures in a company's financial statements?"),
    ],
    choices: choices(
      "Occupational safety and health regulations.",
      "Environmental protection laws.",
      "Antitrust laws.",
      "Federal income tax laws.",
    ),
    answer: "D",
    explanation:
      "AU-C 250 gives tax and pension laws as examples of laws with a direct effect on amounts and disclosures, for which the auditor obtains sufficient appropriate evidence of compliance. Safety, environmental, and antitrust laws are other laws, for which the auditor performs limited procedures such as inquiry and inspection of correspondence.",
  },
  {
    id: "aud-estimate-higher-inherent-risk",
    blueprint: "II-G-2",
    skill: "Analysis",
    reference: "/aud/auditing-specific-accounts-and-transactions/auditing-accounting-estimates",
    stem: [
      p("Which of the following characteristics of an accounting estimate most likely indicates a higher inherent risk?"),
    ],
    choices: choices(
      "The measurement depends on significant unobservable inputs projected over a long forecast period.",
      "The estimate is calculated with a simple formula from observable market inputs.",
      "The estimate is settled in cash shortly after the period end.",
      "The method is unchanged from prior years, and prior outcomes were close to the estimates.",
    ),
    answer: "A",
    explanation:
      "SAS 143 links inherent risk for estimates to estimation uncertainty, complexity, and subjectivity. Unobservable inputs and long forecast horizons raise all three. Simple formulas with observable inputs, quick settlement, and a consistent method with accurate past outcomes indicate lower risk.",
  },
  {
    id: "aud-related-party-arms-length",
    blueprint: "II-G-3",
    skill: "Evaluation",
    reference: "/aud/auditing-specific-accounts-and-transactions/auditing-related-parties",
    stem: [
      p("A nonissuer's notes to the financial statements state that a lease of office space from the company's majority shareholder was made on terms equivalent to those in an arm's-length transaction."),
      p("Which of the following is the auditor's appropriate course of action?"),
    ],
    choices: choices(
      "Accept the statement, because the lease was approved by the board of directors, including its independent members.",
      "Request that management remove the statement, because such assertions are not permitted in the notes.",
      "Add a paragraph to the auditor's report stating that the auditor did not verify the terms of the lease.",
      "Obtain evidence supporting the statement and consider the effect on the report if it cannot be supported.",
    ),
    answer: "D",
    explanation:
      "AU-C 550 requires the auditor to obtain sufficient appropriate evidence about a management assertion that a related party transaction was on arm's-length terms. If the assertion cannot be supported and management will not modify the disclosure, the auditor considers the implications for the report. Board approval is not evidence of the terms.",
  },
  {
    id: "aud-single-audit-threshold",
    blueprint: "II-G-4",
    skill: "Remembering and Understanding",
    reference: "/aud/attestation-and-review-engagements/uniform-guidance-for-single-audits",
    stem: [
      p("Under the Uniform Guidance, a non-federal entity must have a single audit or a program-specific audit for a fiscal year beginning on or after October 1, 2024, if it expends federal awards during that year of at least"),
    ],
    choices: choices("$500,000", "$750,000", "$1,000,000", "$25,000,000"),
    answer: "C",
    explanation:
      "The 2024 revision of 2 CFR 200 raised the single audit threshold from $750,000 to $1,000,000 of federal awards expended, for fiscal years beginning on or after October 1, 2024.",
  },
  {
    id: "aud-major-program-coverage",
    blueprint: "II-G-4",
    skill: "Application",
    reference: "/aud/attestation-and-review-engagements/uniform-guidance-for-single-audits",
    stem: [
      p("A city expends $20 million of federal awards. It does not qualify as a low-risk auditee because its prior single audit reported a material weakness in internal control over a major program."),
      p("The programs the auditor selects as major programs must, in total, cover at least what percentage of the city's total federal awards expended?"),
    ],
    choices: choices("20%", "40%", "50%", "75%"),
    answer: "B",
    explanation:
      "Under the percentage-of-coverage rule, major programs must cover at least 40% of total federal awards expended, or 20% for a low-risk auditee. Because the city is not a low-risk auditee, 40% applies.",
  },
];
