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

const REVIEW_DIRECTIONS =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

const security = "/isc/security/security-testing";
const confidentiality = "/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy";
const incidents = "/isc/confidentiality-privacy-and-incident-response/incident-response";

/* ---- TBS-ISC-00031: phishing simulation results ------------------------- */

const weakness = picker([
  "Not all required personnel complete the training",
  "Training content is not kept current",
  "Content does not address role-specific risks",
  "Repeat clickers are not followed up as required",
  "Results are not tracked or reported",
  "No weakness indicated",
]);

/* ---- TBS-ISC-00033: choosing a protection technique --------------------- */

const technique = picker([
  "Static data masking",
  "Dynamic data masking",
  "Scrambling (shuffling)",
  "Tokenization",
  "Pseudonymization",
  "Anonymization",
  "Salted hashing with a password-hashing function",
  "SHA-256 hashing",
  "Symmetric encryption (AES-256)",
  "Asymmetric encryption with the recipient's public key",
  "Asymmetric encryption with the sender's private key",
]);

const pciScope = picker([
  "In scope: it stores card numbers that can be read or decrypted",
  "In scope: it can exchange tokens for card numbers",
  "Can fall outside scope: it holds only tokens and is segmented",
  "Outside scope: encryption takes stored card numbers out of scope",
]);

/* ---- TBS-ISC-00034: retention schedule exceptions ----------------------- */

const retention = picker([
  "Dispose of the records now",
  "Retain: the retention period has not ended",
  "Retain: an active legal hold covers the records",
  "No exception: disposed of on schedule",
  "Exception: disposed of before the retention period ended",
  "Exception: disposed of while a legal hold was active",
]);

const lifecycle = picker([
  "Collect only the data needed for the stated purpose",
  "Apply role-based access and least privilege",
  "Encrypt the data in transit",
  "Encrypt the data at rest",
  "Purge the drives by cryptographic erase",
  "Degauss the drives",
  "Overwrite the drives a second time",
]);

/* ---- TBS-ISC-00035: data loss prevention and classification ------------- */

const level = picker(["Public", "Internal", "Confidential", "Restricted"]);

const dlpOutcome = picker([
  "Network DLP could not read the encrypted web traffic",
  "No DLP rule covers the type of data sent",
  "The gateway could not open the protected attachment",
  "The data was in an image, which the DLP tools do not read",
  "DLP blocked the transfer as configured",
  "The transfer used the approved channel, which policy permits",
]);

/* ---- TBS-ISC-00036: SOC 2 confidentiality and privacy criteria ---------- */

const criterion = picker([
  "C1.1 Identifying and protecting confidential information",
  "C1.2 Disposing of confidential information",
  "P1 Notice",
  "P2 Choice and consent",
  "P3 Collection",
  "P4 Use, retention and disposal",
  "P5 Access",
  "P6 Disclosure and notification",
  "P7 Quality",
  "P8 Monitoring and enforcement",
]);

const finding = picker(["Design deficiency", "Operating deviation", "Not an exception"]);

/* ---- TBS-ISC-00037: breach notification and costs ----------------------- */

const notice = picker([
  "Notice required",
  "No notice: the data was encrypted and the key was not acquired",
  "No notice: no personal information as the law defines it was acquired",
  "No notice: the data has not been shown to have been misused",
]);

/* ---- TBS-ISC-00038: events, incidents and response phases -------------- */

const triage = picker([
  "Security event: log and monitor",
  "Incident: Severity 1",
  "Incident: Severity 2",
  "Incident: Severity 3",
]);

const phase = picker([
  "Preparation",
  "Detection and analysis",
  "Containment, eradication, and recovery",
  "Post-incident activity",
]);

/* ---- TBS-ISC-00040: cyber insurance ------------------------------------- */

