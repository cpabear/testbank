import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  cr,
  decimals,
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

/** Percentages entered to one decimal place. */
const PERCENT = decimals(1);

/* ---- TBS-AUD-00051: system of quality management (SQMS No. 1) ----------- */

const qualityResponse = picker([
  "Require the acceptance committee to confirm, before accepting, that personnel with the needed industry competence will be assigned",
  "Obtain a written independence confirmation from each new hire before assignment to an attest engagement, and from all personnel annually",
  "Test the tool on a data set with known results before approving it, and limit teams to the approved version",
  "Specify in firm policy the matters that require consultation, and require the consultation and its conclusions to be documented",
  "Inspect a sample of each engagement partner's completed engagements on a three-year cycle, and report the findings to each partner inspected",
  "Require an engagement quality review of every audit the firm performs, whatever the industry or the assessed risk of the engagement",
  "Rotate the engagement partner and the engagement quality reviewer on each audit after five years, with a two-year cooling-off period before either returns",
  "Obtain the client's written acknowledgment of management's responsibilities for the financial statements before accepting the engagement",
]);

const findingEvaluation = picker([
  "Deficiency",
  "Not a deficiency: an isolated finding",
  "Not a deficiency: the omitted procedures can be performed later",
  "Not a deficiency: the finding was remediated before the evaluation",
  "Not a deficiency: no misstatement or prohibited interest resulted",
]);

const findingCause = picker([
  "A firm methodology tool omitted a required step",
  "A firm process did not reach a group of personnel",
  "Personnel had not been trained on the requirement or on the related firm policies",
  "Engagements were not assigned enough personnel to meet their deadlines",
  "An isolated oversight by one individual",
  "The clients withheld information that the engagement teams needed to complete the work",
]);

