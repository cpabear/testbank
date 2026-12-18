import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  cr,
  dr,
  exhibit,
  fields,
  grid,
  head,
  journal,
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

/** The instructions for every document review task in this file. */
const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-AUD-00061: independence at a bank client ------------------------ */

const independenceEffect = picker([
  "Impaired: a direct financial interest held by a covered member or immediate family",
  "Impaired: an indirect financial interest that is material to the covered member",
  "Not impaired: an indirect financial interest that is not material to the covered member",
  "Not impaired: a direct financial interest that is immaterial to the individual",
  "Impaired: a close relative's interest that is material to the relative and known to the team member",
  "Not impaired: a close relative's interest counts only if the relative holds a key position at the client",
  "Not impaired: the individual is not a covered member",
  "Impaired: a loan from the client that is neither grandfathered nor a permitted loan",
  "Not impaired: a grandfathered loan or a permitted loan",
  "Impaired: the firm would assume a management responsibility",
  "Not impaired: the general requirements for nonattest services are met",
  "Evaluate the threat under the conceptual framework; no specific rule addresses it",
]);

const bankIndependence: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00061",
  title: "AICPA independence: financial interests, relatives, loans and nonattest services at a bank client",
  blueprint: "I-A-1",
  skill: "Application",
  reference: "/aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "engagement",
      "Engagement Information",
      p("**Stavely Garnock LLP**\n**Engagement information: Tollgate Savings Bank, Year 2 audit**"),
      table(
        ["Item", "Details"],
        [
          [
            "Client",
            "Tollgate Savings Bank, a state-chartered savings bank owned by 240 shareholders. Its shares are not registered with the SEC (a nonissuer). Fiscal year ends December 31.",
          ],
          [
            "Engagement",
            "Audit of the financial statements for the year ended December 31, Year 2, under GAAS. The firm signed its first engagement letter with Tollgate on March 4, Year 1, and has audited Tollgate every year since. Neither party has given notice of ending the relationship.",
          ],
          ["Offices", "The firm has two offices, Omaha and Lincoln. The lead engagement partner primarily practices in the Omaha office."],
          [
            "Engagement team",
            "Imani Boughton, lead engagement partner; Priya Moorcroft, manager; Caleb Tremont and Marcus Ivey, seniors; Ines Cardona and Dana Rowntree, staff accountants. All work in the Omaha office.",
          ],
          [
            "Other services",
            "None in Year 2. Tollgate's CFO has asked for two services in Year 3 (matters 9 and 10 in the coordinator's memo).",
          ],
          ["Fees", "The Year 2 audit fee is $185,000. The Year 1 audit fee was paid in full in April, Year 2."],
        ],
        { widths: [150, null] },
      ),
    ),
    exhibit(
      "memo",
      "Independence Coordinator's Memo",
      fields(
        ["To:", "Imani Boughton, lead engagement partner"],
        ["From:", "Hollis Quaile, independence coordinator"],
        ["Date:", "January 15, Year 3"],
        ["Subject:", "Tollgate Savings Bank: matters from the annual independence confirmations"],
      ),
      p(
        "The annual confirmations and the firm's investment-tracking system raised the matters below. Each is described as it stands today; no one has acted on any of them yet. All loans described were made under Tollgate's normal lending procedures, terms, and requirements, and all are current.",
      ),
      ol(
        "Lionel Ostwald, a tax partner in the Omaha office, owns 150 shares of Tollgate common stock worth about $6,000, which is immaterial to him. He has never worked on Tollgate or for it.",
        "Ruth Feltham, an audit partner in the Lincoln office, owns 400 shares of Tollgate, 0.2% of its outstanding shares. She has never worked on Tollgate, provided any service to it, or supervised anyone who has.",
        "Priya Moorcroft's husband owns $48,000 of shares in a large, diversified stock mutual fund that holds 1.5% of its assets in Tollgate stock. Neither of them directs the fund's investments. Their net worth is about $1.2 million.",
        "Imani Boughton owns units of a regional bank stock fund that is not diversified; Tollgate is its largest holding. Her share of the fund's Tollgate holding is $96,000, about 15% of her net worth. She does not direct the fund's investments.",
        "Caleb Tremont's father, who is not his dependent, owns Tollgate stock worth $220,000, more than half of the father's net worth. Caleb has known of the holding for years. His father holds no position at Tollgate.",
        "Ines Cardona obtained a $28,000 loan from Tollgate in August, Year 2, to buy a car. The loan is collateralized by the car.",
        "Imani Boughton has a home mortgage from Tollgate that she obtained in June, Year 0, before Tollgate became a client of the firm. Its terms have not changed, and the house is worth well more than the remaining balance.",
        "Marcus Ivey, who has been on the Tollgate engagement team since the Year 1 audit, opened a $40,000 home equity line of credit at Tollgate in October, Year 2, secured by his house. He has drawn the full $40,000.",
        "Tollgate's CFO, a CPA, asked the firm to draft Tollgate's Year 2 financial statements and notes from its adjusted trial balance. The CFO will make every decision about the statements, review and approve the draft, and accept responsibility for it, and the firm will document this understanding in writing before it begins.",
        "The CFO also asked that a firm manager approve, on Tollgate's behalf, the monthly list of consumer loans to be charged off while Tollgate's chief credit officer is on medical leave from February to April, Year 3.",
        "Dana Rowntree's college roommate, with whom she travels every summer, became Tollgate's chief credit officer on January 5, Year 3. They are not related.",
      ),
      p(
        "Several team members also keep checking accounts at Tollgate. Every balance is within the deposit insurance limit.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm, Stavely Garnock LLP, is auditing the financial statements of Tollgate Savings Bank, a nonissuer, for the year ended December 31, Year 2. The AICPA Code of Professional Conduct applies. You are helping the lead engagement partner resolve the matters in the independence coordinator's memo before year-end fieldwork begins.",
    ),
    p(
      "For each matter in column A, select in column B its effect on the firm's independence for the Tollgate audit, with the reason, as each matter stands today. For matters 9 and 10, consider the service as requested. " +
        ANY_TIMES,
    ),
    grid("independence", [330, 500], [
      [head("Matter"), head("Effect on independence")],
      [
        cell("1. Lionel Ostwald's Tollgate shares"),
        independenceEffect(
          "Impaired: a direct financial interest held by a covered member or immediate family",
          "Every partner in the office where the lead engagement partner primarily practices is a covered member, whether or not the partner works on the engagement. Ostwald is an Omaha partner, and a direct financial interest of a covered member impairs independence however small, so the $6,000 being immaterial to him does not help.",
        ),
      ],
      [
        cell("2. Ruth Feltham's Tollgate shares"),
        independenceEffect(
          "Not impaired: the individual is not a covered member",
          "Feltham practices in the Lincoln office, has never worked on or for Tollgate, and supervises no one who has, so she is not a covered member. A partner who is not a covered member impairs independence only by owning more than 5% of an attest client's outstanding equity, and 0.2% is well below that.",
        ),
      ],
      [
        cell("3. The diversified fund owned by Priya Moorcroft's husband"),
        independenceEffect(
          "Not impaired: an indirect financial interest that is not material to the covered member",
          "Moorcroft is on the team, and her husband is immediate family, so his interests count as hers. Shares of a diversified fund that neither of them directs are an indirect interest in Tollgate: $48,000 × 1.5% = $720, against a net worth of about $1.2 million, is not material. Only a direct interest impairs at any amount.",
        ),
      ],
      [
        cell("4. Imani Boughton's regional bank fund"),
        independenceEffect(
          "Impaired: an indirect financial interest that is material to the covered member",
          "Through a fund she does not direct, Boughton's interest in Tollgate is indirect, so it impairs independence only if material to her. A $96,000 share of the Tollgate holding, about 15% of her net worth, is material. Treating it as direct would reach the same result for the wrong reason.",
        ),
      ],
      [
        cell("5. Caleb Tremont's father's Tollgate stock"),
        independenceEffect(
          "Impaired: a close relative's interest that is material to the relative and known to the team member",
          "A nondependent parent is a close relative, not immediate family. A close relative's financial interest impairs independence when it is material to the relative and known to the team member: $220,000 is more than half of the father's net worth, and Caleb knows of it. A key position is a separate test that applies to the relative's job, not to the relative's holdings.",
        ),
      ],
      [
        cell("6. Ines Cardona's car loan"),
        independenceEffect(
          "Not impaired: a grandfathered loan or a permitted loan",
          "An automobile loan collateralized by the vehicle and made under the bank's normal lending procedures, terms, and requirements is a permitted loan, which a covered member may obtain from a financial institution client at any time, provided it is kept current.",
        ),
      ],
      [
        cell("7. Imani Boughton's home mortgage"),
        independenceEffect(
          "Not impaired: a grandfathered loan or a permitted loan",
          "A home mortgage obtained under normal lending procedures before the lender became an attest client does not impair independence (it is grandfathered) as long as it stays current, its terms do not change, and the collateral is worth at least the balance. The mortgage dates from June, Year 0, before the firm's first engagement letter in March, Year 1, its terms have not changed, and the house is worth more than the balance.",
        ),
      ],
      [
        cell("8. Marcus Ivey's home equity line of credit"),
        independenceEffect(
          "Impaired: a loan from the client that is neither grandfathered nor a permitted loan",
          "A secured loan from a lending institution client is allowed only if it was obtained before the lender became an attest client or before the borrower became a covered member. Ivey opened the line in October, Year 2, while on the team of a client the firm had audited since Year 1. It is not one of the loans permitted at any time either: auto loans and leases collateralized by the vehicle, loans fully collateralized by cash deposits or cash surrender value, and consumer loans and overdrafts totaling $10,000 or less.",
        ),
      ],
      [
        cell("9. Drafting the Year 2 financial statements"),
        independenceEffect(
          "Not impaired: the general requirements for nonattest services are met",
          "Preparing financial statements from the client's trial balance creates a self-review threat, but the Code permits it when the client performs all management responsibilities, designates an individual with suitable skill, knowledge, or experience to oversee the service and accept responsibility for it, and the firm documents the understanding. The CFO, a CPA, does all three.",
        ),
      ],
      [
        cell("10. Approving monthly loan charge-offs"),
        independenceEffect(
          "Impaired: the firm would assume a management responsibility",
          "Deciding which loans to charge off authorizes transactions on Tollgate's behalf, a management responsibility. Assuming one impairs independence whatever safeguards are applied, and the fact that the arrangement lasts only three months does not change that.",
        ),
      ],
      [
        cell("11. Dana Rowntree's former roommate"),
        independenceEffect(
          "Evaluate the threat under the conceptual framework; no specific rule addresses it",
          "A friend is neither immediate family nor a close relative, so no specific rule covers the relationship. A close friendship with the chief credit officer creates a familiarity threat that the firm evaluates under the conceptual framework, applying safeguards, such as removing Rowntree from work on the loan portfolio, if the threat is significant.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00062: planning letter to the audit committee --------------- */

const planningLetter: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00062",
  title: "Communicating the planned scope and timing to an audit committee: review of a draft letter",
  blueprint: "I-F-1",
  skill: "Application",
  reference: "/aud/ethics-professional-responsibilities-and-general-principles/communication-with-management-and-governance",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "planning",
      "Planning Memo Excerpt",
      p("**Brindlewood Senior Living Communities, Inc.**\n**Audit planning memo, year ending June 30, Year 2 (excerpt)**"),
      ul(
        "Brindlewood, a nonissuer, operates nine continuing care retirement communities. Its board's audit committee has three members, all independent directors; none is part of management.",
        "Significant risks: management override of controls; improper recognition of resident service revenue (the presumed fraud risk, not rebutted); and the measurement of the obligation to provide future services to residents, an estimate that depends on actuarial assumptions. We will respond with substantive procedures, including journal entry testing, and our own actuarial specialist will help us evaluate the assumptions.",
        "Unannounced counts of the resident trust funds held at two communities, Maple Glen and Juniper Crest, on July 1, Year 2. Community directors are not to be told which communities or when.",
        "Materiality: overall $1,100,000; amounts below $55,000 are clearly trivial. Firm practice is not to disclose materiality amounts or thresholds to the client.",
        "Timing: interim fieldwork begins May 11, Year 2; year-end fieldwork begins August 3, Year 2; report delivery expected by September 25, Year 2.",
        "Brindlewood's internal audit department has two staff members and reports to the CFO. We do not plan to use its work this year.",
      ),
    ),
    exhibit(
      "chair",
      "Email from Audit Committee Chair",
      fields(
        ["From:", "Elena Thackeray, Chair, Audit Committee, Brindlewood Senior Living Communities, Inc."],
        ["To:", "Engagement partner, Callowhill & Ruskin LLP"],
        ["Date:", "March 30, Year 2"],
        ["Subject:", "Planning meeting on April 14"],
      ),
      p(
        "Thank you for agreeing to send us a written overview before our April 14 meeting. Three requests. First, our community directors would like to know which communities you will visit unannounced, so that they can have the trust records ready. Second, please confirm our understanding that once you have audited the statements, the committee can rely on you, rather than on management, for their accuracy, and that your audit will catch any fraud. Third, please give us your written confirmation of independence, which I understand the auditing standards require every year.",
      ),
      p("Elena"),
    ),
  ],
  body: [
    p(
      "Your firm, Callowhill & Ruskin LLP, is planning its audit of the financial statements of Brindlewood Senior Living Communities, Inc., a nonissuer, for the year ending June 30, Year 2. The engagement partner asked a staff accountant to draft the overview of the audit that the firm will send to the audit committee before its April 14, Year 2, planning meeting. Review the draft below against the exhibits and the requirements of GAAS for communicating with those charged with governance.",
    ),
    p(REVISE),
    review(
      "letter",
      rfields(
        ["To:", "Audit Committee, Brindlewood Senior Living Communities, Inc."],
        ["From:", "Callowhill & Ruskin LLP"],
        ["Date:", "April 7, Year 2"],
        ["Re:", "Our audit of the financial statements for the year ending June 30, Year 2"],
      ),
      rp("**Our responsibilities**"),
      rp(
        "As described in our engagement letter dated March 3, Year 2, our responsibility is to form and express an opinion about whether the financial statements prepared by management, with your oversight, are presented fairly, in all material respects, in accordance with accounting principles generally accepted in the United States of America. ",
        segment(
          "relieve",
          "Once we have audited the financial statements, management and the audit committee are relieved of their responsibilities for them.",
          [
            "Once we have audited the financial statements, the audit committee, though not management, is relieved of its oversight responsibilities for them.",
            "Our audit of the financial statements does not relieve management or the audit committee of their responsibilities.",
          ],
          "Our audit of the financial statements does not relieve management or the audit committee of their responsibilities.",
          "AU-C 260 requires the auditor to tell those charged with governance that the audit does not relieve management or those charged with governance of their responsibilities. The chair's email assumes the opposite, which is exactly the misunderstanding the communication exists to correct; no version that relieves anyone of responsibility is acceptable.",
        ),
      ),
      rp(
        "Our audit is designed to obtain ",
        segment(
          "assurance",
          "absolute assurance that the financial statements are free of material misstatement, and it will therefore detect any fraud.",
          [
            "reasonable, rather than absolute, assurance about whether the financial statements as a whole are free of material misstatement, whether due to fraud or error.",
            "limited assurance, based primarily on inquiries of management and analytical procedures, that no material modifications should be made to the financial statements.",
          ],
          "reasonable, rather than absolute, assurance about whether the financial statements as a whole are free of material misstatement, whether due to fraud or error.",
          "An audit provides reasonable assurance, a high but not absolute level, and because of its inherent limitations it may not detect every material misstatement, especially one concealed by fraud. Limited assurance that no material modifications are needed is the conclusion of a review engagement, not an audit.",
        ),
      ),
      rp("**Planned scope and timing**"),
      rp(
        segment(
          "risks",
          "We have identified three significant risks: management override of controls, improper recognition of resident service revenue, and the measurement of the obligation to provide future services to residents. We will address them with substantive procedures, including journal entry tests and a review of the actuarial assumptions by our own actuarial specialist.",
          [
            "We have identified no significant risks of material misstatement, because Brindlewood's internal audit department reviews the accounting for revenue and for the obligation to provide future services.",
            "We have identified three significant risks: management override of controls, improper recognition of resident service revenue, and the measurement of the obligation to provide future services to residents. To complete the audit sooner and at a lower cost, we will address them by relying on the work of Brindlewood's internal audit department and on the report of Brindlewood's own actuary.",
          ],
          "original",
          "An overview of the planned scope and timing includes how the auditor plans to address the significant risks it has identified, which the draft gives in general terms that match the planning memo. Management override is a significant risk in every audit, and the memo says the firm will not use internal audit's work this year and will use its own specialist.",
        ),
      ),
      rp(
        segment(
          "counts",
          "So that your community directors can prepare, we will make unannounced counts of the resident trust funds at the Maple Glen and Juniper Crest communities on July 1, Year 2.",
          [
            "So that your community directors can prepare, we will make unannounced counts of the resident trust funds at all nine communities on July 1, Year 2.",
            "So that your community directors can prepare, we will tell each of them the date of our count one week in advance.",
          ],
          "delete",
          "The overview of scope and timing should not be so detailed that it makes the auditor's procedures predictable. Naming the communities and the date, or warning the directors in advance, would defeat the purpose of an unannounced count, so the sentence is removed, whatever the chair asked.",
        ),
      ),
      rp(
        segment(
          "materiality",
          "Overall materiality for the audit is $1,100,000, and we will not accumulate or investigate any difference of less than $55,000.",
          [
            "Before fieldwork begins, we will ask the audit committee to review and approve the overall materiality amount and the clearly trivial threshold that we will apply in planning the audit and in evaluating misstatements.",
            "We apply the concept of materiality in planning and performing the audit and in evaluating misstatements, using our judgment about the needs of the users of Brindlewood's financial statements.",
          ],
          "We apply the concept of materiality in planning and performing the audit and in evaluating misstatements, using our judgment about the needs of the users of Brindlewood's financial statements.",
          "The overview may explain how the auditor applies materiality, focusing on the factors it considers rather than on specific amounts. Disclosing the $55,000 clearly trivial threshold would tell management which errors escape notice, and the planning memo says firm practice is not to disclose the amounts. Materiality is the auditor's judgment, not something the committee approves.",
        ),
      ),
      rp(
        "Interim fieldwork will begin on May 11, Year 2, and year-end fieldwork on August 3, Year 2. We expect to deliver our report by September 25, Year 2.",
      ),
      rp("**Matters we will communicate at the end of the audit**"),
      rp(
        "We will communicate our views about the qualitative aspects of Brindlewood's significant accounting practices, including its accounting policies, estimates, and disclosures; any significant difficulties we encounter; ",
        segment(
          "disagreements",
          "any disagreements with management that are not satisfactorily resolved",
          [
            "any disagreements with management, but only those that require us to modify our opinion",
            "any disagreements with management, whether or not they are satisfactorily resolved",
          ],
          "any disagreements with management, whether or not they are satisfactorily resolved",
          "Disagreements with management about accounting, the scope of the audit, or the wording of the report are significant findings whether or not they were resolved, because they show how management approaches its financial reporting. Limiting them to unresolved ones, or to ones that change the opinion, leaves out what the committee needs.",
        ),
        "; ",
        segment(
          "misstatements",
          "the uncorrected misstatements that individually exceed overall materiality",
          [
            "the uncorrected misstatements we accumulate, other than clearly trivial ones, and their effect on our opinion",
            "every misstatement we identify during the audit, including clearly trivial ones, whether or not management has corrected it",
          ],
          "the uncorrected misstatements we accumulate, other than clearly trivial ones, and their effect on our opinion",
          "The auditor communicates uncorrected misstatements, other than those that are clearly trivial, and the effect they may have on the opinion, whether or not they are material. Materiality is not the cutoff, and clearly trivial amounts are not accumulated in the first place.",
        ),
        "; and the written representations we will request from management.",
      ),
      rp(
        segment(
          "writing",
          "We will communicate significant findings in writing when, in our judgment, oral communication would not be adequate, and we will document any matters we communicate orally.",
          [
            "We will communicate every matter to you orally, so that no written communication or documentation will be needed.",
            "We will communicate every matter to you in writing, no later than 60 days after the report release date, so that the committee has time to consider each matter before its next meeting.",
          ],
          "original",
          "Under AU-C 260, significant findings are communicated in writing when, in the auditor's judgment, oral communication would not be adequate, and matters communicated orally are documented. The 60-day deadline applies to significant deficiencies and material weaknesses under AU-C 265, which are always communicated in writing.",
        ),
      ),
      rp(
        segment(
          "independence",
          "As generally accepted auditing standards require in every audit, we will also confirm our independence to you in writing each year.",
          [
            "As PCAOB Rule 3526 requires for Brindlewood, we will also describe in writing each year every relationship that may bear on our independence.",
            "As generally accepted auditing standards require, we will also ask the audit committee to preapprove any nonattest service before we perform it.",
          ],
          "delete",
          "AU-C 260 has no requirement for a written confirmation of independence in the audit of a nonissuer, so the sentence misstates what GAAS require. Rule 3526's written communication and audit committee preapproval are requirements for audits of issuers, and Brindlewood is a nonissuer. The firm may still discuss independence with the committee.",
        ),
      ),
      rp(
        "We also value your views. ",
        segment(
          "two-way",
          "Please tell us about any fraud you know of or suspect, your views about the risks of material misstatement, and any matters you believe warrant particular attention during the audit.",
          [
            "Please review and approve our detailed audit program and the sample sizes for each audit area before fieldwork begins, so that the audit reflects the priorities of the committee and of management.",
            "Because management answers all of our inquiries, we will not need information from the committee during the audit.",
          ],
          "original",
          "Communication with those charged with governance runs both ways: the auditor asks about their knowledge of actual or suspected fraud, their views of the risks, and matters they want the audit to address. Sharing the audit program or sample sizes would make the procedures predictable, and management's answers cannot replace the committee's.",
        ),
      ),
    ),
  ],
};

/* ---- TBS-AUD-00063: identifying related parties a client did not disclose -- */

const relatedPartyStatus = picker([
  "Related party transaction that management identified",
  "Related party transaction, or an indicator of one, that management did not identify",
  "Not a related party transaction; investigate it as a possible fictitious vendor",
  "Not a related party transaction; employees below management need no further work",
  "Not a related party transaction; a false positive needing no further related party work",
  "Not a related party transaction; because the director did not vote, the engagement is at arm's length",
  "Not a related party transaction; the CEO's son holds no position at Thornapple",
  "Not a related party transaction; a charitable foundation is outside the definition",
]);

const relatedPartyResponse = picker([
  "Obtain a written representation from the CFO that management's list of related parties is complete, and perform no other procedures on the matter",
  "Read the note, evaluate its business purpose and terms, and determine whether the board authorized and approved it",
  "Add an emphasis-of-matter paragraph to the auditor's report describing the related party transactions, because management did not disclose them to the auditor during the audit",
  "Ask management to identify all transactions with these parties and why its controls missed them, then reassess the risk of other undisclosed related parties",
  "Withdraw from the engagement at once, because management has withheld information about related parties",
  "Evaluate whether the omission was intentional and its implications for fraud and for management's other representations, and inform those charged with governance",
  "Confirm the balance, interest rate and repayment terms with the counterparty and, if the reply agrees with Thornapple's records, perform no further procedures on the matter",
  "Determine whether the vendor exists and whether the services were received, and evaluate the matter as a possible fraud",
]);

const relatedParties: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00063",
  title: "Related parties: finding undisclosed relationships in minutes, vendor data, confirmations and a loan",
  blueprint: "II-G-3",
  skill: "Application",
  reference: "/aud/auditing-specific-accounts-and-transactions/auditing-related-parties",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "list",
      "Management's Related Party List",
      fields(
        ["From:", "Desmond Pellingham, CFO, Thornapple Foodservice Distributors, Inc."],
        ["To:", "Audit senior"],
        ["Date:", "January 19, Year 3"],
        ["Subject:", "Related parties, Year 2"],
      ),
      p("Here is the information you asked for. Our related parties and our transactions with them in Year 2 were:"),
      ol(
        "Ottoline Dunraven, our founder and CEO, owns 58% of our voting shares. The other 42% is held by 31 employees and former employees, none of whom owns more than 4%.",
        "The Dunraven Family Foundation, which Ottoline chairs, received a $50,000 charitable contribution from us in June, Year 2.",
        "Compensation of our officers and directors, as shown in the payroll records you have.",
      ),
      p("We had no other related parties or related party transactions in Year 2."),
      p("Desmond"),
    ),
    exhibit(
      "minutes",
      "Board Minutes Excerpts",
      p("**Thornapple Foodservice Distributors, Inc.**\n**Excerpts from the minutes of the board of directors, Year 2**"),
      table(
        ["Meeting", "Excerpt"],
        [
          [
            "February 16",
            "The board approved engaging Okehurst Strategy Group to perform a pricing study for a fee of $210,000. Director Patrice Okehurst, the managing partner of Okehurst Strategy Group, did not take part in the discussion or the vote.",
          ],
          [
            "June 21",
            "The board approved the purchase of a refrigerated warehouse in Sioux Falls from Easterbrook Realty Partners, an unrelated seller, for $3,400,000, its appraised value.",
          ],
          [
            "September 13",
            "Owen Marrowby, Vice President of Purchasing, reported that moving most produce purchases to Wyncote Produce Brokers LLC had lowered produce costs by 3%. Questions on the report were answered.",
          ],
          ["December 6", "The board approved the Year 3 operating budget. No other business."],
        ],
        { widths: [110, null] },
      ),
    ),
    exhibit(
      "match",
      "Vendor and Employee Data Match",
      p(
        "**Thornapple Foodservice Distributors, Inc.**\n**Matches between the vendor master file and the employee master file, run by the audit team on January 22, Year 3**",
      ),
      table(
        ["Vendor", "Field matched", "Employee", "Year 2 payments"],
        [
          ["Wyncote Produce Brokers LLC", "Remit-to address matches the employee's home address", "Owen Marrowby, Vice President of Purchasing", "$1,940,000"],
          [
            "Corvell Bay Logistics",
            "Vendor's bank account number matches the employee's direct deposit account",
            "Luis Velloso, warehouse receiving clerk",
            "$86,400",
          ],
          [
            "Ravelle Packaging Co.",
            "Street address only: the vendor is in Suite 400 and the employee lives in Apartment 12 of the same mixed-use building",
            "Mateo Quillen, delivery driver",
            "$312,000",
          ],
        ],
        { widths: [170, null, 170, 110], align: ["left", "left", "left", "right"] },
      ),
      p(
        "Ravelle is a packaging manufacturer that has supplied Thornapple for eight years; its invoices are matched to receiving reports. Corvell Bay's invoices are for freight services; no receiving reports or bills of lading support them, and Velloso approves them.",
      ),
    ),
    exhibit(
      "other",
      "Loan Agreement and Confirmation",
      p("**1. Promissory note (excerpt), recorded in other receivables**"),
      ul(
        "Date: November 28, Year 2. Lender: Thornapple Foodservice Distributors, Inc. Borrower: Gorsefield Holdings LLC.",
        "Principal: $600,000, unsecured. Interest: 1% a year. Repayment: on demand; no demand has been made.",
        "Signed for the lender by Desmond Pellingham, CFO, and for the borrower by Desmond Pellingham, Managing Member.",
        "The board minutes for Year 2 do not mention the note.",
      ),
      p("**2. Accounts receivable confirmation (excerpt)**"),
      ul(
        "Customer: Haverleigh Bistro Group LLC. Balance at December 31, Year 2: $340,000. The customer agreed with the balance.",
        "The reply is signed \"Colin Dunraven, Managing Member\". State business records list him as Haverleigh's sole owner; the staff auditor confirmed with Thornapple's HR director that he is the CEO's son.",
        "Haverleigh bought $1,280,000 from Thornapple in Year 2 on 60-day payment terms. Thornapple's standard terms, which all its other customers receive, are 30 days.",
      ),
      p("Overall materiality for the audit is $850,000."),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Thornapple Foodservice Distributors, Inc., a nonissuer that distributes food to restaurants, for the year ended December 31, Year 2. You are the senior responsible for the related party area. The exhibits show management's list of related parties and the results of the team's procedures to date.",
    ),
    p(
      "**Part 1.** For each item in column A, select in column B how it bears on Thornapple's related party relationships, applying the definitions of related parties in U.S. GAAP. " +
        ANY_TIMES,
    ),
    grid("identify", [330, 500], [
      [head("Item"), head("Assessment")],
      [
        cell("Contribution to the Dunraven Family Foundation"),
        relatedPartyStatus(
          "Related party transaction that management identified",
          "The foundation is chaired by the CEO, who owns 58% of the shares, so it is a party she can significantly influence; being a charity does not take it outside the definition. Management's list includes the $50,000 contribution. The team still tests the amount and its disclosure, but the relationship was not hidden.",
        ),
      ],
      [
        cell("Pricing study by Okehurst Strategy Group"),
        relatedPartyStatus(
          "Related party transaction, or an indicator of one, that management did not identify",
          "Directors are part of management under ASC 850, and an entity that a director runs as managing partner is a related party. The minutes show the board treated it that way: Okehurst did not vote, which manages the conflict but does not make the firm unrelated. The CFO's list omits the $210,000 engagement.",
        ),
      ],
      [
        cell("Purchases from Wyncote Produce Brokers LLC"),
        relatedPartyStatus(
          "Related party transaction, or an indicator of one, that management did not identify",
          "A vice president in charge of a principal function such as purchasing is part of management. A supplier that receives $1,940,000 of payments at his home address points to an entity he owns or controls, and his own report to the board steered most produce purchases to it. The list does not mention it.",
        ),
      ],
      [
        cell("Payments to Corvell Bay Logistics"),
        relatedPartyStatus(
          "Not a related party transaction; investigate it as a possible fictitious vendor",
          "A receiving clerk is not management, a principal owner, or immediate family of either, so the match does not create a related party. But a vendor paid into the clerk's own bank account, with no receiving reports and invoices the clerk approves himself, is a classic fictitious vendor scheme, so the matter cannot simply be dropped.",
        ),
      ],
      [
        cell("Purchases from Ravelle Packaging Co."),
        relatedPartyStatus(
          "Not a related party transaction; a false positive needing no further related party work",
          "The match is on the street address alone: the vendor's office and the driver's apartment are different units in one building. Ravelle is a long-standing manufacturer whose invoices are matched to receiving reports, and a driver is not management in any case. A data match is an indicator to resolve, and this one resolves as a false positive.",
        ),
      ],
      [
        cell("Note receivable from Gorsefield Holdings LLC"),
        relatedPartyStatus(
          "Related party transaction, or an indicator of one, that management did not identify",
          "The CFO signed the note as the borrower's managing member, so Gorsefield is an entity controlled by a member of management. The $600,000 loan is a related party transaction, and the CFO's own list leaves it out.",
        ),
      ],
      [
        cell("Sales to Haverleigh Bistro Group LLC"),
        relatedPartyStatus(
          "Related party transaction, or an indicator of one, that management did not identify",
          "Haverleigh is wholly owned by the CEO's son, a member of the immediate family of the principal owner and CEO, so it is a related party; the son needs no position at Thornapple. The 60-day terms that no other customer receives are consistent with a relationship that is not at arm's length. The list does not mention it.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each matter in column A, select in column B the most appropriate response under GAAS. " + ANY_TIMES,
    ),
    grid("respond", [330, 500], [
      [head("Matter"), head("Response")],
      [
        cell("Gorsefield Holdings note: evidence about the transaction itself"),
        relatedPartyResponse(
          "Read the note, evaluate its business purpose and terms, and determine whether the board authorized and approved it",
          "A significant related party transaction outside the normal course of business, here an unsecured, demand loan at 1% to an officer's company, calls for reading the underlying agreement, evaluating its business rationale and whether its terms match management's explanation, and obtaining evidence that it was authorized and approved. The minutes do not mention it, which is itself a finding. A confirmation from the borrower, which the CFO controls, would add little.",
        ),
      ],
      [
        cell("The CFO signed the Gorsefield note on both sides and prepared the list that omits it"),
        relatedPartyResponse(
          "Evaluate whether the omission was intentional and its implications for fraud and for management's other representations, and inform those charged with governance",
          "When nondisclosure of a related party appears intentional, AU-C 550 requires the auditor to evaluate the implications for the audit, which points to a risk of material misstatement due to fraud and casts doubt on the CFO's other representations. Significant related party matters are communicated to those charged with governance. A written representation from the CFO cannot cure an omission the CFO made.",
        ),
      ],
      [
        cell("Okehurst Strategy Group, Wyncote Produce Brokers and Haverleigh Bistro Group"),
        relatedPartyResponse(
          "Ask management to identify all transactions with these parties and why its controls missed them, then reassess the risk of other undisclosed related parties",
          "For related parties that management did not identify, the auditor shares the information with the team, asks management to identify all transactions with them, asks why the entity's controls failed to identify them, performs substantive procedures on the transactions, and reconsiders whether other undisclosed related parties exist. Withdrawal is premature; an emphasis-of-matter paragraph cannot substitute for disclosure.",
        ),
      ],
      [
        cell("Corvell Bay Logistics"),
        relatedPartyResponse(
          "Determine whether the vendor exists and whether the services were received, and evaluate the matter as a possible fraud",
          "Payments to an employee's own bank account, unsupported by evidence of services and approved by the same employee, indicate a possible misappropriation of assets. The auditor verifies the vendor's existence and the receipt of services from sources outside the clerk's control and evaluates the fraud implications, communicating fraud as AU-C 240 requires.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00064: inherent risk of accounting estimates ----------------- */

const spectrum = picker([
  "Lower end of the spectrum of inherent risk",
  "Higher on the spectrum, but not a significant risk",
  "Significant risk, at the upper end of the spectrum of inherent risk",
  "Not yet placeable; the team must first develop its own point estimate or range",
  "Not an accounting estimate, so it is not placed on the spectrum",
]);

const estimateApproach = picker([
  "Rely on management's written representation that its significant assumptions are reasonable",
  "Develop an auditor's point estimate or range and evaluate management's amount against it",
  "Confirm the recorded amount directly with the external parties to whom it relates",
  "Obtain evidence from events occurring up to the date of the auditor's report",
  "Perform only a retrospective review, comparing the prior-year estimate with its outcome",
  "Test how management made the estimate: its method, significant assumptions and data",
]);

const estimatesRisk: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00064",
  title: "Accounting estimates: placing warranty, credit loss and rebate estimates on the spectrum of inherent risk",
  blueprint: "II-E",
  skill: "Analysis",
  reference: "/aud/auditing-specific-accounts-and-transactions/auditing-accounting-estimates",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "method",
      "Firm Methodology Excerpt",
      p("**Assessing inherent risk for accounting estimates (AU-C 540, as revised by SAS 143)**"),
      ol(
        "For each significant estimate, determine the range of reasonably possible outcomes by applying the low end and the high end of the reasonably possible range of each significant assumption. The width of the range is its high end minus its low end.",
        "Place the estimate on the spectrum of inherent risk by comparing the width with materiality: a width at or below performance materiality, lower end; above performance materiality but not above overall materiality, higher on the spectrum but not a significant risk; above overall materiality, a significant risk. The engagement partner may override the result only with documented reasons.",
        "Choose the response. Obtain evidence from events up to the report date when the estimate will be settled before the report is dated. Otherwise, test how management made the estimate when its method and data are reliable and the retrospective review shows no sign of bias; develop the team's own point estimate or range when management has not appropriately addressed estimation uncertainty or the retrospective review suggests bias.",
      ),
    ),
    exhibit(
      "estimates",
      "Significant Estimates",
      p(
        "**Vickery Marine Engines, Inc.**\n**Significant accounting estimates at December 31, Year 2 (planning workpaper)**\nOverall materiality: $150,000. Performance materiality: $112,500. Expected report date: March 12, Year 3.",
      ),
      p(
        "**E-1 Warranty reserve: $309,600.** Every engine carries a one-year warranty. The average cost of a claim is $1,200 for both product lines.",
      ),
      table(
        ["Product line", "Units under warranty at Dec. 31, Year 2", "Management's claim rate", "Reasonably possible claim rates"],
        [
          ["Legacy models", "7,500", "2.4%", "2.2% to 2.6% (six years of claims history)"],
          [
            "Series 9 (launched July 1, Year 2)",
            "5,200",
            "1.5% (engineering projection)",
            "1.0% (engineering low case) to 4.0% (early field claims and industry data for new engine designs)",
          ],
        ],
        { widths: [170, 130, 140, null], align: ["left", "right", "left", "left"] },
      ),
      p(
        "At the planning meeting, the team asked management to consider the early Series 9 field claims. The CFO declined to change the 1.5% rate, saying the engineering projection is more reliable than six months of field data.",
      ),
      p(
        "**E-2 Allowance for credit losses on dealer receivables: $204,000.** Loss rates come from five years of write-off history and are applied to the aging report produced by the billing system, whose IT general controls the team tested last year without exception and will test again.",
      ),
      table(
        ["Aging category", "Receivables", "Management's loss rate", "Reasonably possible loss rates"],
        [
          ["Current", "$3,200,000", "0.75%", "0.5% to 1.0%"],
          ["31 to 90 days past due", "$900,000", "4%", "3% to 5%"],
          ["Over 90 days past due", "$480,000", "30%", "20% to 40%"],
        ],
        { widths: [190, 130, 150, null], align: ["left", "right", "right", "left"] },
      ),
      p(
        "**E-3 Accrued dealer volume rebates: $430,000.** Rebates are computed from each dealer's Year 2 purchases using the tiers in the dealer agreements, and the reasonably possible range is $410,000 to $450,000. Under the agreements, Vickery pays them on February 15, Year 3.",
      ),
      p(
        "**E-4 Depreciation expense: $1,850,000.** Straight-line over unchanged useful lives; the team puts the range of reasonably possible outcomes at about $30,000.",
      ),
    ),
    exhibit(
      "retro",
      "Retrospective Review",
      p("**Vickery Marine Engines, Inc.**\n**Outcome of the Year 1 estimates, reviewed for the Year 2 audit**"),
      table(
        ["Estimate at December 31, Year 1", "Amount recorded", "Outcome during Year 2"],
        [
          [
            "Warranty reserve (all legacy models)",
            "$268,000",
            "Claims paid in Year 2 on engines under warranty at December 31, Year 1, whose warranties have all now expired: $331,000",
          ],
          [
            "Allowance for credit losses",
            "$188,000",
            "Year 1 receivables written off in Year 2, net of recoveries: $179,000; all other Year 1 receivables were collected",
          ],
        ],
        { widths: [220, 130, null], align: ["left", "right", "left"] },
      ),
      p("Vickery's sales grew 9% in Year 2. Its engine plant runs one shift."),
    ),
  ],
  body: [
    p(
      "Your firm is planning its audit of the financial statements of Vickery Marine Engines, Inc., a nonissuer that makes outboard engines and sells them through dealers, for the year ended December 31, Year 2. You are the senior assessing the risks of material misstatement for Vickery's significant accounting estimates under the firm's methodology.",
    ),
    p("**Part 1.** Complete the amounts below. Enter whole numbers, as positive amounts."),
    grid("amounts", [560, 200], [
      [head("Item"), head("Amount ($)")],
      [
        cell("By how much the Year 1 warranty reserve fell short of the claims later paid on the engines it covered"),
        num(
          63000,
          "Claims paid in Year 2 on engines under warranty at the end of Year 1, $331,000 - the $268,000 reserve recorded = $63,000, about 23.5% short. A retrospective review does not second-guess the Year 1 judgment; it tests how reliable management's process is and whether its estimates lean one way.",
        ),
      ],
      [
        cell("Width of the range of reasonably possible outcomes for the warranty reserve (E-1)"),
        num(
          223200,
          "Low end: 7,500 × 2.2% × $1,200 = $198,000, plus 5,200 × 1.0% × $1,200 = $62,400, for $260,400. High end: 7,500 × 2.6% × $1,200 = $234,000, plus 5,200 × 4.0% × $1,200 = $249,600, for $483,600. Width: $483,600 - $260,400 = $223,200. Using Series 9 alone ($187,200) leaves out the legacy range.",
        ),
      ],
      [
        cell("Width of the range of reasonably possible outcomes for the allowance for credit losses (E-2)"),
        num(
          130000,
          "Low end: $3,200,000 × 0.5% = $16,000, $900,000 × 3% = $27,000 and $480,000 × 20% = $96,000, for $139,000. High end: $32,000 + $45,000 + $192,000 = $269,000. Width: $269,000 - $139,000 = $130,000.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each estimate in column A, select in column B where it falls on the spectrum of inherent risk under the firm's methodology. " +
        ANY_TIMES,
    ),
    grid("spectrum", [400, 430], [
      [head("Estimate"), head("Assessment of inherent risk")],
      [
        cell("E-1 Warranty reserve"),
        spectrum(
          "Significant risk, at the upper end of the spectrum of inherent risk",
          "The width, $223,200, exceeds overall materiality of $150,000, so the methodology presumes a significant risk, and no override is documented. The facts behind the width are estimation uncertainty and subjectivity: a new product with no claims history and an assumption management chose over contrary field data.",
        ),
      ],
      [
        cell("E-2 Allowance for credit losses"),
        spectrum(
          "Higher on the spectrum, but not a significant risk",
          "The width, $130,000, exceeds performance materiality of $112,500 but not overall materiality of $150,000, so the allowance sits higher on the spectrum without being a significant risk. The team plans more persuasive evidence than for a lower-risk estimate.",
        ),
      ],
      [
        cell("E-3 Accrued dealer volume rebates"),
        spectrum(
          "Lower end of the spectrum of inherent risk",
          "The width, $450,000 - $410,000 = $40,000, is below performance materiality of $112,500. The rebates follow from purchases and contractual tiers, a simple calculation with little judgment, but the amount is still uncertain at year end, so it is an accounting estimate.",
        ),
      ],
      [
        cell("E-4 Depreciation expense"),
        spectrum(
          "Lower end of the spectrum of inherent risk",
          "A range of about $30,000 is well below performance materiality, and straight-line depreciation over unchanged lives involves little complexity or judgment. Depreciation depends on estimated useful lives, so it is an accounting estimate, and placing it on the spectrum is part of risk assessment that does not wait for the team's own point estimate.",
        ),
      ],
    ]),
    p(
      "**Part 3.** For each estimate in column A, select in column B the primary approach the firm's methodology calls for in the further audit procedures. " +
        ANY_TIMES,
    ),
    grid("approach", [400, 430], [
      [head("Estimate"), head("Primary approach")],
      [
        cell("E-1 Warranty reserve"),
        estimateApproach(
          "Develop an auditor's point estimate or range and evaluate management's amount against it",
          "Management declined to consider the early Series 9 field claims when the team asked, so it has not appropriately addressed estimation uncertainty, and the retrospective review shows the Year 1 reserve 23.5% short. Both point to developing the team's own range, using the field claims and industry data. A representation from the CFO would not answer the risk.",
        ),
      ],
      [
        cell("E-2 Allowance for credit losses"),
        estimateApproach(
          "Test how management made the estimate: its method, significant assumptions and data",
          "The method rests on five years of history, the aging data come from a system whose IT general controls the team tests, and the Year 1 allowance ($188,000) came close to the outcome ($179,000), with no sign of bias. The methodology therefore calls for testing management's method, loss rate assumptions and aging data.",
        ),
      ],
      [
        cell("E-3 Accrued dealer volume rebates"),
        estimateApproach(
          "Obtain evidence from events occurring up to the date of the auditor's report",
          "The rebates are paid on February 15, Year 3, before the expected report date of March 12, Year 3, and the payments reflect Year 2 purchases, a condition that existed at year-end. Comparing the accrual with the amounts paid gives direct evidence of the estimate's outcome.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00065: group audit under SAS 149 ----------------------------- */

const otherAuditorRole = picker([
  "Component auditor on the engagement team; the group report does not mention it",
  "Component auditor on the engagement team, with more direction, supervision and review than usual",
  "Referred-to auditor; the group report may make reference to its audit",
  "Referred-to auditor; the group report must name the firm and include the firm's own report",
  "No reference; the firm may still serve as a component auditor directed by the group auditor",
  "Neither use its work nor refer to its audit; obtain the evidence on the component another way",
  "Component auditor; the group report must state the share of group assets and revenues it audited",
]);

const groupCommunication = picker([
  "From the group auditor to the component auditor",
  "From the component auditor to the group auditor",
  "Not required by AU-C 600 in either direction",
  "From the component auditor directly to Ambergate's audit committee",
]);

const groupAudit: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00065",
  title: "Group audit under SAS 149: component auditors, making reference and component performance materiality",
  blueprint: "II-F",
  skill: "Application",
  reference: "/aud/audit-evidence-and-procedures/using-the-work-of-others",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "structure",
      "Group Structure",
      p(
        "**Ambergate Industrial Holdings, Inc. and subsidiaries**\n**Components included in the consolidated financial statements, year ended December 31, Year 2 (amounts in millions, after eliminations)**",
      ),
      table(
        ["Component", "Location", "Total assets", "Revenues", "Who will perform the work"],
        [
          ["Ambergate Industrial Holdings, Inc. (parent)", "Pittsburgh", "$65.9", "$103.0", "Group engagement team, Aldermoor Teale LLP"],
          ["Drummore Castings, Inc.", "Ohio", "$27.9", "$50.4", "Kirschner & Delacorte CPAs"],
          ["Ambergate de Mexico, S.A. de C.V.", "Monterrey", "$41.2", "$72.6", "Ochoa Larrea y Asociados, S.C."],
          ["Ambergate Polska Sp. z o.o.", "Wroclaw", "$18.5", "$33.1", "Nowak Lis Audyt"],
          ["Kesworth Valve Co.", "Texas", "$22.7", "$38.9", "Brennard Ainsworth CPAs"],
          ["Ludlow Coatings LLC", "Georgia", "$9.8", "$17.0", "Saxe & Whitlam CPAs"],
          ["Consolidated", "", "$186.0", "$315.0", ""],
        ],
        { widths: [230, 90, 90, 80, null], align: ["left", "left", "right", "right", "left"] },
      ),
      p("All components prepare their financial information under U.S. GAAP for consolidation."),
    ),
    exhibit(
      "memo",
      "Group Planning Memo",
      fields(
        ["To:", "Group engagement partner"],
        ["From:", "Audit manager, Aldermoor Teale LLP"],
        ["Date:", "September 18, Year 2"],
        ["Subject:", "Ambergate: other auditors and component performance materiality"],
      ),
      ol(
        "**Ochoa Larrea** is a member of our firm's international network. At our request it will audit Ambergate de Mexico's financial information for the group audit, following our instructions. We have evaluated its competence, capabilities and independence and found no concerns. We have identified revenue recognition on Ambergate de Mexico's long-term contracts as a significant risk.",
        "**Kirschner & Delacorte** audits Drummore's separate financial statements, prepared under U.S. GAAP, under GAAS for Drummore's own board and lender, and its unmodified report on them is not restricted in use. We have evaluated its competence and independence without concern, and you have decided to make reference to its audit in our report.",
        "**Nowak Lis Audyt** was to audit Ambergate Polska's financial information for the group audit. We learned this week that the partner who would lead that work owns shares of Ambergate Industrial Holdings, which impairs the firm's independence under the requirements that apply to the group audit. Nowak Lis has audited manufacturers in Poland for 20 years.",
        "**Brennard Ainsworth** will audit Kesworth's financial information for the group audit under our instructions. It is independent and experienced in auditing, but it has never audited a manufacturer, and Kesworth's inventory costing is complex. We consider this concern about its competence not serious.",
        "**Saxe & Whitlam** audits Ludlow Coatings' financial statements under GAAS, but its report states that it is intended solely for the use of Ludlow's lender.",
        "**Materiality.** Group materiality is 5% of consolidated income before income taxes of $30,400,000, and group performance materiality is 75% of group materiality. Firm policy for each component at which audit work is performed for the group audit: component performance materiality of 50% of group performance materiality for a component with an identified significant risk, and 65% for other components.",
        "Ambergate's board meets quarterly; its audit committee chair is a retired CFO.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm, Aldermoor Teale LLP, is the group auditor of Ambergate Industrial Holdings, Inc., a nonissuer, for the year ending December 31, Year 2. The audit is performed under AU-C 600 as revised by SAS 149. You are the senior helping the group engagement partner plan the work of the other firms involved.",
    ),
    p(
      "**Part 1.** For each firm in column A, select in column B how the group auditor should treat it. " + ANY_TIMES,
    ),
    grid("roles", [280, 550], [
      [head("Firm"), head("Treatment in the group audit")],
      [
        cell("Ochoa Larrea y Asociados (Ambergate de Mexico)"),
        otherAuditorRole(
          "Component auditor on the engagement team; the group report does not mention it",
          "Under SAS 149, a firm that performs audit work on a component for the group audit is a component auditor and a member of the engagement team, subject to the group engagement partner's direction, supervision and review. The group engagement partner takes full responsibility, so the report does not mention it. Network membership does not change this.",
        ),
      ],
      [
        cell("Kirschner & Delacorte CPAs (Drummore Castings)"),
        otherAuditorRole(
          "Referred-to auditor; the group report may make reference to its audit",
          "The firm audited Drummore's own financial statements under GAAS, using the group's framework, and issued a report that is not restricted, and the group auditor has evaluated its competence and independence. The conditions are met and the partner has chosen to make reference. The report states the portion of the group it audited; it names the firm only with its permission and when its report is presented too.",
        ),
      ],
      [
        cell("Nowak Lis Audyt (Ambergate Polska)"),
        otherAuditorRole(
          "Neither use its work nor refer to its audit; obtain the evidence on the component another way",
          "A lack of independence cannot be cured by more direction, supervision and review, and it also rules out making reference. Twenty years of industry experience does not help. The group auditor obtains the evidence on Ambergate Polska with its own team or with a different component auditor that is independent.",
        ),
      ],
      [
        cell("Brennard Ainsworth CPAs (Kesworth Valve)"),
        otherAuditorRole(
          "Component auditor on the engagement team, with more direction, supervision and review than usual",
          "A concern about competence that is not serious, such as no experience in the component's industry, can be overcome by more involvement: more detailed instructions, more frequent communication, and review of more of the component auditor's working papers. Only a serious concern would rule out using its work.",
        ),
      ],
      [
        cell("Saxe & Whitlam CPAs (Ludlow Coatings)"),
        otherAuditorRole(
          "No reference; the firm may still serve as a component auditor directed by the group auditor",
          "Making reference requires an audit report that is not restricted in use, and Saxe & Whitlam's report is intended solely for Ludlow's lender. The group auditor can still obtain evidence on Ludlow by involving the firm as a component auditor on the engagement team, after evaluating its competence and independence.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Complete the amounts below. Enter whole numbers; round each percentage to the nearest whole percent and enter it without the percent sign (enter 12 for 12%).",
    ),
    grid("amounts", [560, 200], [
      [head("Item"), head("Amount")],
      [
        cell("Component performance materiality for Ambergate de Mexico ($)"),
        num(
          570000,
          "Group materiality: $30,400,000 × 5% = $1,520,000. Group performance materiality: $1,520,000 × 75% = $1,140,000. Ambergate de Mexico has an identified significant risk, so its component performance materiality is $1,140,000 × 50% = $570,000, lower than group performance materiality as SAS 149 requires to address aggregation risk. Applying 50% to group materiality ($760,000) uses the wrong base.",
        ),
      ],
      [
        cell("Drummore's total assets as a percentage of consolidated total assets, for the reference in the group report (%)"),
        num(
          15,
          "$27.9 million ÷ $186.0 million = 15%. When the group auditor makes reference, the report states the magnitude of the portion audited by the referred-to auditor, as amounts or percentages of total assets and revenues.",
        ),
      ],
      [
        cell("Drummore's revenues as a percentage of consolidated revenues, for the reference in the group report (%)"),
        num(16, "$50.4 million ÷ $315.0 million = 16%."),
      ],
    ]),
    p(
      "**Part 3.** For each matter in column A, select in column B how AU-C 600 calls for it to be communicated, if at all. " +
        ANY_TIMES,
    ),
    grid("communications", [460, 370], [
      [head("Matter"), head("Communication")],
      [
        cell("Component performance materiality for Ambergate de Mexico and the work to be performed"),
        groupCommunication(
          "From the group auditor to the component auditor",
          "The group auditor sets component performance materiality and tells the component auditor what work to perform and how it will be used, as part of directing the component auditor's work.",
        ),
      ],
      [
        cell("Related parties of the group that the group engagement team has identified"),
        groupCommunication(
          "From the group auditor to the component auditor",
          "The group auditor communicates matters relevant to the component auditor's work, including the related party relationships and transactions it has identified, so that the component auditor can recognize transactions with them.",
        ),
      ],
      [
        cell("Corrected and uncorrected misstatements identified at Ambergate de Mexico above the threshold the group auditor set"),
        groupCommunication(
          "From the component auditor to the group auditor",
          "The component auditor reports its findings back to the group auditor, including corrected and uncorrected misstatements above the threshold the group auditor communicated, which may not exceed the amount clearly trivial to the group financial statements, so that the group auditor can evaluate their effect on the group financial statements. The group auditor, not the component auditor, then communicates with Ambergate's audit committee.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00066: requesting and transforming payroll data ---------------- */

const prepStep = picker([
  "Delete the records, because amounts that offset each other would distort the analytic's totals",
  "Remove the rows, document the step, and agree the remaining records to the control totals",
  "Convert or reformat the field so the values match across the files, and document the step",
  "Ask the payroll manager to correct the values in the file and send the edited file back to the team",
  "Keep the records and flag them for the analytic, rather than deleting them",
  "Fill in the blanks with December 31, Year 2, so that every employee has a complete set of employment dates",
  "Obtain the missing payments from Yelverton and add them to the population before running the analytic",
  "Leave the values as they are; the blanks carry meaning that the analytic needs",
  "Ignore it, since the difference is below performance materiality",
]);

const payrollData: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00066",
  title: "Payroll analytic: requesting, reconciling and transforming the data",
  blueprint: "III-A-1",
  skill: "Application",
  reference: "/aud/audit-evidence-and-procedures/audit-data-analytics",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "plan",
      "Analytic Plan",
      fields(
        ["Client:", "Yelverton Home Health Services, Inc. (nonissuer)"],
        ["Period:", "Year ended December 31, Year 2"],
        ["Objective:", "Identify Year 2 payroll payments that may be to fictitious or former employees"],
      ),
      ul(
        "Join every Year 2 payroll payment to the HR employee master by employee ID.",
        "Flag payments to employee IDs that are not in the HR master, payments with a pay date after the employee's termination date, and two or more employees paid into the same bank account.",
        "Flag two payments to the same employee on the same pay date.",
        "Investigate every flagged payment. The team will rely on the payroll data only after it has validated the data and reconciled them to the general ledger.",
      ),
    ),
    exhibit(
      "log",
      "Extraction Log",
      fields(
        ["File received:", "PAYREG_Y2.txt, pipe-delimited text, 41,318 lines"],
        ["Produced by:", "Yelverton IT, January 14, Year 3, from the payroll module, using the team's written query parameters"],
      ),
      p(
        "IT exported each of the 26 biweekly pay runs separately and appended them into one file, so each pay run begins with one header line of column names. Off-cycle payments appear within the pay run in which they were made.",
      ),
      table(
        ["Item", "Records", "Gross pay"],
        [
          ["Payroll system control report, same query parameters", "41,292", "$30,746,300"],
          ["PAYREG_Y2.txt, excluding header lines", "", "$30,746,300"],
          ["General ledger account 6100, Wages expense, Year 2", "", "$30,869,500"],
          ["Accrued wages, December 31, Year 1 (paid in the January 9, Year 2 pay run)", "", "$948,200"],
          ["Accrued wages, December 31, Year 2 (paid in the January 8, Year 3 pay run)", "", "$1,011,400"],
        ],
        { widths: [null, 90, 130], align: ["left", "right", "right"] },
      ),
      p(
        "Yelverton reverses each year-end wages accrual on January 1 and charges every pay run to account 6100, so Year 2 wages expense equals Year 2 gross pay paid, less the December 31, Year 1 accrual, plus the December 31, Year 2 accrual. All wages are charged to account 6100.",
      ),
    ),
    exhibit(
      "profile",
      "Data Profile Notes",
      p("**Staff notes from profiling PAYREG_Y2.txt and the HR employee master file (HRMAST.txt)**"),
      ol(
        "PAYREG_Y2.txt: the employee ID column was exported in a number format, so ID 004215 appears as 4215. HRMAST.txt stores employee IDs as six-character text.",
        "PAYREG_Y2.txt: pay dates for the regular pay runs read MM/DD/YYYY; off-cycle payments read YYYY-MM-DD. Both are stored as text.",
        "PAYREG_Y2.txt: 214 records have negative gross pay. Each one reverses a voided payment that is also in the file.",
        "HRMAST.txt: 1,912 employee records. The termination date is blank for 1,604 of them, the employees still employed at December 31, Year 2.",
        "HRMAST.txt: some bank account numbers end in one or more trailing spaces.",
        "The controller explained the difference found in the reconciliation: during Year 2, the payroll manager issued some manual checks that were recorded in account 6100 by journal entry rather than through the payroll module.",
      ),
    ),
  ],
  body: [
    p(
      "You are the senior on the audit of Yelverton Home Health Services, Inc., a nonissuer, for the year ended December 31, Year 2. The team plans the payroll analytic described in the *Analytic Plan* exhibit.",
    ),
    p(
      "**Part 1.** Before the file was produced, a staff member drafted the data request. For each element of the request in column A, select in column B the best specification.",
    ),
    grid("request", [220, 610], [
      [head("Element of the request"), head("Specification")],
      [
        cell("Source of the data"),
        pick(
          [
            "The payroll manager's year-end spreadsheet of pay by employee, which the manager already reconciles to the ledger",
            "Yelverton's quarterly payroll tax filings, which report total wages paid and are filed with the IRS",
            "An extract run by Yelverton's IT staff from the payroll system, with the query parameters documented",
            "Printed copies of the 26 biweekly payroll registers, scanned to PDF by the payroll department",
          ],
          "An extract run by Yelverton's IT staff from the payroll system, with the query parameters documented",
          "The analytic needs every payment record from the system of record, and documented parameters let the team check that the query did not filter out records. A spreadsheet maintained by the payroll manager could be edited by a person with both the opportunity and an incentive to hide a fictitious employee. Scanned registers are not usable data, and tax filings give totals, not payments.",
        ),
      ],
      [
        cell("Records to include"),
        pick(
          [
            "Payments of $2,500 or more, so that the analytic focuses on the individual payments most likely to be material",
            "Every payment record with a pay date in Year 2, including off-cycle runs, voided payments and reversals",
            "Payments for pay periods that began and ended in Year 2, so no accrual adjustments are needed",
            "Payments to employees who are active at December 31, Year 2, the population the HR master supports",
          ],
          "Every payment record with a pay date in Year 2, including off-cycle runs, voided payments and reversals",
          "The analytic tests the whole population of Year 2 payments. Limiting it to active employees would drop exactly the former employees the test is looking for, and a dollar threshold would drop the small payments a fictitious employee is likely to receive. Selecting by pay period would omit the first pay run of the year, and the accruals can be handled in the reconciliation.",
        ),
      ],
      [
        cell("Tables and fields"),
        pick(
          [
            "Payroll register only, matched to employees by name, since names appear on both payroll and HR records",
            "Payroll register and the general ledger wages detail, joined by pay date, with gross and net pay amounts",
            "HR employee master only, since it lists every authorized employee, pay rate and bank account on file",
            "Payroll register and the HR employee master, joined by employee ID, with status dates and bank accounts",
          ],
          "Payroll register and the HR employee master, joined by employee ID, with status dates and bank accounts",
          "Each flag in the plan compares a payment with the employee's HR record: whether the ID exists, the termination date and the bank account. That needs both tables and a unique key. Names are not unique and vary in spelling, and the ledger detail has no employee data.",
        ),
      ],
      [
        cell("File format"),
        pick(
          [
            "Delimited text file, with employee ID and bank account defined as text fields, plus a data dictionary",
            "PDF reports in the payroll system's standard print layout, which cannot be altered after they are produced",
            "Spreadsheet workbook, with every column, including IDs and account numbers, set to a number format",
            "Any format the payroll department prefers, since the audit software can convert whatever file arrives",
          ],
          "Delimited text file, with employee ID and bank account defined as text fields, plus a data dictionary",
          "A delimited text file loads into audit software without retyping. Identifiers belong in text fields because a number format drops leading zeros, which is what later happened to the employee IDs. The data dictionary tells the team what each field means. PDF reports have to be converted before they can be analyzed.",
        ),
      ],
      [
        cell("Evidence that the file is complete"),
        pick(
          [
            "A list of the users who have access to change records in the payroll module and the HR master",
            "The payroll system's own record count and gross pay total, run with the same query parameters",
            "A representation from the payroll manager that the file contains every payment made in Year 2",
            "The name of the IT analyst who ran the extract and the date and time the extract was produced",
          ],
          "The payroll system's own record count and gross pay total, run with the same query parameters",
          "Control totals from the source system let the team check that the extraction did not drop or add records. A representation is weak evidence from a party that is not independent, and the analyst's name and the access list say nothing about whether every payment reached the file.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Use the *Extraction Log* exhibit to complete the amounts below. Enter whole numbers.",
    ),
    grid("reconcile", [560, 200], [
      [head("Item"), head("Amount")],
      [
        cell("Number of payment records in PAYREG_Y2.txt"),
        num(
          41292,
          "41,318 lines less the 26 header lines, one for each pay run = 41,292 records, which agrees with the payroll system's control report.",
        ),
      ],
      [
        cell("Year 2 gross pay paid, implied by wages expense and the two accruals ($)"),
        num(
          30806300,
          "Wages expense = gross pay paid in Year 2 less the Year 1 accrual plus the Year 2 accrual, so gross pay paid = $30,869,500 less $1,011,400 plus $948,200 = $30,806,300.",
        ),
      ],
      [
        cell("Difference between that amount and the gross pay in PAYREG_Y2.txt ($)"),
        num(
          60000,
          "$30,806,300 less $30,746,300 = $60,000. The file agrees with the payroll system, so the difference is payments charged to wages expense that are not in the payroll module. It must be explained before the file is treated as the full population of Year 2 payments.",
        ),
      ],
    ]),
    p(
      "**Part 3.** For each matter in the *Data Profile Notes* exhibit, select in column B how the team should handle it before running the analytic. " +
        ANY_TIMES,
    ),
    grid("prepare", [330, 500], [
      [head("Matter"), head("Handling")],
      [
        cell("The 26 header lines in PAYREG_Y2.txt"),
        prepStep(
          "Remove the rows, document the step, and agree the remaining records to the control totals",
          "Header lines are not payments. Removing them is a normal transformation, documented and followed by agreeing the prepared file to 41,292 records and $30,746,300, so the team knows nothing else was dropped.",
        ),
      ],
      [
        cell("Note 1, employee IDs"),
        prepStep(
          "Convert or reformat the field so the values match across the files, and document the step",
          "Without restoring the leading zeros as six-character text, valid employees such as 004215 would fail to join to the HR master and appear as payments to unknown IDs. The team pads the IDs in its copy of the file and documents the step; it does not ask the client to edit the data.",
        ),
      ],
      [
        cell("Note 2, pay dates"),
        prepStep(
          "Convert or reformat the field so the values match across the files, and document the step",
          "The test of payments after termination compares the pay date with the termination date. Both formats must be converted to one date data type, or the comparison will treat text as dates and give wrong results.",
        ),
      ],
      [
        cell("Note 3, the 214 records with negative gross pay"),
        prepStep(
          "Keep the records and flag them for the analytic, rather than deleting them",
          "The reversals are real records in the population; they are part of the control totals. Deleting them would break the reconciliation and could hide a void and reissue pattern. Flagging them lets the duplicate test treat a voided payment and its reversal correctly.",
        ),
      ],
      [
        cell("Note 4, blank termination dates"),
        prepStep(
          "Leave the values as they are; the blanks carry meaning that the analytic needs",
          "A blank termination date means the employee was still employed at year end, and the analytic treats it that way. Filling it in would record terminations that never happened and change the data the team is testing.",
        ),
      ],
      [
        cell("Note 5, bank account numbers"),
        prepStep(
          "Convert or reformat the field so the values match across the files, and document the step",
          "The shared bank account test looks for identical account numbers. Trailing spaces would make identical accounts look different, so the team trims them, in a documented step, before comparing.",
        ),
      ],
      [
        cell("Note 6, the reconciling difference"),
        prepStep(
          "Obtain the missing payments from Yelverton and add them to the population before running the analytic",
          "Manual checks issued outside the payroll module are payments the analytic must cover, and they carry a higher risk than system payments. The team obtains them, agrees them to the $60,000, and adds them to the population. Performance materiality is irrelevant, because the test looks for individual improper payments.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00067: designing and evaluating receivable confirmations ------- */

const confirmDesign = picker([
  "Negative requests, which may be the only substantive procedure for these balances",
  "Negative requests, backed by the credit manager's representation that balances are collectible",
  "Positive requests showing the recorded balance, with second requests for nonresponses",
  "Positive requests listing the open invoices that make up the balance",
  "Blank positive requests, because they draw the most responses",
  "No request; perform other substantive procedures and document why a request would be ineffective",
  "No request; management's view that the customer is creditworthy and pays on time is enough evidence",
]);

const confirmResult = picker([
  "Replace the customer with another customer from the same population and send that customer a new positive request",
  "Perform alternative procedures, such as matching cash received after year end to the open invoices",
  "Tell those charged with governance and qualify the opinion for a scope limitation on the balance",
  "Misstatement; accumulate it and find out why the return was not recorded",
  "Send the customer a negative request instead, treating its silence as agreement with the balance",
  "Not a misstatement; a timing difference to be traced to the January cash receipts",
  "Determine the implications for the audit and the opinion; alternative procedures will not suffice",
  "Project the difference to the untested balances as a sampling misstatement",
  "The refusal appears reasonable; consider the risk implications and perform alternative procedures",
]);

const receivableConfirmations: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00067",
  title: "Accounts receivable confirmations: choosing the form, evaluating results and alternative procedures",
  blueprint: "III-D-3",
  skill: "Analysis",
  reference: "/aud/audit-evidence-and-procedures/external-confirmations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "populations",
      "Receivables Planning",
      p("**Brayford Propane & Fuel Co., accounts receivable at December 31, Year 2**"),
      table(
        ["Population", "Accounts", "Balance", "Planning notes"],
        [
          [
            "Residential customers",
            "11,600",
            "$2,320,000",
            "Every balance is under $1,500, billed monthly for automatic deliveries. Risk of material misstatement assessed as low; controls over billing and cash receipts tested and operating effectively. Very few exceptions expected, and nothing suggests customers would ignore a request.",
          ],
          [
            "Commercial and agricultural customers",
            "186",
            "$5,940,000",
            "Risk of material misstatement assessed as moderate. These customers track what they owe Brayford as a running vendor balance. The team selected the 41 customers with balances over $50,000 as individually significant items; the other balances are covered by other procedures.",
          ],
          [
            "Cobbett County School District",
            "1",
            "$612,000",
            "The district's written policy, received by the team, is not to answer audit confirmation requests. It did not reply in either of the past two years.",
          ],
          [
            "Pewsey Regional Hospital",
            "1",
            "$548,000",
            "The hospital's payables system tracks and pays each invoice separately; it does not keep a running balance by vendor.",
          ],
          ["Total", "", "$9,420,000", ""],
        ],
        { widths: [170, 70, 100, null], align: ["left", "right", "right", "left"] },
      ),
      p("Brayford is a nonissuer. Materiality for the financial statements as a whole is $180,000."),
    ),
    exhibit(
      "results",
      "Confirmation Results",
      p(
        "**Positive requests to selected commercial and agricultural customers, sent January 7, Year 3, under the team's control. Second requests were sent January 21. Status at February 10, Year 3.**",
      ),
      table(
        ["Customer", "Recorded balance", "Result"],
        [
          [
            "Ludgate Machine Works",
            "$186,400",
            "No reply to either request. The team did not judge a reply necessary for this customer.",
          ],
          [
            "Fallowmere Farms Cooperative",
            "$410,000",
            "Includes a $380,000 invoice dated December 29, Year 2, for 160,000 gallons that Brayford holds in its own tanks for delivery on Fallowmere's request through March. The request asked Fallowmere to confirm the balance and the terms of the arrangement, and the team judged a reply necessary, because only Fallowmere can confirm that it asked for the arrangement and cannot cancel it. No reply to either request or to a telephone call.",
          ],
          [
            "Sedgely Dairy",
            "$96,000",
            "Reply: \"We owe $81,000. We returned 30 cylinders for a $15,000 credit on December 12, Year 2, and have not received the credit.\" Brayford's receiving log shows the cylinders arrived December 12; no credit memo has been issued.",
          ],
          [
            "Toller Ridge Orchards",
            "$38,500",
            "Reply: \"Nothing owed. Paid in full by check mailed December 30, Year 2.\" Brayford's records show the check deposited January 3, Year 3.",
          ],
          [
            "Ancroft Grain Elevators",
            "$264,000",
            "Not sent. Brayford's controller asked the team not to send the request: Brayford sued Ancroft in November, Year 2, to collect for fuel delivered, and Ancroft's lawyers require all contact to go through counsel. The team inspected the complaint filed with the county court.",
          ],
        ],
        { widths: [170, 100, null], align: ["left", "right", "left"] },
      ),
    ),
    exhibit(
      "ludgate",
      "Ludgate Alternative Procedures",
      p("**Ludgate Machine Works: invoices open at December 31, Year 2**"),
      table(
        ["Invoice", "Invoice date", "Amount", "Delivery ticket"],
        [
          ["5512", "November 18, Year 2", "$72,300", "Delivered November 17, Year 2; signed by Ludgate receiving"],
          ["5590", "December 9, Year 2", "$41,600", "Delivered December 8, Year 2; signed by Ludgate receiving"],
          ["5633", "December 22, Year 2", "$38,100", "Delivered December 21, Year 2; signed by Ludgate receiving"],
          ["5671", "December 30, Year 2", "$34,400", "Delivered January 2, Year 3; signed by Ludgate receiving"],
          ["Total", "", "$186,400", ""],
        ],
        { widths: [80, 160, 100, null], align: ["left", "left", "right", "left"] },
      ),
      p("**Cash received from Ludgate after year end, per bank statements and remittance advices**"),
      table(
        ["Date received", "Amount", "Remittance advice"],
        [
          ["January 16, Year 3", "$72,300", "Invoice 5512"],
          ["January 27, Year 3", "$41,600", "Invoice 5590"],
          ["February 3, Year 3", "$27,500", "Invoice 5702, dated January 6, Year 3"],
        ],
        { widths: [180, 110, null], align: ["left", "right", "left"] },
      ),
      p("Control of the propane passes to the customer on delivery."),
    ),
  ],
  body: [
    p(
      "You are the senior on the audit of Brayford Propane & Fuel Co., a nonissuer, for the year ended December 31, Year 2. Brayford sells propane and heating fuel to homes, farms and businesses. The audit is performed under AU-C 505 and AU-C 330 as currently effective.",
    ),
    p(
      "**Part 1.** For each population in the *Receivables Planning* exhibit, select in column B the most appropriate confirmation approach. " +
        ANY_TIMES,
    ),
    grid("design", [300, 530], [
      [head("Population"), head("Confirmation approach")],
      [
        cell("Residential customers"),
        confirmDesign(
          "Negative requests, which may be the only substantive procedure for these balances",
          "Under AU-C 505, negative requests may be the sole substantive procedure only when all four conditions hold: a low assessed risk with controls tested and effective, a large number of small, homogeneous balances, a very low expected exception rate, and no reason to expect customers to disregard the requests. All four hold here.",
        ),
      ],
      [
        cell("Commercial and agricultural customers over $50,000"),
        confirmDesign(
          "Positive requests showing the recorded balance, with second requests for nonresponses",
          "These are large balances with a moderate risk, so the team wants a reply from each customer. These customers keep a running balance for Brayford, so they can agree the recorded balance to their own records. A blank form would be more reliable but usually draws fewer replies, not more.",
        ),
      ],
      [
        cell("Cobbett County School District"),
        confirmDesign(
          "No request; perform other substantive procedures and document why a request would be ineffective",
          "AU-C 330 presumes confirmation of receivables, but the presumption gives way when confirmation would be ineffective. A customer with a written policy of not replying is that case. The team documents the reason and tests the balance another way, such as cash received after year end and delivery tickets.",
        ),
      ],
      [
        cell("Pewsey Regional Hospital"),
        confirmDesign(
          "Positive requests listing the open invoices that make up the balance",
          "A confirming party should be able to answer the request. A customer that pays invoice by invoice cannot readily confirm a balance, but it can confirm each open invoice against its own records, so the request lists them.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each customer in the *Confirmation Results* exhibit, select in column B the team's best response. " + ANY_TIMES,
    ),
    grid("evaluate", [260, 570], [
      [head("Customer"), head("Response")],
      [
        cell("Ludgate Machine Works"),
        confirmResult(
          "Perform alternative procedures, such as matching cash received after year end to the open invoices",
          "A positive request that is still unanswered after a second request is a nonresponse. Because no reply was judged necessary, the team performs alternative procedures: cash received after year end matched to the specific open invoices, and delivery tickets for invoices not yet paid. Replacing the selection would leave the balance untested.",
        ),
      ],
      [
        cell("Fallowmere Farms Cooperative"),
        confirmResult(
          "Determine the implications for the audit and the opinion; alternative procedures will not suffice",
          "When the auditor has judged a reply to a positive request necessary, alternative procedures cannot provide the evidence it was meant to give. Here only Fallowmere can confirm the terms of the bill-and-hold arrangement, so the team determines the effect on the audit and the opinion.",
        ),
      ],
      [
        cell("Sedgely Dairy"),
        confirmResult(
          "Misstatement; accumulate it and find out why the return was not recorded",
          "The receiving log confirms that the cylinders came back on December 12, so the $15,000 credit belonged in Year 2. The exception is a misstatement, not a timing difference. Sedgely was selected as an individually significant item, not as part of a sample, so the misstatement is not projected.",
        ),
      ],
      [
        cell("Toller Ridge Orchards"),
        confirmResult(
          "Not a misstatement; a timing difference to be traced to the January cash receipts",
          "Brayford correctly carried the receivable until it received the check on January 3, Year 3. The team traces the $38,500 to the January deposit and remittance to confirm the explanation.",
        ),
      ],
      [
        cell("Ancroft Grain Elevators"),
        confirmResult(
          "The refusal appears reasonable; consider the risk implications and perform alternative procedures",
          "AU-C 505 has the auditor ask why, seek evidence that the reason is valid, consider the effect on assessed risks, and perform alternative procedures. Pending litigation is a reasonable reason, and the court filing corroborates it. Only an unreasonable refusal, or alternative procedures that fail, would lead to communication with those charged with governance and an effect on the opinion. The suit also raises a question of collectibility.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Use the *Ludgate Alternative Procedures* and *Confirmation Results* exhibits to complete the amounts below. Enter whole numbers.",
    ),
    grid("amounts", [560, 200], [
      [head("Item"), head("Amount")],
      [
        cell("Ludgate's December 31, Year 2 balance supported by cash received after year end ($)"),
        num(
          113900,
          "Only receipts that the remittance advices apply to invoices open at December 31 count: invoice 5512 $72,300 + invoice 5590 $41,600 = $113,900. The $27,500 received February 3 paid invoice 5702, a Year 3 sale, and says nothing about the year-end balance.",
        ),
      ],
      [
        cell("Ludgate's balance supported only by a delivery ticket dated in Year 2 ($)"),
        num(
          38100,
          "Invoice 5633 is unpaid, but its delivery ticket shows delivery on December 21, Year 2, signed by Ludgate's receiving staff. That supports the existence of the $38,100 receivable at year end.",
        ),
      ],
      [
        cell("Overstatement of Ludgate's balance at December 31, Year 2 ($)"),
        num(
          34400,
          "Invoice 5671 was dated December 30, Year 2, but the propane was delivered January 2, Year 3. Control passes on delivery, so the $34,400 sale and receivable belong in Year 3, a cutoff misstatement. Check: $113,900 + $38,100 + $34,400 = $186,400.",
        ),
      ],
      [
        cell("Total overstatement of receivables identified so far for Sedgely Dairy and Ludgate ($)"),
        num(
          49400,
          "Sedgely $15,000 + Ludgate $34,400 = $49,400. Toller Ridge is a timing difference, Fallowmere and Ancroft are not yet resolved, and the team also asks why the return and the cutoff error were not caught by Brayford's controls.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00068: letters of audit inquiry and a litigation accrual ------- */

const LITIGATION_ACCOUNTS = [
  "Accounts payable",
  "Accrued litigation liability",
  "Cash",
  "Contract revenue",
  "Insurance receivable",
  "Legal fees expense",
  "Loss on litigation",
  "Prepaid insurance",
  "Retained earnings",
  "Warranty liability",
];

const ENTRY_STEPS = ul(
  "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
  "Enter whole numbers.",
  "If no entry should be proposed, check the No Entry Required box above the table.",
);

const inquiryAction = picker([
  "Withdraw from the engagement at once, since a lawyer's refusal to respond is evidence of fraud",
  "Request an updated response from the lawyer, effective close to the date of the auditor's report",
  "Accept a written representation from the CFO in place of the lawyer's response",
  "Acceptable as it stands; use the response in evaluating the matter",
  "Accept the response as is; a lawyer's reply covers the period up to report issuance",
  "Ask management about the matter and send a letter of audit inquiry to that firm as well",
  "A scope limitation, since no other evidence is available; the opinion cannot be unmodified",
  "Treat the limit as a scope limitation, since the lawyer did not report on every matter it handles",
  "Not acceptable; the auditor sends the letter, and the lawyer replies directly to the auditor",
]);

const litigationOpinion = picker([
  "Unmodified opinion",
  "Unmodified opinion with an emphasis-of-matter paragraph on the uncertain outcome of the Lockridge suit",
  "Qualified opinion because of a material misstatement",
  "Qualified opinion because of an inability to obtain sufficient appropriate audit evidence",
  "Adverse opinion",
  "Disclaimer of opinion",
]);

const legalLetters: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00068",
  title: "Litigation, claims and assessments: letters of audit inquiry, an accrual and the effect on the report",
  blueprint: "III-E-4",
  skill: "Application",
  reference: "/aud/auditing-specific-accounts-and-transactions/litigation-claims-and-assessments",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "schedule",
      "Management's Schedule of Legal Matters",
      p("**Durward Commercial Roofing, Inc., legal matters at December 31, Year 2, prepared by the CFO**"),
      table(
        ["Matter", "Outside counsel", "Management's evaluation"],
        [
          [
            "Ellenbrook Medical Center v. Durward: roof failure over a surgical wing in August, Year 2; suit filed October, Year 2",
            "Galbraith & Sole LLP",
            "Loss probable. Durward recorded a $250,000 liability, the amount it offered in settlement in December, Year 2. Ellenbrook rejected the offer.",
          ],
          [
            "Charges filed with the EEOC by two former crew supervisors alleging age discrimination",
            "Linacre & Fenchurch LLP",
            "Loss reasonably possible; disclosed.",
          ],
          [
            "Lockridge Anchor Systems v. Durward: alleged infringement of a patent on roof anchor installation; damages sought $3,200,000",
            "Tremaine & Cardew LLP",
            "Loss reasonably possible; disclosed.",
          ],
          [
            "Collection suits brought by Durward against three customers, each under $100,000",
            "Quigg & Peverell LLP",
            "Gain contingencies; not recognized.",
          ],
        ],
        { widths: [330, 150, null] },
      ),
      p("The CFO represents that the schedule lists every legal matter and every outside law firm Durward consulted in Year 2."),
    ),
    exhibit(
      "status",
      "Status of Letters of Audit Inquiry",
      fields(
        ["Prepared by:", "Audit senior"],
        ["As of:", "March 4, Year 3"],
        ["Expected report date:", "March 12, Year 3"],
      ),
      ol(
        "**Galbraith & Sole LLP** replied directly to us, effective March 2, Year 3. On Ellenbrook: \"In our opinion, an unfavorable outcome is probable. We estimate the loss at between $420,000 and $960,000; no amount within that range is a better estimate than any other.\" Durward's general liability insurer has denied coverage for the claim, and Durward has not contested the denial.",
        "**Linacre & Fenchurch LLP** replied directly to us, effective January 23, Year 3, agreeing with management's evaluation of the EEOC charges. Durward's Year 2 fieldwork ran long, and no update has been requested.",
        "**Tremaine & Cardew LLP** declined to respond, in writing or orally, citing its policy of not responding to audit inquiries about matters in active litigation. Durward has no in-house counsel, and we have found no other source of evidence about the likely outcome of the Lockridge suit or the amount of any loss.",
        "**Quigg & Peverell LLP** replied directly to us. Its response covers only matters to which it has given substantive attention and only matters above $100,000, the materiality limit that Durward's management and our engagement partner agreed on and stated in the inquiry letter. It reports no such matters.",
        "**The CFO** has offered to send Linacre & Fenchurch the request for an updated response from Durward's office and to forward the reply to us when it arrives, to save time.",
        "**Legal expense account.** Account 6420 shows four Year 2 payments to Mottram Environmental Law PLLC for \"advice on state stormwater discharge notice\". Mottram is not on management's schedule.",
      ),
      p("Materiality for the financial statements as a whole is $250,000."),
    ),
  ],
  body: [
    p(
      "You are the senior on the audit of Durward Commercial Roofing, Inc., a nonissuer, for the year ended December 31, Year 2. The audit is performed under GAAS, including AU-C 501, and Durward reports under U.S. GAAP.",
    ),
    p(
      "**Part 1.** For each item in the *Status of Letters of Audit Inquiry* exhibit, select in column B the engagement team's best response. " +
        ANY_TIMES,
    ),
    grid("inquiry", [300, 530], [
      [head("Item"), head("Response")],
      [
        cell("1. Galbraith & Sole's response"),
        inquiryAction(
          "Acceptable as it stands; use the response in evaluating the matter",
          "The response came directly to the auditor, is effective March 2, close to the expected March 12 report date, and gives counsel's evaluation of both the likelihood and the amount of loss. The team uses it to evaluate Durward's accounting in Part 2.",
        ),
      ],
      [
        cell("2. Linacre & Fenchurch's response"),
        inquiryAction(
          "Request an updated response from the lawyer, effective close to the date of the auditor's report",
          "A response covers matters only through its effective date. January 23 is seven weeks before the report date, so developments since then are not covered, and AU-C 501 calls for an update when significant time has passed.",
        ),
      ],
      [
        cell("3. Tremaine & Cardew's reply"),
        inquiryAction(
          "A scope limitation, since no other evidence is available; the opinion cannot be unmodified",
          "A lawyer's refusal to furnish the requested information, in writing or orally, is a limitation on the scope of the audit when the auditor cannot obtain the evidence another way. It leads to a qualified opinion or a disclaimer. Management's representation cannot replace the corroboration the letter was meant to give.",
        ),
      ],
      [
        cell("4. Quigg & Peverell's limits"),
        inquiryAction(
          "Acceptable as it stands; use the response in evaluating the matter",
          "A lawyer may limit a response to matters given substantive attention, and to matters above a materiality limit that management and the auditor have agreed on and management has communicated to the lawyer. Neither limit restricts the scope of the audit.",
        ),
      ],
      [
        cell("5. The CFO's offer"),
        inquiryAction(
          "Not acceptable; the auditor sends the letter, and the lawyer replies directly to the auditor",
          "Management prepares the letter, but under AU-C 501 the auditor sends it, and the lawyer is asked to reply directly to the auditor so the response never passes through management's hands. Time pressure does not change that.",
        ),
      ],
      [
        cell("6. The Mottram payments"),
        inquiryAction(
          "Ask management about the matter and send a letter of audit inquiry to that firm as well",
          "The legal expense account shows a firm the schedule omits, and the invoices point to a possible state assessment. The team asks management about the matter and why it was left off, sends Mottram a letter, and reconsiders the CFO's representation that the schedule is complete.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Complete the amounts below for the Ellenbrook suit at December 31, Year 2, and prepare the adjusting entry, if any, that the team should propose. Enter whole numbers. Ignore income taxes.",
    ),
    grid("ellenbrook", [560, 200], [
      [head("Item"), head("Amount")],
      [
        cell("Liability Durward should report for the Ellenbrook suit ($)"),
        num(
          420000,
          "Counsel judges a loss probable and estimates a range of $420,000 to $960,000 with no better estimate within it. Under ASC 450, Durward accrues the minimum of the range, $420,000. The rejected $250,000 settlement offer is not an estimate of the loss, and the insurer has denied coverage, so no recovery offsets it.",
        ),
      ],
      [
        cell("Reasonably possible loss in excess of the accrual, to be disclosed ($)"),
        num(
          540000,
          "$960,000 top of the range less the $420,000 accrued = $540,000, disclosed as the possible additional loss.",
        ),
      ],
    ]),
    ENTRY_STEPS,
    journal(
      "accrual",
      LITIGATION_ACCOUNTS,
      [dr("Loss on litigation", 170000), cr("Accrued litigation liability", 170000)],
      [
        "Durward recorded $250,000 but should report $420,000, so the liability is understated by $420,000 less $250,000 = $170,000.",
        "The adjustment debits loss on litigation and credits accrued litigation liability, $170,000. Legal fees expense is for counsel's services, not for the damages, and no insurance receivable is recorded because coverage was denied.",
      ],
    ),
    p(
      "**Part 3.** For each situation in column A, considered separately, select in column B the opinion the auditor should express on Durward's Year 2 financial statements. " +
        ANY_TIMES,
    ),
    grid("opinion", [470, 360], [
      [head("Situation"), head("Opinion")],
      [
        cell(
          "Tremaine & Cardew still refuses to respond and no other evidence is available. The engagement partner judges the possible effects of the Lockridge suit material but not pervasive. Every other matter is resolved.",
        ),
        litigationOpinion(
          "Qualified opinion because of an inability to obtain sufficient appropriate audit evidence",
          "The refusal leaves the auditor without sufficient appropriate evidence about the Lockridge suit. Possible effects that are material but not pervasive call for a qualified opinion, with a basis for qualified opinion section describing the limitation.",
        ),
      ],
      [
        cell(
          "As in the first situation, except that the engagement partner judges the possible effects of the Lockridge suit both material and pervasive.",
        ),
        litigationOpinion(
          "Disclaimer of opinion",
          "When the possible effects of the matters on which the auditor lacks evidence are both material and pervasive, the auditor disclaims an opinion.",
        ),
      ],
      [
        cell(
          "All letters are resolved satisfactorily, but Durward declines to record the $170,000 adjustment. The only other uncorrected misstatement overstates Year 2 income by $110,000. The engagement partner judges the total material but not pervasive.",
        ),
        litigationOpinion(
          "Qualified opinion because of a material misstatement",
          "Uncorrected misstatements total $170,000 + $110,000 = $280,000, both overstating income, which exceeds materiality of $250,000. A material but not pervasive misstatement calls for a qualified opinion. An emphasis-of-matter paragraph cannot cure a misstatement.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00069: evaluating misstatements, prior periods and deficiencies */

const misstatementType = picker([
  "Factual misstatement",
  "Projected misstatement",
  "Judgmental misstatement",
  "Clearly trivial; not accumulated",
  "Uncorrected prior-period misstatement that still affects Year 2",
  "Prior-period misstatement with no remaining effect on Year 2",
  "Not a misstatement, because management's estimate is supportable",
  "Not a misstatement, since income and net assets are unchanged",
]);

const deficiencySeverity = picker([
  "Significant deficiency",
  "Not a deficiency, since the audit found no resulting misstatement in Year 2",
  "Material weakness",
  "Deficiency that is neither a significant deficiency nor a material weakness",
]);

const evaluateMisstatements: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00069",
  title: "Evaluating misstatements: projected and judgmental amounts, prior-period effects and control deficiencies",
  blueprint: "III-F",
  skill: "Analysis",
  reference: "/aud/completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "materiality",
      "Materiality and Firm Policy",
      fields(
        ["Client:", "Weybridge Flooring Supply, Inc. (nonissuer)"],
        ["Year end:", "December 31, Year 2"],
        ["Pretax income before audit adjustments:", "$4,000,000"],
      ),
      ul(
        "Materiality for the financial statements as a whole: 5% of pretax income, $200,000. Performance materiality: $150,000. Clearly trivial threshold: $10,000.",
        "Firm policy: evaluate uncorrected misstatements both by their effect on current-year pretax income, including the reversal of prior-year misstatements, and by their cumulative effect on net assets at year end. If the total is material under either measure, the uncorrected misstatements are material.",
        "Misstatements by the ratio method are projected to the whole population tested, and the uncorrected projected misstatement is the projection less any misstatements in the sample that management has corrected.",
        "Ignore income taxes.",
      ),
    ),
    exhibit(
      "findings",
      "Audit Findings",
      p("**Weybridge Flooring Supply, Inc., findings not yet corrected by management**"),
      table(
        ["Ref.", "Finding"],
        [
          [
            "M1",
            "Freight invoices of $38,000 for deliveries in December, Year 2, arrived in January and were recorded in Year 3. No liability was recorded at December 31.",
          ],
          [
            "M2",
            "Inventory pricing test: population $3,840,000. The team tested items with a book value of $480,000 and found overpricing of $12,000 in them, which management has corrected. No other pricing errors are known.",
          ],
          [
            "M3",
            "Allowance for doubtful accounts: management recorded $310,000. From the aging, collection history and current conditions, the team developed a range of reasonable amounts of $360,000 to $430,000.",
          ],
          [
            "M4",
            "Warehouse wages of $260,000 were recorded in selling, general and administrative expenses rather than cost of sales. Gross margin is 31.2% as reported and 30.6% if corrected. No covenant, bonus or other agreement refers to gross margin.",
          ],
          [
            "M5",
            "A $3,000 annual software subscription paid in December was expensed instead of recorded as prepaid.",
          ],
          [
            "P1",
            "Year 1 audit: the December 31, Year 1 bonus accrual was understated by $70,000 and was not corrected. The bonuses were paid in February, Year 2, and charged to Year 2 expense.",
          ],
          [
            "P2",
            "Year 1 audit: the December 31, Year 1 reserve for obsolete inventory was understated by $45,000 and was not corrected. The same obsolete items are still on hand, and the reserve has not been changed for them.",
          ],
        ],
        { widths: [60, null] },
      ),
    ),
    exhibit(
      "controls",
      "Control Deficiencies",
      ol(
        "**Freight accrual.** Weybridge has no control to record freight for goods delivered before year end but invoiced after it; the payables clerk records freight only when invoices arrive. December is Weybridge's busiest month, and the team estimates that freight unbilled at a busy year end could reach $420,000.",
        "**Standard cost updates.** Standard costs are updated once a year. The controller reviews purchase price variances monthly but investigates only variances over $25,000. Given the monthly review, the team does not consider a material misstatement of inventory reasonably possible, but it judges the gap important enough to merit the attention of Weybridge's board.",
        "**Deposit log.** The cashier is to initial the daily deposit log. The initials were missing on 3 of the 60 days tested. The monthly bank reconciliation, which the team tested and found effective, would detect any deposit difference within the month, and any resulting misstatement would be small.",
      ),
    ),
  ],
  body: [
    p(
      "You are the senior on the audit of Weybridge Flooring Supply, Inc., a nonissuer, for the year ended December 31, Year 2. Management has declined to record the findings in the *Audit Findings* exhibit, and you are preparing the evaluation of uncorrected misstatements.",
    ),
    p(
      "**Part 1.** For each finding in column A, select in column B how it should be treated in the evaluation. " + ANY_TIMES,
    ),
    grid("classify", [260, 570], [
      [head("Finding"), head("Treatment")],
      [
        cell("M1, unrecorded freight"),
        misstatementType(
          "Factual misstatement",
          "The amount owed for December deliveries is known with certainty from the invoices. Expenses and liabilities are understated by $38,000, so pretax income and net assets are overstated by $38,000.",
        ),
      ],
      [
        cell("M2, inventory pricing"),
        misstatementType(
          "Projected misstatement",
          "The $12,000 found in the sample has been corrected. What remains is the auditor's best estimate of the misstatement in the rest of the population, projected from the sample.",
        ),
      ],
      [
        cell("M3, allowance for doubtful accounts"),
        misstatementType(
          "Judgmental misstatement",
          "Management's $310,000 lies outside the team's range of reasonable amounts, so it is not supportable. The misstatement arises from a difference in judgment about an estimate and is measured to the nearest end of the range.",
        ),
      ],
      [
        cell("M4, warehouse wages"),
        misstatementType(
          "Factual misstatement",
          "Putting $260,000 on the wrong expense line is a factual classification misstatement. It changes neither pretax income nor net assets, so it does not enter those totals; it is weighed qualitatively against the lines and ratios it affects. With no agreement tied to gross margin and a 0.6-point change, the team can judge it immaterial.",
        ),
      ],
      [
        cell("M5, software subscription"),
        misstatementType(
          "Clearly trivial; not accumulated",
          "$3,000 is below the $10,000 clearly trivial threshold, so it is not accumulated.",
        ),
      ],
      [
        cell("P1, Year 1 bonus accrual"),
        misstatementType(
          "Uncorrected prior-period misstatement that still affects Year 2",
          "Because Year 1 expense was understated, the $70,000 of Year 1 bonuses landed in Year 2 expense, understating Year 2 pretax income by $70,000. By December 31, Year 2, the balance sheet is right, but the Year 2 income effect remains.",
        ),
      ],
      [
        cell("P2, Year 1 obsolescence reserve"),
        misstatementType(
          "Uncorrected prior-period misstatement that still affects Year 2",
          "The reserve is still $45,000 too low, so inventory and net assets at December 31, Year 2 remain overstated by $45,000. It has no effect on Year 2 income, because nothing changed in Year 2.",
        ),
      ],
    ]),
    p("**Part 2.** Complete the amounts below. Enter whole numbers."),
    grid("amounts", [560, 200], [
      [head("Item"), head("Amount")],
      [
        cell("Uncorrected projected misstatement for inventory pricing (M2) ($)"),
        num(
          84000,
          "Misstatement rate in the sample: $12,000 ÷ $480,000 = 2.5%. Projected to the population: $3,840,000 × 2.5% = $96,000. Less the $12,000 already corrected = $84,000. Projecting to the untested $3,360,000 gives the same result: $3,360,000 × 2.5% = $84,000.",
        ),
      ],
      [
        cell("Judgmental misstatement in the allowance (M3) ($)"),
        num(
          50000,
          "Measure to the nearest end of the range: $360,000 less $310,000 = $50,000. Any amount from $360,000 to $430,000 is reasonable, so the midpoint or far end would overstate the misstatement.",
        ),
      ],
      [
        cell("Net overstatement of Year 2 pretax income from all uncorrected misstatements ($)"),
        num(
          102000,
          "M1 $38,000 + M2 $84,000 + M3 $50,000, less P1 $70,000, which understated Year 2 income = $102,000. M4 changes no total, M5 is clearly trivial, and P2 has no Year 2 income effect.",
        ),
      ],
      [
        cell("Overstatement of net assets at December 31, Year 2 from all uncorrected misstatements ($)"),
        num(
          217000,
          "M1 $38,000 + M2 $84,000 + M3 $50,000 + P2 $45,000 = $217,000. P1 has reversed by year end, so it has no effect on the December 31, Year 2 balance sheet.",
        ),
      ],
    ]),
    p("**Part 3.** For each question in column A, select the best answer in column B."),
    grid("conclude", [280, 550], [
      [head("Question"), head("Answer")],
      [
        cell("Are the uncorrected misstatements material under the firm's policy?"),
        pick(
          [
            "Not material, because their $102,000 effect on Year 2 pretax income is below materiality",
            "Material, because the cumulative effect on net assets exceeds materiality, though the income effect does not",
            "Material, because the $260,000 classification misstatement alone exceeds materiality of $200,000",
            "Not material, because the Year 1 misstatements were evaluated last year and are excluded from the Year 2 evaluation",
          ],
          "Material, because the cumulative effect on net assets exceeds materiality, though the income effect does not",
          "The $217,000 overstatement of net assets exceeds $200,000, so the misstatements are material under the policy even though the $102,000 income effect is not. AU-C 450 has the auditor consider the effect of uncorrected prior-period misstatements; P2's $45,000 is what pushes the total over. The classification error is judged qualitatively, not by size alone.",
        ),
      ],
      [
        cell("What should the team ask of management for the inventory pricing finding?"),
        pick(
          [
            "Ask management to record the $84,000 projection exactly as computed, with no further examination of the population",
            "Treat the projection as a factual misstatement and stop testing",
            "Ask management to examine the pricing of the inventory population and correct the misstatements found",
            "Remove it from the summary, because a projected misstatement is only an estimate that need not be corrected",
          ],
          "Ask management to examine the pricing of the inventory population and correct the misstatements found",
          "For a misstatement projected from a sample, AU-C 450 provides that the auditor may ask management to examine the class of transactions or balance, find the actual misstatements and correct them; the projection is an estimate, not a known amount to book. The auditor then performs further procedures to see whether misstatements remain, and any amount not corrected stays on the summary.",
        ),
      ],
      [
        cell("What should the team communicate to those charged with governance?"),
        pick(
          [
            "Only uncorrected misstatements above performance materiality, since smaller ones are left to management's judgment and discretion",
            "Nothing, provided management signs a written representation that it believes the uncorrected misstatements are immaterial",
            "Only the corrected misstatements, because uncorrected ones are management's responsibility",
            "The uncorrected misstatements, including the Year 1 effects, their effect on the opinion, and a request to correct them",
          ],
          "The uncorrected misstatements, including the Year 1 effects, their effect on the opinion, and a request to correct them",
          "AU-C 260 requires communicating uncorrected misstatements and their effect, individually or in the aggregate, on the opinion, identifying material ones individually, together with the effect of uncorrected prior-period misstatements, and requesting their correction. A written representation is obtained in addition, not instead.",
        ),
      ],
      [
        cell("What opinion should the auditor express if no misstatement is corrected?"),
        pick(
          [
            "Unmodified opinion, provided the summary of uncorrected misstatements is attached to the representation letter",
            "Qualified opinion, because the misstatements are material but not pervasive",
            "Adverse opinion, because the misstatements are pervasive",
            "Disclaimer of opinion, because management's refusal to correct is a scope limitation imposed by management",
          ],
          "Qualified opinion, because the misstatements are material but not pervasive",
          "The misstatements are material in the aggregate but are confined to payables, inventory and receivables and are only modestly above materiality, so they are not pervasive. A refusal to correct a known misstatement is a departure from GAAP, not a scope limitation.",
        ),
      ],
    ]),
    p(
      "**Part 4.** For each deficiency in the *Control Deficiencies* exhibit, select in column B its severity under AU-C 265. " +
        ANY_TIMES,
    ),
    grid("severity", [300, 530], [
      [head("Deficiency"), head("Severity")],
      [
        cell("1. Freight accrual"),
        deficiencySeverity(
          "Material weakness",
          "Severity depends on what could happen, not on what did. Nothing would catch unbilled freight, and at a busy year end it could reach $420,000, more than materiality of $200,000. That is a reasonable possibility of a material misstatement not being prevented or detected on time. This year's $38,000 does not lower the severity.",
        ),
      ],
      [
        cell("2. Standard cost updates"),
        deficiencySeverity(
          "Significant deficiency",
          "The team judges a material misstatement not reasonably possible, so the deficiency is not a material weakness, but it is important enough to merit the attention of those charged with governance, which is the definition of a significant deficiency.",
        ),
      ],
      [
        cell("3. Deposit log"),
        deficiencySeverity(
          "Deficiency that is neither a significant deficiency nor a material weakness",
          "The missing initials are a deficiency in the operation of a control. The effective bank reconciliation would detect any deposit difference within the month and any misstatement would be small, so it does not rise to a significant deficiency. It may be communicated to management orally or in writing.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00070: RSI, supplementary and other information in a report --- */

const reportSections: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00070",
  title: "Auditor's report sections on required supplementary, supplementary and other information: review of a draft",
  blueprint: "IV-A",
  skill: "Application",
  reference: "/aud/completing-the-audit-and-reporting/supplementary-information",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "memo",
      "Engagement Memo",
      fields(
        ["Client:", "Kinnaird Basin Regional Water Authority"],
        ["Firm:", "Merrimount Fitchett LLP"],
        ["Period:", "Year ended June 30, Year 2"],
        ["Expected report date:", "October 14, Year 2"],
      ),
      ol(
        "The Authority is a special-purpose government engaged only in business-type activities. Its basic financial statements follow GASB standards. The audit is performed under GAAS; the Authority is not subject to *Government Auditing Standards*.",
        "The audit of the basic financial statements is complete. The engagement partner will express an unmodified opinion. Materiality for the basic financial statements as a whole is $600,000.",
        "The Authority's annual comprehensive financial report contains an introductory section (letter of transmittal and organization chart); a financial section (our report, management's discussion and analysis, the basic financial statements and notes, the schedule of the Authority's proportionate share of the net pension liability, and the schedule of operating expenses by department); and a statistical section. We obtained the whole report before the report date.",
        "GASB standards require management's discussion and analysis, the schedule of the Authority's proportionate share of the net pension liability, and the schedule of the Authority's pension contributions as required supplementary information. Management has omitted the schedule of contributions, saying it is not worth the cost to prepare. We applied our limited procedures to the other two without exception and have no unresolved doubts about them.",
        "The engagement letter asks us to report on the schedule of operating expenses by department in relation to the basic financial statements as a whole, in our report on the basic financial statements. GASB standards do not require the schedule. Our procedures on it are complete, and it agrees with the records.",
        "The letter of transmittal in the introductory section states that operating revenues increased 14% from Year 1. The basic financial statements report operating revenues of $38.4 million for Year 2 and $36.9 million for Year 1, an increase of about 4%. Management declined to correct the letter, and the Board of Directors, after we raised the matter with it, also declined. The engagement partner has concluded that this is an uncorrected material misstatement of the other information and that withdrawal is not necessary.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm, Merrimount Fitchett LLP, is completing its audit of the basic financial statements of Kinnaird Basin Regional Water Authority for the year ended June 30, Year 2. A staff accountant drafted the sections of the auditor's report that follow the opinion and the description of responsibilities. Review the draft below against the *Engagement Memo* exhibit and the requirements of GAAS.",
    ),
    p(REVISE),
    review(
      "sections",
      rp("**Excerpt from the draft independent auditor's report**"),
      rp("**Required Supplementary Information**"),
      rp(
        "Accounting principles generally accepted in the United States of America require that ",
        segment(
          "rsi-list",
          "the management's discussion and analysis, the schedule of the Authority's proportionate share of the net pension liability, and the schedule of the Authority's pension contributions",
          [
            "the management's discussion and analysis, the schedule of the Authority's proportionate share of the net pension liability, and the schedule of operating expenses by department",
            "the management's discussion and analysis and the schedule of the Authority's proportionate share of the net pension liability",
          ],
          "the management's discussion and analysis and the schedule of the Authority's proportionate share of the net pension liability",
          "This sentence identifies the required supplementary information that is presented and to which the limited procedures were applied. The schedule of contributions was omitted, so it is dealt with in the omission paragraph instead. The schedule of operating expenses is not required by GASB; it is supplementary information reported on separately.",
        ),
        " be presented to supplement the basic financial statements. Such information is the responsibility of management and, although not a part of the basic financial statements, is required by the Governmental Accounting Standards Board, who considers it to be an essential part of financial reporting for placing the basic financial statements in an appropriate operational, economic, or historical context. We have applied certain limited procedures to the required supplementary information in accordance with auditing standards generally accepted in the United States of America, which consisted of inquiries of management about the methods of preparing the information and comparing the information for consistency with management's responses to our inquiries, the basic financial statements, and other knowledge we obtained during our audit of the basic financial statements. ",
        segment(
          "rsi-controls",
          "We also tested the Authority's controls over the preparation of the pension schedule and found them to be operating effectively.",
          [
            "We also audited the pension schedule, using the materiality we applied to the basic financial statements as a whole.",
            "We also obtained written representations from management about the information, which completes an audit of it.",
          ],
          "delete",
          "The limited procedures under AU-C 730 are inquiry, comparison and written representations. The auditor does not test controls over required supplementary information or audit it, and the report should not suggest that it did; a written representation is one of the limited procedures, not an audit.",
        ),
        " ",
        segment(
          "rsi-assurance",
          "In our opinion, the required supplementary information is fairly stated, in all material respects, in relation to the basic financial statements as a whole.",
          [
            "We do not express an opinion or provide any assurance on the information because the limited procedures do not provide us with sufficient evidence to express an opinion or provide any assurance.",
            "Based on our limited procedures, we are not aware of any material modifications that should be made to the information for it to conform with the guidelines of the Governmental Accounting Standards Board.",
          ],
          "We do not express an opinion or provide any assurance on the information because the limited procedures do not provide us with sufficient evidence to express an opinion or provide any assurance.",
          "Limited procedures do not support an opinion or any form of assurance, so the paragraph disclaims both. The \"in relation to\" opinion belongs to supplementary information the auditor is engaged to report on, and \"not aware of any material modifications\" is review-engagement language.",
        ),
      ),
      rp(
        "Management has omitted the schedule of the Authority's pension contributions that accounting principles generally accepted in the United States of America require to be presented to supplement the basic financial statements. Such missing information, although not a part of the basic financial statements, is required by the Governmental Accounting Standards Board, who considers it to be an essential part of financial reporting for placing the basic financial statements in an appropriate operational, economic, or historical context. ",
        segment(
          "rsi-omitted",
          "Because of this omission, our opinion on the basic financial statements is qualified, as described in the Basis for Qualified Opinion section of our report.",
          [
            "Because of this omission, we were unable to apply limited procedures to any of the required supplementary information, and we disclaim an opinion on it.",
            "Our opinion on the basic financial statements is not affected by this missing information.",
          ],
          "Our opinion on the basic financial statements is not affected by this missing information.",
          "Required supplementary information is not part of the basic financial statements, so its omission is reported in the Required Supplementary Information section of the report and never qualifies the opinion. The limited procedures on the other two items were completed, so nothing else changes.",
        ),
      ),
      rp("**Supplementary Information**"),
      rp(
        "Our audit was conducted for the purpose of forming an opinion on the basic financial statements as a whole. The schedule of operating expenses by department is presented for purposes of additional analysis and ",
        segment(
          "si-required",
          "is required supplementary information under the standards of the Governmental Accounting Standards Board.",
          [
            "is a required part of the basic financial statements, presented as a separate schedule for the convenience of readers.",
            "is not a required part of the basic financial statements.",
          ],
          "is not a required part of the basic financial statements.",
          "GASB standards do not require the schedule, so it is supplementary information other than RSI, which AU-C 725 describes as presented for additional analysis and not a required part of the financial statements.",
        ),
        " Such information is the responsibility of management and was derived from and relates directly to the underlying accounting and other records used to prepare the basic financial statements. The information has been subjected to the auditing procedures applied in the audit of the basic financial statements and certain additional procedures, including comparing and reconciling such information directly to the underlying accounting and other records used to prepare the basic financial statements or to the basic financial statements themselves, and other additional procedures in accordance with auditing standards generally accepted in the United States of America. ",
        segment(
          "si-materiality",
          "In performing those procedures, we used a materiality level lower than the one used for the basic financial statements, so that each department's expenses are fairly stated on their own.",
          [
            "In performing those procedures, we set a separate materiality level for each department, equal to its share of the Authority's total operating expenses.",
            "In performing those procedures, we relied on management's written representations in place of comparing the schedule with the records.",
          ],
          "delete",
          "AU-C 725 has the auditor use the same materiality as in the audit of the financial statements, here $600,000, and it does not require procedures as extensive as an opinion on the schedule standing alone. Written representations are obtained in addition to reconciling the schedule, not in place of it.",
        ),
        " ",
        segment(
          "si-opinion",
          "In our opinion, the schedule of operating expenses by department is fairly stated, in all material respects, in relation to the basic financial statements as a whole.",
          [
            "In our opinion, the schedule of operating expenses by department presents fairly, in all material respects, the operating expenses of each of the Authority's departments for the year ended June 30, Year 2.",
            "We do not express an opinion or provide any assurance on the schedule, because our procedures on it were limited to inquiry and comparison.",
          ],
          "original",
          "The opinion on the basic financial statements is unmodified and the procedures on the schedule are complete, so the auditor gives the \"in relation to\" opinion. An opinion on the schedule standing alone would need a separate audit, and the no-assurance wording belongs to required supplementary information.",
        ),
      ),
      rp("**Other Information Included in the Annual Comprehensive Financial Report**"),
      rp(
        "Management is responsible for the other information included in the annual comprehensive financial report. The other information comprises the introductory and statistical sections but does not include the basic financial statements and our auditor's report thereon. ",
        segment(
          "oi-cover",
          "Our opinion on the basic financial statements also covers the other information, on which we express limited assurance.",
          [
            "Our opinion on the basic financial statements does not cover the other information, but we express negative assurance on whether it is consistent with the basic financial statements.",
            "Our opinion on the basic financial statements does not cover the other information, and we do not express an opinion or any form of assurance thereon.",
          ],
          "Our opinion on the basic financial statements does not cover the other information, and we do not express an opinion or any form of assurance thereon.",
          "Under AU-C 720 the auditor reads the other information and considers it, but the opinion does not cover it and the report expresses no opinion or any form of assurance on it, negative assurance included.",
        ),
        " In connection with our audit of the basic financial statements, our responsibility is to read the other information and consider whether a material inconsistency exists between the other information and the basic financial statements, or the other information otherwise appears to be materially misstated. If, based on the work performed, we conclude that an uncorrected material misstatement of the other information exists, we are required to describe it in our report. ",
        segment(
          "oi-describe",
          "Because the other information is not audited, we have not described the matter we discussed with the Board of Directors.",
          [
            "As described below, we have concluded that an uncorrected material misstatement of the other information exists.",
            "As described in the Basis for Qualified Opinion section, our opinion on the basic financial statements is qualified because of the inconsistency in the letter of transmittal.",
          ],
          "As described below, we have concluded that an uncorrected material misstatement of the other information exists.",
          "Management and the board declined to correct the letter of transmittal, and the partner concluded the misstatement is material and that withdrawal is not needed. AU-C 720 then requires the Other Information section to describe the uncorrected material misstatement. The basic financial statements are right, so the opinion on them is not modified.",
        ),
      ),
      rp(
        segment(
          "oi-detail",
          "The letter of transmittal states that operating revenues increased 14% from Year 1, but the basic financial statements report $38.4 million for Year 2 and $36.9 million for Year 1, an increase of about 4%.",
          [
            "The letter of transmittal states that operating revenues increased 14% from Year 1; because the letter is not audited, we have not compared that percentage with the operating revenues reported in the basic financial statements.",
            "The letter of transmittal states that operating revenues increased 14% from Year 1, which shows that operating revenues of $38.4 million in the basic financial statements are materially understated for Year 2.",
          ],
          "original",
          "The description states what is wrong in the other information: the letter claims 14% growth, but the audited statements show $38.4 million against $36.9 million, about 4% ($1.5 million ÷ $36.9 million). The audited figures are the correct ones, and the auditor did compare the letter with them, which is how the misstatement was found.",
        ),
      ),
    ),
  ],
};

export const simulations: TbsQuestion[] = [
  bankIndependence,
  planningLetter,
  relatedParties,
  estimatesRisk,
  groupAudit,
  payrollData,
  receivableConfirmations,
  legalLetters,
  evaluateMisstatements,
  reportSections,
];
