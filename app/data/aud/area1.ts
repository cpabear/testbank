import type { McqQuestion } from "~/exam/types";
import { choices, p } from "../build";

/**
 * AUD Area I: Ethics, Professional Responsibilities and General Principles
 * (15-25% of the section). Written for this project.
 */
const ch = "/aud/ethics-professional-responsibilities-and-general-principles";

export const audArea1: McqQuestion[] = [
  {
    id: "aud-unpaid-fees",
    blueprint: "I-A-1",
    skill: "Application",
    reference: `${ch}/code-of-professional-conduct`,
    stem: [
      p("A CPA firm audits the calendar-year financial statements of Ridgeline Co., a nonissuer. The firm expects to issue its report on the 20X5 statements on February 25, 20X6."),
      p("Under the AICPA Code of Professional Conduct, which of the following fees, if still unpaid when that report is issued, would impair the firm's independence?"),
    ],
    choices: choices(
      "Fees for tax compliance services the firm provided in January 20X5.",
      "Fees for the review of Ridgeline's September 30, 20X5, interim financial information.",
      "A progress billing for the 20X5 audit that was sent in December 20X5.",
      "Fees for a consulting engagement the firm completed in August 20X5.",
    ),
    answer: "A",
    explanation:
      "Independence is impaired if fees for any professional service rendered more than one year before the date of the current-year report remain unpaid when that report is issued (ET 1.230.010). Services rendered in January 20X5 are more than a year before February 25, 20X6. The other services were all rendered within the year before the report date.",
  },
  {
    id: "aud-self-review-threat",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: `${ch}/code-of-professional-conduct`,
    stem: [
      p("A CPA firm prepares its attest client's depreciation schedule and proposes the related journal entries, which management reviews and approves. The firm then audits the client's property and equipment balances."),
      p("Under the conceptual framework of the AICPA Code of Professional Conduct, which threat to independence does this arrangement most directly create?"),
    ],
    choices: choices(
      "Advocacy threat.",
      "Familiarity threat.",
      "Self-review threat.",
      "Undue influence threat.",
    ),
    answer: "C",
    explanation:
      "A self-review threat arises when a member evaluates the results of work the member's own firm performed, here a schedule and entries that the audit will then test. Advocacy involves promoting the client's position, familiarity comes from a long or close relationship, and undue influence comes from pressure by the client or others.",
  },
  {
    id: "aud-nonattest-ske",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: `${ch}/code-of-professional-conduct`,
    stem: [
      p("A CPA firm plans to perform nonattest services for a nonissuer attest client. Which of the following is a general requirement that must be met for the firm's independence not to be impaired?"),
    ],
    choices: choices(
      "The client's audit committee must preapprove each nonattest service before it begins.",
      "The client must designate an individual with suitable skill, knowledge, or experience to oversee the services.",
      "The individual who oversees the services must be able to perform or reperform them without the firm's help.",
      "The fee for the nonattest services may not exceed the fee for the attest engagement.",
    ),
    answer: "B",
    explanation:
      "The client must agree to assume all management responsibilities and to oversee the service through an individual, preferably in senior management, who has suitable skill, knowledge, or experience (ET 1.295.040). That individual need not be able to perform or reperform the service. Audit committee preapproval is an SEC and PCAOB requirement for issuers, and the Code sets no fee ratio.",
  },
  {
    id: "aud-close-relative-key-position",
    blueprint: "I-A-1",
    skill: "Application",
    reference: `${ch}/code-of-professional-conduct`,
    stem: [
      p("Under the AICPA Code of Professional Conduct, which of the following situations would impair the firm's independence with respect to an attest client?"),
    ],
    choices: choices(
      "The spouse of the audit manager on the engagement is employed as a receptionist by the client.",
      "The engagement partner's nondependent daughter holds shares of the client that are immaterial to her and give her no influence over the client.",
      "A partner in another office, who performs no services for the client and cannot influence the engagement, has a sister who is the client's chief financial officer.",
      "The audit senior assigned to the engagement has a brother who is the client's controller.",
    ),
    answer: "D",
    explanation:
      "Independence is impaired if an individual on the attest engagement team has a close relative (a parent, sibling, or nondependent child) in a key position with the client, and a controller holds a key position (ET 1.270.100). Immediate family may hold nonkey positions. A close relative's immaterial interest without significant influence does not impair independence, and the partner in another office is not a covered member.",
  },
  {
    id: "aud-contingent-fee-tax-return",
    blueprint: "I-A-1",
    skill: "Application",
    reference: `${ch}/code-of-professional-conduct`,
    stem: [
      p("A CPA in public practice performs no attest services for Halvorsen LLC. Under the AICPA Code of Professional Conduct, which of the following fee arrangements with Halvorsen is prohibited?"),
    ],
    choices: choices(
      "A fee set by a court in a bankruptcy proceeding in which the CPA is appointed.",
      "A fee based on the tax reduction obtained while representing Halvorsen in an examination by a revenue agent.",
      "A fee equal to 15% of the refund shown on an original income tax return the CPA prepares.",
      "A consulting fee equal to 10% of the cost savings from a redesigned purchasing process.",
    ),
    answer: "C",
    explanation:
      "A member may never prepare an original or amended tax return or a claim for a tax refund for a contingent fee, for any client (ET 1.510.001). Representation in an examination by a revenue agent is an express exception, fees fixed by courts are not contingent fees, and a contingent consulting fee is allowed for a client for whom the member performs no attest services.",
  },
  {
    id: "aud-sec-partner-rotation",
    blueprint: "I-A-2",
    skill: "Remembering and Understanding",
    reference: `${ch}/sec-pcaob-and-other-independence-rules`,
    stem: [
      p("Under the SEC's independence rules, the lead audit partner on the audit of an issuer must rotate off the engagement after serving for a specified number of consecutive years and may not return for a specified time-out period."),
      p("Which of the following correctly states those periods?"),
    ],
    choices: choices(
      "Five consecutive years of service, followed by a five-year time-out.",
      "Five consecutive years of service, followed by a two-year time-out.",
      "Seven consecutive years of service, followed by a two-year time-out.",
      "Seven consecutive years of service, followed by a five-year time-out.",
    ),
    answer: "A",
    explanation:
      "The lead audit partner and the concurring (engagement quality review) partner rotate after five consecutive years and then sit out for five years. Other audit partners rotate after seven years with a two-year time-out.",
  },
  {
    id: "aud-issuer-permitted-tax-services",
    blueprint: "I-A-2",
    skill: "Remembering and Understanding",
    reference: `${ch}/sec-pcaob-and-other-independence-rules`,
    stem: [
      p("Which of the following services may a registered public accounting firm provide to an issuer audit client without impairing its independence, provided the audit committee approves the service in advance?"),
    ],
    choices: choices(
      "Outsourced internal audit services related to internal control over financial reporting.",
      "Bookkeeping and preparation of the client's accounting records.",
      "Design and implementation of the client's financial information system.",
      "Preparation of the client's federal and state corporate income tax returns.",
    ),
    answer: "D",
    explanation:
      "The Sarbanes-Oxley Act and SEC rules prohibit an issuer's auditor from providing bookkeeping, financial information systems design and implementation, and internal audit outsourcing, among other services. Tax compliance services are permitted when the audit committee preapproves them, subject to the PCAOB's tax-service rules.",
  },
  {
    id: "aud-recruiting-key-position",
    blueprint: "I-A-1",
    skill: "Application",
    reference: `${ch}/code-of-professional-conduct`,
    stem: [
      p("An attest client of a CPA firm asks the firm for help with hiring. Under the AICPA Code of Professional Conduct, which of the following recruiting services would impair the firm's independence?"),
    ],
    choices: choices(
      "Advising the client on the general terms of employment for a newly created position.",
      "Searching for and screening candidates for the client's vacant chief financial officer position.",
      "Searching for candidates for an open accounts payable clerk position.",
      "Reviewing résumés to identify applicants who meet criteria the client has established.",
    ),
    answer: "B",
    explanation:
      "Under the Code's executive and employee recruiting interpretation, as revised and testable from April 2026, a covered member may advise on general terms of employment, search for candidates for nonkey positions, and review résumés against the client's criteria. Performing recruiting services for a key position, such as chief financial officer, impairs independence.",
  },
  {
    id: "aud-dol-plan-records",
    blueprint: "I-A-3",
    skill: "Remembering and Understanding",
    reference: `${ch}/sec-pcaob-and-other-independence-rules`,
    stem: [
      p("A CPA firm audits the financial statements of an employee benefit plan subject to ERISA. Under the Department of Labor's independence guidelines, which of the following would cause the firm not to be considered independent?"),
    ],
    choices: choices(
      "The firm also audits the financial statements of the plan sponsor.",
      "The plan sponsor, rather than the plan, pays the firm's audit fee.",
      "The firm maintains the plan's financial records during the period of the engagement.",
      "An actuary associated with the firm provides actuarial services to the plan.",
    ),
    answer: "C",
    explanation:
      "Under the DOL's interpretive bulletin on accountant independence, 29 CFR 2509.2022-01, an accountant is not independent if the accountant or the firm maintains financial records for the plan. The bulletin states that services by an actuary associated with the accountant do not impair independence, and auditing the sponsor or having the sponsor pay the fee is common and permitted.",
  },
  {
    id: "aud-gagas-management-responsibility",
    blueprint: "I-A-3",
    skill: "Remembering and Understanding",
    reference: "/aud/attestation-and-review-engagements/governmental-auditing",
    stem: [
      p("An auditor is performing a financial audit of a county in accordance with Government Auditing Standards. Which of the following activities would be a management responsibility that impairs the auditor's independence if the auditor performed it?"),
    ],
    choices: choices(
      "Deciding which of the auditor's recommendations the county will implement.",
      "Providing routine advice on how a new GASB statement applies to the county.",
      "Communicating identified significant deficiencies to those charged with governance.",
      "Testing the county's compliance with provisions of a grant agreement as part of the audit.",
    ),
    answer: "A",
    explanation:
      "Government Auditing Standards list deciding which recommendations to implement among the management responsibilities an auditor may not assume. Routine advice is part of the audit relationship, and communicating deficiencies and testing compliance are the auditor's own audit responsibilities.",
  },
  {
    id: "aud-skepticism-year-end-sales",
    blueprint: "I-B",
    skill: "Application",
    reference: `${ch}/professional-skepticism-and-professional-judgment`,
    stem: [
      p("During the audit of a nonissuer, an auditor notes that sales recorded in the last week of the year were about twice the normal weekly volume. The sales manager explains that customers ordered early to avoid a price increase that took effect on January 1."),
      p("Which of the following responses best demonstrates professional skepticism?"),
    ],
    choices: choices(
      "Accept the explanation, because the sales manager's explanations of unusual fluctuations proved accurate in prior audits.",
      "Corroborate the explanation, for example by inspecting the price-increase notice and shipping records for the late sales.",
      "Propose an adjustment to reverse the late-year sales, because a doubling of weekly volume is unusual for this client.",
      "Obtain a written representation from the sales manager confirming the explanation, and file it in the working papers.",
    ),
    answer: "B",
    explanation:
      "Professional skepticism means critically assessing evidence, neither assuming honesty from past experience nor assuming dishonesty. The auditor corroborates the explanation with evidence that bears on whether the sales occurred in the period. A written representation does not substitute for that evidence, and an adjustment needs evidence of a misstatement.",
  },
  {
    id: "aud-integrated-audit-materiality",
    blueprint: "I-C-1",
    skill: "Remembering and Understanding",
    reference: `${ch}/nature-and-scope-of-engagements`,
    stem: [
      p("In an audit of internal control over financial reporting that is integrated with an audit of a nonissuer's financial statements, which of the following is correct?"),
    ],
    choices: choices(
      "The opinion on internal control covers the effectiveness of controls throughout the entire period under audit rather than as of a specific date.",
      "The auditor may rely on controls tested in prior years without testing any of those controls again in the current year.",
      "The auditor need not obtain management's written assessment of internal control.",
      "The auditor uses the same materiality in planning the audit of internal control as in the audit of the financial statements.",
    ),
    answer: "D",
    explanation:
      "AU-C 940 requires the auditor to use the same materiality for both audits. The opinion on internal control is as of a specific date, the auditor must obtain evidence each year to support it, and management's assessment of internal control is a precondition for the engagement.",
  },
  {
    id: "aud-gagas-cpe",
    blueprint: "I-C-2",
    skill: "Remembering and Understanding",
    reference: "/aud/attestation-and-review-engagements/governmental-auditing",
    stem: [
      p("Which of the following describes the continuing professional education that Government Auditing Standards require of auditors who plan, direct, perform, or report on engagements under those standards?"),
    ],
    choices: choices(
      "80 hours every two years, at least 24 of them directly related to government auditing or the government environment.",
      "120 hours every three years, at least 40 of them directly related to government auditing or the government environment.",
      "40 hours every year, at least 20 of them directly related to government auditing or the government environment.",
      "24 hours every year directly related to government auditing, with no requirement for hours in other subjects.",
    ),
    answer: "A",
    explanation:
      "Government Auditing Standards require 80 hours of CPE every two years, with at least 20 hours in each year. At least 24 of the 80 hours must relate directly to government auditing, the government environment, or the specific environment in which the audited entity operates.",
  },
  {
    id: "aud-ssars-review-scope",
    blueprint: "I-C-3",
    skill: "Remembering and Understanding",
    reference: `${ch}/nature-and-scope-of-engagements`,
    stem: [
      p("A lender requires a nonissuer to provide limited assurance on its annual financial statements. The company has not engaged a CPA to audit those statements and engages a CPA firm to provide the assurance."),
      p("Which of the following standards govern the engagement?"),
    ],
    choices: choices(
      "Statements on Standards for Attestation Engagements (AT-C section 210, review engagements).",
      "AU-C section 930, reviews of interim financial information.",
      "Statements on Standards for Accounting and Review Services (AR-C section 90).",
      "PCAOB AS 4105, reviews of interim financial information.",
    ),
    answer: "C",
    explanation:
      "A review of a nonissuer's annual financial statements by an accountant who has not audited them is performed under SSARS, AR-C 90. AT-C 210 does not cover reviews of historical financial statements, AU-C 930 applies only to interim information reviewed by the entity's auditor, and AS 4105 applies to issuers.",
  },
  {
    id: "aud-preconditions-for-audit",
    blueprint: "I-D-1",
    skill: "Remembering and Understanding",
    reference: `${ch}/engagement-acceptance-and-terms`,
    stem: [
      p("Which of the following is a precondition for an audit of a nonissuer's financial statements?"),
    ],
    choices: choices(
      "Management agrees in advance to record every adjustment that the auditor proposes during the audit.",
      "Those charged with governance approve the audit fee before the engagement letter is signed.",
      "The entity has no material weaknesses in internal control at the start of the audit.",
      "Management acknowledges its responsibility to give the auditor access to all relevant information.",
    ),
    answer: "D",
    explanation:
      "The preconditions in AU-C 210 are an acceptable financial reporting framework and management's agreement that it is responsible for the financial statements, for the related internal control, and for giving the auditor access to information and personnel. Management is not required to agree to record every proposed adjustment, and neither fee approval nor the absence of material weaknesses is a precondition.",
  },
  {
    id: "aud-predecessor-refusal",
    blueprint: "I-D-2",
    skill: "Application",
    reference: `${ch}/engagement-acceptance-and-terms`,
    stem: [
      p("A prospective client asks a CPA firm to audit its financial statements, which were audited by another firm last year. Management refuses to authorize the predecessor auditor to respond fully to the firm's inquiries."),
      p("What should the firm do?"),
    ],
    choices: choices(
      "Contact the predecessor auditor anyway, because communication between the two auditors is required before acceptance.",
      "Inquire about the reasons and consider the implications in deciding whether to accept the engagement.",
      "Accept the engagement and plan to qualify the opinion because of a limitation on the scope of the audit.",
      "Accept the engagement and communicate with the predecessor after the audit report has been issued.",
    ),
    answer: "B",
    explanation:
      "Under AU-C 210, as amended by SAS 147, the auditor asks management to authorize the predecessor to respond. If management refuses or limits the response, the auditor inquires about the reasons and considers the implications in deciding whether to accept. Contacting the predecessor without consent would breach confidentiality, and the refusal is not by itself a reason to qualify the opinion.",
  },
  {
    id: "aud-documentation-after-completion",
    blueprint: "I-E",
    skill: "Application",
    reference: `${ch}/engagement-documentation`,
    stem: [
      p("After the documentation completion date of an audit of a nonissuer, the auditor determines that a working paper should be added to the file to explain a procedure performed before the report date."),
      p("Which of the following is appropriate?"),
    ],
    choices: choices(
      "Add the working paper, documenting when and by whom it was added and reviewed, why, and any effect on conclusions.",
      "Add the working paper and remove the superseded drafts from the file so that the file stays consistent.",
      "Replace the original working paper with a revised version, without any notation, because the opinion does not change.",
      "Make no addition, because audit documentation may not be changed after the documentation completion date.",
    ),
    answer: "A",
    explanation:
      "AU-C 230 permits additions after the documentation completion date if the auditor documents when and by whom the changes were made and reviewed, the specific reasons, and the effect on conclusions. Documentation may not be deleted or discarded before the end of the retention period.",
  },
  {
    id: "aud-tcwg-planned-scope",
    blueprint: "I-F-1",
    skill: "Application",
    reference: `${ch}/communication-with-management-and-governance`,
    stem: [
      p("In an audit of a nonissuer, which of the following matters is the auditor least likely to communicate to those charged with governance?"),
    ],
    choices: choices(
      "Significant difficulties encountered in dealing with management during the audit.",
      "Disagreements with management about accounting matters.",
      "Uncorrected misstatements and their effect on the opinion.",
      "The specific procedures and dates planned for the inventory observation.",
    ),
    answer: "D",
    explanation:
      "AU-C 260 requires an overview of the planned scope and timing of the audit, but detailed procedures and their timing are not communicated, because doing so could make the procedures predictable and less effective. Significant difficulties, disagreements with management, and uncorrected misstatements must be communicated.",
  },
  {
    id: "aud-no-significant-deficiencies-letter",
    blueprint: "I-F-2",
    skill: "Remembering and Understanding",
    reference: `${ch}/communication-with-management-and-governance`,
    stem: [
      p("Which of the following statements about communicating internal control matters identified in an audit of a nonissuer is correct?"),
    ],
    choices: choices(
      "Significant deficiencies may be communicated orally if management is already aware of them.",
      "The written communication must be delivered before the auditor's report is released.",
      "The auditor should not issue a written communication stating that no significant deficiencies were identified.",
      "Deficiencies that are neither significant deficiencies nor material weaknesses must be reported in writing to those charged with governance.",
    ),
    answer: "C",
    explanation:
      "AU-C 265 prohibits a written statement that no significant deficiencies were identified, because readers could take it as assurance about internal control. Significant deficiencies and material weaknesses must be communicated in writing, even if management already knows of them, by no later than 60 days after the report release date. Lesser deficiencies are communicated to management in writing or orally.",
  },
  {
    id: "aud-eq-reviewer-eligibility",
    blueprint: "I-G",
    skill: "Application",
    reference: `${ch}/quality-management`,
    stem: [
      p("A CPA firm's policies require an engagement quality review of the audit of Larkspur Co., a nonissuer. Under the AICPA's quality management standards, which of the following individuals is most appropriate to appoint as the engagement quality reviewer?"),
    ],
    choices: choices(
      "The partner who served as engagement partner on the Larkspur audit in the immediately preceding year.",
      "A partner in another office with the needed competence and authority and no involvement with Larkspur.",
      "The audit manager assigned to the Larkspur engagement team, who knows the client's business best.",
      "A manager in the same office whose annual performance evaluation is prepared by the Larkspur engagement partner.",
    ),
    answer: "B",
    explanation:
      "SQMS 2 requires the reviewer to have the competence, capabilities, and authority for the role and to be objective. A former engagement partner must observe a two-year cooling-off period before reviewing the same engagement. A member of the engagement team cannot review the team's own judgments, and a reviewer evaluated by the engagement partner faces a threat to objectivity.",
  },
];