const qualityManagement: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00051",
  title: "System of quality management: responses, monitoring findings and the annual evaluation",
  blueprint: "I-G",
  skill: "Application",
  reference: "/aud/ethics-professional-responsibilities-and-general-principles/quality-management",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "register",
      "Quality Risk Register (Extract)",
      p(
        "**Brackenridge & Toll LLP**\n**System of quality management: quality risk register (extract), updated June 30, Year 2**",
      ),
      table(
        ["Ref.", "Component", "Quality objective", "Quality risk identified"],
        [
          [
            "R1",
            "Acceptance and continuance of client relationships and specific engagements",
            "The firm accepts only engagements that it has the competence and resources to perform.",
            "Partners accept audits in industries that are new to the firm, such as the two credit unions accepted in Year 2, without staff experienced in the industry.",
          ],
          [
            "R2",
            "Relevant ethical requirements",
            "Personnel are independent of the firm's attest clients.",
            "Personnel who join the firm from industry may hold financial interests in, or have recently worked for, attest clients.",
          ],
          [
            "R3",
            "Resources",
            "Technological resources used on engagements are appropriate.",
            "The journal entry analytics tool licensed in Year 2 may fail to flag entries that meet the selection criteria.",
          ],
          [
            "R4",
            "Engagement performance",
            "Consultation takes place on difficult or contentious matters, and its conclusions are implemented.",
            "Engagement teams may not consult because they do not know which matters require consultation.",
          ],
        ],
        { widths: [50, 170, 200, null] },
      ),
      p(
        "The firm has about 140 personnel in three offices and performs audits, reviews and compilations for nonissuers. It is not registered with the PCAOB. Its most recent peer review, a system review completed in Year 1, received a rating of pass.",
      ),
    ),
    exhibit(
      "monitoring",
      "Year 2 Monitoring Results",
      fields(
        ["To:", "Managing partner"],
        ["From:", "Partner responsible for monitoring and remediation"],
        ["Date:", "September 15, Year 2"],
        ["Subject:", "Findings from the Year 2 inspection of completed engagements"],
      ),
      p(
        "We inspected 24 completed engagements, selected so that each engagement partner is inspected on a three-year cycle. The findings are below; the follow-up on each is in the *Follow-up and Root Cause Notes* exhibit.",
      ),
      ol(
        "**F1. Construction audits.** In three of the four completed audits of construction contractors that we inspected, performed in all three offices under three engagement partners, the files contain no testing of management's estimates of costs to complete contracts in progress, a significant estimate on each engagement.",
        "**F2. Independence confirmations.** Seven of the nine professionals who joined the firm on July 1, Year 2, when it acquired the practice of Odell & Pryce CPAs, were assigned to attest engagements without first providing an independence confirmation. Every other person hired in Year 2 provided one before assignment.",
        "**F3. Acceptance checklist.** In one of the 24 engagements, the second partner's sign-off on the electronic acceptance checklist is missing. The checklist is otherwise complete, and the engagement letter was signed before any work began.",
        "**F4. Lakeport office.** In four of the five Lakeport office audits inspected, all completed in the last two weeks before the clients' bank reporting deadlines, planned substantive procedures on revenue were not performed, and the files do not say why.",
      ),
    ),
    exhibit(
      "follow-up",
      "Follow-up and Root Cause Notes",
      p("**Prepared by the monitoring and remediation team. Status as of September 30, Year 2, the date of the firm's annual evaluation.**"),
      table(
        ["Finding", "What the follow-up found", "Severity, pervasiveness and status at September 30, Year 2"],
        [
          [
            "F1",
            "All four teams used the firm's construction industry audit program. When the methodology group updated the program in Year 1, the step for testing cost-to-complete estimates was deleted by mistake. The fourth team tested the estimates only because its senior remembered the step from earlier years. Staff on all four teams had completed the firm's training on auditing estimates.",
            "Severe, and pervasive because it reached all three offices. Remediated: the corrected program was issued in August; the three teams performed the omitted procedures, found no misstatements, and the firm concluded that the reports issued remain appropriate.",
          ],
          [
            "F2",
            "HR's onboarding checklist, which triggers the confirmation, was used for every other hire. The Odell & Pryce staff were onboarded by that practice's former office manager under its own procedures, which had no confirmation step. Asked in September, all seven confirmed that they have no financial interests in or other relationships with the firm's attest clients.",
            "Not severe. Remediated: confirmations obtained in September, and staff joining through acquisitions now go through HR's checklist.",
          ],
          [
            "F3",
            "The second partner approved the acceptance by email while traveling, and the email is in the file; she did not return to sign the electronic checklist. No other inspected engagement, in this cycle or the two before it, had the issue.",
            "Not applicable.",
          ],
          [
            "F4",
            "The procedures were in the audit programs, and the teams had been trained on them. Two of the office's three audit seniors resigned in February, Year 2, and were not replaced, and the office's managers told staff to drop procedures they considered low priority to meet the deadlines. The firm's other two offices were fully staffed.",
            "Severe but not pervasive: confined to the Lakeport office, which performs about 8% of the firm's audits. Not remediated: two seniors will join in January, Year 3, and the firm has not yet determined whether the omitted procedures affect its support for the four opinions issued.",
          ],
        ],
        { widths: [60, null, 260] },
      ),
    ),
  ],
  body: [
    p(
      "Brackenridge & Toll LLP is a CPA firm that performs engagements under the SASs, SSARSs and SSAEs, so its system of quality management follows SQMS No. 1, *A Firm's System of Quality Management*. You assist the partner who has operational responsibility for the firm's monitoring and remediation process. Use the exhibits to complete the three parts below.",
    ),
    p(
      "**Part 1.** For each quality risk in the *Quality Risk Register (Extract)* exhibit, select in column B the response that best addresses it. " +
        ANY_TIMES,
    ),
    grid("responses", [230, 600], [
      [head("Quality risk"), head("Response")],
      [
        cell("R1: audits accepted in industries new to the firm"),
        qualityResponse(
          "Require the acceptance committee to confirm, before accepting, that personnel with the needed industry competence will be assigned",
          "The risk is that the firm accepts work it lacks the competence to perform, so the response belongs at the acceptance decision: confirm that people with the industry knowledge will be on the team. Management's acknowledgment of its responsibilities is a precondition for an audit, but it says nothing about the firm's competence.",
        ),
      ],
      [
        cell("R2: new personnel with interests in or ties to attest clients"),
        qualityResponse(
          "Obtain a written independence confirmation from each new hire before assignment to an attest engagement, and from all personnel annually",
          "Obtaining confirmations of independence from personnel is one of the responses SQMS No. 1 specifies for every firm. Asking new hires before they are assigned catches financial interests and recent employment before they affect an engagement. Partner rotation addresses familiarity on long engagements, not new hires.",
        ),
      ],
      [
        cell("R3: analytics tool that may not flag all entries"),
        qualityResponse(
          "Test the tool on a data set with known results before approving it, and limit teams to the approved version",
          "Technological resources fall under the resources component. Testing the tool against data whose answer is known shows whether it flags what it should, and restricting teams to the approved version keeps untested versions out of use. Inspecting completed engagements would find the problem only after reports were issued.",
        ),
      ],
      [
        cell("R4: teams not consulting on difficult matters"),
        qualityResponse(
          "Specify in firm policy the matters that require consultation, and require the consultation and its conclusions to be documented",
          "The risk is that teams do not know when to consult, so the response tells them which matters require it and requires the consultation and its conclusions to be documented. An engagement quality review of every audit evaluates significant judgments but does not make teams consult, and SQMS No. 1 does not require one for every audit.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each finding in the *Year 2 Monitoring Results* exhibit, select in column B whether it indicates a deficiency in the firm's system of quality management, and in column C the cause that the *Follow-up and Root Cause Notes* exhibit shows. " +
        ANY_TIMES,
    ),
    grid("findings", [150, 290, 390], [
      [head("Finding"), head("Evaluation"), head("Cause")],
      [
        cell("F1: construction audits"),
        findingEvaluation(
          "Deficiency",
          "The same omission appeared on three engagements in three offices because a firm-wide audit program lacked the step, so a response did not reduce the quality risk as designed. Performing the procedures afterward corrects the engagements but does not make the system's failure go away.",
        ),
        findingCause(
          "A firm methodology tool omitted a required step",
          "The step was deleted from the construction audit program in Year 1, and the only team that tested the estimates did so from memory. Training is ruled out: staff on all four teams had completed the firm's training on estimates.",
        ),
      ],
      [
        cell("F2: independence confirmations"),
        findingEvaluation(
          "Deficiency",
          "A specified response, obtaining independence confirmations, did not operate for a whole group of personnel, seven of the nine acquired staff. That no one turned out to hold a prohibited interest bears on severity, not on whether a deficiency exists, and obtaining the confirmations in September remediates the deficiency rather than showing there was none.",
        ),
        findingCause(
          "A firm process did not reach a group of personnel",
          "HR's checklist, which triggers the confirmation, worked for every other hire; the acquired staff were onboarded outside it, under the former practice's own procedures. The cause is a process gap for one group, not a lack of training or an individual's slip.",
        ),
      ],
      [
        cell("F3: acceptance checklist"),
        findingEvaluation(
          "Not a deficiency: an isolated finding",
          "The second partner did approve the acceptance, by email that is in the file, so the response operated; only the electronic sign-off is missing. The issue appeared on one engagement and on none in the last three cycles, so it does not indicate a deficiency in the system.",
        ),
        findingCause(
          "An isolated oversight by one individual",
          "One partner, traveling, approved by email and did not go back to sign the checklist. Nothing in the follow-up points to a gap in a firm process, tool or training.",
        ),
      ],
      [
        cell("F4: Lakeport office"),
        findingEvaluation(
          "Deficiency",
          "Planned procedures were skipped on four of five inspected audits in one office, with no documented reason, because of how the engagements were resourced. A pattern like this shows that the firm's responses did not operate in that office.",
        ),
        findingCause(
          "Engagements were not assigned enough personnel to meet their deadlines",
          "The programs included the procedures and the teams were trained, which rules out the methodology and training. Two of three seniors left and were not replaced, and managers dropped procedures to meet deadlines, a resources failure confined to Lakeport.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Complete the table below for the firm's annual evaluation of its system of quality management as of September 30, Year 2.",
    ),
    grid("evaluation", [330, 500], [
      [head("Item"), head("Response")],
      [
        cell("Conclusion of the annual evaluation"),
        pick(
          [
            "The system provides reasonable assurance that its objectives are being achieved",
            "Except for matters related to the deficiency in the Lakeport office, the system provides reasonable assurance that its objectives are being achieved",
            "Except for matters related to the construction audit program deficiency, the system provides reasonable assurance that its objectives are being achieved",
            "The system does not provide reasonable assurance that its objectives are being achieved",
          ],
          "Except for matters related to the deficiency in the Lakeport office, the system provides reasonable assurance that its objectives are being achieved",
          "F4 is severe but not pervasive and is not remediated at the evaluation date, which calls for the \"except for\" conclusion. F1 is severe and pervasive, but it was remediated and its effects corrected by September 30, so it need not stand in the way, and F2 is not severe. With no unremediated deficiency that is severe and pervasive, the system does not fail as a whole.",
        ),
      ],
      [
        cell("Individual who makes the evaluation on behalf of the firm"),
        pick(
          [
            "The managing partner, who has ultimate responsibility and accountability for the system",
            "The partner assigned operational responsibility for the firm's monitoring and remediation process",
            "The firm's peer reviewer, as part of the firm's next system review",
            "Each engagement partner, for the engagements he or she performed during the year",
          ],
          "The managing partner, who has ultimate responsibility and accountability for the system",
          "SQMS No. 1 has the individual with ultimate responsibility and accountability for the system, the managing partner or equivalent, evaluate it at least annually on behalf of the firm. The monitoring partner has operational responsibility for one process and supplies the findings, and the peer reviewer is outside the firm.",
        ),
      ],
      [
        cell("What the firm must do after reaching the conclusion"),
        pick(
          [
            "Take prompt and appropriate action, and communicate the conclusion to engagement teams and others whose responsibilities it affects",
            "Report the conclusion to the PCAOB on Form QC, and communicate it to the engagement teams and to others whose responsibilities it affects",
            "Withdraw from all engagements in progress in the Lakeport office until the two new seniors join in January, Year 3",
            "Take no action and make no communication until the firm's next peer review confirms the deficiency and its severity",
          ],
          "Take prompt and appropriate action, and communicate the conclusion to engagement teams and others whose responsibilities it affects",
          "After an \"except for\" or an adverse conclusion, SQMS No. 1 requires prompt and appropriate action and communication of the conclusion to engagement teams and others affected. Form QC is a PCAOB requirement for registered firms under QC 1000, and this firm is not registered. Nothing requires withdrawing from engagements or waiting for a peer review.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00052: GAO and DOL independence ----------------------------- */

const gagasService = picker([
  "Impairs independence: the firm would assume a management responsibility",
  "Significant threat: provide only if safeguards reduce it to an acceptable level, and document the threat and the safeguards applied",
  "Do not provide the service: the county has no official with the skill, knowledge or experience to oversee it",
  "Provide only after the county's audit committee or board of commissioners preapproves the service and its fee",
  "Provide without further steps: GAGAS independence rules apply only to the audit itself, not to nonaudit services",
  "Threat, but not a significant one: provide the service once management agrees to oversee it, and document that agreement and the overseer's qualifications",
]);

const gagasThreat = picker([
  "Bias",
  "Familiarity",
  "Management participation",
  "Self-interest",
  "Self-review",
  "Structural",
  "Undue influence",
  "Adverse interest",
  "Advocacy",
]);

const dolIndependence = picker([
  "Impairs independence: a member of the firm held a financial interest in the plan sponsor",
  "Impairs independence: the firm maintains the plan's financial records",
  "Impairs independence: a former sponsor employee works on the audit of a period of employment",
  "Impairs independence: the firm prepares the plan sponsor's tax returns in the year it audits the plan",
  "Does not impair independence: the person is not a member of the firm",
  "Does not impair independence: a new auditor's people sold publicly traded sponsor stock in time",
  "Does not impair independence: the firm may provide other professional services to the plan sponsor",
  "Does not impair independence: the AICPA Code permits the service when management oversees it",
  "Does not impair independence: the interest arose after the period covered by the financial statements",
]);

const governmentIndependence: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00052",
  title: "Independence under Government Auditing Standards and the Department of Labor's rules",
  blueprint: "I-A-3",
  skill: "Application",
  reference: "/aud/ethics-professional-responsibilities-and-general-principles/sec-pcaob-and-other-independence-rules",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "county",
      "Email from the County Finance Director",
      fields(
        ["From:", "Finance director, Tarrow County"],
        ["To:", "Engagement partner, Corliss & Vane LLP"],
        ["Date:", "July 8, Year 2"],
        ["Subject:", "Requests for this year's audit"],
      ),
      p("Thank you for sending the engagement letter for the audit of the year ended June 30, Year 2. Three requests:"),
      ol(
        "Please prepare our basic financial statements, including the notes, from our adjusted trial balance. Our deputy finance director, a CPA with 15 years of governmental accounting experience, will review them, and the county will take responsibility for them.",
        "Our accounts payable supervisor is on leave for August. Could your senior approve vendor invoices for payment while she is away, so that payments are not delayed?",
        "Our new grants office needs its schedule of expenditures of federal awards prepared. The grants manager joined in May and has no accounting or grants background, I will be on leave until December, and no one else here has worked with federal awards, so the office would rely on you entirely for it.",
      ),
      p("The county's population grew to 184,000 this year, and the commissioners expect federal awards to keep rising."),
    ),
    exhibit(
      "plan",
      "Quenby 401(k) Plan: Independence Inquiry Results",
      p(
        "**Quenby Tool Works 401(k) Savings Plan, plan year ended December 31, Year 2**\nCorliss & Vane LLP signed its first engagement letter with the plan on March 3, Year 3, and began planning on March 10, Year 3. Hadley Frame LLP audited the plan's Year 1 financial statements. The plan audit is performed by the firm's Dayton office; the Toledo office has no part in it.",
      ),
      table(
        ["Ref.", "Person or service", "Relationship"],
        [
          ["a", "Tax partner, Toledo office, no role in the plan audit", "Owned 400 shares of Quenby common stock throughout Year 2; sold all of them on February 20, Year 3."],
          ["b", "Audit manager, Dayton office, not on the plan audit team", "Bought 60 shares of Quenby common stock on April 2, Year 3."],
          ["c", "Senior associate, Toledo office, no role in the plan audit", "Has owned 250 shares of Quenby common stock since Year 1."],
          [
            "d",
            "The firm's outsourced accounting group",
            "Throughout Year 2 and Year 3, has maintained the plan's general ledger and posted participant contributions and distributions. Quenby's benefits manager, who has the needed knowledge, reviews and approves each month's entries.",
          ],
          ["e", "The firm's tax practice", "Prepares Quenby's corporate federal and state income tax returns."],
          [
            "f",
            "Staff accountant, Dayton office, assigned to the plan audit team",
            "Worked in Quenby's payroll department until May 31, Year 2, and joined the firm on June 15, Year 2. She has no remaining financial or other ties to Quenby.",
          ],
        ],
        { widths: [50, 250, null] },
      ),
      p(
        "Quenby Tool Works Inc., the plan sponsor, has common stock listed on a national securities exchange; another firm audits its financial statements. The plan is subject to ERISA, does not offer Quenby stock as an investment option, and does not file reports with the SEC. Plan net assets were $48,600,000 at December 31, Year 2.",
      ),
    ),
    exhibit(
      "manual",
      "Independence Manual (Excerpt)",
      p("**Corliss & Vane LLP: Department of Labor independence rules for ERISA plan audits**"),
      ul(
        "The rules apply during the period of the professional engagement, at the date of the opinion, and during the period covered by the financial statements, and they reach the plan sponsor as well as the plan.",
        "Members of the firm are all partners and shareholder employees, wherever they work; professional employees who participate in the audit or who are located in an office of the firm that participates in a significant portion of the audit; the firm's own employee benefit plans; and any entity those persons or plans can control.",
        "For a firm that did not audit the plan's financial statements for the immediately preceding plan year, holding publicly traded securities of the plan sponsor during the period covered by the financial statements does not impair independence if the firm, its partners, shareholder employees and professional employees, and their immediate families disposed of every such holding before the earlier of signing the initial engagement letter and beginning any audit, review or attest procedures, including planning.",
      ),
    ),
  ],
  body: [
    p(
      "Corliss & Vane LLP audits the financial statements of Tarrow County, a county government, for the year ended June 30, Year 2, under *Government Auditing Standards* (the 2024 revision), and the financial statements of the Quenby Tool Works 401(k) Savings Plan for the year ended December 31, Year 2. As the independence coordinator for both engagements, you are evaluating the matters in the exhibits. Consider each situation independently of the others.",
    ),
    p(
      "**Part 1.** For each of the finance director's requests in the *Email from the County Finance Director* exhibit, select the conclusion that applies under *Government Auditing Standards* (GAGAS). " +
        ANY_TIMES,
    ),
    grid("county-services", [260, 570], [
      [head("Request"), head("Conclusion under GAGAS")],
      [
        cell("1. Prepare the basic financial statements from the adjusted trial balance"),
        gagasService(
          "Significant threat: provide only if safeguards reduce it to an acceptable level, and document the threat and the safeguards applied",
          "GAGAS treats preparing an entity's financial statements in their entirety from its trial balance as a significant threat that must be documented and reduced with safeguards, or the service declined; it is not one of the lesser threats that only need evaluating. The deputy finance director can oversee the service, so the management oversight condition is met and documented as well. Audit committee preapproval is an SEC rule for issuers.",
        ),
      ],
      [
        cell("2. Approve vendor invoices for payment during August"),
        gagasService(
          "Impairs independence: the firm would assume a management responsibility",
          "Authorizing or approving transactions is a management responsibility. Under GAGAS, assuming a management responsibility impairs independence no matter what safeguards are applied, even for one month.",
        ),
      ],
      [
        cell("3. Prepare the schedule of expenditures of federal awards"),
        gagasService(
          "Do not provide the service: the county has no official with the skill, knowledge or experience to oversee it",
          "Before providing any nonaudit service, the auditor must determine that management has designated an individual with suitable skill, knowledge or experience to oversee it and accept responsibility for the results; without one, GAGAS treats providing the service as an impairment. The grants manager lacks the background, the finance director is on leave, and no one else qualifies.",
        ),
      ],
    ]),
    p("**Part 2.** For each circumstance below, select the GAGAS threat to independence it creates. " + ANY_TIMES),
    grid("threats", [600, 230], [
      [head("Circumstance"), head("Threat")],
      [
        cell(
          "A senior on the county audit team is treasurer of the election campaign of the candidate running against the county executive, and the senior is testing the county executive's discretionary grants.",
        ),
        gagasThreat(
          "Bias",
          "A bias threat is the threat that an auditor will, because of political, ideological, social or other convictions, take a position that is not objective. Strong loyalty to a political rival of the official whose program is under audit is that kind of conviction. Bias and structural threats take the place of the AICPA Code's advocacy and adverse interest categories, which GAGAS does not use.",
        ),
      ],
      [
        cell(
          "A county commissioner tells the engagement partner that the firm's contract will not be renewed unless a finding on procurement is removed from the report.",
        ),
        gagasThreat(
          "Undue influence",
          "Pressure from a source outside the audit organization, such as a threat to replace the auditor unless a finding is dropped, is GAGAS's undue influence threat. What threatens objectivity is the outside pressure on the report's content, not an interest the firm holds in the county.",
        ),
      ],
      [
        cell(
          "The county's internal audit division, whose work the firm plans to use, reports to the finance director, who also sets the division's annual work plan.",
        ),
        gagasThreat(
          "Structural",
          "A structural threat arises from an audit organization's placement within a government, together with the structure of the entity it audits. Reporting to, and taking its work plan from, the management whose areas it audits is GAGAS's example.",
        ),
      ],
    ]),
    p(
      "**Part 3.** For each item in the *Quenby 401(k) Plan: Independence Inquiry Results* exhibit, select whether it impairs the firm's independence of the plan under the Department of Labor's rules, and why. " +
        ANY_TIMES,
    ),
    grid("plan-independence", [150, 680], [
      [head("Item"), head("Conclusion under the DOL rules")],
      [
        cell("a. Toledo tax partner"),
        dolIndependence(
          "Does not impair independence: a new auditor's people sold publicly traded sponsor stock in time",
          "A partner is a member of the firm wherever he or she works, and the rules reach the sponsor during Year 2. But the firm did not audit Year 1, the shares are listed, and they were sold on February 20, before the earlier of the engagement letter (March 3) and the start of planning (March 10), so the exception applies.",
        ),
      ],
      [
        cell("b. Dayton audit manager"),
        dolIndependence(
          "Impairs independence: a member of the firm held a financial interest in the plan sponsor",
          "The Dayton office performs the audit, so its professional employees are members of the firm even if they are not on the team. A purchase on April 2, Year 3, is a direct financial interest in the sponsor during the period of the professional engagement, which the rules cover as well as the year audited, and which the new-auditor exception does not reach.",
        ),
      ],
      [
        cell("c. Toledo senior associate"),
        dolIndependence(
          "Does not impair independence: the person is not a member of the firm",
          "A professional employee who is not a partner is a member only if he or she works on the audit or is in an office that participates in a significant portion of it. The Toledo office has no part in the plan audit.",
        ),
      ],
      [
        cell("d. Outsourced accounting group"),
        dolIndependence(
          "Impairs independence: the firm maintains the plan's financial records",
          "Under the DOL rules, an accountant who maintains the plan's financial records is not independent of the plan, whatever oversight management provides. The AICPA Code would allow bookkeeping with management oversight, but the stricter DOL rule governs the plan audit.",
        ),
      ],
      [
        cell("e. Tax returns for Quenby"),
        dolIndependence(
          "Does not impair independence: the firm may provide other professional services to the plan sponsor",
          "The DOL rules expressly allow the firm to be engaged by the plan sponsor for other professional services, such as preparing the sponsor's income tax returns, in the same period as the plan audit.",
        ),
      ],
      [
        cell("f. Former payroll employee on the audit team"),
        dolIndependence(
          "Impairs independence: a former sponsor employee works on the audit of a period of employment",
          "A former employee of the sponsor may work for the firm only if completely disassociated and not working on the audit for any period of employment. She worked at Quenby until May 31, Year 2, a period the Year 2 audit covers, and she is on the team.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00053: professional skepticism and judgment ----------------- */

const skepticism: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00053",
  title: "Professional skepticism: reviewing a staff memo on contradictory evidence and management bias",
  blueprint: "III-B",
  skill: "Analysis",
  reference: "/aud/ethics-professional-responsibilities-and-general-principles/professional-skepticism-and-professional-judgment",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "cfo",
      "Email from the Chief Financial Officer",
      fields(
        ["From:", "Chief financial officer, Glasswing Surgical Supply Inc."],
        ["To:", "Audit senior"],
        ["Date:", "February 3, Year 3"],
        ["Subject:", "Inventory reserve, December 31, Year 2"],
      ),
      p(
        "For Year 2 we changed the reserve method for our Series R reusable instrument sets. Instead of reserving 100% of the cost of sets with no sales in the last 12 months, we now reserve 50%, because Ridgeline Medical Distributors has agreed to take our older Series R stock at full price under a new distribution agreement.",
      ),
      p(
        "Series R sets on hand at December 31, Year 2, cost $2,480,000, of which $1,240,000 had no sales in the last 12 months, so the reserve is $620,000. Under the old method it would have been $1,240,000. The reserve was $1,140,000 at December 31, Year 1.",
      ),
      p("You have audited us for six years and know that our estimates have always been conservative."),
    ),
    exhibit(
      "evidence",
      "Evidence Obtained by the Engagement Team",
      table(
        ["Source", "Evidence"],
        [
          [
            "Ridgeline Medical Distributors (document provided by the CFO)",
            "Unsigned letter of intent dated December 18, Year 2, to \"discuss\" distributing Series R sets. It states no quantities or prices and says it is not binding.",
          ],
          [
            "Sales register, January 1 to February 28, Year 3",
            "Series R sets sold for $210,000. Their cost was $350,000, so they sold at an average of 40% below cost.",
          ],
          [
            "Interviews with the two regional sales managers",
            "\"Our two largest hospital customers switched to single-use instruments in the fourth quarter. We expect Series R orders to keep falling.\"",
          ],
          [
            "Trade association report, published January, Year 3",
            "Demand for reusable surgical instrument sets fell 18% in Year 2 and is expected to fall further in Year 3.",
          ],
          [
            "Board compensation committee minutes, March 14, Year 2",
            "The CEO and CFO each earn a bonus of 40% of salary if Year 2 EBITDA is $9,000,000 or more. Preliminary Year 2 EBITDA, with the reserve at $620,000, is $9,240,000.",
          ],
          [
            "The firm's analytics tool, run on a file emailed by the controller",
            "Flagged 31 SKUs with no sales in the last 12 months, at a cost of $1,240,000. The team has not compared the file with the perpetual inventory records.",
          ],
          [
            "Observation of the physical count, December 31, Year 2",
            "No exceptions in test counts. Overall materiality for the audit is $450,000.",
          ],
        ],
        { widths: [230, null] },
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Glasswing Surgical Supply Inc., a nonissuer that distributes surgical instruments, for the year ended December 31, Year 2. The team assessed the reserve for Series R reusable instrument sets as a significant risk. A staff accountant drafted the memo below on the team's evaluation of the reserve. The auditor's report is expected to be dated March 20, Year 3.",
    ),
    p(
      "As the audit senior, review the memo against the exhibits and the professional standards on professional skepticism, professional judgment and accounting estimates.",
    ),
    p(REVISE),
    review(
      "memo",
      rfields(
        ["To:", "Audit senior"],
        ["From:", "Staff accountant"],
        ["Date:", "March 4, Year 3"],
        ["Subject:", "Series R inventory reserve, December 31, Year 2 (DRAFT)"],
      ),
      rp(
        "**Change in method.** ",
        segment(
          "method",
          "Because Glasswing's management has been honest with us in six prior audits, we accepted the CFO's explanation for reducing the reserve percentage from 100% to 50%.",
          [
            "Because the change in method lowers the reserve while the evidence about Series R demand has weakened, we treated it as an indicator of possible management bias and evaluated whether the evidence supports it.",
            "Because a change in an estimation method could indicate fraud, we presumed the CFO's explanation was false, stopped requesting support from management, and will develop the Series R reserve from our own data alone.",
            "Because the CFO is responsible for the estimate, we accepted the change once the CFO approved it in writing.",
          ],
          "Because the change in method lowers the reserve while the evidence about Series R demand has weakened, we treated it as an indicator of possible management bias and evaluated whether the evidence supports it.",
          "Professional skepticism assumes neither that management is honest nor that it is dishonest; the evidence decides. Changing a method when circumstances have not improved is an indicator of possible management bias, so the team asks whether evidence supports the change. Presuming the explanation false overstates skepticism.",
        ),
      ),
      rp(
        "**Sources of evidence.** ",
        segment(
          "sources",
          "In addition to inquiring of the CFO, we interviewed the two regional sales managers, because people outside the accounting function may have information that management's explanation leaves out.",
          [
            "We limited our inquiries to the CFO, because the reserve is an accounting estimate that the accounting function prepares, and sales personnel neither prepare it nor have access to the inventory costing records.",
            "We did not interview the sales managers, because their views are anecdotal and cannot be audited.",
          ],
          "original",
          "Procedures should not be biased toward evidence that corroborates management. Inquiries of people outside accounting, such as sales managers, can surface information that management's account leaves out, as these did: the two largest customers switched to single-use instruments.",
        ),
        " ",
        segment(
          "ridgeline",
          "The Ridgeline letter of intent supports management's assumption that the older sets will be sold at full price.",
          [
            "The Ridgeline letter of intent is unsigned, not binding, and states no quantities or prices, so it provides little evidence that the older sets will be sold at or above cost.",
            "The Ridgeline letter of intent should be confirmed directly with Ridgeline; if Ridgeline confirms in writing that it sent the letter to Glasswing, we will accept the 50% reserve as supported.",
          ],
          "The Ridgeline letter of intent is unsigned, not binding, and states no quantities or prices, so it provides little evidence that the older sets will be sold at or above cost.",
          "The letter only proposes to \"discuss\" distribution, with no quantities, prices or commitment, so it cannot support sales at full price. Confirming that Ridgeline sent it would establish only that it exists, not that the sets will sell at or above cost.",
        ),
      ),
      rp(
        "**Contradictory evidence.** ",
        segment(
          "subsequent-sales",
          "Sales of Series R sets in January and February, Year 3, at an average of 40% below cost relate to Year 3 and therefore are not relevant to the reserve at December 31, Year 2.",
          [
            "Sales of Series R sets in January and February, Year 3, at an average of 40% below cost are evidence about their net realizable value at December 31, Year 2, and contradict management's assumption of sales at full price.",
            "Sales of Series R sets in January and February, Year 3, at an average of 40% below cost reflect a new condition that arose after year end and should be disclosed in the notes as a nonrecognized subsequent event, without adjusting the reserve.",
          ],
          "Sales of Series R sets in January and February, Year 3, at an average of 40% below cost are evidence about their net realizable value at December 31, Year 2, and contradict management's assumption of sales at full price.",
          "Events after year end up to the report date are evidence about a year-end estimate when they reflect conditions that existed at year end. Demand had already fallen in Year 2 (the trade report and the customers' switch in the fourth quarter), so the low prices confirm a year-end condition rather than a new one.",
        ),
        " ",
        segment(
          "inconsistency",
          "The trade association's report and the sales managers' comments both contradict management's assumption, so we will document how we addressed this inconsistency in reaching our final conclusion.",
          [
            "Because the trade association's report covers the whole industry rather than Glasswing's own customers and products, we removed it from the audit file so that it does not conflict with our conclusion.",
            "Because the sales managers' comments were not made in writing, we did not document them.",
          ],
          "original",
          "When the auditor identifies information inconsistent with the final conclusion on a significant matter, the auditor must document how the inconsistency was addressed. Removing or ignoring contrary evidence is the confirmation bias the requirement is meant to prevent.",
        ),
        " ",
        segment(
          "bonus",
          "The CFO's bonus is a compensation matter for the board and is outside the scope of our evaluation of the estimate.",
          [
            "Under the former method, Year 2 EBITDA would be $8,620,000, below the $9,000,000 bonus threshold, which increases the risk that the change reflects management bias.",
            "Under the former method, Year 2 EBITDA would be $9,860,000, comfortably above the $9,000,000 bonus threshold, so the change in method did not affect whether the bonus is earned.",
          ],
          "Under the former method, Year 2 EBITDA would be $8,620,000, below the $9,000,000 bonus threshold, which increases the risk that the change reflects management bias.",
          "The former method gives a reserve of $1,240,000, $620,000 more than recorded, so EBITDA would be $9,240,000 - $620,000 = $8,620,000. The change alone lifts EBITDA over the bonus threshold, an incentive the auditor must weigh. Adding the $620,000 instead of subtracting it gives $9,860,000.",
        ),
      ),
      rp(
        "**Data used.** The firm's analytics tool flagged 31 SKUs with no sales in the last 12 months, at a cost of $1,240,000. ",
        segment(
          "tool",
          "Because the tool is approved by the firm, we relied on its output without further testing.",
          [
            "Before relying on the output, we will agree the file the controller emailed to the perpetual inventory records, including the item count and total cost, and test the last-sale dates of a sample of items.",
            "Because the controller provided the file, we will ask the controller to confirm in writing that it is complete and that its last-sale dates are accurate, and we will add that statement to the representation letter.",
          ],
          "Before relying on the output, we will agree the file the controller emailed to the perpetual inventory records, including the item count and total cost, and test the last-sale dates of a sample of items.",
          "Accepting a tool's output because the tool is approved is automation bias: the output is only as reliable as the data it used, and this file came from management by email and has not been compared with the records. A written statement from the controller is not a test of the data.",
        ),
      ),
      rp(
        "**Conclusion.** ",
        segment(
          "misstatement",
          "Because the indicators of possible management bias are themselves a misstatement, we will record the $620,000 effect of the change in method on the summary of uncorrected misstatements.",
          [
            "Indicators of possible management bias are not themselves misstatements; we will develop our own point estimate or range for the reserve, using the post-year-end selling prices, to determine whether the reserve is misstated.",
            "Because the evidence is mixed, we will accept management's reserve of $620,000 and obtain a written representation from the CEO and the CFO that the significant assumptions used in making the estimate are reasonable and supported.",
          ],
          "Indicators of possible management bias are not themselves misstatements; we will develop our own point estimate or range for the reserve, using the post-year-end selling prices, to determine whether the reserve is misstated.",
          "Indicators of bias affect the risk assessment and the evaluation of the statements as a whole, but they do not by themselves make an estimate misstated; the misstatement is measured against the auditor's own estimate or range. A written representation cannot replace evidence that contradicts management's assumption.",
        ),
        " ",
        segment(
          "cfo-tenure",
          "We also note that the CFO has worked at Glasswing for twelve years and has always cooperated fully with our team, which reduces the risk of misstatement in this estimate.",
          [
            "We also note that the CFO has worked at Glasswing for twelve years and has always cooperated fully with our team, which allows us to reduce our testing of this estimate.",
            "We also note that the CFO has worked at Glasswing for twelve years and has always cooperated fully with our team, and we will rely on that history in place of the procedures above.",
          ],
          "delete",
          "A long, friendly relationship with the CFO is a familiarity threat to skepticism, not evidence about the estimate, and it does not reduce the risk of misstatement or justify less testing. Every version of the sentence leans on it, so it should be removed.",
        ),
        " ",
        segment(
          "hindsight",
          "If the Series R sets sell for less than the reserve implies during Year 3, the firm's inspectors will evaluate our judgment against those Year 3 results.",
          [
            "Our judgment on the reserve will be evaluated against the facts and circumstances known to us up to the date of our report, so we will document the evidence we considered and how we weighed it.",
            "Our judgment on the reserve cannot be questioned by inspectors or regulators after the report is issued, because an accounting estimate is a matter of professional judgment with no single correct answer.",
          ],
          "Our judgment on the reserve will be evaluated against the facts and circumstances known to us up to the date of our report, so we will document the evidence we considered and how we weighed it.",
          "A professional judgment is evaluated on whether it competently applied the standards to the facts known up to the report date, not with hindsight, and evaluators rely on the documentation to see what was known. Judgments can still be second-guessed by reviewers, inspectors and regulators.",
        ),
      ),
    ),
  ],
};

/* ---- TBS-AUD-00054: understanding the entity and its environment --------- */

const entityRisk = picker([
  "Inventory: valuation",
  "Inventory: existence",
  "Net sales: occurrence",
  "Net sales: cutoff",
  "Accounts receivable: valuation",
  "Long-term debt: classification",
  "Property, plant and equipment: existence",
  "Related party transactions: disclosure",
]);

const entityResponse = picker([
  "Compare carrying amounts with selling prices after year end, less costs to sell",
  "Observe the physical count at year end and make test counts, tracing from the count records to the boats and from the boats to the records",
  "Read the dealer agreements and confirm their terms, including any side agreements, directly with dealers",
  "Compare shipping documents dated near December 31 with the period in which the sales were recorded",
  "Evaluate the allowance using cash received after year end and current credit information on the dealers",
  "Recompute the current ratio at December 31, and read the loan agreement and any waiver from the lender",
  "Identify the CEO's interests in other entities, and evaluate whether the transaction is properly accounted for and disclosed",
  "Inspect the deed and closing statement to verify that the land exists",
]);

const understandingEntity: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00054",
  title: "Understanding the entity: economic data, board minutes and the risks they raise",
  blueprint: "II-B-1",
  skill: "Application",
  reference: "/aud/audit-planning-and-risk-assessment/understanding-the-entity-and-its-environment",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "economy",
      "Industry and Economic Data",
      p("**Recreational boat industry: data gathered for planning, November, Year 2**"),
      table(
        ["Indicator", "Year 1", "Year 2 (estimate)", "Source"],
        [
          ["Industry retail unit sales of recreational boats", "260,000", "228,800", "Trade association"],
          ["Dealer inventory, months of supply", "5", "9", "Trade association"],
          ["Federal funds rate, end of year", "3.00%", "4.50%", "Federal Reserve"],
          ["Unemployment rate, end of year", "4.1%", "4.2%", "Bureau of Labor Statistics"],
        ],
        { widths: [null, 90, 130, 170], align: ["left", "right", "right", "left"] },
      ),
      ul(
        "Consensus forecast of economists: real disposable household income will fall 4% in Year 3.",
        "Trade association study: the income elasticity of demand for recreational boats is 2.5, and the price elasticity of demand for mid-size fiberglass boats is 1.6 (in absolute value).",
        "Dealers finance their boat inventories with floor-plan loans from banks. Two of the largest floor-plan lenders raised their rates and cut dealers' credit limits in Year 2.",
      ),
    ),
    exhibit(
      "minutes",
      "Board Minutes (Excerpts)",
      p("**Rookwood Marine Inc., minutes of the board of directors**"),
      ol(
        "**September 12, Year 2.** The board approved the Year 2 executive incentive plan: the CEO and the CFO each receive a bonus of 50% of salary if Year 2 net sales reach $84,000,000.",
        "**September 12, Year 2.** The board approved a fourth-quarter dealer program. Dealers need not pay for boats shipped from November 15 to December 31 until they sell each boat to a retail customer, and they may return any unsold boat through June 30, Year 3.",
        "**October 10, Year 2.** The board approved buying 12 acres next to the plant for $2,100,000 from Ridgeway Land LLC, which is owned by the CEO. The CEO chairs the board; the other two directors make up the audit committee, and one of them is the CEO's brother-in-law.",
        "**October 10, Year 2.** The lender on the $18,000,000 term loan reminded management that the loan agreement requires a current ratio of at least 1.5 at each December 31, and that if the ratio is not met, the lender may demand immediate repayment of the loan.",
        "**October 10, Year 2.** The board approved a $40,000 sponsorship of the regional boat show and adopted a new company logo.",
      ),
    ),
    exhibit(
      "financials",
      "Preliminary Financial Information",
      p("**Rookwood Marine Inc., prepared by the controller**"),
      table(
        ["Item", "October 31, Year 1", "October 31, Year 2"],
        [
          ["Finished boats in inventory, at cost", "$10,600,000", "$14,840,000"],
          ["Accounts receivable from dealers", "$6,250,000", "$7,100,000"],
          ["Current ratio", "1.82", "1.53"],
          ["Net sales, ten months to date", "$66,900,000", "$62,400,000"],
        ],
        { widths: [null, 170, 170], align: ["left", "right", "right"] },
      ),
      ul(
        "Two dealers that owe 18% of the receivables at October 31, Year 2, are more than 90 days past due.",
        "Management's Year 3 budget assumes unit sales flat at 1,250 boats and a 5% price increase on all models, so that net sales rise 5%.",
        "Management's estimate of the net realizable value of the finished boats at December 31, Year 2, uses the selling prices in the Year 3 budget.",
      ),
    ),
  ],
  body: [
    p(
      "Rookwood Marine Inc., a nonissuer, builds mid-size fiberglass recreational boats and sells them through independent dealers. Your firm is planning the audit of Rookwood's financial statements for the year ended December 31, Year 2, and you are documenting the team's understanding of the entity and its environment from the exhibits.",
    ),
    p(
      "**Part 1.** The team uses the trade association's elasticity estimates to judge how the economic outlook affects demand for Rookwood's boats and whether the assumptions in management's Year 3 budget are reasonable. Using the *Industry and Economic Data* exhibit, enter each expected percentage change. Enter a decrease as a negative number, using a leading minus sign, rounded to one decimal place (for example, enter a decrease of 7.25% as -7.3).",
    ),
    grid("elasticity", [600, 230], [
      [head("Item"), head("Change (%)")],
      [
        cell("Expected change in unit demand for Rookwood's boats from the forecast change in real disposable household income"),
        num(
          -10,
          "Income elasticity × change in income = 2.5 × (-4%) = -10.0%. Boats are a luxury (income elasticity above 1), so demand falls faster than income.",
          PERCENT,
        ),
      ],
      [
        cell("Expected change in Rookwood's net sales from the planned 5% price increase alone, computed as the new price times the new unit sales"),
        num(
          -3.4,
          "A 5% price rise cuts units by 1.6 × 5% = 8%. Revenue changes by 1.05 × 0.92 = 0.966, a fall of 3.4%. With demand elastic (above 1), raising prices lowers revenue, so management's budget of 5% higher net sales on flat units is not plausible.",
          PERCENT,
        ),
      ],
    ]),
    p("Select the team's conclusion about the pricing assumption in management's Year 3 budget."),
    grid("budget", [330, 500], [
      [head("Assumption"), head("Conclusion")],
      [
        cell("A 5% price increase on all models, with unit sales flat, raises net sales 5%"),
        pick(
          [
            "Reasonable: with unit sales held flat, a 5% price increase raises net sales by exactly 5%",
            "Reasonable: demand for boats is inelastic, so unit sales will hold at the higher prices",
            "Not reasonable, but not relevant to the Year 2 audit, because the budget covers only Year 3",
            "Not reasonable: demand is elastic; challenge the budgeted prices used to value inventory",
          ],
          "Not reasonable: demand is elastic; challenge the budgeted prices used to value inventory",
          "A price elasticity of 1.6 means demand is elastic: the 5% increase cuts units about 8% and net sales about 3.4%, and falling household income cuts demand a further 10%, so flat unit sales are not plausible. The budget matters to the Year 2 audit because management values the finished boats at December 31, Year 2, using its selling prices, so the team challenges those prices. Inelastic demand would need an elasticity below 1, and the 5% figure assumes the units do not fall.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each matter in column A, select in column B the risk of material misstatement it most directly raises for the Year 2 financial statements, stated as an account and assertion, and in column C the planned response that best addresses that risk. " +
        ANY_TIMES,
    ),
    grid("risks", [170, 220, 440], [
      [head("Matter"), head("Risk of material misstatement"), head("Planned response")],
      [
        cell("Industry sales and dealer inventory levels"),
        entityRisk(
          "Inventory: valuation",
          "Industry unit sales fell 12% (260,000 to 228,800), dealers hold 9 months of supply instead of 5, and Rookwood's finished boats rose 40% ($10,600,000 to $14,840,000). Falling demand with rising stock points to boats that may have to be sold below cost, and management's net realizable value estimate uses budgeted Year 3 prices that Part 1 shows are not supportable.",
        ),
        entityResponse(
          "Compare carrying amounts with selling prices after year end, less costs to sell",
          "Net realizable value is tested by comparing cost with what the boats actually sell for after year end, less costs to sell. Test counts address existence and completeness, which the economic data do not call into question.",
        ),
      ],
      [
        cell("Fourth-quarter dealer program"),
        entityRisk(
          "Net sales: occurrence",
          "Dealers pay only when they sell a boat and may return unsold boats, so control may not pass to the dealer on shipment, and the shipments may be consignments rather than sales. The question is whether a sale occurred at all, not the period it was recorded in. The bonus tied to $84,000,000 of net sales, with ten-month sales down, adds pressure to record them.",
        ),
        entityResponse(
          "Read the dealer agreements and confirm their terms, including any side agreements, directly with dealers",
          "Whether a sale occurred turns on the terms, so the auditor reads the agreements and confirms the terms, including side agreements, with the dealers. A cutoff test checks only the period in which a genuine sale was recorded.",
        ),
      ],
      [
        cell("Interest rates, floor-plan credit and past-due dealers"),
        entityRisk(
          "Accounts receivable: valuation",
          "Higher rates and tighter floor-plan credit squeeze dealers' cash, and two dealers owing 18% of receivables are more than 90 days past due, so the allowance for credit losses may be understated.",
        ),
        entityResponse(
          "Evaluate the allowance using cash received after year end and current credit information on the dealers",
          "Collectibility is best evidenced by cash received after year end and by the dealers' current credit standing. Confirmations would show that dealers owe the balances, not that they can pay them.",
        ),
      ],
      [
        cell("Term loan agreement"),
        entityRisk(
          "Long-term debt: classification",
          "The current ratio has fallen from 1.82 to 1.53, close to the 1.5 minimum. If it is below 1.5 at December 31, the lender may demand repayment, and the $18,000,000 loan would be classified as current unless the lender waives the violation for the appropriate period.",
        ),
        entityResponse(
          "Recompute the current ratio at December 31, and read the loan agreement and any waiver from the lender",
          "Recomputing the ratio shows whether the covenant was violated, and the agreement and any waiver decide whether the debt must be shown as current.",
        ),
      ],
      [
        cell("Land purchase approved on October 10"),
        entityRisk(
          "Related party transactions: disclosure",
          "Rookwood is buying land from a company the CEO owns, and governance is weak: the CEO chairs the board and the audit committee includes the CEO's brother-in-law, so the related party transaction may not be identified and disclosed. Nothing suggests the land does not exist.",
        ),
        entityResponse(
          "Identify the CEO's interests in other entities, and evaluate whether the transaction is properly accounted for and disclosed",
          "The response is to identify the related party relationship and evaluate the accounting and disclosure of the transaction. Inspecting the deed tests existence, which is not the risk here.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00055: compliance with laws and regulations ----------------- */

const lawCategory = picker([
  "Direct effect: obtain sufficient appropriate evidence about compliance, as for other material amounts and disclosures",
  "Other law: inquire of management and those charged with governance, inspect correspondence with regulators, and remain alert",
  "Other law: design and perform procedures to detect all noncompliance that could have a material effect on the financial statements",
  "Direct effect: inquire of management and rely on its written representation that the entity has complied with the law",
  "Direct effect: test compliance only if a possible violation comes to the auditor's attention during the audit",
  "Other law: obtain sufficient appropriate evidence about compliance, as for other material amounts and disclosures",
  "Not the auditor's concern: compliance with laws and regulations is the responsibility of management and those charged with governance",
]);

const noncomplianceCommunication = picker([
  "Communicate directly to the audit committee as soon as practicable, because the noncompliance appears intentional and material and the CEO appears to be involved",
  "Communicate to those charged with governance, because the matter is not clearly inconsequential",
  "No communication required: the matter is clearly inconsequential",
  "No communication required: personal misconduct unrelated to the entity's business is not noncompliance by the entity",
  "Report the matter to the SEC if the board does not do so within one business day",
  "Report the matter directly to the regulator that enforces the law, because the auditor's duty to report suspected noncompliance outside the entity overrides confidentiality",
]);

const lawsAndRegulations: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00055",
  title: "Compliance with laws and regulations: categories, communications and a fine",
  blueprint: "II-G-1",
  skill: "Application",
  reference: "/aud/audit-planning-and-risk-assessment/compliance-with-laws-and-regulations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "framework",
      "Legal and Regulatory Framework",
      p("**Penmarric Poultry Processors Inc., planning workpaper, Year 2 audit**"),
      table(
        ["Law or regulation", "How it affects Penmarric"],
        [
          ["Federal and state income tax laws", "Determine current and deferred income tax expense and income taxes payable."],
          ["ERISA minimum funding rules", "Determine required contributions to the hourly employees' defined benefit pension plan and affect the pension amounts and disclosures."],
          ["USDA regulations on pricing under the school lunch supply contract", "Set the prices Penmarric may bill under its contract to supply the USDA school lunch program; $14,000,000 of Year 2 revenue."],
          ["State water discharge permit issued under the Clean Water Act", "Limits the wastewater the plant may discharge; violations bring fines."],
          ["USDA food safety inspection requirements", "The plant may not operate without continuous federal inspection."],
          ["Foreign Corrupt Practices Act", "Prohibits payments to foreign officials to obtain business; applies to export sales made through foreign agents."],
        ],
        { widths: [280, null] },
      ),
    ),
    exhibit(
      "notes",
      "Audit Senior's Notes on Compliance Matters",
      fields(
        ["To:", "Audit file"],
        ["From:", "Audit senior"],
        ["Date:", "February 18, Year 3"],
        ["Subject:", "Compliance matters, Year 2 audit"],
      ),
      ol(
        "**Export agent payments.** Testing selling expenses, we found Year 2 payments of $880,000 to Coastal Trade Partners, an agent in a foreign country, equal to 12% of export sales to that country. Penmarric pays its other sales agents 3%. The invoices do not describe any services. The CEO approved each payment personally, outside the normal approval process.",
        "**Wastewater discharge.** A pump failure in October, Year 2, caused discharges above the permit limits for nine days. The state environmental agency issued a notice of violation on November 20, Year 2. Penmarric has recorded nothing; see the letter from outside counsel.",
        "**Shift supervisor.** A shift supervisor was arrested in December, Year 2, for driving his own car while intoxicated on a weekend.",
        "**Annual report filing.** Penmarric paid a $180 penalty in March, Year 2, for filing its Year 1 state annual report two weeks late.",
        "**Workplace safety.** OSHA inspected the plant in June, Year 2, and issued no citations.",
      ),
      p("Overall materiality is $400,000. Penmarric's Year 2 pretax income is $3,400,000 and its total assets are $62,000,000."),
    ),
    exhibit(
      "counsel",
      "Letter from Outside Counsel",
      fields(
        ["From:", "Halvorsen Pike LLP, environmental counsel to Penmarric Poultry Processors Inc."],
        ["To:", "Audit firm, at Penmarric's request"],
        ["Date:", "February 12, Year 3"],
      ),
      p(
        "In our opinion, it is probable that the state environmental agency will assess a fine for the October, Year 2, discharges. Based on the agency's penalty guidelines, we estimate that the fine will be between $600,000 and $1,500,000. No amount within that range is a better estimate than any other.",
      ),
      p("We are not aware of any other pending or threatened environmental claims against Penmarric."),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Penmarric Poultry Processors Inc., a nonissuer, for the year ended December 31, Year 2, under GAAS. Penmarric has an audit committee of its board of directors. Use the exhibits to complete the three parts below.",
    ),
    p(
      "**Part 1.** For each law or regulation in column A, select in column B its category under AU-C 250 and the auditor's responsibility for it. " +
        ANY_TIMES,
    ),
    grid("laws", [300, 530], [
      [head("Law or regulation"), head("Category and auditor's responsibility")],
      [
        cell("Federal and state income tax laws"),
        lawCategory(
          "Direct effect: obtain sufficient appropriate evidence about compliance, as for other material amounts and disclosures",
          "Tax laws determine the amounts of income tax expense and payable, so they have a direct effect. The auditor tests compliance as part of auditing those amounts, for example by recalculating the provision under the law; a representation is not enough.",
        ),
      ],
      [
        cell("ERISA minimum funding rules"),
        lawCategory(
          "Direct effect: obtain sufficient appropriate evidence about compliance, as for other material amounts and disclosures",
          "Pension and benefit laws such as ERISA determine required contributions and pension amounts and disclosures, so they are generally recognized as having a direct effect.",
        ),
      ],
      [
        cell("USDA regulations on pricing under the school lunch contract"),
        lawCategory(
          "Direct effect: obtain sufficient appropriate evidence about compliance, as for other material amounts and disclosures",
          "Laws and regulations on accounting for transactions under government contracts have a direct effect: here they set the prices behind $14,000,000 of revenue, so the auditor agrees amounts billed to the prices the regulations allow.",
        ),
      ],
      [
        cell("State water discharge permit"),
        lawCategory(
          "Other law: inquire of management and those charged with governance, inspect correspondence with regulators, and remain alert",
          "An environmental permit governs how the plant operates and affects the statements only through fines when it is violated, so it is an other law. The auditor performs the specified procedures and stays alert; the standard does not require procedures to detect all noncompliance, and obtaining evidence about compliance as for amounts is the direct-effect response.",
        ),
      ],
      [
        cell("USDA food safety inspection requirements"),
        lawCategory(
          "Other law: inquire of management and those charged with governance, inspect correspondence with regulators, and remain alert",
          "Compliance is fundamental to operations, since the plant cannot run without inspection, but the rules determine no amount in the statements, so they are an other law. Being fundamental to operations is what places a law in this category.",
        ),
      ],
      [
        cell("Foreign Corrupt Practices Act"),
        lawCategory(
          "Other law: inquire of management and those charged with governance, inspect correspondence with regulators, and remain alert",
          "Anti-corruption laws govern conduct, not the measurement of amounts, so they are other laws. Their violation can still bring material fines, which is why the auditor follows up indicators such as unusual agent fees.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each matter in the *Audit Senior's Notes on Compliance Matters* exhibit listed in column A, select in column B how the auditor should communicate it. Assume the auditor has already obtained an understanding of each matter. " +
        ANY_TIMES,
    ),
    grid("communication", [230, 600], [
      [head("Matter"), head("Communication")],
      [
        cell("1. Export agent payments"),
        noncomplianceCommunication(
          "Communicate directly to the audit committee as soon as practicable, because the noncompliance appears intentional and material and the CEO appears to be involved",
          "Fees four times the normal rate, invoices with no services and the CEO's personal approval outside normal controls point to possible bribery. Suspected noncompliance that appears intentional and material is communicated as soon as practicable, and because the CEO appears involved, it goes to the audit committee rather than through management.",
        ),
      ],
      [
        cell("2. Wastewater discharge"),
        noncomplianceCommunication(
          "Communicate to those charged with governance, because the matter is not clearly inconsequential",
          "Identified noncompliance is communicated to those charged with governance unless it is clearly inconsequential, and a probable fine of at least $600,000 is not. Nothing suggests it was intentional or that management was involved. Penmarric is a nonissuer, and confidentiality ordinarily bars reporting to outside parties.",
        ),
      ],
      [
        cell("3. Shift supervisor"),
        noncomplianceCommunication(
          "No communication required: personal misconduct unrelated to the entity's business is not noncompliance by the entity",
          "AU-C 250 defines noncompliance as acts by or on behalf of the entity. Driving his own car on a weekend is personal misconduct unrelated to Penmarric's business.",
        ),
      ],
      [
        cell("4. Annual report filing"),
        noncomplianceCommunication(
          "No communication required: the matter is clearly inconsequential",
          "A $180 penalty for a late filing, already paid, is clearly inconsequential, so it need not be communicated to those charged with governance.",
        ),
      ],
    ]),
    p(
      "**Part 3.** The auditor concludes that outside counsel's letter is reliable. Prepare the adjusting entry the auditor should propose for the wastewater discharge at December 31, Year 2. Ignore income taxes. Select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line, using only as many lines as the entry needs. Enter whole numbers.",
    ),
    journal(
      "fine-entry",
      [
        "Accounts payable",
        "Accrued environmental fine",
        "Cash",
        "Cost of goods sold",
        "Deferred tax asset",
        "Environmental fine expense",
        "Prepaid expenses",
        "Retained earnings",
      ],
      [dr("Environmental fine expense", 600000), cr("Accrued environmental fine", 600000)],
      [
        "The fine is a loss contingency that is probable and can be reasonably estimated as a range, $600,000 to $1,500,000, with no amount in it a better estimate than any other, so ASC 450 requires accruing the minimum of the range, $600,000.",
        "The October, Year 2, discharges are the condition that existed at year end, so the expense and the liability belong in Year 2. Nothing has been paid, so cash is not affected.",
      ],
    ),
    p(
      "Then complete the table below. Enter whole numbers. Assume that the team judges that, if management neither records the entry nor makes the required disclosure, the effect on the financial statements would be material but not pervasive.",
    ),
    grid("fine", [500, 330], [
      [head("Item"), head("Response")],
      [
        cell("Reasonably possible loss in excess of the accrual that the notes must disclose ($)"),
        num(
          900000,
          "When the minimum of the range is accrued, any reasonably possible loss above it is disclosed: $1,500,000 - $600,000 = $900,000.",
        ),
      ],
      [
        cell("Opinion if management refuses to record the entry or make the disclosure, all other matters resolved"),
        pick(
          [
            "Unmodified opinion with an emphasis-of-matter paragraph",
            "Qualified opinion",
            "Adverse opinion",
            "Disclaimer of opinion",
          ],
          "Qualified opinion",
          "An uncorrected material misstatement arising from noncompliance calls for a qualified or adverse opinion; because the effect is material but not pervasive, the opinion is qualified. A disclaimer is for a lack of evidence, and the evidence here is sufficient. An emphasis-of-matter paragraph cannot cure a misstatement.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00056: reliability of a system report ----------------------- */

const reliabilityAttribute = picker([
  "Completeness",
  "Accuracy",
  "Authenticity",
  "Susceptibility to management bias",
  "Relevance to the assertion being tested",
  "Timeliness",
]);

const rowException = picker([
  "Report exception: the report does not agree with the source; find the cause and extent before using the report",
  "Not a report exception: the report agrees with the invoice, but the sale may be in the wrong period; evaluate it as a possible cutoff misstatement",
  "Not an exception: the amounts agree and the quantity difference is isolated, so no further work on the report is needed",
  "Report exception: the row is not authentic, because the report and the source documents disagree; treat it as an indicator of possible fraud and tell the controller",
]);

const reportReliability: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00056",
  title: "Reliability of a system report: reconciling, checking parameters and testing rows before an analytic",
  blueprint: "III-A-2",
  skill: "Application",
  reference: "/aud/audit-evidence-and-procedures/reliability-of-data-and-information",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "ticket",
      "IT Ticket: Report SR-210",
      fields(
        ["Ticket:", "IT-4471, run report SR-210 (Sales Invoice Register) for the external auditors"],
        ["Requested by:", "Controller, Harlow Ridge Distributors Inc."],
        ["Run by:", "IT analyst, January 12, Year 3"],
      ),
      table(
        ["Parameter", "Setting used"],
        [
          ["Company code", "100 (Harlow Ridge's only operating company; code 200 is a dormant entity with no Year 2 activity)"],
          ["Document type", "INV (invoices generated by the system)"],
          ["Invoice date", "On or after 01/01/Year 2 and before 12/31/Year 2"],
          ["Posting status", "Posted to the general ledger"],
        ],
        { widths: [180, null] },
      ),
      p(
        "Output: 18,412 rows; total amount $47,955,000. SR-210 is a standard report of the ERP system, and the change log shows no changes to it since Year 0. The team tested the IT general controls over the ERP system and found them effective.",
      ),
    ),
    exhibit(
      "reconciliation",
      "Reconciliation Workpaper",
      p("**Harlow Ridge Distributors Inc., SR-210 to general ledger, year ended December 31, Year 2 (prepared by staff, incomplete)**"),
      table(
        ["Item", "Invoices", "Amount"],
        [
          ["General ledger account 4000, Sales revenue (gross)", "", "$48,620,000"],
          ["Report SR-210 (document type INV)", "18,412", "$47,955,000"],
          ["Manual invoices (document type MAN) posted to account 4000, per the manual invoice log", "36", "$512,000"],
        ],
        { widths: [null, 100, 140], align: ["left", "right", "right"] },
      ),
      ul(
        "Sales returns and allowances of $1,140,000 are recorded in account 4100, not in account 4000.",
        "The ERP system's invoice log shows invoice numbers 300001 through 318489 issued in Year 2, with no numbers voided. System and manual invoices share this sequence.",
      ),
    ),
    exhibit(
      "testing",
      "Follow-up and Sample Testing",
      p(
        "**Follow-up, January 20, Year 3.** At the team's request, IT ran SR-210 again with the same parameters except an invoice date of December 31, Year 2. Output: 41 invoices, $153,000.",
      ),
      p(
        "**Sample of rows.** The team selected 30 rows of SR-210 at random and compared each row's invoice number, invoice date, customer, quantity and amount with the invoice in the ERP system and with the signed shipping document. Twenty-eight rows agreed in every respect. The exceptions:",
      ),
      table(
        ["Row", "Per SR-210", "Per source documents"],
        [
          [
            "Row 11, invoice 306214",
            "June 14, Year 2; 200 units; $14,800",
            "Invoice dated June 14, Year 2, for 160 units, $14,800. The shipping document shows that 160 of the 200 units ordered shipped; the rest are on back order.",
          ],
          [
            "Row 23, invoice 318377",
            "December 29, Year 2; 48 units; $9,600",
            "Invoice dated December 29, Year 2, for 48 units, $9,600. The signed shipping document shows that the goods left the warehouse on January 3, Year 3.",
          ],
        ],
        { widths: [150, 170, null] },
      ),
      p(
        "**IT's explanation of row 11.** When an order ships in part, SR-210 reports the quantity ordered instead of the quantity invoiced. About 6% of Year 2 invoices were for partial shipments. The controller, whose bonus depends on gross margin, has asked to receive the team's list of exceptions.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Harlow Ridge Distributors Inc., a nonissuer that distributes plumbing and heating supplies, for the year ended December 31, Year 2. The team plans a data analytic that matches every Year 2 sales invoice with a shipping record and compares the quantity invoiced with the quantity shipped, using report SR-210 from Harlow Ridge's ERP system as the population. Before using the report, the team is testing whether it is complete and accurate.",
    ),
    p("**Part 1.** Complete the reconciliation of SR-210 to the general ledger. Enter whole numbers."),
    grid("reconcile", [600, 230], [
      [head("Item"), head("Amount")],
      [
        cell("Difference between account 4000 and the SR-210 total ($)"),
        num(
          665000,
          "$48,620,000 - $47,955,000 = $665,000. Sales returns are in account 4100, so they play no part in reconciling account 4000.",
        ),
      ],
      [
        cell("Difference remaining after the manual invoices ($)"),
        num(
          153000,
          "$665,000 - $512,000 = $153,000. The 36 manual invoices are posted to account 4000 but are document type MAN, which the INV parameter leaves out.",
        ),
      ],
      [
        cell("Number of Year 2 invoice numbers that do not appear in SR-210"),
        num(
          77,
          "The log shows 300001 through 318489: 318,489 - 300,001 + 1 = 18,489 invoices. 18,489 - 18,412 = 77, which equals the 36 manual invoices plus the 41 invoices dated December 31.",
        ),
      ],
    ]),
    p("Select the most likely cause of the difference remaining after the manual invoices."),
    grid("cause", [300, 530], [
      [head("Item"), head("Cause")],
      [
        cell("Cause of the remaining difference"),
        pick(
          [
            "The invoice date parameter left out invoices dated December 31, Year 2",
            "The report leaves out credit memos recorded in account 4100",
            "The company code parameter left out a second operating company",
            "The posting status parameter left out invoices not yet posted to the ledger",
          ],
          "The invoice date parameter left out invoices dated December 31, Year 2",
          "The date filter runs \"before 12/31/Year 2\", which drops the last day of the year; the rerun for December 31 found 41 invoices for $153,000, exactly the difference. Account 4100 is not part of account 4000, company 200 had no activity, and unposted invoices are not in the ledger either.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each procedure in column A, select in column B the attribute of reliable data that it most directly addresses. " + ANY_TIMES,
    ),
    grid("attributes", [590, 240], [
      [head("Procedure"), head("Attribute")],
      [
        cell("Comparing the number of rows in SR-210 with the invoice numbering sequence in the ERP system's invoice log"),
        reliabilityAttribute(
          "Completeness",
          "A record count checked against an unbroken numbering sequence shows whether all invoices for the period are in the report; here it found 77 missing.",
        ),
      ],
      [
        cell("Comparing the invoice date, customer, quantity and amount of each sampled row with the same fields on the invoice"),
        reliabilityAttribute(
          "Accuracy",
          "Agreeing the key fields of rows to the original documents tests whether the quantities, amounts, dates and other details in the report are right.",
        ),
      ],
      [
        cell("Having IT run the report while a team member watches, and send the output straight to the team instead of through the controller"),
        reliabilityAttribute(
          "Authenticity",
          "Obtaining the output directly from the system means it is what it claims to be and has not been altered on the way, which a file passed along by management cannot show.",
        ),
      ],
      [
        cell("Asking whether the controller, whose bonus depends on gross margin, chose the report's parameters or edited the file"),
        reliabilityAttribute(
          "Susceptibility to management bias",
          "The question is whether management had both the opportunity (choosing filters, editing the file) and the incentive (a bonus on gross margin) to shape the data.",
        ),
      ],
    ]),
    p(
      "**Part 3.** For each exception in the *Follow-up and Sample Testing* exhibit, select in column B how the team should evaluate it. Then select the team's conclusion on using SR-210. " +
        ANY_TIMES,
    ),
    grid("exceptions", [190, 640], [
      [head("Exception"), head("Evaluation")],
      [
        cell("Row 11, invoice 306214"),
        rowException(
          "Report exception: the report does not agree with the source; find the cause and extent before using the report",
          "SR-210 shows 200 units but the invoice is for 160, so the report itself is inaccurate even though the amounts agree. IT traced it to a report logic flaw that affects every partial shipment, about 6% of invoices, so the error is systematic, not isolated, and the team must deal with its extent. A disagreement between a report and its source is an accuracy problem, not by itself evidence that the row was fabricated.",
        ),
      ],
      [
        cell("Row 23, invoice 318377"),
        rowException(
          "Not a report exception: the report agrees with the invoice, but the sale may be in the wrong period; evaluate it as a possible cutoff misstatement",
          "The report agrees with the invoice in every field, so the data are reliable; the problem is in the transaction. Goods that left the warehouse on January 3, Year 3, were billed on December 29, so revenue may have been recorded early, a cutoff question for the revenue audit.",
        ),
      ],
    ]),
    grid("conclusion", [300, 530], [
      [head("Item"), head("Conclusion")],
      [
        cell("Using SR-210 for the analytic"),
        pick(
          [
            "Use SR-210 as run: it reconciles to the ledger once the manual invoices are added",
            "Before running the analytic, obtain a population that includes the December 31 and manual invoices, with correct quantities for partial shipments",
            "Run the analytic on SR-210 as run, and treat any unmatched invoices, including the partial shipments, as exceptions to investigate",
            "Use SR-210 as run, because it is a standard report that has not changed since Year 0 and the IT general controls over the ERP system are effective",
          ],
          "Before running the analytic, obtain a population that includes the December 31 and manual invoices, with correct quantities for partial shipments",
          "Data are validated before an analytic is run. The report as run omits 77 invoices ($665,000) and reports ordered rather than invoiced quantities for partial shipments, so the team needs a complete, accurate population first. Effective IT general controls and an unchanged standard report do not fix parameters and logic that are wrong, and running on an incomplete population would miss the omitted invoices entirely.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00057: investments in securities ---------------------------- */

const investmentProcedure = picker([
  "Agree the price to the closing exchange price on December 31, Year 2, and recompute the carrying amount",
  "Agree the price to the closing exchange price on the date of the auditor's report, and recompute the carrying amount at that later price",
  "Understand the pricing service's method and inputs, and compare the price with a second independent source",
  "Test management's model, its significant assumptions and data, with a valuation specialist, or develop an independent estimate",
  "Read the investee's audited financial statements and the auditor's report, and evaluate the effect of the different year-ends",
  "Inspect the security certificates at the same time as the cash count",
  "Accept the amount reported by management, because the custodian confirmed the holding directly to the auditor as of December 31, Year 2",
]);

const investmentMatter = picker([
  "Propose reducing the carrying amount at December 31, Year 2, to the later price",
  "No adjustment; evaluate whether disclosure as a nonrecognized subsequent event is needed",
  "Evaluate whether the notes disclose the securities pledged as collateral",
  "Challenge the assumptions against market and historical evidence, and evaluate whether they indicate management bias",
  "No further procedures: the custodian's confirmation is sufficient evidence for all of the relevant assertions about the bonds, including their presentation",
  "Propose reclassifying the bonds as held-to-maturity",
]);

const investments: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00057",
  title: "Investments in securities: fair value procedures, equity method and credit losses",
  blueprint: "III-E-2",
  skill: "Application",
  reference: "/aud/auditing-specific-accounts-and-transactions/auditing-cash-and-investments",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "schedule",
      "Investment Schedule",
      p("**Wyndcliff Brands Inc., investments at December 31, Year 2 (prepared by management)**"),
      table(
        ["Investment", "Classification and measurement", "Hierarchy level", "Carrying amount"],
        [
          [
            "Norwick Rail Corp. common stock, 20,000 shares, listed on a national exchange",
            "Equity security at fair value through net income",
            "Level 1",
            "$925,000",
          ],
          [
            "Merrin Energy Inc. 5% bonds due Year 9, par $2,000,000",
            "Available-for-sale debt security; amortized cost $2,000,000",
            "Level 2",
            "$1,912,000",
          ],
          [
            "U.S. Treasury notes due Year 4, par $1,500,000",
            "Held-to-maturity, at amortized cost; fair value $1,488,000",
            "Level 1 (fair value disclosed)",
            "$1,496,000",
          ],
          [
            "Fallowfield Robotics Inc. preferred stock, 8% of a private company",
            "Equity security at fair value through net income, from management's discounted cash flow model",
            "Level 3",
            "$3,400,000",
          ],
          [
            "Ardent Logistics LLC, 30% membership interest",
            "Equity method",
            "Not applicable",
            "$4,100,000 at December 31, Year 1; Year 2 entries not yet recorded",
          ],
        ],
        { widths: [null, 230, 110, 150], align: ["left", "left", "left", "right"] },
      ),
    ),
    exhibit(
      "custodian",
      "Confirmation from Custodian",
      fields(
        ["From:", "Talbot Securities LLC, custody operations"],
        ["To:", "Audit firm"],
        ["Date:", "January 15, Year 3"],
        ["Subject:", "Securities held for Wyndcliff Brands Inc. at December 31, Year 2"],
      ),
      table(
        ["Security", "Quantity or par value"],
        [
          ["Norwick Rail Corp. common stock", "20,000 shares"],
          ["Merrin Energy Inc. 5% bonds due Year 9", "Par $2,000,000"],
          ["U.S. Treasury notes due Year 4", "Par $1,500,000"],
        ],
        { widths: [null, 200] },
      ),
      p("Of the Merrin Energy bonds, par value $1,000,000 is pledged to Granite Bank as collateral for Wyndcliff's line of credit."),
    ),
    exhibit(
      "notes",
      "Audit Senior's Notes",
      ul(
        "**Norwick.** Closing price on the exchange on December 31, Year 2: $46.25. On February 10, Year 3, Norwick fell to $38.00 after announcing that a customer had canceled a major contract in January, Year 3.",
        "**Merrin.** Wyndcliff bought the bonds at par on March 1, Year 2. Ledgerline Pricing, a pricing service, prices the bonds from a matrix of trades in similar bonds; the bonds did not trade in December. Merrin's credit rating was cut by two notches in November, Year 2. Management estimates the present value of the cash flows it expects to collect, discounted at the bonds' effective interest rate, at $1,960,000. Wyndcliff does not intend to sell the bonds, and it is not more likely than not that it will be required to sell them before they recover their amortized cost.",
        "**Treasury notes.** Wyndcliff has the positive intent and ability to hold them to maturity; their fair value is below amortized cost only because market interest rates rose.",
        "**Fallowfield.** Management's model discounts projected cash flows at 9%. Published returns required by investors in comparable private robotics companies range from 14% to 16%. The projections assume revenue growth of 30% a year; Fallowfield's revenue grew 6% in Year 2.",
        "**Ardent.** Ardent's fiscal year ends September 30. Wyndcliff records its share of Ardent's results three months in arrears, consistently each year. Ardent's financial statements for the year ended September 30, Year 2, audited by Pryor Lam LLP with an unmodified opinion, report net income of $2,400,000. Ardent distributed $500,000 to its members in June, Year 2, and Wyndcliff received its 30% share in cash that month.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Wyndcliff Brands Inc., a nonissuer, for the year ended December 31, Year 2. You are planning and evaluating the work on Wyndcliff's investments, using the exhibits.",
    ),
    p(
      "**Part 1.** For each item in column A, select in column B the procedure that best provides evidence about it. " + ANY_TIMES,
    ),
    grid("procedures", [260, 570], [
      [head("Item"), head("Procedure")],
      [
        cell("Fair value of the Norwick common stock"),
        investmentProcedure(
          "Agree the price to the closing exchange price on December 31, Year 2, and recompute the carrying amount",
          "A Level 1 security has a quoted price in an active market, so the auditor agrees it to an independent source as of the measurement date and recomputes 20,000 × $46.25 = $925,000. Fair value is measured at December 31, not at the report date, and a custodian's confirmation supports existence, not fair value.",
        ),
      ],
      [
        cell("Fair value of the Merrin bonds"),
        investmentProcedure(
          "Understand the pricing service's method and inputs, and compare the price with a second independent source",
          "The bonds are Level 2, priced by a service from trades in similar bonds because the bonds themselves did not trade. The auditor evaluates how the service built the price and often compares it with a second source.",
        ),
      ],
      [
        cell("Fair value of the Fallowfield preferred stock"),
        investmentProcedure(
          "Test management's model, its significant assumptions and data, with a valuation specialist, or develop an independent estimate",
          "A Level 3 value comes from management's model with unobservable inputs, so the auditor tests the method, significant assumptions and data, often with a valuation specialist, or develops an independent estimate.",
        ),
      ],
      [
        cell("Wyndcliff's share of Ardent's net income"),
        investmentProcedure(
          "Read the investee's audited financial statements and the auditor's report, and evaluate the effect of the different year-ends",
          "For an equity method investment, the evidence is the investee's financial statements: the auditor reads the audited statements and the report and evaluates the three-month difference in year-ends. Under AU-C 600 as amended by SAS No. 149, Ardent is a component of the group, so the team also decides whether this work gives sufficient appropriate evidence or more is needed.",
        ),
      ],
    ]),
    p("**Part 2.** Enter each amount for Year 2. Enter whole numbers."),
    grid("amounts", [600, 230], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Wyndcliff's equity in Ardent's net income"),
        num(720000, "Ardent's net income for its year ended September 30, Year 2, recorded three months in arrears: $2,400,000 × 30% = $720,000."),
      ],
      [
        cell("Carrying amount of the investment in Ardent at December 31, Year 2"),
        num(
          4670000,
          "Distributions received reduce the investment: $4,100,000 + $720,000 - ($500,000 × 30%) = $4,100,000 + $720,000 - $150,000 = $4,670,000.",
        ),
      ],
      [
        cell("Credit loss on the Merrin bonds recognized in net income"),
        num(
          40000,
          "Wyndcliff does not intend to sell and is not likely to be required to, so only the credit loss goes to net income: amortized cost $2,000,000 - present value of expected cash flows $1,960,000 = $40,000. That is within the cap of $2,000,000 - $1,912,000 = $88,000.",
        ),
      ],
      [
        cell("Decline in fair value of the Merrin bonds reported in other comprehensive income"),
        num(
          48000,
          "The total decline is $2,000,000 - $1,912,000 = $88,000. The $40,000 credit loss goes to net income and the rest, $88,000 - $40,000 = $48,000, to other comprehensive income.",
        ),
      ],
    ]),
    p("**Part 3.** For each matter in column A, select in column B the auditor's response. " + ANY_TIMES),
    grid("matters", [260, 570], [
      [head("Matter"), head("Response")],
      [
        cell("Talbot Securities' note on the Merrin bonds"),
        investmentMatter(
          "Evaluate whether the notes disclose the securities pledged as collateral",
          "The confirmation reports that $1,000,000 of par value is pledged to Granite Bank, a restriction that affects rights and must be disclosed. Confirming quantities does not show that the disclosure is there.",
        ),
      ],
      [
        cell("Norwick's price on February 10, Year 3"),
        investmentMatter(
          "No adjustment; evaluate whether disclosure as a nonrecognized subsequent event is needed",
          "Fair value is measured as of December 31 using conditions at that date. The fall followed a contract canceled in January, Year 3, a new condition, so the December 31 amount stands; a significant decline may call for disclosure as a nonrecognized subsequent event.",
        ),
      ],
      [
        cell("Fallowfield model assumptions"),
        investmentMatter(
          "Challenge the assumptions against market and historical evidence, and evaluate whether they indicate management bias",
          "A 9% discount rate against market returns of 14% to 16%, and 30% growth against 6% actual, both push the value up. Assumptions inconsistent with market data and history are indicators of possible bias that the auditor must challenge before accepting the Level 3 value.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00058: inventory observation memo ---------------------------- */

const inventoryObservation: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00058",
  title: "Inventory observation: reviewing a draft memo on test counts, consignment and a rollforward",
  blueprint: "III-E-3",
  skill: "Evaluation",
  reference: "/aud/auditing-specific-accounts-and-transactions/auditing-inventory-and-cost-of-sales",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "instructions",
      "Physical Inventory Instructions (Excerpt)",
      p("**Alder Creek Garden Supply Inc., instructions for the physical inventory, October 31, Year 2**"),
      ol(
        "The count takes place on October 31, Year 2, at the Brookfield warehouse. Shipping and receiving stop at 6:00 a.m. and resume when the count is complete.",
        "Two-person teams count every item and record quantities on prenumbered tags 4001 to 4850. Voided tags are kept.",
        "Pottery held for Verdant Pottery Co. on consignment is stored in Bay 12 and marked with orange \"Not owned\" tags. Do not count it.",
        "Count teams note damaged or expired goods on the tag.",
        "Goods held on consignment by Pinecrest Nursery are not in the warehouse. The inventory accountant adds them to the final listing from the consignment records ($210,000 at cost).",
      ),
    ),
    exhibit(
      "observation",
      "Observation Notes",
      p("**Prepared by the staff auditor during the count, October 31, Year 2**"),
      ul(
        "Arrived 6:00 a.m. Shipping and receiving stopped; 14 count teams.",
        "Last receiving report used before the count: RR-8841. Last shipping document: BL-22917. Last sales invoice issued: 77120.",
        "Test counts: 25 items selected on the floor and traced to tags; 25 tags selected and the items located on the floor. Two differences (tags 4318 and 4602), both recounted with the team and the tags corrected. No other differences.",
        "Bay 12: Verdant pottery segregated with orange tags; not counted.",
        "Aisle 30: 60 pallets of Grow-Rite fertilizer, a discontinued product, with bags stamped \"Best by June, Year 2\". Counted and tagged; no damage noted on the tags.",
        "Tags 4001 to 4812 used, including 3 voided; tags 4813 to 4850 unused. All tags accounted for.",
        "The warehouse's fire suppression system was inspected in September, Year 2.",
      ),
    ),
    exhibit(
      "rollforward",
      "Rollforward Data",
      p("**Alder Creek Garden Supply Inc., prepared by the inventory accountant, January 15, Year 3**"),
      table(
        ["Item", "Amount"],
        [
          ["Inventory per final count listing, October 31, Year 2, at cost (including goods at Pinecrest Nursery)", "$3,860,000"],
          ["Purchases received, November 1 to December 31, Year 2 (receiving reports RR-8842 to RR-9107)", "$1,420,000"],
          ["Net sales, November 1 to December 31, Year 2", "$2,300,000"],
          ["Gross margin percentage, Year 2 to date (stable all year)", "30%"],
          ["Inventory per perpetual records, December 31, Year 2", "$3,742,000"],
        ],
        { widths: [null, 140], align: ["left", "right"] },
      ),
      p(
        "Performance materiality for the audit is $150,000. The audit plan sets $30,000 as the largest difference between the rollforward and the perpetual records that may be accepted without investigation.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Alder Creek Garden Supply Inc., a nonissuer that distributes garden products, for the year ended December 31, Year 2. Alder Creek keeps perpetual inventory records, which the team has found reliable, and took its physical inventory on October 31, Year 2. A staff auditor drafted the memo below on the observation and the rollforward to year end.",
    ),
    p("As the audit senior, review the memo against the exhibits and professional standards."),
    p(REVISE),
    review(
      "memo",
      rfields(
        ["To:", "Audit file, Alder Creek Garden Supply Inc."],
        ["From:", "Staff auditor"],
        ["Date:", "January 22, Year 3"],
        ["Subject:", "Inventory observation and rollforward (DRAFT)"],
      ),
      rp(
        "**Scope.** Alder Creek's warehouse staff counted the inventory at the Brookfield warehouse on October 31, Year 2, under management's written instructions, and we observed the count. Because the count took place two months before year end, ",
        segment(
          "gap",
          "no procedures are needed for the period between the count and December 31, since Alder Creek's perpetual records are reliable.",
          [
            "we will obtain evidence that changes in inventory between the count and December 31 were properly recorded, as described below.",
            "we will observe a second full count on December 31, Year 2, instead of testing the inventory activity between the count date and year end.",
          ],
          "we will obtain evidence that changes in inventory between the count and December 31 were properly recorded, as described below.",
          "When the count is taken before year end, AU-C 501 requires evidence that changes between the count date and year end were properly recorded, usually by a rollforward. Reliable perpetual records are what make an early count acceptable; they do not remove the requirement, and a second full count is not required.",
        ),
      ),
      rp(
        "**Test counts.** We selected 25 items on the warehouse floor and traced them to the count tags, ",
        segment(
          "floor-to-tag",
          "to test the completeness of the count.",
          ["to test the existence of the inventory recorded.", "to test the valuation of the inventory."],
          "original",
          "Starting from the goods and looking for them on the tags shows whether everything on hand was recorded, which tests completeness. Existence runs the other way, and test counts say nothing about cost.",
        ),
        " We also selected 25 tags and located the items on the floor, ",
        segment(
          "tag-to-floor",
          "to test whether the quantities were priced correctly.",
          ["to test the existence of the inventory recorded.", "to test the completeness of the count."],
          "to test the existence of the inventory recorded.",
          "Starting from the recorded tags and finding the goods shows that what was recorded exists. Tags carry quantities, not prices, so they cannot test pricing, and completeness is tested from the floor.",
        ),
        " Two test counts differed from the tags; both were recounted with the count team and the tags corrected.",
      ),
      rp(
        "**Cutoff.** ",
        segment(
          "cutoff",
          "We recorded the number of the last sales invoice issued before the count, 77120, for use in our cutoff tests.",
          [
            "We recorded the numbers of the last receiving report (RR-8841) and the last shipping document (BL-22917) used before the count, for use in our cutoff tests.",
            "We recorded no receiving, shipping or invoice numbers at the count, because cutoff is tested only at year end, December 31, Year 2, when the rollforward is complete.",
          ],
          "We recorded the numbers of the last receiving report (RR-8841) and the last shipping document (BL-22917) used before the count, for use in our cutoff tests.",
          "Inventory cutoff depends on when goods physically came in and went out, so the auditor records the last receiving and shipping documents used before the count. A sales invoice can be dated apart from the shipment, and cutoff matters at the count date as well as at year end.",
        ),
      ),
      rp(
        "**Consigned goods.** ",
        segment(
          "verdant",
          "The Verdant Pottery goods in Bay 12 were included in the count because they are stored in Alder Creek's warehouse.",
          [
            "The Verdant Pottery goods in Bay 12 were properly excluded from the count, because they belong to Verdant Pottery, the consignor.",
            "The Verdant Pottery goods in Bay 12 were excluded from the count, and Alder Creek will record them in inventory when the consignment period ends.",
          ],
          "The Verdant Pottery goods in Bay 12 were properly excluded from the count, because they belong to Verdant Pottery, the consignor.",
          "Goods held for a consignor belong to the consignor, whatever their location; the notes confirm they were segregated and not counted. Alder Creek records them only if and when it buys them.",
        ),
        " ",
        segment(
          "pinecrest",
          "Goods held on consignment by Pinecrest Nursery, $210,000 at cost, are excluded from inventory because they are not in Alder Creek's warehouse.",
          [
            "Goods held on consignment by Pinecrest Nursery, $210,000 at cost, belong to Alder Creek and are included in inventory; we will confirm their quantities and condition with Pinecrest Nursery.",
            "Goods held on consignment by Pinecrest Nursery, $210,000 at cost, are included in inventory; no further procedures are needed because the inventory accountant added them from the consignment records.",
          ],
          "Goods held on consignment by Pinecrest Nursery, $210,000 at cost, belong to Alder Creek and are included in inventory; we will confirm their quantities and condition with Pinecrest Nursery.",
          "Goods shipped out on consignment still belong to the consignor, Alder Creek, and the instructions add them to the listing. Because the team did not see them, it obtains evidence of their existence and condition, usually by confirming with the party holding them; the client's own records are not enough.",
        ),
      ),
      rp(
        "**Condition.** We noted 60 pallets of discontinued Grow-Rite fertilizer with bags stamped \"Best by June, Year 2\". ",
        segment(
          "fertilizer",
          "Because the pallets were counted and tagged, no further work is needed on them.",
          [
            "We will inquire of management about these goods and evaluate whether they should be written down to net realizable value.",
            "We will exclude these goods from inventory and propose writing them off, because expired goods cannot be sold to customers.",
          ],
          "We will inquire of management about these goods and evaluate whether they should be written down to net realizable value.",
          "Counting them supports existence only. Discontinued, expired goods are a valuation question: the auditor inquires and evaluates whether cost exceeds net realizable value. Alder Creek still owns them, so they are not simply excluded.",
        ),
      ),
      rp(
        "**Rollforward.** Starting from the count and adding purchases received and deducting the cost of goods sold from November 1 to December 31, inventory at December 31, Year 2, is expected to be ",
        segment(
          "expected",
          "$3,670,000,",
          ["$2,980,000,", "$4,590,000,"],
          "original",
          "Cost of goods sold is net sales × (1 - 30%) = $2,300,000 × 70% = $1,610,000, so $3,860,000 + $1,420,000 - $1,610,000 = $3,670,000. Deducting sales at selling price gives $2,980,000, and deducting only the gross margin gives $4,590,000.",
        ),
        " ",
        segment(
          "difference",
          "which is $72,000 less than the perpetual records. Because the difference is below performance materiality of $150,000, we accept the perpetual records.",
          [
            "which is $72,000 less than the perpetual records. We will investigate the difference before accepting the December 31 balance.",
            "which is $72,000 less than the perpetual records. We will propose an adjustment to reduce inventory by $72,000.",
          ],
          "which is $72,000 less than the perpetual records. We will investigate the difference before accepting the December 31 balance.",
          "$3,742,000 - $3,670,000 = $72,000, more than the $30,000 the audit plan allows without investigation, so the team must find its cause before accepting the year-end balance. Comparing it with performance materiality is the wrong test. The rollforward is an expectation built on an average margin, so proposing a $72,000 adjustment before finding the cause would be premature.",
        ),
      ),
      rp(
        "**Conclusion.** ",
        segment(
          "conclusion",
          "Based on our observation, inventory is fairly stated at December 31, Year 2.",
          [
            "Based on our observation, inventory exists and is properly valued at December 31, Year 2.",
            "Based on our observation, no further inventory procedures are needed.",
          ],
          "delete",
          "Observing an October 31 count gives evidence about existence and condition at that date; it cannot support a conclusion on December 31 inventory as a whole, and work on valuation, cutoff, the consigned goods and the rollforward difference is still open. Each version overstates what the observation shows, so the sentence is removed.",
        ),
      ),
    ),
  ],
};

/* ---- TBS-AUD-00059: single audit compliance testing ---------------------- */

const complianceRequirement = picker([
  "Activities allowed or unallowed",
  "Allowable costs/cost principles",
  "Cash management",
  "Eligibility",
  "Matching, level of effort, earmarking",
  "Period of performance",
  "Procurement and suspension and debarment",
  "Reporting",
  "Subrecipient monitoring",
]);

const findingReporting = picker([
  "Federal award finding: likely questioned costs exceed $25,000",
  "Federal award finding: known questioned costs exceed $25,000",
  "Federal award finding: material noncompliance",
  "Federal award finding: known fraud affecting a federal award",
  "Federal award finding: significant deficiency in internal control over compliance",
  "Not required to be reported as a federal award finding",
]);

const complianceOpinion = picker(["Unmodified", "Qualified", "Adverse", "Disclaimer of opinion"]);

const singleAuditCompliance: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00059",
  title: "Single audits: compliance requirements, questioned costs and reportable findings",
  blueprint: "III-E-6",
  skill: "Application",
  reference: "/aud/attestation-and-review-engagements/uniform-guidance-for-single-audits",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "guide",
      "Single Audit Guide (Excerpt)",
      p("**Firm methodology: questioned costs and audit findings under the Uniform Guidance (2 CFR 200, Subpart F, as revised in 2024)**"),
      ol(
        "**Questioned costs.** A questioned cost is an amount expended or received from a federal award that, in the auditor's judgment, is noncompliant or suspected noncompliant with federal statutes, regulations or the terms and conditions of the award; lacked adequate documentation to support compliance at the time of the audit; or appeared unreasonable and did not reflect the actions a prudent person would take.",
        "**Known and likely questioned costs.** Known questioned costs are those the auditor specifically identifies. Likely questioned costs are the auditor's best estimate of total questioned costs for a type of compliance requirement, including the known questioned costs. The firm projects questioned costs found in a sample to the population in proportion to the dollars tested.",
        "**Audit findings.** The auditor reports as federal award findings, among other matters: significant deficiencies and material weaknesses in internal control over major programs; material noncompliance with the provisions of federal statutes, regulations or the terms of federal awards related to a major program; known questioned costs when known or likely questioned costs are greater than $25,000 for a type of compliance requirement for a major program; and known or likely fraud affecting a federal award.",
      ),
    ),
    exhibit(
      "planning",
      "Single Audit Planning Summary",
      p("**Corran Valley Workforce Alliance, fiscal year ended June 30, Year 3**"),
      ul(
        "Total federal awards expended: $7,900,000. Type A threshold: $1,000,000. Corran Valley is not a low-risk auditee.",
        "Major programs: Workforce Innovation and Opportunity Act (WIOA) Adult Program, $3,600,000, received from the state workforce agency; Head Start, $2,100,000, received directly from the U.S. Department of Health and Human Services.",
        "Head Start requires a non-federal share of 20% of the program's total costs, which Corran Valley meets mostly with donated space and volunteer hours.",
        "Corran Valley's audit committee has asked for a draft of the reporting package by December 15, Year 3.",
      ),
    ),
    exhibit(
      "results",
      "Compliance Testing Results",
      table(
        ["Ref.", "Program and compliance requirement", "Population and sample", "Results"],
        [
          [
            "A",
            "WIOA Adult: allowable costs/cost principles",
            "1,450 nonpayroll disbursements totaling $1,800,000; a sample of 60 totaling $300,000",
            "$9,000 unallowable: entertainment and alcohol at a staff holiday party ($3,400) and dues to an association whose primary purpose is lobbying ($5,600).",
          ],
          [
            "B",
            "WIOA Adult: eligibility",
            "Training costs of $720,000 for 410 participants; a sample of 40 participants with training costs of $104,000",
            "Two participants did not meet the program's income limit. Training costs paid for them: $2,600.",
          ],
          [
            "C",
            "Head Start: cash management",
            "All 24 drawdowns, totaling $2,100,000",
            "Three drawdowns totaling $410,000 were made 25 to 40 days before the related costs were paid. The costs were allowable, and there are no questioned costs.",
          ],
          [
            "D",
            "Head Start: allowable costs/cost principles (data analytics on all disbursements)",
            "All 3,870 disbursements",
            "A family services worker created two fictitious families and charged $6,800 of emergency assistance vouchers to the program, which she cashed. No other fictitious payees were found.",
          ],
        ],
        { widths: [45, 190, 220, null] },
      ),
      p(
        "The engagement team judges the noncompliance in item C to be material to the Head Start program but not pervasive, and the noncompliance in items A, B and D not to be material to either program. For items A through D, the team found no significant deficiencies or material weaknesses in internal control over compliance.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is performing the single audit of Corran Valley Workforce Alliance, a nongovernmental not-for-profit organization, for its fiscal year ended June 30, Year 3. The Uniform Guidance as revised in 2024 applies. You are completing the compliance work on the two major programs, using the exhibits.",
    ),
    p(
      "**Part 1.** For each procedure performed on a major program, select the type of compliance requirement in the OMB Compliance Supplement that it tests. " +
        ANY_TIMES,
    ),
    grid("requirements", [520, 310], [
      [head("Procedure"), head("Compliance requirement")],
      [
        cell("Compared the date of each drawdown of federal cash with the dates the related costs were paid"),
        complianceRequirement(
          "Cash management",
          "Cash management requires federal funds to be drawn in a way that minimizes the time between drawdown and payment, so the auditor compares drawdown and payment dates.",
        ),
      ],
      [
        cell("Agreed a sample of participant files to the program's income limits and proof of residency"),
        complianceRequirement(
          "Eligibility",
          "Eligibility requires that only qualifying individuals receive the program's benefits, tested by agreeing participant files to the eligibility criteria.",
        ),
      ],
      [
        cell("Checked each contractor paid from program funds against the federal list of suspended and debarred parties"),
        complianceRequirement(
          "Procurement and suspension and debarment",
          "Federal funds may not be paid to suspended or debarred parties, a part of the procurement and suspension and debarment requirement.",
        ),
      ],
      [
        cell("Agreed the value of donated space and volunteer hours to the 20% non-federal share that Head Start requires"),
        complianceRequirement(
          "Matching, level of effort, earmarking",
          "A required non-federal share of program costs is a matching requirement, tested by agreeing the contributions counted toward it to support.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Using the *Compliance Testing Results* and the firm's projection method, enter the likely questioned costs for items A and B. Enter whole numbers.",
    ),
    grid("likely", [600, 230], [
      [head("Item"), head("Likely questioned costs ($)")],
      [
        cell("A. WIOA Adult: allowable costs/cost principles"),
        num(54000, "Known questioned costs ÷ dollars tested × population: $9,000 ÷ $300,000 × $1,800,000 = $54,000, which includes the $9,000 found."),
      ],
      [
        cell("B. WIOA Adult: eligibility"),
        num(18000, "$2,600 ÷ $104,000 × $720,000 = $18,000, including the $2,600 found."),
      ],
    ]),
    p(
      "**Part 3.** For each item in the *Compliance Testing Results* exhibit, select how it is reported in the schedule of findings and questioned costs. " +
        ANY_TIMES,
    ),
    grid("findings", [300, 530], [
      [head("Item"), head("Reporting")],
      [
        cell("A. WIOA Adult: allowable costs/cost principles"),
        findingReporting(
          "Federal award finding: likely questioned costs exceed $25,000",
          "The noncompliance is not material and no significant deficiency was found, but likely questioned costs of $54,000 exceed $25,000 for this type of compliance requirement, so a finding is required even though known questioned costs are only $9,000, which is under the threshold on its own.",
        ),
      ],
      [
        cell("B. WIOA Adult: eligibility"),
        findingReporting(
          "Not required to be reported as a federal award finding",
          "Known ($2,600) and likely ($18,000) questioned costs are both $25,000 or less, the noncompliance is not material, and no significant deficiency or material weakness was found, so none of the reporting criteria is met. The program's $3,600,000 of expenditures does not enter the test.",
        ),
      ],
      [
        cell("C. Head Start: cash management"),
        findingReporting(
          "Federal award finding: material noncompliance",
          "Drawing $410,000 25 to 40 days early is noncompliance that the team judges material to Head Start. Material noncompliance related to a major program is a finding even with no questioned costs.",
        ),
      ],
      [
        cell("D. Head Start: fictitious families"),
        findingReporting(
          "Federal award finding: known fraud affecting a federal award",
          "Known or likely fraud affecting a federal award is always reported, whatever the amount. The $6,800 is below the $25,000 test and not material, but the fraud alone requires the finding.",
        ),
      ],
    ]),
    p("Complete the table below. Enter whole numbers."),
    grid("finding-a", [600, 230], [
      [head("Item"), head("Response")],
      [
        cell("Questioned costs reported in the finding for item A ($)"),
        num(
          9000,
          "When likely questioned costs exceed $25,000, the finding reports the known questioned costs, the $9,000 specifically identified. The $54,000 projection decides whether a finding is needed; it is not the amount reported, and adding the two would count the $9,000 twice.",
        ),
      ],
      [
        cell("Opinion on compliance for the WIOA Adult Program"),
        complianceOpinion(
          "Unmodified",
          "Noncompliance is judged against each major program. The WIOA Adult noncompliance in items A and B is not material to that program, so its opinion is unmodified even though item A is reported as a finding.",
        ),
      ],
      [
        cell("Opinion on compliance for the Head Start program"),
        complianceOpinion(
          "Qualified",
          "Noncompliance with a direct and material compliance requirement that is material but not pervasive to the program calls for a qualified opinion on that program. Adverse would require pervasive noncompliance, and a disclaimer a lack of evidence.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00060: agreed-upon procedures report ------------------------ */

const agreedUponProcedures: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00060",
  title: "Agreed-upon procedures report under AT-C 215: revising a draft",
  blueprint: "IV-B-2",
  skill: "Application",
  reference: "/aud/attestation-and-review-engagements/attestation-engagements",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "letter",
      "Engagement Letter (Excerpt)",
      fields(
        ["From:", "Fairweather & Quint LLP, Richmond, Virginia"],
        ["To:", "Credit Committee, Northgate Community Bank"],
        ["Date:", "April 2, Year 3"],
      ),
      p(
        "Northgate Community Bank has engaged us to perform the procedures listed below on the schedule of resident accounts receivable and the covenant compliance certificate of Maplecrest Senior Living Inc. as of March 31, Year 3. Maplecrest prepared both documents and is responsible for them. The procedures are to assist the bank in evaluating Maplecrest's request to renew its $14,000,000 line of credit.",
      ),
      ol(
        "Foot the schedule of resident accounts receivable and compare its total with general ledger account 1200.",
        "Select 30 resident accounts from the schedule and compare each balance with the resident's invoices and cash receipts.",
        "Recompute the debt service coverage ratio from the amounts in the covenant compliance certificate and compare it with the ratio stated in the certificate.",
      ),
      ul(
        "Northgate Community Bank will acknowledge, before we issue our report, that the procedures are appropriate for its purpose.",
        "As agreed with Northgate Community Bank, differences of $250 or less found in procedure 2 will not be reported, and our report will describe this threshold.",
        "Because the procedures were designed for the bank's purpose, our report will include an alert restricting its use to Northgate Community Bank and Maplecrest Senior Living Inc.",
      ),
    ),
    exhibit(
      "findings",
      "Summary of Results",
      p("**Workpaper prepared by the engagement senior, April 24, Year 3**"),
      table(
        ["Procedure", "Result"],
        [
          ["1", "The schedule foots to $1,286,400, which agrees with account 1200."],
          [
            "2",
            "Twenty-six balances agreed. Differences: account 1068, $120; account 1147, $640; account 1219, $180; account 1302, $2,150.",
          ],
          [
            "3",
            "Net operating income of $3,144,000 ÷ debt service of $2,400,000 = 1.31. The certificate states 1.31. The loan agreement requires at least 1.25.",
          ],
        ],
        { widths: [100, null] },
      ),
      ul(
        "Northgate Community Bank signed its acknowledgment that the procedures are appropriate for its purpose on April 3, Year 3.",
        "The firm is independent of Maplecrest Senior Living Inc. Northgate Community Bank's credit committee meets on May 5, Year 3, to decide on the renewal.",
        "Maplecrest operates three senior living communities with 412 residents.",
      ),
    ),
  ],
  body: [
    p(
      "Fairweather & Quint LLP has performed an agreed-upon procedures engagement under AT-C 215, as revised by SSAE 19, for Northgate Community Bank on documents prepared by Maplecrest Senior Living Inc. A staff accountant drafted the report below. As the engagement senior, review it against the exhibits and the attestation standards.",
    ),
    p(REVISE),
    review(
      "report",
      rp(
        segment(
          "title",
          "Report on Agreed-Upon Procedures",
          ["Independent Accountant's Report", "Independent Accountant's Review Report"],
          "Independent Accountant's Report",
          "An agreed-upon procedures report must have a title that includes the word \"independent\", such as \"Independent Accountant's Report\". The original title leaves it out, and a review report title misdescribes an engagement that gives no assurance.",
        ),
      ),
      rp("To the Credit Committee of Northgate Community Bank"),
      rp(
        "We have performed the procedures enumerated below on the schedule of resident accounts receivable and the covenant compliance certificate of Maplecrest Senior Living Inc. as of March 31, Year 3. ",
        segment(
          "responsible",
          "Northgate Community Bank is responsible for the schedule and the certificate.",
          [
            "Maplecrest Senior Living Inc. is responsible for the schedule and the certificate.",
            "We are responsible for the schedule and the certificate.",
            "Northgate Community Bank and Maplecrest Senior Living Inc. are jointly responsible for the schedule and the certificate.",
          ],
          "Maplecrest Senior Living Inc. is responsible for the schedule and the certificate.",
          "The report identifies the responsible party, here Maplecrest, which prepared the documents and is responsible for them. Northgate is the engaging party and is not responsible for the documents, alone or jointly, and the practitioner is never responsible for the subject matter.",
        ),
      ),
      rp(
        "Northgate Community Bank has agreed to and acknowledged that the procedures performed are appropriate to meet the intended purpose of assisting the bank in evaluating Maplecrest Senior Living Inc.'s request to renew its line of credit. This report may not be suitable for any other purpose. The procedures performed may not address all the items of interest to a user of this report and may not meet the needs of all users of this report and, as such, users are responsible for determining whether the procedures performed are appropriate for their purposes.",
      ),
      rp("The procedures and the associated findings are as follows:"),
      rp(
        "1. We footed the schedule of resident accounts receivable and compared its total with general ledger account 1200. ",
        segment(
          "finding-1",
          "We found no exceptions as a result of this procedure.",
          [
            "Based on this procedure, the schedule is fairly stated in all material respects.",
            "Nothing came to our attention that caused us to believe that the schedule is materially misstated.",
          ],
          "original",
          "A finding states the factual result of the procedure. The schedule footed and agreed with account 1200, so \"no exceptions\" is right. \"Fairly stated\" is an opinion and \"nothing came to our attention\" is a review conclusion, and an AUP report gives neither.",
        ),
      ),
      rp(
        "2. We selected 30 resident accounts from the schedule and compared each balance with the resident's invoices and cash receipts. ",
        segment(
          "finding-2",
          "We found that the resident balances were fairly stated in all material respects.",
          [
            "We found four differences, totaling $3,090: account 1068 ($120), account 1147 ($640), account 1219 ($180) and account 1302 ($2,150). We reported every difference we found, whatever its amount.",
            "We found two differences of more than $250: account 1147 ($640) and account 1302 ($2,150). As agreed with Northgate Community Bank, differences of $250 or less were not reported.",
            "We found two differences of more than $250: account 1147 ($640) and account 1302 ($2,150).",
          ],
          "We found two differences of more than $250: account 1147 ($640) and account 1302 ($2,150). As agreed with Northgate Community Bank, differences of $250 or less were not reported.",
          "Findings are reported in full unless the engaging party agreed to a threshold for reporting exceptions, and then the report describes the threshold. The bank agreed that differences of $250 or less would not be reported, so the report lists the $640 and $2,150 differences and states the threshold; without that description, users would take the two differences to be the only ones found. Listing all four ignores the agreed terms.",
        ),
      ),
      rp(
        "3. We recomputed the debt service coverage ratio from the amounts in the covenant compliance certificate and compared it with the ratio stated in the certificate. ",
        segment(
          "finding-3",
          "We recomputed the ratio as 1.31, which exceeds the 1.25 minimum, and in our opinion Maplecrest Senior Living Inc. complied with the covenant.",
          [
            "We recomputed the ratio as 1.31, which agreed with the ratio stated in the certificate.",
            "We recomputed the ratio, which appeared reasonable.",
          ],
          "We recomputed the ratio as 1.31, which agreed with the ratio stated in the certificate.",
          "The procedure was to recompute the ratio and compare it with the certificate, so the finding states the recomputed ratio and the result of the comparison: $3,144,000 ÷ $2,400,000 = 1.31, which agrees. An opinion on covenant compliance, or a vague word such as \"reasonable\", implies assurance the engagement does not give.",
        ),
      ),
      rp(
        "We were engaged by Northgate Community Bank to perform this agreed-upon procedures engagement and conducted our engagement in accordance with ",
        segment(
          "standards",
          "auditing standards generally accepted in the United States of America.",
          [
            "attestation standards established by the AICPA.",
            "Statements on Standards for Accounting and Review Services issued by the AICPA.",
          ],
          "attestation standards established by the AICPA.",
          "Agreed-upon procedures engagements are performed under the AICPA's attestation standards (AT-C 215). GAAS govern audits, and the SSARSs govern preparation, compilation and review of financial statements.",
        ),
        " ",
        segment(
          "no-opinion",
          "We were not engaged to and did not conduct an examination or review engagement, the objective of which would be the expression of an opinion or conclusion, respectively, on the schedule and the certificate. Accordingly, we do not express such an opinion or conclusion.",
          [
            "We conducted a review engagement, which is substantially less in scope than an examination, the objective of which is the expression of an opinion on the schedule and the certificate. Accordingly, we express limited assurance on the schedule and the certificate based on our review.",
            "Our procedures were sufficient for us to express an opinion on the schedule and the certificate, which is presented above.",
          ],
          "original",
          "An AUP report states that the practitioner did not perform an examination or review and expresses no opinion or conclusion. The engagement gives no assurance at all, limited or reasonable.",
        ),
        " Had we performed additional procedures, other matters might have come to our attention that would have been reported to you.",
      ),
      rp(
        "We are required to be independent of ",
        segment(
          "independence",
          "Northgate Community Bank",
          ["Maplecrest Senior Living Inc.", "both Northgate Community Bank and Maplecrest Senior Living Inc."],
          "Maplecrest Senior Living Inc.",
          "Under the modified independence rules for agreed-upon procedures, the practitioner must be independent of the responsible party, Maplecrest, and the report says so. The requirement does not extend to the engaging party, so the report does not name Northgate.",
        ),
        " and to meet our other ethical responsibilities, in accordance with the relevant ethical requirements related to our agreed-upon procedures engagement.",
      ),
      rp(
        segment(
          "restriction",
          "This report is intended solely for the information and use of Northgate Community Bank and Maplecrest Senior Living Inc., and is not intended to be and should not be used by anyone other than these specified parties.",
          [
            "Because this is an agreed-upon procedures report, AT-C 215 requires that its use be restricted to Northgate Community Bank and Maplecrest Senior Living Inc., the parties that agreed to the procedures, and it should not be used by anyone else.",
            "This report is a matter of public record, and its distribution is not limited.",
          ],
          "original",
          "Under SSAE 19 an AUP report is not automatically restricted, but the practitioner may add an alert, as the engagement letter says the firm will because the procedures were designed for the bank. The alternative wrongly says AT-C 215 requires the restriction.",
        ),
      ),
      rp(
        segment(
          "recommendation",
          "Based on the findings above, we recommend that Northgate Community Bank renew Maplecrest Senior Living Inc.'s line of credit.",
          [
            "Based on the findings above, Maplecrest Senior Living Inc. qualifies for renewal of its line of credit.",
            "Based on the findings above, we have no reason to believe that the line of credit should not be renewed.",
          ],
          "delete",
          "Users draw their own conclusions from the findings. A recommendation, a conclusion that Maplecrest qualifies, or negative assurance about the renewal all go beyond reporting procedures and findings, so the sentence is removed.",
        ),
      ),
      rp("Fairweather & Quint LLP\nRichmond, Virginia\nApril 28, Year 3"),
    ),
  ],
};

export const simulations: TbsQuestion[] = [
  qualityManagement,
  governmentIndependence,
  skepticism,
  understandingEntity,
  lawsAndRegulations,
  reportReliability,
  investments,
  inventoryObservation,
  singleAuditCompliance,
  agreedUponProcedures,
];