const coverage = picker([
  "First-party coverage",
  "Third-party coverage",
  "Not covered: excluded by the policy",
  "Not covered: below the retention",
]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-ISC-00031",
    title: "Security awareness training: evaluating phishing simulation results",
    blueprint: "II-B-3",
    skill: "Application",
    reference: security,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "standard",
        "Security Awareness Standard",
        p(
          "**Larchmont Freight Systems, Inc.**\n**Standard SA-02: Security awareness training and phishing simulations**\nApproved by the chief information security officer; effective January 1, Year 1",
        ),
        ol(
          "**Scope.** This standard applies to every employee and to every contractor who has a Larchmont network account.",
          "**Annual course.** Everyone in scope on September 1 completes the annual security awareness course by October 31. People who join after September 1 complete it within 30 days after their start date.",
          "**Content.** The security awareness lead reviews the courses each year and updates them to cover current attack techniques.",
          "**Phishing simulations.** Each quarter, the security team sends a simulated phishing email to every company mailbox. For each campaign, the **click rate** is the number of users who clicked a link or opened an attachment divided by the number of emails delivered, and the **report rate** is the number of users who reported the email with the Report Phish button divided by the number of emails delivered. Emails that bounce are not delivered.",
          "**Targets.** By the fourth-quarter campaign of each year, a click rate at or below 5% and a report rate at or above 50%.",
          "**Repeat clickers.** A user who clicks in two consecutive campaigns is assigned the remedial module and must complete it within 14 days after the second campaign's send date.",
          "**Reporting.** The chief information security officer reports each campaign's results to the audit committee.",
        ),
      ),
      exhibit(
        "results",
        "Phishing Simulation Results",
        p("**Larchmont Freight Systems, Inc.**\n**Phishing simulation campaigns, Year 3**"),
        table(
          ["Campaign", "Send date", "Lure", "Sent", "Bounced", "Opened", "Clicked", "Reported"],
          [
            ["Q1", "February 11", "Failed delivery: print a new shipping label", "1,250", "50", "840", "198", "264"],
            ["Q2", "May 13", "Benefits enrollment closes Friday", "1,262", "22", "868", "136", "397"],
            ["Q3", "August 12", "Scan this QR code to keep your MFA enrolled", "1,275", "15", "913", "151", "504"],
            ["Q4", "November 12", "Vendor notice: our bank details have changed", "1,300", "20", "902", "96", "704"],
          ],
          {
            widths: [80, 100, null, 65, 75, 70, 70, 80],
            align: ["left", "left", "left", "right", "right", "right", "right", "right"],
          },
        ),
        p("**Fourth-quarter campaign by department**"),
        table(
          ["Department", "Delivered", "Clicked"],
          [
            ["Accounts payable and treasury", "40", "14"],
            ["Dispatch and operations", "620", "41"],
            ["Sales", "210", "18"],
            ["Corporate and IT", "410", "23"],
            ["**Total**", "**1,280**", "**96**"],
          ],
          { widths: [null, 120, 120], align: ["left", "right", "right"] },
        ),
        p(
          "Opened counts come from a tracking image in the email and miss users whose email program blocks images.",
        ),
      ),
      exhibit(
        "records",
        "Training and Remediation Records",
        p("**Larchmont Freight Systems, Inc.**\n**Security awareness training records, Year 3**"),
        p("**Course catalog**"),
        table(
          ["Course", "Audience", "Length", "Content last revised"],
          [
            ["Security Essentials (annual course)", "All employees and contractors", "45 minutes", "February, Year 1"],
            ["Phishing Refresher (remedial module)", "Repeat clickers", "20 minutes", "February, Year 1"],
          ],
          { widths: [null, 210, 100, 160] },
        ),
        p(
          "Security Essentials covers password practices, recognizing links and attachments in phishing email, handling customer and company data, physical security, reporting incidents, and acceptable use. Larchmont offers no other security course.",
        ),
        p("**Year 3 annual course: completion**"),
        p(
          "The training system reports that 1,181 of 1,230 enrolled users completed the course by October 31, Year 3, a completion rate of 96.0%. HR's roster lists 1,250 employees who were active on September 1, Year 3, and vendor management's list shows 40 contractors who had network accounts on that date. Every one of the 1,230 enrolled users is on HR's roster, and no contractor is enrolled. The average quiz score was 88%.",
        ),
        p("**Remedial module: users who clicked in both the Q3 and Q4 campaigns** (status at December 31, Year 3)"),
        table(
          ["User", "Module assigned", "Module completed"],
          [
            ["U-0412", "November 13", "November 15"],
            ["U-0533", "November 13", "November 20"],
            ["U-0619", "November 13", "November 26"],
            ["U-0702", "November 13", "November 18"],
            ["U-0748", "November 13", "December 4"],
            ["U-0815", "November 13", "November 22"],
            ["U-0866", "November 13", "Not completed"],
            ["U-0907", "November 13", "November 25"],
            ["U-0951", "December 1", "December 9"],
            ["U-1004", "November 13", "November 19"],
            ["U-1088", "November 13", "Not completed"],
            ["U-1123", "December 1", "December 3"],
            ["U-1170", "November 13", "November 21"],
            ["U-1209", "November 13", "Not completed"],
          ],
          { widths: [120, 200, 200] },
        ),
        p(
          "**Reporting.** Each of the chief information security officer's four quarterly reports to the audit committee in Year 3 shows that quarter's click and report rates beside those of the earlier campaigns.",
        ),
      ),
    ],
    body: [
      p(
        "Larchmont Freight Systems, Inc. is a trucking and logistics company with about 1,300 employees and contractors. Its audit committee has engaged your firm to evaluate whether the company's security awareness program is working, and you are the CPA performing the evaluation for Year 3. The exhibits give Larchmont's standard, the year's phishing simulation results, and its training records.",
      ),
      p(
        "**Part 1.** Using the definitions in the *Security Awareness Standard* exhibit, calculate each measure in column A and enter it in column B.",
      ),
      ul(
        "Enter rates as percentages rounded to one decimal place, without the percent sign: enter 12.3 for 12.3%.",
        "Enter counts as whole numbers.",
      ),
      grid("measures", [560, 255], [
        [head("Measure"), head("Result")],
        [
          cell("Q1 campaign: click rate (%)"),
          num(
            16.5,
            "The standard divides by emails delivered, which are the emails sent less those that bounced: 1,250 - 50 = 1,200. The click rate is 198 ÷ 1,200 = 16.5%. Dividing by emails sent (15.8%) or by emails opened (23.6%) uses a base the standard does not.",
            decimals(1),
          ),
        ],
        [
          cell("Q4 campaign: click rate (%)"),
          num(
            7.5,
            "Delivered: 1,300 - 20 = 1,280. Click rate: 96 ÷ 1,280 = 7.5%, still above the standard's 5% target for the fourth quarter. Using emails sent gives 7.4%, and using emails opened gives 10.6%.",
            decimals(1),
          ),
        ],
        [
          cell("Q4 campaign: report rate (%)"),
          num(
            55,
            "704 ÷ 1,280 = 55.0%, which meets the 50% target. The report rate measures the behavior the program is meant to build, recognizing and reporting phishing, and its rise from 22.0% in Q1 (264 ÷ 1,200) is good evidence that the program is changing behavior.",
            decimals(1),
          ),
        ],
        [
          cell(
            "Year 3 annual course: completion rate measured against everyone the standard required to complete it (%)",
          ),
          num(
            91.6,
            "A training system's completion report covers only enrolled users, so the CPA measures completion against independent lists of everyone the standard covers on September 1: 1,250 employees + 40 contractors = 1,290. Completion is 1,181 ÷ 1,290 = 91.6%. The system's 96.0% (1,181 ÷ 1,230) leaves out the 20 employees never enrolled and all 40 contractors; 94.5% (1,181 ÷ 1,250) still leaves out the contractors.",
            decimals(1),
          ),
        ],
        [
          cell(
            "Number of users who clicked in both the Q3 and Q4 campaigns and did not complete the remedial module within the time the standard allows",
          ),
          num(
            6,
            "The 14 days run from the Q4 send date, November 12, so the deadline is November 26. Eight users finished by then (U-0619, on November 26, is on time). Three finished late: U-0748 (December 4), U-0951 (December 9) and U-1123 (December 3); the last two were assigned the module late, on December 1, which does not move the deadline. Three never finished. 3 + 3 = 6.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each observation in column A, select from the list in column B the weakness in Larchmont's program that it most clearly indicates, or select that it indicates none. " +
          ANY_TIMES,
      ),
      grid("weaknesses", [470, 345], [
        [head("Observation"), head("Weakness indicated")],
        [
          cell("The Q4 click rate in accounts payable and treasury, compared with the rest of the company"),
          weakness(
            "Content does not address role-specific risks",
            "Accounts payable and treasury clicked at 35.0% (14 ÷ 40) on a fake notice of changed vendor bank details, against 6.6% for everyone else (82 ÷ 1,240). Staff who can change bank details or send payments face payment fraud that a general course covers only briefly, and Larchmont's catalog has no course for higher-risk roles.",
          ),
        ],
        [
          cell("The Q3 campaign's results, compared with the course catalog"),
          weakness(
            "Training content is not kept current",
            "The QR code lure drew a 12.0% click rate (151 ÷ 1,260), up from 11.0% in Q2, against the year's downward trend. Both courses were last revised in February, Year 1, and cover only links and attachments, although the standard requires a yearly update for current attack techniques.",
          ),
        ],
        [
          cell("The comparison of the training system's enrollment with HR's roster and vendor management's list"),
          weakness(
            "Not all required personnel complete the training",
            "The standard covers contractors with network accounts, yet none of the 40 is enrolled, and 20 employees on HR's roster were never enrolled. People missing from the training system cannot appear as late on its report, which is why the comparison with independent lists matters.",
          ),
        ],
        [
          cell("The remedial module records for the 14 users who clicked in both Q3 and Q4"),
          weakness(
            "Repeat clickers are not followed up as required",
            "Six of the 14 repeat clickers did not finish the module within 14 days after November 12, and three had not finished it by year end. Repeat clickers keep putting the company at risk when the follow-up the standard requires does not happen.",
          ),
        ],
        [
          cell("The chief information security officer's reports to the audit committee"),
          weakness(
            "No weakness indicated",
            "Each quarterly report shows the campaign's click and report rates and the earlier campaigns' rates beside them, as the standard requires, so results are tracked and their trend reaches those charged with governance. The trend itself shows improvement, though the Q4 click rate is still above target.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00032",
    title: "SOC 2 security controls: reviewing walkthrough documentation",
    blueprint: "II-B-3",
    skill: "Analysis",
    reference: security,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "controls",
        "Description of Controls (Excerpt)",
        p(
          "**Ridgeview Payroll Cloud, Inc.**\n**Description of the payroll platform: logical access and endpoint controls**",
        ),
        table(
          ["Control", "Description", "Criterion"],
          [
            [
              "LA-1",
              "A user account is created only after the user's manager approves an access request in the service desk system. The service desk system will not accept the manager's approval until HR has recorded that the user's background check is complete.",
              "CC6.2",
            ],
            [
              "LA-2",
              "When HR records a termination in the HR system, the system sends a notice to the service desk, and the identity team disables all of the person's accounts within 24 hours after the termination is recorded.",
              "CC6.2",
            ],
            [
              "LA-3",
              "Each quarter, managers review their staff's access to the payroll platform and mark access to be removed; the identity team removes marked access within 5 business days.",
              "CC6.3",
            ],
            [
              "EP-1",
              "Endpoint protection runs on every company laptop and sends alerts to the security team, which resolves each alert within 2 business days.",
              "CC6.8",
            ],
          ],
          { widths: [80, null, 90] },
        ),
      ),
      exhibit(
        "notes",
        "Walkthrough Notes",
        p(
          "**Ridgeview Payroll Cloud, Inc.: SOC 2 Type 2 examination, January 1 to December 31, Year 2**\n**Walkthrough notes, September 15-17, Year 2** (prepared by the staff auditor)",
        ),
        table(
          ["Control", "What was traced or inspected", "What was found"],
          [
            [
              "LA-1",
              "J. Ortiz, payroll support analyst, start date August 4. Inspected the HR record, the access request ticket and the identity system's account log.",
              "Background check recorded complete July 30. Manager approved the access request August 6. Accounts created August 4. The IT administrator said the accounts were set up early so Ortiz could attend new hire training on the first day.",
            ],
            [
              "LA-2",
              "Selected the most recent entry in the identity system's log of disabled accounts: M. Chen. Traced it to the service desk ticket and the HR system.",
              "Termination recorded in HR August 18 at 16:40; service desk notice received 16:41. Accounts disabled by the identity team August 19 at 10:12.",
            ],
            [
              "LA-2",
              "Inquired of the procurement manager about contractors. Inspected the identity system for contractors whose engagements ended in Year 2.",
              "Procurement engaged 35 contractors in Year 2. Contractors are engaged through procurement and are never entered in the HR system; their accounts are disabled only if the department manager emails the service desk. R. Patel's engagement ended June 30; Patel's account was still active on September 16, with no sign-in after June 30.",
            ],
            [
              "EP-1",
              "Inspected the endpoint protection console. Traced alert 5521 (August 28) to its ticket.",
              "Agent active on all 418 company laptops. Alert 5521 was resolved August 29.",
            ],
          ],
          { widths: [70, 300, null] },
        ),
      ),
      exhibit(
        "email",
        "Email from IT Manager",
        fields(
          ["From:", "Dana Whitcomb, IT Manager, Ridgeview Payroll Cloud, Inc."],
          ["To:", "Staff auditor, Ashby & Crane LLP"],
          ["Sent:", "September 18, Year 2"],
          ["Subject:", "Contractor account"],
        ),
        p(
          "I disabled R. Patel's account yesterday after your team pointed it out. For what it's worth, our termination process has never failed, so I don't think you need to look at any more terminations this year.",
        ),
        p("Dana"),
      ),
    ],
    body: [
      p(
        "Ashby & Crane LLP is performing a SOC 2 Type 2 examination of Ridgeview Payroll Cloud, Inc., a service organization that runs a payroll platform for small businesses. The examination covers the security category for the period January 1 to December 31, Year 2. You are the senior on the engagement, and a staff auditor has drafted the memo below to document the walkthroughs of its logical access and endpoint controls. Review the memo against the exhibits.",
      ),
      p(REVIEW_DIRECTIONS),
      review(
        "memo",
        rfields(
          ["To:", "Engagement file, Ridgeview Payroll Cloud, Inc."],
          ["From:", "Staff auditor"],
          ["Date:", "September 19, Year 2"],
          ["Subject:", "Walkthroughs of logical access and endpoint controls (DRAFT)"],
        ),
        rp(
          "We performed walkthroughs of controls LA-1, LA-2 and EP-1 from September 15 to 17, Year 2. ",
          segment(
            "purpose",
            "The purpose of the walkthroughs was to confirm our understanding of each control and to determine whether it has been implemented.",
            [
              "The purpose of the walkthroughs was to conclude whether each control operated effectively throughout the examination period.",
              "The purpose of the walkthroughs was to obtain evidence that will take the place of tests of the controls' operating effectiveness.",
            ],
            "original",
            "A walkthrough follows one instance of a procedure to confirm the auditor's understanding of a control, see whether it has been implemented, and spot design problems. It does not show that a control operated throughout a period, which takes tests of a sample of instances, so the original statement of purpose is right.",
          ),
        ),
        rp(
          "**LA-1.** We traced the access request for J. Ortiz, a payroll support analyst who started on August 4. Ortiz's accounts were created on August 4, two days before the manager approved the request on August 6. ",
          segment(
            "ortiz",
            "Because LA-1 requires two approvals before an account is created, it is not suitably designed, and we will report a design deficiency.",
            [
              "Because the background check was complete before the accounts were created, this instance is not an exception.",
              "This is an instance in which LA-1, a suitably designed control, did not operate as described, and we will consider it in planning our tests of LA-1's operating effectiveness.",
              "Because the manager approved the request within two days, this instance is not an exception.",
            ],
            "This is an instance in which LA-1, a suitably designed control, did not operate as described, and we will consider it in planning our tests of LA-1's operating effectiveness.",
            "Requiring an approved request and a completed background check before an account exists would meet the criterion if it were followed, so the design is not the problem. Creating the accounts before the approval is a failure to perform the control as designed, an operating deviation. A later approval or a completed background check does not cure an account issued without authorization.",
          ),
          " ",
          segment(
            "criterion",
            "We will evaluate this matter against CC6.2, which addresses registering and authorizing users before credentials are issued.",
            [
              "We will evaluate this matter against CC6.3, which addresses authorizing access based on roles, least privilege and segregation of duties.",
              "We will evaluate this matter against CC6.6, which addresses threats from outside the system's boundaries.",
              "We will evaluate this matter against CC6.4, which addresses physical access to facilities.",
            ],
            "original",
            "CC6.2 asks whether each user should have credentials at all, which is the point of approving a request before an account is created. CC6.3 asks what an authorized user's access allows, CC6.6 covers the boundary with the outside world, and CC6.4 covers physical access, so the original mapping stands.",
          ),
        ),
        rp(
          "**LA-2.** We selected the most recent entry in the identity system's log of disabled accounts, M. Chen, and traced it to the service desk ticket and the HR system. Chen's termination was recorded in the HR system on August 18 at 16:40, and the identity team disabled Chen's accounts on August 19 at 10:12. ",
          segment(
            "chen",
            "Because the accounts were disabled within 24 hours, LA-2 operated effectively throughout Year 2.",
            [
              "This supports our understanding that LA-2 has been implemented, and we will test its operating effectiveness on a sample of terminations from across the period.",
              "Because the accounts were disabled within 24 hours, no further testing of LA-2 is needed for the Type 2 report.",
              "Because one instance cannot show anything, this walkthrough provides no evidence about LA-2.",
            ],
            "This supports our understanding that LA-2 has been implemented, and we will test its operating effectiveness on a sample of terminations from across the period.",
            "Chen's accounts were disabled about 17.5 hours after the termination was recorded, within 24 hours, so the instance supports implementation. One instance of a manual control cannot support a conclusion about its operation throughout a Type 2 period, which needs a sample of terminations drawn from the whole year; it is still evidence that the control is in place.",
          ),
          " ",
          segment(
            "population",
            "The identity system's log of disabled accounts is a suitable population from which to select terminations for testing whether LA-2 responds to every termination.",
            [
              "Because a log of disabled accounts shows only removals that happened, we will select the terminations for our tests from HR's records and trace each one forward to the identity system.",
              "Because the identity system produces the log itself, the log is complete for every person who left Ridgeview, including contractors.",
            ],
            "Because a log of disabled accounts shows only removals that happened, we will select the terminations for our tests from HR's records and trace each one forward to the identity system.",
            "To learn whether a control responds to every event that should set it off, the auditor starts from an independent record of those events, here HR's terminations, and follows each forward. A departure the identity team never processed has no entry in the log of disabled accounts, so it could never be selected from it. Contractors never reach HR, so neither population tests them; that gap is a matter of design, taken up in the next paragraph.",
          ),
        ),
        rp(
          "Procurement engaged 35 contractors during Year 2. Contractors are never entered in the HR system, and their accounts are disabled only if a department manager emails the service desk. The account of R. Patel, whose engagement ended June 30, was still active on September 16. ",
          segment(
            "contractors",
            "We consider this an isolated operating deviation, because LA-2 worked for the employee termination we traced.",
            [
              "Because LA-2 is set off only by terminations recorded in the HR system, it cannot disable contractors' accounts even when it operates as described; we consider this a design deficiency related to CC6.2.",
              "Because no one signed in to Patel's account after June 30, this is not an exception.",
              "We consider this a matter for CC6.4, because it concerns contractors who work at Ridgeview's offices.",
            ],
            "Because LA-2 is set off only by terminations recorded in the HR system, it cannot disable contractors' accounts even when it operates as described; we consider this a design deficiency related to CC6.2.",
            "Ask whether the control would meet the criterion if it worked perfectly. LA-2 acts only on HR records, and contractors never reach HR, so it would miss every contractor's departure: a control that covers only part of the population is a design deficiency, not an isolated deviation. That the account went unused is good fortune, and the matter concerns credentials, CC6.2, not physical access.",
          ),
        ),
        rp(
          "The IT manager disabled Patel's account on September 17 at our request. ",
          segment(
            "inquiry",
            "The IT manager also told us that the termination process has never failed, so we will limit our testing of LA-2 to the termination already traced.",
            [
              "The IT manager also told us that the termination process has never failed, which is sufficient evidence that LA-2 operated effectively during the period.",
              "The IT manager also told us that the termination process has never failed, so we will rely on this statement in place of testing contractor departures.",
            ],
            "delete",
            "Inquiry alone is never sufficient evidence that a control operated, and one walkthrough cannot stand in for a test of operating effectiveness. Every version of this sentence draws a conclusion from the IT manager's word, so it should be removed rather than revised; the fix of Patel's account after the auditor raised it is already recorded and does not remove the finding.",
          ),
        ),
        rp(
          "**EP-1.** We inspected the endpoint protection console, which showed the agent active on all 418 company laptops, and traced alert 5521 of August 28 to its ticket, resolved on August 29. ",
          segment(
            "endpoint",
            "No exceptions were noted, and EP-1 appears to be implemented as described.",
            [
              "No exceptions were noted, so EP-1 will not be tested further for the Type 2 report.",
              "No exceptions were noted, and EP-1 will be evaluated against CC6.1 instead of CC6.8.",
            ],
            "original",
            "The console showed full coverage and the traced alert was resolved within 2 business days, so the walkthrough supports implementation. Operating effectiveness still needs testing across the period, and anti-malware controls belong under CC6.8, which addresses unauthorized or malicious software, as the description says.",
          ),
        ),
      ),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00033",
    title: "Protecting sensitive data: choosing encryption, hashing, masking or tokenization",
    blueprint: "II-C",
    skill: "Application",
    reference: confidentiality,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "requirements",
        "Data Protection Requirements",
        fields(
          ["From:", "Imogen Strand, Chief Information Security Officer"],
          ["To:", "IT advisory team"],
          ["Date:", "February 3, Year 3"],
          ["Subject:", "Protection requirements for this year's projects"],
        ),
        p(
          "Please recommend how we should protect the data in each of these projects. Our standard calls for AES-256 wherever we encrypt, and our key management system keeps keys apart from the data they protect.",
        ),
        ol(
          "**Test data for the new claims application.** Developers need a copy of the claims database to test the new claims application. Each Social Security number in the copy must keep a valid format so the application's edit checks work, no real Social Security number may appear anywhere in the copy, and no one should be able to recover the real numbers from it by any means.",
          "**Member service screens.** Member service agents confirm a caller's identity with the last four digits of the member's Social Security number. Agents must never see the full number, but the full number must stay unchanged in the production database, because the tax reporting system reads it.",
          "**Monthly premium charges.** The premium billing system must charge each employer's card every month through our payment processor. If the billing system's data were stolen, nothing in it should be convertible into a card number, even by a thief who also obtained one of our encryption keys.",
          "**Nightly backups.** About 2 terabytes of claims data are copied each night to a cloud storage service. The copies must be unreadable to the provider and to anyone who obtains them, and the protection must not push the job past its four-hour backup window.",
          "**Research data.** A university researcher studying claim trends will receive claim counts and paid amounts by age band, region and diagnosis group. No record may ever be traceable to a member, and we will keep no means of linking the data back.",
          "**Portal passwords.** Members sign in to the benefits portal with a password. The portal must be able to check a password at sign-in without storing it in any form that a key could turn back into the password, and two members who choose the same password must not have the same stored value.",
          "**Files for the actuary.** Each quarter we send a file of plan experience to an outside actuary, who has published a public key. Only the actuary should be able to read the file.",
        ),
      ),
      exhibit(
        "card-systems",
        "Payment Card Systems",
        p("**Fernbrook Benefits Administration, Inc.**\n**Systems that handle employers' payment cards**"),
        table(
          ["System", "What it holds and does", "Network"],
          [
            [
              "Premium billing system",
              "Stores, for each employer, the token the processor's tokenization service returned when the card was first entered. Charges a card by sending its token to the processor. Has no way to obtain a card number from a token.",
              "Its own network segment, separated by firewall rules from every system that handles card numbers",
            ],
            [
              "Legacy refunds database",
              "Stores the card numbers of employers that paid before Year 2, encrypted with AES-256. The key is in Fernbrook's key management system, and the treasury team decrypts numbers to issue refunds.",
              "General corporate network",
            ],
            [
              "Member service portal",
              "Stores only tokens and the last four digits of each card. A supervisor can submit a token to the processor's detokenization service and receive the full card number to key a manual refund.",
              "General corporate network",
            ],
          ],
          { widths: [150, null, 220] },
        ),
        p(
          "Fernbrook's checkout page sends each card number directly to the processor's tokenization service. The processor operates the token vault.",
        ),
      ),
    ],
    body: [
      p(
        "Fernbrook Benefits Administration, Inc. administers health and dental plans for about 900 small employers, which pay premiums monthly by card, and holds personal data about 60,000 plan members. You are a CPA on your firm's IT advisory team, which Fernbrook's chief information security officer has asked to recommend data protection techniques for this year's projects and to explain how its card systems fall under PCI DSS.",
      ),
      p(
        "**Part 1.** For each requirement in the *Data Protection Requirements* exhibit, select from the list in column B the technique that best meets every condition the requirement states. " +
          ANY_TIMES,
      ),
      grid("techniques", [470, 345], [
        [head("Requirement"), head("Technique")],
        [
          cell("1. Test data for the new claims application"),
          technique(
            "Static data masking",
            "Static masking permanently replaces values in the copy with realistic substitutes in the same format, so edit checks still work and nothing in the copy leads back to the real numbers. Scrambling would leave real Social Security numbers in the copy, only attached to the wrong members, and tokenization can be reversed through the token vault. Anonymization removes identifying information rather than putting valid-format substitutes in its place, so the edit checks would have nothing to work on.",
          ),
        ],
        [
          cell("2. Member service screens"),
          technique(
            "Dynamic data masking",
            "Dynamic masking hides part of a value as it is displayed, so agents see only the last four digits, while the stored value stays intact for the tax reporting system. Static masking would change the production data itself.",
          ),
        ],
        [
          cell("3. Monthly premium charges"),
          technique(
            "Tokenization",
            "A token is random and has no mathematical relationship to the card number, so no key turns it back into one; only the processor's vault can. The processor can still charge the card from the token. An encrypted card number, by contrast, can be recovered by anyone who obtains the key.",
          ),
        ],
        [
          cell("4. Nightly backups"),
          technique(
            "Symmetric encryption (AES-256)",
            "Symmetric encryption with one secret key is fast enough for large volumes of stored data, and the copies are unreadable to anyone without the key, which Fernbrook keeps in its own key management system. Asymmetric encryption is far slower and is used to exchange keys and sign, not to encrypt terabytes of data.",
          ),
        ],
        [
          cell("5. Research data"),
          technique(
            "Anonymization",
            "Anonymization removes identifying information permanently, which suits aggregate research data that must never be traced to a person. Pseudonymization keeps a separately held way back to the person, which the requirement rules out.",
          ),
        ],
        [
          cell("6. Portal passwords"),
          technique(
            "Salted hashing with a password-hashing function",
            "A hash is one-way, so the portal checks a password by hashing what is entered and comparing results, and no key can recover the password, as it could with encryption. A random salt for each member makes identical passwords produce different stored values, which a plain SHA-256 hash would not, and functions built for passwords, such as bcrypt or Argon2, also make each guess slow.",
          ),
        ],
        [
          cell("7. Files for the actuary"),
          technique(
            "Asymmetric encryption with the recipient's public key",
            "What the actuary's public key encrypts, only the actuary's private key can decrypt, so only the actuary can read the file. Encrypting with Fernbrook's private key would create a signature that anyone with Fernbrook's public key could open, which gives no confidentiality.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each system in the *Payment Card Systems* exhibit, select from the list in column B how it stands under PCI DSS, which applies to the systems that store, process or transmit cardholder data and to the systems that could affect their security. " +
          ANY_TIMES,
      ),
      grid("pci", [380, 435], [
        [head("System"), head("PCI DSS scope")],
        [
          cell("Premium billing system"),
          pciScope(
            "Can fall outside scope: it holds only tokens and is segmented",
            "The billing system stores only tokens and cannot exchange them for card numbers, so it holds no cardholder data. Because it is segmented from the systems that do, it can fall outside Fernbrook's PCI DSS scope.",
          ),
        ],
        [
          cell("Legacy refunds database"),
          pciScope(
            "In scope: it stores card numbers that can be read or decrypted",
            "An encrypted card number is still cardholder data for an entity that holds the key, and Fernbrook's treasury team decrypts these numbers to issue refunds. Encryption protects the data but does not take the database out of scope.",
          ),
        ],
        [
          cell("Member service portal"),
          pciScope(
            "In scope: it can exchange tokens for card numbers",
            "The portal stores only tokens and last four digits, but a supervisor can submit a token and receive the full card number. Any application that can get card numbers back from tokens remains in scope, along with the vault and the system that issues tokens.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00034",
    title: "Data life cycle controls: retention schedule exceptions and legal holds",
    blueprint: "II-C",
    skill: "Application",
    reference: confidentiality,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "schedule",
        "Records Retention Schedule",
        p("**Halvorsen Staffing Group, Inc.**\n**Records retention schedule (excerpt)**"),
        table(
          ["Record class", "Retention period", "Disposal"],
          [
            [
              "Applications from candidates not hired",
              "1 year after the position is filled",
              "Deleted automatically by the applicant tracking system",
            ],
            ["Personnel files of former employees", "4 years after the termination date", "Records team"],
            [
              "Client billing records",
              "3 years after the end of the fiscal year to which they relate",
              "Records team",
            ],
            ["Recorded recruiter calls", "90 days after the call", "Deleted automatically by the call platform"],
            [
              "Web server access logs",
              "13 months after the log date",
              "Deleted automatically by the log cleanup job",
            ],
            ["Employee email", "2 years after the message date", "Deleted automatically by the email archive"],
          ],
          { widths: [250, null, 260] },
        ),
        p(
          "Halvorsen's fiscal year ends December 31. A legal hold overrides this schedule: records it covers are kept until general counsel releases the hold, and then they return to the schedule. When general counsel issues a hold, IT exempts the records it covers from automated deletion.",
        ),
      ),
      exhibit(
        "holds",
        "Legal Hold Register",
        p("**Halvorsen Staffing Group, Inc.**\n**Legal hold register, as of June 30, Year 5**"),
        table(
          ["Hold", "Matter", "Records covered", "Issued", "Released"],
          [
            [
              "LH-07",
              "Dorsey Logistics contract dispute",
              "Recorded recruiter calls with Dorsey Logistics staff, January 15 to March 31, Year 4",
              "April 2, Year 4",
              "Active",
            ],
            [
              "LH-08",
              "Pell Manufacturing billing dispute",
              "Pell Manufacturing billing records for fiscal Year 1",
              "February 10, Year 4",
              "April 30, Year 5",
            ],
            [
              "LH-09",
              "State labor agency inquiry into Region 4 recruiting",
              "All email of the Region 4 recruiters A. Quinn, D. Soto and L. Marsh",
              "January 15, Year 5",
              "Active",
            ],
          ],
          { widths: [70, 190, null, 140, 130] },
        ),
      ),
      exhibit(
        "report",
        "Retention Exception Report",
        p("**Halvorsen Staffing Group, Inc.**\n**Retention exception report, quarter ended June 30, Year 5**"),
        p("**Section A. Records past their disposal date per the records system and not yet disposed of**"),
        table(
          ["Item", "Records", "Disposal date per the records system"],
          [
            [
              "A-1",
              "186 applications from candidates not hired for requisition R-2207; the position was filled February 1, Year 4",
              "February 1, Year 5",
            ],
            [
              "A-2",
              "Personnel files of 42 employees terminated between March and November, Year 2",
              "Various dates in Year 4 and Year 5 (the records system measures 4 years from each employee's hire date)",
            ],
            [
              "A-3",
              "612 recorded recruiter calls with Dorsey Logistics staff, January 15 to March 31, Year 4",
              "90 days after each call",
            ],
            ["A-4", "Pell Manufacturing billing records for fiscal Year 1", "December 31, Year 4"],
          ],
          { widths: [60, null, 300] },
        ),
        p("**Section B. Records disposed of during the quarter, from the disposal log**"),
        table(
          ["Item", "Records", "Disposal"],
          [
            [
              "B-1",
              "Web server access logs dated January 1 to February 28, Year 5",
              "Deleted May 15, Year 5, by the log cleanup job after a change to its settings",
            ],
            [
              "B-2",
              "Email of A. Quinn dated before June 3, Year 3",
              "Deleted June 3, Year 5, by the email archive's 2-year deletion",
            ],
            [
              "B-3",
              "Recorded recruiter calls dated January 2 to March 31, Year 5, none of them with Dorsey Logistics staff",
              "Each deleted by the call platform 90 days after the call",
            ],
          ],
          { widths: [60, null, 300] },
        ),
      ),
    ],
    body: [
      p(
        "Halvorsen Staffing Group, Inc. places temporary and permanent staff with client businesses and keeps applicant, employee and client records under the retention schedule in the exhibits. Each quarter its records system produces an exception report of records that may need attention. You are the internal audit senior reviewing the report for the quarter ended June 30, Year 5, against the retention schedule and the legal hold register, and following up on a walkthrough of how Halvorsen handles candidates' personal data.",
      ),
      p(
        "**Part 1.** For each item in the *Retention Exception Report* exhibit, select from the list in column B the action or conclusion that the retention schedule and the legal hold register support as of June 30, Year 5. " +
          ANY_TIMES,
      ),
      grid("exceptions", [400, 415], [
        [head("Item"), head("Action or conclusion")],
        [
          cell("A-1: Applications for requisition R-2207"),
          retention(
            "Dispose of the records now",
            "Applications from candidates not hired are kept 1 year after the position is filled: February 1, Year 4, plus 1 year is February 1, Year 5. No hold covers them, so they should already have been deleted, and keeping them only adds risk.",
          ),
        ],
        [
          cell("A-2: Personnel files of 42 former employees"),
          retention(
            "Retain: the retention period has not ended",
            "The schedule measures 4 years from the termination date, not the hire date. Employees terminated between March and November, Year 2, have files due for disposal between March and November, Year 6, so the records system flagged them in error.",
          ),
        ],
        [
          cell("A-3: Recorded calls with Dorsey Logistics staff"),
          retention(
            "Retain: an active legal hold covers the records",
            "These calls are past the 90-day retention period, but hold LH-07 covers exactly these calls and is still active. A hold overrides the schedule until general counsel releases it; deleting the calls would be spoliation of evidence.",
          ),
        ],
        [
          cell("A-4: Pell Manufacturing billing records for fiscal Year 1"),
          retention(
            "Dispose of the records now",
            "Billing records for fiscal Year 1 are kept 3 years after December 31, Year 1, until December 31, Year 4. Hold LH-08 kept them past that date, but general counsel released it on April 30, Year 5, so the records return to the schedule, whose period has ended.",
          ),
        ],
        [
          cell("B-1: Web server access logs, January and February, Year 5"),
          retention(
            "Exception: disposed of before the retention period ended",
            "Logs are kept 13 months after the log date, so logs from January and February, Year 5, should be kept until February and March, Year 6. Deleting them on May 15, Year 5, after a settings change, destroyed records still in their retention period.",
          ),
        ],
        [
          cell("B-2: Email of A. Quinn"),
          retention(
            "Exception: disposed of while a legal hold was active",
            "The messages were older than 2 years, so the schedule alone would allow deletion, but hold LH-09 has covered all of Quinn's email since January 15, Year 5, and is still active. IT should have exempted the mailbox from automated deletion; destroying held records invites court sanctions.",
          ),
        ],
        [
          cell("B-3: Recorded recruiter calls, January 2 to March 31, Year 5"),
          retention(
            "No exception: disposed of on schedule",
            "Each recording was deleted 90 days after the call, as the schedule requires, and none involved Dorsey Logistics, the only calls under a hold (LH-07, which covers Year 4 calls in any case).",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each observation from the walkthrough in column A, select from the list in column B the control that best addresses it. " +
          ANY_TIMES,
      ),
      grid("controls", [470, 345], [
        [head("Walkthrough observation"), head("Control")],
        [
          cell(
            "The online application form requires every applicant to enter a Social Security number and date of birth. Halvorsen uses the Social Security number only to order a background check after a conditional offer, which about 1 applicant in 12 receives.",
          ),
          lifecycle(
            "Collect only the data needed for the stated purpose",
            "The problem arises at collection: Halvorsen gathers Social Security numbers from every applicant although it needs them only for the few who receive offers. Collecting them only at the conditional offer stage removes the data from most applicant records, so it never has to be protected or deleted.",
          ),
        ],
        [
          cell(
            "Recruiters send candidates' background check reports to client hiring managers as ordinary email attachments over the internet.",
          ),
          lifecycle(
            "Encrypt the data in transit",
            "Background check reports are sensitive personal data, and ordinary email attachments can be read in transit. Encrypted email, a secure file transfer, or a client portal over TLS protects the reports on their way to the client.",
          ),
        ],
        [
          cell(
            "IT plans to resell 60 retired laptops, whose self-encrypting solid-state drives held personnel files, after overwriting each drive once with a standard utility.",
          ),
          lifecycle(
            "Purge the drives by cryptographic erase",
            "Overwriting is unreliable on solid-state drives, which spread data across spare memory blocks that ordinary overwriting cannot reach, so a second pass does not help. Degaussing works only on magnetic media. Because these drives encrypt everything they store, a cryptographic erase destroys the key and leaves the data unrecoverable while the drives remain usable for resale.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00035",
    title: "Data loss prevention: classifying data and explaining DLP results",
    blueprint: "II-C",
    skill: "Application",
    reference: confidentiality,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "standard",
        "Data Classification Standard",
        p("**Quillon Medical Billing, LLC**\n**Standard DS-1: Data classification and handling**"),
        table(
          ["Level", "Definition", "Examples"],
          [
            ["Public", "Approved for release to anyone", "Service brochures, job postings on the website"],
            [
              "Internal",
              "For use by the workforce; disclosure would cause minor harm",
              "Organization charts, internal policies, training schedules",
            ],
            [
              "Confidential",
              "Nonpublic business information whose disclosure would cause significant harm",
              "Unreleased financial results, client contracts and fee terms, internal audit reports",
            ],
            [
              "Restricted",
              "Information whose disclosure would cause severe harm or create legal duties",
              "Protected health information, including patient names with medical record numbers or diagnosis codes; Social Security numbers; payment card and bank account numbers; passwords and encryption keys",
            ],
          ],
          { widths: [120, 280, null] },
        ),
        p("**Handling outside Quillon**"),
        ul(
          "Restricted information may leave Quillon only through the secure file transfer (SFTP) server, to client practices and insurers.",
          "Confidential information may be sent outside Quillon only to approved recipients, with encryption.",
        ),
      ),
      exhibit(
        "configuration",
        "DLP Configuration",
        p("**Quillon Medical Billing, LLC**\n**Data loss prevention tools: settings in effect during October, Year 3**"),
        ul(
          "**Email gateway (network DLP).** Inspects every outbound message and attachment before delivery. Rule N-1 blocks a message containing 10 or more numbers in Social Security number format. Rule N-2 blocks a message containing a payment card number that passes the card number check digit test. No other rules are active. The gateway cannot open encrypted or password-protected attachments and delivers them without inspection.",
          "**Web proxy (network DLP).** Applies rules N-1 and N-2 to uploads. TLS inspection is turned off, so for uploads over HTTPS the proxy sees only the destination, not the content.",
          "**Endpoint DLP.** Installed on every company laptop and desktop. Blocks copying a file that contains 10 or more Social Security numbers to a USB drive, and blocks printing it. It does not inspect email or web uploads, which are left to the network DLP.",
          "**Images.** None of the tools applies optical character recognition, so text inside an image or an image-only PDF is not read.",
          "**SFTP server.** Transfers through the SFTP server to client practices and insurers do not pass through the network DLP.",
        ),
      ),
      exhibit(
        "events",
        "October Event Review",
        p(
          "**Quillon Medical Billing, LLC**\n**Transfers of sensitive data reconstructed by the security team, October, Year 3**",
        ),
        table(
          ["Event", "Date", "What happened", "DLP result"],
          [
            [
              "E-1",
              "October 3",
              "From an office desktop, a collections specialist uploaded a spreadsheet of 2,000 patients' names and Social Security numbers to a personal file-sharing site over HTTPS.",
              "No alert",
            ],
            [
              "E-2",
              "October 9",
              "A billing specialist emailed a password-protected zip file holding 300 patient statements, each with a Social Security number, to a personal email address.",
              "Delivered; no alert",
            ],
            [
              "E-3",
              "October 14",
              "An analyst emailed a spreadsheet of 800 patients' names, medical record numbers and diagnosis codes, with no Social Security or card numbers, to an outside consultant.",
              "Delivered; no alert",
            ],
            [
              "E-4",
              "October 20",
              "An employee scanned a printed list of 60 patients' Social Security numbers to an image-only PDF and emailed it to a personal address.",
              "Delivered; no alert",
            ],
            [
              "E-5",
              "October 24",
              "The weekly claims file, with 12,000 patient records including Social Security numbers, was sent to an insurer through the SFTP server.",
              "No alert",
            ],
          ],
          { widths: [65, 105, null, 150] },
        ),
        p("The security team learned of E-1 from the file-sharing site's notice of a public link, and of E-2 to E-4 from a later review of mailbox logs."),
      ),
    ],
    body: [
      p(
        "Quillon Medical Billing, LLC prepares and submits insurance claims for about 140 physician practices and holds their patients' health and payment information. Its compliance officer has asked your firm to evaluate Quillon's data loss prevention (DLP) program, and you are the CPA leading the work. The exhibits give Quillon's classification standard, the settings of its DLP tools, and five transfers of sensitive data in October, Year 3, that the security team reconstructed afterward.",
      ),
      p(
        "**Part 1.** Using the *Data Classification Standard* exhibit, select in column B the level at which Quillon should classify each item in column A. " +
          ANY_TIMES,
      ),
      grid("levels", [560, 255], [
        [head("Item"), head("Classification level")],
        [
          cell("A spreadsheet of patients' names, medical record numbers and diagnosis codes"),
          level(
            "Restricted",
            "Patient names with medical record numbers or diagnosis codes are protected health information, which DS-1 places in the highest level because disclosure causes severe harm and creates legal duties.",
          ),
        ],
        [
          cell("The draft of Quillon's Year 3 financial statements, before they are issued"),
          level(
            "Confidential",
            "Unreleased financial results are nonpublic business information whose disclosure would cause significant harm, DS-1's definition of Confidential. They are not personal data or credentials, which DS-1 reserves for Restricted.",
          ),
        ],
        [
          cell("The schedule of next month's security awareness training sessions"),
          level(
            "Internal",
            "Training schedules are for the workforce's use and would cause only minor harm if disclosed, so they are Internal. They have not been approved for release to anyone, which Public requires.",
          ),
        ],
        [
          cell("A client practice's signed services agreement, which sets Quillon's fee at 4.5% of collections"),
          level(
            "Confidential",
            "Client contracts and fee terms are Confidential under DS-1: competitors or other clients could use them to Quillon's significant harm, but they hold no personal data that would make them Restricted.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each event in the *October Event Review* exhibit, select from the list in column B the explanation of the DLP result. " +
          ANY_TIMES,
      ),
      grid("outcomes", [380, 435], [
        [head("Event"), head("Explanation of the DLP result")],
        [
          cell("E-1: Upload of 2,000 Social Security numbers to a file-sharing site"),
          dlpOutcome(
            "Network DLP could not read the encrypted web traffic",
            "Rule N-1 would catch 2,000 Social Security numbers, but the upload traveled over HTTPS with TLS inspection turned off, so the proxy saw only where the traffic went. Endpoint DLP was on the desktop but does not inspect web uploads.",
          ),
        ],
        [
          cell("E-2: Password-protected zip file of patient statements"),
          dlpOutcome(
            "The gateway could not open the protected attachment",
            "DLP inspects content, and the gateway cannot read inside a password-protected file, so it delivered the attachment uninspected. Holding or blocking attachments it cannot open would close the gap.",
          ),
        ],
        [
          cell("E-3: Spreadsheet of names, medical record numbers and diagnosis codes"),
          dlpOutcome(
            "No DLP rule covers the type of data sent",
            "The spreadsheet is Restricted health information, but the only active rules look for Social Security numbers and card numbers. DLP can protect only the data it is set up to recognize, so its rules should follow every Restricted type in DS-1.",
          ),
        ],
        [
          cell("E-4: Image-only PDF of 60 Social Security numbers"),
          dlpOutcome(
            "The data was in an image, which the DLP tools do not read",
            "Sixty Social Security numbers would meet rule N-1, but in an image-only PDF they are pictures of text, and without optical character recognition the gateway cannot read them.",
          ),
        ],
        [
          cell("E-5: Weekly claims file sent to an insurer"),
          dlpOutcome(
            "The transfer used the approved channel, which policy permits",
            "DS-1 allows Restricted information to leave through the SFTP server to insurers, and that channel bypasses the network DLP by design. No alert was expected, and none was needed.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00036",
    title: "SOC 2 confidentiality and privacy criteria: evaluating test results",
    blueprint: "II-C",
    skill: "Analysis",
    reference: confidentiality,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "controls",
        "Commitments and Controls (Excerpt)",
        p("**Meridale Analytics, Inc.**\n**Description of the loyalty platform: confidentiality and privacy**"),
        p(
          "Meridale's confidentiality commitments cover its retail clients' business information: sales data, pricing and promotion plans. Its privacy commitments cover the personal information of shoppers who enroll in the loyalty app.",
        ),
        table(
          ["Control", "Description"],
          [
            [
              "CF-1",
              "Each client's files are stored in a separate encrypted storage area that only the client's account team can open.",
            ],
            [
              "CF-2",
              "When a client's contract ends, the billing system opens a deletion ticket due in 60 days. Unless general counsel has placed the client's files on legal hold and recorded the hold in the legal hold register, the data operations team deletes the client's files and attaches the deletion log to the ticket before closing it.",
            ],
            ["PR-1", "The app shows a link to the privacy notice on the enrollment screen and in the settings menu."],
            [
              "PR-2",
              "Shoppers can opt out of marketing messages in the app's settings. The privacy analyst processes opt-outs within 10 business days; when the analyst is absent, the backup analyst named in the procedure processes them.",
            ],
            [
              "PR-3",
              "The privacy team responds within 30 days to each request for a copy of personal information received in the privacy mailbox.",
            ],
            ["PR-4", "A monthly job deletes the personal information of shoppers who have been inactive for 24 months."],
          ],
          { widths: [90, null] },
        ),
        p("The description includes no other confidentiality or privacy controls."),
      ),
      exhibit(
        "notice",
        "Privacy Notice (Excerpt)",
        p("**Meridale loyalty app: privacy notice**"),
        ul(
          "**Your choices.** You can opt out of marketing messages at any time in the app's settings.",
          "**Your data.** To get a copy of the personal information we hold about you, tap Request My Data in the app's settings or write to our privacy mailbox. We will respond within 30 days.",
          "**Questions and complaints.** If you have a question or a complaint about how we handle your personal information, contact customer support through the app.",
        ),
      ),
      exhibit(
        "results",
        "Results of Tests",
        p(
          "**Meridale Analytics, Inc.: SOC 2 Type 2 examination, year ended December 31, Year 3**\n**Matters from the tests of confidentiality and privacy controls (draft)**",
        ),
        table(
          ["Matter", "Control", "What the tests found"],
          [
            [
              "1",
              "CF-2",
              "Sampled 25 of the 140 client contracts that ended in Year 3. Harlan Outfitters' contract ended March 1, Year 3, and its files were still in storage when inspected on August 20. General counsel's hold notice for Harlan's files, dated April 10, Year 3, relates to a lawsuit and is recorded in the legal hold register; the deletion ticket refers to the hold.",
            ],
            [
              "2",
              "CF-2",
              "In the same sample, the files of 4 clients whose contracts ended in April through June were still in storage when inspected on September 25, 95 to 150 days after the contracts ended. None was on legal hold, and the 4 tickets were still open. The data operations manager said the team ran no deletions from May through August, while it was short two engineers after resignations.",
            ],
            [
              "3",
              "PR-1",
              "The app release of March 3 removed the privacy notice link from the enrollment screen by mistake. The link was restored on March 31. The 2,400 shoppers who enrolled in between were not shown the notice.",
            ],
            [
              "4",
              "PR-3",
              "All 25 sampled requests from the 310 received in the privacy mailbox were answered within 30 days. Requests made with the app's Request My Data button go to the customer support queue, which the privacy team does not monitor, and support staff close them as general inquiries. Shoppers made 12 such requests in Year 3, and none received a copy of their information.",
            ],
            [
              "5",
              "None",
              "Customer support received 46 messages in Year 3 complaining about how shoppers' personal information was used and closed each as a general inquiry. No one at Meridale reviews or resolves privacy complaints.",
            ],
          ],
          { widths: [70, 80, null] },
        ),
      ),
    ],
    body: [
      p(
        "Meridale Analytics, Inc. runs a loyalty app that retailers offer to their shoppers and analyzes the retailers' sales data to plan their promotions. Your firm is performing a SOC 2 Type 2 examination of Meridale's loyalty platform covering the security, confidentiality and privacy categories for the year ended December 31, Year 3. You are the senior on the engagement, and you are evaluating five matters from the tests of the confidentiality and privacy controls.",
      ),
      p(
        "For each matter in the *Results of Tests* exhibit, select in column B the trust services criterion it relates to, and in column C how it should be classified. Criteria are listed at the level of the confidentiality criteria (C1.1 and C1.2) and the groups of privacy criteria (P1 to P8). " +
          ANY_TIMES,
      ),
      grid("matters", [255, 340, 220], [
        [head("Matter"), head("Criterion"), head("Classification")],
        [
          cell("1: Harlan Outfitters' files kept after the deletion date"),
          criterion(
            "C1.2 Disposing of confidential information",
            "Harlan's sales files are client business information, which Meridale's confidentiality commitments cover, and the control tested is the one that deletes them when a contract ends, which is what C1.2 addresses.",
          ),
          finding(
            "Not an exception",
            "CF-2 itself provides for legal holds, and the hold notice is dated April 10, before the April 30 deletion date (March 1 plus 60 days), and is recorded in the register. Keeping the files is the control working as designed.",
          ),
        ],
        [
          cell("2: Four clients' files not deleted"),
          criterion(
            "C1.2 Disposing of confidential information",
            "The files are client business information covered by the confidentiality commitments, so the matter falls under C1.2 rather than P4, which governs shoppers' personal information.",
          ),
          finding(
            "Operating deviation",
            "Deletion within 60 days with a ticket and a log would meet the commitment if it were performed. The team skipped it for four months, so a suitably designed control did not operate: the files sat 95 to 150 days after their contracts ended, against a 60-day deadline.",
          ),
        ],
        [
          cell("3: Privacy notice link missing from the enrollment screen"),
          criterion(
            "P1 Notice",
            "P1 addresses telling people about the entity's privacy practices, and 2,400 shoppers enrolled without being shown the notice. Nothing here concerns their choices or what was collected, so P2 and P3 do not fit.",
          ),
          finding(
            "Operating deviation",
            "Showing the notice link at enrollment is a suitable design, and it worked before March 3 and after March 31. For four weeks the automated control was changed by mistake and did not operate, which is a deviation, not a gap in design.",
          ),
        ],
        [
          cell("4: Requests made with Request My Data"),
          criterion(
            "P5 Access",
            "P5 covers shoppers' ability to see and correct their personal information, and these are requests for a copy of it.",
          ),
          finding(
            "Design deficiency",
            "The notice offers two ways to ask, but PR-3 covers only the privacy mailbox. Even performed perfectly, it would never answer a request made in the app, so the control covers only part of the population: a design deficiency, though every mailbox request was answered on time.",
          ),
        ],
        [
          cell("5: Privacy complaints closed as general inquiries"),
          criterion(
            "P8 Monitoring and enforcement",
            "P8 calls for a process to receive, address and resolve privacy inquiries, complaints and disputes, and to monitor compliance. The 46 complaints concern the use of personal information, but the matter is that no one handles complaints, which is P8's subject rather than P4's.",
          ),
          finding(
            "Design deficiency",
            "No control addresses privacy complaints at all: the description lists none, and no one reviews or resolves them. A missing control is a design deficiency; there is no designed procedure that could have deviated.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00037",
    title: "Data breaches: notification duties and direct costs",
    blueprint: "II-C",
    skill: "Application",
    reference: confidentiality,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "counsel",
        "Memo from Outside Counsel",
        fields(
          ["From:", "Corwin & Lisle LLP"],
          ["To:", "Chief Financial Officer, Saltmarsh Home Goods, Inc."],
          ["Date:", "January 12, Year 3"],
          ["Subject:", "Breach notification rules for the Year 2 incidents"],
        ),
        p(
          "You asked which of last year's incidents require notices under the breach notification law of the state where all of Saltmarsh's customers and employees live. In summary:",
        ),
        ol(
          "**Personal information** means either a person's first name or first initial and last name together with (a) a Social Security number, (b) a driver's license or state identification number, or (c) a financial account or payment card number with any code or password that permits access to the account; or a username or email address together with the password for the online account. A name with an email address alone is not personal information.",
          "**Notice to individuals.** Saltmarsh must notify each resident whose unencrypted personal information was, or is reasonably believed to have been, acquired by an unauthorized person. Notice does not depend on evidence that the information has been misused.",
          "**Encryption.** Encrypted personal information is treated as unencrypted if the encryption key, or the credentials needed to use it, was also acquired.",
          "**Attorney general.** When more than 500 residents are notified for one incident, Saltmarsh must also notify the state attorney general.",
          "**Documentation.** Whether or not notice is required, each incident must be investigated and documented.",
        ),
        p(
          "Saltmarsh's own breach response policy adds that every notified person whose Social Security number was involved is offered 12 months of credit monitoring at Saltmarsh's expense.",
        ),
      ),
      exhibit(
        "incidents",
        "Incident Log",
        p("**Saltmarsh Home Goods, Inc.**\n**Security incidents, Year 2**"),
        table(
          ["Incident", "Date", "What happened", "Data involved"],
          [
            [
              "I-1",
              "March 3",
              "A regional manager's laptop was stolen from a parked car. Its drive had full-disk encryption (AES-256) and was powered off. The recovery key is held only in Saltmarsh's key management system, and the manager's password was not written down or kept with the laptop.",
              "Names and Social Security numbers of 6,400 customers who had applied for store credit",
            ],
            [
              "I-2",
              "June 18",
              "An attacker used an employee's phished credentials to query the customer database and copied a file to an outside server. The forensic review confirmed that the file was transferred out.",
              "Names of 9,000 customers, stored unencrypted, each with either a Social Security number (5,500 customers) or a driver's license number (3,500 customers)",
            ],
            [
              "I-3",
              "August 9",
              "A courier's van was broken into, and a backup tape on its way to offsite storage was stolen. It has not been recovered. The tape was encrypted, but the encryption key was printed on a label inside the tape's case.",
              "Names, Social Security numbers and bank account numbers of 2,600 current and former employees",
            ],
            [
              "I-4",
              "October 21",
              "A denial-of-service attack took the online store offline for 9 hours. The forensic review found no access to any system or data.",
              "None",
            ],
            [
              "I-5",
              "November 30",
              "A marketing analyst shared a link to a spreadsheet that anyone with the link could open. Access logs show three downloads from outside addresses before the link was disabled.",
              "Names, email addresses and Year 2 purchase totals of 20,000 customers; no passwords",
            ],
          ],
          { widths: [80, 100, null, 270] },
        ),
      ),
      exhibit(
        "costs",
        "Cost Estimates",
        p("**Saltmarsh Home Goods, Inc.**\n**Estimated direct costs of the Year 2 incidents**"),
        table(
          ["Item", "Basis"],
          [
            [
              "Notification vendor",
              "$5,000 setup for each incident that requires notices to individuals, plus $2.00 for each person notified (letter, postage and call center)",
            ],
            [
              "Credit monitoring",
              "$9.00 per enrolled person per month for 12 months. In the vendor's experience 20% of the people offered monitoring enroll, and Saltmarsh pays only for those who enroll.",
            ],
            [
              "Forensic investigation",
              "Fixed fees: I-1 $6,000; I-2 $85,000; I-3 $12,000; I-4 $18,000; I-5 $9,000",
            ],
            [
              "Outside counsel",
              "$400 an hour: I-1 10 hours; I-2 120 hours; I-3 30 hours; I-4 4 hours; I-5 6 hours",
            ],
            ["Attorney general filings", "No fee"],
          ],
          { widths: [200, null] },
        ),
        p(
          "Saltmarsh's cyber insurance policy has a $250,000 retention. These estimates are before any insurance recovery.",
        ),
      ),
    ],
    body: [
      p(
        "Saltmarsh Home Goods, Inc. sells furniture and housewares online and by catalog and offers store credit to customers who apply. It had five security incidents in Year 2. Its chief financial officer has asked you, a CPA advising the company, to determine which incidents require notices to individuals and to estimate the direct costs of the year's incidents before any insurance recovery.",
      ),
      p(
        "**Part 1.** For each incident in the *Incident Log* exhibit, select in column B whether Saltmarsh must notify the individuals involved under the rules in the *Memo from Outside Counsel* exhibit. " +
          ANY_TIMES,
      ),
      grid("notices", [300, 515], [
        [head("Incident"), head("Notice to individuals")],
        [
          cell("I-1: Stolen laptop"),
          notice(
            "No notice: the data was encrypted and the key was not acquired",
            "Names with Social Security numbers are personal information, and the laptop was stolen, but the drive was encrypted and powered off, and neither the recovery key nor the password went with it. Encrypted data counts as unencrypted only if the key or credentials were also acquired. The incident must still be investigated and documented.",
          ),
        ],
        [
          cell("I-2: Customer file copied by an attacker"),
          notice(
            "Notice required",
            "Every one of the 9,000 records pairs a name with a Social Security number or a driver's license number, both personal information, and the file was unencrypted and confirmed to have left the network. All 9,000 customers must be notified, and the attorney general as well, because more than 500 residents are involved.",
          ),
        ],
        [
          cell("I-3: Stolen backup tape"),
          notice(
            "Notice required",
            "The tape was encrypted, but the key was in the same case, so whoever took the tape took the key too, and the law treats the data as unencrypted. The 2,600 employees' names with Social Security numbers were acquired by a thief, so each must be notified; that no misuse has been seen does not matter.",
          ),
        ],
        [
          cell("I-4: Denial-of-service attack"),
          notice(
            "No notice: no personal information as the law defines it was acquired",
            "The attack made the store unavailable, so it is a security incident, but no system or data was accessed. Notification laws apply to the acquisition of personal information, so no notices are due; the incident is still investigated and documented.",
          ),
        ],
        [
          cell("I-5: Spreadsheet shared by an open link"),
          notice(
            "No notice: no personal information as the law defines it was acquired",
            "Outsiders did download the spreadsheet, but names with email addresses and purchase totals are not personal information under the law counsel describes: the name must come with a Social Security, driver's license or account number, and an email address counts only together with its password.",
          ),
        ],
      ]),
      p("**Part 2.** Using your answers in Part 1 and the *Cost Estimates* exhibit, enter each amount in column B."),
      ul("Enter whole numbers, and enter dollar amounts rounded to the nearest dollar.", "If an amount is nil, enter 0."),
      grid("costs", [560, 255], [
        [head("Amount"), head("Result")],
        [
          cell("Number of individuals Saltmarsh must notify for the Year 2 incidents"),
          num(
            11600,
            "Only I-2 and I-3 require notices: 9,000 + 2,600 = 11,600. The 6,400 customers on the encrypted laptop and the 20,000 customers in the spreadsheet are not notified.",
          ),
        ],
        [
          cell("Notification vendor cost ($)"),
          num(
            33200,
            "Two incidents need notices: setup of 2 × $5,000 = $10,000, plus 11,600 × $2.00 = $23,200, for $33,200. Charging setup for all five incidents (5 × $5,000 + $23,200 = $48,200) ignores that I-1, I-4 and I-5 need no notices.",
          ),
        ],
        [
          cell("Expected credit monitoring cost ($)"),
          num(
            174960,
            "Monitoring is offered only to notified people whose Social Security number was involved: 5,500 customers in I-2 (the 3,500 with only a driver's license number are not offered it) and 2,600 employees in I-3, 8,100 in all. Expected enrollment is 8,100 × 20% = 1,620, at $9.00 × 12 = $108 each: 1,620 × $108 = $174,960.",
          ),
        ],
        [
          cell(
            "Total expected direct cost of the five incidents: notification vendor, credit monitoring, forensic investigation and outside counsel ($)",
          ),
          num(
            406160,
            "Every incident is investigated and documented, notice or not. Forensic fees: $6,000 + $85,000 + $12,000 + $18,000 + $9,000 = $130,000. Counsel: (10 + 120 + 30 + 4 + 6) hours × $400 = 170 × $400 = $68,000. Total: $33,200 + $174,960 + $130,000 + $68,000 = $406,160. The insurance retention does not change the cost before recovery.",
          ),
        ],
        [
          cell("Notification and credit monitoring cost that encryption avoided on I-1 ($)"),
          num(
            156040,
            "Had the laptop been unencrypted, all 6,400 customers, each with a Social Security number, would have been notified and offered monitoring: $5,000 + 6,400 × $2.00 = $17,800 for the vendor, and 6,400 × 20% = 1,280 enrollees × $108 = $138,240 for monitoring, for $156,040. The forensic and legal work would have been needed either way.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00038",
    title: "Incident response: events versus incidents, severity and response phases",
    blueprint: "II-D",
    skill: "Application",
    reference: incidents,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "plan",
        "Incident Response Plan (Excerpt)",
        p("**Tidewater Logistics Co.**\n**Incident response plan, section 2: Definitions and severity**"),
        ol(
          "**Security event.** Any observable occurrence in a system or network that may be relevant to security. An event that Tidewater's controls handle as designed, with no sign of compromise, is logged and monitored; it is not an incident.",
          "**Security incident.** An event, or a series of related events, that actually or imminently jeopardizes the confidentiality, integrity or availability of Tidewater's information or systems, or that violates Tidewater's security policies, including the acceptable use policy.",
        ),
        table(
          ["Severity", "Criteria", "Response"],
          [
            [
              "1 (critical)",
              "Confirmed compromise of Restricted data, or of a production system with major business impact",
              "Full response team activated immediately",
            ],
            [
              "2 (high)",
              "An attacker controls, or likely controls, an account or system, with no confirmed compromise of Restricted data and no major business impact so far",
              "Response team activated within 1 hour",
            ],
            [
              "3 (medium)",
              "Suspicious activity or a policy violation that needs investigation, with no sign that an attacker controls an account or system",
              "Investigated within 8 hours",
            ],
          ],
          { widths: [110, null, 230] },
        ),
        p(
          "Under Tidewater's data classification standard, payroll and customer data are Restricted; training materials and internal procedures are Internal.",
        ),
      ),
      exhibit(
        "log",
        "Security Triage Log",
        p("**Tidewater Logistics Co.**\n**Security operations triage log, October 6-9, Year 2 (selected entries)**"),
        table(
          ["Entry", "Time", "Description"],
          [
            [
              "T-1",
              "October 6, 08:14",
              "The perimeter firewall blocked about 4,000 connection attempts to closed ports from one outside address over 20 minutes. No connection succeeded, and no further traffic came from the address.",
            ],
            [
              "T-2",
              "October 6, 13:40",
              "The payroll administrator's account had 2,500 failed sign-ins in 10 minutes, followed by a successful sign-in from an address in a country where Tidewater has no staff. The session lasted 6 minutes, and the logs show no payroll data opened or downloaded.",
            ],
            [
              "T-3",
              "October 7, 09:05",
              "Endpoint protection quarantined a malicious email attachment on 3 laptops before any user opened it. Follow-up scans of the laptops were clean.",
            ],
            [
              "T-4",
              "October 8, 16:20",
              "An employee uploaded the warehouse team's training slide decks to a personal cloud storage account, which the acceptable use policy prohibits. The files hold no Restricted data.",
            ],
            [
              "T-5",
              "October 9, 02:30",
              "Ransomware encrypted the files on the dispatch scheduling servers. Dispatchers cannot assign loads to trucks.",
            ],
          ],
          { widths: [70, 160, null] },
        ),
      ),
      exhibit(
        "record",
        "Response Record",
        p("**Tidewater Logistics Co.**\n**Activities related to the T-5 ransomware incident, Year 2**"),
        table(
          ["Activity", "Date", "Description"],
          [
            [
              "A-1",
              "March 12",
              "The response team ran a tabletop exercise of a ransomware attack on the dispatch system, and the company signed a retainer with a forensic firm.",
            ],
            [
              "A-2",
              "October 9, 02:30-04:00",
              "Analysts correlated the encryption alerts with a sign-in through a VPN account whose password had been stolen, confirmed the attack, and determined which servers were affected.",
            ],
            [
              "A-3",
              "October 9, 04:10",
              "Responders captured the memory of the affected servers and then disconnected them from the network.",
            ],
            [
              "A-4",
              "October 9-11",
              "Engineers removed the malware, disabled the stolen VPN account, rebuilt the servers, restored their data from offline backups, and verified them before returning them to service.",
            ],
            [
              "A-5",
              "October 24",
              "The team held a lessons-learned review, added multi-factor authentication to the VPN, and updated the plan and the detection rules.",
            ],
          ],
          { widths: [80, 190, null] },
        ),
      ),
    ],
    body: [
      p(
        "Tidewater Logistics Co. runs warehouses and a trucking fleet. Its internal audit department is testing how the security operations team applies the company's incident response plan, and you are the internal auditor assigned to the test. The exhibits give the plan's definitions and severity levels, five entries from the team's triage log, and the record of the team's response to a ransomware attack.",
      ),
      p(
        "**Part 1.** For each entry in the *Security Triage Log* exhibit, select in column B how the plan requires it to be treated. " +
          ANY_TIMES,
      ),
      grid("triage", [470, 345], [
        [head("Log entry"), head("Treatment under the plan")],
        [
          cell("T-1: Blocked connection attempts"),
          triage(
            "Security event: log and monitor",
            "A port scan that the firewall blocked is an observable occurrence the controls handled as designed: nothing got through, and nothing was compromised. Under the plan it is logged and monitored, not treated as an incident.",
          ),
        ],
        [
          cell("T-2: Payroll administrator's account"),
          triage(
            "Incident: Severity 2",
            "Taken together, thousands of failures followed by a success from an unexpected country show that an attacker likely controls the account, which makes this an incident. No payroll data was opened, so there is no confirmed compromise of Restricted data for Severity 1, and an attacker in control of an account is more than the suspicious activity of Severity 3.",
          ),
        ],
        [
          cell("T-3: Quarantined attachment"),
          triage(
            "Security event: log and monitor",
            "Endpoint protection stopped the attachment before anyone opened it, and the follow-up scans were clean. The control worked as designed with no sign of compromise, so the plan treats this as an event.",
          ),
        ],
        [
          cell("T-4: Upload to personal cloud storage"),
          triage(
            "Incident: Severity 3",
            "The plan defines an incident to include a violation of security policies, and the acceptable use policy prohibits the upload, so this is not a mere event. The files are Internal and no attacker is involved, so it is a policy violation needing investigation: Severity 3.",
          ),
        ],
        [
          cell("T-5: Ransomware on the dispatch servers"),
          triage(
            "Incident: Severity 1",
            "Ransomware has compromised production systems, and dispatchers cannot assign loads, a major business impact. That meets the Severity 1 criteria, and the full team is activated immediately.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each activity in the *Response Record* exhibit, select in column B the phase of the incident response life cycle in NIST SP 800-61, Revision 2, to which it belongs. " +
          ANY_TIMES,
      ),
      grid("phases", [470, 345], [
        [head("Activity"), head("Phase")],
        [
          cell("A-1: Tabletop exercise and forensic retainer"),
          phase(
            "Preparation",
            "Preparation happens before an incident: writing the plan, training the team, running tabletop exercises and arranging outside specialists such as a forensic firm in advance.",
          ),
        ],
        [
          cell("A-2: Correlating alerts and scoping the attack"),
          phase(
            "Detection and analysis",
            "Correlating alerts, confirming that an incident is under way and determining its scope are the work of detection and analysis, which comes before the team acts to contain the attack.",
          ),
        ],
        [
          cell("A-3: Capturing memory and disconnecting the servers"),
          phase(
            "Containment, eradication, and recovery",
            "Isolating affected systems is containment, and preserving evidence, memory first because it vanishes when a machine is powered off, is part of the same phase.",
          ),
        ],
        [
          cell("A-4: Removing the malware, rebuilding and restoring"),
          phase(
            "Containment, eradication, and recovery",
            "Removing the malware and the attacker's way in is eradication, and restoring from clean backups and verifying the systems before they return to service is recovery; Revision 2 places both in its third phase.",
          ),
        ],
        [
          cell("A-5: Lessons-learned review and updates"),
          phase(
            "Post-incident activity",
            "A lessons-learned review, fixing the control gap the attacker used, and updating the plan and detection rules make up post-incident activity. Adding the new control now also prepares for the next incident, but it comes out of the review of this one.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00039",
    title: "Testing compliance with an incident response plan: reviewing an incident report",
    blueprint: "II-D",
    skill: "Application",
    reference: incidents,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "plan",
        "Incident Response Plan (Excerpt)",
        p("**Cobalt Ridge Manufacturing, Inc.**\n**Incident response plan, section 4: Response requirements**"),
        ol(
          "**Severity.** Severity 1: confirmed compromise of Restricted data, or ransomware on a production system. Severity 2: an attacker controls, or likely controls, an account or system, without confirmed compromise of Restricted data. Severity 3: suspicious activity that needs investigation. Customer design drawings are Restricted under the data classification standard.",
          "**Escalation.** For Severity 1 and 2 incidents, the response team lead notifies the incident commander (the chief information officer) within 30 minutes after the incident is classified. The incident commander notifies general counsel and the cyber insurer within 24 hours after the incident is declared.",
          "**Containment.** Affected systems are contained within 4 hours after the incident is declared for Severity 1, 8 hours for Severity 2, and 24 hours for Severity 3.",
          "**Evidence.** Before an affected system is shut down or disconnected, responders capture its memory and make a forensic image of its disks, record each image's hash, and log every item on a chain-of-custody form.",
          "**Communication.** If there is any sign that an attacker has access to email or chat, the team moves at once to the out-of-band channel: the outside messaging service on company mobile phones.",
          "**Post-incident review.** A lessons-learned review is held within 14 days after the incident is closed, and its results are reported to the audit committee.",
        ),
      ),
      exhibit(
        "timeline",
        "Incident Ticket Timeline",
        p("**Cobalt Ridge Manufacturing, Inc.**\n**Incident IR-Y2-014: ticket timeline, Year 2**"),
        table(
          ["Date and time", "Entry"],
          [
            ["April 7, 08:12", "SIEM alert: unusual outbound transfer from engineering file server ENG-FS2."],
            [
              "April 7, 08:55",
              "Analyst confirms that 38 GB of customer design drawings were sent to an outside address. Incident IR-Y2-014 declared and classified Severity 2.",
            ],
            ["April 7, 09:15", "Response team lead notifies the chief information officer (incident commander)."],
            [
              "April 7, 09:40",
              "Analyst finds that the attacker signed in to the email administration console with a stolen administrator credential.",
            ],
            [
              "April 7, 10:05-17:00",
              "Response team coordinates by corporate email and chat (messages attached to the ticket).",
            ],
            ["April 7, 12:10-13:20", "Responders capture ENG-FS2's memory and image its disks (see the evidence log)."],
            ["April 7, 13:30", "ENG-FS2 disconnected from the network."],
            ["April 7, 14:00", "Chief information officer notifies general counsel."],
            ["April 9", "Attacker's access removed, administrator credentials reset, malware removed."],
            ["April 10, 11:00", "Chief information officer notifies the cyber insurer."],
            ["April 11", "ENG-FS2 restored from a clean backup and verified."],
            ["April 14", "Incident closed."],
          ],
          { widths: [200, null] },
        ),
      ),
      exhibit(
        "evidence",
        "Evidence Log",
        p("**Cobalt Ridge Manufacturing, Inc.**\n**Incident IR-Y2-014: evidence and chain of custody**"),
        table(
          ["Item", "Description", "Collected", "SHA-256 hash recorded", "Custody"],
          [
            [
              "EV-1",
              "Memory capture of ENG-FS2",
              "April 7, 12:10-12:40",
              "Yes",
              "Responder to forensic firm, April 7, 15:00; form signed at each transfer",
            ],
            [
              "EV-2",
              "Forensic image of ENG-FS2's disks",
              "April 7, 12:45-13:20",
              "Yes",
              "Responder to forensic firm, April 7, 15:00; form signed at each transfer",
            ],
          ],
          { widths: [60, 190, 150, 120, null] },
        ),
      ),
    ],
    body: [
      p(
        "Cobalt Ridge Manufacturing, Inc. makes precision components to its customers' designs. In April, Year 2, an attacker copied customer design drawings from one of its engineering file servers. The security manager has drafted the section of the post-incident report that compares the response with the incident response plan, and the audit committee has asked internal audit to test that section before it is presented. You are the internal audit senior. Review the draft against the exhibits.",
      ),
      p(REVIEW_DIRECTIONS),
      review(
        "report",
        rfields(
          ["Report:", "Post-incident report, incident IR-Y2-014"],
          ["Section:", "5. Compliance with the incident response plan (DRAFT)"],
          ["Prepared by:", "Security manager"],
          ["Date:", "April 21, Year 2"],
        ),
        rp(
          "This section compares the response to incident IR-Y2-014 with the requirements of the incident response plan. ",
          segment(
            "severity",
            "The analyst correctly classified the incident as Severity 2, because the attacker's access was limited to one file server.",
            [
              "The incident should have been classified as Severity 1, because the analyst had confirmed that Restricted customer design drawings were sent outside the company.",
              "The incident should have been classified as Severity 3, because no production system stopped working.",
              "The incident needed no severity rating, because the plan rates only ransomware.",
            ],
            "The incident should have been classified as Severity 1, because the analyst had confirmed that Restricted customer design drawings were sent outside the company.",
            "Severity 1 covers a confirmed compromise of Restricted data, and at 08:55 the analyst confirmed that 38 GB of customer design drawings, which the plan calls Restricted, had left the company. How many servers the attacker reached does not decide the rating. Severity 3 is for suspicious activity, and ransomware is only one of the Severity 1 criteria.",
          ),
        ),
        rp(
          segment(
            "escalation",
            "The response team lead notified the incident commander at 09:15, 20 minutes after the incident was classified, within the plan's 30-minute requirement.",
            [
              "The response team lead notified the incident commander at 09:15, 63 minutes after the SIEM alert, later than the plan's 30-minute requirement.",
              "The response team lead notified the incident commander at 09:15, although the plan requires notice to the incident commander only for Severity 1 incidents.",
            ],
            "original",
            "The plan measures the 30 minutes from classification, which happened at 08:55, not from the 08:12 alert: 09:15 is 20 minutes later. The requirement applies to Severity 1 and 2 alike, so the misclassification does not change this conclusion.",
          ),
          " ",
          segment(
            "channel",
            "Because the corporate email system stayed available throughout the incident, the team rightly coordinated the response by email and chat.",
            [
              "Although the analyst found at 09:40 that the attacker had signed in to the email administration console, the team kept coordinating by corporate email and chat instead of moving to the out-of-band channel, as the plan requires.",
              "Because the attacker reached the email administration console rather than employees' mailboxes, the plan allowed the team to keep using email and chat.",
            ],
            "Although the analyst found at 09:40 that the attacker had signed in to the email administration console, the team kept coordinating by corporate email and chat instead of moving to the out-of-band channel, as the plan requires.",
            "The plan calls for the out-of-band channel on any sign that an attacker has access to email or chat. An attacker in the email administration console could read the team's messages, so coordinating by email and chat until 17:00 departed from the plan, whether or not the system stayed up.",
          ),
        ),
        rp(
          segment(
            "containment",
            "ENG-FS2 was disconnected at 13:30, 4 hours 35 minutes after the incident was declared, within the plan's 8-hour containment target.",
            [
              "ENG-FS2 was disconnected at 13:30, 4 hours 35 minutes after the incident was declared, which exceeded the plan's 4-hour containment target for a Severity 1 incident.",
              "ENG-FS2 was disconnected at 13:30, 5 hours 18 minutes after the SIEM alert, within the plan's 8-hour containment target.",
              "Containment time is not measured for an incident in which data has already left the company.",
            ],
            "ENG-FS2 was disconnected at 13:30, 4 hours 35 minutes after the incident was declared, which exceeded the plan's 4-hour containment target for a Severity 1 incident.",
            "From the 08:55 declaration to the 13:30 disconnection is 4 hours 35 minutes. That meets the 8-hour target only for the wrong severity: as a Severity 1 incident it had a 4-hour target, which it missed by 35 minutes. The plan measures from the declaration, not the alert.",
          ),
          " ",
          segment(
            "evidence",
            "Before ENG-FS2 was disconnected, responders captured its memory, imaged its disks, recorded each image's hash, and logged every item on a chain-of-custody form, as the plan requires.",
            [
              "Responders should have shut ENG-FS2 down at once, before capturing its memory, to stop the transfer sooner.",
              "Responders did not need chain-of-custody forms, because no lawsuit has been filed.",
            ],
            "original",
            "The evidence log shows the memory capture (12:10-12:40) and disk image (12:45-13:20) finished before the 13:30 disconnection, with hashes recorded and a signed form at each transfer. Memory is captured first because it vanishes at shutdown, and custody records are kept because evidence may be needed later for a lawsuit, a regulator or an insurer.",
          ),
        ),
        rp(
          "The incident commander notified general counsel at 14:00 on April 7, about 5 hours after the incident was declared. ",
          segment(
            "insurer",
            "The cyber insurer was notified on April 10, which is acceptable because notice to an insurer may be given at any time before a claim is filed.",
            [
              "The cyber insurer was not notified until 11:00 on April 10, about 74 hours after the incident was declared, later than the 24 hours the plan requires; late notice can put coverage at risk.",
              "The cyber insurer was notified on April 10, within the plan's 72-hour requirement.",
            ],
            "The cyber insurer was not notified until 11:00 on April 10, about 74 hours after the incident was declared, later than the 24 hours the plan requires; late notice can put coverage at risk.",
            "The plan requires notice to the insurer within 24 hours after the declaration at 08:55 on April 7. Notice at 11:00 on April 10 came 3 days and 2 hours, about 74 hours, later. Cyber policies require prompt notice, and late notice can jeopardize coverage, which is why the plan sets a deadline.",
          ),
          " ",
          segment(
            "tabletop",
            "Because the response team handled this incident well, the tabletop exercise planned for this year will be dropped.",
            [
              "Because the response team handled this incident well, this year's tabletop exercise will be limited to the response team lead.",
              "Because the response team handled this incident well, tabletop exercises will be held every third year from now on.",
            ],
            "delete",
            "This section reports whether the response followed the plan, and a decision about future exercises is not such a finding. Its premise is also wrong: the response departed from the plan on severity, communication, containment and the insurer's notice. No version of the sentence belongs in the section.",
          ),
        ),
        rp(
          "The incident was closed on April 14. ",
          segment(
            "lessons",
            "A lessons-learned review will be held at the quarterly security meeting in July.",
            [
              "A lessons-learned review must be held by April 28, within 14 days after the incident was closed, and its results reported to the audit committee.",
              "No lessons-learned review is needed, because the incident has been closed.",
              "A lessons-learned review will be held within 14 days after the audit committee receives this report.",
            ],
            "A lessons-learned review must be held by April 28, within 14 days after the incident was closed, and its results reported to the audit committee.",
            "The plan requires the review within 14 days after closure: April 14 plus 14 days is April 28. A July meeting would be months late, and the deadline runs from closure, not from the audit committee's receipt of the report. Without the review, the weaknesses this incident exposed can be exploited again.",
          ),
        ),
      ),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00040",
    title: "Cyber insurance: retention, sub-limits and waiting period applied to an incident",
    blueprint: "II-D",
    skill: "Application",
    reference: incidents,
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policy",
        "Cyber Insurance Policy",
        p(
          "**Penhallow Online Retail, Inc.**\n**Cyber insurance policy: declarations and key terms**\nPolicy period January 1 to December 31, Year 2; annual premium $38,000",
        ),
        table(
          ["Coverage", "Limit", "Retention or waiting period"],
          [
            ["Policy aggregate limit, all coverages combined", "$1,500,000", ""],
            [
              "First-party: incident response costs (forensic investigation, legal advice, notification and call center, data restoration)",
              "Within the aggregate limit",
              "$75,000 retention per incident, applied once to the total of these costs",
            ],
            [
              "First-party: cyber extortion (ransom paid with the insurer's consent, where lawful)",
              "$250,000 sub-limit",
              "None",
            ],
            [
              "First-party: business interruption (lost net income while the online store is down)",
              "$500,000 sub-limit",
              "12-hour waiting period for each outage; income lost during the first 12 hours is not covered",
            ],
            [
              "Third-party: liability (defense costs and settlements of claims by customers and others)",
              "Within the aggregate limit",
              "None",
            ],
          ],
          { widths: [null, 190, 270] },
        ),
        ul(
          "**Sub-limits** are part of, not in addition to, the aggregate limit.",
          "**Exclusions** include costs to improve systems beyond their condition before the incident (betterment), incidents that began before the retroactive date of January 1, Year 1, intentional acts of the insured, and losses caused by failing to maintain the required controls: multi-factor authentication on remote access, and offline backups.",
          "**Conditions** include notice to the insurer within 72 hours after an incident is discovered and use of the insurer's panel firms for forensic and legal work.",
        ),
      ),
      exhibit(
        "costs",
        "Incident Cost Summary",
        p("**Penhallow Online Retail, Inc.**\n**Ransomware incident of March 9, Year 2: cost summary prepared by the controller**"),
        p(
          "Ransomware encrypted the online store's servers on March 9, Year 2. Penhallow discovered the attack that morning and notified the insurer the same day. The forensic firm found that the attacker first got in on March 2, Year 2, through a phishing email. Multi-factor authentication on remote access and offline backups were in place throughout. Penhallow restored its systems from the offline backups and, with the insurer's consent, paid a ransom to stop the attacker from publishing customer data it had copied. The forensic firm and the law firm are on the insurer's panel.",
        ),
        table(
          ["Cost", "Amount"],
          [
            ["Forensic investigation", "$210,000"],
            ["Outside legal counsel", "65,000"],
            ["Customer notification and call center", "48,000"],
            ["Data restoration from offline backups", "92,000"],
            ["Ransom payment", "320,000"],
            ["Upgrade to a next-generation firewall, which Penhallow did not have before the incident", "85,000"],
            ["Settlement of a claim by customers whose data was copied", "140,000"],
            ["Defense costs for that claim", "35,000"],
            ["**Total costs paid**", "**$995,000**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p(
          "The online store was down for 54 hours. The forensic accountant measured the lost net income at $5,500 for each hour of the outage. No other claims were made under the policy in Year 2.",
        ),
      ),
    ],
    body: [
      p(
        "Penhallow Online Retail, Inc. sells outdoor gear through its online store. In March, Year 2, a ransomware attack shut the store down and exposed customer data. The controller has asked you, a CPA advising the company, to work out how much of the incident's cost its cyber insurance policy will pay and how much Penhallow will bear.",
      ),
      p(
        "**Part 1.** For each cost in column A, select in column B how the *Cyber Insurance Policy* exhibit treats it. " +
          ANY_TIMES,
      ),
      grid("coverage", [470, 345], [
        [head("Cost"), head("Treatment under the policy")],
        [
          cell("Forensic investigation"),
          coverage(
            "First-party coverage",
            "First-party coverage pays the insured's own losses, and forensic investigation by a panel firm is one of the incident response costs the policy lists. The retention reduces the payment on the total of those costs but does not exclude this one.",
          ),
        ],
        [
          cell("Ransom payment"),
          coverage(
            "First-party coverage",
            "The ransom is Penhallow's own loss, paid lawfully and with the insurer's consent, so it falls under the first-party cyber extortion coverage, up to its $250,000 sub-limit.",
          ),
        ],
        [
          cell("Settlement of the customers' claim"),
          coverage(
            "Third-party coverage",
            "Third-party coverage pays claims brought by others, here customers whose data was copied, including settlements and defense costs.",
          ),
        ],
        [
          cell("Upgrade to a next-generation firewall"),
          coverage(
            "Not covered: excluded by the policy",
            "Penhallow had no such firewall before the incident, so the upgrade improves its systems beyond their prior condition. That is betterment, which the policy excludes.",
          ),
        ],
      ]),
      p("**Part 2.** Calculate each amount in column A and enter it in column B."),
      ul("Enter whole dollars.", "If the insurer pays nothing for an item, enter 0."),
      grid("amounts", [560, 255], [
        [head("Amount"), head("Amount ($)")],
        [
          cell("Insurer's payment for incident response costs"),
          num(
            340000,
            "Incident response costs: $210,000 + $65,000 + $48,000 + $92,000 = $415,000. The $75,000 retention applies once to that total: $415,000 - $75,000 = $340,000. Applying it to each cost separately would wrongly leave the $65,000 and $48,000 items uncovered.",
          ),
        ],
        [
          cell("Insurer's payment for the ransom"),
          num(
            250000,
            "The ransom of $320,000 is capped by the $250,000 cyber extortion sub-limit, with no retention. Penhallow bears the other $70,000.",
          ),
        ],
        [
          cell("Insurer's payment for business interruption"),
          num(
            231000,
            "Income lost in the first 12 hours of the 54-hour outage is not covered: (54 - 12) × $5,500 = 42 × $5,500 = $231,000, within the $500,000 sub-limit. Penhallow bears 12 × $5,500 = $66,000.",
          ),
        ],
        [
          cell("Total insurer payment for the incident"),
          num(
            996000,
            "$340,000 + $250,000 + $231,000 + third-party coverage of $140,000 + $35,000 = $175,000, with no retention, gives $996,000. That is within the $1,500,000 aggregate limit, which the sub-limits sit inside, and no other claims used it up. The firewall upgrade adds nothing.",
          ),
        ],
        [
          cell("Total cost of the incident that Penhallow bears, including lost income"),
          num(
            296000,
            "Total cost: costs paid of $995,000 plus lost income of 54 × $5,500 = $297,000, or $1,292,000. Less the insurer's $996,000 leaves $296,000: the $75,000 retention, $70,000 of ransom above the sub-limit, the $85,000 excluded firewall upgrade, and $66,000 of income lost during the waiting period.",
          ),
        ],
      ]),
    ],
  },
];
