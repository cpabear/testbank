import type { Exam } from "~/exam/types";
import type { Bank, BankArea, SectionCode } from "./bank";
import type { TbsQuestion } from "~/exam/simulation/types";
import { audSimulationTestlets } from "./simulations";
import { sectionSimulations } from "./tbs/bank";

/**
 * Sample content, written for this project. It stands in for the D1 question
 * bank: the route loader is the only caller, so swapping this module for a
 * query changes nothing in the interface.
 */
const audSample: Exam = {
  id: "aud-sample",
  title: "AUD Practice Test",
  durationSeconds: 4 * 60 * 60,
  testlets: [
    {
      id: "aud-sample-1",
      questions: [
        {
          id: "aud-evidence-reliability",
          stem: [
            {
              kind: "p",
              text: "Which of the following items of audit evidence is generally considered the most reliable?",
            },
          ],
          choices: [
            { id: "A", text: "A sales invoice that the client's accounting department generated internally." },
            { id: "B", text: "A bank confirmation that the auditor received directly from the bank." },
            { id: "C", text: "An oral representation that the chief financial officer made to the auditor." },
            { id: "D", text: "A receiving report that the client's warehouse staff prepared and filed." },
          ],
          answer: "B",
          explanation:
            "Evidence from an independent source outside the entity, obtained directly by the auditor, is more reliable than evidence the entity generates or than oral representations (AU-C 500).",
        },
        {
          id: "aud-performance-materiality",
          stem: [
            {
              kind: "p",
              text: "An auditor sets overall materiality for a manufacturing client at 5% of pretax income and performance materiality at 75% of overall materiality. The client reports pretax income of $840,000.",
            },
            { kind: "p", text: "What amount is performance materiality?" },
          ],
          choices: [
            { id: "A", text: "$10,500" },
            { id: "B", text: "$42,000" },
            { id: "C", text: "$31,500" },
            { id: "D", text: "$63,000" },
          ],
          answer: "C",
          explanation:
            "Overall materiality is $840,000 x 5% = $42,000. Performance materiality is 75% of that, $31,500.",
        },
        {
          id: "aud-independence-direct-interest",
          stem: [
            {
              kind: "p",
              text: "Under the AICPA Code of Professional Conduct, which of the following held by a covered member would impair independence with respect to an attest client?",
            },
          ],
          choices: [
            { id: "A", text: "An immaterial direct financial interest in the client's common stock." },
            { id: "B", text: "A checking account at the client bank with a balance that is fully insured." },
            { id: "C", text: "An automobile loan from the client bank that is collateralized by the automobile." },
            { id: "D", text: "A credit card from the client bank with a current balance of $4,000." },
          ],
          answer: "A",
          explanation:
            "Any direct financial interest in an attest client impairs independence, whatever its size. Fully insured deposits, automobile loans collateralized by the automobile, and credit card balances of $10,000 or less kept current are all permitted.",
        },
        {
          id: "aud-qualified-opinion",
          stem: [
            {
              kind: "p",
              text: "An auditor concludes that a client's financial statements contain a misstatement that is material but not pervasive. Management refuses to correct it. Which of the following should the auditor express?",
            },
          ],
          choices: [
            { id: "A", text: "An adverse opinion." },
            { id: "B", text: "A disclaimer of opinion." },
            { id: "C", text: "An unmodified opinion with an emphasis-of-matter paragraph." },
            { id: "D", text: "A qualified opinion." },
          ],
          answer: "D",
          explanation:
            "A misstatement that is material but not pervasive calls for a qualified opinion. An adverse opinion requires the misstatement to be both material and pervasive, and a disclaimer addresses an inability to obtain evidence (AU-C 705).",
        },
        {
          id: "aud-test-of-controls",
          stem: [
            {
              kind: "p",
              text: "A client's policy requires the credit manager to approve every sales order before goods are shipped. Which of the following procedures would an auditor most likely perform to test the operating effectiveness of this control?",
            },
          ],
          choices: [
            { id: "A", text: "Send positive confirmations to customers that have large year-end balances." },
            { id: "B", text: "Inspect a sample of sales orders for the credit manager's approval." },
            { id: "C", text: "Recalculate the allowance for credit losses from the aged trial balance." },
            { id: "D", text: "Compare monthly sales for the current year with those of the prior year." },
          ],
          answer: "B",
          explanation:
            "Inspecting documents for evidence that the control was performed is a test of controls. Confirmation and recalculation are substantive tests of details, and the monthly comparison is an analytical procedure.",
        },
      ],
    },
    {
      id: "aud-sample-2",
      questions: [
        {
          id: "aud-projected-misstatement",
          stem: [
            {
              kind: "p",
              text: "An auditor tests a sample of a client's accounts receivable and obtains the following results:",
            },
            {
              kind: "table",
              rows: [
                ["Book value of the population", "$2,000,000"],
                ["Book value of the sample", "$250,000"],
                ["Audited value of the sample", "$240,000"],
              ],
            },
            {
              kind: "p",
              text: "Using the ratio approach, what is the projected misstatement of the population?",
            },
          ],
          choices: [
            { id: "A", text: "$10,000" },
            { id: "B", text: "$70,000" },
            { id: "C", text: "$80,000" },
            { id: "D", text: "$160,000" },
          ],
          answer: "C",
          explanation:
            "The sample is overstated by $10,000, or 4% of its $250,000 book value. Projecting that rate to the population gives $2,000,000 x 4% = $80,000.",
        },
        {
          id: "aud-subsequent-event",
          stem: [
            {
              kind: "p",
              text: "A client has a material receivable from a customer at year end. After the balance sheet date, but before the auditor's report is issued, a fire destroys the customer's only plant and the customer declares bankruptcy. How should the client's financial statements reflect this event?",
            },
          ],
          choices: [
            { id: "A", text: "Increase the allowance for credit losses as of the balance sheet date." },
            { id: "B", text: "Disclose the event in the notes without adjusting the amounts." },
            { id: "C", text: "Write the receivable off directly against opening retained earnings." },
            { id: "D", text: "Make no adjustment or disclosure because the fire followed year end." },
          ],
          answer: "B",
          explanation:
            "The condition that caused the loss, the fire, arose after the balance sheet date, so this is a nonrecognized subsequent event. It is disclosed when omitting it would make the statements misleading, and the year-end amounts are not adjusted.",
        },
        {
          id: "aud-management-override",
          stem: [
            {
              kind: "p",
              text: "Which of the following must an auditor treat as a significant risk due to fraud in every audit of financial statements, whatever the auditor's assessment of other risks?",
            },
          ],
          choices: [
            { id: "A", text: "Management override of controls." },
            { id: "B", text: "Theft of inventory by warehouse employees." },
            { id: "C", text: "Undisclosed related party transactions." },
            { id: "D", text: "Improper capitalization of repair costs." },
          ],
          answer: "A",
          explanation:
            "Management override of controls is a risk in every entity and is always treated as a significant risk. Improper revenue recognition is also presumed to be a fraud risk, but that presumption can be rebutted (AU-C 240).",
        },
        {
          id: "far-credit-loss-expense",
          stem: [
            {
              kind: "p",
              text: "A company's unadjusted trial balance at year end includes the following:",
            },
            {
              kind: "ul",
              items: [
                "Accounts receivable - $600,000",
                "Allowance for credit losses (credit balance) - $8,000",
                "Net credit sales - $4,000,000",
              ],
            },
            {
              kind: "p",
              text: "The company estimates that 3% of ending accounts receivable will not be collected. What amount of credit loss expense should the company record for the year?",
            },
          ],
          choices: [
            { id: "A", text: "$120,000" },
            { id: "B", text: "$26,000" },
            { id: "C", text: "$18,000" },
            { id: "D", text: "$10,000" },
          ],
          answer: "D",
          explanation:
            "The allowance should end at $600,000 x 3% = $18,000. It already holds a credit balance of $8,000, so the expense is the $10,000 needed to bring it there.",
        },
        {
          id: "aud-soc1-type2",
          stem: [
            {
              kind: "p",
              text: "A client outsources payroll processing to a service organization. The user auditor obtains the service auditor's SOC 1 Type 2 report. Which of the following describes what that report covers?",
            },
          ],
          choices: [
            { id: "A", text: "The design of the service organization's controls as of a specified date only." },
            { id: "B", text: "The design and operating effectiveness of controls throughout a period." },
            { id: "C", text: "The service organization's compliance with the trust services criteria." },
            { id: "D", text: "The fair presentation of the service organization's financial statements." },
          ],
          answer: "B",
          explanation:
            "A Type 2 report covers the fairness of the description, the suitability of the design, and the operating effectiveness of controls throughout a specified period. A Type 1 report stops at design as of a date, and the trust services criteria belong to SOC 2 and SOC 3 engagements.",
        },
      ],
    },
    // Three testlets of simulations follow the two of questions, as on the exam.
    ...audSimulationTestlets.map((questions, i) => ({
      id: `aud-sample-${i + 3}`,
      questions,
    })),
  ],
};

