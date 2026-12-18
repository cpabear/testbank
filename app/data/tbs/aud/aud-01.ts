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
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-AUD-00001: AICPA independence threats and safeguards ----------- */

const THREATS = [
  "Adverse interest",
  "Advocacy",
  "Familiarity",
  "Management participation",
  "Self-interest",
  "Self-review",
  "Undue influence",
  "None; the matter by itself does not threaten independence",
];
const threat = picker(THREATS);

const INDEPENDENCE_ACTIONS = [
  "No action needed; independence is not impaired",
  "Decline the service; no safeguard would make it acceptable",
  "Require the client to designate an individual with suitable skill, knowledge, or experience to oversee the service",
  "Dispose of the interest no later than 30 days after learning of it and gaining the right to sell it",
  "Collect the unpaid fees before the report is issued",
  "Remove the individual from the attest engagement team",
  "Disclose the matter in the auditor's report",
  "Withdraw from the engagement; independence is impaired",
];
const independenceAction = picker(INDEPENDENCE_ACTIONS);

/* ---- TBS-AUD-00002: SEC and PCAOB rules on services and rotation --------- */

const ISSUER_SERVICES = [
  "Permitted, with audit committee preapproval",
  "Permitted, with audit committee preapproval after the firm describes the service in writing and discusses its effect on independence",
  "Prohibited: bookkeeping or other services related to the accounting records",
  "Prohibited: financial information systems design and implementation",
  "Prohibited: appraisal or valuation services",
  "Prohibited: actuarial services",
  "Prohibited: internal audit outsourcing",
  "Prohibited: management functions or human resources",
  "Prohibited: legal services or expert services unrelated to the audit",
  "Prohibited: tax services for a person in a financial reporting oversight role",
  "Prohibited: an aggressive tax position transaction",
];
const issuerService = picker(ISSUER_SERVICES);

const LAST_YEARS = ["Year 4", "Year 5", "Year 6", "Year 7", "Year 8", "Year 9"];
const lastYear = picker(LAST_YEARS);

/* ---- TBS-AUD-00004: terms of the engagement, recurring audits, changes --- */

const PREDECESSOR_STEPS = [
  "Required before the firm accepts the engagement",
  "Permitted after acceptance, with Sablewood's authorization",
  "Permitted before acceptance, without Sablewood's authorization",
  "Not permitted",
];
const predecessorStep = picker(PREDECESSOR_STEPS);

const LETTER_RESPONSES = [
  "Make the change: GAAS do not require the item in the letter",
  "Keep the item: GAAS require the letter to include it",
  "Decline unless management relents: a precondition is missing",
  "Make the change, provided Sablewood's bank agrees to it",
  "Make the change, and explain the item in the auditor's report",
];
const letterResponse = picker(LETTER_RESPONSES);

const RECURRING_TERMS = [
  "Revise the terms and document them in a new written agreement",
  "Keep the terms; remind management of them and document it",
  "Keep the terms; no reminder or documentation is required",
  "Ask the bank to countersign the existing engagement letter",
  "Decline to continue: a precondition for the audit is now missing",
];
const recurringTerms = picker(RECURRING_TERMS);

const CHANGE_RESPONSES = [
  "Agree; document the new terms in writing; the review report does not mention the audit",
  "Agree; document the new terms in writing; the review report explains why the audit ended",
  "Agree; the existing engagement letter already covers a review, so no new terms are needed",
  "Refuse; if Sablewood will not let the audit continue, withdraw and inform the board",
  "Agree, and modify the review conclusion for the receivables the team could not verify",
];
const changeResponse = picker(CHANGE_RESPONSES);

/* ---- TBS-AUD-00005: communications with those charged with governance ---- */

const GOVERNANCE_COMMUNICATION = [
  "Communicate to those charged with governance, orally or in writing",
  "Communicate to those charged with governance in writing",
  "Communicate to management; communication to those charged with governance is not required",
  "Leave it out, so that audit procedures do not become predictable",
  "Do not provide it; the standards prohibit such a written communication",
  "Communicate only if those charged with governance ask about it",
];
const governanceCommunication = picker(GOVERNANCE_COMMUNICATION);

/* ---- TBS-AUD-00007: overall audit strategy and audit plan ----------------- */

const PLANNING_PARTS = [
  "Overall audit strategy: scope of the engagement",
  "Overall audit strategy: reporting objectives, timing, and communications",
  "Overall audit strategy: significant factors that direct the team's efforts",
  "Overall audit strategy: resources, and their direction, supervision, and review",
  "Audit plan: risk assessment procedures",
  "Audit plan: further audit procedures at the assertion level",
  "Audit plan: other procedures required by GAAS",
];
const planningPart = picker(PLANNING_PARTS);

const PLAN_CHANGES = [
  "Leave the strategy and the plan as they are; they were finalized at the planning stage",
  "Update the strategy and the plan as necessary, and document the significant changes and the reasons for them",
  "Change the audit plan only; the overall audit strategy may not be changed once it is set",
  "Change the plan only after management approves the revised procedures",
];
const planChange = picker(PLAN_CHANGES);

/* ---- TBS-AUD-00008: entity-level controls and general IT controls --------- */

const COSO_PRINCIPLES = [
  "Control environment, Principle 1: commitment to integrity and ethical values",
  "Control environment, Principle 2: board independence and oversight",
  "Control environment, Principle 3: structures, reporting lines, authorities, and responsibilities",
  "Risk assessment, Principle 7: identifies and analyzes risks",
  "Risk assessment, Principle 8: considers the potential for fraud",
  "Control activities, Principle 11: general control activities over technology",
  "Monitoring activities, Principle 16: ongoing and separate evaluations",
  "Monitoring activities, Principle 17: evaluates and communicates deficiencies",
];
const cosoPrinciple = picker(COSO_PRINCIPLES);

const DESIGN_IMPLEMENTATION = [
  "Designed effectively and implemented; no deficiency found",
  "Control deficiency: the control is not designed effectively",
  "Control deficiency: designed effectively but not implemented",
  "Not yet determined: the procedures do not show it is in use",
  "Not yet determined: operating effectiveness must be tested first",
  "No evaluation needed: not relevant to the financial statements",
];
const designImplementation = picker(DESIGN_IMPLEMENTATION);

/* ---- TBS-AUD-00009: general IT controls ----------------------------------- */

const IT_CONTROL_TYPES = [
  "General IT control: managing access",
  "General IT control: managing program and other changes",
  "General IT control: managing IT operations",
  "Application control, not a general IT control",
];
const itControlType = picker(IT_CONTROL_TYPES);

const IT_EVALUATIONS = ["No deficiency identified", "Deficiency in design", "Deficiency in operation"];
const itEvaluation = picker(IT_EVALUATIONS);

const IT_RELIANCE = [
  "Rely on the one test of each automated control for the whole year, as planned",
  "Rely on the automated controls, because every program change in the sample was approved and tested",
  "Do not rely on one test of each automated control; test the controls more extensively or obtain the evidence substantively",
  "Make no change, because program change controls do not affect automated application controls",
  "Withdraw from the engagement, because a deficiency in a general IT control prevents an audit",
];
const itReliance = picker(IT_RELIANCE);

/* ---- TBS-AUD-00010: preliminary analytical procedures --------------------- */

const ANALYTICS_RESPONSES = [
  "Confirm balances and terms with the two new distributors, and examine shipping documents for sales recorded in late December",
  "Test the aging of receivables, and compare balances more than 90 days past due with cash collected after year-end",
  "Examine how manufacturing costs, including factory depreciation, are classified between cost of goods sold and operating expenses",
  "Compare the cost of slow-moving and discontinued items with their expected selling prices less costs to sell",
  "Recompute interest expense from the loan agreement, the principal outstanding, and the rates, and test interest accrued at year-end",
  "Search for unrecorded liabilities by examining payments made after year-end",
  "Confirm the principal balance of the loan with the lender",
  "Vouch additions to property, plant, and equipment to vendor invoices",
];
const analyticsResponse = picker(ANALYTICS_RESPONSES);
const ONE_DECIMAL = decimals(1);

