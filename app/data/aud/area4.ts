import type { McqQuestion } from "~/exam/types";
import { choices, p } from "../build";

/**
 * AUD Area IV: Forming Conclusions and Reporting (10-20% of the section).
 * Written for this project.
 */
const rep = "/aud/completing-the-audit-and-reporting";
const att = "/aud/attestation-and-review-engagements";

export const audArea4: McqQuestion[] = [
  {
    id: "aud-disclaimer-inventory-scope",
    blueprint: "IV-A",
    skill: "Application",
    reference: `${rep}/audit-reports-unmodified-and-modified-opinions`,
    stem: [
      p("An auditor was engaged after year end to audit a nonissuer whose inventory makes up 60% of total assets and drives cost of sales. The auditor could not observe the year-end count, and no alternative procedures could provide sufficient appropriate evidence about the inventory quantities."),
      p("Which opinion should the auditor express?"),
    ],
    choices: choices(
      "An adverse opinion.",
      "A qualified opinion.",
      "An unmodified opinion with an emphasis-of-matter paragraph.",
      "A disclaimer of opinion.",
    ),
    answer: "D",
    explanation:
      "When the auditor cannot obtain sufficient appropriate evidence and the possible effects are both material and pervasive, the auditor disclaims an opinion (AU-C 705). A qualified opinion fits a scope limitation that is material but not pervasive, and an adverse opinion addresses misstatements, not a lack of evidence.",
  },
  {
    id: "aud-going-concern-report-section",
    blueprint: "IV-A",
    skill: "Application",
    reference: `${rep}/going-concern`,
    stem: [
      p("An auditor of a nonissuer concludes that substantial doubt about the entity's ability to continue as a going concern remains after considering management's plans. The financial statements disclose the matter adequately."),
      p("How should the auditor report?"),
    ],
    choices: choices(
      "Express a qualified opinion because of the uncertainty about the entity's ability to continue.",
      "Express an unmodified opinion and add a separate section on substantial doubt about going concern.",
      "Express an adverse opinion, because the entity may not be able to continue in operation.",
      "Express an unmodified opinion with no reference to the matter, because the disclosure is adequate.",
    ),
    answer: "B",
    explanation:
      "Under AU-C 570, when substantial doubt remains and the disclosure is adequate, the opinion is unmodified and the report includes a separate going concern section. Inadequate disclosure would be a misstatement leading to a qualified or adverse opinion.",
  },
  {
    id: "aud-change-in-principle-emphasis",
    blueprint: "IV-E-1",
    skill: "Application",
    reference: `${rep}/comparative-statements-and-consistency`,
    stem: [
      p("A nonissuer changed its inventory method from FIFO to weighted average. The change is justified, accounted for properly, adequately disclosed, and has a material effect on the comparative financial statements."),
      p("How should the change affect the auditor's report?"),
    ],
    choices: choices(
      "Include an emphasis-of-matter paragraph describing the change, with an unmodified opinion.",
      "Express a qualified opinion because of the lack of consistency between periods.",
      "Include an other-matter paragraph, with an unmodified opinion.",
      "Make no reference to the change, because it was properly accounted for and disclosed.",
    ),
    answer: "A",
    explanation:
      "AU-C 708 requires an emphasis-of-matter paragraph when a justified change in accounting principle has a material effect on the statements. The opinion is not modified, because the change is properly accounted for. Other-matter paragraphs address matters not presented or disclosed in the statements.",
  },
  {
    id: "aud-critical-audit-matter",
    blueprint: "IV-A",
    skill: "Remembering and Understanding",
    reference: `${rep}/audit-reports-unmodified-and-modified-opinions`,
    stem: [
      p("In an audit of an issuer under PCAOB standards, a critical audit matter is a matter arising from the audit that"),
    ],
    choices: choices(
      "the auditor judged to be of most significance, when the auditor is engaged to report key audit matters.",
      "involves a significant deficiency in internal control that management has not remediated.",
      "was communicated to the audit committee, relates to material accounts or disclosures, and involved especially challenging, subjective, or complex auditor judgment.",
      "requires an emphasis-of-matter paragraph because it is fundamental to users' understanding.",
    ),
    answer: "C",
    explanation:
      "AS 3101 defines a critical audit matter by three elements: it was communicated or required to be communicated to the audit committee, it relates to accounts or disclosures that are material to the statements, and it involved especially challenging, subjective, or complex judgment. Key audit matters belong to AICPA engagements in which the auditor is engaged to report them.",
  },
  {
    id: "aud-referred-to-auditor",
    blueprint: "IV-A",
    skill: "Remembering and Understanding",
    reference: "/aud/audit-evidence-and-procedures/using-the-work-of-others",
    stem: [
      p("In an audit of a nonissuer's group financial statements, the group engagement partner decides to make reference to the audit of a subsidiary performed by a referred-to auditor. Which of the following should the group auditor's report include?"),
    ],
    choices: choices(
      "The name of the referred-to auditor, whether or not it consents.",
      "A statement that the subsidiary was audited by another auditor, and the magnitude of the portion of the statements it audited.",
      "A qualified opinion, because the group auditor did not audit the entire group.",
      "A statement that the group auditor takes full responsibility for the referred-to auditor's work.",
    ),
    answer: "B",
    explanation:
      "When making reference, the report states that another auditor audited the component and gives the magnitude of that portion, in dollar amounts or percentages. The referred-to auditor is named only with its permission and when its report is presented with the group auditor's. Making reference divides responsibility, so the group auditor does not take responsibility for that work, and the opinion is not qualified.",
  },
  {
    id: "aud-icfr-material-weakness-opinion",
    blueprint: "IV-A",
    skill: "Application",
    reference: `${rep}/reporting-on-internal-control`,
    stem: [
      p("In an integrated audit of an issuer, the auditor identifies a material weakness in internal control over financial reporting that existed at year end. Through expanded substantive procedures, the auditor obtains sufficient appropriate evidence that the financial statements are fairly presented."),
      p("Which combination of opinions is appropriate?"),
    ],
    choices: choices(
      "A qualified opinion on internal control and an unmodified opinion on the financial statements.",
      "An adverse opinion on internal control and a qualified opinion on the financial statements.",
      "A disclaimer of opinion on internal control and an unmodified opinion on the financial statements.",
      "An adverse opinion on internal control and an unmodified opinion on the financial statements.",
    ),
    answer: "D",
    explanation:
      "A material weakness at the as-of date requires an adverse opinion on internal control over financial reporting (AS 2201). The financial statement opinion can still be unmodified if substantive procedures provide sufficient evidence that the statements are fairly presented. There is no qualified opinion on internal control for a material weakness.",
  },
  {
    id: "aud-ssars27-consulting-statements",
    blueprint: "IV-C-1",
    skill: "Application",
    reference: `${att}/accounting-and-review-services`,
    stem: [
      p("A CPA is engaged under the AICPA's consulting standards to build a cash-flow forecasting model for a small business. As a by-product of the work, the CPA produces monthly financial statements that the owner uses in the model. Preparing financial statements is not the primary objective of the engagement."),
      p("Under SSARS 27, which of the following is correct?"),
    ],
    choices: choices(
      "AR-C 70, the preparation standard, does not apply to the statements, because preparing them is not the engagement's primary objective.",
      "The CPA must follow AR-C 70 and place a statement on each page that no assurance is provided.",
      "The CPA must issue a compilation report on the monthly statements.",
      "The CPA must be independent of the business, because financial statements are being prepared.",
    ),
    answer: "A",
    explanation:
      "SSARS 27, testable from January 1, 2027, clarifies that AR-C 70 does not apply to financial statements prepared as part of a consulting engagement under CS 100 when preparing them is not the primary objective. If preparing the statements were the primary objective, AR-C 70 would apply. Nothing here calls for a compilation report, and independence is not required for preparation or consulting work.",
  },
  {
    id: "aud-forecast-general-use",
    blueprint: "IV-B-1",
    skill: "Remembering and Understanding",
    reference: `${att}/attestation-engagements`,
    stem: [
      p("A practitioner is engaged to examine prospective financial statements. Which of the following presentations is appropriate for general use?"),
    ],
    choices: choices(
      "A financial projection based on the hypothetical assumption that a new plant is built.",
      "A financial projection prepared for a lender negotiating directly with the entity.",
      "A financial forecast reflecting the conditions the responsible party expects to exist.",
      "Any prospective statements, provided the practitioner's report includes an alert restricting their use.",
    ),
    answer: "C",
    explanation:
      "A forecast presents expected results given the conditions the responsible party expects, and it is appropriate for general use. A projection rests on one or more hypothetical assumptions and is appropriate only for limited use by the responsible party and third parties negotiating directly with it. An alert restricts use, so a restricted report is not general use.",
  },
  {
    id: "aud-aup-report-elements",
    blueprint: "IV-B-2",
    skill: "Remembering and Understanding",
    reference: `${att}/attestation-engagements`,
    stem: [
      p("Which of the following should a practitioner's report on an agreed-upon procedures engagement under the attestation standards include?"),
    ],
    choices: choices(
      "Negative assurance that nothing came to the practitioner's attention indicating the subject matter is misstated.",
      "A statement that the practitioner is responsible for the sufficiency of the procedures.",
      "A description of the procedures in general terms, such as reviewed or checked.",
      "A statement that the practitioner was not engaged to perform an examination or review and does not express an opinion or conclusion.",
    ),
    answer: "D",
    explanation:
      "An agreed-upon procedures report lists the procedures and findings and states that the practitioner was not engaged to, and did not, perform an examination or review, and does not express an opinion or conclusion, and that additional procedures might have revealed other matters (AT-C 215). Negative assurance is not permitted, the engaging party is responsible for the sufficiency of the procedures, and vague terms such as reviewed are not used to describe procedures.",
  },
  {
    id: "aud-preparation-independence",
    blueprint: "IV-C-1",
    skill: "Application",
    reference: `${att}/accounting-and-review-services`,
    stem: [
      p("An accountant is engaged to prepare a nonissuer's financial statements under SSARS. The accountant's spouse owns a material investment in the company."),
      p("How does this affect the engagement?"),
    ],
    choices: choices(
      "The accountant must decline the engagement, because independence is required.",
      "The accountant may perform the engagement, and the lack of independence need not be disclosed.",
      "The accountant may perform the engagement but must disclose the lack of independence on each page of the statements.",
      "The accountant must convert the engagement to a compilation and disclose the lack of independence in the report.",
    ),
    answer: "B",
    explanation:
      "A preparation engagement under AR-C 70 provides no assurance and no report, and the accountant is not required to determine or disclose independence. A compilation also does not require independence but must disclose a lack of it, and a review requires independence.",
  },
  {
    id: "aud-compilation-not-independent",
    blueprint: "IV-C-2",
    skill: "Application",
    reference: `${att}/accounting-and-review-services`,
    stem: [
      p("An accountant who is not independent of a nonissuer is engaged to compile its financial statements. What should the accountant do?"),
    ],
    choices: choices(
      "Withdraw, because independence is required for a compilation.",
      "Issue the compilation report without mentioning independence, because a compilation provides no assurance.",
      "Issue the compilation report and state the lack of independence in its final paragraph, optionally giving the reasons.",
      "Perform a review instead, because a review report can disclose a lack of independence.",
    ),
    answer: "C",
    explanation:
      "Under AR-C 80, an accountant who is not independent may still compile financial statements but must state the lack of independence in the last paragraph of the report. The accountant may describe the reasons, and if any are given, all of them must be. A review requires independence.",
  },
  {
    id: "aud-tax-basis-emphasis",
    blueprint: "IV-E-6",
    skill: "Remembering and Understanding",
    reference: `${rep}/special-purpose-frameworks`,
    stem: [
      p("An auditor issues an unmodified opinion on a nonissuer's financial statements prepared on the income tax basis of accounting. Which of the following must the auditor's report include?"),
    ],
    choices: choices(
      "An emphasis-of-matter paragraph that alerts users to the basis of accounting and states that it is not GAAP.",
      "An alert restricting the use of the report to management and the taxing authority.",
      "A qualified opinion, because the statements depart from GAAP.",
      "An other-matter paragraph that reconciles net income to GAAP net income.",
    ),
    answer: "A",
    explanation:
      "AU-C 800 requires an emphasis-of-matter paragraph that refers to the note describing the special purpose framework and states that it is a basis other than GAAP. Restricted use applies to certain contractual and regulatory bases, not the tax basis. A special purpose framework is not a GAAP departure, and no reconciliation to GAAP is required.",
  },
  {
    id: "aud-review-known-departure",
    blueprint: "IV-C-3",
    skill: "Application",
    reference: `${att}/accounting-and-review-services`,
    stem: [
      p("During a review of a nonissuer's financial statements, an accountant finds that the company has not recognized a material lease liability required by GAAP. Management refuses to revise the statements, and the accountant concludes that modifying the report is adequate to describe the problem."),
      p("How should the accountant report?"),
    ],
    choices: choices(
      "Express an adverse conclusion on the financial statements.",
      "Issue a compilation report instead of a review report.",
      "Issue an unmodified review report and disclose the matter to the lender.",
      "Disclose the departure, and its effects if known, in a separate section of the review report.",
    ),
    answer: "D",
    explanation:
      "Under AR-C 90, a known departure from the framework is disclosed in a separate section of the review report, headed as a known departure, including its effects if management has determined them or the accountant knows them. If modification were not adequate, the accountant would withdraw. Review standards have no adverse conclusion, and switching to a lower level of service to avoid reporting a departure is not appropriate.",
  },
  {
    id: "aud-major-program-compliance-report",
    blueprint: "IV-D",
    skill: "Remembering and Understanding",
    reference: `${att}/reporting-on-compliance`,
    stem: [
      p("In a single audit, the auditor's report on compliance for each major federal program and on internal control over compliance includes"),
    ],
    choices: choices(
      "an opinion on internal control over compliance but no opinion on compliance.",
      "an opinion on compliance for each major program but no opinion on internal control over compliance.",
      "an opinion on both compliance and internal control over compliance for each major program.",
      "negative assurance on compliance and an opinion on internal control over compliance.",
    ),
    answer: "B",
    explanation:
      "The auditor expresses an opinion, or disclaims one, on compliance for each major program. The report also describes the scope of testing of internal control over compliance and its results but expresses no opinion on internal control.",
  },
  {
    id: "aud-other-information-misstatement",
    blueprint: "IV-E-2",
    skill: "Application",
    reference: `${rep}/other-information-in-audited-documents`,
    stem: [
      p("While reading a nonissuer's annual report, which contains the audited financial statements, the auditor finds that management's letter to shareholders misstates the year's revenue growth. The financial statements are correct. Management refuses to revise the letter."),
      p("Which of the following is an appropriate action?"),
    ],
    choices: choices(
      "Express a qualified opinion on the financial statements, because the annual report contains a misstatement.",
      "Express an adverse opinion, because the document containing the audited statements is misleading.",
      "Describe the uncorrected misstatement of the other information in the Other Information section of the report.",
      "Take no action, because other information in an annual report is not audited and the auditor has no responsibility for it.",
    ),
    answer: "C",
    explanation:
      "Under AU-C 720, if an uncorrected material misstatement of the other information remains, the auditor describes it in the Other Information section of the report, or in more serious cases withholds the report or withdraws. The opinion on the financial statements is not modified, because the statements are not misstated.",
  },
  {
    id: "aud-interim-review-condition",
    blueprint: "IV-E-3",
    skill: "Remembering and Understanding",
    reference: `${rep}/review-of-interim-financial-information`,
    stem: [
      p("Which of the following is a condition for an auditor to review a nonissuer's interim financial information under AU-C 930?"),
    ],
    choices: choices(
      "The auditor has been engaged to audit the current year's statements, or audited the latest annual statements and expects to be engaged for the current year.",
      "The interim information includes a complete set of notes required by GAAP for annual statements.",
      "The auditor has tested internal control over interim financial reporting for the quarter.",
      "The interim information is prepared under a framework different from the one used for the annual statements.",
    ),
    answer: "A",
    explanation:
      "AU-C 930 applies only when the reviewer is also the annual auditor: the auditor has been engaged to audit the current year, or audited the latest annual statements and expects to be engaged for the current year. The interim information must use the same framework as the annual statements. Condensed notes are acceptable, and no tests of controls are required.",
  },
  {
    id: "aud-rsi-omitted",
    blueprint: "IV-E-4",
    skill: "Application",
    reference: `${rep}/supplementary-information`,
    stem: [
      p("A county's basic financial statements omit the management's discussion and analysis that the GASB requires as required supplementary information. The basic financial statements are otherwise fairly presented."),
      p("How should the auditor report?"),
    ],
    choices: choices(
      "Express a qualified opinion, because information required by the GASB is missing from the report.",
      "Express an unmodified opinion with an other-matter paragraph stating that the required information was omitted.",
      "Express an adverse opinion on the basic financial statements, because required information is missing.",
      "Express an unmodified opinion with no mention of the omission, because RSI is not part of the basic financial statements.",
    ),
    answer: "B",
    explanation:
      "AU-C 730 requires an other-matter paragraph about required supplementary information in every case, including when it is omitted. The opinion on the basic financial statements is not affected, because RSI is not part of them.",
  },
  {
    id: "aud-gagas-additional-reports",
    blueprint: "IV-E-5",
    skill: "Remembering and Understanding",
    reference: `${att}/governmental-auditing`,
    stem: [
      p("In a financial audit performed under Government Auditing Standards, the auditor reports, in addition to the opinion on the financial statements, on"),
    ],
    choices: choices(
      "the effectiveness of the entity's programs in meeting their objectives, with an opinion.",
      "the reliability of the entity's performance measures, with an opinion.",
      "the entity's compliance with all laws and regulations, with an opinion on each.",
      "internal control over financial reporting and compliance with provisions of laws, regulations, contracts, and grant agreements.",
    ),
    answer: "D",
    explanation:
      "Government Auditing Standards require a report on internal control over financial reporting and on compliance with provisions of laws, regulations, contracts, and grant agreements that have a material effect on the statements. It describes the scope of testing and its results and generally expresses no opinion. Program effectiveness and performance measures belong to performance audits.",
  },
];
