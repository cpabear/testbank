# ISC exam research: what is tested, and how questions are written

Research notes for anyone, person or agent, writing Information Systems and
Controls (ISC) questions for this testbank. Gathered on 2026-12-04 from the
sources at the end. Where a point comes from memory or inference rather than a
source, it says so. Check those points before you rely on them.

## Exam format

- ISC is a Discipline section, **4 hours** long. Candidates take AUD, FAR and
  REG plus one Discipline section: BAR, ISC or TCP.
- It has five testlets. Testlets 1 and 2 hold **41 multiple-choice questions
  (MCQs) each**, 82 in all. Testlets 3 to 5 hold **task-based simulations
  (TBSs)**: 1, 3 and 2, for 6 in all.
- MCQs carry **60%** of the score and TBSs **40%**. ISC is the only section
  that is not split 50/50.
- A submitted testlet cannot be reopened.

## Content areas (blueprint effective January 1, 2027)

| Area | Title | Weight |
| --- | --- | --- |
| I | Information Systems and Data Management | 35–45% |
| II | Security, Confidentiality and Privacy | 35–45% |
| III | Considerations for System and Organization Controls (SOC) Engagements | 15–25% |

Groups and topics. The codes in brackets are the `blueprint` values the
question files use. Groups that have no topics take a two-part code. The notes
paraphrase the representative tasks and give their skill levels (R&U =
Remembering and Understanding, App = Application). The number after each code
is how many questions this bank has for it.

**Area I: Information Systems and Data Management**
- A. Information systems
  - 1 IT infrastructure `I-A-1` (6). R&U only: IT architecture components,
    cloud service and deployment models, cloud providers' responsibilities,
    and how the COSO guidance addresses cloud computing governance.
  - 2 Enterprise and accounting information systems `I-A-2` (7). R&U: ERP
    and accounting information systems and the systems they exchange data
    with (e.g., blockchain, EDI). App: improving processes (RPA,
    outsourcing). Analysis: reconciling a process to its documentation, and
    SOC 2 processing integrity controls.
  - 3 Availability `I-A-3` (8). R&U: business continuity, disaster recovery,
    business impact analysis, mirroring and availability measures (RPO, RTO,
    uptime). App: backup types and schedules. Analysis: SOC 2 availability
    controls.
  - 4 Change management `I-A-4` (8). R&U: purpose and tools of change
    management, environments and kinds of testing, conversion methods, patch
    management. App: testing change control policies (including CI/CD) and
    configuration parameters. Analysis: walkthroughs.
- B. Data management `I-B` (11). R&U: data extraction, storage (data
  warehouses, lakes, schemas) and the data life cycle. App: relational
  database structure and SQL queries. Analysis: integrating data from several
  sources, and business process models.

**Area II: Security, Confidentiality and Privacy**
- A. Regulations, standards and frameworks `II-A` (11). R&U only: HIPAA,
  GDPR, PCI DSS, NIST CSF, NIST Privacy Framework, NIST SP 800-53, CIS
  Controls and COBIT 2019, within the limits of the References below.
- B. Security
  - 1 Threats and attacks `II-B-1` (6). R&U: threat agents, attack types
    and attack stages. App: threats arising in connections with customers and
    vendors, and threats to on-premise and cloud assets.
  - 2 Mitigation `II-B-2` (7). R&U: network and device protection,
    vulnerability management, defense in depth, least privilege, zero trust,
    allowlisting, acceptable use policies, and the COSO guidance on managing
    cyber risk. App: preventive, detective and corrective controls,
    authentication and authorization models.
  - 3 Testing `II-B-3` (5). App: security awareness training and security
    assessment reports. Analysis: walkthroughs, and SOC 2 security controls.
- C. Confidentiality and privacy `II-C` (7). R&U: encryption, confidentiality
  versus privacy, obfuscation and tokenization, data loss prevention, and the
  consequences of a breach. App: controls over collecting, processing,
  storing, transmitting and deleting data. Analysis: SOC 2 confidentiality
  and privacy controls, and walkthroughs.
- D. Incident response `II-D` (4). R&U: events versus incidents, cyber
  insurance, and what an incident response plan contains. App: testing
  compliance with the plan.

