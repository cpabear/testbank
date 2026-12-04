import type { McqQuestion } from "~/exam/types";
import { choices, p } from "../build";

/**
 * ISC Area II: Security, Confidentiality and Privacy (35-45% of the section).
 * Written for this project.
 */
const rules = "/isc/regulations-standards-and-frameworks";
const sec = "/isc/security";
const cpir = "/isc/confidentiality-privacy-and-incident-response";

export const iscArea2: McqQuestion[] = [
  // II-A Regulations, standards and frameworks
  {
    id: "isc-hipaa-covered-entity",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: rules,
    stem: [
      p("Which of the following is a covered entity under HIPAA?"),
    ],
    choices: choices(
      "A company whose fitness app records users' heart rates for its own service.",
      "A cloud provider that stores a hospital's health records under a business associate agreement.",
      "A dental practice that submits insurance claims to health plans electronically.",
      "A life insurance company that reviews applicants' medical histories before issuing policies.",
    ),
    answer: "C",
    explanation:
      "HIPAA's covered entities are health plans, health care clearinghouses, and health care providers that transmit health information electronically in standard transactions such as claims (45 CFR 160.103). The dental practice is such a provider. The cloud provider is a business associate, which is directly subject to parts of the rules but is not a covered entity. A consumer app maker acting for itself and a life insurer are neither.",
  },
  {
    id: "isc-hipaa-health-care-operations",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: rules,
    stem: [
      p("Under the HIPAA Privacy Rule, which of the following may a hospital do without the patient's written authorization?"),
    ],
    choices: choices(
      "Sell a list of patients with asthma to a manufacturer of inhalers.",
      "Use patient records in its internal program for reviewing the quality of care.",
      "Disclose a patient's diagnosis to the patient's employer for a promotion decision.",
      "Provide a patient's records to a life insurer that is evaluating the patient's application.",
    ),
    answer: "B",
    explanation:
      "Treatment, payment, and health care operations need no authorization, and quality assessment and improvement are health care operations. Selling protected health information and using it for marketing require the individual's written authorization, as do disclosures to an employer for employment decisions or to a life insurer for underwriting.",
  },
  {
    id: "isc-gdpr-controller-processor",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: rules,
    stem: [
      p("Nordvik GmbH, an online retailer, hires a cloud email service to send its marketing newsletters. The email service uses Nordvik's customer list only to send the messages Nordvik schedules, following Nordvik's written instructions."),
      p("Under the GDPR, which statement is correct?"),
    ],
    choices: choices(
      "The email service is a controller, because it stores the personal data on its own servers.",
      "Nordvik is a processor, because it does not send the newsletters itself.",
      "Nordvik and the email service are joint controllers, because both handle the customer list.",
      "Nordvik is the controller, and the email service is a processor acting on its behalf.",
    ),
    answer: "D",
    explanation:
      "Article 4(7) of the GDPR defines the controller as the party that determines the purposes and means of processing personal data, and Article 4(8) defines a processor as one that processes personal data on the controller's behalf. Article 28 requires a contract binding the processor to act only on the controller's documented instructions. Storing or handling the data does not make a party a controller, and joint controllers (Article 26) decide the purposes and means together, which the email service does not do.",
  },
  {
    id: "isc-gdpr-data-minimization",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: rules,
    stem: [
      p("An online retailer's newsletter sign-up form requires visitors to give their name, email address, date of birth, home address, and annual household income. The newsletter is sent only by email, and the retailer has stated no other purpose for the data."),
      p("Which GDPR principle does the form most directly conflict with?"),
    ],
    choices: choices(
      "Data minimization.",
      "Storage limitation.",
      "Accuracy.",
      "Integrity and confidentiality.",
    ),
    answer: "A",
    explanation:
      "Data minimization (Article 5(1)(c)) requires personal data to be adequate, relevant, and limited to what is necessary for the purpose. An email address, and perhaps a name, is enough to send an email newsletter; birth dates, home addresses, and income are not needed. Storage limitation concerns how long data is kept, accuracy concerns keeping it correct, and integrity and confidentiality concern its security.",
  },
  {
    id: "isc-pci-verification-code",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: rules,
    stem: [
      p("Under PCI DSS, which of the following practices by a merchant is prohibited?"),
    ],
    choices: choices(
      "Storing primary account numbers rendered unreadable with strong cryptography.",
      "Showing only the last four digits of the card number on printed receipts.",
      "Retaining card verification codes in encrypted form after authorization.",
      "Replacing stored card numbers with tokens held by a payment service provider.",
    ),
    answer: "C",
    explanation:
      "Card verification codes are sensitive authentication data, which PCI DSS does not allow to be stored after a transaction is authorized, even if encrypted. Stored primary account numbers are permitted if rendered unreadable, masking the number when it is displayed is expected, and tokenization is a common way to reduce the amount of account data an entity holds.",
  },
  {
    id: "isc-nist-csf-profiles",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: `${rules}/nist-cis-and-cobit`,
    stem: [
      p("Using the NIST Cybersecurity Framework, Calder Co. documents the cybersecurity outcomes it achieves today and the outcomes it intends to achieve, then uses the gap between them to prioritize its action plan."),
      p("Which part of the CSF is Calder using?"),
    ],
    choices: choices(
      "The CSF Core.",
      "Organizational Profiles.",
      "The CSF Tiers.",
      "The Implementation Groups.",
    ),
    answer: "B",
    explanation:
      "The CSF has three parts: the Core (a taxonomy of outcomes organized by Function, Category, and Subcategory), Organizational Profiles (Current and Target Profiles describing an organization's posture in terms of Core outcomes, whose gap drives an action plan), and Tiers (the rigor of its risk governance and management practices). Implementation Groups belong to the CIS Controls.",
  },
  {
    id: "isc-nist-csf-govern",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: `${rules}/nist-cis-and-cobit`,
    stem: [
      p("In NIST Cybersecurity Framework 2.0, which Function covers establishing, communicating, and monitoring the organization's cybersecurity risk management strategy, expectations, and policy, including cybersecurity supply chain risk management?"),
    ],
    choices: choices(
      "Identify.",
      "Protect.",
      "Respond.",
      "Govern.",
    ),
    answer: "D",
    explanation:
      "CSF 2.0 added Govern as a sixth Function, alongside Identify, Protect, Detect, Respond, and Recover. Govern covers organizational context, risk management strategy, roles and responsibilities, policy, oversight, and supply chain risk management, and it informs how the other five Functions are carried out. Identify concerns understanding current risks, Protect covers safeguards, and Respond covers actions on detected incidents.",
  },
  {
    id: "isc-nist-privacy-framework-parts",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: `${rules}/nist-cis-and-cobit`,
    stem: [
      p("Which of the following lists the three parts of the NIST Privacy Framework?"),
    ],
    choices: choices(
      "Framework Core, Framework Profiles, and Framework Implementation Tiers.",
      "Privacy notices, choice and consent mechanisms, and individual access rights.",
      "Control families, control baselines, and control enhancements.",
      "Governance objectives, management objectives, and design factors.",
    ),
    answer: "A",
    explanation:
      "Like the Cybersecurity Framework, the NIST Privacy Framework has a Core (privacy activities and outcomes organized by Function, Category, and Subcategory), Profiles (current or target activities selected from the Core), and Implementation Tiers (Partial through Adaptive). Control families and baselines describe NIST SP 800-53, and governance and management objectives and design factors come from COBIT 2019.",
  },
  {
    id: "isc-sp-800-53-applicability",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: `${rules}/nist-cis-and-cobit`,
    stem: [
      p("Which statement about NIST Special Publication 800-53, Revision 5, is most accurate?"),
    ],
    choices: choices(
      "It is a certification scheme under which NIST certifies private companies' security programs.",
      "It addresses only privacy controls and leaves security controls to other publications.",
      "Its controls are required for federal systems, and other organizations may adopt them voluntarily.",
      "It prescribes one fixed set of controls that every adopting organization must implement in full, without tailoring.",
    ),
    answer: "C",
    explanation:
      "SP 800-53 is a catalog of security and privacy controls. Its use is mandatory for federal information systems, and Revision 5 wrote the controls as outcomes so that any organization can adopt them voluntarily. Each organization selects and tailors controls to its systems and risk tolerance through a risk management process. NIST does not certify organizations against it.",
  },
  {
    id: "isc-cis-enterprise-assets",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: `${rules}/nist-cis-and-cobit`,
    stem: [
      p("Which CIS Control is aimed at knowing every device connected to the enterprise's environment, including servers, laptops, mobile devices, and network equipment, so that unauthorized or unmanaged devices can be found and dealt with?"),
    ],
    choices: choices(
      "Inventory and Control of Software Assets.",
      "Inventory and Control of Enterprise Assets.",
      "Network Monitoring and Defense.",
      "Secure Configuration of Enterprise Assets and Software.",
    ),
    answer: "B",
    explanation:
      "CIS Control 1, Inventory and Control of Enterprise Assets, calls for actively managing all hardware assets so the enterprise knows what it must protect and can remove or remediate unmanaged ones. Control 2 does the same for software, Control 13 covers monitoring and defending the network, and Control 4 covers establishing and maintaining secure configurations.",
  },
  {
    id: "isc-cobit-system-principle",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: `${rules}/nist-cis-and-cobit`,
    stem: [
      p("Which of the following is one of the six governance system principles of COBIT 2019, rather than one of its governance framework principles?"),
    ],
    choices: choices(
      "Aligned to major standards.",
      "Open and flexible.",
      "Based on a conceptual model.",
      "Governance distinct from management.",
    ),
    answer: "D",
    explanation:
      "COBIT 2019's six governance system principles are: provide stakeholder value, holistic approach, dynamic governance system, governance distinct from management, tailored to enterprise needs, and end-to-end governance system. Its three governance framework principles, which describe the COBIT framework itself, are: based on a conceptual model, open and flexible, and aligned to major standards.",
  },

  // II-B-1 Threats and attacks
  {
    id: "isc-threat-agent-apt",
    blueprint: "II-B-1",
    skill: "Remembering and Understanding",
    reference: `${sec}/threats-and-attacks`,
    stem: [
      p("Over 18 months, a group working for a foreign government's intelligence service quietly kept access to a defense contractor's network and copied engineering designs."),
      p("How is this threat agent best classified?"),
    ],
    choices: choices(
      "An internal threat actor acting with authorized credentials.",
      "An external hacktivist group promoting a political or social cause.",
      "An unsophisticated external attacker using ready-made tools.",
      "An external, nation-state-sponsored advanced persistent threat.",
    ),
    answer: "D",
    explanation:
      "Threat agents are classified as internal or external and as nation-state sponsored or not. A government-backed group that gains access and stays hidden for a long period to steal intellectual property is an external, state-sponsored advanced persistent threat, the most sophisticated kind of actor. Hacktivists act for a cause, script kiddies use ready-made tools, and insiders hold authorized access.",
  },
  {
    id: "isc-cross-site-scripting",
    blueprint: "II-B-1",
    skill: "Remembering and Understanding",
    reference: `${sec}/threats-and-attacks`,
    stem: [
      p("An attacker posts a product review that contains a script. The retailer's website stores the review and displays it to other shoppers, whose browsers run the script and send their session cookies to the attacker."),
      p("Which attack technique is this?"),
    ],
    choices: choices(
      "SQL injection.",
      "Cross-site scripting.",
      "Stack-based buffer overflow.",
      "Replay attack.",
    ),
    answer: "B",
    explanation:
      "Cross-site scripting injects malicious script into a web page that other users' browsers then run, often to steal sessions or credentials. SQL injection inserts database commands into input fields to manipulate the application's queries, a buffer overflow sends more data than a memory buffer can hold, and a replay attack resends captured authentication data. Input validation and output encoding defend against cross-site scripting.",
  },
  {
    id: "isc-race-condition",
    blueprint: "II-B-1",
    skill: "Remembering and Understanding",
    reference: `${sec}/threats-and-attacks`,
    stem: [
      p("A customer submits two withdrawal requests a few milliseconds apart from different devices. Each request passes the balance check before either withdrawal is posted, so the account is overdrawn."),
      p("Which technique does this exploit?"),
    ],
    choices: choices(
      "A covert channel.",
      "A replay attack.",
      "A race condition.",
      "Return-oriented programming.",
    ),
    answer: "C",
    explanation:
      "A race condition exploits the gap between when a system checks a condition (the balance) and when it acts on it (posting the withdrawal). A replay attack resends one captured message rather than sending two separate requests, a covert channel moves information through a path not meant for communication, and return-oriented programming chains existing code fragments in memory.",
  },
  {
    id: "isc-privilege-escalation-stage",
    blueprint: "II-B-1",
    skill: "Remembering and Understanding",
    reference: `${sec}/threats-and-attacks`,
    stem: [
      p("A phishing email gives an attacker control of a staff accountant's workstation. The attacker then exploits an unpatched operating system flaw to obtain domain administrator rights."),
      p("Which stage of a cyber-attack does the second step represent?"),
    ],
    choices: choices(
      "Escalation of privileges.",
      "Gaining initial access to the network.",
      "Maintaining access.",
      "Covering tracks.",
    ),
    answer: "A",
    explanation:
      "The stages commonly described are reconnaissance, gaining access, escalation of privileges, maintaining access, network exploitation, and covering tracks. The phishing email gained access; moving from an ordinary account to administrator rights is escalation of privileges. Maintaining access means installing backdoors or new accounts, and covering tracks means altering logs and other evidence.",
  },
  {
    id: "isc-vendor-remote-access-threat",
    blueprint: "II-B-1",
    skill: "Application",
    reference: `${sec}/threats-and-attacks`,
    stem: [
      p("Rowan Stores lets its refrigeration contractor connect to Rowan's network through a VPN to monitor store equipment. The contractor's account uses a password only, and Rowan's network is not segmented, so the account can reach the point-of-sale and finance servers."),
      p("Which threat should Rowan regard as most significant in this connection?"),
    ],
    choices: choices(
      "A denial-of-service attack launched from the contractor's equipment against Rowan's public website.",
      "Loss of temperature readings if the contractor's monitoring software fails.",
      "A Rowan employee watching the contractor's technician type passwords during a store visit.",
      "An attacker using stolen contractor credentials to reach payment and finance systems.",
    ),
    answer: "D",
    explanation:
      "A vendor's trusted connection is a path into the organization. With password-only access and a flat network, anyone who steals the contractor's credentials can move from the equipment-monitoring connection to cardholder and financial data. Multi-factor authentication, segmentation that limits the connection to the equipment it monitors, least-privilege access, and a vendor risk assessment address the threat. The other matters are minor or unrelated to the connection's design.",
  },
  {
    id: "isc-iot-default-password",
    blueprint: "II-B-1",
    skill: "Application",
    reference: `${sec}/threats-and-attacks`,
    stem: [
      p("A manufacturer installs 300 internet-connected sensors on its production lines. The sensors ship with a shared factory password, the vendor rarely releases firmware updates, and the sensors sit on the same network segment as the ERP servers."),
      p("Which risk is most significant?"),
    ],
    choices: choices(
      "Employees could install unapproved apps on the sensors from unofficial third-party app stores.",
      "Sensor readings could be lost if the production lines lose power.",
      "Attackers could take over sensors with the default password and use them to reach the ERP servers.",
      "The vendor could gain access to the manufacturer's financial data through the firmware updates it ships.",
    ),
    answer: "C",
    explanation:
      "Default credentials and unpatched firmware are the classic Internet of Things weaknesses: devices are easy to take over and are often drafted into botnets. Because the sensors share a segment with the ERP servers, a compromised sensor is also a foothold for reaching financial systems. Changing default passwords, isolating the devices on their own network segment, and managing firmware updates address the risk.",
  },

  // II-B-2 Mitigation
  {
    id: "isc-corrective-control",
    blueprint: "II-B-2",
    skill: "Application",
    reference: `${sec}/mitigation`,
    stem: [
      p("Talbot Co. is classifying the controls in its cybersecurity program by when they act relative to an attack."),
      p("Which of the following is primarily a corrective control?"),
    ],
    choices: choices(
      "An intrusion prevention system that drops malicious traffic.",
      "Daily review of firewall and server logs for anomalies.",
      "Quarantining infected files and restoring affected systems from clean backups.",
      "Hardening new servers by disabling unused services and removing default accounts.",
    ),
    answer: "C",
    explanation:
      "Corrective controls limit damage and restore normal operations after an event, as quarantining malware and restoring from backups do. An intrusion prevention system and system hardening are preventive, because they stop attacks before they succeed, and log review is detective, because it finds events that are happening or have happened.",
  },
  {
    id: "isc-zero-trust",
    blueprint: "II-B-2",
    skill: "Remembering and Understanding",
    reference: `${sec}/mitigation`,
    stem: [
      p("Dunmore Co. requires every request to reach an application to be authenticated and authorized based on the user's identity, the health of the device, and the resource requested, whether the request comes from inside the office network or from the internet."),
      p("Which concept does this describe?"),
    ],
    choices: choices(
      "Zero trust.",
      "Defense in depth.",
      "Need to know.",
      "Single sign-on.",
    ),
    answer: "A",
    explanation:
      "Zero trust treats no user, device, or network location as trusted by default and verifies every request explicitly, applying least privilege and assuming that a breach may already have occurred. Defense in depth layers different controls, need to know limits which information a person may see, and single sign-on lets one authentication give access to many applications.",
  },
  {
    id: "isc-application-allowlisting",
    blueprint: "II-B-2",
    skill: "Remembering and Understanding",
    reference: `${sec}/mitigation`,
    stem: [
      p("A company configures its workstations so that only applications on an approved list can run; every other program is blocked."),
      p("What is the main advantage of this approach over signature-based antivirus software?"),
    ],
    choices: choices(
      "It removes the need to patch the workstations' operating systems.",
      "It identifies which user installed each unapproved program.",
      "It encrypts the data stored on the workstations.",
      "It can block malicious programs that have never been seen before.",
    ),
    answer: "D",
    explanation:
      "Allowlisting (whitelisting) denies everything not explicitly approved, so new malware is blocked even though no signature exists for it. Signature-based antivirus works like a denylist and catches only known threats. Allowlisting does not replace patching, does not identify who installed a program, and does not encrypt data.",
  },
  {
    id: "isc-scan-versus-pentest",
    blueprint: "II-B-2",
    skill: "Remembering and Understanding",
    reference: `${sec}/mitigation`,
    stem: [
      p("Which of the following best distinguishes a vulnerability scan from a penetration test?"),
    ],
    choices: choices(
      "A scan exploits weaknesses to show their impact; a penetration test only lists them.",
      "A scan uses automated tools to list known weaknesses; a penetration test tries to exploit them.",
      "A scan is performed about once a year; a penetration test runs continuously in the background.",
      "A scan must be run by outside testers; a penetration test is run by the system's own administrators.",
    ),
    answer: "B",
    explanation:
      "Vulnerability scanning is an automated, non-intrusive, frequent check for known weaknesses and is part of the vulnerability management cycle (discover, scan, prioritize, remediate, verify). Penetration testing is periodic and intrusive: skilled testers, ideally independent of the system's operators, try to exploit weaknesses to show what an attacker could actually do.",
  },
  {
    id: "isc-coso-cyber-risk-appetite",
    blueprint: "II-B-2",
    skill: "Remembering and Understanding",
    reference: `${sec}/mitigation`,
    stem: [
      p("COSO's Managing Cyber Risk in a Digital Age applies the components of COSO's enterprise risk management framework to cyber risk."),
      p("Under which component would the organization define how much cyber risk it is willing to accept in pursuit of its strategy?"),
    ],
    choices: choices(
      "Governance and culture.",
      "Performance.",
      "Strategy and objective-setting.",
      "Review and revision.",
    ),
    answer: "C",
    explanation:
      "In COSO's 2017 ERM framework, defining risk appetite is a principle of strategy and objective-setting, where cyber risk is considered in setting strategy. Governance and culture covers board oversight and a security-conscious culture, performance covers identifying, assessing, prioritizing, and responding to cyber risks, and review and revision covers monitoring changes and improving the approach.",
  },
  {
    id: "isc-mfa-hardware-token",
    blueprint: "II-B-2",
    skill: "Application",
    reference: `${sec}/mitigation`,
    stem: [
      p("Users log in to Marston Co.'s treasury system, which initiates wire transfers, with a password and the answer to a security question. Management wants to require multi-factor authentication."),
      p("Which change would achieve that?"),
    ],
    choices: choices(
      "Require a one-time code from a hardware token in addition to the password.",
      "Require a second password that must be changed every 30 days.",
      "Require a four-digit PIN in addition to the password and security question.",
      "Require passwords of at least 16 characters that include special characters.",
    ),
    answer: "A",
    explanation:
      "Multi-factor authentication requires factors from different categories: something you know, something you have, and something you are. A password and a security question are both knowledge factors, as are a second password and a PIN, and a longer password strengthens the same factor. A hardware token adds a possession factor, which makes the login multi-factor.",
  },
  {
    id: "isc-role-based-access",
    blueprint: "II-B-2",
    skill: "Application",
    reference: `${sec}/mitigation`,
    stem: [
      p("A hospital with 4,000 employees and frequent job transfers wants system permissions to follow each employee's job function, to be administered centrally, and to enforce segregation of duties as people change jobs."),
      p("Which authorization model best fits these needs?"),
    ],
    choices: choices(
      "Discretionary access control.",
      "Role-based access control.",
      "Mandatory access control.",
      "Single sign-on.",
    ),
    answer: "B",
    explanation:
      "Role-based access control attaches permissions to job roles and assigns users to roles, so access changes with a transfer and incompatible duties can be kept in separate roles. Discretionary access control lets each resource owner grant access without central oversight, and mandatory access control compares security labels and clearances, which suits military and government settings. Single sign-on is an authentication technique, not an authorization model.",
  },

  // II-B-3 Testing
  {
    id: "isc-awareness-training-completion",
    blueprint: "II-B-3",
    skill: "Application",
    reference: `${sec}/security-testing`,
    stem: [
      p("Ferris Co.'s policy requires all employees and contractors to complete security awareness training within 30 days of hire and once a year after that."),
      p("Which procedure provides the best evidence that the requirement operated for the whole population during the period?"),
    ],
    choices: choices(
      "Inquire of the chief information security officer about the training completion rates for the year.",
      "Read the training materials to see whether they address current phishing techniques.",
      "Observe one training session that is delivered to a group of new hires.",
      "Compare training completion records with the HR and contractor rosters for the period.",
    ),
    answer: "D",
    explanation:
      "Comparing completion records with complete rosters of employees and contractors shows whether everyone required to train did so, and on time. Inquiry alone is not sufficient evidence, reading the materials evaluates the content rather than whether training occurred, and observing one session shows only that a session took place.",
  },
  {
    id: "isc-finding-cause-element",
    blueprint: "II-B-3",
    skill: "Application",
    reference: `${sec}/security-testing`,
    stem: [
      p("A security assessment report includes this sentence for one finding: \"The administrator responsible for reviewing firewall rule changes left the company in May, and the review was never reassigned.\""),
      p("Which element of the finding does this sentence state?"),
    ],
    choices: choices(
      "Condition.",
      "Criteria.",
      "Cause.",
      "Effect.",
    ),
    answer: "C",
    explanation:
      "A well-written finding states the condition (what was found, such as unreviewed rule changes), the criteria (what should have happened, such as the policy requiring weekly review), the cause (why it happened, here the unassigned duty), the effect (the resulting risk), and a recommendation. Identifying the cause points the recommendation at the real problem: assign the review to a role, not a person.",
  },
  {
    id: "isc-walkthrough-late-termination",
    blueprint: "II-B-3",
    skill: "Analysis",
    reference: `${sec}/security-testing`,
    stem: [
      p("Hollis Co.'s policy states that HR enters each termination in the HR system on the employee's last day, which automatically opens a ticket, and IT disables the employee's accounts within 24 hours of the ticket."),
      p("In a walkthrough of one termination, the auditor finds that HR entered it 9 days after the employee's last day because the employee's manager told HR late. IT disabled the accounts 3 hours after the ticket opened."),
      p("Which conclusion is most appropriate?"),
    ],
    choices: choices(
      "An exception, because access stayed active 9 days; its cause lies in the timeliness of HR's input.",
      "No exception, because IT disabled the accounts within 24 hours of receiving the ticket.",
      "An exception in IT's control, because IT should have disabled the accounts on the last day.",
      "No exception, because a walkthrough can show only whether a control is implemented, not how it operated.",
    ),
    answer: "A",
    explanation:
      "The walkthrough compares the observed procedure with the whole documented policy. IT met its 24-hour target, but HR did not enter the termination on the last day, so the former employee kept access for 9 days. Asking why shows that the process depends on managers notifying HR promptly, which the auditor should consider in evaluating the design of the termination process as well as recording the deviation.",
  },
  {
    id: "isc-soc2-mfa-console-gap",
    blueprint: "II-B-3",
    skill: "Analysis",
    reference: `${sec}/security-testing`,
    stem: [
      p("A service organization's description states that multi-factor authentication (MFA) is required for all remote access to production systems. The service auditor confirms that the VPN enforces MFA for every login."),
      p("The auditor also finds that administrators can reach the production databases directly through the cloud provider's web console, which requires only a password."),
      p("How should the service auditor classify the console finding?"),
    ],
    choices: choices(
      "An operating deviation related to CC6.1, because the VPN control was not performed for console logins.",
      "A design deficiency related to CC6.1, because the controls as designed leave a remote path without MFA.",
      "An operating deviation related to CC8.1, because the web console was enabled without an approved change.",
      "No deficiency, because MFA operated effectively for every VPN login the auditor tested.",
    ),
    answer: "B",
    explanation:
      "Criterion CC6.1 covers logical access security over protected information assets. The VPN control works as designed, but it covers only one of the remote paths into production, so even perfect operation would not enforce MFA for all remote access: a design deficiency. A control that was never put in place for the console is not an operating deviation, and nothing indicates a change management failure. The description's claim also overstates the controls in place.",
  },
  {
    id: "isc-soc2-missing-evidence",
    blueprint: "II-B-3",
    skill: "Analysis",
    reference: `${sec}/security-testing`,
    stem: [
      p("A service organization's control requires the network manager to review and sign the weekly log of firewall rule changes. The service auditor tests 25 weeks and finds one week with no signature or other evidence of review; the manager says she reviewed the changes but forgot to sign."),
      p("No other exceptions are found, and the auditor's methodology tolerates one deviation in a sample of 25. Which treatment is most appropriate?"),
    ],
    choices: choices(
      "Omit the deviation from the report, because it falls within the tolerable rate.",
      "Accept the manager's statement as evidence of the review and report that no exception was noted.",
      "Classify the matter as a design deficiency and qualify the opinion on the suitability of design.",
      "Report the deviation in the test results and, if it is isolated, conclude the control operated.",
    ),
    answer: "D",
    explanation:
      "Missing evidence of performance counts as a deviation, and inquiry alone cannot clear it. Every deviation is described in the test results with the number of items tested, even when the service auditor concludes, after investigating its nature and cause, that the control still operated effectively because the deviation is isolated and within the tolerable rate. The control's design is suitable, so there is no design deficiency.",
  },

  // II-C Confidentiality and privacy
  {
    id: "isc-asymmetric-recipient-key",
    blueprint: "II-C",
    skill: "Remembering and Understanding",
    reference: `${cpir}/confidentiality-and-privacy`,
    stem: [
      p("Linden Co. wants to send a confidential file to a business partner using asymmetric encryption, so that only the partner can read it."),
      p("Which key should Linden use to encrypt the file?"),
    ],
    choices: choices(
      "Linden's private key.",
      "Linden's public key.",
      "The partner's public key.",
      "The partner's private key.",
    ),
    answer: "C",
    explanation:
      "In asymmetric encryption, what one key of a pair encrypts only the other can decrypt. Encrypting with the partner's public key means only the partner's private key, which never leaves the partner, can open the file. Encrypting with Linden's private key creates a digital signature that anyone holding Linden's public key can verify and read, so it does not provide confidentiality, and Linden never holds the partner's private key.",
  },
  {
    id: "isc-tokenization",
    blueprint: "II-C",
    skill: "Remembering and Understanding",
    reference: `${cpir}/confidentiality-and-privacy`,
    stem: [
      p("A retailer's new loyalty application replaces each customer's card number with a random surrogate value. The real card numbers are kept in a separately secured vault, and only an authorized service can retrieve them."),
      p("Which technique is this?"),
    ],
    choices: choices(
      "Hashing.",
      "Static data masking.",
      "Anonymization.",
      "Tokenization.",
    ),
    answer: "D",
    explanation:
      "Tokenization replaces a sensitive value with a random token and keeps the real value in a secured vault, so it is reversible only through the vault; it is widely used to shrink the scope of PCI DSS. Hashing is a one-way function, static masking permanently replaces characters, and anonymization permanently removes the link to the individual.",
  },
  {
    id: "isc-privacy-versus-confidentiality",
    blueprint: "II-C",
    skill: "Remembering and Understanding",
    reference: `${cpir}/confidentiality-and-privacy`,
    stem: [
      p("Which of the following is a privacy matter rather than solely a confidentiality matter?"),
    ],
    choices: choices(
      "Using customers' email addresses only for the purposes stated in the privacy notice.",
      "Keeping a planned acquisition secret until it is publicly announced.",
      "Restricting access to the source code of a proprietary pricing engine.",
      "Requiring a consultant to sign a nondisclosure agreement before reviewing forecasts.",
    ),
    answer: "A",
    explanation:
      "Confidentiality protects any sensitive information from unauthorized access or disclosure. Privacy governs how personal information is collected, used, retained, disclosed, and disposed of in line with the entity's commitments and the law, including limiting use to the purposes stated in a notice. Acquisition plans, source code, and forecasts are confidential business information with no privacy dimension.",
  },
  {
    id: "isc-ssd-disposal",
    blueprint: "II-C",
    skill: "Application",
    reference: `${cpir}/confidentiality-and-privacy`,
    stem: [
      p("Garrow Co. is retiring 200 laptops whose solid-state drives hold confidential client data, and plans to resell the laptops."),
      p("Which disposal practice best protects the data?"),
    ],
    choices: choices(
      "Delete the client files and empty the recycle bin on each laptop before resale.",
      "Degauss each drive with a strong magnetic field before resale.",
      "Reformat each drive and reinstall the operating system before resale.",
      "Cryptographically erase or physically destroy each drive, and document it.",
    ),
    answer: "D",
    explanation:
      "Deleting files or reformatting a drive usually leaves the data recoverable. Degaussing works on magnetic media but does nothing to solid-state drives, which store data electronically. Cryptographic erasure (for drives that were encrypted) or physical destruction makes the data unrecoverable, and documenting the destruction supports confidentiality criterion C1.2 on disposing of confidential information.",
  },
  {
    id: "isc-soc2-backup-retention",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${cpir}/confidentiality-and-privacy`,
    stem: [
      p("A service organization commits to delete all copies of a customer's data, including backups, within 60 days after the customer's contract ends. A monthly script deletes terminated customers' data from production. Backups are kept for 13 months, and no process removes or expires terminated customers' data from them."),
      p("In a SOC 2 examination that includes confidentiality, how should the service auditor evaluate this?"),
    ],
    choices: choices(
      "As an operating deviation related to C1.1, because the deletion script did not run as scheduled.",
      "As a design deficiency related to C1.2, because backup copies are not disposed of within 60 days.",
      "As no deficiency, because the backup data is encrypted and stored at an offsite location.",
      "As a failure of a complementary user entity control, because customers must first request the deletion.",
    ),
    answer: "B",
    explanation:
      "Criterion C1.2 requires confidential information to be disposed of to meet the entity's objectives. Even if the production script ran perfectly every month, customer data would survive in backups for up to 13 months, so the controls as designed cannot meet the 60-day commitment: a design deficiency. Nothing suggests the script failed to run, encryption does not satisfy a commitment to delete, and the commitment is the service organization's own.",
  },
  {
    id: "isc-soc2-privacy-access-requests",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${cpir}/confidentiality-and-privacy`,
    stem: [
      p("A service organization's privacy policy requires it to respond to individuals' requests for access to their personal information within 30 days. Requests arrive in a queue that staff monitor daily, but during a two-month system migration no one monitored it."),
      p("The service auditor's sample of 25 requests from the year includes 3 received during the migration, which were answered 45 to 60 days after receipt. Which of the following best describes the finding?"),
    ],
    choices: choices(
      "Operating deviations related to the privacy criteria on access (P5).",
      "A design deficiency related to the privacy criteria on notice (P1).",
      "Operating deviations related to the privacy criteria on choice and consent (P2).",
      "A design deficiency related to the privacy criteria on disclosure and notification (P6).",
    ),
    answer: "A",
    explanation:
      "The access criteria (P5) address individuals' ability to see and correct their personal information. Daily monitoring of the request queue is suitably designed, but it was not performed for two months, so the late responses are operating deviations. Because the cause affected every request received during the migration, the service auditor would identify all affected requests rather than rely on more sampling, and evaluate whether the criterion was still met.",
  },
  {
    id: "isc-consent-walkthrough",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${cpir}/confidentiality-and-privacy`,
    stem: [
      p("Ellery Co.'s privacy policy states that it sends marketing emails only to customers who opt in. In a walkthrough of the online checkout, the auditor sees that the box labeled \"Send me offers by email\" is already checked when the page loads, and customers who leave it checked are added to the marketing list."),
      p("Which conclusion is most appropriate?"),
    ],
    choices: choices(
      "The procedure agrees with the policy, because customers can uncheck the box before checking out.",
      "The procedure does not obtain the affirmative opt-in the policy requires, so it differs from the policy.",
      "The matter concerns confidentiality rather than privacy, because email addresses are not sensitive personal data.",
      "The policy should be revised to describe an opt-out process, because that is what the site does.",
    ),
    answer: "B",
    explanation:
      "Opting in requires an affirmative act by the customer; a box checked in advance records silence or inaction, not a choice. The GDPR's definition of consent (Article 4(11)) likewise calls for a clear affirmative action. The observed procedure therefore differs from the documented policy. Rewriting the policy to match the practice would weaken the commitment, not fix the deviation, and how personal information is used is a privacy matter.",
  },

  // II-D Incident response
  {
    id: "isc-event-versus-incident",
    blueprint: "II-D",
    skill: "Remembering and Understanding",
    reference: `${cpir}/incident-response`,
    stem: [
      p("Which of the following is a security incident rather than merely a security event?"),
    ],
    choices: choices(
      "Ransomware encrypts the shared drive that holds the accounting workpapers.",
      "A firewall blocks a port scan that came from an unknown address on the internet.",
      "A user mistypes a password once and then logs in successfully.",
      "Antivirus software downloads its daily signature update.",
    ),
    answer: "A",
    explanation:
      "An event is any observable occurrence that may be relevant to security; an incident is an event that actually or imminently jeopardizes the confidentiality, integrity, or availability of information or systems and calls for a response. Encrypted workpapers compromise availability. A blocked scan shows a control working, and a single failed login and a signature update are routine events.",
  },
  {
    id: "isc-cyber-insurance",
    blueprint: "II-D",
    skill: "Remembering and Understanding",
    reference: `${cpir}/incident-response`,
    stem: [
      p("Which statement about cyber insurance as a response to the risk of a data breach is most accurate?"),
    ],
    choices: choices(
      "It transfers part of the financial impact of a breach but does not reduce the likelihood of one.",
      "It removes the need for an incident response plan, because the insurer manages any breach.",
      "Its third-party coverage pays the insured's own forensic investigation and data restoration costs.",
      "It ordinarily covers losses that result from failing to maintain the controls the policy requires.",
    ),
    answer: "A",
    explanation:
      "Cyber insurance is a risk transfer: it pays for some consequences of an incident but does nothing to prevent one. First-party coverage pays the insured's own costs, such as forensics and data restoration, while third-party coverage pays claims by others. Policies commonly exclude losses caused by failing to maintain required controls, and they require prompt notice, which the incident response plan should include.",
  },
  {
    id: "isc-ir-containment-phase",
    blueprint: "II-D",
    skill: "Remembering and Understanding",
    reference: `${cpir}/incident-response`,
    stem: [
      p("During a ransomware attack, the response team disconnects the affected servers from the network and preserves images of their disks as evidence."),
      p("In the four-phase incident response life cycle of NIST SP 800-61, Revision 2, these actions belong to which phase?"),
    ],
    choices: choices(
      "Preparation.",
      "Detection and analysis.",
      "Containment, eradication, and recovery.",
      "Post-incident activity.",
    ),
    answer: "C",
    explanation:
      "Isolating affected systems and preserving evidence are containment activities, which are followed by eradicating the threat and recovering from clean backups. Preparation happens before an incident (plans, roles, tools, training), detection and analysis confirms and scopes the incident, and post-incident activity captures lessons learned and updates the plan. Revision 3 (2025) maps the same work to the Respond and Recover Functions of the NIST CSF 2.0.",
  },
  {
    id: "isc-test-irp-compliance",
    blueprint: "II-D",
    skill: "Application",
    reference: `${cpir}/incident-response`,
    stem: [
      p("Which procedure would best test whether Quill Co. responded to cybersecurity incidents during the year in accordance with its incident response plan?"),
    ],
    choices: choices(
      "Read the plan to confirm that senior management approved it and that it assigns roles.",
      "Trace a sample of logged incidents through the plan's steps, timelines, and required notifications.",
      "Run a tabletop exercise in which the response team works through a hypothetical ransomware attack.",
      "Inquire of the chief information security officer whether any incidents were handled outside the plan.",
    ),
    answer: "B",
    explanation:
      "Testing whether the entity followed its plan means selecting actual incidents and comparing their classification, escalation, containment and resolution times, notifications, documentation, and post-incident review with what the plan required. Reading the plan evaluates its design, a tabletop exercise tests readiness rather than past responses, and inquiry alone is not sufficient evidence.",
  },
];