/**
 * Every section's question bank (app/data/<section>/index.ts), found at build
 * time so that a new bank needs no change here. Listed in the order of the
 * exam's sections: the Core sections, then the Disciplines.
 */
const SECTION_ORDER: SectionCode[] = ["AUD", "FAR", "REG", "BAR", "ISC", "TCP"];
const banks = Object.values(import.meta.glob<{ bank: Bank }>("./*/index.ts", { eager: true }))
  .map((module) => module.bank)
  .sort((a, b) => SECTION_ORDER.indexOf(a.section) - SECTION_ORDER.indexOf(b.section));

/** Time allowed per multiple-choice question in an area practice test. */
const SECONDS_PER_QUESTION = 90;

/** A practice test for one blueprint area: every question written for it, in one testlet. */
function areaExam(bank: Bank, area: BankArea, index: number): Exam {
  const section = bank.section.toLowerCase();
  return {
    id: `${section}-area-${index + 1}`,
    title: `${bank.section} Area ${area.code}`,
    subtitle: area.title,
    durationSeconds: area.questions.length * SECONDS_PER_QUESTION,
    testlets: [{ id: `${section}-area-${index + 1}-1`, questions: area.questions }],
  };
}

/** Time allowed per simulation, about what the exam's own timing leaves for one. */
const SECONDS_PER_SIMULATION = 18 * 60;
/** Simulations in a practice set, two to a testlet as in the sample test. */
const SET_SIZE = 6;
const PER_TESTLET = 2;