**Area III: Considerations for SOC Engagements**
- A. Considerations specific to planning and performing a SOC engagement
  `III-A` (13). R&U: organization of the Trust Services Criteria (common
  criteria CC1 to CC5 follow COSO 2013's 17 principles), subject matters,
  management assertions by report and type, purpose and users of SOC 1, SOC
  2, SOC 3 and SOC for Cybersecurity reports, independence, materiality, risk
  assessment, subservice organizations, inclusive and carve-out methods and
  CSOCs, service commitments and system requirements, subsequently discovered
  facts, system description sections, CUECs, and written representations.
  App: system boundaries, how users are told to report failures and
  complaints, comparing a description with the criteria, and the effect of
  subsequent events.
- B. Considerations specific to reporting on a SOC engagement `III-B` (7).
  R&U: effect of CUECs on the report, carve-out versus inclusive reporting,
  opinion types and modifications. App: wording the results of tests of
  controls (including exceptions), and the form and content of the report.

## Skill levels

| Skill | Weight | Where it is tested |
| --- | --- | --- |
| Remembering and Understanding | 55–65% | All areas; all of II-A |
| Application | 20–30% | All areas |
| Analysis | 10–20% | Areas I and II only: finding design deficiencies and operating deviations in controls over information systems |
| Evaluation | not tested | — |

Area III has no Analysis tasks, so SOC planning and reporting items are R&U or
Application. Many Analysis tasks in Areas I and II are set in a SOC 2
examination, but the blueprint says they stand for the same procedures in
other IT audit and advisory work.

## Section assumptions in the blueprint

- Candidates should assume the information in each question is **material**
  and should apply all stated assumptions.
- For SOC work the section focuses on:
  - SOC 2 planning, performance and reporting using the **Description
    Criteria** (DC 200) and the **Trust Services Criteria** for security,
    availability, processing integrity, confidentiality and privacy;
  - SOC 1 planning, certain procedures and reporting, **but not testing
    controls over financial reporting**.
- The section includes **applied research**: reading excerpts of standards,
  regulations and frameworks to identify issues and decide on responses.
- **The References limit what is testable.** A task that names a publication
  is limited to the listed sections of that publication, and links inside a
  reference are out of scope. The limits:

| Reference | Testable part |
| --- | --- |
| AICPA | 2017 Trust Services Criteria with revised points of focus (2022); 2018 Description Criteria with revised implementation guidance (2022); SOC 2/SOC 3 FAQ; materiality for subject matters that cannot be measured quantitatively; SOC 1 and SOC 2 guides; SSAEs and interpretations |
| CIS Controls v8.1 | "Overview" and "Why is this Control critical?" for Controls 1 to 18 |
| COSO | *Enterprise Risk Management for Cloud Computing*; *Managing Cyber Risk in a Digital Age* |
| HIPAA (45 CFR) | Part 164, §164.103 to §164.530, excluding implementation specifications and compliance dates; definitions in §160.102, §160.103 and §162.103 as used in Part 164 |
| ISACA | COBIT 2019 Framework: Introduction and Methodology, chapters 1 to 5; free ISACA white papers on Area I and II topics |
| NIST | Cybersecurity Framework; Privacy Framework (introduction, basics, glossary); SP 800-53 Rev. 5, chapters 1 and 2 with their glossary terms |
| PCI DSS v4.x | Quick Reference Guide; the importance of protecting payment account data; overview of PCI SSC standards; introduction to PCI DSS (goals and requirements) |
| GDPR | Articles 4 to 34 |
| Textbooks | Accounting information systems; data analytics; data confidentiality and privacy; data literacy; data management; incident response and disaster recovery; information security and cybersecurity; information systems; IT; IT audit and assurance |

Two consequences for item writers, both inferred from these limits:
- GDPR Article 3 (territorial scope) and Articles 35 onward (DPIAs, data
  protection officers, transfers, fines) fall outside the References. This
  bank tests only Articles 4 to 34.
- NIST SP 800-61 (incident handling) is not a Reference. Its phases are
  common textbook material, so the bank uses them but names the revision.

## Blueprint changes effective January 1, 2027

The Board of Examiners approved them on September 16, 2026. They are not meant
to change the scope of ISC in any significant way.

- *Blockchain and Internal Control: The COSO Perspective* was removed from the
  References.
- In I-A-2, the R&U task on using the COSO internal control framework to
  evaluate blockchain risks in financial reporting was **removed**.
- The ERP task in I-A-2 now asks candidates to summarize ERP and accounting
  information systems and to **recognize other systems with which they
  interact (e.g., blockchain, electronic data interchange)**. Blockchain is
  now tested only as a system that exchanges data with the ERP system. This
  bank has one such item and none on COSO and blockchain.

## When new standards become testable

The AICPA's policy on new pronouncements makes a change testable at the
**later** of:

- the start of the first calendar quarter after its earliest mandatory
  effective date, or
- the start of the first calendar quarter that begins six months after it
  was issued.

Content a change supersedes stops being tested at the same time. For ISC the
blueprint adds that the subject matter "is subject to rapid change" and that
only the versions in the References are eligible.

| Item | Status on the exam | Source |
| --- | --- | --- |
| NIST CSF 2.0 (February 2024) | Current. Six Functions (Govern, Identify, Protect, Detect, Respond, Recover), four Tiers (Partial, Risk Informed, Repeatable, Adaptive), and Current and Target Profiles. | NIST CSWP 29 |
| CIS Controls v8.1 (2024) | Named in the References. 18 Controls; v8.1 added a Govern security function to align with CSF 2.0. | References; textbook for the Govern point |
| PCI DSS v4.0.1 (June 2024) | The References say "v4.x". The textbook says v4.0.1 is the only active version, with 12 requirements under 6 goals. | Textbook; not checked against the PCI SSC |
| NIST SP 800-61 Rev. 3 (April 2025) | Not a Reference. Rev. 3 maps incident response to the CSF 2.0 Functions; Rev. 2's four phases are still the common textbook model. The bank's one phase item names Rev. 2. | Textbook; the Rev. 3 date is from memory |
| NIST Privacy Framework 1.1 | Draft (released for comment April 2025). The References do not give a version, so test 1.0 (January 2020). | Textbook; the choice of 1.0 is inferred |
| HIPAA Security Rule overhaul (proposed January 2025) | Not final, so the current rule is tested. | Textbook |
| HIPAA Privacy Rule changes (textbook: finalized November 2026) | Includes a shorter deadline to act on access requests. **Not verified.** Under the policy above, not testable before mid-2027 at the earliest. The bank tests no HIPAA deadlines. | Textbook only |
| GDPR "Digital Omnibus" (proposed November 2025) | Would lengthen the breach deadline to 96 hours. Not law; the 72-hour rule in Article 33 stands. The bank tests no breach deadlines. | Textbook only |
| COBIT 7 (textbook: released November 2026) | **Not verified.** The References name COBIT 2019, so test COBIT 2019. | Textbook only |
| Revised Trust Services Criteria and Description Criteria (textbook: exposed October 2026, comments due January 15, 2027) | **Not verified.** Proposals only. Test the 2017 TSC with 2022 points of focus and the 2018 DC with 2022 guidance. | Textbook only |

## How ISC multiple-choice questions read

**This section is inferred.** No AICPA-released ISC questions were found:
searches returned only third-party practice items, which were not used. The
points below come from the blueprint's representative tasks and section
introduction, the AICPA AUD released questions described in
`aud-exam-research.md`, and the textbook's worked examples. No AICPA, review
course or textbook item is reproduced in this repository.

- **Short stems.** One to three sentences, or a short fact pattern that names
  a company, describes a control or policy, and states what a walkthrough or
  test found.
- **Typical lead-ins:** "Which of the following best describes …?", "Which
  … is most likely …?", "How should the service auditor classify the
  finding?", "Which procedure is most appropriate?", "Which report best meets
  this need?"
- **Framework recall** (R&U) gives a description and asks which Function,
  Control, criterion, principle or defined term it matches.
- **Analysis items** ask whether a finding is a design deficiency, an
  operating deviation or no deficiency, and which criterion it relates to
  (for example CC6.1 or C1.2). Or they ask what a walkthrough shows when the
  observed process departs from the documented one.
- **Data items** show a small table, schema or SQL query and ask for the
  result, the defect or the right query.
- **Calculations are rare**: availability percentages, recovery points and
  restore sets for backup schemes.
- **Wrong options** are usually one of these:
  - a neighbouring framework or report: CSF against the Privacy Framework;
    SOC 1 against SOC 2 against SOC 3; Type 1 against Type 2;
  - the paired concept: inclusive against carve-out; design against
    operation; confidentiality against privacy; controller against processor;
    preventive against detective against corrective; RPO against RTO;
  - a real control or procedure aimed at the wrong risk;
  - inquiry alone, or a conclusion stronger or weaker than the evidence
    supports.
- **Options are parallel in form and similar in length.** "All of the above"
  and "none of the above" are not used.

## The companion textbook

[book.cpabear.com](https://book.cpabear.com/) is the textbook for this
platform. Its ISC part has 20 pages under `/isc/`, listed in
https://book.cpabear.com/sitemap.xml, and they follow the blueprint closely.
Each question's `reference` is the path of the page that teaches its topic, so
a candidate can go from a missed question to the reading. Prefer the book's
terminology. Where the book notes exam timing, such as a version that is not
yet testable, follow it, but check its late-2026 news items (see the table
above) before relying on them.

| Chapter | Path | Blueprint areas |
| --- | --- | --- |
| Information systems | `/isc/information-systems/…` | I-A |
| Data management | `/isc/data-management/…` | I-B |
| Regulations, standards and frameworks | `/isc/regulations-standards-and-frameworks/…` | II-A |
| Security | `/isc/security/…` | II-B |
| Confidentiality, privacy and incident response | `/isc/confidentiality-privacy-and-incident-response/…` | II-C, II-D |
| SOC engagements | `/isc/soc-engagements/…` | III; also the SOC 2 testing tasks in I-A-2, I-A-3, II-B-3 and II-C (`evaluating-soc-2-controls`) |

## Conventions for this repository

- **Original wording only.** Do not copy items from the AICPA, review
  courses or textbooks. Write a new scenario that tests the same concept. Do
  not reuse the textbook's example companies (Bear Co., Polar Inc., Grizzly
  and the like).
- Questions live in `app/data/isc/area1.ts` to `area3.ts`. `index.ts` exports
  the `Bank` (`app/data/bank.ts`) with the three areas and their blueprint
  weights. `app/data/banks.test.ts` checks every bank. Run this one with
  `BANK=isc npx vitest run app/data`.
- Each question records its `blueprint` code (the codes above), its `skill`
  level (see `app/exam/types.ts`) and its textbook `reference`.
- The bank has 100 questions: 40 in Area I, 40 in Area II and 20 in Area III.
- Keep the skill mix inside the blueprint's ranges and give Area III no
  Analysis or Evaluation items. The ISC bank has 60 Remembering and
  Understanding, 27 Application and 13 Analysis items (Area I 22/11/7,
  Area II 25/9/6, Area III 13/7/0).
- Spread correct answers evenly over A to D within each area. The bank has 25
  of each letter. The key is the longest option in 14 of 100 questions.
- List numeric options in ascending order and check every calculation (this
  bank used `python3 -I -c`).
- The explanation says why the key is right, and briefly why the tempting
  wrong options fail. Cite the framework or rule where it helps: TSC
  criteria (CC6.1, A1.2, C1.2, PI1.x), DC 200, AT-C 205, GDPR article, 45 CFR
  section, CIS Control number, CSF Function, COBIT principle.
- Stay inside the References' limits (see the table above). Do not test COSO
  and blockchain.
- Name the version when the answer depends on it (CSF 2.0, SP 800-61 Rev. 2).
  Prefer settled content, and do not test the pending changes in the table
  above.

## Sources

- AICPA, "Learn what is tested on the CPA Exam" (blueprints, policy on new
  pronouncements, testlet structure):
  https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam
- AICPA, *Uniform CPA Examination Blueprints*, effective January 1, 2027 (ISC
  section, pages ISC1 to ISC16, and the exam structure and scoring tables at
  the front), linked from the page above.
- AICPA, *Summary of revisions to the Uniform CPA Examination Blueprints,
  effective January 1, 2027*, linked from the page above.
- NIST, *The NIST Cybersecurity Framework (CSF) 2.0*, CSWP 29 (February
  2024): https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf and
  https://www.nist.gov/cyberframework
- AICPA, *Reporting on an Entity's Cybersecurity Risk Management Program and
  Controls* (attestation guide; SOC for Cybersecurity):
  https://www.aicpa-cima.com/cpe-learning/publication/reporting-on-an-entitys-cybersecurity-risk-management-program-and-controls-attestation-guide-OPL
- Schellman, *SOC for Cybersecurity* white paper (general use; description
  and control criteria):
  https://www.schellman.com/hubfs/whitepapers/soc-for-cybersecurity.pdf
- CPA Bear textbook, ISC chapters and the 2027 blueprint page:
  https://book.cpabear.com/isc and https://book.cpabear.com/blueprint/2027
