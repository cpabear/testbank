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

/**
 * ISC task-based simulations TBS-ISC-00021 to TBS-ISC-00030: Area II,
 * security, from handling regulated data through threats, mitigation and
 * security testing.
 */

/* ---- TBS-ISC-00021: data handling under HIPAA, GDPR and PCI DSS ---------- */

const ROLES = [
  "Covered entity",
  "Business associate",
  "Neither a covered entity nor a business associate",
  "Controller",
  "Processor",
  "Supervisory authority",
  "Merchant",
  "Third-party service provider",
];
const role = picker(ROLES);

/* ---- TBS-ISC-00022: threat agents and attack types ----------------------- */

const AGENTS = [
  "Script kiddie",
  "Hacktivist",
  "Organized crime group",
  "Competitor",
  "Nation-state actor",
  "Malicious insider",
  "Negligent insider",
];
const agent = picker(AGENTS);

const ATTACKS = [
  "Business email compromise",
  "Distributed denial of service (DDoS)",
  "Logic bomb",
  "Pharming",
  "Ransomware",
  "Spear phishing",
  "SQL injection",
  "Tailgating",
  "Trojan horse",
  "Watering hole attack",
  "Whaling",
  "Worm",
];
const attack = picker(ATTACKS);

/* ---- TBS-ISC-00023: stages of an attack ---------------------------------- */

const STAGES = [
  "Reconnaissance",
  "Gaining access",
  "Escalation of privileges",
  "Maintaining access",
  "Network exploitation",
  "Covering tracks",
  "Not part of the attack",
];
const stage = picker(STAGES);

const STAGE_CONTROLS = [
  "Account lockout after five failed sign-in attempts",
  "Number matching in the multi-factor authentication app",
  "Applying the vendor's patch for the print service flaw",
  "Blocking inbound traffic to port 3389 at the perimeter firewall",
  "Blocking uploads to file-sharing sites that are not on an approved list",
  "Forwarding each log entry to the SIEM as it is written",
];
const stageControl = picker(STAGE_CONTROLS);

/* ---- TBS-ISC-00024: threats from connections and to cloud assets --------- */

const CONNECTION_THREATS = [
  "Credential stuffing",
  "Distributed denial of service (DDoS)",
  "SQL injection",
  "A compromised vendor used as a path into the network",
  "Insecure application programming interface (API)",
  "Malicious code in a trusted software update",
  "Misconfigured cloud storage",
  "Hijacking of the cloud administrator account",
  "Failure of the provider's isolation between cloud customers",
];
const connectionThreat = picker(CONNECTION_THREATS);

const CONNECTION_CONTROLS = [
  "Multi-factor authentication for customer accounts",
  "Web application firewall rules that block injected database commands",
  "Restricting the contractor's VPN account to a segment holding only the HVAC controllers",
  "Strong authentication between the two systems, with access limited to the functions the partner needs",
  "Automated configuration monitoring that alerts when any storage is publicly readable",
  "Multi-factor authentication and an individual named account for each administrator",
  "Checking the digital signature of each update before installing it",
  "Reviewing the cloud provider's SOC 2 report",
];
const connectionControl = picker(CONNECTION_CONTROLS);

/* ---- TBS-ISC-00025: preventive, detective and corrective controls -------- */

const PURPOSES = ["Preventive", "Detective", "Corrective"];
const purpose = picker(PURPOSES);

const CONTROL_TYPES = ["Administrative", "Physical", "Technical"];
const controlType = picker(CONTROL_TYPES);

/* ---- TBS-ISC-00026: authentication and authorization --------------------- */

const MODELS = [
  "Discretionary access control (DAC)",
  "Mandatory access control (MAC)",
  "Role-based access control (RBAC)",
  "Rule-based access control",
  "Attribute-based access control (ABAC)",
];
const model = picker(MODELS);

/* ---- TBS-ISC-00027: user access review ----------------------------------- */

const EXCEPTIONS = [
  "No exception",
  "Shared or generic user ID",
  "No matching employee or approved contractor",
  "Conflicting roles held by one user",
  "Terminated employee's ID still active",
  "Role from a previous job not removed",
  "Dormant ID not disabled",
  "Contractor access past its end date",
];
const exception = picker(EXCEPTIONS);

/* ---- TBS-ISC-00028: vulnerability management ----------------------------- */

