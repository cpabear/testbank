import type { McqQuestion } from "~/exam/types";
import { choices, p } from "../build";

/**
 * REG Area I: Ethics, Professional Responsibilities and Federal Tax
 * Procedures (10-20% of the section). Written for this project.
 */
const ch = "/reg/ethics-and-federal-tax-procedures";
const ethics = `${ch}/ethics-and-responsibilities-in-tax-practice`;
const proc = `${ch}/federal-tax-procedures`;

export const regArea1: McqQuestion[] = [
  {
    id: "reg-c230-unlimited-representation",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: ethics,
    stem: [
      p("Under Treasury Department Circular 230, which of the following individuals may represent any taxpayer before any office of the IRS on any matter, without a limit on the types of returns or issues involved?"),
    ],
    choices: choices(
      "A return preparer who holds an Annual Filing Season Program record of completion.",
      "An enrolled agent.",
      "An unenrolled preparer who signed the return under examination.",
      "An enrolled retirement plan agent.",
    ),
    answer: "B",
    explanation:
      "Attorneys, CPAs and enrolled agents have unlimited practice rights before the IRS (Circular 230 §10.3(a)-(c)). Enrolled retirement plan agents are limited to retirement plan matters (§10.3(e)). Annual Filing Season Program record holders may represent only clients whose returns they prepared and signed, and only before revenue agents, customer service representatives and the Taxpayer Advocate Service (§10.3(f)). Other unenrolled preparers have no representation rights for returns filed after 2015.",
  },
  {
    id: "reg-c230-client-omission",
    blueprint: "I-A-1",
    skill: "Application",
    reference: ethics,
    stem: [
      p("While preparing Lena Ortiz's 2026 individual income tax return, a CPA learns that Ortiz failed to report $12,000 of consulting income on her 2025 return, which another preparer filed. Ortiz has not asked the CPA to do anything about the 2025 return."),
      p("Under Circular 230, what must the CPA do?"),
    ],
    choices: choices(
      "Promptly advise Ortiz of the omission and the consequences of not correcting it.",
      "Notify the IRS of the omission in writing within 30 days.",
      "File an amended 2025 return for Ortiz that reports the omitted $12,000 of income.",
      "Withdraw from the engagement and tell the IRS why.",
    ),
    answer: "A",
    explanation:
      "Circular 230 §10.21 requires a practitioner who knows that a client has not complied with the revenue laws, or has made an error or omission on a return, to promptly advise the client of the noncompliance, error or omission and of its consequences. The practitioner is not required to notify the IRS, file an amended return or withdraw; doing so without the client's consent would also breach confidentiality.",
  },
  {
    id: "reg-c230-contingent-fee-exception",
    blueprint: "I-A-1",
    skill: "Application",
    reference: ethics,
    stem: [
      p("A CPA is considering four engagements and would like to charge a fee equal to a percentage of the tax saved in each."),
      p("Under Circular 230, for which engagement may the CPA charge a contingent fee?"),
    ],
    choices: choices(
      "Preparing a client's original 2026 Form 1040 for a fee equal to 10% of the refund.",
      "Preparing an amended 2025 return the client requested after reading about a missed credit, at a time when no IRS examination of any year is pending.",
      "Preparing an amended return that the client will file 60 days after receiving written notice that the IRS is examining the original return.",
      "Preparing an original 2026 return for a client whose 2024 return was examined by the IRS last year.",
    ),
    answer: "C",
    explanation:
      "Circular 230 §10.27 generally bars contingent fees for services in connection with a matter before the IRS. One exception covers an amended return or claim for refund filed within 120 days after the taxpayer receives a written notice of examination of, or a written challenge to, the original return; a return filed 60 days after the notice qualifies. Fees based on the refund or savings on an original return, or on an amended return filed without a pending examination, are not permitted, and a prior-year examination does not change that.",
  },
  {
    id: "reg-c230-records-fee-dispute",
    blueprint: "I-A-1",
    skill: "Remembering and Understanding",
    reference: ethics,
    stem: [
      p("A client disputes a CPA's fee and asks the CPA to return the client's records. Applicable state law does not allow a practitioner to keep a client's records in a fee dispute."),
      p("Under Circular 230, which of the following may the CPA withhold until the fee is paid?"),
    ],
    choices: choices(
      "Forms W-2 and 1099 the client provided for the engagement.",
      "The client's bank statements used to compute business income.",
      "A copy of the prior-year return the CPA prepared, signed and delivered to the client last year.",
      "A return the CPA completed but has not delivered, if the unpaid fee is for that return.",
    ),
    answer: "D",
    explanation:
      "Circular 230 §10.28 requires a practitioner, at the client's request, to promptly return any and all records of the client needed to comply with federal tax obligations, even if fees are unpaid. Records of the client include documents the client provided and any return already delivered to the client or filed. They do not include a return or other document the practitioner prepared but is withholding pending payment of the fee for that document, so the undelivered return may be withheld.",
  },
  {
    id: "reg-preparer-definition",
    blueprint: "I-A-2",
    skill: "Remembering and Understanding",
    reference: ethics,
    stem: [
      p("For purposes of the preparer penalties in the Internal Revenue Code, which of the following persons is a tax return preparer?"),
    ],
    choices: choices(
      "An employee who prepares the federal income tax return of the employer.",
      "A person who provides only typing, copying and other mechanical help on a return that someone else prepares for a fee.",
      "A person who prepares a neighbor's return without receiving any compensation.",
      "A person who, for a fee, gives advice on a completed transaction that determines a substantial portion of a return.",
    ),
    answer: "D",
    explanation:
      "IRC §7701(a)(36) defines a tax return preparer as a person who prepares for compensation, or employs others to prepare for compensation, all or a substantial portion of a return or refund claim. Under Reg. §301.7701-15, a person who gives paid advice on a completed transaction that is a substantial portion of a return is a nonsigning preparer. The definition excludes typing and other mechanical help, employees preparing the employer's return, and anyone who is not compensated.",
  },
  {
    id: "reg-6694a-understatement-penalty",
    blueprint: "I-A-2",
    skill: "Application",
    reference: ethics,
    stem: [
      p("A paid preparer charged $4,600 to prepare a client's 2026 income tax return. The return took a position that lacked substantial authority and was not disclosed, and the preparer knew or reasonably should have known of the position. The resulting understatement was not due to willful or reckless conduct, and there was no reasonable cause."),
      p("What is the preparer penalty under IRC §6694 for this return?"),
    ],
    choices: choices("$1,000", "$2,300", "$3,450", "$5,000"),
    answer: "B",
    explanation:
      "The §6694(a) penalty for an understatement due to an unreasonable position is the greater of $1,000 or 50% of the income the preparer derived from the return: 50% × $4,600 = $2,300. The $5,000 minimum and 75% rate ($3,450) apply under §6694(b) only to willful or reckless conduct.",
  },
  {
    id: "reg-state-board-license-authority",
    blueprint: "I-B",
    skill: "Remembering and Understanding",
    reference: `${ch}/licensing-and-disciplinary-systems`,
    stem: [
      p("Which of the following statements about the regulation of licensed CPAs is correct?"),
    ],
    choices: choices(
      "The AICPA may revoke the license of a CPA who violates its Code of Professional Conduct.",
      "NASBA issues CPA licenses on behalf of each state and territory.",
      "The state board of accountancy that issued a CPA's license may suspend or revoke it.",
      "A license revoked in one state is automatically revoked in every other state where the CPA holds one.",
    ),
    answer: "C",
    explanation:
      "Each jurisdiction's board of accountancy issues CPA licenses and is the body that may suspend or revoke them. The AICPA can only suspend or expel members from the AICPA, and NASBA is an association of boards that does not license anyone. Another state may take its own disciplinary action based on a revocation elsewhere, but revocation does not happen automatically.",
  },
  {
    id: "reg-jury-trial-forum",
    blueprint: "I-C-1",
    skill: "Remembering and Understanding",
    reference: proc,
    stem: [
      p("A taxpayer has received a statutory notice of deficiency and wants a jury to decide the dispute. Which course of action allows the case to be tried before a jury?"),
    ],
    choices: choices(
      "File a petition with the U.S. Tax Court within 90 days of the notice.",
      "Pay the deficiency, file a refund claim and, after it is denied, sue in a U.S. district court.",
      "Pay the deficiency, file a refund claim and, after it is denied, sue in the U.S. Court of Federal Claims.",
      "Elect the small tax case procedure of the U.S. Tax Court.",
    ),
    answer: "B",
    explanation:
      "A jury trial is available only in a refund suit in a U.S. district court, which requires paying the tax and filing a refund claim first. The Tax Court (including its small case procedure) and the Court of Federal Claims decide cases without a jury.",
  },
  {
    id: "reg-six-year-assessment-period",
    blueprint: "I-C-1",
    skill: "Application",
    reference: proc,
    stem: [
      p("Ben Kowalski filed his 2025 individual income tax return on March 2, 2026. The return reported gross income of $200,000 but omitted $60,000 of gross income from a side business. The omission was not fraudulent, and no agreement to extend the assessment period was signed."),
      p("What is the last day on which the IRS may assess additional tax for 2025?"),
    ],
    choices: choices("March 2, 2029", "April 15, 2029", "March 2, 2032", "April 15, 2032"),
    answer: "D",
    explanation:
      "Because the omitted gross income ($60,000) exceeds 25% of the gross income stated on the return ($200,000 × 25% = $50,000), the assessment period is six years (IRC §6501(e)). A return filed before its due date is treated as filed on the due date (§6501(b)(1)), so the period runs from April 15, 2026, and ends April 15, 2032.",
  },
  {
    id: "reg-fbar-aggregate-threshold",
    blueprint: "I-C-2",
    skill: "Application",
    reference: proc,
    stem: [
      p("During 2026, Maya Chen, a U.S. citizen, held three bank accounts in Canada. The highest balances during the year were $4,200, $3,900 and $2,600. On December 31, 2026, the three accounts held a total of $7,500."),
      p("Which of the following statements about Chen's reporting of these accounts for 2026 is correct?"),
    ],
    choices: choices(
      "She must file FinCEN Form 114 electronically with FinCEN.",
      "She need not file because no single account exceeded $10,000.",
      "She must attach FinCEN Form 114 to her Form 1040.",
      "She need not file because the year-end total did not exceed $10,000.",
    ),
    answer: "A",
    explanation:
      "A U.S. person must file a Report of Foreign Bank and Financial Accounts (FBAR, FinCEN Form 114) if the aggregate maximum value of foreign financial accounts exceeds $10,000 at any time during the year. The maxima total $10,700, so a report is required even though no single account and the year-end total did not exceed $10,000. The FBAR is filed electronically with FinCEN through the BSA E-Filing System, not with the income tax return.",
  },
  {
    id: "reg-charitable-acknowledgment",
    blueprint: "I-C-2",
    skill: "Application",
    reference: proc,
    stem: [
      p("In 2026, Omar Haddad wrote a single $400 check to his church as a contribution and received nothing in return. He itemizes deductions and has his canceled check as his only record of the gift."),
      p("What substantiation does Haddad need to deduct the contribution?"),
    ],
    choices: choices(
      "None beyond the canceled check, because the gift was paid by check.",
      "A qualified appraisal of the contribution.",
      "A contemporaneous written acknowledgment from the church.",
      "A completed Form 8283 attached to his return.",
    ),
    answer: "C",
    explanation:
      "A bank record or written communication from the donee is enough for a cash contribution of less than $250, but a single contribution of $250 or more requires a contemporaneous written acknowledgment from the donee organization (IRC §170(f)(8)). The acknowledgment must state the amount and whether goods or services were provided, and must be obtained by the earlier of the return's filing date or its due date including extensions. Appraisals and Form 8283 relate to noncash gifts.",
  },
  {
    id: "reg-ftf-ftp-combined-penalty",
    blueprint: "I-C-3",
    skill: "Application",
    reference: proc,
    stem: [
      p("Rosa Delgado did not request an extension and filed her 2026 individual return 50 days after its due date. She paid the $20,000 balance due with the return. Her failure was not fraudulent and was not due to reasonable cause."),
      p("Ignoring interest, what is the total of Delgado's failure-to-file and failure-to-pay penalties?"),
    ],
    choices: choices("$1,100", "$1,800", "$2,000", "$2,200"),
    answer: "C",
    explanation:
      "A part of a month counts as a full month, so the return is two months late. Failure-to-pay penalty: 0.5% × 2 × $20,000 = $200. Failure-to-file penalty: 5% × 2 × $20,000 = $2,000, reduced by the failure-to-pay penalty for the same months (IRC §6651(c)(1)) to $1,800. Total: $1,800 + $200 = $2,000. The minimum failure-to-file penalty applies only to returns more than 60 days late.",
  },
  {
    id: "reg-substantial-authority-sources",
    blueprint: "I-C-4",
    skill: "Remembering and Understanding",
    reference: proc,
    stem: [
      p("A taxpayer is deciding whether substantial authority supports a return position. Under Treasury regulations, which of the following is NOT considered authority for this purpose?"),
    ],
    choices: choices(
      "An article analyzing the issue in a professional tax journal.",
      "A private letter ruling issued by the IRS to a different taxpayer.",
      "A congressional committee report explaining the statute.",
      "A Tax Court memorandum decision.",
    ),
    answer: "A",
    explanation:
      "Reg. §1.6662-4(d)(3)(iii) lists the authorities considered in the substantial authority analysis, including the Code, regulations, court cases, revenue rulings, private letter rulings and technical advice memoranda issued after October 31, 1976, and committee reports and other statements of congressional intent. Conclusions in treatises, legal periodicals and opinions of tax professionals are expressly not authority.",
  },
  {
    id: "reg-restatement-third-party-liability",
    blueprint: "I-D-1",
    skill: "Remembering and Understanding",
    reference: `${ch}/legal-duties-and-responsibilities`,
    stem: [
      p("Under the approach of the Restatement (Second) of Torts, followed by a majority of states, to which third parties is a CPA liable for ordinary negligence in preparing financial information for a client?"),
    ],
    choices: choices(
      "Only parties in privity of contract with the CPA.",
      "Parties, or members of a limited class of parties, the CPA knew would rely on the information.",
      "Any party whom the CPA could reasonably have foreseen would obtain and rely on the information.",
      "No third parties, because liability to third parties requires fraud.",
    ),
    answer: "B",
    explanation:
      "Under the Restatement approach, a CPA is liable for negligence to the client and to known users or a limited class of intended users whose reliance the CPA knew of, even if their identities were not known. The Ultramares rule limits liability to parties in privity or near privity, and the minority foreseeability approach extends it to all reasonably foreseeable users. Liability to all third parties for fraud exists under every approach.",
  },
  {
    id: "reg-7525-practitioner-privilege",
    blueprint: "I-D-2",
    skill: "Remembering and Understanding",
    reference: `${ch}/legal-duties-and-responsibilities`,
    stem: [
      p("Which of the following statements about the federally authorized tax practitioner privilege under IRC §7525 is correct?"),
    ],
    choices: choices(
      "It protects information a client gives a CPA to prepare an income tax return.",
      "It can be asserted in a criminal tax prosecution.",
      "It protects written communications that promote participation in a tax shelter.",
      "It can be asserted in a noncriminal tax proceeding in federal court brought by or against the United States.",
    ),
    answer: "D",
    explanation:
      "Section 7525 extends the common law attorney-client privilege to tax advice from a federally authorized tax practitioner, but only in noncriminal tax matters before the IRS and noncriminal tax proceedings in federal court brought by or against the United States. It does not apply to criminal matters, to written communications promoting tax shelters, or to information given for return preparation, which is not confidential tax advice.",
  },
];
