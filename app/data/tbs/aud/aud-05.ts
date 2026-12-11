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
  picker,
  review,
  rp,
  rul,
  segment,
  table,
  ul,
} from "../build";

/** The instructions for every document review task in this file. */
const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- Option lists ------------------------------------------------------- */

const action = picker([
  "Issue no report; include a statement on each page that no assurance is provided",
  "Issue a compilation report that states the firm is not independent",
  "Issue a compilation report with a paragraph stating that management elected to omit substantially all disclosures",
  "Issue a compilation report that discloses the departure in a separate paragraph",
  "Express a qualified conclusion in the accountant's report",
  "Issue a disclaimer of opinion",
  "Withdraw from the engagement",
  "Decline to prepare the information as requested, because its assumptions must be included",
  "Perform the work under the consulting standards, not the SSARSs",
  "Do not perform the review, because the firm is not independent",
]);

const engagement = picker(["Preparation only", "Compilation only", "Both", "Neither"]);

const duty = picker([
  "Audit it and express an opinion on it as part of the basic financial statements",
  "Express an opinion on it in relation to the basic financial statements as a whole",
  "Apply limited procedures; no opinion or assurance",
  "Read and consider it for material inconsistencies; no opinion or assurance",
  "No responsibility; it is not mentioned in the auditor's report",
]);

const effect = picker([
  "No effect on the report",
  "Qualified opinion on the affected opinion unit",
  "Adverse opinion on the affected opinion unit",
  "Disclaimer of opinion on the basic financial statements",
  "Add an emphasis-of-matter paragraph",
  "Describe the uncorrected misstatement in the Other Information section",
  "Expand the paragraph on required supplementary information",
  "Modify the in-relation-to opinion on the combining statements and describe the misstatement",
]);

const comparative = picker([
  "Opinions on both years; no added paragraph",
  "Opinions on both years; emphasis-of-matter paragraph on the correction of a misstatement",
  "Opinions on both years; emphasis-of-matter paragraph on the change in accounting principle",
  "Opinions on both years; other-matter paragraph explaining that the opinion on Year 1 differs from the one originally issued",
  "Opinion on Year 2 only; no paragraph about Year 1",
  "Opinion on Year 2 only; other-matter paragraph stating that other auditors audited Year 1, with the date and type of their opinion",
  "Opinion on Year 2 only; other-matter paragraph stating that Year 1 was reviewed and that a review is substantially less in scope than an audit",
  "Opinion on Year 2 only; other-matter paragraph stating that Year 1 was not audited, reviewed, or compiled and that the firm assumes no responsibility for it",
]);

const reissue = picker([
  "Required before reissuing",
  "Required only if a later event requires revising the report or the Year 1 statements",
  "Not required",
]);

const spf = picker([
  "No Basis of Accounting paragraph and no alert; reported on under AU-C 700",
  "Basis of Accounting paragraph only; no description of purpose and no alert",
  "Basis of Accounting paragraph and an alert restricting use; no description of purpose",
  "Basis of Accounting paragraph, a description of the statements' purpose, and an alert restricting use",
  "Adverse opinion on GAAP and a separate opinion on the regulatory basis; no Basis of Accounting paragraph and no alert",
]);

const opinion = picker(["Unmodified", "Qualified", "Adverse", "Disclaimer of opinion"]);

const attest = picker([
  "Examination under AT-C 205, with an opinion",
  "Direct examination under AT-C 206, with an opinion",
  "Review under AT-C 210, with a negative-form conclusion",
  "Agreed-upon procedures under AT-C 215, with procedures and findings",
  "Do not accept as requested: the SSAEs do not permit a review of this subject matter",
  "Do not accept as requested: the criteria are not suitable",
]);

const examReport = picker([
  "Unmodified opinion, on the subject matter or on management's assertion",
  "Unmodified opinion with a paragraph describing significant inherent limitations",
  "Unmodified opinion with an alert restricting the report's use to specified parties",
  "Qualified opinion, stated directly on the subject matter",
  "Qualified opinion, stated on management's assertion",
  "Adverse opinion, stated directly on the subject matter",
  "Disclaimer of opinion",
]);