/**
 * Practice sets of the bank's simulations for one blueprint area: up to six
 * simulations each, two to a testlet.
 */
function simulationExams(bank: Bank, area: BankArea, index: number): Exam[] {
  const section = bank.section.toLowerCase();
  const pool = sectionSimulations(bank.section).filter(
    (s) => s.blueprint?.split("-")[0] === area.code,
  );
  const sets: TbsQuestion[][] = [];
  for (let i = 0; i < pool.length; i += SET_SIZE) sets.push(pool.slice(i, i + SET_SIZE));
  return sets.map((set, n) => {
    const id = `${section}-area-${index + 1}-tbs-${n + 1}`;
    const testlets: TbsQuestion[][] = [];
    for (let i = 0; i < set.length; i += PER_TESTLET) testlets.push(set.slice(i, i + PER_TESTLET));
    return {
      id,
      title: `${bank.section} Area ${area.code} Simulations ${n + 1}`,
      subtitle: area.title,
      durationSeconds: set.length * SECONDS_PER_SIMULATION,
      testlets: testlets.map((questions, t) => ({ id: `${id}-${t + 1}`, questions })),
    };
  });
}

const groups = [
  { heading: "Sample test", exams: [audSample] },
  ...banks.map((bank) => ({
    heading: `${bank.title} (${bank.section})`,
    exams: [
      ...bank.areas.map((area, i) => areaExam(bank, area, i)),
      ...bank.areas.flatMap((area, i) => simulationExams(bank, area, i)),
    ],
  })),
];

const exams: Record<string, Exam> = Object.fromEntries(
  groups.flatMap((group) => group.exams).map((exam) => [exam.id, exam]),
);

export function getExam(id: string): Exam | undefined {
  return exams[id];
}

/** How many of an exam's items are simulations, or how many are not. */
function count(exam: Exam, simulations: boolean): number {
  return exam.testlets.reduce(
    (n, t) => n + t.questions.filter((q) => (q.kind === "tbs") === simulations).length,
    0,
  );
}

/** The practice tests, grouped by section, for the list on the home page. */
export function listExams() {
  return groups.map((group) => ({
    heading: group.heading,
    exams: group.exams.map((exam) => ({
      id: exam.id,
      title: exam.title,
      subtitle: exam.subtitle,
      testlets: exam.testlets.length,
      questions: count(exam, false),
      simulations: count(exam, true),
    })),
  }));
}