export const simulations: TbsQuestion[] = [
  /* ---- TBS-AUD-00001 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00001",
    title: "AICPA independence: threats and what the Code requires",
    blueprint: "I-A-1",
    skill: "Application",
    reference: "/aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "memo",
        "Independence Matters Memo",
        fields(
          ["To:", "Elaine Moss, partner responsible for independence"],
          ["From:", "Nadia Pruitt, engagement manager"],
          ["Date:", "January 20, Year 3"],
          ["Subject:", "Independence matters, Corvane Instruments Inc., Year 2 audit"],
        ),
        p(
          "Five matters have come up in the last two weeks. Please let me know how the firm should handle each one before year-end fieldwork starts on February 9.",
        ),
        ol(
          "**Depreciation schedule.** Corvane's controller resigned in December, Year 2, and the position is still open. The CEO has asked us to compute Year 2 depreciation on the new packaging line, using the straight-line method and the 10-year life that Corvane selected, and to prepare the fixed asset rollforward that our team will then audit. He says that the accounts payable clerk, who has no accounting training, will sign the schedule, and that no one else at Corvane has time to review it.",
          "**Inherited shares.** Rafael Duarte, the engagement partner, reports that on January 12, Year 3, his husband learned that he had inherited 300 shares of Corvane common stock from his aunt's estate. The shares were transferred to his brokerage account that day, and Corvane's buy-back agreement lets him sell them back to Corvane at any time. They are worth about $18,000, which is not material to him.",
          "**New controller.** Corvane has hired Lena Ostrowski as its controller, starting February 2, Year 3. She is the sister of Paul Ostrowski, the audit senior assigned to Corvane's Year 2 fieldwork.",
          "**Shareholder lawsuit.** In December, Year 2, a group of Corvane's minority shareholders filed a class action against Corvane, its directors, and our firm, claiming that inventory was overstated in the Year 1 financial statements. Corvane and our firm are defending the suit together. Neither has filed or threatened a cross-claim against the other, and our defense does not claim that Corvane's management engaged in fraud or deceit.",
          "**Accounts payable coverage.** Corvane's accounts payable manager starts six weeks of leave on February 16. The CFO has asked whether one of our staff could approve vendor invoices for payment and sign checks while she is away.",
        ),
        p("Nadia"),
      ),
      exhibit(
        "engagement",
        "Engagement Information",
        p("**Corvane Instruments Inc.**\n**Engagement information, Year 2 audit**"),
        table(
          ["Item", "Details"],
          [
            [
              "Client",
              "Privately held manufacturer of laboratory instruments with 140 shareholders (nonissuer). Fiscal year ends December 31.",
            ],
            [
              "Engagement",
              "Audit of the financial statements for the year ended December 31, Year 2, under GAAS. The firm has audited Corvane since Year 1 and performs no other services for it.",
            ],
            ["Expected report date", "March 13, Year 3"],
            [
              "Engagement team",
              "Rafael Duarte (engagement partner), Nadia Pruitt (manager), Paul Ostrowski (senior), and two staff accountants",
            ],
            [
              "Fees",
              "The Year 1 audit fee was paid in full in April, Year 2. The invoice for Year 2 interim audit work, dated November 30, Year 2, is due January 29, Year 3.",
            ],
          ],
          { widths: [180, null] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm audits the financial statements of Corvane Instruments Inc., a nonissuer, and is preparing for the audit of its financial statements for the year ended December 31, Year 2. The AICPA Code of Professional Conduct applies. The engagement manager has described five matters in a memo to the partner who oversees the firm's independence.",
      ),
      p("Using the information in the exhibits above, complete the table below for each matter in column A:"),
      ul(
        "In column B, select the threat to independence that the matter creates. For a service Corvane has requested, select the threat that the service itself would create even if Corvane met the Code's general requirements for nonattest services. If the matter by itself creates no threat, select the option that says so.",
        "In column C, select what the firm should do under the Code. If the Code requires nothing further, select the option that says so.",
        ANY_TIMES,
      ),
      grid("independence", [330, 190, 310], [
        [head("Matter"), head("Threat"), head("What the firm should do")],
        [
          cell("1. Depreciation schedule for the packaging line"),
          threat(
            "Self-review",
            "The team would audit a fixed asset rollforward and depreciation that the firm itself computed, which is the self-review threat: evaluating the results of the firm's own work. Corvane chose the method and the useful life. Without a qualified overseer the firm would also be taking on a management responsibility, but the task asks for the threat the service creates even when the general requirements are met, and that is self-review.",
          ),
          independenceAction(
            "Require the client to designate an individual with suitable skill, knowledge, or experience to oversee the service",
            "A firm may prepare a depreciation schedule for an attest client only if the client assumes the management responsibilities and designates an individual with suitable skill, knowledge, or experience to oversee the service and accept responsibility for its results. A clerk with no accounting training cannot do that. With a qualified overseer the service is permitted, so declining is not required.",
          ),
        ],
        [
          cell("2. Shares inherited by the engagement partner's husband"),
          threat(
            "Self-interest",
            "A direct financial interest held by a covered member's spouse, an immediate family member, is treated as the covered member's own. The partner could benefit from an interest in the client, which is the self-interest threat.",
          ),
          independenceAction(
            "Dispose of the interest no later than 30 days after learning of it and gaining the right to sell it",
            "A direct financial interest impairs independence however small, so the fact that $18,000 is not material does not help. Because the shares were inherited (unsolicited), independence is not impaired if they are disposed of as soon as practicable and no later than 30 days after he learned of them and could sell them: January 12 + 30 days = February 11, Year 3.",
          ),
        ],
        [
          cell("3. New controller"),
          threat(
            "Familiarity",
            "A close relative of a team member in a key position at the client creates the familiarity threat: the senior could become too sympathetic to, or too accepting of, his sister's work.",
          ),
          independenceAction(
            "Remove the individual from the attest engagement team",
            "A sister is a close relative, and a controller holds a key position. Independence is impaired if an individual on the attest engagement team has a close relative in a key position, so Paul must come off the Corvane team before she starts. The rule reaches only team members, so reassigning him preserves independence and withdrawing is not needed.",
          ),
        ],
        [
          cell("4. Shareholder class action"),
          threat(
            "None; the matter by itself does not threaten independence",
            "Under the Code's litigation interpretation, a shareholder class action that names both the client and the firm as defendants does not by itself threaten independence, because the firm and Corvane are on the same side. Adverse interest is the tempting choice, but it describes a firm whose interests are opposed to the client's, as when one sues the other.",
          ),
          independenceAction(
            "No action needed; independence is not impaired",
            "With no cross-claims between the firm and Corvane, and no defense by the firm that management engaged in fraud or deceit, the shareholders' suit leaves independence intact, so the Code requires nothing further. The answer would change if either filed a cross-claim against the other, or if Corvane's management sued the firm over its audit work.",
          ),
        ],
        [
          cell("5. Approving and signing payments"),
          threat(
            "Management participation",
            "Approving vendor invoices for payment and signing checks are things management does. Doing them would put the firm in management's role, which is the management participation threat.",
          ),
          independenceAction(
            "Decline the service; no safeguard would make it acceptable",
            "Authorizing transactions and controlling the client's assets are management responsibilities, and assuming them impairs independence whatever safeguards are applied. Designating an overseer at Corvane would not help, because the activity itself is the problem, so the firm should decline the request.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00002 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00002",
    title: "SEC and PCAOB independence: services and partner rotation for an issuer",
    blueprint: "I-A-2",
    skill: "Application",
    reference: "/aud/ethics-professional-responsibilities-and-general-principles/sec-pcaob-and-other-independence-rules",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "cfo-email",
        "Email from Chief Financial Officer",
        fields(
          ["From:", "Priya Nandakumar, Chief Financial Officer, Halbrook Therapeutics Inc."],
          ["To:", "Marisa Okafor, Ostrander Kell LLP"],
          ["Date:", "January 14, Year 5"],
          ["Subject:", "Services we would like from your firm this year"],
        ),
        p(
          "Marisa, ahead of next month's audit committee meeting, here is what we would like your firm to take on this year. Please let me know which of these you can do, and what the committee will need from you.",
        ),
        ol(
          "**Tax returns.** Prepare our Year 4 federal and state corporate income tax returns.",
          "**My own return.** Prepare my personal income tax return for Year 4. I would pay your fee myself.",
          "**New ledger system.** Select, configure, and install the cloud-based general ledger and consolidation software that will produce our financial statements from Year 6 on. Our IT director would manage the project on our side.",
          "**Pension plan.** Our actuary is retiring. Compute the projected benefit obligation of our defined benefit pension plan at December 31, Year 5, and the related pension cost, for our Year 5 financial statements.",
          "**Internal audit.** Our internal audit director resigned in December. Until we hire a replacement, could your staff perform the quarterly tests of our controls over revenue and purchasing that her department used to do, and report the results to me?",
          "**Bond offering.** Provide the comfort letter that the underwriters of our planned $200 million bond offering will ask for in June.",
          "**Tax strategy.** Your tax group mentioned a structure for our foreign royalties that could lower our effective tax rate by four points. We understand the IRS has designated it a listed transaction. Could you plan it for us and give us an opinion supporting the tax treatment?",
        ),
        p("Priya"),
      ),
      exhibit(
        "rotation",
        "Engagement Team Rotation Schedule",
        p("**Ostrander Kell LLP**\n**Halbrook Therapeutics Inc.: partners on the engagement**"),
        table(
          ["Partner", "Role on the Halbrook audit", "Halbrook audits served in that role"],
          [
            ["Marisa Okafor", "Lead engagement partner", "Year 2, Year 3, Year 4"],
            ["Thomas Breck", "Engagement quality reviewer", "Year 1, Year 2, Year 3, Year 4"],
            [
              "Leah Jun",
              "Partner in charge of the audit of Halbrook Biologics GmbH, a subsidiary with 30% of consolidated revenue",
              "Year 1, Year 2, Year 3, Year 4",
            ],
            ["Owen Strand", "Tax partner consulted on the income tax provision", "Year 3, Year 4"],
          ],
          { widths: [140, null, 220] },
        ),
        p(
          "No partner served on the Halbrook engagement in any other role before the years shown. Halbrook's fiscal year ends December 31, and Ostrander Kell has audited Halbrook since Year 1.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm, Ostrander Kell LLP, audits the financial statements and internal control over financial reporting of Halbrook Therapeutics Inc., an issuer whose shares trade on a national securities exchange. The audit of Halbrook's Year 4 financial statements is under way, and Halbrook's chief financial officer has asked the firm for several other services in Year 5.",
      ),
      p(
        "**Part 1.** For each service in column A, which Halbrook requested in the *Email from Chief Financial Officer* exhibit, select in column B whether the firm may provide it under the independence rules of the SEC and the PCAOB, together with what is required or why it is prohibited. " +
          ANY_TIMES,
      ),
      grid("services", [330, 500], [
        [head("Requested service"), head("May the firm provide it?")],
        [
          cell("1. Halbrook's corporate income tax returns"),
          issuerService(
            "Permitted, with audit committee preapproval after the firm describes the service in writing and discusses its effect on independence",
            "Tax compliance is not a prohibited service, so the firm may prepare Halbrook's returns. Under PCAOB Rule 3524, before the audit committee preapproves a tax service, the firm describes in writing the scope of the service and its fee structure, discusses with the committee its potential effects on independence, and documents the discussion. Preapproval alone is not enough.",
          ),
        ],
        [
          cell("2. The CFO's personal income tax return"),
          issuerService(
            "Prohibited: tax services for a person in a financial reporting oversight role",
            "A CFO holds a financial reporting oversight role. Under PCAOB Rule 3523, the firm is not independent if it provides tax services to such a person at the audit client, whoever pays the fee. The exception for people who hold the role only because they are directors does not apply.",
          ),
        ],
        [
          cell("3. New general ledger and consolidation software"),
          issuerService(
            "Prohibited: financial information systems design and implementation",
            "Selecting, configuring, and installing a system that will produce the financial statements is financial information systems design and implementation, which the SEC prohibits because the auditor would later evaluate a system it built. Having Halbrook's IT director manage the project does not help, because safeguards cannot cure a prohibited service.",
          ),
        ],
        [
          cell("4. Pension obligation and cost"),
          issuerService(
            "Prohibited: actuarial services",
            "Computing the pension obligation and cost that Halbrook will record is an actuarial service, prohibited for an issuer audit client because the auditor would audit its own estimate. Under the AICPA Code a nonissuer's auditor could ordinarily perform this valuation if management oversaw it, which makes Permitted the tempting answer.",
          ),
        ],
        [
          cell("5. Quarterly tests of revenue and purchasing controls"),
          issuerService(
            "Prohibited: internal audit outsourcing",
            "Performing the client's internal audit testing of its internal accounting controls is internal audit outsourcing, which the SEC prohibits: the auditor would rely on its own work and act as part of management's monitoring. That the work is temporary and reported to the CFO does not make it permissible.",
          ),
        ],
        [
          cell("6. Comfort letter for the bond offering"),
          issuerService(
            "Permitted, with audit committee preapproval",
            "SOX names comfort letters for securities offerings among the auditing services, and they are not on the list of prohibited services. Like every audit and permitted nonaudit service for an issuer, the letter needs the audit committee's preapproval. It is not a tax service, so Rule 3524's written description and discussion do not apply.",
          ),
        ],
        [
          cell("7. Planning and opinion on the royalty structure"),
          issuerService(
            "Prohibited: an aggressive tax position transaction",
            "A listed transaction is an aggressive tax position transaction. Under PCAOB Rule 3522, a firm that markets, plans, or opines in favor of the tax treatment of such a transaction for its audit client is not independent, and audit committee preapproval cannot change that. Tax planning in general is permitted, which is why this one is easy to miss.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each partner in column A, select in column B the last fiscal year whose audit the partner may serve on in the role shown in the *Engagement Team Rotation Schedule* exhibit, assuming the partner stays in that role without a break. " +
          ANY_TIMES,
      ),
      grid("rotation", [470, 345], [
        [head("Partner and role"), head("Last year's audit in that role")],
        [
          cell("Marisa Okafor, lead engagement partner"),
          lastYear(
            "Year 6",
            "The lead engagement partner may serve no more than five consecutive years, then takes a five-year time-out. Marisa began with the Year 2 audit, so Years 2, 3, 4, 5 and 6 are her five years, and Year 6 is her last.",
          ),
        ],
        [
          cell("Thomas Breck, engagement quality reviewer"),
          lastYear(
            "Year 5",
            "The engagement quality reviewer (the rule's concurring partner) has the same limit as the lead partner: five consecutive years, then five years off. Years 1 through 5 are Thomas's five, so Year 5 is his last. Applying the seven-year limit for other audit partners would wrongly give Year 7.",
          ),
        ],
        [
          cell("Leah Jun, partner in charge of the subsidiary audit"),
          lastYear(
            "Year 7",
            "A partner in charge of the audit of a subsidiary with 30% of consolidated revenue is an audit partner with significant responsibility for the engagement. Such partners may serve seven consecutive years, then take a two-year time-out. Years 1 through 7 are Leah's seven, so Year 7 is her last.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00003 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00003",
    title: "Engagement letter for a nonissuer audit: review of a draft",
    blueprint: "I-D-2",
    skill: "Application",
    reference: "/aud/ethics-professional-responsibilities-and-general-principles/engagement-acceptance-and-terms",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "notes",
        "Engagement Acceptance Notes",
        p("**Marlowe Cabinetry Inc.**\n**Engagement acceptance and planning notes**"),
        p("Prepared by Gloria Vance, engagement partner, October 28, Year 2."),
        table(
          ["Matter", "Notes"],
          [
            [
              "Entity",
              "Privately held manufacturer of kitchen cabinets with 210 employees (nonissuer). Fiscal year ends December 31.",
            ],
            [
              "Reason for the audit",
              "First-year audit. Marlowe's revolving credit agreement requires audited financial statements prepared in accordance with accounting principles generally accepted in the United States of America (U.S. GAAP). The agreement comes up for renewal in May, Year 3, and the audited statements are due to the bank by April 30, Year 3.",
            ],
            [
              "Governance",
              "A three-member board of directors, two of them independent, oversees financial reporting. Anita Marlowe is CEO and board chair; Daniel Reyes is CFO.",
            ],
            [
              "Predecessor auditor",
              "With Marlowe's permission, inquiries of Fenn & Coyle LLP were completed on October 20, Year 2. Nothing in the replies bears on acceptance. Fenn & Coyle will let us review its Year 1 working papers.",
            ],
            [
              "Fees",
              "Agreed with the CFO on October 27: a fixed fee of $68,000, billed 40% when fieldwork begins and 60% when the report is delivered.",
            ],
            [
              "Timing",
              "Interim work December 7-18, Year 2; year-end fieldwork January 25 to February 19, Year 3.",
            ],
            ["Other services", "None. Another firm prepares Marlowe's income tax returns."],
          ],
          { widths: [170, null] },
        ),
      ),
      exhibit(
        "cfo-email",
        "Email from CFO",
        fields(
          ["From:", "Daniel Reyes, CFO, Marlowe Cabinetry Inc."],
          ["To:", "Gloria Vance, Pruett & Vance LLP"],
          ["Date:", "October 30, Year 2"],
          ["Subject:", "Engagement letter"],
        ),
        p("Gloria, thanks for the outline of the engagement letter. Three requests before you finalize it:"),
        ol(
          "The bank's loan officer asked whether your firm could also give the bank a letter saying that your audit found no significant deficiencies in our internal control. Can that go in the engagement letter?",
          "Please state in the letter that your opinion will be unmodified. The bank will not accept anything else, and we have never had a problem with our numbers.",
          "Our board chair suggested tying your fee to the renewal: 1% of the credit line if the bank renews it. That would save us cash if the renewal falls through. If you would rather keep the fixed fee we discussed, that is fine too.",
        ),
        p("Dan"),
      ),
    ],
    body: [
      p(
        "Your firm, Pruett & Vance LLP, has accepted an engagement to audit the financial statements of Marlowe Cabinetry Inc., a nonissuer, for the year ending December 31, Year 2. A staff accountant has drafted the engagement letter below from the partner's notes and the CFO's email. You have been asked to review it against the requirements of GAAS and the AICPA Code of Professional Conduct before the partner signs it.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "letter",
        rfields(
          ["To:", "Board of Directors and Anita Marlowe, Chief Executive Officer, Marlowe Cabinetry Inc."],
          ["From:", "Pruett & Vance LLP"],
          ["Date:", "November 3, Year 2"],
          ["Subject:", "Audit engagement for the year ending December 31, Year 2 (DRAFT)"],
        ),
        rp(
          "You have asked us to audit the financial statements of Marlowe Cabinetry Inc., which comprise the balance sheet as of December 31, Year 2, the related statements of income, changes in stockholders' equity, and cash flows for the year then ended, and the related notes. This letter confirms our acceptance of the engagement and sets out our understanding of its terms.",
        ),
        rp(
          "**Objective and scope.** ",
          segment(
            "objective",
            "The objective of our audit is to obtain absolute assurance that the financial statements are free of misstatement, and to issue a report that includes our opinion.",
            [
              "The objectives of our audit are to obtain reasonable assurance about whether the financial statements as a whole are free from material misstatement, whether due to fraud or error, and to issue an auditor's report that includes our opinion.",
              "The objective of our audit is to obtain limited assurance that no material modifications need to be made to the financial statements, and to issue a report that includes our conclusion.",
              "The objective of our audit is to detect every error and fraud in the accounting records, and to issue a report that lists those we find.",
            ],
            "The objectives of our audit are to obtain reasonable assurance about whether the financial statements as a whole are free from material misstatement, whether due to fraud or error, and to issue an auditor's report that includes our opinion.",
            "An audit gives reasonable assurance, a high but not absolute level, about whether the statements as a whole are free from material misstatement, whether due to fraud or error, and the letter must state that objective and scope. Limited assurance describes a review, and no audit can detect every error or fraud.",
          ),
        ),
        rp(
          "**Our responsibilities.** ",
          segment(
            "standards",
            "We will conduct our audit in accordance with the auditing standards of the Public Company Accounting Oversight Board.",
            [
              "We will conduct our audit in accordance with auditing standards generally accepted in the United States of America (GAAS).",
              "We will conduct our audit in accordance with Statements on Standards for Accounting and Review Services.",
              "We will conduct our audit in accordance with Government Auditing Standards issued by the Comptroller General of the United States.",
            ],
            "We will conduct our audit in accordance with auditing standards generally accepted in the United States of America (GAAS).",
            "Marlowe is a nonissuer, so its audit is conducted under GAAS, the AICPA's auditing standards; the PCAOB's standards govern audits of issuers. SSARS apply to reviews, compilations, and preparation engagements, and nothing in the notes calls for Government Auditing Standards.",
          ),
          " ",
          segment(
            "limitations",
            "Because of the inherent limitations of an audit, together with the inherent limitations of internal control, an unavoidable risk exists that some material misstatements may not be detected, even though the audit is properly planned and performed in accordance with GAAS.",
            [
              "Because we will examine every transaction recorded during the year, no risk exists that a material misstatement will go undetected.",
              "Because an audit is designed to detect fraud, any material misstatement due to fraud will be detected, although some misstatements due to error may not be.",
            ],
            "original",
            "The letter must describe the inherent limitations of an audit and of internal control, and the unavoidable risk that some material misstatements may not be detected even in a properly planned and performed audit. The passage says exactly that. An audit works on a test basis, and fraud is often concealed, so neither alternative is true.",
          ),
          " ",
          segment(
            "internal-control",
            "As part of the audit, we will test and express an opinion on the effectiveness of Marlowe's internal control over financial reporting.",
            [
              "In making our risk assessments, we consider internal control relevant to the preparation of the financial statements in order to design audit procedures that are appropriate in the circumstances, but not for the purpose of expressing an opinion on the effectiveness of Marlowe's internal control.",
              "Because internal control is management's responsibility, we will not obtain any understanding of Marlowe's internal control.",
              "As part of the audit, we will design and maintain Marlowe's internal control over financial reporting.",
            ],
            "In making our risk assessments, we consider internal control relevant to the preparation of the financial statements in order to design audit procedures that are appropriate in the circumstances, but not for the purpose of expressing an opinion on the effectiveness of Marlowe's internal control.",
            "In a financial statement audit, the auditor obtains an understanding of internal control to design its procedures, not to give an opinion on control effectiveness, and Marlowe has not engaged the firm to audit its internal control. The understanding is required in every audit, and designing and maintaining controls is management's job.",
          ),
        ),
        rp(
          "**Management's responsibilities.** ",
          segment(
            "management",
            "Management is responsible for the preparation and fair presentation of the financial statements in accordance with U.S. GAAP, and for the design, implementation, and maintenance of internal control relevant to the preparation and fair presentation of financial statements that are free from material misstatement, whether due to fraud or error.",
            [
              "Our firm is responsible for the preparation and fair presentation of the financial statements in accordance with U.S. GAAP, and management is responsible for internal control.",
              "Management is responsible for the preparation and fair presentation of the financial statements in accordance with GAAS, and our firm is responsible for internal control.",
            ],
            "original",
            "Management's acknowledgment of its responsibility for the statements under the applicable framework (U.S. GAAP, per the notes) and for internal control is a precondition for an audit and a required part of the letter. The passage states it correctly. GAAS are auditing standards, not a financial reporting framework.",
          ),
          " ",
          segment(
            "access",
            "Management will give us access to the records that management considers relevant to the audit.",
            [
              "Management will give us access to all information of which it is aware that is relevant to the preparation and fair presentation of the financial statements, any additional information we request, and unrestricted access to persons within Marlowe from whom we determine it necessary to obtain audit evidence.",
              "Management will give us access to the general ledger and to any employee the CFO designates.",
              "Management will give us access to all records except those the board considers confidential.",
            ],
            "Management will give us access to all information of which it is aware that is relevant to the preparation and fair presentation of the financial statements, any additional information we request, and unrestricted access to persons within Marlowe from whom we determine it necessary to obtain audit evidence.",
            "Management must agree to provide all relevant information of which it is aware, any additional information the auditor requests, and unrestricted access to people within the entity. Letting management decide what is relevant, or limiting access to certain records or people, would limit the scope of the audit.",
          ),
          " ",
          segment(
            "representations",
            "At the conclusion of the audit, we will request certain written representations from management about the financial statements and related matters.",
            [
              "We will request written representations from management only if we propose adjustments to the financial statements.",
              "Management's written representations will take the place of the audit procedures we would otherwise perform on its estimates.",
            ],
            "original",
            "As part of the terms of the engagement, management agrees to provide written representations at the end of the audit, so the passage is correct. Written representations are required in every audit, and they support other evidence rather than replace it.",
          ),
        ),
        rp(
          "**Reporting.** ",
          segment(
            "bank-letter",
            "At the bank's request, we will also issue a letter to the bank stating that our audit identified no significant deficiencies in Marlowe's internal control.",
            [
              "At the bank's request, we will also issue a letter to the bank stating that Marlowe's internal control is effective.",
              "At the bank's request, we will also issue a letter to the bank stating that our audit identified no significant deficiencies, provided that none come to our attention.",
            ],
            "delete",
            "An auditor may not issue a written communication stating that no significant deficiencies were identified, because the audit is not designed to find them all and the statement could be read as assurance on internal control. Both alternatives give the same kind of assurance, and the audit does not support an opinion on control effectiveness, so the sentence should be removed.",
          ),
          " ",
          segment(
            "report",
            "We will issue an unmodified opinion on the financial statements, and our opinion will not be modified under any circumstances.",
            [
              "We expect to issue a written report upon completion of our audit. Circumstances may arise in which our report may differ from its expected form and content based on the results of our audit.",
              "We will issue an unmodified opinion unless management asks us to issue a qualified opinion instead.",
              "If we cannot issue an unmodified opinion, we will issue a review report instead, so that the bank receives a report on time.",
            ],
            "We expect to issue a written report upon completion of our audit. Circumstances may arise in which our report may differ from its expected form and content based on the results of our audit.",
            "The letter refers to the expected form and content of the report and states that circumstances may arise in which the report differs from it. The firm cannot promise an unmodified opinion before doing the audit, and the opinion depends on the evidence, not on management's wishes. Switching to a review to avoid a modified opinion would not be a reasonable justification for changing the engagement.",
          ),
        ),
        rp(
          "**Fees and timing.** ",
          segment(
            "fee",
            "Our fee for the audit will be 1% of the credit line that the bank renews on the basis of the audited financial statements, payable at renewal.",
            [
              "Our fee for the audit will be $68,000, billed 40% when fieldwork begins and 60% when the report is delivered.",
              "Our fee for the audit will be $68,000, payable only if our report contains an unmodified opinion.",
              "Our fee for the audit will be 1% of the renewed credit line, but no more than $68,000.",
            ],
            "Our fee for the audit will be $68,000, billed 40% when fieldwork begins and 60% when the report is delivered.",
            "The AICPA Code prohibits contingent fees from a client for whom the firm performs an audit. A fee that depends on the bank renewing, even with a cap, or on the opinion being unmodified, is contingent. The letter should state the fixed fee of $68,000 and the billing terms agreed with the CFO on October 27.",
          ),
          " Interim work is scheduled for December 7-18, Year 2, and year-end fieldwork for January 25 to February 19, Year 3, so that the audited statements can be delivered to the bank by April 30, Year 3.",
        ),
        rp(
          "Please sign and return a copy of this letter to indicate that it reflects your understanding of, and agreement with, the arrangements for our audit, including our respective responsibilities.",
        ),
        rp("Pruett & Vance LLP\nAcknowledged and agreed on behalf of Marlowe Cabinetry Inc.: Daniel Reyes, Chief Financial Officer"),
      ),
    ],
  },

  /* ---- TBS-AUD-00004 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00004",
    title: "Terms of the audit engagement: a new client's letter, a recurring audit and a request to change",
    blueprint: "I-D-2",
    skill: "Application",
    reference: "/aud/ethics-professional-responsibilities-and-general-principles/engagement-acceptance-and-terms",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "predecessor",
        "Reply from Predecessor Auditor",
        fields(
          ["From:", "Corbin Tate CPAs"],
          ["To:", "Joan Hartigan, Hartigan & Lowe LLP"],
          ["Date:", "October 21, Year 3"],
          ["Subject:", "Your inquiries about Sablewood Outdoor Gear Inc."],
        ),
        p("Sablewood's management has authorized us to respond fully to your inquiries. Our replies follow."),
        ol(
          "**Integrity of management.** Nothing came to our attention in our audits of the Year 1 and Year 2 financial statements that caused us to question the integrity of management.",
          "**Fraud and noncompliance.** We identified no fraud or suspected fraud and no noncompliance with laws and regulations, and we made no communications about such matters to the board of directors.",
          "**Disagreements.** We had no disagreements with management about accounting principles, auditing procedures, or other significant matters.",
          "**Internal control.** For Year 2, we communicated one significant deficiency, in the review of dealer credit memos.",
          "**Reason for the change.** Our understanding is that Sablewood objected to our proposed Year 3 fee, which rose 30% because of additional work on dealer returns.",
        ),
        p(
          "Once you have accepted the engagement and Sablewood has authorized it, we will let you review our Year 2 audit documentation, after Sablewood signs our consent and acknowledgment letter.",
        ),
      ),
      exhibit(
        "draft-letter",
        "Draft Engagement Letter",
        p("**Hartigan & Lowe LLP**\n**Draft audit engagement letter: summary of paragraphs**"),
        p(
          "Sent to Dana Whitlow, chief financial officer of Sablewood Outdoor Gear Inc., on October 30, Year 3. Addressed to the board of directors and to Mark Sable, chief executive officer.",
        ),
        ol(
          "**Objective and scope.** We will audit Sablewood's financial statements as of and for the year ending December 31, Year 3, prepared in accordance with accounting principles generally accepted in the United States of America (U.S. GAAP). The objectives of our audit are to obtain reasonable assurance about whether the financial statements as a whole are free from material misstatement, whether due to fraud or error, and to issue an auditor's report that includes our opinion.",
          "**Our responsibilities.** We will conduct the audit in accordance with auditing standards generally accepted in the United States of America (GAAS), exercise professional judgment and maintain professional skepticism throughout, and communicate to you any significant deficiencies and material weaknesses in internal control that we identify.",
          "**Management's responsibilities.** Management acknowledges and understands that it is responsible for the preparation and fair presentation of the financial statements in accordance with U.S. GAAP; for the design, implementation, and maintenance of internal control relevant to the preparation and fair presentation of financial statements that are free from material misstatement, whether due to fraud or error; and for giving us access to all relevant information, additional information we request, and unrestricted access to persons within Sablewood. Management will provide written representations at the end of the audit.",
          "**Inherent limitations.** Because of the inherent limitations of an audit, together with the inherent limitations of internal control, an unavoidable risk exists that some material misstatements may not be detected, even though the audit is properly planned and performed in accordance with GAAS.",
          "**Reporting.** We expect to issue a written report on the financial statements. Circumstances may arise in which our report may differ from its expected form and content based on the results of our audit.",
          "**Predecessor auditor.** Sablewood will authorize Corbin Tate CPAs to let us review its audit documentation for Year 2 and will sign the consent and acknowledgment letter that Corbin Tate requests.",
          "**Timing and fees.** Interim work November 16-25, Year 3; year-end fieldwork February 1-26, Year 4; report by March 31, Year 4. A fixed fee of $74,000, billed in three equal parts: at the start of interim work, at the start of year-end fieldwork and on delivery of the report.",
          "**Agreement.** Please sign and return a copy of this letter to show that it reflects your understanding of, and agreement with, the arrangements for our audit, including our respective responsibilities.",
        ),
      ),
      exhibit(
        "cfo-email",
        "Email from CFO",
        fields(
          ["From:", "Dana Whitlow, CFO, Sablewood Outdoor Gear Inc."],
          ["To:", "Joan Hartigan, Hartigan & Lowe LLP"],
          ["Date:", "November 3, Year 3"],
          ["Subject:", "Draft engagement letter"],
        ),
        p("Joan, Mark and I have been through the draft. Four requests before we sign:"),
        ol(
          "**Paragraph 1.** Please delete the words naming U.S. GAAP. Our bank has said it may accept statements on the income tax basis from Year 4 on, and we would rather not sign a new letter if we switch.",
          "**Paragraph 3.** Please take out the words about internal control. Mark and I will not sign anything that makes management responsible for internal control: in our view, and the board's, controls are what we pay auditors to look at. We told you this at our meeting on November 1, and our answer has not changed.",
          "**Paragraph 4.** Please delete it. Our bank may read it as your firm hedging before the audit has even started.",
          "**Paragraph 6.** Please delete it. Whatever you arrange with Corbin Tate is between the two firms, and we will sign their consent letter whenever they send it.",
        ),
        p("The timing and the fee in paragraph 7 are fine. We would like to sign by November 10.\nDana"),
      ),
    ],
    body: [
      p(
        "In October, Year 3, your firm, Hartigan & Lowe LLP, was asked to audit the financial statements of Sablewood Outdoor Gear Inc., a nonissuer, for the year ending December 31, Year 3, replacing Corbin Tate CPAs. Sablewood is privately held, designs camping equipment that it sells through 40 retail dealers and its website, and has a $9 million line of credit. Its bank requires annual financial statements audited under GAAS and prepared in accordance with U.S. GAAP; no law or regulation requires Sablewood to be audited.",
      ),
      p(
        "You are the senior on the engagement, and the partner, Joan Hartigan, has asked you to help with the terms of the engagement, from acceptance through the Year 4 audit.",
      ),
      p(
        "**Part 1.** For each step in column A, select in column B whether the firm is required to take it before accepting the engagement, is permitted to take it, or is not permitted to take it. " +
          ANY_TIMES,
      ),
      grid("predecessor-steps", [500, 330], [
        [head("Step"), head("Requirement")],
        [
          cell(
            "Ask Corbin Tate about identified or suspected fraud, and noncompliance with laws and regulations, that came to its attention in its audits",
          ),
          predecessorStep(
            "Required before the firm accepts the engagement",
            "Before accepting an initial audit, the successor asks management to authorize the predecessor to respond fully, then makes inquiries that bear on the acceptance decision. Since SAS 147, these expressly include identified or suspected fraud and noncompliance with laws and regulations that came to the predecessor's attention, and the successor documents the inquiries and the replies.",
          ),
        ],
        [
          cell("Review Corbin Tate's Year 2 audit documentation on inventory and receivables to plan the work on opening balances"),
          predecessorStep(
            "Permitted after acceptance, with Sablewood's authorization",
            "Reviewing the predecessor's documentation is one way to obtain evidence about opening balances, not a requirement, and it is not part of the acceptance decision. It comes after acceptance and needs the client's authorization, because the predecessor may not share confidential client information without it, as Corbin Tate's reply says.",
          ),
        ],
        [
          cell("State in the report on the Year 3 statements that the firm's opinion on the opening balances relies in part on Corbin Tate's audit"),
          predecessorStep(
            "Not permitted",
            "What the successor learns from the predecessor may shape its own procedures on opening balances, but the conclusions are its own. Its report may not refer to the predecessor's report or work as a basis, in part, for its own opinion.",
          ),
        ],
      ]),
      p(
        "**Part 2.** The CFO returned the firm's draft engagement letter with the requests in the CFO's email. For each request in column A, select in column B how the firm should respond. " +
          ANY_TIMES,
      ),
      grid("letter", [360, 470], [
        [head("Request"), head("Firm's response")],
        [
          cell("Item 1: delete the words naming U.S. GAAP from paragraph 1"),
          letterResponse(
            "Keep the item: GAAS require the letter to include it",
            "The written terms must identify the applicable financial reporting framework. Sablewood will prepare its Year 3 statements under U.S. GAAP, an acceptable framework, so the precondition is met and the letter names it. If Sablewood later switches to the income tax basis, the terms are revised then; leaving the framework out now is not an option.",
          ),
        ],
        [
          cell("Item 2: take out the words about internal control in paragraph 3"),
          letterResponse(
            "Decline unless management relents: a precondition is missing",
            "Management's acknowledgment of its responsibility for internal control relevant to the financial statements, along with its responsibility for the statements and for giving the auditor access, is a precondition for an audit. The CFO says management will not give it and that its answer has not changed, so unless management relents, the firm should not accept the engagement: no law or regulation requires Sablewood's audit. Keeping the words in a letter that management will not sign solves nothing.",
          ),
        ],
        [
          cell("Item 3: delete paragraph 4"),
          letterResponse(
            "Keep the item: GAAS require the letter to include it",
            "The letter must state that, because of the inherent limitations of an audit and of internal control, an unavoidable risk exists that some material misstatements may not be detected, even in an audit properly planned and performed under GAAS. How the bank might read it is no reason to drop a required term. The CFO is asking, not refusing, so the firm explains the requirement and keeps the paragraph.",
          ),
        ],
        [
          cell("Item 4: delete paragraph 6"),
          letterResponse(
            "Make the change: GAAS do not require the item in the letter",
            "Arrangements with the predecessor auditor in an initial audit are among the matters a letter may include when relevant, not among the terms GAAS require. The firm can still ask Sablewood to authorize the review of Corbin Tate's documentation, which the CFO says Sablewood will do, without the paragraph. The bank has no say in the terms between the firm and Sablewood.",
          ),
        ],
      ]),
      p(
        "**Part 3.** The engagement letter was signed on November 12, Year 3, and the firm reported on the Year 3 financial statements on March 18, Year 4. In October, Year 4, the firm is planning the Year 4 audit. Consider each development in column A on its own, as if it were the only change since the Year 3 audit, and select in column B what the firm should do about the terms of the Year 4 engagement. " +
          ANY_TIMES,
      ),
      grid("recurring", [430, 400], [
        [head("Development"), head("Terms of the Year 4 engagement")],
        [
          cell(
            "Sablewood's bank has agreed that the Year 4 financial statements may be prepared on the income tax basis instead of U.S. GAAP, and management has decided to make the change.",
          ),
          recurringTerms(
            "Revise the terms and document them in a new written agreement",
            "The written terms must identify the applicable financial reporting framework, and audited statements on the income tax basis, a special purpose framework, call for a different form of report. When management adopts another framework, the agreed terms have changed, so the firm and Sablewood agree on and document new terms. A reminder of the Year 3 terms would describe the wrong framework and report.",
          ),
        ],
        [
          cell(
            "Revenue grew 5% in Year 4. Sablewood's owners, management, board, financial reporting framework, and bank requirements are the same as in Year 3.",
          ),
          recurringTerms(
            "Keep the terms; remind management of them and document it",
            "Nothing that might call for revised terms has happened: no change in ownership, senior management, the framework, or reporting requirements, and 5% growth is not a significant change in the size of the business. On a recurring audit whose terms need not be revised, AU-C 210 still requires the auditor to remind management of the terms, in writing or orally, and to document the reminder.",
          ),
        ],
        [
          cell(
            "An amendment to the credit agreement requires Sablewood to give the bank, with the Year 4 audited statements, a separate report from the auditor on whether anything came to its attention indicating noncompliance with the agreement's financial covenants.",
          ),
          recurringTerms(
            "Revise the terms and document them in a new written agreement",
            "The terms must refer to the expected form and content of every report the auditor will issue. The covenant compliance report is a new report, required by a change in Sablewood's reporting requirements, so the terms are revised to cover it. The bank uses the reports but is not a party to the engagement, so its signature is not what is needed.",
          ),
        ],
      ]),
      p(
        "**Part 4.** In February, Year 5, during year-end fieldwork on the Year 4 audit, Sablewood's CEO asks the firm to change the engagement to a review of the Year 4 financial statements. Consider each set of circumstances in column A on its own, and select in column B how the firm should respond. " +
          ANY_TIMES,
      ),
      grid("change", [400, 430], [
        [head("Circumstances of the request"), head("Firm's response")],
        [
          cell(
            "In January, Year 5, the bank amended the credit agreement to accept reviewed rather than audited statements for Year 4 and later years. The CEO wants to save fees. The team has found no problems so far.",
          ),
          changeResponse(
            "Agree; document the new terms in writing; the review report does not mention the audit",
            "A change in circumstances that affects the need for the service, here the bank's decision to accept reviewed statements, is a reasonable justification for the change, and nothing suggests that the request is meant to avoid an unfavorable result. The firm and Sablewood agree on and document the new terms, and the review report refers neither to the original audit engagement nor to procedures performed in it.",
          ),
        ],
        [
          cell(
            "Dealers have not replied to confirmation requests for 60% of year-end receivables, and the CEO will not let the team examine the dealers' January, Year 5, remittances. The credit agreement still requires audited statements, and the CEO wants the bank to receive a report without a modified opinion.",
          ),
          changeResponse(
            "Refuse; if Sablewood will not let the audit continue, withdraw and inform the board",
            "A request to change the engagement to avoid a qualified opinion or a disclaimer, after the auditor could not obtain evidence about receivables, is not reasonably justified, and the bank still needs an audit. If Sablewood will not let the audit continue, the firm withdraws where law or regulation allows, communicates the circumstances to those charged with governance (Sablewood's board), and determines whether it has any obligation to report them to others. A review conclusion modified for receivables would still rest on an unjustified change.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00005 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00005",
    title: "Communicating with those charged with governance: required matters",
    blueprint: "I-F-2",
    skill: "Application",
    reference: "/aud/ethics-professional-responsibilities-and-general-principles/communication-with-management-and-governance",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "status",
        "Audit Status Notes",
        p("**Tamsin Hollow Foods Inc.**\n**Audit status notes for the audit committee meetings, Year 2 audit**"),
        p(
          "Prepared by the engagement manager. The audit committee (three independent directors) will meet with us on September 16, Year 2, for planning, and on March 18, Year 3, at the close of the audit. Management consists of the CEO, the CFO, and the controller.",
        ),
        p("**Planning**"),
        ul(
          "We have identified improper revenue recognition as a significant risk. We plan to test sales recorded in the last two weeks of the year against delivery records and to analyze daily sales by store.",
          "We will make unannounced test counts of inventory at the Elm Street, Harbor, Mill Road, and Westgate stores (4 of the 22 stores) on December 31, Year 2.",
          "The engagement letter, signed by the CFO, describes our responsibilities under GAAS and the reasonable assurance an audit provides. The audit committee has not seen it.",
        ),
        p("**Findings from interim and year-end work**"),
        table(
          ["Matter", "Facts", "Classification by the engagement partner"],
          [
            [
              "Journal entries",
              "Manual journal entries that the controller prepares are posted without review or approval by anyone else.",
              "Significant deficiency",
            ],
            [
              "Sales cutoff",
              "From January to October, the distribution center's system recorded sales to wholesale customers when orders were placed rather than when goods were delivered. Management corrected the setting in November, and our December tests found no exceptions.",
              "Material weakness",
            ],
            [
              "Bank reconciliations",
              "The reconciliations of two small bank accounts were not initialed by the reviewer in March and April. They were otherwise complete and accurate.",
              "Deficiency that is not significant but merits management's attention",
            ],
            [
              "Shrink reserve",
              "The CFO and the engagement team disagreed about the reserve for inventory shrinkage. After two meetings, the CFO recorded the $180,000 increase the team proposed.",
              "Not a control deficiency",
            ],
            [
              "Theft",
              "A stock clerk at the Elm Street store took $2,400 of merchandise over three months. The store manager found the loss in a cycle count, and the clerk was dismissed. No member of management was involved, and the amount is not material.",
              "Not a control deficiency",
            ],
          ],
          { widths: [130, null, 190] },
        ),
      ),
      exhibit(
        "chair-email",
        "Email from Audit Committee Chair",
        fields(
          ["From:", "Rosalind Achebe, Chair, Audit Committee, Tamsin Hollow Foods Inc."],
          ["To:", "Engagement partner"],
          ["Date:", "September 2, Year 2"],
          ["Subject:", "Two requests"],
        ),
        p(
          "First, at the September meeting, could you tell us which stores you will count on December 31? Our store managers would like time to prepare.",
        ),
        p(
          "Second, our lender has asked for a letter from you, after the audit, stating that you found no significant deficiencies in the controls over purchasing. Your team has not mentioned any problems there, so I assume that will be easy.",
        ),
        p("Rosalind"),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Tamsin Hollow Foods Inc., a nonissuer that operates 22 specialty grocery stores, for the year ended December 31, Year 2. The board's audit committee is the body charged with governance, and none of its members is part of management. The audit senior is preparing the materials for the audit committee meetings and has listed the matters in column A below.",
      ),
      p(
        "Using the information in the exhibits above, select in column B how GAAS (AU-C 260, AU-C 265, and AU-C 240) calls for each matter to be handled. " +
          ANY_TIMES,
      ),
      grid("communications", [380, 450], [
        [head("Matter"), head("How it should be handled")],
        [
          cell("How the team plans to respond to the significant risk of improper revenue recognition"),
          governanceCommunication(
            "Communicate to those charged with governance, orally or in writing",
            "An overview of the planned scope and timing of the audit, including how the auditor plans to address significant risks, is a required communication to those charged with governance. It may be oral or written, as long as it stays general enough not to undermine the procedures.",
          ),
        ],
        [
          cell("The four stores at which the team will make unannounced test counts on December 31"),
          governanceCommunication(
            "Leave it out, so that audit procedures do not become predictable",
            "Describing the nature and timing of detailed procedures, such as which stores get surprise counts, could make them predictable and less effective. The chair's request to warn store managers shows why: the counts would no longer be unannounced.",
          ),
        ],
        [
          cell("The auditor's responsibilities under GAAS, including the reasonable assurance an audit provides"),
          governanceCommunication(
            "Communicate to those charged with governance, orally or in writing",
            "The auditor communicates its responsibilities for the audit, including that it provides reasonable, not absolute, assurance and does not relieve management or those charged with governance of theirs. Giving the committee a copy of the engagement letter is a common way to do it. The committee has not seen the letter, so the communication is still needed.",
          ),
        ],
        [
          cell("The lack of review of the controller's manual journal entries"),
          governanceCommunication(
            "Communicate to those charged with governance in writing",
            "AU-C 265 requires significant deficiencies and material weaknesses identified in the audit to be communicated in writing to those charged with governance, best by the report release date and no later than 60 days after it. An oral mention at the meeting is not enough.",
          ),
        ],
        [
          cell("The sales cutoff problem that management corrected in November"),
          governanceCommunication(
            "Communicate to those charged with governance in writing",
            "The written communication covers significant deficiencies and material weaknesses identified during the audit, including those remediated during the audit. Fixing the setting in November does not change what was wrong for ten months.",
          ),
        ],
        [
          cell("The disagreement with the CFO over the shrink reserve"),
          governanceCommunication(
            "Communicate to those charged with governance, orally or in writing",
            "Disagreements with management about accounting matters are significant findings communicated to those charged with governance whether or not they were resolved. A disagreement resolved in the auditor's favor still tells the committee how management approaches its reporting. Writing is required only if oral communication would not be adequate.",
          ),
        ],
        [
          cell("The chair's request for a letter on the controls over purchasing"),
          governanceCommunication(
            "Do not provide it; the standards prohibit such a written communication",
            "AU-C 265 prohibits a written communication stating that no significant deficiencies were identified, because the audit was not designed to find them all and readers could take the letter as assurance on internal control. That the team has found no problems in purchasing does not change this.",
          ),
        ],
        [
          cell("The theft by the stock clerk at the Elm Street store"),
          governanceCommunication(
            "Communicate to management; communication to those charged with governance is not required",
            "When the auditor identifies fraud, it tells the appropriate level of management on a timely basis, even if the amount is small. It must tell those charged with governance when the fraud involves management, employees with significant roles in internal control, or others and causes a material misstatement. An immaterial theft by a stock clerk is none of these.",
          ),
        ],
        [
          cell("The bank reconciliations that were not initialed in March and April"),
          governanceCommunication(
            "Communicate to management; communication to those charged with governance is not required",
            "Deficiencies that are not significant deficiencies or material weaknesses but merit management's attention are communicated to management, orally or in writing. AU-C 265 does not require them to be communicated to those charged with governance.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00006 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00006",
    title: "Audit documentation: assembly, retention, and changes to the file",
    blueprint: "I-E",
    skill: "Application",
    reference: "/aud/ethics-professional-responsibilities-and-general-principles/engagement-documentation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "summary",
        "Engagement Summary",
        p("**Brightwater & Associates LLP**\n**Year 2 audits: report dates**"),
        table(
          ["Client", "Entity type", "Fiscal year end", "Report date", "Report release date"],
          [
            [
              "Ellery Marine Supply Inc.",
              "Nonissuer, audited under GAAS",
              "December 31, Year 2",
              "March 2, Year 3",
              "March 9, Year 3",
            ],
            [
              "Corliss Holdings Inc.",
              "Issuer, audited under PCAOB standards",
              "December 31, Year 2",
              "March 3, Year 3",
              "March 4, Year 3",
            ],
          ],
          { widths: [170, 170, 140, 130, 150] },
        ),
        p("The report release date is the date on which the firm granted the client permission to use its report."),
      ),
      exhibit(
        "manager-email",
        "Email from Engagement Manager",
        fields(
          ["From:", "Engagement manager"],
          ["To:", "Audit senior"],
          ["Date:", "March 10, Year 3"],
          ["Subject:", "Before you finalize the file assembly memo"],
        ),
        ul(
          "Ellery's sales cutoff test was performed, and I discussed and agreed the results with the staff accountant, on February 24, before we dated the report. Only the write-up is left.",
          "For Ellery's purchases, staff examined 40 invoices selected from the year's purchases journal; the selection printout lists each invoice number and date. There were no exceptions.",
          "The PCAOB has told us that its inspection team will look at the Corliss revenue work this summer. Expect questions.",
          "One Corliss revenue working paper refers to a call with the sales vice president that is not documented anywhere. The senior says she remembers the call.",
          "Ellery's CFO asked whether we could keep copies of Ellery's general ledger and journals in our file, so that Ellery could discard its own.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm, Brightwater & Associates LLP, has completed the audits of two clients' financial statements for the year ended December 31, Year 2: Ellery Marine Supply Inc., a nonissuer audited under GAAS, and Corliss Holdings Inc., an issuer audited under the standards of the PCAOB. A staff accountant has drafted the memo below on assembling and keeping the final audit files. Review it against the documentation requirements of AU-C 230 and AS 1215, as amended by AS 1000, and the facts in the exhibits above.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "memo",
        rfields(
          ["To:", "Audit staff, Ellery and Corliss engagements"],
          ["From:", "Staff accountant"],
          ["Date:", "March 10, Year 3"],
          ["Subject:", "Assembling and keeping the Year 2 audit files (DRAFT)"],
        ),
        rp("This memo sets out how we will assemble and keep the final audit files for our two Year 2 audits."),
        rp(
          "**Completion dates.** ",
          segment(
            "ellery-date",
            "The documentation completion date for Ellery is April 23, Year 3, 45 days after the report release date.",
            [
              "The documentation completion date for Ellery is May 8, Year 3, 60 days after the report release date.",
              "The documentation completion date for Ellery is May 1, Year 3, 60 days after the report date.",
              "The documentation completion date for Ellery is March 23, Year 3, 14 days after the report release date.",
            ],
            "The documentation completion date for Ellery is May 8, Year 3, 60 days after the report release date.",
            "For a nonissuer, AU-C 230 sets the documentation completion date no later than 60 days after the report release date, the day the firm let Ellery use the report: March 9 + 60 days = May 8, Year 3. Counting from the March 2 report date gives May 1, and 45 days was the PCAOB's former period, never the AICPA's.",
          ),
          " ",
          segment(
            "corliss-date",
            "The documentation completion date for Corliss is March 18, Year 3, 14 days after the report release date.",
            [
              "The documentation completion date for Corliss is April 18, Year 3, 45 days after the report release date.",
              "The documentation completion date for Corliss is May 3, Year 3, 60 days after the report release date.",
            ],
            "original",
            "Under AS 1215, as amended by AS 1000, the file for an issuer audit must be complete within 14 days after the report release date: March 4 + 14 days = March 18, Year 3. The passage is right. The 45-day period it replaced no longer applies, and 60 days is the nonissuer rule.",
          ),
        ),
        rp(
          "**During assembly.** ",
          segment(
            "drafts",
            "Staff may discard superseded drafts of working papers and of the financial statements, and duplicate copies of documents.",
            [
              "Staff must keep every draft of each working paper and of the financial statements, so that reviewers can see how the file developed.",
              "Staff may discard any working paper that does not support the final conclusions, such as an analysis that pointed to a larger inventory write-down.",
            ],
            "original",
            "The final file need not include superseded drafts of working papers or financial statements, or duplicates, so removing them is proper administrative work during assembly. What may not be removed is information inconsistent with a final conclusion on a significant matter: the file must show how that inconsistency was resolved.",
          ),
          " ",
          segment(
            "cutoff",
            "Ellery's sales cutoff test, which was performed and discussed with the engagement manager on February 24, Year 3, may be written up and added to the file during assembly.",
            [
              "Ellery's sales cutoff test may not be added to the file, because nothing may be added to the file after the report date.",
              "Ellery's sales cutoff test may be added to the file only if it is performed again during assembly and dated March 2, Year 3.",
            ],
            "original",
            "During assembly the team may document evidence that it obtained, discussed, and agreed with the relevant members of the engagement team before the report date. The test was performed and agreed on February 24, before the March 2 report date, so writing it up now is proper. Assembly may not be used for new procedures or new conclusions.",
          ),
        ),
        rp(
          "**Documenting the work.** ",
          segment(
            "invoices",
            "For the test of 40 Ellery purchase invoices, the working paper will state: \"Tested a sample of 40 invoices; no exceptions noted.\"",
            [
              "For the test of 40 Ellery purchase invoices, the working paper will identify each invoice tested by number and date, and record who performed and reviewed the test, the results, and the conclusion.",
              "For the test of 40 Ellery purchase invoices, no working paper is needed, because no exceptions were found.",
              "For the test of 40 Ellery purchase invoices, the working paper will state the total dollar amount tested and the conclusion.",
            ],
            "For the test of 40 Ellery purchase invoices, the working paper will identify each invoice tested by number and date, and record who performed and reviewed the test, the results, and the conclusion.",
            "Documentation records the identifying characteristics of the specific items tested, such as invoice numbers and dates, so that another auditor could find them, along with who performed and reviewed the work and the conclusion reached. A bare statement that 40 invoices were tested would not let an experienced auditor with no connection to the engagement understand what was done.",
          ),
          " ",
          segment(
            "oral",
            "Where the Corliss file does not show that a procedure was performed, the engagement team's oral explanation will be enough to show that it was.",
            [
              "Where the Corliss file does not show that a procedure was performed, the team must demonstrate with persuasive other evidence that it was; oral explanation alone is not enough.",
              "Where the Corliss file does not show that a procedure was performed, the team may add a working paper describing the procedure and date it March 3, Year 3.",
              "Where the Corliss file does not show that a procedure was performed, the procedure is treated as performed once the engagement partner approves the working paper.",
            ],
            "Where the Corliss file does not show that a procedure was performed, the team must demonstrate with persuasive other evidence that it was; oral explanation alone is not enough.",
            "AS 1215 presumes that work not documented was not performed. To overcome that, the auditor must demonstrate with persuasive other evidence that the procedure was performed, and oral explanation alone is not persuasive other evidence. Backdating a new working paper would misrepresent when the work was documented.",
          ),
        ),
        rp(
          "**Retention and later changes.** ",
          segment(
            "retention",
            "Both files must be kept for at least five years from the report release date.",
            [
              "Ellery's file must be kept for at least five years, and Corliss's for at least seven years, from the report release date.",
              "Both files must be kept for at least seven years from the end of the fiscal year audited.",
              "Ellery's file must be kept for at least five years, and Corliss's for at least seven years, from the documentation completion date.",
            ],
            "Ellery's file must be kept for at least five years, and Corliss's for at least seven years, from the report release date.",
            "AU-C 230 requires a nonissuer's audit documentation to be kept for at least five years from the report release date, and AS 1215 requires an issuer's to be kept for seven years from that date. Corliss is an issuer, so five years is too short for its file.",
          ),
          " ",
          segment(
            "inspection",
            "If the PCAOB inspection team asks this summer for a clearer explanation of the Corliss revenue testing, we will replace the revenue working paper with a revised version.",
            [
              "If the PCAOB inspection team asks this summer for a clearer explanation of the Corliss revenue testing, we will add a memo that shows the date it was added, who prepared and reviewed it, and the specific reasons for it, and leave the original working paper in place.",
              "If the PCAOB inspection team asks this summer for a clearer explanation of the Corliss revenue testing, we will revise the original working paper and date the revision March 3, Year 3.",
              "If the PCAOB inspection team asks this summer for a clearer explanation of the Corliss revenue testing, we will answer only orally, because nothing may be added to the file after the documentation completion date.",
            ],
            "If the PCAOB inspection team asks this summer for a clearer explanation of the Corliss revenue testing, we will add a memo that shows the date it was added, who prepared and reviewed it, and the specific reasons for it, and leave the original working paper in place.",
            "After the documentation completion date, nothing may be deleted or discarded, but additions are allowed if they show when they were made, who made and reviewed them, and the specific reasons for them. The original working paper stays in the file, and backdating a revision would misrepresent when it was written.",
          ),
          " ",
          segment(
            "ledger",
            "At the request of Ellery's CFO, we will keep copies of Ellery's general ledger and journals in our file so that Ellery need not keep its own accounting records.",
            [
              "At the request of Ellery's CFO, we will keep Ellery's original general ledger and journals in our file and return them after five years.",
              "At the request of Ellery's CFO, we will keep copies of Ellery's general ledger and journals in our file for seven years in place of Ellery's own records.",
            ],
            "delete",
            "Audit documentation is not a substitute for the entity's accounting records, which remain the client's responsibility. The file may hold copies or abstracts of records that support the audit work, but not in place of the client's books, and holding the originals would not fix that. The sentence does not belong in the memo.",
          ),
        ),
      ),
    ],
  },

  /* ---- TBS-AUD-00007 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00007",
    title: "Planning the audit: overall audit strategy and audit plan",
    blueprint: "II-A-2",
    skill: "Application",
    reference: "/aud/audit-planning-and-risk-assessment/planning-the-audit",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "background",
        "Client Background",
        p("**Kestrel Valley Foods Inc.**\n**Background for planning the Year 2 audit**"),
        ul(
          "Kestrel Valley Foods Inc. is a privately held maker of frozen meals and a nonissuer. It owns all of Kestrel Foods Canada Ltd., which packages meals in Ontario. Canadian law requires Kestrel Foods Canada to have its own statements audited.",
          "Kestrel's revolving loan agreement requires it to deliver financial statements, audited under GAAS and prepared under U.S. GAAP, to the bank by March 31, Year 3.",
          "The audit committee meets on September 22, Year 2, and on March 20, Year 3.",
          "On August 1, Year 2, Kestrel converted its order-to-cash and purchasing processes to a new ERP system. A new controller joined in June, Year 2.",
          "Finished goods inventory of $14.2 million is Kestrel's largest asset. Two product lines sold poorly in Year 2, and management expects to discontinue one of them.",
          "Kestrel has no internal audit function.",
        ),
      ),
      exhibit(
        "manager-email",
        "Email from Engagement Manager",
        fields(
          ["From:", "Engagement manager"],
          ["To:", "Audit senior"],
          ["Date:", "November 18, Year 2"],
          ["Subject:", "Three-way match"],
        ),
        p(
          "Our interim tests found that the new ERP system's three-way match did not work in August and September. A configuration error let invoices be paid without a matching receiving report. Kestrel fixed the setting on October 2. We had planned to rely on this control for the whole period after the conversion, and our risk assessment for purchases and payables assumed that it worked. Please tell me how we should handle the strategy and the plan.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the consolidated financial statements of Kestrel Valley Foods Inc., a nonissuer, for the year ending December 31, Year 2. The engagement partner and manager have made the planning decisions listed below.",
      ),
      p(
        "**Part 1.** For each planning decision in column A, select in column B the part of the overall audit strategy or the audit plan to which it belongs. " +
          ANY_TIMES,
      ),
      grid("planning", [420, 410], [
        [head("Planning decision"), head("Part of the strategy or plan")],
        [
          cell(
            "The engagement will cover consolidated statements under U.S. GAAP that include Kestrel Foods Canada, which also needs a statutory audit of its own statements.",
          ),
          planningPart(
            "Overall audit strategy: scope of the engagement",
            "The scope of the engagement is set by its characteristics: the financial reporting framework, the components to be covered, and any statutory audits of standalone statements that are needed in addition to the audit for consolidation purposes.",
          ),
        ],
        [
          cell(
            "The bank must receive the audited statements by March 31, Year 3, and the team will meet with the audit committee on September 22, Year 2, and March 20, Year 3.",
          ),
          planningPart(
            "Overall audit strategy: reporting objectives, timing, and communications",
            "The strategy ascertains the reporting objectives of the engagement so that the team can plan the timing of the audit and the nature of the communications required, including deadlines for reporting and the key dates for communications with management and those charged with governance.",
          ),
        ],
        [
          cell("Overall materiality is set at $410,000, and the valuation of finished goods inventory is identified as an area of higher risk."),
          planningPart(
            "Overall audit strategy: significant factors that direct the team's efforts",
            "Determining materiality and identifying the areas where the risk of material misstatement may be higher are among the significant factors that, in the auditor's judgment, direct the team's efforts. They come before the detailed procedures in the plan.",
          ),
        ],
        [
          cell("The team will consider how the August 1 conversion to a new ERP system and the June arrival of a new controller affect where it should focus its work."),
          planningPart(
            "Overall audit strategy: significant factors that direct the team's efforts",
            "Significant changes in the entity, such as a new accounting system and new people in key financial roles, are significant factors that shape where the team directs its efforts. Deciding the procedures that respond to them comes later, in the plan.",
          ),
        ],
        [
          cell(
            "A senior with food manufacturing experience and an IT audit specialist will work on the ERP conversion, and the manager will review the inventory working papers before January fieldwork ends.",
          ),
          planningPart(
            "Overall audit strategy: resources, and their direction, supervision, and review",
            "The strategy sets the nature, timing, and extent of resources: experienced team members and specialists for higher-risk areas, when they are deployed, and how they are directed and supervised and their work reviewed, including the timing of reviews.",
          ),
        ],
        [
          cell("The team will walk through order-to-cash in the new ERP system and ask the IT manager how the data conversion was controlled."),
          planningPart(
            "Audit plan: risk assessment procedures",
            "Walkthroughs and inquiries made to understand the entity's processes, its IT environment, and the controls over a conversion are risk assessment procedures. The plan describes their nature, timing, and extent.",
          ),
        ],
        [
          cell("The team will test the operating effectiveness of the automated three-way match from August through December."),
          planningPart(
            "Audit plan: further audit procedures at the assertion level",
            "Tests of controls are further audit procedures that respond to assessed risks at the relevant assertion level, here occurrence and accuracy of purchases and payables. The plan describes their nature, timing, and extent.",
          ),
        ],
        [
          cell("The team will recalculate the inventory obsolescence reserve and compare the cost of finished goods with selling prices after year-end."),
          planningPart(
            "Audit plan: further audit procedures at the assertion level",
            "Recalculating the reserve and comparing cost with later selling prices are substantive procedures that respond to the higher risk over the valuation of inventory. Substantive procedures, like tests of controls, are further audit procedures in the plan.",
          ),
        ],
        [
          cell(
            "The team will request written representations from management, dated as of the report date, and read the other information that Kestrel will include in its annual report to shareholders.",
          ),
          planningPart(
            "Audit plan: other procedures required by GAAS",
            "The audit plan also includes other procedures that GAAS requires whatever the assessed risks, such as obtaining written representations (AU-C 580) and reading the other information in the annual report (AU-C 720). They are not responses to a particular assertion-level risk.",
          ),
        ],
      ]),
      p("**Part 2.** Using the email from the engagement manager, select in column B how the team should respond."),
      grid("changes", [380, 450], [
        [head("Matter"), head("Response")],
        [
          cell("The failure of the three-way match in August and September"),
          planChange(
            "Update the strategy and the plan as necessary, and document the significant changes and the reasons for them",
            "Planning is iterative. When new information changes the assessed risks, the auditor updates and changes the overall audit strategy and the audit plan as necessary, which here means reassessing the risk for purchases and payables and changing the nature, timing, and extent of further procedures. The documentation must record significant changes made during the engagement and the reasons for them. Management does not approve the auditor's procedures.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00008 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00008",
    title: "Entity-level controls and general IT controls: evaluating design and implementation",
    blueprint: "II-C-2",
    skill: "Application",
    reference: "/aud/internal-control/coso-framework",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "memo",
        "Planning Memo",
        p("**Brannock Medical Supply Inc.**\n**Year 4 audit: understanding of internal control**"),
        p("Prepared by the audit senior, October 6, Year 4."),
        ul(
          "Brannock distributes medical supplies to clinics and hospitals from four distribution centers. It has 214 employees, and revenue for Year 4 is expected to be about $186 million.",
          "Brannock's ERP system handles purchasing, sales, inventory, and the general ledger. The vendor's package was modified when it was installed, and Brannock's two-person IT department makes later changes to its programs.",
          "We plan to rely on the ERP system's automated three-way match in purchasing and to use the system-generated inventory aging report in our work on the inventory reserve. The ERP system is therefore subject to risks arising from the use of IT, and we have identified the general IT controls over it that address unauthorized access, unauthorized program changes, and loss of data.",
          "We have also identified the entity-level controls listed in the next exhibit. Before we finalize our risk assessment, we will evaluate the design of each identified control and determine whether it has been implemented. We do not plan to test the operating effectiveness of the entity-level controls this year.",
          "Brannock's public website is hosted by an outside vendor. It describes Brannock's products, takes no orders or payments, and has no connection to the ERP system or to Brannock's network.",
        ),
      ),
      exhibit(
        "procedures",
        "Risk Assessment Procedures and Results",
        p("**Brannock Medical Supply Inc.**\n**Controls: procedures performed and results, Year 4 audit**"),
        table(
          ["Ref.", "Control, as described by Brannock", "Procedures performed and results"],
          [
            [
              "E1",
              "Every employee signs Brannock's code of conduct each January, and at each quarterly all-staff meeting the CEO talks through an ethics case.",
              "Inquired of the HR director, who said that all 214 employees signed the code in January, Year 4, and that the CEO discussed an ethics case at every quarterly meeting.",
            ],
            [
              "E2",
              "An audit committee of three directors who are not employees and have no business with Brannock meets each quarter, meets privately with the internal auditor and with our firm, and questions management about internal control.",
              "Inspected the minutes of the four Year 4 committee meetings, each of which records private sessions with the internal auditor and with our firm and the committee's questions to management, and the directors' Year 4 conflict-of-interest questionnaires, which report no employment or business with Brannock.",
            ],
            [
              "E3",
              "Each year the CFO leads a workshop with the controller and the sales and purchasing managers to identify the risks of fraud at Brannock, which are recorded in a risk register.",
              "Inspected the agenda, attendance list, and risk register of the June, Year 4, workshop. The agenda states that the workshop covers theft of inventory and cash and kickbacks from vendors, and that fraudulent financial reporting and management override of controls are outside its scope because the participants are the managers who would be assessed.",
            ],
            [
              "E4",
              "Control deficiencies are entered in a log with an owner and a target date, and the CFO and the audit committee review the log each quarter until each deficiency is corrected.",
              "Inspected the log and the committee minutes. The CFO initialed the review of the log in March, Year 4. No later review by the CFO or the committee is recorded, and the six deficiencies logged since April have no owner or target date.",
            ],
            [
              "G1",
              "Only the IT security administrator can create ERP user accounts or change users' access rights.",
              "With the IT manager, ran the ERP's user rights report in our presence: only the IT security administrator's account holds the right to create users or change access. Observed the controller try to create a test user; the system refused.",
            ],
            [
              "G2",
              "Brannock's IT policy requires ERP passwords of at least 12 characters and locks an account after five failed sign-in attempts.",
              "Inspected the ERP's security settings with the IT manager: the minimum password length is set to 6 characters, and account lockout is turned off.",
            ],
            [
              "G3",
              "Changes to the ERP programs are approved by the IT manager before they are moved into production.",
              "Walked through the March, Year 4, change to the pricing program: the IT manager wrote the change, approved it, and moved it into production. No one else reviews or approves the IT manager's changes, and the IT manager writes most of them.",
            ],
            [
              "G4",
              "The ERP database is backed up each night, and IT restores a backup to a test server each quarter to show that the backups can be used.",
              "Inspected the IT policy manual, approved by the CFO in January, Year 4, which requires both procedures. The IT manager said that every backup and every restore test in Year 4 was performed.",
            ],
            [
              "G5",
              "The marketing manager approves each change to the content of Brannock's public website.",
              "No procedures performed yet.",
            ],
          ],
          { widths: [50, 360, 420] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Brannock Medical Supply Inc., a nonissuer, for the year ending December 31, Year 4. As part of the risk assessment, the audit senior has documented Brannock's entity-level controls and the general IT controls over its ERP system and has performed the procedures in the exhibits. You are reviewing the work before the team finalizes its assessment of the risks of material misstatement.",
      ),
      p(
        "**Part 1.** For each entity-level control in column A, select in column B the component and principle of the COSO *Internal Control: Integrated Framework* (2013) that it addresses. " +
          ANY_TIMES,
      ),
      grid("coso", [380, 450], [
        [head("Entity-level control"), head("COSO component and principle")],
        [
          cell("E1. Annual sign-off on the code of conduct and the CEO's quarterly ethics cases"),
          cosoPrinciple(
            "Control environment, Principle 1: commitment to integrity and ethical values",
            "A code of conduct that employees acknowledge each year, and a CEO who sets the tone at the top by discussing ethics openly, express the organization's commitment to integrity and ethical values, the first principle of the control environment.",
          ),
        ],
        [
          cell("E3. The CFO's annual fraud risk workshop"),
          cosoPrinciple(
            "Risk assessment, Principle 8: considers the potential for fraud",
            "A workshop on how someone could commit fraud at Brannock is the risk assessment principle that considers the potential for fraud (Principle 8), rather than the identification of risks in general (Principle 7). Its narrow scope bears on its design, in Part 2, not on which principle it serves.",
          ),
        ],
        [
          cell("E4. The deficiency log and its quarterly review"),
          cosoPrinciple(
            "Monitoring activities, Principle 17: evaluates and communicates deficiencies",
            "Recording each deficiency with an owner and a target date, and reviewing the log with senior management and the audit committee until each one is corrected, is Principle 17: deficiencies are evaluated and communicated to those responsible for corrective action. Principle 16 covers the evaluations that find the deficiencies.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each entity-level control in column A, select in column B what the procedures and results in the exhibits show about its design and implementation. " +
          ANY_TIMES,
      ),
      grid("entity-level", [380, 450], [
        [head("Entity-level control"), head("Design and implementation")],
        [
          cell("E1. Code of conduct and ethics cases"),
          designImplementation(
            "Not yet determined: the procedures do not show it is in use",
            "The only procedure was an inquiry of the HR director, and inquiry alone does not establish that a control has been implemented. The team should corroborate it, for example by inspecting a sample of signed acknowledgments and the record of the quarterly meetings, before concluding.",
          ),
        ],
        [
          cell("E2. Audit committee oversight"),
          designImplementation(
            "Designed effectively and implemented; no deficiency found",
            "Members independent of management, private sessions with the internal auditor and with the firm, and questions to management are what board oversight calls for, so the design is effective. The minutes of all four meetings and the directors' questionnaires show that the committee exists and works as described, evidence beyond inquiry.",
          ),
        ],
        [
          cell("E3. Fraud risk workshop"),
          designImplementation(
            "Control deficiency: the control is not designed effectively",
            "The workshop took place, but by design it leaves out fraudulent financial reporting and management override of controls, the fraud risks most likely to lead to a material misstatement of the statements. A process that excludes them cannot identify them, so the control is not designed effectively, and testing whether it operated would add nothing.",
          ),
        ],
        [
          cell("E4. Deficiency log and quarterly review"),
          designImplementation(
            "Control deficiency: designed effectively but not implemented",
            "A quarterly review of the log by the CFO and the audit committee, with an owner and a target date for each deficiency, is a sound design. But no review is recorded after March, and the deficiencies logged since April have no owner or date, so the entity is not using the control: it is designed but not implemented.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each IT control in column A, select in column B what the procedures and results in the exhibits show about its design and implementation, or whether no evaluation is needed. " +
          ANY_TIMES,
      ),
      grid("it-controls", [380, 450], [
        [head("IT control"), head("Design and implementation")],
        [
          cell("G1. Creating ERP users and changing access rights"),
          designImplementation(
            "Designed effectively and implemented; no deficiency found",
            "Restricting the right to create users and change access to one administrator addresses the risk of unauthorized access. A report run in the team's presence, and an attempt by another user that the system refused, show that the restriction exists and is in use, which is evidence beyond inquiry.",
          ),
        ],
        [
          cell("G2. ERP password and lockout settings"),
          designImplementation(
            "Control deficiency: designed effectively but not implemented",
            "Passwords of at least 12 characters, with lockout after five failed attempts, are an appropriate design against unauthorized access. The ERP is set to 6 characters with no lockout, so the policy is not in effect in the system: the control is designed but not implemented.",
          ),
        ],
        [
          cell("G3. Approving and moving ERP program changes"),
          designImplementation(
            "Control deficiency: the control is not designed effectively",
            "As described, the control lets the IT manager write, approve, and move changes into production, with no one else reviewing them. Nothing would prevent or detect an unauthorized change by the person who makes most of the changes, so the control is not designed effectively. That the walkthrough found it working as described does not cure the design.",
          ),
        ],
        [
          cell("G4. Nightly backups and quarterly restore tests"),
          designImplementation(
            "Not yet determined: the procedures do not show it is in use",
            "A written policy shows how the controls are designed, not that IT performs them, and the IT manager's statement is inquiry. To determine implementation, the team could inspect the backup job logs and the record of a restore test; until then it has no evidence that the controls are in use.",
          ),
        ],
        [
          cell("G5. Approving changes to the public website"),
          designImplementation(
            "No evaluation needed: not relevant to the financial statements",
            "The auditor identifies general IT controls for the IT applications that are subject to risks arising from the use of IT, based on the controls it has identified. The website takes no orders or payments and has no connection to the ERP system or the network, so no identified control depends on it, and its content approvals need no evaluation in this audit.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00009 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00009",
    title: "General IT controls: classifying controls and evaluating test results",
    blueprint: "III-D-1",
    skill: "Analysis",
    reference: "/aud/internal-control/information-technology-controls",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "environment",
        "IT Environment",
        p("**Fenwick Hydraulics Inc.**\n**IT environment, Year 3 audit**"),
        ul(
          "Fenwick runs an ERP system that its own programmers have heavily modified. Three programmers write changes to the system's programs.",
          "The audit team plans to rely on two automated controls in the ERP system: the credit-limit check in order entry and the three-way match in purchasing. Each was tested once, in September, Year 3.",
          "The team planned to rely on Fenwick's general IT controls to conclude that the automated controls worked the same way all year.",
        ),
      ),
      exhibit(
        "results",
        "IT Controls Testing Summary",
        table(
          ["Ref.", "Control as described by Fenwick", "Procedures and results"],
          [
            [
              "1",
              "HR sends IT a notice of each termination, and IT disables the employee's ERP account on the last day of work.",
              "We inspected the ERP records for a sample of 25 of the 61 employees who left during the year. Six accounts were disabled 9 to 34 days after the last day of work, and two of them were used to log in after the employees had left.",
            ],
            [
              "2",
              "Each program change needs a written request, testing in a separate environment, and approval by the IT manager and the business owner before it is moved into production.",
              "All 25 changes in our sample had a request, test results, and both approvals. The three programmers can move their own changes into production, and no one compares the changes moved into production with the approved requests.",
            ],
            [
              "3",
              "The ERP database is backed up each night, and IT restores a backup to a test server each quarter to show that the backups can be used.",
              "The nightly backups ran as scheduled. IT performed the restore test in the first and second quarters but not in the third or fourth quarter.",
            ],
            [
              "4",
              "The ERP system rejects a sales order that would take a customer's balance over its approved credit limit.",
              "We entered test orders in September: the system rejected every order that exceeded the customer's limit and accepted the others.",
            ],
            [
              "5",
              "Two named database administrators can change ERP data directly. Every direct change is written to a log that they cannot edit, and each week the controller traces the logged changes to approved change tickets.",
              "We inspected 15 of the 52 weekly reviews. Each was signed by the controller, and the one change without a ticket was investigated and found to be authorized.",
            ],
          ],
          { widths: [50, 360, 420] },
        ),
      ),
    ],
    body: [
      p(
        "Your firm is auditing the financial statements of Fenwick Hydraulics Inc., a nonissuer that manufactures hydraulic pumps, for the year ending December 31, Year 3. An IT audit specialist has tested the controls summarized in the exhibits.",
      ),
      p(
        "**Part 1.** For each control in column A, select in column B the kind of control it is, and in column C whether the results show a deficiency and, if so, what kind. " +
          ANY_TIMES,
      ),
      grid("itgc", [280, 300, 250], [
        [head("Control"), head("Kind of control"), head("Evaluation")],
        [
          cell("1. Disabling the accounts of employees who leave"),
          itControlType(
            "General IT control: managing access",
            "Removing access promptly when employees leave is part of managing access to programs and data, a general IT control that supports every application the users could reach.",
          ),
          itEvaluation(
            "Deficiency in operation",
            "The control is properly designed (disable each account on the last day), but it did not operate as designed: 6 of 25 accounts stayed active 9 to 34 days, and two were used after the employees left. A properly designed control that does not operate as designed is a deficiency in operation.",
          ),
        ],
        [
          cell("2. Approving and moving program changes into production"),
          itControlType(
            "General IT control: managing program and other changes",
            "Requests, testing, approval, and the separation of who writes a change from who moves it into production are the elements of managing program changes, a general IT control.",
          ),
          itEvaluation(
            "Deficiency in design",
            "A control needed to meet the objective is missing: the programmers can move their own changes into production, and nothing detects a change that bypassed the approval process. The approvals in the sample operated as described, but the design leaves unauthorized changes undetected, which is a deficiency in design.",
          ),
        ],
        [
          cell("3. Backing up and test-restoring the database"),
          itControlType(
            "General IT control: managing IT operations",
            "Backup and recovery procedures, including periodic restore tests, are IT operations controls that keep systems and data available and running as intended.",
          ),
          itEvaluation(
            "Deficiency in operation",
            "The design calls for a restore test each quarter, and IT skipped the third- and fourth-quarter tests. The control did not operate as designed for half the year, a deficiency in operation.",
          ),
        ],
        [
          cell("4. Rejecting sales orders over the credit limit"),
          itControlType(
            "Application control, not a general IT control",
            "The credit-limit check is an automated control within one business process (order entry) that addresses the risk of sales to customers who may not pay. It is an application control. General IT controls are what let the auditor rely on it over time.",
          ),
          itEvaluation(
            "No deficiency identified",
            "The test orders show that the control worked as designed when it was tested in September: orders over the limit were rejected and the others accepted. Whether it worked the rest of the year is a separate question, answered in Part 2.",
          ),
        ],
        [
          cell("5. Logging and reviewing direct changes by the database administrators"),
          itControlType(
            "General IT control: managing access",
            "Limiting privileged access to named administrators and watching it through a protected log reviewed by someone independent is part of managing access to programs and data.",
          ),
          itEvaluation(
            "No deficiency identified",
            "Privileged access is limited to two named people, the log cannot be edited by them, the controller is independent of them, and the reviews were performed and followed up. The control is designed and operating as intended.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Considering the results in the exhibits, select in column B the effect on the team's plan to rely on the credit-limit check and the three-way match for the whole year.",
      ),
      grid("reliance", [280, 550], [
        [head("Matter"), head("Effect")],
        [
          cell("Planned reliance on the two automated controls"),
          itReliance(
            "Do not rely on one test of each automated control; test the controls more extensively or obtain the evidence substantively",
            "An automated control tested once can be relied on for the whole period only if general IT controls show that its program was not changed and the control was not bypassed. The programmers can move unapproved changes into production without detection, so the September test says nothing about the rest of the year. The weakness is pervasive within the ERP system, but it changes the evidence the team needs; it does not prevent an audit.",
          ),
        ],
      ]),
    ],
  },

  /* ---- TBS-AUD-00010 ---------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-AUD-00010",
    title: "Preliminary analytical procedures: computing ratios and responding to risk indicators",
    blueprint: "II-E",
    skill: "Analysis",
    reference: "/aud/audit-evidence-and-procedures/analytical-procedures",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "financial-data",
        "Financial Data and Ratio Definitions",
        p("**Quillon Kitchenware Inc.**\n**Selected financial data**"),
        table(
          ["Item", "Year 3 (unaudited)", "Year 2 (audited)"],
          [
            ["Net sales", "$41,975,000", "$36,500,000"],
            ["Cost of goods sold", "26,024,500", "23,725,000"],
            ["Accounts receivable, gross, December 31", "6,555,000", "4,000,000"],
            ["Allowance for credit losses, December 31", "196,650", "200,000"],
            ["Inventories, December 31", "7,130,000", "4,745,000"],
            ["Interest expense", "504,000", "600,000"],
            ["Long-term debt, January 1", "10,000,000", "10,000,000"],
            ["Long-term debt, December 31", "14,000,000", "10,000,000"],
          ],
          { widths: [330, 170, 170], align: ["left", "right", "right"] },
        ),
        p("**Ratio definitions** (all of Quillon's sales are on credit; use a 365-day year)"),
        ul(
          "Gross margin: (net sales - cost of goods sold) ÷ net sales",
          "Days' sales outstanding: gross accounts receivable at December 31 ÷ (net sales ÷ 365)",
          "Allowance as a percentage of gross receivables: allowance for credit losses at December 31 ÷ gross accounts receivable at December 31",
          "Days' inventory on hand: inventories at December 31 ÷ (cost of goods sold ÷ 365)",
          "Effective interest rate: interest expense ÷ the average of long-term debt at January 1 and December 31",
        ),
      ),
      exhibit(
        "industry",
        "Industry and Economic Information",
        p("**Summary of the Year 3 report of the Housewares Manufacturers Association and other sources**"),
        ul(
          "Unit demand for cookware and kitchen tools fell 8% in Year 3 as consumers cut back on household spending.",
          "The two largest manufacturers cut their list prices by about 10% in the first quarter of Year 3.",
          "The producer price index for steel and aluminum, the industry's main materials, rose 6% during Year 3.",
          "Unemployment in Quillon's sales region rose during the year, and two regional housewares retailers filed for bankruptcy in the fourth quarter.",
          "The prime rate was 5.0% on January 1, Year 2, and 7.0% on January 1, Year 3, and did not change during either year.",
          "Industry medians for Year 3: gross margin 33.0%, days' sales outstanding 42 days, days' inventory on hand 70 days.",
        ),
      ),
      exhibit(
        "cfo-notes",
        "Notes from Discussion with the CFO",
        p("Prepared by the audit senior after a planning meeting with Quillon's CFO on January 20, Year 4."),
        ol(
          "**Margins.** The CFO said that margins improved because of cost savings. Beginning January 1, Year 3, Quillon reports the depreciation of its factory equipment ($1,260,000 in Year 3) as a general and administrative expense instead of in the cost of its products, because the equipment is used for several product lines.",
          "**December sales.** December, Year 3, sales were $5,460,000, about 13% of the year's sales, compared with $3,285,000 (9%) in December, Year 2. Of the December, Year 3, sales, $3,100,000 were to two new distributors on Quillon's standard 30-day terms; none of those balances was due at year-end. Each December sale was recorded with its cost of goods sold.",
          "**Sales bonus.** Sales staff earn a bonus when annual sales grow by more than 12%.",
          "**Receivables.** Balances more than 90 days past due rose from 4% of gross receivables at the end of Year 2 to 9% at the end of Year 3. Management lowered the loss rate it applies to those balances because, the CFO said, collections were strong during the year.",
          "**Cast-iron line.** Quillon discontinued its cast-iron line in October, Year 3. Year-end inventories include $1,200,000 of cast-iron products at cost, which management plans to sell at a discount through outlet stores in Year 4.",
          "**Borrowing.** Quillon's term loan bears interest at the prime rate plus 1%, reset each January 1, payable quarterly in arrears. Quillon borrowed an additional $4,000,000 under the same agreement on July 1, Year 3.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm is planning the audit of the financial statements of Quillon Kitchenware Inc., a nonissuer that makes cookware and kitchen tools, for the year ended December 31, Year 3. As part of its risk assessment procedures, the audit senior is performing preliminary analytical procedures, comparing Quillon's unaudited Year 3 results with its audited Year 2 results and with information about the industry and the economy.",
      ),
      p(
        "In column C, enter each Year 3 ratio, using the definitions in the exhibits and rounding to one decimal place. Enter percentages as numbers (for example, 12.5 for 12.5%) and days as a number of days. In column D, select the procedure that responds most directly to the risk of material misstatement that the change in the ratio indicates, considering all of the exhibits. " +
          ANY_TIMES,
      ),
      grid("ratios", [220, 75, 95, 440], [
        [head("Ratio"), head("Year 2"), head("Year 3"), head("Procedure")],
        [
          cell("Gross margin (%)"),
          cell("35.0", "right"),
          num(
            38.0,
            "Gross margin = ($41,975,000 - $26,024,500) ÷ $41,975,000 = $15,950,500 ÷ $41,975,000 = 38.0%.",
            ONE_DECIMAL,
          ),
          analyticsResponse(
            "Examine how manufacturing costs, including factory depreciation, are classified between cost of goods sold and operating expenses",
            "Margin rose 3 points while competitors cut prices 10% and material costs rose 6%, the opposite of what the industry suggests. The CFO's notes explain it: factory depreciation is a manufacturing cost that belongs in the cost of inventory and cost of goods sold, not in general and administrative expense. Putting the $1,260,000 back gives ($15,950,500 - $1,260,000) ÷ $41,975,000 = 35.0%, last year's margin.",
          ),
        ],
        [
          cell("Days' sales outstanding (days)"),
          cell("40.0", "right"),
          num(
            57.0,
            "Daily sales = $41,975,000 ÷ 365 = $115,000. Days' sales outstanding = $6,555,000 ÷ $115,000 = 57.0 days.",
            ONE_DECIMAL,
          ),
          analyticsResponse(
            "Confirm balances and terms with the two new distributors, and examine shipping documents for sales recorded in late December",
            "Receivables rose 64% while sales rose 15%, and DSO rose from 40 to 57 days against an industry median of 42, with terms unchanged. The rise comes from December sales, 13% of the year's total against 9% in Year 2, including $3,100,000 to two new distributors that were not yet due, in a year when sales staff needed more than 12% growth for a bonus and industry demand fell 8%. That points to the occurrence and cutoff of sales and the existence of the receivables, which confirming balances and terms (including any side agreements) and examining shipping documents address.",
          ),
        ],
        [
          cell("Allowance as a percentage of gross receivables (%)"),
          cell("5.0", "right"),
          num(
            3.0,
            "Allowance percentage = $196,650 ÷ $6,555,000 = 3.0%.",
            ONE_DECIMAL,
          ),
          analyticsResponse(
            "Test the aging of receivables, and compare balances more than 90 days past due with cash collected after year-end",
            "The allowance fell from 5.0% to 3.0% of receivables even though balances more than 90 days past due rose from 4% to 9% ($589,950 at year-end, three times the $196,650 allowance), unemployment rose, and two retailers failed. That points to the valuation of receivables. Testing the aging and later collections shows whether management's lower loss rate is supported.",
          ),
        ],
        [
          cell("Days' inventory on hand (days)"),
          cell("73.0", "right"),
          num(
            100.0,
            "Daily cost of goods sold = $26,024,500 ÷ 365 = $71,300. Days' inventory on hand = $7,130,000 ÷ $71,300 = 100.0 days.",
            ONE_DECIMAL,
          ),
          analyticsResponse(
            "Compare the cost of slow-moving and discontinued items with their expected selling prices less costs to sell",
            "Inventory rose 50% while cost of goods sold rose about 10%, so days on hand rose from 73 to 100 against an industry median of 70. Year-end inventory includes $1,200,000 of a discontinued line that management plans to sell at a discount, so the risk is the valuation of inventory: carrying items above net realizable value. Comparing cost with selling price less costs to sell tests it.",
          ),
        ],
        [
          cell("Effective interest rate on long-term debt (%)"),
          cell("6.0", "right"),
          num(
            4.2,
            "Average debt = ($10,000,000 + $14,000,000) ÷ 2 = $12,000,000. Effective rate = $504,000 ÷ $12,000,000 = 4.2%.",
            ONE_DECIMAL,
          ),
          analyticsResponse(
            "Recompute interest expense from the loan agreement, the principal outstanding, and the rates, and test interest accrued at year-end",
            "The rate on the loan is prime plus 1%: 6.0% in Year 2, which matches the Year 2 ratio, and 8.0% in Year 3. Expected Year 3 interest is about $10,000,000 × 8% + $4,000,000 × 8% × 6/12 = $960,000, against $504,000 recorded. The fall to 4.2% points to the completeness of interest expense and accrued interest, which a recomputation from the loan terms tests. Confirming the principal would not explain a rate that is too low.",
          ),
        ],
      ]),
    ],
  },
];