const PRIORITIES = ["Low", "Medium", "High", "Critical"];
const priority = picker(PRIORITIES);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-ISC-00021",
    title: "HIPAA, GDPR and PCI DSS: practices for handling patient, personal and card data",
    blueprint: "II-C",
    skill: "Application",
    reference: "/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "administrator-email",
        "Email from Practice Administrator",
        fields(
          ["From:", "Renata Holloway, Practice Administrator, Wrenfield Dermatology Group"],
          ["To:", "Engagement team"],
          ["Date:", "September 16, Year 2"],
          ["Subject:", "Background for the data handling review"],
        ),
        p("Thank you for helping us prepare for next year. Some background on how we operate:"),
        ul(
          "We are a physician group with four clinics in central Ohio and 46 physicians and physician assistants. We bill health insurers and Medicare electronically through our practice management system.",
          "Since March, Year 1, we have offered video second-opinion consultations to patients in the Netherlands. The service is marketed on a Dutch-language page of our website and priced in euros, and about 300 Dutch patients have used it. We have no office, staff, or other establishment in the EU, but our lawyers have confirmed that the GDPR applies to our processing of the Dutch patients' data.",
          "We sell our own line of skin care products on our website. Customers pay by credit card on a checkout page that Paywell Checkout LLC hosts, and those card numbers go straight to Paywell. At the clinics, front desk staff take card payments in person and by phone through Paywell's virtual terminal, a web page that sends each payment to Paywell for authorization.",
          "Our compliance working group has listed the open items in the attached review. For each one, we would like to know what practice we should adopt.",
        ),
        p("Renata"),
      ),
      exhibit(
        "vendor-inventory",
        "Vendor and Data Inventory",
        p(
          "**Wrenfield Dermatology Group**\n**Vendors with access to Wrenfield data or systems**\n**As of September 1, Year 2**",
        ),
        table(
          ["Vendor", "Service", "Data involved"],
          [
            [
              "Strata Vault Inc.",
              "Stores encrypted copies of the nightly backups of the electronic health record (EHR) system in its data center. Strata Vault has no key and cannot read the backups.",
              "Patient records (encrypted)",
            ],
            [
              "Northgate Fiber",
              "Internet service provider for the four clinics. Carries Wrenfield's internet traffic, including claims sent to insurers, and keeps no copy of the data beyond the time needed to transmit it.",
              "Claims and other traffic, in transit only",
            ],
            [
              "Medilink Video Inc.",
              "Runs the video platform for the Netherlands consultations. Records each session and stores the recordings and visit notes, on Wrenfield's documented instructions and for no other purpose.",
              "Dutch patients' names, contact details, bookings, recordings, and visit notes",
            ],
            [
              "Paywell Checkout LLC",
              "Hosts the checkout page of the online store, provides the virtual terminal the front desks use, and processes the card payments.",
              "Card numbers, expiration dates, and security codes",
            ],
            [
              "Corbel Pathology Associates",
              "Examines skin biopsies taken at the clinics and reports the results to the treating physician.",
              "Patients' names, dates of birth, clinical history, and biopsy results",
            ],
            [
              "Ledgerwood & Pike LLP",
              "Audits Wrenfield's annual financial statements. Has no access to patient records.",
              "General ledger and payroll records",
            ],
          ],
          { widths: [170, null, 220] },
        ),
      ),
      exhibit(
        "review",
        "Data Handling Review",
        p(
          "**Wrenfield Dermatology Group**\n**Data handling review: open items**\n**Prepared by the compliance working group, September 15, Year 2**",
        ),
        table(
          ["Item", "Rule set", "Current practice or proposal"],
          [
            [
              "1",
              "PCI DSS",
              "For cosmetic procedures, which insurers do not cover, front desk staff take card payments by phone. They write the card number, expiration date, and three-digit security code on a paper card authorization form, enter the payment in Paywell's virtual terminal, and file the form in a locked cabinet for two years in case a charge must be refunded or repeated. The virtual terminal can refund or repeat any past charge from its Paywell transaction number, without the card number.",
            ],
            [
              "2",
              "PCI DSS",
              "Patients may keep a card on file to pay the balance left after their insurer pays. The practice management system stores each full card number in a text field that every front desk user sees on the patient's account screen. To charge a balance, staff copy the number into the virtual terminal. Paywell has offered to keep the card numbers in its vault and give Wrenfield a token for each card, which the virtual terminal accepts in place of the card number.",
            ],
            [
              "3",
              "GDPR",
              "The intake form for the Netherlands consultations asks each patient to upload a scan of his or her passport \"for our records.\" Patients are identified at each video visit by a one-time code sent to their phones, and no one at Wrenfield or Medilink uses the scans. About 300 scans are stored with the patients' records.",
            ],
            [
              "4",
              "GDPR",
              "On Wrenfield's instructions, Medilink keeps every session recording indefinitely. Physicians use a recording only to complete the visit notes, which they sign within seven days of the visit. Counsel has confirmed that the signed visit notes are the medical record the law requires Wrenfield to keep and that the recordings are not part of it.",
            ],
            [
              "5",
              "GDPR",
              "On September 2, a Dutch woman who had booked a consultation and then canceled it asked Wrenfield to erase all of her personal data. No consultation took place, no fee was charged, and no medical record was created. Her booking is in Wrenfield's scheduling system and on Medilink's platform, and she is on Wrenfield's newsletter list.",
            ],
            [
              "6",
              "GDPR",
              "Medilink has told Wrenfield that from November 1 it will store the recordings and visit notes with Ostia Cloud, a hosting company, rather than in its own data center. Wrenfield's contract with Medilink gives no general authorization to engage other processors.",
            ],
            [
              "7",
              "HIPAA",
              "Front desk staff schedule visits, check patients in, and verify insurance. Every front desk user has the EHR's clinical role, which shows full visit notes, biopsy results, and photographs of skin lesions.",
            ],
            [
              "8",
              "HIPAA",
              "Six physicians chart from home on Wrenfield laptops that hold copies of patient records. The laptops' built-in full-disk encryption, which costs nothing extra to use, is turned off, and Wrenfield's Year 2 risk analysis rated laptop theft as a high risk. The IT manager notes that encryption is an addressable implementation specification under the Security Rule and proposes to leave it off.",
            ],
            [
              "9",
              "HIPAA",
              "Physicians send biopsy requisitions, which give the patient's name, date of birth, and clinical history, to Corbel Pathology Associates by ordinary email over the internet. Corbel's email system supports encrypted delivery, and Corbel also offers a secure web portal for requisitions.",
            ],
          ],
          { widths: [50, 90, null] },
        ),
      ),
    ],
    body: [
      p(
        "Wrenfield Dermatology Group, a physician group in Ohio, has engaged your firm to help it prepare for a review of how it handles patient, personal, and card data. You are assigned to recommend the practices Wrenfield should adopt.",
      ),
      p(
        "**Part 1.** Using the information in the exhibits above, select in column C the role that each party in column A has under the source named in column B. " +
          ANY_TIMES,
      ),
      grid("roles", [290, 140, 400], [
        [head("Party"), head("Source"), head("Role under the source")],
        [
          cell("Strata Vault Inc."),
          cell("HIPAA"),
          role(
            "Business associate",
            "A business associate creates, receives, maintains, or transmits PHI on behalf of a covered entity, and Wrenfield, a health care provider that bills electronically, is a covered entity. Strata Vault maintains Wrenfield's electronic PHI, so it is a business associate even though the backups are encrypted and it has no key: HHS reasons that a host that stores ePHI still affects its integrity and availability. Wrenfield needs a business associate agreement with it.",
          ),
        ],
        [
          cell("Medilink Video Inc."),
          cell("GDPR"),
          role(
            "Processor",
            "Medilink processes the Dutch patients' personal data on Wrenfield's behalf, on its documented instructions and for no purpose of its own, so it is a processor, bound by the contract that Article 28 requires. Wrenfield, which decides why and how the data is processed, is the controller.",
          ),
        ],
        [
          cell("Paywell Checkout LLC"),
          cell("PCI DSS"),
          role(
            "Third-party service provider",
            "Paywell processes the card data on Wrenfield's behalf, which makes it a third-party service provider. Wrenfield, which accepts the cards, is the merchant, and it must still manage Paywell under Requirement 12.8, because outsourcing payment processing does not outsource Wrenfield's responsibility.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each open item in the *Data Handling Review* exhibit, select in column B the practice Wrenfield should adopt to meet the rule set named for the item.",
      ),
      grid("practices", [300, 530], [
        [head("Open item"), head("Practice Wrenfield should adopt")],
        [
          cell("1. Card authorization forms for phone payments"),
          pick(
            [
              "Keep filing the forms in the locked cabinet for two years",
              "Black out the security code and keep the forms two years",
              "Scan each form to an encrypted share, then shred the paper",
              "Cross-cut shred each form once the payment is authorized",
            ],
            "Cross-cut shred each form once the payment is authorized",
            "The security code is sensitive authentication data, which PCI DSS Requirements 3.3.1 and 3.3.1.2 forbid keeping after authorization, even encrypted, so neither the locked cabinet nor an encrypted scan is allowed. Blacking out the code would still keep card numbers for two years with no business need, since Paywell can refund or repeat a charge from its transaction number, and Requirement 3.2.1 limits stored account data to what a business need requires. Cross-cut shredding, which Requirement 9.4.6 names, destroys the form so the data cannot be reconstructed.",
          ),
        ],
        [
          cell("2. Cards on file in the practice management system"),
          pick(
            [
              "Replace each stored card number with a Paywell token",
              "Replace each stored card number with a keyed hash of it",
              "Keep only the first six and last four digits of each card",
              "Mask the number on screen but keep storing it in full",
            ],
            "Replace each stored card number with a Paywell token",
            "Wrenfield must still charge these cards, so it needs a stored value that can be charged without keeping the card number. The virtual terminal accepts a Paywell token in place of the card number, the numbers move to Paywell's vault, and index tokens are one of the methods Requirement 3.5.1 accepts for rendering stored PAN unreadable. A keyed hash or truncation also renders the number unreadable, but neither can be turned back into a card number to charge. Masking the screen meets Requirement 3.4.1 for display but leaves the full number stored in clear text, which Requirement 3.5.1 forbids.",
          ),
        ],
        [
          cell("3. Passport scans collected at intake"),
          pick(
            [
              "Keep collecting passport scans, but encrypt them at rest",
              "Stop collecting new passport scans but keep the 300 already held",
              "Keep collecting passport scans, with each patient's consent",
              "Stop collecting passport scans and delete those already held",
            ],
            "Stop collecting passport scans and delete those already held",
            "Data minimization (GDPR Article 5(1)(c)) limits personal data to what is adequate, relevant, and necessary for the purpose. Patients are identified by a one-time code and no one uses the scans, so collecting them serves no purpose, and storage limitation (Article 5(1)(e)) means the 300 scans already held must be deleted too, so stopping new collection alone is not enough. Encryption protects data that should not be held at all, and consent does not make unnecessary data necessary: the principles apply whatever the lawful basis.",
          ),
        ],
        [
          cell("4. Session recordings kept by Medilink"),
          pick(
            [
              "Keep each recording for as long as the visit notes are kept",
              "Have Medilink delete each recording once the notes are signed",
              "Pseudonymize the recordings and keep them indefinitely",
              "Have Medilink delete each recording 12 months after the visit",
            ],
            "Have Medilink delete each recording once the notes are signed",
            "Storage limitation (GDPR Article 5(1)(e)) allows personal data to be kept in identifiable form only as long as its purpose needs. A recording's only purpose is completing the visit notes, which ends when the physician signs them, and the law's retention requirement attaches to the notes, not the recordings. As controller, Wrenfield sets the retention period and instructs its processor, Medilink, to delete. Keeping the recordings as long as the notes, or for a fixed 12 months, holds them long after the notes are signed, and pseudonymized data is still personal data.",
          ),
        ],
        [
          cell("5. The canceled patient's request for erasure"),
          pick(
            [
              "Erase her data at Wrenfield and have Medilink erase its copy",
              "Erase her data at Wrenfield and refer her to Medilink for the rest",
              "Remove her from the newsletter list and keep her booking record",
              "Pseudonymize her booking record and keep it for reporting",
            ],
            "Erase her data at Wrenfield and have Medilink erase its copy",
            "Under GDPR Article 17, a controller must erase personal data without undue delay when it is no longer needed for its purpose or the data subject withdraws consent and no exception applies. The consultation was canceled, no medical record or fee exists, and nothing suggests a legal claim, so no Article 17(3) exception applies. Wrenfield is the controller, so it must have its processor, Medilink, erase its copy as well (Articles 19 and 28(3)) rather than send her to Medilink, and it must reply within one month (Article 12(3)). Pseudonymized data is still personal data.",
          ),
        ],
        [
          cell("6. Medilink's move to Ostia Cloud"),
          pick(
            [
              "Take no action, as Medilink answers for its own vendors",
              "Accept the change once Ostia sends Wrenfield its SOC 2 report",
              "Authorize it in writing if Medilink binds Ostia to the same terms",
              "Refuse the change, as a processor may never use another one",
            ],
            "Authorize it in writing if Medilink binds Ostia to the same terms",
            "Ostia would process the patients' data for Medilink, which makes it a sub-processor. Under GDPR Article 28(2), a processor may engage another processor only with the controller's prior written authorization, and Wrenfield's contract gives no general authorization. Article 28(4) requires Medilink to impose the same data protection obligations on Ostia by contract, and Medilink stays fully liable to Wrenfield. Doing nothing ignores the authorization rule, a SOC 2 report gives assurance but no authorization or contract, and a processor may use another processor once authorized.",
          ),
        ],
        [
          cell("7. Front desk access to the EHR"),
          pick(
            [
              "Keep the clinical role, as their work is health care operations",
              "Keep the clinical role, but log each view of a visit note",
              "Assign a front desk role limited to the data their duties need",
              "Ask each patient to authorize front desk access to the record",
            ],
            "Assign a front desk role limited to the data their duties need",
            "HIPAA's minimum necessary standard applies to a covered entity's own uses of PHI for payment and health care operations: Wrenfield must identify the classes of its workforce who need access and the categories of PHI each needs, and limit access to them (45 CFR 164.514(d)(2)). Scheduling, check-in, and insurance checks do not need visit notes, biopsy results, or photographs. Being a permitted use does not lift the standard, logging views only detects access the staff should not have, and no authorization is needed for these uses.",
          ),
        ],
        [
          cell("8. Laptops used for charting at home"),
          pick(
            [
              "Turn on the encryption once the Year 3 risk analysis is done",
              "Leave encryption off and require strong passwords",
              "Leave it off and document why in the risk analysis",
              "Turn on the built-in full-disk encryption on each laptop",
            ],
            "Turn on the built-in full-disk encryption on each laptop",
            "An addressable implementation specification is not optional. The covered entity must assess it and implement it if it is reasonable and appropriate; only if it is not may the entity document why and adopt an equivalent alternative measure, where that is reasonable and appropriate (45 CFR 164.306(d)(3)). Encryption that costs nothing extra, for a risk the risk analysis rates high, is reasonable and appropriate now, so documenting a decision to skip it does not comply, and waiting for the Year 3 risk analysis leaves a risk already rated high unaddressed. Passwords do not make the data unreadable on a stolen laptop, while encryption meeting HHS's guidance would mean a lost laptop is not a breach of unsecured PHI.",
          ),
        ],
        [
          cell("9. Biopsy requisitions sent to Corbel"),
          pick(
            [
              "Sign a business associate agreement with Corbel before sending",
              "Send requisitions only by encrypted email or Corbel's portal",
              "Remove the clinical history before sending each requisition",
              "Obtain each patient's written authorization before sending",
            ],
            "Send requisitions only by encrypted email or Corbel's portal",
            "Sending PHI over the internet by ordinary email risks interception, and the Security Rule's transmission security standard calls for guarding ePHI in transit; encryption is addressable and plainly reasonable here, since Corbel supports encrypted email and a portal. Corbel receives the PHI to treat the patient, so it is not a business associate and needs no agreement, and the minimum necessary standard does not apply to disclosures to a provider for treatment, so the pathologist may receive the clinical history. Disclosures for treatment need no authorization.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00022",
    title: "Threat agents and attack types: classifying a year's incidents",
    blueprint: "II-B-1",
    skill: "Application",
    reference: "/isc/security/threats-and-attacks",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "incident-register",
        "Security Incident Register",
        p("**Calder Ridge Lumber Co.**\n**Security incident register, Year 2**"),
        table(
          ["No.", "Date", "What happened", "Effect"],
          [
            [
              "IR-1",
              "February 11",
              "The online order portal could not be reached for nine hours. Traffic peaked at about 40 times normal volume and came from roughly 60,000 internet addresses, most of them belonging to home routers and security cameras.",
              "About 300 orders delayed; no data accessed",
            ],
            [
              "IR-2",
              "April 3",
              "Accounts payable paid an invoice of $84,600 to a new bank account after an email from the account of Brennan Saw & Blade, a regular supplier, asked that future payments go to a new account at a different bank. The clerk did not call the supplier to confirm.",
              "$84,600 paid; the bank recovered $12,000",
            ],
            [
              "IR-3",
              "June 30",
              "Timekeeping files for all three mills were deleted during the first payroll run after June 15.",
              "Payroll two days late; files restored from backup",
            ],
            [
              "IR-4",
              "August 19",
              "A man in a courier's uniform followed an engineer through the badge-controlled door of the engineering office without badging in. He was seen photographing drawings on a desk and left before security arrived.",
              "Drawings of a new kiln design exposed",
            ],
            [
              "IR-5",
              "November 7",
              "Endpoint software found unfamiliar malware on four engineering workstations that run the kiln control software. It had been sending data to an outside server for about 14 months.",
              "Kiln design and operating data exposed",
            ],
          ],
          { widths: [55, 100, null, 190] },
        ),
      ),
      exhibit(
        "investigation-notes",
        "Investigation Notes",
        p("**Calder Ridge Lumber Co.**\n**Notes from the CISO's follow-up on each incident**"),
        table(
          ["No.", "Findings"],
          [
            [
              "IR-1",
              "The next day, a group calling itself the Old Growth Defense Network said on social media that it had taken the portal down to protest Calder's plan to harvest a stand of old-growth timber. Investigators found no demand for money and no sign of government involvement.",
            ],
            [
              "IR-2",
              "Brennan Saw & Blade confirmed that criminals had taken over its email account. Federal investigators told Calder that the receiving bank account belongs to a criminal ring that has run the same scheme against dozens of companies, moving the money through overseas accounts.",
            ],
            [
              "IR-3",
              "Code added to the payroll program in May deleted the files when it found that the employee number of the programmer who wrote it was missing from the payroll master file. He had been told in April that his job would be eliminated on June 15. He had rights to move code into production, so the change was never reviewed.",
            ],
            [
              "IR-4",
              "In October, a rival sawmill's sales brochure described a kiln design matching the drawings. A contractor who had worked for the rival told investigators that the rival had paid a man to obtain them.",
            ],
            [
              "IR-5",
              "The workstations were infected when engineers visited the website of a regional forestry equipment association, which attackers had compromised so that it planted code through a flaw in out-of-date web browsers. A federal advisory attributes the malware to a unit of a foreign government's intelligence service.",
            ],
          ],
          { widths: [55, null] },
        ),
      ),
    ],
    body: [
      p(
        "Calder Ridge Lumber Co., a privately held lumber producer, has hired a chief information security officer (CISO), who is preparing a report on the year's security incidents for the board's risk committee. Your firm is assisting the CISO, and you have been asked to classify the five incidents recorded during Year 2.",
      ),
      p(
        "Using the information in the exhibits above, select for each incident in column A the threat agent behind the incident in column B and the type of attack in column C. " +
          ANY_TIMES,
      ),
      grid("incidents", [220, 270, 340], [
        [head("Incident"), head("Threat agent"), head("Type of attack")],
        [
          cell("IR-1: Order portal outage"),
          agent(
            "Hacktivist",
            "The group said it acted to protest Calder's harvesting plans, asked for no money, and showed no government ties. An attacker promoting a political or social cause is a hacktivist: external and not nation-state sponsored.",
          ),
          attack(
            "Distributed denial of service (DDoS)",
            "Traffic from tens of thousands of compromised routers and cameras (a botnet) flooded the portal so that customers could not reach it. A DDoS attack targets availability; no data was accessed.",
          ),
        ],
        [
          cell("IR-2: Payment to a new bank account"),
          agent(
            "Organized crime group",
            "The money went to a criminal ring that runs the same scheme against many companies for profit, the mark of organized crime. The clerk who skipped the call-back was careless, but the threat agent behind the incident is the external criminal group.",
          ),
          attack(
            "Business email compromise",
            "An email from a supplier's real, taken-over account asking to change payment details is business email compromise. Spear phishing and whaling aim to steal credentials or deliver malware to a chosen person or executive; here the trick was redirecting a payment. Calling the supplier back at a known number is the usual control.",
          ),
        ],
        [
          cell("IR-3: Timekeeping files deleted"),
          agent(
            "Malicious insider",
            "The programmer acted deliberately, after learning he would lose his job, through access Calder had given him: an internal threat agent acting with intent. A negligent insider causes harm by accident.",
          ),
          attack(
            "Logic bomb",
            "Code hidden in a legitimate program that does nothing until a condition is met (here, the programmer's employee number disappearing from the payroll master file) is a logic bomb. A Trojan horse is malware disguised as a useful program that a user installs.",
          ),
        ],
        [
          cell("IR-4: Drawings photographed"),
          agent(
            "Competitor",
            "The rival paid someone to obtain the drawings and then used the design: a competitor seeking proprietary information. The courier's uniform did not make the man an insider, since he had no authorized access.",
          ),
          attack(
            "Tailgating",
            "Following an authorized person through a secured door without badging in is tailgating (piggybacking), a physical attack. A badge reader alone does not stop it; a mantrap, guards, and training staff to challenge strangers do.",
          ),
        ],
        [
          cell("IR-5: Malware on engineering workstations"),
          agent(
            "Nation-state actor",
            "A federal advisory attributes the malware to a unit of a foreign government's intelligence service, and the attackers stayed hidden for 14 months taking design data: an external, state-sponsored threat agent.",
          ),
          attack(
            "Watering hole attack",
            "The attackers compromised a legitimate site the engineers trusted and visited often, so visitors with out-of-date browsers were infected just by browsing it: a watering hole attack. In pharming, the victim is sent to a fake site by a corrupted address lookup; here the site was the real one.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00023",
    title: "Stages of a cyber-attack: mapping a SIEM timeline",
    blueprint: "II-B-1",
    skill: "Application",
    reference: "/isc/security/threats-and-attacks",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "siem-timeline",
        "SIEM Event Timeline",
        p(
          "**Ashdown Packaging Corp.**\n**Security information and event management (SIEM) system: events linked to incident INC-0315, March, Year 3**",
        ),
        p("All times are local, from synchronized system clocks."),
        table(
          ["Ref.", "Date and time", "Source", "Event"],
          [
            [
              "E1",
              "Mar. 2, 01:14-01:25",
              "Perimeter firewall",
              "4,180 connection attempts from 198.51.100.23 to ports 22, 443, and 3389 on all 64 of Ashdown's public internet addresses. All were blocked except those to port 443 on the VPN gateway and the public website.",
            ],
            [
              "E2",
              "Mar. 4, 02:00-03:40",
              "Vulnerability scanner",
              "Scheduled monthly credentialed scan of internal servers, run by the IT department's scanner account, svc-scan.",
            ],
            [
              "E3",
              "Mar. 9, 22:05-22:14",
              "Identity provider",
              "Fourteen multi-factor authentication push requests sent to the phone of user lmorales (payroll specialist), each after a correct password; the fourteenth was approved. A VPN session for lmorales opened from 198.51.100.23.",
            ],
            [
              "E4",
              "Mar. 9, 22:31-22:40",
              "Endpoint agent, workstation WS-117",
              "A process started in lmorales's session ran public exploit code for an unpatched flaw in the operating system's print service and gained full administrator (SYSTEM) rights on WS-117. At 22:40, lmorales was added to the Domain Admins group.",
            ],
            [
              "E5",
              "Mar. 9, 23:02",
              "Directory service",
              "A new account, svc-bkup2, was created and added to Domain Admins. Scheduled tasks were created on three servers to start a remote access tool each time the server restarts.",
            ],
            [
              "E6",
              "Mar. 10-14",
              "File server FS-02, ERP database server, firewall",
              "svc-bkup2 opened remote desktop sessions from WS-117 to FS-02 and to the ERP database server. A 38 GB compressed archive was uploaded from FS-02 to an external file-sharing site.",
            ],
            [
              "E7",
              "Mar. 15, 04:12",
              "File server FS-02",
              "The security event log on FS-02 was cleared by svc-bkup2, and the logging service was stopped.",
            ],
            [
              "E8",
              "Mar. 15, 04:13",
              "SIEM",
              "Alert: FS-02 stopped sending log entries. The analyst on call opened incident INC-0315 at 04:40.",
            ],
          ],
          { widths: [50, 125, 150, null] },
        ),
      ),
      exhibit(
        "lead-notes",
        "Notes from Incident Response Lead",
        fields(
          ["From:", "Tomas Brandt, Incident Response Lead, Ashdown Packaging Corp."],
          ["To:", "Advisory team"],
          ["Date:", "March 22, Year 3"],
          ["Subject:", "INC-0315 background"],
        ),
        ul(
          "The address 198.51.100.23 belongs to a hosting provider abroad. We have no business with it.",
          "lmorales says she approved the last push request because she assumed IT was testing something. Her password matches one exposed in a breach of a shopping site she uses personally; she had reused it at work.",
          "The vendor released a patch for the print service flaw used in E4 on January 20. It was not applied because the workstation patch window was postponed twice.",
          "The archive uploaded in E6 held customer pricing files and the February payroll export.",
          "Since last year, FS-02 has sent each log entry to the SIEM as it is written, so the SIEM kept the entries that were cleared from FS-02.",
          "The monthly scan in E2 ran on its normal schedule.",
        ),
        p("Tomas"),
      ),
    ],
    body: [
      p(
        "Ashdown Packaging Corp., a manufacturer of corrugated boxes, detected an intrusion on March 15, Year 3. Your firm's IT advisory practice is helping Ashdown's incident response team prepare its post-incident report, and you have been asked to map the events in the SIEM timeline to the stages of the attack.",
      ),
      p(
        "**Part 1.** Using the information in the exhibits above, select in column B the stage of the attack that each event in column A represents. If the event was not a step taken by the attacker, select \"Not part of the attack.\" " +
          ANY_TIMES,
      ),
      grid("stages", [560, 270], [
        [head("Event"), head("Stage of the attack")],
        [
          cell("E1: Connection attempts to every public address on ports 22, 443, and 3389"),
          stage(
            "Reconnaissance",
            "Probing every public address on several ports maps which services are exposed before an attack. Gathering information about the target is reconnaissance; nothing was entered, and the same address appears again in E3.",
          ),
        ],
        [
          cell("E2: Monthly credentialed scan of internal servers"),
          stage(
            "Not part of the attack",
            "The scan was Ashdown's own scheduled vulnerability scan, run by IT's scanner account on its normal schedule. It is a defender's control, not a step the attacker took.",
          ),
        ],
        [
          cell("E3: Push requests to lmorales, and a VPN session from 198.51.100.23"),
          stage(
            "Gaining access",
            "The attacker entered lmorales's reused password and sent push requests until a tired user approved one (MFA fatigue), then opened a VPN session. Getting into a system with stolen credentials is gaining access.",
          ),
        ],
        [
          cell("E4: Exploit of the print service flaw, and lmorales added to Domain Admins"),
          stage(
            "Escalation of privileges",
            "Exploiting an unpatched flaw to move from an ordinary user's rights to SYSTEM rights, and then adding the account to Domain Admins, is escalation of privileges.",
          ),
        ],
        [
          cell("E5: New account svc-bkup2, and scheduled tasks that start a remote access tool"),
          stage(
            "Maintaining access",
            "A new administrator account and tasks that restart a remote access tool after every reboot keep the attacker in even if lmorales's password is changed or WS-117 is cleaned: maintaining access.",
          ),
        ],
        [
          cell("E6: Remote desktop sessions to FS-02 and the ERP database server, and the 38 GB upload"),
          stage(
            "Network exploitation",
            "Moving from WS-117 to the file server and the ERP database server, and then taking 38 GB of data, is network exploitation: moving through the network to reach and take the data the attacker wants.",
          ),
        ],
        [
          cell("E7: Security log cleared and logging service stopped on FS-02"),
          stage(
            "Covering tracks",
            "Clearing the security log and stopping the logging service removes evidence of the intrusion, which is covering tracks. Because each entry had already been sent to the SIEM, the evidence survived and the stopped feed set off the alert in E8.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each event in column A, select in column B the control that addresses the weakness the attacker exploited in that event. " +
          ANY_TIMES,
      ),
      grid("stage-controls", [400, 430], [
        [head("Event"), head("Control")],
        [
          cell("E3: The fourteenth push request is approved"),
          stageControl(
            "Number matching in the multi-factor authentication app",
            "Number matching makes the user type a number shown on the sign-in screen into the app, so someone who did not start the sign-in cannot approve it with a tap, which defeats push fatigue. Account lockout would not have helped: the password was correct, so there were no failed attempts.",
          ),
        ],
        [
          cell("E4: The print service flaw gives the attacker SYSTEM rights"),
          stageControl(
            "Applying the vendor's patch for the print service flaw",
            "The exploit worked only because the patch released on January 20 had not been applied. Applying it would have closed the flaw that gave the attacker administrator rights.",
          ),
        ],
        [
          cell("E6: The 38 GB archive is uploaded to an external file-sharing site"),
          stageControl(
            "Blocking uploads to file-sharing sites that are not on an approved list",
            "Allowing uploads only to approved file-sharing sites would have kept the archive from leaving the network. Log forwarding preserves evidence but does not stop data from leaving, and blocking port 3389 at the perimeter does nothing about internal remote desktop sessions, which started from WS-117 inside the network.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00024",
    title: "Threats from customer, vendor and partner connections and to cloud assets",
    blueprint: "II-B-1",
    skill: "Application",
    reference: "/isc/security/threats-and-attacks",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "connection-inventory",
        "Connection and Cloud Asset Inventory",
        p(
          "**Marlow Office Interiors Inc.**\n**Third-party connections and cloud assets**\n**As of November 30, Year 2**",
        ),
        table(
          ["Item", "Description"],
          [
            [
              "Customer ordering portal",
              "Business customers sign in with an email address and a password to place orders, view invoices, and change shipping addresses. About 14,000 customer accounts.",
            ],
            [
              "Coldfront Mechanical",
              "Heating, ventilation, and air conditioning (HVAC) contractor that monitors the HVAC controllers in Marlow's two warehouses. Its technicians connect through a remote access VPN account set up for Coldfront.",
            ],
            [
              "Tidewater Freight",
              "Logistics partner. Tidewater's system sends shipment status updates to Marlow's order system through an application programming interface (API).",
            ],
            [
              "Cloud storage",
              "Storage in Marlow's infrastructure-as-a-service (IaaS) account holds the website's product images and, since August, Year 2, PDF copies of customer invoices.",
            ],
            [
              "Cloud subscription",
              "All of Marlow's cloud resources are managed through the subscription's administrator account.",
            ],
            [
              "Warehouse handheld scanners",
              "Install firmware updates from the manufacturer automatically, after checking the manufacturer's digital signature on each update.",
            ],
            [
              "Payroll provider",
              "Marlow uploads payroll data through the provider's web portal, which requires multi-factor authentication. The provider's most recent SOC 2 Type 2 report describes no exceptions.",
            ],
          ],
          { widths: [190, null] },
        ),
      ),
      exhibit(
        "field-notes",
        "Field Notes",
        p(
          "**Threat assessment, Marlow Office Interiors Inc.**\n**Field notes of the staff consultant, December 4, Year 2**",
        ),
        table(
          ["Ref.", "Item", "Observation"],
          [
            [
              "O-1",
              "Customer ordering portal",
              "Sign-in logs for October show about 2.3 million sign-in attempts from some 9,000 internet addresses, each with a different email and password pair. Marlow's security analyst matched the pairs to a list published after a breach at an unrelated online retailer. About 1,900 attempts succeeded, and shipping addresses were changed on 37 of those accounts. The portal stayed available throughout.",
            ],
            [
              "O-2",
              "Coldfront Mechanical",
              "Coldfront's VPN account can reach every address on Marlow's internal network, including the ERP servers, although Coldfront needs only the HVAC controllers. Coldfront told us that it suffered a ransomware attack last year.",
            ],
            [
              "O-3",
              "Tidewater Freight",
              "The API accepts any request that carries a fixed key. The key is written into Tidewater's program, has not changed since Year 1, and is also used in Marlow's test environment. A request with the key can read customer records as well as post shipment updates.",
            ],
            [
              "O-4",
              "Cloud storage",
              "The access setting on the storage that holds the images and invoices is \"public read,\" so anyone who has a file's address can download it. No one is alerted when a storage setting changes.",
            ],
            [
              "O-5",
              "Cloud subscription",
              "The administrator account can change any setting and delete any resource. It is protected only by a password, which the three members of the IT team share.",
            ],
          ],
          { widths: [55, 170, null] },
        ),
      ),
    ],
    body: [
      p(
        "Marlow Office Interiors Inc. distributes office furniture to businesses. Its board has engaged your firm to assess the threats arising from Marlow's connections with customers, vendors, and partners, and the threats to its cloud assets. A staff consultant has recorded the observations in the *Field Notes* exhibit.",
      ),
      p(
        "Using the information in the exhibits above, select for each observation in column A the threat it most directly exposes Marlow to in column B, and the control that best addresses that threat in column C. " +
          ANY_TIMES,
      ),
      grid("connection-threats", [170, 300, 360], [
        [head("Observation"), head("Threat"), head("Control")],
        [
          cell("O-1: Customer ordering portal"),
          connectionThreat(
            "Credential stuffing",
            "Trying large numbers of email and password pairs stolen from another site, betting that customers reuse their passwords, is credential stuffing. The portal stayed available, so this was not a DDoS attack, and nothing was injected into the portal's input fields, as in SQL injection.",
          ),
          connectionControl(
            "Multi-factor authentication for customer accounts",
            "With multi-factor authentication, a reused password alone no longer opens a customer account. A web application firewall rule against injected database commands addresses SQL injection, not valid passwords used by the wrong person.",
          ),
        ],
        [
          cell("O-2: Coldfront Mechanical"),
          connectionThreat(
            "A compromised vendor used as a path into the network",
            "A vendor connection that reaches far more than the vendor needs becomes the attacker's way in if the vendor itself is compromised, a real possibility given Coldfront's ransomware attack last year.",
          ),
          connectionControl(
            "Restricting the contractor's VPN account to a segment holding only the HVAC controllers",
            "Limiting the account to a segment that holds only the HVAC controllers applies least privilege to the connection, so a compromise at Coldfront cannot reach the ERP servers.",
          ),
        ],
        [
          cell("O-3: Tidewater Freight"),
          connectionThreat(
            "Insecure application programming interface (API)",
            "A fixed key that never changes, is shared with the test environment, and opens functions the partner does not need makes the interface itself the weakness: an insecure API between the two systems.",
          ),
          connectionControl(
            "Strong authentication between the two systems, with access limited to the functions the partner needs",
            "Strong authentication between the systems replaces the fixed, shared key, and limiting the API to posting shipment updates means that even a stolen credential cannot read customer records.",
          ),
        ],
        [
          cell("O-4: Cloud storage"),
          connectionThreat(
            "Misconfigured cloud storage",
            "Storage left publicly readable is a misconfiguration, the most common cloud weakness, and under the shared responsibility model it is Marlow's to fix, not the provider's. Nothing suggests that the provider's isolation between customers failed.",
          ),
          connectionControl(
            "Automated configuration monitoring that alerts when any storage is publicly readable",
            "Monitoring that alerts when any storage is publicly readable flags this setting now, so the invoices can be moved to storage that is not public, and catches the setting again if a later change makes storage public; today no one is alerted. The provider's SOC 2 report covers the provider's controls, not the settings Marlow chooses for its own storage.",
          ),
        ],
        [
          cell("O-5: Cloud subscription"),
          connectionThreat(
            "Hijacking of the cloud administrator account",
            "One administrator account that controls every setting and resource, protected only by a shared password, invites account hijacking: whoever obtains the password controls Marlow's whole cloud environment.",
          ),
          connectionControl(
            "Multi-factor authentication and an individual named account for each administrator",
            "Multi-factor authentication keeps a stolen password from opening the account, and individual named accounts end the shared password and tie each administrative action to one person.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00025",
    title: "Preventive, detective and corrective controls: classifying a control matrix",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "control-matrix",
        "Information Security Control Matrix",
        p("**Quarry Hill Distributors Inc.**\n**Information security control matrix (excerpt), Year 3**"),
        table(
          ["Control", "Description", "Owner", "Frequency"],
          [
            [
              "C-01",
              "The perimeter firewall allows only the traffic listed in the approved rule set and denies all other traffic.",
              "Network engineer",
              "Continuous",
            ],
            [
              "C-02",
              "An intrusion prevention system placed inline at the internet connection drops traffic that matches known attack signatures before it reaches internal systems.",
              "Security analyst",
              "Continuous",
            ],
            ["C-03", "The drives of all laptops are encrypted.", "IT operations", "Continuous"],
            [
              "C-04",
              "The IT security analyst compares the list of active ERP accounts with HR's roster of current employees and investigates any account without a matching employee.",
              "IT security analyst",
              "Monthly",
            ],
            [
              "C-05",
              "Cameras record the warehouse loading dock, and the footage is kept for 90 days. The facilities manager reviews the footage whenever an inventory count shows a shortage.",
              "Facilities manager",
              "As needed",
            ],
            [
              "C-06",
              "When the anti-malware software finds malware running on a laptop, it disconnects the laptop from the network and moves the infected files to quarantine.",
              "IT operations",
              "Continuous",
            ],
            [
              "C-07",
              "The ERP database is backed up each night to a separate cloud account.",
              "Database administrator",
              "Daily",
            ],
            [
              "C-08",
              "HR completes a background check on each new hire who will have access to customer financial data before the hire's first day.",
              "HR director",
              "Each hire",
            ],
          ],
          { widths: [60, null, 150, 100] },
        ),
      ),
      exhibit(
        "director-email",
        "Email from Internal Audit Director",
        fields(
          ["From:", "Gwen Okafor, Director of Internal Audit"],
          ["To:", "Internal audit staff"],
          ["Date:", "April 6, Year 3"],
          ["Subject:", "Control matrix for the audit committee"],
        ),
        p(
          "The audit committee asked whether our information security controls are weighted too heavily toward prevention. Before the May meeting, please classify the controls I have listed in the task two ways: by when each acts relative to a security event (preventive, detective, or corrective) and by its type (administrative, physical, or technical).",
        ),
        p(
          "Some controls serve more than one purpose. Classify each one by the purpose its description in the matrix emphasizes. The matrix has 31 controls in all; last year's review found no gaps in their documentation, so you do not need to look at the others.",
        ),
        p("Gwen"),
      ),
    ],
    body: [
      p(
        "You are a member of the internal audit staff of Quarry Hill Distributors Inc., a distributor of building materials. The Director of Internal Audit has asked you to classify selected controls from the company's information security control matrix for a report to the audit committee.",
      ),
      p(
        "Using the information in the exhibits above, select for each control in column A its primary purpose in column B and its type in column C. " +
          ANY_TIMES,
      ),
      grid("control-classification", [380, 225, 225], [
        [head("Control"), head("Primary purpose"), head("Type")],
        [
          cell("C-02: Inline intrusion prevention system"),
          purpose(
            "Preventive",
            "An intrusion prevention system sits in the traffic path and drops matching traffic before it reaches internal systems, so it stops the event: preventive. An intrusion detection system, which only alerts, would be detective.",
          ),
          controlType(
            "Technical",
            "The control is built into technology, a device in the network, so it is a technical (logical) control.",
          ),
        ],
        [
          cell("C-04: Monthly comparison of active ERP accounts with HR's roster"),
          purpose(
            "Detective",
            "The comparison finds accounts that should not exist, such as those of people who have left, after they are already there. It discovers the problem rather than stopping it, so it is detective.",
          ),
          controlType(
            "Administrative",
            "A periodic review performed by a person under a policy is a procedural control, which makes it administrative even though it uses system reports. Access reviews are a standard example of an administrative control.",
          ),
        ],
        [
          cell("C-05: Loading dock cameras, reviewed when a count shows a shortage"),
          purpose(
            "Detective",
            "The footage is reviewed after a count shows a shortage, to find out what happened, so the control is built to discover theft: detective. Visible cameras may also deter some theft, but that is not what the description emphasizes.",
          ),
          controlType(
            "Physical",
            "Cameras that watch over a physical area are physical controls, like locked doors, guards, and badge readers.",
          ),
        ],
        [
          cell("C-06: Anti-malware isolation and quarantine"),
          purpose(
            "Corrective",
            "The software acts on malware that is already running, isolating the laptop and quarantining the infected files to limit the damage and restore a clean state: corrective. Anti-malware software also prevents and detects, but this description is of its corrective role.",
          ),
          controlType(
            "Technical",
            "Anti-malware software is a control built into technology, so it is technical.",
          ),
        ],
        [
          cell("C-08: Background checks before the first day"),
          purpose(
            "Preventive",
            "Screening people before they can reach customer financial data aims to keep a harmful insider from getting access at all, so it is preventive.",
          ),
          controlType(
            "Administrative",
            "Background checks are a personnel procedure, one of the policies, procedures, and people controls that make up administrative controls.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00026",
    title: "Authentication factors, authorization models and least privilege",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "access-design",
        "Access Design Summary",
        p(
          "**Fenwick Logistics Co.**\n**Identity and access management design, Year 2**\n**Prepared by the IT security architect**",
        ),
        p("**A. Sign-in methods**"),
        table(
          ["System", "How a user signs in"],
          [
            [
              "Remote access VPN",
              "Enters a password, then a six-digit code from an authenticator app on the employee's company-issued phone.",
            ],
            [
              "Treasury payment portal",
              "Enters a password, then the answer to a security question chosen at enrollment.",
            ],
            [
              "Data center door",
              "Inserts a smart card badge, types a six-digit PIN, and places a finger on the fingerprint reader.",
            ],
            [
              "Executive suite door",
              "Places a finger on the fingerprint reader, then looks into the facial recognition camera beside the door.",
            ],
          ],
          { widths: [200, null] },
        ),
        p("**B. How permissions are decided**"),
        table(
          ["Application", "Design"],
          [
            [
              "Engineering file share",
              "Each project lead owns the project's folders and decides, without any approval, who may open or change them.",
            ],
            [
              "ERP system",
              "Permissions are grouped into roles that match job functions (see the *ERP Role Matrix* exhibit). Users receive permissions only through the roles assigned to them.",
            ],
            [
              "Pricing application",
              "A sales manager may approve a discount only if the customer is in her assigned region, the discount is within her approval limit, and the request comes from a company-managed device. The application checks these conditions on every request.",
            ],
          ],
          { widths: [200, null] },
        ),
      ),
      exhibit(
        "role-matrix",
        "ERP Role Matrix",
        p("**Fenwick Logistics Co.**\n**ERP roles and access policy**"),
        table(
          ["Role", "Permissions"],
          [
            ["AP Clerk", "Enter and edit vendor invoices"],
            ["AP Supervisor", "Approve vendor invoices for payment"],
            ["Vendor Master Administrator", "Add vendors and change vendor details, including bank accounts"],
            ["Treasury Analyst", "Release approved payments to the bank"],
            ["Payroll Clerk", "Enter time and change employee pay rates"],
            ["Read-Only Auditor", "View all ERP records and their change history; make no changes"],
          ],
          { widths: [240, null] },
        ),
        p(
          "**Access policy.** Each user receives only the roles needed for his or her current job. No user may hold more than one of these roles: AP Clerk, AP Supervisor, Vendor Master Administrator, and Treasury Analyst. When an employee transfers, the roles of the previous job are removed on the date of the transfer.",
        ),
      ),
      exhibit(
        "access-requests",
        "Pending Access Requests",
        p("**Fenwick Logistics Co.**\n**ERP access requests awaiting approval, May 26, Year 2**"),
        table(
          ["Request", "User and job", "Roles requested", "Reason given"],
          [
            [
              "REQ-1",
              "Dana Ruiz, newly hired accounts payable clerk",
              "AP Clerk; AP Supervisor",
              "Her manager: \"So that she can approve her own invoices when I am out of the office.\"",
            ],
            [
              "REQ-2",
              "Owen Pratt, payroll clerk, transferring to accounts payable clerk on June 1, Year 2. Now holds Payroll Clerk.",
              "AP Clerk",
              "New job",
            ],
            [
              "REQ-3",
              "Mei Tanaka, internal auditor",
              "Vendor Master Administrator",
              "To examine the changes made to vendor bank accounts during the year, for an internal audit",
            ],
          ],
          { widths: [70, 230, 150, null] },
        ),
      ),
    ],
    body: [
      p(
        "Fenwick Logistics Co., a regional trucking and warehousing company, is redesigning how its people sign in to systems and how their permissions are decided. You are the internal audit senior assigned to review the design before it is put in place.",
      ),
      p(
        "**Part 1.** Using the *Access Design Summary* exhibit, enter in column B the number of different categories of authentication factors that each sign-in method in column A uses. Enter whole numbers.",
      ),
      grid("factors", [430, 400], [
        [head("System"), head("Number of factor categories")],
        [
          cell("Remote access VPN"),
          num(
            2,
            "The password is something you know, and the code from an app on a company phone is something you have: 2 categories, so the method is multi-factor authentication.",
          ),
        ],
        [
          cell("Treasury payment portal"),
          num(
            1,
            "A password and the answer to a security question are both something you know. Two items from one category count as 1 category, so the method is not multi-factor authentication.",
          ),
        ],
        [
          cell("Data center door"),
          num(
            3,
            "The smart card is something you have, the PIN something you know, and the fingerprint something you are: 3 categories.",
          ),
        ],
        [
          cell("Executive suite door"),
          num(
            1,
            "A fingerprint and a face scan are both something you are (biometrics). Two checks from one category count as 1 category, however strong each check is.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Select in column B the authorization model that each application in column A uses. " + ANY_TIMES,
      ),
      grid("models", [430, 400], [
        [head("Application"), head("Authorization model")],
        [
          cell("Engineering file share"),
          model(
            "Discretionary access control (DAC)",
            "When the owner of each resource decides who may use it, without central approval, the model is discretionary access control. It is the most flexible model and the least controlled.",
          ),
        ],
        [
          cell("ERP system"),
          model(
            "Role-based access control (RBAC)",
            "Permissions attached to job roles, which users receive only through the roles assigned to them, are role-based access control, the most common model in business systems and one that lets the roles enforce segregation of duties.",
          ),
        ],
        [
          cell("Pricing application"),
          model(
            "Attribute-based access control (ABAC)",
            "Each request is decided by checking a policy against attributes of the user (her region and approval limit), the resource (the customer's region), and the environment (a managed device): attribute-based access control. Role-based control would need a separate role for every combination of region and limit.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Using the *ERP Role Matrix* and *Pending Access Requests* exhibits, select in column B the action on each request in column A that follows the access policy.",
      ),
      grid("requests", [250, 580], [
        [head("Request"), head("Action")],
        [
          cell("REQ-1: Dana Ruiz"),
          pick(
            [
              "Grant both roles as requested",
              "Grant AP Clerk only",
              "Grant AP Supervisor only",
              "Grant both roles, with a monthly review of the invoices she approves",
            ],
            "Grant AP Clerk only",
            "Dana's job is accounts payable clerk, so least privilege gives her the AP Clerk role alone. The policy bars holding AP Clerk and AP Supervisor together, because one person could then enter and approve her own invoices; a monthly review would only detect what the policy is meant to prevent. Approvals while the supervisor is out belong with another approver.",
          ),
        ],
        [
          cell("REQ-2: Owen Pratt"),
          pick(
            [
              "Grant AP Clerk and keep Payroll Clerk",
              "Grant AP Clerk and remove Payroll Clerk on June 1",
              "Keep Payroll Clerk and deny AP Clerk",
              "Grant AP Clerk and remove Payroll Clerk at the next annual access review",
            ],
            "Grant AP Clerk and remove Payroll Clerk on June 1",
            "Owen needs AP Clerk for his new job, and the policy removes the roles of a previous job on the date of transfer. Keeping Payroll Clerk, even until the next review, would leave him able to change pay rates he no longer works with: the access creep that transfers leave behind.",
          ),
        ],
        [
          cell("REQ-3: Mei Tanaka"),
          pick(
            [
              "Grant Vendor Master Administrator as requested",
              "Grant Vendor Master Administrator until the audit ends",
              "Grant Read-Only Auditor",
              "Deny all access to vendor records",
            ],
            "Grant Read-Only Auditor",
            "The auditor needs to see the changes to vendor records, not make them. Read-Only Auditor shows every record and its change history and allows no changes, the least privilege that meets the need. Vendor Master Administrator would let her change bank accounts, even for a limited time, and denying all access would keep the audit from being done.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00027",
    title: "User access review: exceptions in an ERP user listing",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "access-policy",
        "Access Policy",
        p(
          "**Lindqvist Marine Supply Co.**\n**Information security policy, section 5: access to the ERP financial modules (excerpt)**",
        ),
        ul(
          "**5.1** Each user ID belongs to one person. Shared or generic IDs are not allowed, except the system's built-in administrator ID, ADMIN. Its password is kept in the password vault; each person checks it out under his or her own ID, and the vault logs every checkout.",
          "**5.2** Access is granted only on a request approved by the user's manager, and each user receives only the roles of his or her current job, as listed below.",
          "**5.3** No user may hold both AP Entry and AP Approve, both AP Entry and Payment Release, or Vendor Maintenance together with AP Entry, AP Approve, or Payment Release.",
          "**5.4** HR enters each termination in the HR system on the employee's last day worked, and IT disables the employee's user ID within one business day.",
          "**5.5** When an employee transfers, IT removes the roles of the previous job within five business days of the transfer date.",
          "**5.6** IT disables any user ID that has not been used to sign in for 90 days.",
          "**5.7** Contractors receive access only on a request approved by procurement, which states an end date. Access ends on that date.",
        ),
        table(
          ["Job", "Roles"],
          [
            ["Accounts payable clerk", "AP Entry"],
            ["Accounts payable supervisor", "AP Approve"],
            ["Accounts receivable clerk", "AR Entry"],
            ["General ledger accountant", "GL Journal Entry"],
            ["Treasury analyst", "Payment Release"],
            ["Vendor master coordinator", "Vendor Maintenance"],
            ["Controller", "GL Inquiry; GL Journal Approve"],
            ["Systems consultant (contractor)", "GL Inquiry"],
          ],
          { widths: [300, null] },
        ),
      ),
      exhibit(
        "user-listing",
        "ERP User Listing",
        p(
          "**Lindqvist Marine Supply Co.**\n**ERP financial modules: active user IDs as of September 30, Year 2**\n**Run by IT on September 30, Year 2**",
        ),
        table(
          ["User ID", "Name on account", "Roles", "Created", "Last sign-in"],
          [
            ["ADMIN", "Built-in administrator", "System Administration (configuration only; no business roles)", "At installation", "Sep. 25"],
            ["akowal", "Ana Kowal", "AP Entry", "Mar. 3, Year 1", "Sep. 30"],
            ["apclerk2", "AP Temp", "AP Entry", "Jun. 2", "Sep. 29"],
            ["bharlan", "Ben Harlan", "AP Entry; AP Approve", "Jan. 9, Year 1", "Sep. 26"],
            ["cmendes", "Carla Mendes", "Vendor Maintenance", "Feb. 14, Year 1", "Sep. 4"],
            ["dpark", "David Park", "AR Entry; GL Journal Entry", "Apr. 21, Year 1", "Sep. 29"],
            ["fortega", "Felix Ortega", "GL Inquiry; GL Journal Approve", "Nov. 1, Year 1", "Apr. 2"],
            ["gwhitt", "Grace Whitt", "GL Inquiry", "May 5", "Sep. 12"],
            ["hnovak", "Henry Novak", "Vendor Maintenance", "Aug. 18, Year 1", "Sep. 28"],
            ["ilarsen", "Ivy Larsen", "AP Entry", "Jul. 18", "Sep. 22"],
          ],
          { widths: [90, 170, null, 130, 105] },
        ),
        p(
          "Dates without a year are in Year 2. IT's note on apclerk2: set up in June for the busy season; the password was given to the two seasonal accounts payable clerks, Joan Lee and Sam Ito.",
        ),
      ),
      exhibit(
        "hr-roster",
        "HR Roster and Contractor List",
        p("**Lindqvist Marine Supply Co.**\n**HR roster: finance employees, September 30, Year 2**"),
        table(
          ["Employee", "Job", "Status", "Notes"],
          [
            ["Ana Kowal", "Accounts payable clerk", "Active", ""],
            ["Ben Harlan", "Accounts payable supervisor", "Active", "In this job since hired in January, Year 1"],
            ["Carla Mendes", "Vendor master coordinator", "Terminated", "Last day worked: August 29, Year 2"],
            [
              "David Park",
              "General ledger accountant",
              "Active",
              "Transferred from accounts receivable clerk on July 1, Year 2",
            ],
            ["Felix Ortega", "Controller", "Active", ""],
            ["Henry Novak", "Vendor master coordinator", "Active", ""],
            ["Joan Lee", "Accounts payable clerk (seasonal)", "Active", "Season ends October 31, Year 2"],
            ["Sam Ito", "Accounts payable clerk (seasonal)", "Active", "Season ends October 31, Year 2"],
          ],
          { widths: [130, 230, 100, null] },
        ),
        p(
          "HR compared every name in the ERP user listing with its full employee file. Employees not shown above work outside finance, and none of them is named in the listing.",
        ),
        p("**Contractor list kept by procurement, September 30, Year 2**"),
        table(
          ["Contractor", "Firm", "Purpose", "Approved access end date"],
          [
            ["Grace Whitt", "Harbor Systems Consulting", "Systems consultant, ERP upgrade", "August 31, Year 2"],
            ["Tom Reyes", "Harbor Systems Consulting", "Systems consultant, ERP upgrade", "December 31, Year 2"],
          ],
          { widths: [130, 210, null, 200] },
        ),
      ),
    ],
    body: [
      p(
        "Lindqvist Marine Supply Co., a distributor of boat parts and supplies, outsources its internal audit function to your firm. Each quarter, the firm reviews the user IDs in the financial modules of Lindqvist's ERP system against Lindqvist's access policy. You are performing the review as of September 30, Year 2.",
      ),
      p(
        "Using the information in the exhibits above, select in column B the exception, if any, that each user ID in column A shows under the access policy. No ID shows more than one exception. " +
          ANY_TIMES,
      ),
      grid("access-review", [300, 530], [
        [head("User ID"), head("Exception")],
        [
          cell("ADMIN"),
          exception(
            "No exception",
            "Generic IDs are prohibited except the built-in ADMIN ID, which policy 5.1 allows because its password is vaulted and each checkout is logged under the person's own ID. That keeps each use traceable to one person, so the ID is not an exception.",
          ),
        ],
        [
          cell("akowal"),
          exception(
            "No exception",
            "Ana Kowal is an active accounts payable clerk, holds only AP Entry, the role of that job, and signed in on September 30.",
          ),
        ],
        [
          cell("apclerk2"),
          exception(
            "Shared or generic user ID",
            "Two seasonal clerks share one ID and password, so the log cannot show which of them entered an invoice, and policy 5.1 bars shared IDs. Both clerks are on the HR roster, so the problem is the sharing, not a missing employee; each clerk needs an ID of his or her own.",
          ),
        ],
        [
          cell("bharlan"),
          exception(
            "Conflicting roles held by one user",
            "Ben Harlan has been the accounts payable supervisor since he was hired, so no transfer is involved. Holding AP Entry with AP Approve would let him enter and approve his own invoices, a combination policy 5.3 prohibits; he should keep AP Approve only.",
          ),
        ],
        [
          cell("cmendes"),
          exception(
            "Terminated employee's ID still active",
            "Carla Mendes's last day was August 29, so her ID should have been disabled within one business day. It was still active on September 30 and was used on September 4, after she left, so what was done in that session also needs to be investigated.",
          ),
        ],
        [
          cell("dpark"),
          exception(
            "Role from a previous job not removed",
            "David Park moved from accounts receivable clerk to general ledger accountant on July 1 but still holds AR Entry, the role of his old job, three months later; policy 5.5 allows five business days. AR Entry with GL Journal Entry is not one of the combinations policy 5.3 prohibits, so the exception is the leftover role.",
          ),
        ],
        [
          cell("fortega"),
          exception(
            "Dormant ID not disabled",
            "Felix Ortega's roles match his job as controller, but his last sign-in was April 2, 181 days before September 30. Policy 5.6 requires an ID unused for 90 days to be disabled.",
          ),
        ],
        [
          cell("gwhitt"),
          exception(
            "Contractor access past its end date",
            "Grace Whitt is a contractor whose approved access ended on August 31, but her ID was still active on September 30 and was used on September 12. She is not an employee, so the exception is contractor access past its end date rather than a terminated employee.",
          ),
        ],
        [
          cell("hnovak"),
          exception(
            "No exception",
            "Henry Novak is an active vendor master coordinator, holds only Vendor Maintenance, the role of that job, and signed in on September 28.",
          ),
        ],
        [
          cell("ilarsen"),
          exception(
            "No matching employee or approved contractor",
            "Ivy Larsen appears on neither HR's roster, which HR checked against its full employee file, nor procurement's contractor list, so no employee or approved contractor stands behind the ID. It was set up outside the request process that policy 5.2 requires, and what it has done since July 18 needs to be investigated.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00028",
    title: "Vulnerability management: prioritizing scan findings and testing deadlines",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "vm-standard",
        "Vulnerability Management Standard",
        p("**Ostrova Foods Inc.**\n**IT standard 7.2: vulnerability management (excerpt)**"),
        ul(
          "**7.2.1 Scanning.** IT runs a credentialed scan of all servers and workstations each month and an uncredentialed scan of internet-facing addresses each week.",
          "**7.2.2 Base severity.** Each finding takes the severity of its CVSS v3.1 base score: 0.1-3.9 Low, 4.0-6.9 Medium, 7.0-8.9 High, and 9.0-10.0 Critical.",
          "**7.2.3 Priority.** A finding's priority is its base severity, adjusted for exposure. Raise the priority one level (Low to Medium, Medium to High, or High to Critical) if the affected asset can be reached from the internet or the vulnerability is listed in the Known Exploited Vulnerabilities (KEV) catalog of the U.S. Cybersecurity and Infrastructure Security Agency. Raise it only one level even if both apply; a Critical finding stays Critical. Lower the priority one level if the asset is in the isolated test lab, which has no connection to the internet or to the production network.",
          "**7.2.4 Deadlines.** A finding must be remediated within 7 days if its priority is Critical, 30 days if High, 90 days if Medium, and 180 days if Low, counted from the date of the scan that first reported it.",
          "**7.2.5 Evidence of remediation.** A finding is remediated on the date of the first later scan that no longer reports it. Closing the remediation ticket is not evidence of remediation.",
          "**7.2.6 Risk acceptance.** The CIO may accept the risk of a finding in writing. A finding whose risk is accepted before its deadline is not overdue.",
        ),
      ),
      exhibit(
        "scan-results",
        "Scan Results",
        p(
          "**Ostrova Foods Inc.**\n**New findings from the scans of June 3, Year 2**\n**Monthly credentialed scan and weekly external scan**",
        ),
        table(
          ["Finding", "Asset", "Where the asset sits", "Vulnerability", "CVSS v3.1 base score", "In KEV catalog"],
          [
            [
              "V-01",
              "Customer ordering website",
              "Perimeter network (DMZ), reachable from the internet",
              "Outdated web framework allows remote code execution",
              "8.1",
              "No",
            ],
            [
              "V-02",
              "ERP database server",
              "Internal production network",
              "Missing database update allows an attacker on the network to take control of the database",
              "9.8",
              "Yes",
            ],
            [
              "V-03",
              "Payroll file server",
              "Internal production network",
              "File-sharing service lets a signed-in user read files outside his or her folders",
              "6.9",
              "No",
            ],
            [
              "V-04",
              "Test server TL-03",
              "Isolated test lab",
              "Operating system flaw allows remote code execution",
              "9.1",
              "No",
            ],
            [
              "V-05",
              "Email gateway management console",
              "Perimeter network (DMZ), reachable from the internet",
              "Cross-site scripting flaw in the console's sign-in page",
              "6.1",
              "Yes",
            ],
            [
              "V-06",
              "Warehouse workstations (42)",
              "Internal production network",
              "Outdated PDF reader runs code from a specially crafted file",
              "7.0",
              "No",
            ],
          ],
          { widths: [70, 150, 170, null, 95, 80], align: ["left", "left", "left", "left", "right", "left"] },
        ),
      ),
      exhibit(
        "remediation-tracker",
        "Remediation Tracker",
        p(
          "**Ostrova Foods Inc.**\n**Remediation tracker: findings first reported by the scans of March 4, Year 2**\n**Status as of June 30, Year 2**",
        ),
        table(
          ["Finding", "Description", "Priority", "Ticket closed", "First later scan that no longer reports the finding", "CIO risk acceptance"],
          [
            ["R-1", "Unpatched VPN appliance", "Critical", "March 9", "April 22 (still reported by the April 1 scan)", "None"],
            [
              "R-2",
              "Unsupported operating system on the label printer server",
              "High",
              "Open",
              "None; still reported by the June 3 scan",
              "Signed March 30",
            ],
            [
              "R-3",
              "Weak encryption settings on the intranet portal",
              "Medium",
              "Open",
              "None; still reported by the June 3 scan",
              "None",
            ],
            [
              "R-4",
              "Outdated plug-in on the intranet server",
              "Low",
              "Open",
              "None; still reported by the June 3 scan",
              "None",
            ],
          ],
          { widths: [70, null, 80, 90, 210, 120] },
        ),
        p("All dates are in Year 2."),
      ),
    ],
    body: [
      p(
        "Ostrova Foods Inc., a wholesale food distributor, has engaged your firm to help its security manager bring its vulnerability management program into line with its own IT standard. You have been asked to set priorities for the new findings from the June 3, Year 2, scans and to test whether earlier findings were remediated on time.",
      ),
      p(
        "**Part 1.** Using the *Vulnerability Management Standard* and *Scan Results* exhibits, select in column B the priority that standard 7.2.3 assigns to each finding in column A. " +
          ANY_TIMES,
      ),
      grid("priorities", [430, 400], [
        [head("Finding"), head("Priority")],
        [
          cell("V-01: Customer ordering website"),
          priority(
            "Critical",
            "A base score of 8.1 is High. The website can be reached from the internet, which makes exploitation more likely, so the priority rises one level, to Critical, with a 7-day deadline.",
          ),
        ],
        [
          cell("V-02: ERP database server"),
          priority(
            "Critical",
            "A base score of 9.8 is Critical. The finding is in the KEV catalog, but a Critical finding cannot rise further, so it stays Critical.",
          ),
        ],
        [
          cell("V-03: Payroll file server"),
          priority(
            "Medium",
            "A base score of 6.9 falls in the 4.0-6.9 band, Medium. The server is internal and the flaw is not in the KEV catalog, so there is no adjustment. Rounding 6.9 up to High is the error to avoid.",
          ),
        ],
        [
          cell("V-04: Test server TL-03"),
          priority(
            "High",
            "A base score of 9.1 is Critical, but the server is in the isolated test lab, which has no connection to the internet or to the production network, so the priority drops one level, to High.",
          ),
        ],
        [
          cell("V-05: Email gateway management console"),
          priority(
            "High",
            "A base score of 6.1 is Medium. The console is reachable from the internet and the flaw is in the KEV catalog, but the standard raises a finding only one level even when both apply, so the priority is High, not Critical.",
          ),
        ],
        [
          cell("V-06: Warehouse workstations"),
          priority(
            "High",
            "A base score of 7.0 is the bottom of the 7.0-8.9 band, High. The workstations are internal and the flaw is not in the KEV catalog, so there is no adjustment.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the *Vulnerability Management Standard* and *Remediation Tracker* exhibits, enter in column B the number of days by which each finding in column A missed its deadline. Count from the deadline to the date the finding was remediated under standard 7.2.5 or, if it had not been remediated by June 30, Year 2, to June 30. Enter 0 if the finding met its deadline, was not yet due on June 30, or was not overdue under standard 7.2.6. Enter whole numbers.",
      ),
      grid("days-late", [430, 400], [
        [head("Finding"), head("Days past deadline")],
        [
          cell("R-1: Unpatched VPN appliance"),
          num(
            42,
            "A Critical finding from the March 4 scan was due March 11 (March 4 + 7 days). The ticket was closed March 9, but the April 1 scan still reported the finding, and closing a ticket is not evidence of remediation. It was remediated on April 22: 20 days left in March after the 11th + 22 days in April = 42 days late.",
          ),
        ],
        [
          cell("R-2: Unsupported operating system on the label printer server"),
          num(
            0,
            "A High finding was due April 3 (March 4 + 30 days). The CIO accepted its risk in writing on March 30, before the deadline, so under standard 7.2.6 it is not overdue, even though it is still open.",
          ),
        ],
        [
          cell("R-3: Weak encryption settings on the intranet portal"),
          num(
            28,
            "A Medium finding was due June 2 (March 4 + 90 days). It was still reported by the June 3 scan and had no risk acceptance, so on June 30 it was 28 days past its deadline (June 2 to June 30).",
          ),
        ],
        [
          cell("R-4: Outdated plug-in on the intranet server"),
          num(
            0,
            "A Low finding has 180 days, so it is due August 31 (March 4 + 180 days). Being open on June 30 is not yet a deviation.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00029",
    title: "Network and device protection: reviewing a draft protection standard",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "network-zones",
        "Network Zones",
        p("**Bramblewood Title & Escrow LLC**\n**Network zones and what they hold, October, Year 2**"),
        table(
          ["Zone", "What it holds", "Who connects"],
          [
            [
              "Customer document portal",
              "Web server where buyers, sellers, and lenders upload and download closing documents",
              "Anyone on the internet, after signing in",
            ],
            [
              "Internal network",
              "Escrow accounting system and its database, which hold the instructions for every closing wire; file server",
              "38 employees, in the office and from home",
            ],
            [
              "Building systems",
              "14 security cameras and 6 badge readers. Their manufacturer stopped issuing firmware updates last year.",
              "The facilities vendor, through the video and badge management servers",
            ],
            ["Guest Wi-Fi", "Internet access in the conference rooms", "Clients and visitors at closings"],
            ["Remote staff", "Company laptops used at home three days a week", "22 employees"],
          ],
          { widths: [180, null, 250] },
        ),
      ),
      exhibit(
        "partner-email",
        "Email from Managing Partner",
        fields(
          ["From:", "Helen Marsh, Managing Partner, Bramblewood Title & Escrow LLC"],
          ["To:", "Engagement team"],
          ["Date:", "October 20, Year 2"],
          ["Subject:", "Decisions for the network standard"],
        ),
        p(
          "After reading the penetration test report, the partners decided the following. Please make sure the standard Leo is drafting carries out each decision.",
        ),
        ul(
          "The portal has to stay open to the public, but if someone breaks into the web server, that must not give him a direct path to the escrow database.",
          "The testers got customer data out of the portal by typing database commands into a form. Our firewall let those requests through because they came in on the web port. Requests to the portal must be checked for that kind of attack.",
          "We are adopting zero trust. No user or device is to be trusted because of where it connects from, the office included.",
          "The testers went from a laptop in a conference room to the file server in minutes. If an attacker gets past one control, the others must still hold him back.",
          "The cameras and badge readers cannot be patched any more. If one of them is taken over, it must not be able to reach anything but the servers that manage it.",
          "Visitors' devices must never be able to reach our systems.",
          "When an attack is under way at the internet connection, we want it stopped automatically, not just reported to Leo the next morning.",
          "The firewall should let through only what we have decided to allow.",
          "Escrow workstations handle the wires. Nothing should run on them except software IT has approved; we cannot count on antivirus to recognize new malware.",
        ),
        p("Helen"),
      ),
    ],
    body: [
      p(
        "Bramblewood Title & Escrow LLC handles title insurance and escrow for real estate closings, including the wire transfers that fund them. After a penetration test, its partners decided how the firm's network and devices should be protected, and Leo Tran, the IT coordinator, drafted the standard below to carry out their decisions. Your firm has been engaged to review the draft against the exhibits above.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "protection-standard",
        rfields(
          ["Document:", "Network and Endpoint Protection Standard (DRAFT)"],
          ["Prepared by:", "Leo Tran, IT Coordinator"],
          ["Date:", "October 27, Year 2"],
        ),
        rp(
          "**1. Perimeter.** The customer document portal's web server will be placed ",
          segment(
            "web-server",
            "on the internal network, beside the escrow database, so that the portal can reach the database quickly",
            [
              "in a perimeter network (DMZ), separated by firewalls from the internet and from the internal network",
              "on the guest Wi-Fi network, which already accepts connections from outside",
              "on an air-gapped network with no connection to the internet",
            ],
            "in a perimeter network (DMZ), separated by firewalls from the internet and from the internal network",
            "A public-facing server belongs in a DMZ, between the internet and the internal network, so that an attacker who takes over the web server has no direct path to the escrow database. An air gap would cut the portal off from the public it must serve, and the guest network is for visitors' devices.",
          ),
          ". Requests to the portal will be inspected by ",
          segment(
            "request-inspection",
            "the stateful inspection firewall at the perimeter, which will block database commands typed into the portal's forms",
            [
              "a web application firewall, which reads the content of each request and blocks attacks such as SQL injection",
              "a packet-filtering firewall, which checks the source and destination address and port of each packet",
              "the intrusion detection system, which reads each request and blocks the malicious ones",
            ],
            "a web application firewall, which reads the content of each request and blocks attacks such as SQL injection",
            "A stateful firewall tracks connections but does not read what a request contains, which is why the testers' database commands passed through on the open web port. A web application firewall reads each request to the application and blocks SQL injection. A packet filter reads even less than a stateful firewall, and an intrusion detection system alerts but does not block.",
          ),
          ".",
        ),
        rp(
          "**2. Internal network.** ",
          segment(
            "zero-trust",
            "Users in the office are inside the firewall, so once they sign in to their workstations they will not need to authenticate again to reach the escrow system or the file server.",
            [
              "Every request to the escrow system or the file server, from the office or from home, will be authenticated and authorized based on the user's identity and the health of the device.",
              "Users in the office will authenticate once a day, and users at home will authenticate for each system.",
              "Users in the office will not need to authenticate again as long as their workstations stay on the internal network.",
            ],
            "Every request to the escrow system or the file server, from the office or from home, will be authenticated and authorized based on the user's identity and the health of the device.",
            "Zero trust gives no trust for being inside the perimeter: every request is verified explicitly, using identity and signals such as device health, wherever it comes from. The other alternatives still trust the office network more than a home network.",
          ),
          " ",
          segment(
            "segmentation",
            "Because the firm is adopting zero trust, network segmentation will no longer be needed once the project is complete.",
            [
              "Because the firm is adopting zero trust, segmentation will be kept only around the guest Wi-Fi network.",
              "Because the firm is adopting zero trust, the firewall between the internet and the internal network will be removed.",
            ],
            "delete",
            "Zero trust assumes that an attacker is already inside and limits the damage with segmentation, encryption, and monitoring, so it relies on segmentation rather than replacing it. The partners also want other controls to hold an attacker back when one fails, which is defense in depth. Both alternatives would remove layers too, so the sentence should go.",
          ),
          " The 14 security cameras and 6 badge readers will be placed ",
          segment(
            "building-systems",
            "on a network segment of their own that can reach only the video and badge management servers",
            [
              "on the internal network, so that IT can manage them with the other devices",
              "on the guest Wi-Fi network, which is already separate from the internal network",
            ],
            "original",
            "Devices that can no longer be patched should be isolated on a segment of their own, allowed to reach only the systems they need. A device taken over there cannot be used to reach the escrow system, which carries out the partners' decision.",
          ),
          ". Guest Wi-Fi will be ",
          segment(
            "guest-wifi",
            "a separate network with its own internet connection and no route to the internal network",
            [
              "hidden by not broadcasting its name, with filtering of device (MAC) addresses as the main control keeping visitors off the internal network",
              "part of the internal network, protected by a password given to visitors at each closing",
            ],
            "original",
            "A separate guest network keeps visitors' devices away from the firm's systems entirely, as the partners decided. A hidden network name and MAC filtering are easily defeated, and a password handed to visitors does not keep them off a network they are invited to join.",
          ),
          ".",
        ),
        rp(
          "**3. Detection and filtering.** ",
          segment(
            "inline-device",
            "An intrusion detection system",
            [
              "An intrusion prevention system",
              "A security information and event management (SIEM) system",
              "A vulnerability scanner",
            ],
            "An intrusion prevention system",
            "Only an intrusion prevention system sits inline and blocks matching traffic, which is what the partners asked for; an intrusion detection system watches a copy of the traffic and alerts. A SIEM correlates logs and raises alerts, and a vulnerability scanner looks for weaknesses; neither stops an attack in progress.",
          ),
          " will be placed inline at the internet connection to block attacks automatically. The perimeter firewall's rule set will end with a rule that ",
          segment(
            "final-rule",
            "allows any traffic not denied by an earlier rule",
            [
              "denies any traffic not allowed by an earlier rule",
              "logs any traffic not allowed by an earlier rule and lets it through",
              "allows traffic not denied by an earlier rule during business hours only",
            ],
            "denies any traffic not allowed by an earlier rule",
            "A sound rule set ends by denying everything not explicitly allowed (default deny), so only traffic the firm has decided to allow gets through. Ending with a rule that allows the rest turns the rule set into a denylist that admits anything no one thought to block.",
          ),
          ".",
        ),
        rp(
          "**4. Endpoints.** Workstations in the escrow department will ",
          segment(
            "escrow-workstations",
            "run anti-malware software that blocks the programs on a list of known malicious software, and any other program may run",
            [
              "run only the programs on a list that IT has approved, and block every other program",
              "let each user decide which programs may run on his or her workstation",
              "run anti-malware software that receives new signatures every hour",
            ],
            "run only the programs on a list that IT has approved, and block every other program",
            "Allowlisting lets only approved software run and blocks everything else by default, so it stops malware that no one has seen before. A denylist, even one updated every hour, blocks only what is already known to be malicious, which the partners said they cannot rely on.",
          ),
          ".",
        ),
        rp(
          "**5. Review.** The IT coordinator will review this standard each year and after any significant change to the network.",
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00030",
    title: "Security assessment report: reviewing draft findings and recommendations",
    blueprint: "II-B-3",
    skill: "Application",
    reference: "/isc/security/security-testing",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "test-results",
        "Test Results Summary",
        p(
          "**Calloway Building Products Inc.**\n**Security assessment, January 1 to June 30, Year 2: summary of test results**\n**Prepared by the staff consultant; scores by the engagement manager**",
        ),
        table(
          ["Test", "Procedure", "Result"],
          [
            [
              "T-1 Firewall rule changes",
              "Selected 20 of the 64 rule changes recorded in the firewall's change log from January through June, Year 2, and looked in the ticketing system for the network team lead's approval of each before it was made.",
              "5 of the 20 changes had no approval recorded before they were made. Of those 5, 2 were approved after they were made and 3 were never approved. Firewall administrators can change rules directly in the management console without entering a ticket number, and no one compares the change log with approved tickets. Scores: likelihood 3, impact 5.",
            ],
            [
              "T-2 Quarterly review of privileged access",
              "Inspected the reviews of administrator accounts for the first and second quarters of Year 2.",
              "The first-quarter review was completed and signed. No review was performed for the second quarter: the IT manager who performed it left in April, and the task was not reassigned. Scores: likelihood 2, impact 4.",
            ],
            [
              "T-3 Intrusion detection signatures",
              "Inspected the update log of the intrusion detection system for January through June, Year 2.",
              "Signatures were updated daily, as policy requires. No exceptions.",
            ],
          ],
          { widths: [150, null, null] },
        ),
      ),
      exhibit(
        "policy-excerpts",
        "Policy Excerpts",
        p("**Calloway Building Products Inc.**\n**Information security policies (excerpts)**"),
        ul(
          "**NS-4 Firewall changes.** The network team lead approves each firewall rule change in the ticketing system before the change is made.",
          "**NS-9 Firewall rule review.** The network team reviews the full firewall rule set once a year.",
          "**AC-12 Privileged access review.** The IT manager reviews all administrator accounts each quarter and removes access that is no longer needed.",
          "**MON-3 Intrusion detection.** Intrusion detection signatures are updated daily.",
        ),
      ),
      exhibit(
        "rating-method",
        "Risk Rating Method",
        p("**Calloway Building Products Inc.**\n**Rating method for security findings**"),
        p(
          "Likelihood and impact are each scored from 1 (lowest) to 5 (highest). A finding's rating follows from the product of the two scores.",
        ),
        table(
          ["Product of likelihood and impact", "Rating", "Remediation expected within"],
          [
            ["20-25", "Critical", "15 days"],
            ["12-16", "High", "30 days"],
            ["6-10", "Medium", "90 days"],
            ["1-5", "Low", "The next annual assessment"],
          ],
          { widths: [260, 150, null] },
        ),
      ),
    ],
    body: [
      p(
        "Calloway Building Products Inc., a manufacturer of windows and doors, engaged your firm to assess selected security controls over its ERP environment for January 1 through June 30, Year 2. A staff consultant has drafted the findings section of the security assessment report to Calloway's audit committee. As the senior on the engagement, you are reviewing the draft against the work papers in the exhibits above.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "assessment-report",
        rfields(
          ["To:", "Audit Committee, Calloway Building Products Inc."],
          ["From:", "Ashgrove Advisory LLP"],
          ["Date:", "August 15, Year 2"],
          ["Subject:", "Security assessment report: findings and recommendations (DRAFT)"],
        ),
        rp(
          "We tested selected controls over firewall changes, privileged access, and intrusion detection in Calloway's ERP environment for January 1 through June 30, Year 2. Each finding below states the condition, criteria, cause, and effect, our rating under Calloway's rating method, and our recommendation. Management's responses will be added before the report is issued. ",
          segment(
            "assurance",
            "Because our testing found no exceptions in the intrusion detection controls, we certify that Calloway's network is secure.",
            [
              "Because our testing found no exceptions in the intrusion detection controls, we conclude that Calloway's network cannot be breached.",
              "Because our testing found no exceptions in the intrusion detection controls, we certify that those controls will remain effective in future periods.",
            ],
            "delete",
            "A security assessment report states what testing found; it does not certify that a network is secure or promise that controls will keep working. A clean test of signature updates says nothing about the controls that were not tested, so the sentence should go, and both alternatives make the same overstatement.",
          ),
        ),
        rp("**Finding 1: Firewall rule changes made without approval**"),
        rp(
          "*Condition:* ",
          segment(
            "condition",
            "Of the 64 firewall rule changes made from January through June, Year 2, 5 were made without approval.",
            [
              "Of 20 firewall rule changes selected from the 64 made from January through June, Year 2, 5 had no approval recorded before they were made.",
              "Of 20 firewall rule changes selected from the 64 made from January through June, Year 2, 3 had no approval recorded before they were made.",
              "Of the 64 firewall rule changes made from January through June, Year 2, 16 were made without approval.",
            ],
            "Of 20 firewall rule changes selected from the 64 made from January through June, Year 2, 5 had no approval recorded before they were made.",
            "The condition states what testing found: 5 of the 20 changes selected had no approval before they were made. The draft presents the 5 as if they were the only exceptions among all 64 changes, which were not all tested. Counting only the 3 changes never approved understates the finding, since the policy requires approval before a change, and 16 is a projection (5 ÷ 20 × 64), not what was observed.",
          ),
        ),
        rp(
          "*Criteria:* ",
          segment(
            "criteria",
            "Policy NS-9 requires the network team to review the full firewall rule set once a year.",
            [
              "Policy NS-4 requires the network team lead to approve each rule change in the ticketing system before the change is made.",
              "Policy NS-4 requires the network team lead to approve each rule change within 30 days after it is made.",
            ],
            "Policy NS-4 requires the network team lead to approve each rule change in the ticketing system before the change is made.",
            "The criteria are the requirement the condition departs from. The finding concerns approval of each change before it is made, which is policy NS-4; NS-9's annual review of the rule set is a different control, and NS-4 does not allow approval after the fact.",
          ),
        ),
        rp(
          "*Cause:* ",
          segment(
            "cause",
            "Firewall administrators can change rules directly in the management console without entering a ticket number, and no one compares the firewall's change log with approved tickets.",
            [
              "Firewall administrators were not aware of policy NS-4.",
              "The network team lead was too busy to approve changes in the ticketing system.",
            ],
            "original",
            "The test results identify the cause: the console accepts changes without a ticket, and nothing compares the changes made with the changes approved. The alternatives offer explanations that the work papers do not support.",
          ),
        ),
        rp(
          "*Effect:* ",
          segment(
            "effect",
            "Because all five changes were made by authorized firewall administrators, the condition creates no risk to Calloway.",
            [
              "A rule changed without review could expose internal systems to the internet or block legitimate traffic, and an unauthorized change could go unnoticed.",
              "Because two of the five changes were approved later, the risk is limited to the other three changes.",
            ],
            "A rule changed without review could expose internal systems to the internet or block legitimate traffic, and an unauthorized change could go unnoticed.",
            "The effect states the risk the condition creates. Being made by an authorized administrator does not make an unreviewed change safe: a mistaken or malicious rule could open internal systems to the internet. Approval after the change does not undo the time in which an unreviewed rule was in force.",
          ),
        ),
        rp(
          "*Rating:* ",
          segment(
            "rating-1",
            "Critical (likelihood 3 × impact 5 = 15)",
            [
              "High (likelihood 3 × impact 5 = 15)",
              "Medium (likelihood 3 × impact 5 = 15)",
              "Critical (likelihood 4 × impact 5 = 20)",
            ],
            "High (likelihood 3 × impact 5 = 15)",
            "Under Calloway's method, the engagement manager's scores give 3 × 5 = 15, which falls in the 12-16 band: High, with remediation expected within 30 days. Critical needs a product of 20 or more, and raising likelihood to 4 departs from the scores in the work papers.",
          ),
        ),
        rp(
          "*Recommendation:* ",
          segment(
            "recommendation",
            "Obtain the network team lead's approval of the five changes identified in our sample.",
            [
              "Configure the management console to accept a rule change only with the number of an approved ticket, and have the security team compare the firewall's change log with approved tickets each week.",
              "Obtain approval of the five changes, and remind firewall administrators of policy NS-4.",
              "Test a sample of 40 changes at the next assessment.",
            ],
            "Configure the management console to accept a rule change only with the number of an approved ticket, and have the security team compare the firewall's change log with approved tickets each week.",
            "A recommendation should fix the cause, not only the condition. Approving the five changes after the fact clears the sample but leaves the console accepting unticketed changes, so the finding would recur. Requiring an approved ticket number prevents unapproved changes, and the weekly comparison detects any that get through.",
          ),
        ),
        rp("**Finding 2: Quarterly review of privileged access not performed**"),
        rp(
          "*Condition:* No review of administrator accounts was performed for the second quarter of Year 2. *Criteria:* Policy AC-12 requires a review of all administrator accounts each quarter. *Cause:* The IT manager who performed the review left in April, and the task was not reassigned. *Effect:* Administrator access that is no longer needed may go unnoticed and be misused. *Rating:* ",
          segment(
            "rating-2",
            "Medium (likelihood 2 × impact 4 = 8)",
            ["Low (likelihood 2 × impact 4 = 8)", "High (likelihood 2 × impact 4 = 8)"],
            "original",
            "Under Calloway's method, 2 × 4 = 8 falls in the 6-10 band, so Medium is right, with remediation expected within 90 days.",
          ),
          ". *Recommendation:* Assign the review to a role rather than a person, and have the chief information security officer track its completion each quarter.",
        ),
        rp(
          "*Follow-up:* ",
          segment(
            "follow-up",
            "We will close this finding when management confirms in writing that the review has been assigned to a new owner.",
            [
              "We will close this finding after we inspect a quarterly review performed under the new assignment, with evidence that access no longer needed was removed.",
              "We will close this finding now, because management agrees with it.",
              "We will close this finding when the IT manager's position is filled.",
            ],
            "We will close this finding after we inspect a quarterly review performed under the new assignment, with evidence that access no longer needed was removed.",
            "A finding stays open until evidence shows that the fix works. Management's statement that the task was reassigned is where follow-up starts, not where it ends. Because the review operates quarterly, it can be retested only after a quarter under the new assignment, by inspecting that review and the access changes it led to.",
          ),
        ),
      ),
    ],
  },
];