export const simulations: TbsQuestion[] = [
  /* ---- TBS-AUD-00041: nonissuer report with a going concern section ------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00041",
    title: "Nonissuer auditor's report with substantial doubt about going concern",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/aud/completing-the-audit-and-reporting/going-concern",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "memo",
        "Engagement Completion Memo",
        fields(
          ["To:", "Engagement partner"],
          ["From:", "Audit senior"],
          ["Date:", "March 12, Year 3"],
          ["Subject:", "Marrowfield Outdoor Furniture, Inc.: completion of the Year 2 audit"],
        ),
        ul(
          "Marrowfield is a privately held manufacturer (a nonissuer). It presents single-year financial statements for the year ended December 31, Year 2, under U.S. GAAP.",
          "Marrowfield reported net losses of $2,400,000 in Year 2 and $1,100,000 in Year 1 and had a stockholders' deficit of $650,000 at December 31, Year 2. Its $5,000,000 revolving line of credit matures on June 30, Year 3, and the bank has said in writing that it will not renew it.",
          "Management's plans are to sell its idle warehouse and to raise new equity from the owners. Neither plan is probable of being effectively implemented: no buyer has made an offer and the owners have made no commitment. We agree with management's conclusion that substantial doubt about Marrowfield's ability to continue as a going concern exists and is not alleviated by its plans.",
          "Note 2 to the financial statements describes the conditions, management's evaluation of them, and management's plans, and states that substantial doubt exists. We have concluded that the disclosure is adequate.",
          "Marrowfield did not engage us to communicate key audit matters.",
          "Overall materiality is $180,000. We observed the physical inventory counts at both of Marrowfield's plants on December 31, Year 2, with no exceptions.",
        ),
      ),
      exhibit(
        "timeline",
        "Completion Timeline",
        table(
          ["Date", "Event"],
          [
            ["February 27, Year 3", "Fieldwork completed, except for the matters listed below"],
            [
              "March 12, Year 3",
              "Management approved the final financial statements, including Note 2, and signed the representation letter; the engagement partner completed her review of the audit documentation",
            ],
            ["March 20, Year 3", "Planned delivery of the auditor's report and financial statements to the board"],
          ],
          { widths: [180, 460] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm, Ashgrove & Pell LLP, has audited the financial statements of Marrowfield Outdoor Furniture, Inc., a nonissuer, for the year ended December 31, Year 2. A staff accountant drafted the auditor's report below. Review it against the exhibits and the auditing standards that apply to the engagement.",
      ),
      p(REVISE),
      review(
        "report",
        rp(
          segment(
            "title",
            "Report of Independent Registered Public Accounting Firm",
            ["Independent Auditor's Report", "Independent Accountant's Report"],
            "Independent Auditor's Report",
            "An audit of a nonissuer under GAAS is reported in an \"Independent Auditor's Report\". \"Report of Independent Registered Public Accounting Firm\" is the PCAOB title for an issuer's audit, and \"Independent Accountant's Report\" is used for attestation engagements under the SSAEs.",
          ),
        ),
        rp("To the Board of Directors and Stockholders of Marrowfield Outdoor Furniture, Inc."),
        rp("**Opinion**"),
        rp(
          "We have audited the financial statements of Marrowfield Outdoor Furniture, Inc. (the Company), which comprise the balance sheet as of December 31, Year 2, and the related statements of operations, changes in stockholders' deficit, and cash flows for the year then ended, and the related notes to the financial statements.",
        ),
        rp(
          "In our opinion, ",
          segment(
            "opinion",
            "except for the effects of the uncertainty about the Company's ability to continue as a going concern, the accompanying financial statements present fairly",
            [
              "the accompanying financial statements present fairly",
              "because of the significance of the uncertainty about the Company's ability to continue as a going concern, the accompanying financial statements do not present fairly",
            ],
            "the accompanying financial statements present fairly",
            "Substantial doubt that is adequately disclosed does not modify the opinion: the auditor keeps an unmodified opinion and adds a going concern section. An \"except for\" (qualified) or adverse opinion would follow only from a misstatement, such as inadequate disclosure, and the memo says Note 2 is adequate.",
          ),
          ", in all material respects, the financial position of Marrowfield Outdoor Furniture, Inc. as of December 31, Year 2, and the results of its operations and its cash flows for the year then ended in accordance with accounting principles generally accepted in the United States of America.",
        ),
        rp("**Basis for Opinion**"),
        rp(
          "We conducted our audit in accordance with auditing standards generally accepted in the United States of America (GAAS). Our responsibilities under those standards are further described in the Auditor's Responsibilities for the Audit of the Financial Statements section of our report. We are required to be independent of the Company and to meet our other ethical responsibilities, in accordance with the relevant ethical requirements relating to our audit. We believe that the audit evidence we have obtained is sufficient and appropriate to provide a basis for our audit opinion.",
        ),
        rp(
          segment(
            "gc-heading",
            "Emphasis of Matter Regarding Going Concern",
            [
              "Substantial Doubt About the Company's Ability to Continue as a Going Concern",
              "Basis for Qualified Opinion",
              "Key Audit Matter: Going Concern",
            ],
            "Substantial Doubt About the Company's Ability to Continue as a Going Concern",
            "When substantial doubt remains, AU-C 570 requires a separate section headed \"Substantial Doubt About the Company's Ability to Continue as a Going Concern\". It is not presented as an emphasis-of-matter paragraph or a key audit matter, and it is not a basis for a qualified opinion when the disclosure is adequate.",
          ),
        ),
        rp(
          "The accompanying financial statements have been prepared assuming that the Company will continue as a going concern. As discussed in Note 2 to the financial statements, the Company has suffered recurring losses from operations, has a net capital deficiency, and ",
          segment(
            "gc-conclusion",
            "may be unable to continue as a going concern if its line of credit is not renewed.",
            [
              "has stated that substantial doubt exists about the Company's ability to continue as a going concern.",
              "has stated that it expects to obtain new financing that will resolve any doubt about its ability to continue as a going concern.",
            ],
            "has stated that substantial doubt exists about the Company's ability to continue as a going concern.",
            "The section must state the conclusion using the words \"substantial doubt\" and \"going concern\" and may not use conditional language such as \"may be unable\". Management's plans are not probable of being implemented, so a sentence saying they will resolve the doubt contradicts the memo.",
          ),
          " Management's evaluation of the events and conditions and management's plans regarding these matters are also described in Note 2. ",
          segment(
            "adjustments",
            "The financial statements do not include any adjustments that might result from the outcome of this uncertainty.",
            [
              "The financial statements have been adjusted to liquidation-basis amounts to reflect the likely outcome of this uncertainty.",
              "We have proposed adjustments to the financial statements for the expected outcome of this uncertainty.",
            ],
            "original",
            "The going concern section states that the statements do not include any adjustments that might result from the outcome of the uncertainty. The statements are still prepared on the going concern basis; liquidation is not imminent, so the liquidation basis does not apply.",
          ),
          " ",
          segment(
            "not-modified",
            "Our opinion is not modified with respect to this matter.",
            [
              "Our opinion is qualified with respect to this matter.",
              "Accordingly, we do not express an opinion on the financial statements.",
            ],
            "original",
            "Because the disclosure in Note 2 is adequate, the opinion stays unmodified and the section ends by saying so. A disclaimer is reserved for an inability to obtain sufficient appropriate evidence, and a qualification would require a misstatement.",
          ),
        ),
        rp("**Responsibilities of Management for the Financial Statements**"),
        rp(
          "Management is responsible for the preparation and fair presentation of the financial statements in accordance with accounting principles generally accepted in the United States of America, and for the design, implementation, and maintenance of internal control relevant to the preparation and fair presentation of financial statements that are free from material misstatement, whether due to fraud or error.",
        ),
        rp(
          "In preparing the financial statements, management is required to evaluate whether there are conditions or events, considered in the aggregate, that raise substantial doubt about the Company's ability to continue as a going concern ",
          segment(
            "look-ahead",
            "within one year after the date that the financial statements are available to be issued.",
            [
              "within one year after the balance sheet date.",
              "within one year after the date of the auditor's report.",
            ],
            "original",
            "Under U.S. GAAP (ASC 205-40), management of a nonissuer evaluates going concern for one year after the date the financial statements are available to be issued, and the report describes that period. One year after the balance sheet date is the period the PCAOB standard uses for issuers.",
          ),
        ),
        rp("**Auditor's Responsibilities for the Audit of the Financial Statements**"),
        rp(
          "Our objectives are to obtain reasonable assurance about whether the financial statements as a whole are free from material misstatement, whether due to fraud or error, and to issue an auditor's report that includes our opinion. Reasonable assurance is a high level of assurance but is not absolute assurance and therefore is not a guarantee that an audit conducted in accordance with GAAS will always detect a material misstatement when it exists. In performing an audit in accordance with GAAS, we:",
        ),
        rul(
          ["Exercise professional judgment and maintain professional skepticism throughout the audit."],
          [
            "Identify and assess the risks of material misstatement of the financial statements, whether due to fraud or error, and design and perform audit procedures responsive to those risks.",
          ],
          [
            "Obtain an understanding of internal control relevant to the audit ",
            segment(
              "internal-control",
              "in order to express an opinion on the effectiveness of the Company's internal control.",
              [
                "in order to design audit procedures that are appropriate in the circumstances, but not for the purpose of expressing an opinion on the effectiveness of the Company's internal control. Accordingly, no such opinion is expressed.",
                "in order to provide limited assurance on the effectiveness of the Company's internal control.",
              ],
              "in order to design audit procedures that are appropriate in the circumstances, but not for the purpose of expressing an opinion on the effectiveness of the Company's internal control. Accordingly, no such opinion is expressed.",
              "A financial statement audit considers internal control only to design audit procedures; it gives no opinion and no limited assurance on the effectiveness of internal control. An opinion on internal control would require a separate engagement to audit or examine it.",
            ),
          ],
          [
            "Conclude whether, in our judgment, there are conditions or events, considered in the aggregate, that raise substantial doubt about the Company's ability to continue as a going concern for a reasonable period of time.",
          ],
        ),
        rp(
          segment(
            "kam",
            "Key Audit Matters: The going concern uncertainty described above is the matter of most significance in our audit of the current period and is therefore communicated as a key audit matter.",
            [
              "Key Audit Matters: We have determined that there are no key audit matters to communicate in our report.",
              "Key Audit Matters: The key audit matters are described in a separate letter to the board of directors.",
            ],
            "delete",
            "An auditor of a nonissuer communicates key audit matters only when engaged to do so, and the memo says Marrowfield did not engage the firm for them. Going concern is reported in its own section in any case, so the paragraph is removed rather than reworded.",
          ),
        ),
        rp("Ashgrove & Pell LLP\nColumbus, Ohio"),
        rp(
          segment(
            "date",
            "March 20, Year 3",
            ["March 12, Year 3", "February 27, Year 3", "December 31, Year 2"],
            "March 12, Year 3",
            "The report is dated no earlier than the date the auditor has sufficient appropriate evidence, including evidence that the documentation has been reviewed, the statements and notes are prepared, and management has asserted its responsibility for them. All three happened on March 12, Year 3. March 20 is only the delivery date, and on February 27 the statements and the representation letter were not final.",
          ),
        ),
      ),
    ],
  },

  /* ---- TBS-AUD-00042: issuer report with critical audit matters ---------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00042",
    title: "Issuer auditor's report: critical audit matters and auditor tenure",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/aud/completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "facts",
        "Engagement Facts",
        fields(
          ["Client:", "Cindervale Logistics Corp. and subsidiaries"],
          ["Audit firm:", "Hollins Brack & Co. LLP, Denver, Colorado"],
          ["Period:", "Year ended December 31, Year 8"],
        ),
        ul(
          "Cindervale's common stock trades on a national securities exchange. It is a large accelerated filer and is not an emerging growth company.",
          "The firm performed an integrated audit. Its separate report on internal control over financial reporting as of December 31, Year 8, based on the COSO framework (2013), expresses an unqualified opinion and is dated February 24, Year 9, the same date as the report on the financial statements.",
          "Auditor history: the firm audited Cindervale's financial statements for Years 1 to 3. Another firm audited Year 4. Cindervale's audit committee appointed the firm again in March, Year 5, to audit the Year 5 financial statements, and the firm has audited every year since.",
          "Overall materiality for the Year 8 audit is $14 million.",
          "The firm also prepares Cindervale's federal income tax returns, a service the audit committee preapproved.",
        ),
      ),
      exhibit(
        "matters",
        "Matters Communicated to the Audit Committee",
        p("Summary prepared by the engagement team for the February 20, Year 9, audit committee meeting:"),
        table(
          ["Matter", "Amount at December 31, Year 8", "Engagement team's assessment"],
          [
            [
              "Goodwill impairment test, Freight Brokerage reporting unit (Note 6)",
              "$188 million of total goodwill of $412 million",
              "Fair value is sensitive to revenue growth rates and the discount rate. Evaluating them required significant auditor judgment and our valuation specialists.",
            ],
            [
              "Self-insurance reserves for auto liability and workers' compensation claims (Note 9)",
              "$96 million",
              "Actuarial estimate sensitive to loss development factors and incurred but not reported claims. Evaluating it required complex judgment and our actuarial specialists.",
            ],
            [
              "Fair value of equity investment in Tamsin Robotics, Inc., a private company (Note 4)",
              "$1.2 million",
              "Level 3 measurement using unobservable inputs. Complex to evaluate, but the amount is well below materiality and no related disclosure is material.",
            ],
            [
              "Existence of cash (Note 3)",
              "$210 million",
              "Confirmed with all banks without exception. No difficult judgments.",
            ],
          ],
          { widths: [210, 150, 280] },
        ),
      ),
    ],
    body: [
      p(
        "You are a senior on the audit of Cindervale Logistics Corp., an issuer, for the year ended December 31, Year 8. The audit was performed under the standards of the Public Company Accounting Oversight Board (PCAOB). A staff accountant drafted the report on the financial statements below. Review it against the exhibits and the PCAOB's requirements for the auditor's report.",
      ),
      p(REVISE),
      review(
        "report",
        rp("**Report of Independent Registered Public Accounting Firm**"),
        rp(
          segment(
            "addressee",
            "To the Audit Committee of Cindervale Logistics Corp.",
            [
              "To the Shareholders and the Board of Directors of Cindervale Logistics Corp.",
              "To the Management of Cindervale Logistics Corp.",
            ],
            "To the Shareholders and the Board of Directors of Cindervale Logistics Corp.",
            "AS 3101 requires the report to be addressed to the company's shareholders and board of directors (or their equivalents). Other addressees, such as the audit committee, may be added, but the report cannot be addressed to the audit committee or to management alone.",
          ),
        ),
        rp("**Opinion on the Financial Statements**"),
        rp(
          "We have audited the accompanying consolidated balance sheets of Cindervale Logistics Corp. and subsidiaries (the Company) as of December 31, Year 8 and Year 7, the related consolidated statements of income, comprehensive income, stockholders' equity, and cash flows for each of the three years in the period ended December 31, Year 8, and the related notes (collectively referred to as the financial statements). In our opinion, the financial statements present fairly, in all material respects, the financial position of the Company as of December 31, Year 8 and Year 7, and the results of its operations and its cash flows for each of the three years in the period ended December 31, Year 8, in conformity with accounting principles generally accepted in the United States of America.",
        ),
        rp(
          segment(
            "icfr",
            "The Company is not required to have, nor were we engaged to perform, an audit of its internal control over financial reporting.",
            [
              "We also have audited, in accordance with the standards of the Public Company Accounting Oversight Board (United States) (PCAOB), the Company's internal control over financial reporting as of December 31, Year 8, based on criteria established in Internal Control - Integrated Framework (2013) issued by the Committee of Sponsoring Organizations of the Treadway Commission, and our report dated February 24, Year 9, expressed an unqualified opinion on the Company's internal control over financial reporting.",
              "We were not engaged to examine management's assessment of internal control over financial reporting, and accordingly we express no opinion on it.",
            ],
            "We also have audited, in accordance with the standards of the Public Company Accounting Oversight Board (United States) (PCAOB), the Company's internal control over financial reporting as of December 31, Year 8, based on criteria established in Internal Control - Integrated Framework (2013) issued by the Committee of Sponsoring Organizations of the Treadway Commission, and our report dated February 24, Year 9, expressed an unqualified opinion on the Company's internal control over financial reporting.",
            "The firm performed an integrated audit and issued a separate report on internal control over financial reporting, so the report on the financial statements refers to that report, its date, and its opinion. The \"not required to have, nor were we engaged to perform\" sentence is only for an audit that does not include internal control.",
          ),
        ),
        rp("**Basis for Opinion**"),
        rp(
          "These financial statements are the responsibility of the Company's management. Our responsibility is to express an opinion on the Company's financial statements based on our audits. ",
          segment(
            "independence",
            "We are a public accounting firm registered with the PCAOB and are required to be independent with respect to the Company in accordance with the U.S. federal securities laws and the applicable rules and regulations of the Securities and Exchange Commission and the PCAOB.",
            [
              "We are required to be independent of the Company and to meet our other ethical responsibilities in accordance with the AICPA Code of Professional Conduct.",
              "We are a public accounting firm registered with the PCAOB, and because the audit committee preapproved our tax services, we are not required to be independent with respect to the Company.",
            ],
            "original",
            "An issuer's report states that the firm is registered with the PCAOB and must be independent under the federal securities laws and the rules of the SEC and the PCAOB, as the draft says. The AICPA wording belongs in a nonissuer's report, and preapproved tax services do not remove the independence requirement.",
          ),
        ),
        rp(
          segment(
            "standards",
            "We conducted our audits in accordance with auditing standards generally accepted in the United States of America.",
            [
              "We conducted our audits in accordance with the standards of the PCAOB.",
              "We conducted our audits in accordance with International Standards on Auditing.",
            ],
            "We conducted our audits in accordance with the standards of the PCAOB.",
            "An issuer's audit is performed under, and the report refers to, the standards of the PCAOB. GAAS (the AICPA's standards) govern audits of nonissuers.",
          ),
          " Those standards require that we plan and perform the audit to obtain reasonable assurance about whether the financial statements are free of material misstatement, whether due to error or fraud. Our audits included performing procedures to assess the risks of material misstatement of the financial statements, whether due to error or fraud, and performing procedures that respond to those risks. We believe that our audits provide a reasonable basis for our opinion.",
        ),
        rp("**Critical Audit Matters**"),
        rp(
          "The critical audit matters communicated below are matters arising from the current period audit of the financial statements that were communicated or required to be communicated to the audit committee and that: (1) relate to accounts or disclosures that are material to the financial statements and (2) involved our especially challenging, subjective, or complex judgments. ",
          segment(
            "cam-intro",
            "The communication of critical audit matters provides separate opinions on the critical audit matters and on the accounts or disclosures to which they relate.",
            [
              "The communication of critical audit matters does not alter in any way our opinion on the financial statements, taken as a whole, and we are not, by communicating the critical audit matters below, providing separate opinions on the critical audit matters or on the accounts or disclosures to which they relate.",
              "The communication of critical audit matters qualifies our opinion on the financial statements with respect to the accounts or disclosures to which they relate.",
            ],
            "The communication of critical audit matters does not alter in any way our opinion on the financial statements, taken as a whole, and we are not, by communicating the critical audit matters below, providing separate opinions on the critical audit matters or on the accounts or disclosures to which they relate.",
            "AS 3101 requires a statement that communicating critical audit matters does not alter the opinion on the financial statements taken as a whole and does not provide separate opinions on the matters or the related accounts. A critical audit matter never qualifies the opinion.",
          ),
        ),
        rp("*Goodwill impairment assessment, Freight Brokerage reporting unit*"),
        rp(
          "As described in Note 6 to the financial statements, the Company's goodwill was $412 million at December 31, Year 8, of which $188 million relates to the Freight Brokerage reporting unit. Management tests goodwill for impairment by comparing the fair value of each reporting unit with its carrying amount. ",
          segment(
            "cam-considerations",
            "The principal consideration for our determination that this is a critical audit matter is that goodwill is the largest asset on the Company's balance sheet.",
            [
              "The principal considerations for our determination that this is a critical audit matter are the significant judgment management used in estimating the unit's fair value, in particular the revenue growth rates and the discount rate, and the high degree of auditor judgment and effort, including the use of our valuation specialists, needed to evaluate those assumptions.",
              "The principal consideration for our determination that this is a critical audit matter is that management engaged a third-party valuation firm.",
            ],
            "The principal considerations for our determination that this is a critical audit matter are the significant judgment management used in estimating the unit's fair value, in particular the revenue growth rates and the discount rate, and the high degree of auditor judgment and effort, including the use of our valuation specialists, needed to evaluate those assumptions.",
            "Each critical audit matter must describe the principal considerations that led the auditor to treat it as one: here, the especially subjective judgments about growth rates and the discount rate shown in the summary. Size alone makes an account material, but it does not make a matter critical, and nothing in the exhibits mentions a third-party valuation firm.",
          ),
        ),
        rp(
          "Our audit procedures included, among others, testing the effectiveness of controls over management's goodwill impairment test, evaluating the revenue growth rates by comparing them with the unit's historical results and industry forecasts, and, with the assistance of our valuation specialists, evaluating the discount rate. ",
          segment(
            "cam-conclusion",
            "Based on these procedures, we concluded that the goodwill of the Freight Brokerage reporting unit is fairly stated.",
            [
              "Based on these procedures, we express an unqualified opinion on the goodwill balance.",
              "Based on these procedures, we concluded that no impairment of goodwill should be recognized.",
            ],
            "delete",
            "A critical audit matter describes how the auditor addressed the matter but must not imply a separate opinion on it or on the account. A conclusion that the goodwill is fairly stated, that no impairment is needed, or an opinion on the balance would each be a separate opinion, so the sentence is removed.",
          ),
        ),
        rp("*Self-insurance reserves*"),
        rp(
          segment(
            "cam-reference",
            "As described in Note 9 to the financial statements,",
            [
              "As described in the minutes of the audit committee,",
              "As described in our separate communication to the audit committee,",
            ],
            "original",
            "Each critical audit matter refers to the relevant accounts or disclosures in the financial statements, here Note 9. Minutes and private communications to the audit committee are not available to readers of the report.",
          ),
          " the Company's self-insurance reserves for auto liability and workers' compensation claims were $96 million at December 31, Year 8. The reserves are estimated with actuarial methods that depend on loss development factors and on claims incurred but not yet reported. Auditing the reserves involved especially complex judgment because the estimate is sensitive to these assumptions. With the assistance of our actuarial specialists, we evaluated the methods and assumptions management used and developed an independent range of estimates for comparison with the recorded reserves.",
        ),
        rp(
          segment(
            "cam-investment",
            "Valuation of investment in Tamsin Robotics, Inc.: As described in Note 4, the Company holds an equity investment in a private company that it measures at fair value using unobservable (Level 3) inputs. Evaluating those inputs involved complex auditor judgment.",
            [
              "Valuation of investment in Tamsin Robotics, Inc.: Because the investment is measured using Level 3 inputs, we express a separate opinion on its fair value.",
              "Valuation of investment in Tamsin Robotics, Inc.: Because the investment is not material, our opinion does not cover its fair value.",
            ],
            "delete",
            "A critical audit matter must relate to an account or disclosure that is material to the financial statements. The investment is $1.2 million against materiality of $14 million and has no material disclosure, so however complex it was to audit, it is not a critical audit matter. The opinion covers the statements as a whole, including this investment, and no separate opinion is given.",
          ),
        ),
        rp("Hollins Brack & Co. LLP"),
        rp(
          segment(
            "tenure",
            "We have served as the Company's auditor since Year 1.",
            [
              "We have served as the Company's auditor since Year 5.",
              "We have served as the Company's auditor since Year 4.",
              "We have served as the Company's auditor since Year 8.",
            ],
            "We have served as the Company's auditor since Year 5.",
            "The tenure statement gives the year the firm began serving consecutively as the company's auditor. Another firm audited Year 4, so the current run of service began when the firm was appointed again in Year 5, not in Year 1.",
          ),
        ),
        rp("Denver, Colorado\nFebruary 24, Year 9"),
      ),
    ],
  },

  /* ---- TBS-AUD-00043: qualified opinion for capitalized R&D --------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00043",
    title: "Qualified opinion for capitalized research and development costs",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/aud/completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "memo",
        "Memo on Uncorrected Misstatement",
        fields(
          ["To:", "Engagement partner"],
          ["From:", "Audit senior"],
          ["Date:", "March 3, Year 3"],
          ["Subject:", "Thornbury Medical Devices, Inc.: capitalized development costs"],
        ),
        p(
          "Beginning in Year 1, Thornbury capitalized the costs of developing its next blood analyzer: engineers' salaries for designing the instrument, materials for building prototypes, and testing of the prototypes. Each year's costs are amortized straight-line over four years, beginning in the year after they are incurred. The account, \"Capitalized development costs\", is summarized below.",
        ),
        table(
          ["Year", "Costs capitalized ($)", "Amortization recorded ($)"],
          [
            ["Year 1", "800,000", "0"],
            ["Year 2", "1,200,000", "200,000"],
          ],
          { widths: [160, 200, 220], align: ["left", "right", "right"] },
        ),
        ul(
          "Thornbury deducts these costs for income tax purposes as they are incurred, so it records a deferred tax liability equal to 25% of the net capitalized balance. Any correction changes deferred income tax expense and the deferred tax liability at the same 25%.",
          "Management has declined to expense the costs, saying that the analyzer is commercially promising.",
          "In Year 2, Thornbury also bought laboratory test equipment for $300,000. The equipment has alternative future uses in other projects, so it is recorded in property and equipment and depreciated over five years.",
          "Overall materiality is $250,000. Reported Year 2 net income is $1,640,000, and total assets are $21,400,000.",
          "Engagement partner's conclusion: the misstatement is material but not pervasive, because it is confined to one asset and the related amortization, research and development, and income tax accounts.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm, Calloway Reyes LLP, is completing its audit of the single-year financial statements of Thornbury Medical Devices, Inc., a nonissuer, for the year ended December 31, Year 2. The Year 1 financial statements were not presented. Management will not correct the misstatement described in the exhibit, and the firm will modify its opinion.",
      ),
      p(
        "**Part 1.** Complete the schedule of effects that will support the report. For each item, enter the amount by which Thornbury's financial statements overstate it, as of or for the year ended December 31, Year 2. Enter whole numbers, and enter a zero if the item is not affected.",
      ),
      grid("effects", [440, 200], [
        [head("Item"), head("Overstatement ($)")],
        [
          cell("Capitalized development costs, net, December 31, Year 2"),
          num(
            1_800_000,
            "Under ASC 730, design, prototype, and testing costs are research and development and are expensed when incurred, so the whole net balance is overstated: $800,000 + $1,200,000 - $200,000 amortization = $1,800,000.",
          ),
        ],
        [
          cell("Deferred tax liability, December 31, Year 2"),
          num(
            450_000,
            "The deferred tax liability is 25% of the net capitalized balance, and it disappears when the asset is removed: $1,800,000 × 25% = $450,000.",
          ),
        ],
        [
          cell("Year 2 income before income taxes"),
          num(
            1_000_000,
            "Expensing would add the $1,200,000 of Year 2 costs to expense and remove the $200,000 of amortization already recorded: $1,200,000 - $200,000 = $1,000,000. Using $1,200,000 ignores the amortization that would be reversed.",
          ),
        ],
        [
          cell("Year 2 income tax expense"),
          num(
            250_000,
            "Deferred income tax expense was recorded on the Year 2 increase in the net balance: $1,000,000 × 25% = $250,000.",
          ),
        ],
        [
          cell("Year 2 net income"),
          num(
            750_000,
            "Net income is overstated by the pretax effect less its tax effect: $1,000,000 - $250,000 = $750,000.",
          ),
        ],
        [
          cell("Stockholders' equity, December 31, Year 2"),
          num(
            1_350_000,
            "Equity is overstated by the asset less the deferred tax liability: $1,800,000 - $450,000 = $1,350,000. That is the Year 1 effect in opening retained earnings ($800,000 × 75% = $600,000) plus the Year 2 net income effect of $750,000.",
          ),
        ],
      ]),
      p(
        "**Part 2.** A staff accountant drafted the opening sections of the auditor's report below; the remaining sections follow the firm's standard wording. Review the draft. " +
          REVISE,
      ),
      review(
        "report",
        rp("**Independent Auditor's Report**"),
        rp("To the Board of Directors and Stockholders of Thornbury Medical Devices, Inc."),
        rp(
          segment(
            "heading",
            "Adverse Opinion",
            ["Qualified Opinion", "Disclaimer of Opinion"],
            "Qualified Opinion",
            "A misstatement that is material but not pervasive calls for a qualified opinion, under the heading \"Qualified Opinion\". An adverse opinion is for material and pervasive misstatements, and a disclaimer is for an inability to obtain sufficient appropriate evidence, which is not the case here.",
          ),
        ),
        rp(
          "We have audited the financial statements of Thornbury Medical Devices, Inc. (the Company), which comprise the balance sheet as of December 31, Year 2, and the related statements of income, changes in stockholders' equity, and cash flows for the year then ended, and the related notes to the financial statements.",
        ),
        rp(
          "In our opinion, ",
          segment(
            "except-for",
            "except for the possible effects of the matter described in the Basis for Qualified Opinion section of our report,",
            [
              "except for the effects of the matter described in the Basis for Qualified Opinion section of our report,",
              "because of the significance of the matter described in the Basis for Qualified Opinion section of our report,",
            ],
            "except for the effects of the matter described in the Basis for Qualified Opinion section of our report,",
            "For a known misstatement, the qualified opinion refers to \"the effects\" of the matter. \"Possible effects\" is the wording for a scope limitation, where the auditor does not know whether a misstatement exists, and \"because of the significance\" introduces an adverse opinion.",
          ),
          " the accompanying financial statements present fairly, in all material respects, the financial position of Thornbury Medical Devices, Inc. as of December 31, Year 2, and the results of its operations and its cash flows for the year then ended in accordance with accounting principles generally accepted in the United States of America.",
        ),
        rp("**Basis for Qualified Opinion**"),
        rp(
          "As described in Note 5 to the financial statements, the Company has capitalized certain costs of developing a new diagnostic instrument and is amortizing them over four years. ",
          segment(
            "gaap",
            "Accounting principles generally accepted in the United States of America require that research and development costs be charged to expense when incurred.",
            [
              "Accounting principles generally accepted in the United States of America permit research and development costs to be capitalized when the related product is expected to be commercially successful.",
              "Accounting principles generally accepted in the United States of America require that research and development costs be capitalized and amortized over their expected period of benefit.",
            ],
            "original",
            "ASC 730 requires research and development costs, including design, prototype, and testing costs, to be expensed as incurred, whatever the product's commercial prospects. Stating the requirement shows the reader why the capitalization is a departure.",
          ),
          " ",
          segment(
            "quantify",
            "Management has not determined the effects of this departure, and accordingly we have not quantified them.",
            [
              "If these costs had been expensed as incurred, capitalized development costs, the deferred tax liability, income tax expense, net income, and stockholders' equity as of and for the year ended December 31, Year 2, would have been decreased by $[amount], $[amount], $[amount], $[amount], and $[amount], respectively (amounts to be inserted from the schedule of effects).",
              "Because the misstatement is not pervasive, its effects are not required to be described or quantified in our report.",
              "The effects of this departure on the financial statements could be both material and pervasive.",
            ],
            "If these costs had been expensed as incurred, capitalized development costs, the deferred tax liability, income tax expense, net income, and stockholders' equity as of and for the year ended December 31, Year 2, would have been decreased by $[amount], $[amount], $[amount], $[amount], and $[amount], respectively (amounts to be inserted from the schedule of effects).",
            "When a material misstatement relates to specific amounts, the basis section describes and quantifies its financial effects unless that is impracticable. The auditor computed the effects in the schedule, so quantifying them is practicable, and the report must give them whether or not management has determined them. Not being pervasive does not remove the requirement, and the partner concluded that the effects are not pervasive.",
          ),
        ),
        rp(
          "We conducted our audit in accordance with auditing standards generally accepted in the United States of America (GAAS). Our responsibilities under those standards are further described in the Auditor's Responsibilities for the Audit of the Financial Statements section of our report. We are required to be independent of the Company and to meet our other ethical responsibilities, in accordance with the relevant ethical requirements relating to our audit. ",
          segment(
            "evidence",
            "We believe that the audit evidence we have obtained is sufficient and appropriate to provide a basis for our audit opinion.",
            [
              "We believe that the audit evidence we have obtained is sufficient and appropriate to provide a basis for our qualified audit opinion.",
              "We were unable to obtain sufficient appropriate audit evidence to provide a basis for an audit opinion.",
            ],
            "We believe that the audit evidence we have obtained is sufficient and appropriate to provide a basis for our qualified audit opinion.",
            "When the opinion is modified, the last sentence of the basis section names the modified opinion: \"a basis for our qualified audit opinion\". The firm did obtain sufficient appropriate evidence; it is the accounting, not the evidence, that is deficient.",
          ),
        ),
        rp(
          segment(
            "emphasis",
            "Emphasis of Matter: We draw attention to Note 5, which describes the Company's policy of capitalizing development costs. Our opinion is not modified with respect to this matter.",
            [
              "Emphasis of Matter: We draw attention to Note 5, which describes the Company's policy of capitalizing development costs. Our opinion is qualified with respect to this matter.",
              "Emphasis of Matter: We draw attention to Note 5, which describes the Company's policy of capitalizing development costs; because the policy is disclosed, no modification of our opinion is necessary.",
            ],
            "delete",
            "An emphasis-of-matter paragraph draws attention to a matter that is appropriately presented and disclosed; it cannot cure or replace a modification for a misstatement. The departure is already described in the Basis for Qualified Opinion section, so the paragraph is removed.",
          ),
        ),
      ),
    ],
  },

  /* ---- TBS-AUD-00044: SSARS review report --------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00044",
    title: "Review report under SSARS: revising a draft",
    blueprint: "IV-C-3",
    skill: "Application",
    reference: "/aud/attestation-and-review-engagements/accounting-and-review-services",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "memo",
        "Engagement Summary",
        fields(
          ["To:", "Engagement partner"],
          ["From:", "Engagement senior"],
          ["Date:", "March 18, Year 3"],
          ["Subject:", "Pemberton Glass & Mirror Co.: Year 2 review completed"],
        ),
        ol(
          "**Engagement.** Review under the SSARSs of Pemberton's financial statements for the year ended December 31, Year 2 (balance sheet and statements of income, changes in stockholders' equity, and cash flows, with notes), prepared under U.S. GAAP. Pemberton's bank requires reviewed statements under its loan agreement. The engagement letter was signed by Pemberton's president and by the firm on November 4, Year 2.",
          "**Independence.** No firm member has a financial interest in Pemberton or any other relationship that impairs independence. The firm is independent of Pemberton.",
          "**Procedures.** We made inquiries of the president and the controller and performed analytical procedures, comparing Year 2 amounts with Year 1 and with Pemberton's budget, and investigating fluctuations over $40,000. We did not test internal control, confirm balances, or observe inventory, none of which a review requires.",
          "**Results.** Nothing came to our attention indicating that the statements need material modifications.",
          "**Supplementary information.** A schedule of operating expenses accompanies the statements. We applied the same inquiry and analytical procedures to it and are not aware of any material modifications it needs.",
          "**Completion.** We obtained sufficient review evidence on March 18, Year 3, and the president and controller signed the representation letter dated that day. Pemberton plans to send the statements and our report to the bank on March 25, Year 3.",
          "**Other.** Year 2 revenue was $8,200,000. Pemberton opened a second showroom in Year 2.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm, Juniper & Oakes, CPAs, has reviewed the financial statements of Pemberton Glass & Mirror Co., a nonissuer, for the year ended December 31, Year 2. A new staff accountant drafted the report below from an audit report template. Review it against the engagement summary and the requirements of AR-C 90.",
      ),
      p(REVISE),
      review(
        "report",
        rp(
          segment(
            "title",
            "Independent Auditor's Report",
            ["Independent Accountant's Review Report", "Accountant's Compilation Report"],
            "Independent Accountant's Review Report",
            "A review under AR-C 90 is reported in an \"Independent Accountant's Review Report\". \"Auditor's report\" describes an audit, which the firm did not perform, and a compilation report is for a compilation, which provides no assurance.",
          ),
        ),
        rp("To the Board of Directors and Stockholders of Pemberton Glass & Mirror Co."),
        rp(
          "We have reviewed the accompanying financial statements of Pemberton Glass & Mirror Co. (the Company), which comprise the balance sheet as of December 31, Year 2, and the related statements of income, changes in stockholders' equity, and cash flows for the year then ended, and the related notes to the financial statements. ",
          segment(
            "procedures",
            "A review includes primarily evaluating the Company's internal control and confirming significant balances with outside parties.",
            [
              "A review includes primarily applying analytical procedures to management's financial data and making inquiries of company management.",
              "A review includes primarily reading the financial statements to consider whether they are free from obvious material misstatement.",
            ],
            "A review includes primarily applying analytical procedures to management's financial data and making inquiries of company management.",
            "A review consists mainly of inquiry and analytical procedures, which is what the firm performed. Testing controls and confirming balances are audit procedures the summary says were not done, and reading for obvious material misstatement describes a compilation.",
          ),
          " ",
          segment(
            "scope",
            "A review is substantially less in scope than an audit, the objective of which is the expression of an opinion regarding the financial statements as a whole. Accordingly, we do not express such an opinion.",
            [
              "A review is similar in scope to an audit but provides a lower level of assurance. Accordingly, we express a limited opinion on the financial statements.",
              "A review is substantially less in scope than an audit. Accordingly, we express a qualified opinion on the financial statements.",
            ],
            "original",
            "AR-C 90 requires the report to say that a review is substantially less in scope than an audit and that no opinion is expressed. A review provides limited assurance, never an opinion of any kind, qualified or otherwise.",
          ),
        ),
        rp("**Management's Responsibility for the Financial Statements**"),
        rp(
          "Management is responsible for the preparation and fair presentation of these financial statements in accordance with accounting principles generally accepted in the United States of America; this includes the design, implementation, and maintenance of internal control relevant to the preparation and fair presentation of financial statements that are free from material misstatement whether due to fraud or error.",
        ),
        rp("**Accountant's Responsibility**"),
        rp(
          "Our responsibility is to conduct the review engagement in accordance with Statements on Standards for Accounting and Review Services promulgated by the Accounting and Review Services Committee of the AICPA. Those standards require us to ",
          segment(
            "assurance",
            "obtain reasonable assurance about whether the financial statements are free from material misstatement.",
            [
              "perform procedures to obtain limited assurance as a basis for reporting whether we are aware of any material modifications that should be made to the financial statements for them to be in accordance with accounting principles generally accepted in the United States of America.",
              "perform procedures to obtain limited assurance that the financial statements are free from all misstatements, whether due to fraud or error.",
            ],
            "perform procedures to obtain limited assurance as a basis for reporting whether we are aware of any material modifications that should be made to the financial statements for them to be in accordance with accounting principles generally accepted in the United States of America.",
            "A review gives limited assurance, as a basis for reporting whether the accountant is aware of material modifications needed. Reasonable assurance is the audit level, and no engagement gives assurance that statements are free from all misstatements.",
          ),
          " We believe that the results of our procedures provide a reasonable basis for our conclusion.",
        ),
        rp(
          segment(
            "independence",
            "We are required to be independent of the Company and to meet our other ethical responsibilities, in accordance with the relevant ethical requirements related to our review.",
            [
              "We are not required to be independent of the Company in a review engagement.",
              "We are not independent with respect to the Company.",
            ],
            "original",
            "Independence is required for a review, and the review report states the requirement to be independent and to meet other ethical responsibilities. The firm is independent of Pemberton, so it does not disclose a lack of independence, which in any case would make a review impossible.",
          ),
        ),
        rp("**Accountant's Conclusion**"),
        rp(
          segment(
            "conclusion",
            "In our opinion, the financial statements referred to above present fairly, in all material respects, the financial position of Pemberton Glass & Mirror Co. as of December 31, Year 2, in accordance with accounting principles generally accepted in the United States of America.",
            [
              "Based on our review, we are not aware of any material modifications that should be made to the accompanying financial statements in order for them to be in accordance with accounting principles generally accepted in the United States of America.",
              "Based on our review, we do not express an opinion, a conclusion, or provide any form of assurance on the financial statements.",
            ],
            "Based on our review, we are not aware of any material modifications that should be made to the accompanying financial statements in order for them to be in accordance with accounting principles generally accepted in the United States of America.",
            "A review ends in a conclusion stated as limited (negative) assurance: the accountant is not aware of any material modifications. \"Present fairly\" is an audit opinion, and disclaiming any assurance is the wording of a compilation report.",
          ),
          " ",
          segment(
            "internal-control",
            "Nothing came to our attention that caused us to believe that the Company's internal control over financial reporting contains material weaknesses.",
            [
              "We identified no deficiencies in the Company's internal control during our review.",
              "Our review was designed to identify all material weaknesses in the Company's internal control.",
            ],
            "delete",
            "A review of financial statements does not involve obtaining an understanding of or testing internal control, and it gives no assurance on internal control. Any statement about internal control in the report would suggest assurance the review does not provide, so the sentence is removed.",
          ),
        ),
        rp("**Supplementary Information**"),
        rp(
          "The accompanying schedule of operating expenses is presented for purposes of additional analysis and is not a required part of the basic financial statements. Such information is the responsibility of management and was derived from, and relates directly to, the underlying accounting and other records used to prepare the financial statements. ",
          segment(
            "supplementary",
            "The supplementary information has been subjected to the auditing procedures applied in our audit of the basic financial statements, and in our opinion it is fairly stated in all material respects in relation to the basic financial statements taken as a whole.",
            [
              "The supplementary information has been subjected to the review procedures applied in our review of the basic financial statements. We are not aware of any material modifications that should be made to the supplementary information. We have not audited the supplementary information and do not express an opinion on such information.",
              "The supplementary information has not been audited or reviewed by us, and accordingly we do not express an opinion, a conclusion, or provide any assurance on it.",
            ],
            "The supplementary information has been subjected to the review procedures applied in our review of the basic financial statements. We are not aware of any material modifications that should be made to the supplementary information. We have not audited the supplementary information and do not express an opinion on such information.",
            "The firm applied its review procedures to the schedule, so the paragraph says so, gives the same limited assurance as the conclusion, and states that the schedule was not audited. The \"not audited or reviewed\" wording is for supplementary information that skipped the review procedures, and an \"in relation to\" opinion comes only from an audit.",
          ),
        ),
        rp("Juniper & Oakes, CPAs\nRichmond, Virginia"),
        rp(
          segment(
            "date",
            "March 25, Year 3",
            ["March 18, Year 3", "December 31, Year 2", "November 4, Year 2"],
            "March 18, Year 3",
            "A review report is dated no earlier than the date the accountant obtained sufficient appropriate review evidence, and the representation letter is dated as of the report date. Both point to March 18, Year 3. March 25 is only the date Pemberton will send the report to its bank.",
          ),
        ),
      ),
    ],
  },

  /* ---- TBS-AUD-00045: preparation and compilation engagements ------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00045",
    title: "Preparation and compilation engagements: requirements and reporting",
    blueprint: "IV-C",
    skill: "Application",
    reference: "/aud/attestation-and-review-engagements/accounting-and-review-services",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "intake",
        "Engagement Intake Notes",
        p("**Ridley & Vance CPAs**\n**Notes from the Year 3 planning meeting for nonissuer clients**"),
        table(
          ["Client", "Notes"],
          [
            [
              "Ostler Bakery",
              "The owner wants monthly balance sheets and income statements for her own use. The engagement letter calls for the firm to prepare them from Ostler's records, with no report. A firm partner owns 15% of Ostler.",
            ],
            [
              "Halvorsen Marine",
              "Engaged to compile annual financial statements, with all GAAP disclosures, for Halvorsen's bank. The engagement partner's spouse has a loan from Halvorsen that impairs the firm's independence.",
            ],
            [
              "Quill Office Supply",
              "Engaged to compile annual financial statements. The firm is independent. Management elects to omit substantially all disclosures; the omission is not intended to mislead the bank, which agreed to it.",
            ],
            [
              "Tamarack Farms",
              "Compilation of annual financial statements. The statements carry land at an appraised value $400,000 above its cost, and management will not change them. The firm believes a paragraph in its report can adequately describe the departure.",
            ],
            [
              "Breck Clinic",
              "Compilation of annual financial statements. Management refuses to record depreciation, to accrue payroll, or to correct its revenue recognition, and the firm concludes that disclosing these departures in its report would not adequately communicate them to users.",
            ],
            [
              "Larch Hotels",
              "The owner wants the firm to prepare a two-year projection for a lender that assumes a new hotel the board has not approved. He insists on a one-page presentation with no assumptions and no limitations. No report is planned.",
            ],
            [
              "Wexley Brewing",
              "Engaged under the AICPA consulting standards to build a cash flow model. The firm will prepare monthly financial statements from Wexley's records to test the model. Preparing the statements is not the engagement's primary objective.",
            ],
            [
              "Juno Fitness",
              "Juno's landlord requires reviewed financial statements. The firm's tax partner, who works in the office that would perform the engagement, owns 8% of Juno.",
            ],
          ],
          { widths: [150, 490] },
        ),
        p("Fees for the eight engagements total $96,500. Each client's fiscal year ends December 31."),
      ),
    ],
    body: [
      p(
        "You are a senior at Ridley & Vance CPAs, which performs engagements under the Statements on Standards for Accounting and Review Services (SSARSs) for small nonissuers. The partner has asked you to determine how the firm should proceed with the clients in the intake notes.",
      ),
      p(
        "**Part 1.** For each client, select from the list the action the firm should take. " + ANY_TIMES,
      ),
      grid("actions", [200, 440], [
        [head("Client"), head("Action")],
        [
          cell("Ostler Bakery"),
          action(
            "Issue no report; include a statement on each page that no assurance is provided",
            "This is a preparation engagement under AR-C 70: no report is issued, and each page of the statements states that no assurance is provided. Independence is not required, and because there is no report, the partner's 15% ownership is not disclosed.",
          ),
        ],
        [
          cell("Halvorsen Marine"),
          action(
            "Issue a compilation report that states the firm is not independent",
            "Independence is not required for a compilation, but a firm that is not independent must say so in the compilation report (\"We are not independent with respect to Halvorsen Marine\"). Giving the reasons is optional.",
          ),
        ],
        [
          cell("Quill Office Supply"),
          action(
            "Issue a compilation report with a paragraph stating that management elected to omit substantially all disclosures",
            "Management may elect to omit substantially all disclosures from compiled statements when the omission is not intended to mislead, and the compilation report adds a paragraph saying so.",
          ),
        ],
        [
          cell("Tamarack Farms"),
          action(
            "Issue a compilation report that discloses the departure in a separate paragraph",
            "A compilation report has no conclusion to modify, so a known departure from GAAP that management will not correct, here land carried $400,000 above cost, is disclosed in a separate paragraph of the report.",
          ),
        ],
        [
          cell("Breck Clinic"),
          action(
            "Withdraw from the engagement",
            "When disclosing the departures in the compilation report would not adequately communicate them to users, the accountant withdraws from the engagement rather than issue a report.",
          ),
        ],
        [
          cell("Larch Hotels"),
          action(
            "Decline to prepare the information as requested, because its assumptions must be included",
            "AR-C 70 does not allow an accountant to prepare prospective financial information without a summary of significant assumptions, and a projection must also identify its hypothetical assumptions and describe its limitations. The owner insists on none of these, so the firm cannot prepare it as requested.",
          ),
        ],
        [
          cell("Wexley Brewing"),
          action(
            "Perform the work under the consulting standards, not the SSARSs",
            "SSARS 27 clarifies that AR-C 70 does not apply to statements prepared during a consulting engagement under CS 100 when preparing them is not the primary objective, so no no-assurance legend is required.",
          ),
        ],
        [
          cell("Juno Fitness"),
          action(
            "Do not perform the review, because the firm is not independent",
            "A review requires independence. A partner in the office performing the engagement who owns 8% of the client impairs it, so the firm cannot perform the review; disclosing the lack of independence is possible only in a compilation.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each feature, select whether the SSARSs require or permit it in a preparation engagement only, a compilation engagement only, both, or neither. " +
          ANY_TIMES,
      ),
      grid("features", [440, 200], [
        [head("Feature"), head("Engagement")],
        [
          cell("The accountant issues a report on the financial statements"),
          engagement(
            "Compilation only",
            "A compilation ends in a compilation report. A preparation engagement has no report; the no-assurance statement on each page takes its place.",
          ),
        ],
        [
          cell("A written engagement letter, signed by the accountant and by management or those charged with governance, is required"),
          engagement(
            "Both",
            "Every SSARS engagement (preparation, compilation, and review) requires an engagement letter or other suitable written agreement signed by both parties.",
          ),
        ],
        [
          cell("The accountant must be independent of the entity"),
          engagement(
            "Neither",
            "Only a review requires independence. A preparation engagement does not, and a compilation does not as long as the report discloses the lack of independence.",
          ),
        ],
        [
          cell("A management representation letter is required"),
          engagement(
            "Neither",
            "A representation letter is required only in a review, where it confirms management's answers to the accountant's inquiries.",
          ),
        ],
        [
          cell("Each page of the financial statements states that no assurance is provided"),
          engagement(
            "Preparation only",
            "The no-assurance statement on each page is a requirement of AR-C 70 because a preparation engagement has no report. A compilation tells users that no assurance is provided in its report.",
          ),
        ],
        [
          cell("A lack of independence must be disclosed"),
          engagement(
            "Compilation only",
            "A compilation report states that the accountant is not independent. A preparation engagement has no report, so a lack of independence is never disclosed.",
          ),
        ],
        [
          cell("Substantially all disclosures may be omitted if the omission is clearly indicated and not intended to mislead"),
          engagement(
            "Both",
            "Both engagements permit statements that omit substantially all disclosures: a preparation engagement indicates the omission on the statements, and a compilation report adds a paragraph about it.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00046: other information, RSI, and supplementary information */
  {
    kind: "tbs",
    id: "TBS-AUD-00046",
    title: "Other information and supplementary information in a city's annual report",
    blueprint: "IV-E",
    skill: "Application",
    reference: "/aud/completing-the-audit-and-reporting/other-information-in-audited-documents",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "contents",
        "Annual Report Contents",
        p("**City of Ashby Falls**\n**Annual Comprehensive Financial Report, fiscal year ended June 30, Year 2**\nTable of contents"),
        table(
          ["Section", "Contents"],
          [
            ["Introductory", "Letter of transmittal; organization chart; list of elected officials"],
            [
              "Financial",
              "Independent auditor's report; basic financial statements (government-wide statements, fund statements, and notes); required supplementary information: budgetary comparison schedule for the General Fund and schedule of changes in the city's net pension liability; combining and individual fund statements for nonmajor governmental funds",
            ],
            ["Statistical", "Ten-year trends: net position, changes in net position, property tax levies and collections, debt ratios, demographic and economic data"],
          ],
          { widths: [140, 500] },
        ),
      ),
      exhibit(
        "engagement",
        "Engagement Facts and Findings",
        fields(
          ["To:", "Engagement partner"],
          ["From:", "Audit manager"],
          ["Date:", "December 4, Year 2"],
          ["Subject:", "Ashby Falls: matters affecting the auditor's report"],
        ),
        ol(
          "Our engagement letter covers an audit of the basic financial statements under GAAS and an opinion on the combining and individual nonmajor fund statements in relation to the basic financial statements as a whole. The GASB requires management's discussion and analysis, a budgetary comparison schedule for the General Fund, and the pension schedule as required supplementary information.",
          "The city gave us the complete draft annual report, including the introductory and statistical sections, before our report date.",
          "**Statistical section.** The ten-year schedule of changes in net position shows Year 2 property tax revenue of $48.6 million. The statement of activities, which we audited, shows $46.8 million: the digits were transposed. We consider the difference a material misstatement of the other information. The finance director declined to correct the schedule, and the city council took no action after we raised it with them. The basic financial statements are correct.",
          "**MD&A.** To save costs, the city decided not to present management's discussion and analysis this year.",
          "**Pension schedule.** The finance director refused to answer our inquiries about the methods used to prepare the schedule of changes in the net pension liability, so we could not complete our limited procedures on it.",
          "**Combining statements.** In the combining statement of revenues, expenditures, and changes in fund balances for nonmajor governmental funds, $2.1 million of grant revenue of the Parks Fund is shown in the Library Fund's column. The totals for nonmajor funds are correct. The city will not revise the statement, and we concluded that the misstatement is material in relation to the basic financial statements as a whole.",
          "**Compensated absences.** Governmental activities in the statement of net position and the statement of activities omit a $3.4 million liability and expense for compensated absences. The city will not record it. We concluded that the misstatement is material to the governmental activities opinion unit but not pervasive, and it affects no other opinion unit.",
          "**Letter of transmittal.** The letter describes the $30 million of general obligation bonds the city issued in August, Year 2. Its description agrees with the subsequent events note and with our knowledge from the audit.",
          "The city has about 64,000 residents and reports 14 nonmajor governmental funds.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm, Merriweather & Kline LLP, is completing its audit of the City of Ashby Falls for the fiscal year ended June 30, Year 2. The city's annual comprehensive financial report (ACFR) will include the firm's report.",
      ),
      p(
        "**Part 1.** For each part of the ACFR, select the firm's responsibility for it. " + ANY_TIMES,
      ),
      grid("responsibility", [320, 320], [
        [head("Part of the ACFR"), head("Firm's responsibility")],
        [
          cell("Letter of transmittal"),
          duty(
            "Read and consider it for material inconsistencies; no opinion or assurance",
            "The introductory section, including the letter of transmittal, is other information under AU-C 720. The auditor reads it and considers whether it is materially inconsistent with the statements or the auditor's knowledge, and gives no opinion or assurance on it.",
          ),
        ],
        [
          cell("Budgetary comparison schedule for the General Fund"),
          duty(
            "Apply limited procedures; no opinion or assurance",
            "The city presents the schedule as required supplementary information, outside the basic financial statements. Under AU-C 730 the auditor applies limited procedures (inquiry about the methods of preparation, comparison with the statements and the auditor's knowledge, and written representations) and expresses no opinion or assurance.",
          ),
        ],
        [
          cell("Government-wide statement of net position"),
          duty(
            "Audit it and express an opinion on it as part of the basic financial statements",
            "The government-wide statements are part of the basic financial statements, which the firm audits and on which it expresses its opinions.",
          ),
        ],
        [
          cell("Schedule of changes in the city's net pension liability"),
          duty(
            "Apply limited procedures; no opinion or assurance",
            "The pension schedule is required supplementary information, like the budgetary comparison schedule, so the auditor applies limited procedures under AU-C 730 and gives no assurance. It is not part of the basic financial statements.",
          ),
        ],
        [
          cell("Combining statements for nonmajor governmental funds"),
          duty(
            "Express an opinion on it in relation to the basic financial statements as a whole",
            "Combining and individual fund statements are supplementary information. The firm was engaged to report on them under AU-C 725, which gives an opinion on whether they are fairly stated in relation to the basic financial statements as a whole.",
          ),
        ],
        [
          cell("Statistical section: ten-year schedule of changes in net position"),
          duty(
            "Read and consider it for material inconsistencies; no opinion or assurance",
            "The statistical section is other information under AU-C 720, like the introductory section. Trend tables are not required supplementary information.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each finding in the manager's memo, select its effect on the firm's report. " + ANY_TIMES,
      ),
      grid("effects", [320, 320], [
        [head("Finding"), head("Effect on the report")],
        [
          cell("Statistical section: transposed property tax revenue"),
          effect(
            "Describe the uncorrected misstatement in the Other Information section",
            "The statistical section is other information, and $48.6 million against $46.8 million in the audited statement of activities is a material misstatement of it. Uncorrected after the auditor raised it with the council (those charged with governance), it is described in the Other Information section. The statements themselves are correct, so the opinions are unaffected.",
          ),
        ],
        [
          cell("MD&A not presented"),
          effect(
            "Expand the paragraph on required supplementary information",
            "An omission of required supplementary information is reported by expanding the other-matter paragraph on RSI to say management omitted MD&A. It is never a reason to modify the opinions on the basic financial statements.",
          ),
        ],
        [
          cell("Pension schedule: inquiries refused"),
          effect(
            "Expand the paragraph on required supplementary information",
            "When the auditor cannot complete the limited procedures on RSI, the RSI paragraph is expanded to say so, with the reasons. The opinions on the basic financial statements are not affected, because RSI is not part of them.",
          ),
        ],
        [
          cell("Combining statements: grant revenue in the wrong fund's column"),
          effect(
            "Modify the in-relation-to opinion on the combining statements and describe the misstatement",
            "The combining statements are supplementary information reported on in relation to the basic statements. A material misstatement in them that management will not revise leads the auditor to modify that opinion and describe the misstatement. The basic statements' totals are correct, so their opinions are unaffected.",
          ),
        ],
        [
          cell("Compensated absences not recorded"),
          effect(
            "Qualified opinion on the affected opinion unit",
            "A $3.4 million omission from governmental activities is a misstatement of the basic financial statements, material to that opinion unit but not pervasive, so the opinion on governmental activities is qualified. The other opinion units keep unmodified opinions.",
          ),
        ],
        [
          cell("Letter of transmittal: bond issue description"),
          effect(
            "No effect on the report",
            "The letter's description agrees with the subsequent events note and the auditor's knowledge, so it is neither materially inconsistent nor misstated. The Other Information section identifies the introductory section in any case, and this finding adds nothing to it.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00047: comparative statements and predecessor auditors ----- */
  {
    kind: "tbs",
    id: "TBS-AUD-00047",
    title: "Comparative financial statements: reporting on the prior period",
    blueprint: "IV-E-1",
    skill: "Application",
    reference: "/aud/completing-the-audit-and-reporting/comparative-statements-and-consistency",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "clients",
        "Year 2 Reporting Matters",
        p(
          "**Tolland & Reese LLP**\n**Prior-period matters for Year 2 audit reports**\nEach client is a nonissuer and presents comparative financial statements for Year 1 and Year 2. The firm audited each client's Year 2 statements and will express an unmodified opinion on them.",
        ),
        table(
          ["Client", "Year 1 and the matters noted"],
          [
            [
              "Brightwater Mills",
              "The firm audited Year 1 and qualified its opinion because it could not obtain evidence about the carrying amount of an equity method investment. In Year 2 the investee's audited Year 1 statements became available and support Brightwater's Year 1 amount, so nothing was restated. The firm's updated opinion on Year 1 is unmodified.",
            ],
            [
              "Copperline Foods",
              "The firm audited Year 1 and expressed an unmodified opinion. During the Year 2 audit it found that Year 1 inventory was materially overstated, and Copperline restated Year 1 to correct the error. The restatement is adequately disclosed.",
            ],
            [
              "Dunmore Textiles",
              "The firm audited Year 1. In Year 2 Dunmore changed its inventory cost method from FIFO to weighted average, a justified change applied retrospectively and adequately disclosed.",
            ],
            [
              "Elkhorn Paving",
              "The firm audited Year 1. In Year 2 Elkhorn extended the estimated useful lives of its paving equipment from 8 to 10 years on the basis of new maintenance data, and disclosed the change.",
            ],
            [
              "Fairhaven Dental Supply",
              "Another firm audited Year 1 and expressed an unmodified opinion in a report dated March 9, Year 2. Its report will not be reissued. Neither firm has merged with or acquired the other.",
            ],
            [
              "Glenrock Tile",
              "Another firm audited Year 1 and expressed an unmodified opinion. At Glenrock's request it will reissue its report, which will be presented with Tolland & Reese's report.",
            ],
            [
              "Harlow Pet Care",
              "Tolland & Reese reviewed the Year 1 statements under the SSARSs and issued an unmodified review report dated February 20, Year 2, which will not be reissued.",
            ],
            [
              "Ivers Marine",
              "Year 2 is Ivers's first audit. No CPA audited, reviewed, or compiled the Year 1 statements, which Ivers's controller prepared and which are marked \"unaudited\".",
            ],
          ],
          { widths: [170, 470] },
        ),
        p("Tolland & Reese's Year 2 audit fees for these clients range from $28,000 to $64,000."),
      ),
    ],
    body: [
      p(
        "You are a manager at Tolland & Reese LLP, which is completing its Year 2 audits of the clients in the exhibit. Each report will express an unmodified opinion on the Year 2 statements.",
      ),
      p(
        "**Part 1.** For each client, select the periods the firm's opinion covers and the paragraph, if any, its Year 2 report must include about Year 1 or about a matter between the two years. " +
          ANY_TIMES,
      ),
      grid("reports", [200, 440], [
        [head("Client"), head("Report on the Year 2 and Year 1 statements")],
        [
          cell("Brightwater Mills"),
          comparative(
            "Opinions on both years; other-matter paragraph explaining that the opinion on Year 1 differs from the one originally issued",
            "A continuing auditor updates its opinion on the prior period. When the updated opinion differs from the one originally issued, here unmodified instead of qualified, an other-matter paragraph gives the date and type of the earlier opinion, its reasons, and that the updated opinion differs. Nothing was restated, so no emphasis-of-matter paragraph is needed.",
          ),
        ],
        [
          cell("Copperline Foods"),
          comparative(
            "Opinions on both years; emphasis-of-matter paragraph on the correction of a misstatement",
            "The correction of a material misstatement in previously issued statements is a consistency matter under AU-C 708, so the report adds an emphasis-of-matter paragraph about the restatement. The opinion on Year 1, unmodified before and after, has not changed, so no other-matter paragraph is needed.",
          ),
        ],
        [
          cell("Dunmore Textiles"),
          comparative(
            "Opinions on both years; emphasis-of-matter paragraph on the change in accounting principle",
            "A change from FIFO to weighted average is a change in accounting principle, a consistency matter that calls for an emphasis-of-matter paragraph. Because the change was applied retrospectively, the paragraph is needed only in the report for the year of the change.",
          ),
        ],
        [
          cell("Elkhorn Paving"),
          comparative(
            "Opinions on both years; no added paragraph",
            "A change in useful lives is a change in accounting estimate, applied prospectively. It does not affect consistency, so the continuing auditor's report on both years needs no paragraph about it. Treating it as a change in principle is the tempting mistake.",
          ),
        ],
        [
          cell("Fairhaven Dental Supply"),
          comparative(
            "Opinion on Year 2 only; other-matter paragraph stating that other auditors audited Year 1, with the date and type of their opinion",
            "When a predecessor's report on the prior period is not reissued, the successor reports only on the year it audited and adds an other-matter paragraph: the prior period was audited by other auditors, the date of their report (March 9, Year 2), and the type of opinion. The predecessor is not named, because the firms have not merged.",
          ),
        ],
        [
          cell("Glenrock Tile"),
          comparative(
            "Opinion on Year 2 only; no paragraph about Year 1",
            "When the predecessor reissues its report, it is presented with the statements, so readers have an opinion on Year 1 from the firm that audited it. The successor's report covers only Year 2 and needs no other-matter paragraph about the predecessor.",
          ),
        ],
        [
          cell("Harlow Pet Care"),
          comparative(
            "Opinion on Year 2 only; other-matter paragraph stating that Year 1 was reviewed and that a review is substantially less in scope than an audit",
            "Year 1 was reviewed, not audited, so the opinion covers only Year 2. The other-matter paragraph states the level of service, the date of the review report, and that a review is substantially less in scope than an audit and does not provide a basis for an opinion. It applies even though the same firm did the review.",
          ),
        ],
        [
          cell("Ivers Marine"),
          comparative(
            "Opinion on Year 2 only; other-matter paragraph stating that Year 1 was not audited, reviewed, or compiled and that the firm assumes no responsibility for it",
            "When no CPA performed any service on the prior period, the statements are marked to show their status, and the report adds an other-matter paragraph stating that the auditor has not audited, reviewed, or compiled them and assumes no responsibility for them.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Before Glenrock Tile's predecessor auditor reissues its report on Year 1, what must it do? For each step, select whether the step is required. " +
          ANY_TIMES,
      ),
      grid("predecessor", [400, 240], [
        [head("Step"), head("Requirement")],
        [
          cell("Read the Year 2 financial statements"),
          reissue(
            "Required before reissuing",
            "A predecessor that reissues its report remains responsible for it, so it reads the current-period statements to look for anything that affects Year 1.",
          ),
        ],
        [
          cell("Obtain a representation letter from Glenrock's management"),
          reissue(
            "Required before reissuing",
            "The predecessor obtains a representation letter from its former client's management, covering whether anything since its report date affects the Year 1 statements.",
          ),
        ],
        [
          cell("Obtain a representation letter from Tolland & Reese"),
          reissue(
            "Required before reissuing",
            "The predecessor also obtains a letter from the successor auditor stating whether its audit revealed anything that might materially affect the Year 1 statements.",
          ),
        ],
        [
          cell("Review Tolland & Reese's audit documentation for Year 2"),
          reissue(
            "Not required",
            "The predecessor does not audit Year 2 or review the successor's working papers; it relies on reading the statements, comparing them, and the two representation letters.",
          ),
        ],
        [
          cell("Dual-date the reissued report"),
          reissue(
            "Required only if a later event requires revising the report or the Year 1 statements",
            "A reissued report keeps its original date. The predecessor dual-dates it only when a subsequent event requires it to revise the report or the Year 1 statements.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00048: special-purpose frameworks -------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00048",
    title: "Special-purpose frameworks: report elements and opinions",
    blueprint: "IV-E-6",
    skill: "Application",
    reference: "/aud/completing-the-audit-and-reporting/special-purpose-frameworks",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "clients",
        "Client Frameworks",
        p("**Ashworth & Nye LLP**\n**Year 2 audits of financial statements not prepared under U.S. GAAP**\nEach client is a nonissuer, and each set of statements is fairly presented under its framework."),
        table(
          ["Client", "Framework and users"],
          [
            ["Ashcombe Farms", "Cash basis of accounting, described in Note 1. The statements go to the owners and the farm's bank."],
            [
              "Brindle Lumber",
              "The financial reporting provisions of Brindle's loan agreement with Harrow State Bank, which exclude certain noncash gains from earnings. Prepared to comply with the agreement.",
            ],
            [
              "Corwin Mutual Insurance",
              "Statutory accounting practices of the state insurance department, prepared solely for filing with the department.",
            ],
            [
              "Delmont Water Company",
              "The regulatory basis prescribed by the state utility commission. Delmont also distributes these statements to the public as its general-purpose statements. The differences from GAAP are material and pervasive.",
            ],
            ["Eastgate Shipping", "International Financial Reporting Standards as issued by the International Accounting Standards Board, for its foreign lenders."],
            ["Foxley Builders", "The AICPA's Financial Reporting Framework for Small- and Medium-Sized Entities (FRF for SMEs), chosen by management instead of GAAP."],
          ],
          { widths: [190, 450] },
        ),
      ),
      exhibit(
        "kittredge",
        "Kittredge Hardware Findings",
        fields(
          ["To:", "Engagement partner"],
          ["From:", "Audit senior"],
          ["Date:", "February 11, Year 3"],
          ["Subject:", "Kittredge Hardware Inc.: income tax basis statements, Year 2"],
        ),
        p(
          "Kittredge, a nonissuer, prepares its financial statements on the income tax basis of accounting, the basis it uses for its federal income tax return, and describes the basis in Note 1. Overall materiality is $95,000. Total assets are $9,800,000.",
        ),
        ol(
          "Depreciation of $610,000 is computed under MACRS, including bonus depreciation, as on the tax return. Straight-line depreciation would have been $400,000.",
          "Kittredge recorded a $180,000 allowance for expected credit losses on its receivables. On its tax return it deducts bad debts only when specific accounts are written off. Management will not reverse the allowance. The effect is material but not pervasive.",
          "Note 1 describes how the income tax basis differs from GAAP but does not quantify the differences.",
          "The statements report a $2,400,000 term loan but do not disclose its interest rate, maturities, or covenants. Management will not add the disclosure. The omission is material but not pervasive.",
          "The statements report no deferred income taxes.",
          "A flood destroyed the records of Kittredge's largest branch, which holds about 70% of its inventory, and no other evidence about the branch's inventory is available. The possible effects are material and pervasive.",
        ),
      ),
    ],
    body: [
      p(
        "You are a manager at Ashworth & Nye LLP, which audits financial statements prepared under frameworks other than U.S. GAAP.",
      ),
      p(
        "**Part 1.** For each client in the Client Frameworks exhibit, select what the firm's report on its statements includes. " +
          ANY_TIMES,
      ),
      grid("elements", [200, 440], [
        [head("Client"), head("Report elements")],
        [
          cell("Ashcombe Farms"),
          spf(
            "Basis of Accounting paragraph only; no description of purpose and no alert",
            "The cash basis is a special-purpose framework, so the report includes a Basis of Accounting (emphasis-of-matter) paragraph stating that the basis is not GAAP. A restricted-use alert and a description of purpose are required only for regulatory and contractual bases.",
          ),
        ],
        [
          cell("Brindle Lumber"),
          spf(
            "Basis of Accounting paragraph, a description of the statements' purpose, and an alert restricting use",
            "Statements under the provisions of a loan agreement are on a contractual basis. The report describes their purpose, includes the Basis of Accounting paragraph, and restricts use to the parties to the agreement.",
          ),
        ],
        [
          cell("Corwin Mutual Insurance"),
          spf(
            "Basis of Accounting paragraph, a description of the statements' purpose, and an alert restricting use",
            "Statutory statements prepared solely for filing with a regulator are on a regulatory basis not intended for general use, so the report describes their purpose, includes the Basis of Accounting paragraph, and restricts use to the department and the company.",
          ),
        ],
        [
          cell("Delmont Water Company"),
          spf(
            "Adverse opinion on GAAP and a separate opinion on the regulatory basis; no Basis of Accounting paragraph and no alert",
            "Regulatory-basis statements intended for general use get an opinion on GAAP, adverse here because the differences are material and pervasive, and a separate opinion on the regulatory basis. No alert is appropriate for general-use statements, and the paragraph explaining the GAAP opinion replaces the Basis of Accounting paragraph.",
          ),
        ],
        [
          cell("Eastgate Shipping"),
          spf(
            "No Basis of Accounting paragraph and no alert; reported on under AU-C 700",
            "IFRS as issued by the IASB is a general-purpose framework, so the audit and report follow AU-C 700, with an opinion that names IFRS. A framework other than U.S. GAAP is not automatically special-purpose, and foreign lenders as users do not change that.",
          ),
        ],
        [
          cell("Foxley Builders"),
          spf(
            "Basis of Accounting paragraph only; no description of purpose and no alert",
            "FRF for SMEs is not GAAP; it falls in AU-C 800's other-basis category. Like the cash and tax bases, it calls for a Basis of Accounting paragraph but no alert and no description of purpose.",
          ),
        ],
      ]),
      p(
        "**Part 2.** The firm also audits Kittredge Hardware Inc. Consider each finding in the Kittredge Hardware Findings exhibit separately, as if it were the only matter in the audit, and select the type of opinion it would lead to on Kittredge's income tax basis statements. " +
          ANY_TIMES,
      ),
      grid("kittredge-opinions", [400, 240], [
        [head("Finding"), head("Opinion")],
        [
          cell("1. Depreciation under MACRS"),
          opinion(
            "Unmodified",
            "Special-purpose statements are judged against their own framework. MACRS and bonus depreciation are the methods of the tax return, so $610,000 of depreciation is right on the income tax basis even though GAAP would show $400,000.",
          ),
        ],
        [
          cell("2. Allowance for expected credit losses"),
          opinion(
            "Qualified",
            "An allowance for expected credit losses is a GAAP measurement. On the income tax basis, bad debts are deducted when written off, so the $180,000 allowance is a misstatement under the framework Kittredge says it follows. It is material but not pervasive, so the opinion is qualified.",
          ),
        ],
        [
          cell("3. Differences from GAAP not quantified"),
          opinion(
            "Unmodified",
            "The statements must describe how the basis differs from GAAP, but the effects of the differences need not be quantified, so Note 1 is adequate.",
          ),
        ],
        [
          cell("4. Term loan disclosures omitted"),
          opinion(
            "Qualified",
            "For items similar to GAAP items, special-purpose statements need informative disclosures similar to GAAP's, such as a loan's rate, maturities, and covenants. The omission is a material but not pervasive misstatement, so the opinion is qualified.",
          ),
        ],
        [
          cell("5. No deferred income taxes"),
          opinion(
            "Unmodified",
            "The income tax basis follows the tax return, which has no deferred taxes, so their absence is consistent with the framework and is not a misstatement.",
          ),
        ],
        [
          cell("6. Branch records destroyed"),
          opinion(
            "Disclaimer of opinion",
            "The auditor cannot obtain sufficient appropriate evidence about inventory, and the possible effects are material and pervasive, so the auditor disclaims an opinion. An adverse opinion is for misstatements known to be material and pervasive, not for a lack of evidence.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00049: SSAE examination and review engagements ------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00049",
    title: "Attestation engagements: choosing the engagement and the examination report",
    blueprint: "IV-B-1",
    skill: "Application",
    reference: "/aud/attestation-and-review-engagements/attestation-engagements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "requests",
        "Engagement Requests",
        p("**Penhallow & Marsh, CPAs**\n**New attestation requests, Year 3.** The firm is independent of every party named below."),
        table(
          ["Client", "Request"],
          [
            [
              "Arbor Transit",
              "Wants limited assurance, at a lower cost than an examination, on its published on-time performance statistics for Year 2, measured against criteria published by a national transit association. Management will provide a written assertion.",
            ],
            [
              "Bellwood Paper",
              "Wants the firm to measure its Year 2 water withdrawals against a published industry protocol and to express an opinion on the results. Management accepts responsibility for the withdrawals but has not measured them and will not provide an assertion.",
            ],
            [
              "Cobalt Freight",
              "Its lender wants to engage the firm to apply procedures the lender has designed to Cobalt's fleet maintenance records and to report the procedures and the firm's findings. The lender will acknowledge that the procedures are appropriate for its purpose.",
            ],
            [
              "Dunlin Foods",
              "Wants a review of its compliance with the state's food labeling regulations for Year 2, because a review costs less than an examination.",
            ],
            [
              "Easton Mills",
              "Wants an opinion on its statement that its plants met a waste-reduction target. The criteria count waste sent to landfill but leave out incinerated waste, about 35% of the plants' total waste.",
            ],
            [
              "Fernway Logistics",
              "Its lenders want the highest assurance available on its Year 2 statement of greenhouse gas emissions, measured against a published protocol. Management will provide a written assertion.",
            ],
          ],
          { widths: [150, 490] },
        ),
      ),
      exhibit(
        "status",
        "Examination Findings",
        p(
          "Status of five examinations nearing completion. Each is an assertion-based examination under AT-C 205 measured against suitable criteria, and each matter below is the only matter affecting its report.",
        ),
        ol(
          "**Halden Cement, schedule of Year 2 emissions.** Emissions at one of Halden's nine plants are understated because a backup generator's fuel use was left out. The understatement is material but not pervasive, and management will not correct the schedule.",
          "**Inkwell Water District, schedule of Year 2 withdrawals.** Withdrawals from unmetered wells, about 30% of the total, are estimated from pump run-times, as the criteria allow, so they carry significant measurement uncertainty; the notes describe the method. The firm found no material misstatement and obtained all the evidence it needed.",
          "**Juniper Outfitters, schedule of royalties payable.** The firm found no material misstatement. The criteria are the royalty terms of a confidential license agreement, available only to Juniper and its licensor.",
          "**Kerrow Mining, statement of Year 2 energy use.** Errors in the meter data affect most of Kerrow's sites, and the resulting misstatements are material and pervasive. Management will not correct the statement.",
          "**Larkin Foods, schedule of Year 2 refrigerant losses.** A fire destroyed the maintenance logs for most of Larkin's sites, and no other evidence of the losses exists. The possible effects are material and pervasive.",
        ),
      ),
    ],
    body: [
      p(
        "You are a manager at Penhallow & Marsh, CPAs, which performs attestation engagements under the Statements on Standards for Attestation Engagements (SSAEs).",
      ),
      p(
        "**Part 1.** For each request in the Engagement Requests exhibit, select the engagement the firm can perform to meet it, or the reason it cannot accept the request as made. " +
          ANY_TIMES,
      ),
      grid("engagements", [200, 440], [
        [head("Client"), head("Engagement")],
        [
          cell("Arbor Transit"),
          attest(
            "Review under AT-C 210, with a negative-form conclusion",
            "A review gives limited assurance, mainly through inquiry and analytical procedures, and ends with a conclusion that the practitioner is not aware of any material modifications. Performance statistics may be reviewed, and the criteria are suitable and published.",
          ),
        ],
        [
          cell("Bellwood Paper"),
          attest(
            "Direct examination under AT-C 206, with an opinion",
            "In a direct examination the practitioner measures or evaluates the subject matter against the criteria and expresses an opinion on the results, with no assertion from the responsible party. Bellwood wants the firm to do the measuring and wants an opinion.",
          ),
        ],
        [
          cell("Cobalt Freight"),
          attest(
            "Agreed-upon procedures under AT-C 215, with procedures and findings",
            "An agreed-upon procedures engagement reports the procedures performed and the findings, with no opinion or conclusion. The engaging party, here Cobalt's lender, agrees to the procedures and acknowledges that they are appropriate for its purpose.",
          ),
        ],
        [
          cell("Dunlin Foods"),
          attest(
            "Do not accept as requested: the SSAEs do not permit a review of this subject matter",
            "The SSAEs do not permit a review of compliance with specified requirements, internal control, or prospective financial information. Dunlin can have an examination of its compliance or agreed-upon procedures instead.",
          ),
        ],
        [
          cell("Easton Mills"),
          attest(
            "Do not accept as requested: the criteria are not suitable",
            "Suitable criteria are relevant, objective, measurable, and complete. Criteria that leave out 35% of the waste a waste-reduction target is about omit a relevant factor, so they are not complete, and the firm cannot examine or review the statement against them.",
          ),
        ],
        [
          cell("Fernway Logistics"),
          attest(
            "Examination under AT-C 205, with an opinion",
            "An examination gives reasonable assurance, the highest level available under the SSAEs, and ends in an opinion. Management will provide an assertion, so it is an assertion-based examination under AT-C 205.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each examination in the Examination Findings exhibit, select the report the firm should issue. " + ANY_TIMES,
      ),
      grid("findings", [200, 440], [
        [head("Examination"), head("Report")],
        [
          cell("1. Halden Cement"),
          examReport(
            "Qualified opinion, stated directly on the subject matter",
            "A material misstatement that is not pervasive calls for a qualified opinion. Once the subject matter is materially misstated, the opinion is stated directly on the subject matter, not on management's assertion, which is itself wrong.",
          ),
        ],
        [
          cell("2. Inkwell Water District"),
          examReport(
            "Unmodified opinion with a paragraph describing significant inherent limitations",
            "Estimating about 30% of the withdrawals from pump run-times is a significant inherent limitation in measuring the subject matter, so the report describes it. It is neither a misstatement nor a lack of evidence, so the opinion stays unmodified.",
          ),
        ],
        [
          cell("3. Juniper Outfitters"),
          examReport(
            "Unmodified opinion with an alert restricting the report's use to specified parties",
            "Criteria available only to specified parties are acceptable, but the report includes an alert restricting its use to those parties, here Juniper and its licensor. The availability of the criteria does not change the opinion.",
          ),
        ],
        [
          cell("4. Kerrow Mining"),
          examReport(
            "Adverse opinion, stated directly on the subject matter",
            "Misstatements that are material and pervasive lead to an adverse opinion, stated directly on the subject matter. A disclaimer would be wrong: the firm has the evidence and knows the statement is misstated.",
          ),
        ],
        [
          cell("5. Larkin Foods"),
          examReport(
            "Disclaimer of opinion",
            "A lack of evidence whose possible effects are material and pervasive is a scope limitation that leads to a disclaimer of opinion. An adverse opinion requires a misstatement the practitioner has found.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00050: communicating internal control related matters ----- */
  {
    kind: "tbs",
    id: "TBS-AUD-00050",
    title: "Communicating significant deficiencies and material weaknesses",
    blueprint: "I-F-2",
    skill: "Application",
    reference: "/aud/ethics-professional-responsibilities-and-general-principles/communication-with-management-and-governance",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "deficiencies",
        "Summary of Control Deficiencies",
        p("**Saltmarsh Packaging Co.**\n**Summary of control deficiencies, Year 2 audit.** Overall materiality: $300,000."),
        table(
          ["No.", "Deficiency", "Evaluation", "Status"],
          [
            [
              "1",
              "Bank accounts and the inventory subledger were not reconciled to the general ledger in seven of the twelve months of Year 2. Our procedures found $640,000 of inventory misstatements that the Company's controls had not detected; management recorded our adjustments.",
              "Material weakness",
              "Not remediated",
            ],
            [
              "2",
              "Two accounts payable clerks can both add vendors to the vendor master file and approve payments to vendors.",
              "Significant deficiency",
              "Not remediated",
            ],
            [
              "3",
              "System access of employees who left the Company was not removed for as long as 90 days. We identified this during interim fieldwork in March, Year 2.",
              "Significant deficiency",
              "Remediated in October, Year 2",
            ],
            [
              "4",
              "Counts of the $500 petty cash fund are not documented.",
              "Deficiency (not significant)",
              "Communicated orally to the controller on February 20, Year 3",
            ],
          ],
          { widths: [50, 330, 130, 130] },
        ),
      ),
      exhibit(
        "notes",
        "Engagement Notes",
        fields(
          ["Client:", "Saltmarsh Packaging Co., a nonissuer"],
          ["Audit firm:", "Wren & Halloway LLP, Portland, Maine"],
          ["Year-end:", "December 31, Year 2"],
        ),
        ul(
          "Saltmarsh has a board of directors with an audit committee, which oversees financial reporting.",
          "The auditor's report is dated February 26, Year 3. The report release date is March 4, Year 3.",
          "The audit committee next meets on April 20, Year 3, and the full board on June 12, Year 3. The partner plans to date and send the letter on the day of one of these meetings.",
          "Management's written response to deficiencies 1 to 3 will be attached to the letter. We did not audit the response.",
          "Saltmarsh's bank has asked the CFO for a copy of any letter on internal control.",
          "Saltmarsh's revenue for Year 2 was $38,000,000. It plans to install a new ERP system in Year 4.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm, Wren & Halloway LLP, has completed its audit of the Year 2 financial statements of Saltmarsh Packaging Co., a nonissuer, under GAAS. A staff accountant drafted the letter below to communicate internal control related matters identified in the audit. Review it against the exhibits and the requirements of AU-C 265.",
      ),
      p(REVISE),
      review(
        "letter",
        rp(
          segment(
            "addressee",
            "To the Chief Financial Officer of Saltmarsh Packaging Co.:",
            [
              "To Management, the Audit Committee, and the Board of Directors of Saltmarsh Packaging Co.:",
              "To the Stockholders of Saltmarsh Packaging Co.:",
            ],
            "To Management, the Audit Committee, and the Board of Directors of Saltmarsh Packaging Co.:",
            "AU-C 265 requires significant deficiencies and material weaknesses to be communicated in writing to those charged with governance and to management. Saltmarsh's board and its audit committee are those charged with governance; a letter to the CFO alone, or to stockholders, does not meet the requirement.",
          ),
        ),
        rp(
          "In planning and performing our audit of the financial statements of Saltmarsh Packaging Co. (the Company) as of and for the year ended December 31, Year 2, in accordance with auditing standards generally accepted in the United States of America, we considered the Company's internal control over financial reporting (internal control) as a basis for designing audit procedures that are appropriate in the circumstances for the purpose of expressing our opinion on the financial statements, ",
          segment(
            "purpose",
            "and to express an opinion on the effectiveness of the Company's internal control.",
            [
              "but not for the purpose of expressing an opinion on the effectiveness of the Company's internal control. Accordingly, we do not express an opinion on the effectiveness of the Company's internal control.",
              "and to provide limited assurance on the effectiveness of the Company's internal control.",
            ],
            "but not for the purpose of expressing an opinion on the effectiveness of the Company's internal control. Accordingly, we do not express an opinion on the effectiveness of the Company's internal control.",
            "In a financial statement audit the auditor considers internal control only to design audit procedures, and the letter must say that no opinion is expressed on its effectiveness. Neither an opinion nor limited assurance on internal control comes from a financial statement audit.",
          ),
        ),
        rp(
          segment(
            "limited",
            "Our consideration of internal control was for the limited purpose described in the preceding paragraph and was not designed to identify all deficiencies in internal control that might be material weaknesses or significant deficiencies and therefore, material weaknesses or significant deficiencies may exist that were not identified.",
            [
              "Our consideration of internal control was designed to identify all deficiencies in internal control that might be material weaknesses or significant deficiencies.",
              "Our consideration of internal control was for the limited purpose described in the preceding paragraph, and we therefore did not identify any material weaknesses or significant deficiencies.",
            ],
            "original",
            "The letter must state that the consideration of internal control was not designed to identify all deficiencies that might be significant deficiencies or material weaknesses, so others may exist. The alternatives overstate the work or contradict the deficiencies the audit found.",
          ),
          " However, as discussed below, we identified certain deficiencies in internal control that we consider to be a material weakness and significant deficiencies.",
        ),
        rp(
          "A deficiency in internal control exists when the design or operation of a control does not allow management or employees, in the normal course of performing their assigned functions, to prevent, or detect and correct, misstatements on a timely basis. A material weakness is a deficiency, or a combination of deficiencies, in internal control, such that there is ",
          segment(
            "mw-definition",
            "a reasonable possibility that a material misstatement of the entity's financial statements will not be prevented, or detected and corrected, on a timely basis.",
            [
              "a probability of more than 50% that a material misstatement of the entity's financial statements will not be prevented, or detected and corrected, on a timely basis.",
              "a remote likelihood that a misstatement of the entity's financial statements will not be prevented, or detected and corrected, on a timely basis.",
            ],
            "original",
            "AU-C 265 defines a material weakness by a reasonable possibility (more than remote) that a material misstatement will not be prevented, or detected and corrected, on a timely basis. A more-than-50% threshold sets the bar too high, and a remote likelihood of any misstatement sets it far too low.",
          ),
          " We consider the following deficiency in the Company's internal control to be a material weakness:",
        ),
        rp(
          "**Account reconciliations.** The Company did not reconcile its bank accounts or its inventory subledger to the general ledger in seven of the twelve months of Year 2. ",
          segment(
            "mw-effect",
            "Because the Company recorded the resulting adjustments after we brought them to its attention, this deficiency had no potential effect on the financial statements.",
            [
              "As a result, inventory misstatements totaling $640,000 were not detected by the Company's controls and were corrected only after we identified them during our audit. Without timely reconciliations, errors could cause a material misstatement of the financial statements that would not be prevented, or detected and corrected, on a timely basis.",
              "As a result, we were unable to complete our audit of inventory and have disclaimed an opinion on the financial statements.",
            ],
            "As a result, inventory misstatements totaling $640,000 were not detected by the Company's controls and were corrected only after we identified them during our audit. Without timely reconciliations, errors could cause a material misstatement of the financial statements that would not be prevented, or detected and corrected, on a timely basis.",
            "The letter describes each deficiency and explains its potential effects. Correcting the misstatements the auditor found does not remove the potential effect; a material misstatement that the entity's controls missed is itself an indicator of a material weakness. The audit was completed, so nothing suggests a disclaimer.",
          ),
        ),
        rp(
          "A significant deficiency is a deficiency, or a combination of deficiencies, in internal control that is less severe than a material weakness, yet important enough to merit attention by those charged with governance. We consider the following deficiencies in the Company's internal control to be significant deficiencies:",
        ),
        rp(
          "**Vendor master file access.** Two accounts payable clerks have system access that allows them both to add vendors to the vendor master file and to approve payments to vendors. This combination of duties could allow an employee to create a fictitious vendor and approve payments to it without detection by others.",
        ),
        rp(
          "**System access of former employees.** ",
          segment(
            "remediated",
            "Because the Company corrected this deficiency in October, Year 2, it is not described in this letter.",
            [
              "The Company did not remove the system access of employees who left for as long as 90 days, which could have allowed unauthorized changes to its records. The Company corrected this deficiency in October, Year 2.",
              "Because the Company corrected this deficiency in October, Year 2, it is reported only as a deficiency that merits management's attention.",
            ],
            "The Company did not remove the system access of employees who left for as long as 90 days, which could have allowed unauthorized changes to its records. The Company corrected this deficiency in October, Year 2.",
            "Significant deficiencies and material weaknesses identified during the audit are communicated in writing even if they were remediated during the audit. This one was identified in March, Year 2, and evaluated as a significant deficiency, so the letter describes it and may note that it has been corrected.",
          ),
        ),
        rp(
          segment(
            "no-others",
            "We did not identify any other deficiencies in internal control, and we therefore conclude that the Company's internal control is otherwise effective.",
            [
              "We identified no other deficiencies of any kind in the Company's internal control.",
              "Other than the matters described above, the Company's internal control is effective.",
            ],
            "delete",
            "A financial statement audit is not designed to find all deficiencies, so the letter may not conclude that internal control is effective or imply that none others exist; a written statement that no significant deficiencies were identified is prohibited for the same reason. The sentence is also untrue: the petty cash deficiency exists, and it was properly communicated to management orally.",
          ),
        ),
        rp(
          "The Company's written response to the material weakness and significant deficiencies identified in our audit, which is attached, ",
          segment(
            "response",
            "has been tested by us and, in our opinion, will correct the deficiencies described above.",
            [
              "was not subjected to the auditing procedures applied in the audit of the financial statements and, accordingly, we express no opinion on it.",
              "has been reviewed by us, and we are not aware of any material modifications that should be made to it.",
            ],
            "was not subjected to the auditing procedures applied in the audit of the financial statements and, accordingly, we express no opinion on it.",
            "When management's written response is included with the letter, the auditor may add a paragraph disclaiming an opinion on it, stating that it was not subjected to the auditing procedures. The firm did not audit or review the response, so it can give neither an opinion nor any assurance on it.",
          ),
        ),
        rp(
          "This communication is intended solely for the information and use of management, the audit committee, the board of directors, and others within the organization, ",
          segment(
            "restriction",
            "and may also be furnished to the Company's lenders and other users of its financial statements.",
            [
              "and is not intended to be, and should not be, used by anyone other than these specified parties.",
              "and is intended for general use by anyone who receives the Company's financial statements.",
            ],
            "and is not intended to be, and should not be, used by anyone other than these specified parties.",
            "The communication includes an alert restricting its use to management, those charged with governance, others within the organization, and any governmental authority the auditor must report to. The bank's request does not make it a specified party.",
          ),
        ),
        rp("Wren & Halloway LLP\nPortland, Maine"),
        rp(
          segment(
            "date",
            "June 12, Year 3",
            ["April 20, Year 3", "July 31, Year 3"],
            "April 20, Year 3",
            "For a nonissuer, the written communication is made no later than 60 days after the report release date: March 4, Year 3, plus 60 days is May 3, Year 3. The audit committee meeting on April 20 meets that deadline; June 12 and July 31 are too late.",
          ),
        ),
      ),
    ],
  },
];
