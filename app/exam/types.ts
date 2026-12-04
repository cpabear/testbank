/** A block of a question stem. Kept structured so nothing is rendered as raw HTML. */
export type StemBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "table"; rows: [label: string, value: string][] };

export interface Choice {
  id: string;
  text: string;
}

/** The skill levels of the CPA Exam blueprints, lowest to highest. */
export type SkillLevel = "Remembering and Understanding" | "Application" | "Analysis" | "Evaluation";

export interface McqQuestion {
  id: string;
  /**
   * Where the question sits in its section's blueprint: area, group and topic,
   * e.g. "II-C-4". See docs/research/aud-exam-research.md for AUD's codes.
   */
  blueprint?: string;
  skill?: SkillLevel;
  /** The page of the companion textbook that teaches the topic: a path on book.cpabear.com. */
  reference?: string;
  stem: StemBlock[];
  choices: Choice[];
  /** The id of the correct choice. */
  answer: string;
  /** Why the answer is right. Not shown by the exam interface itself. */
  explanation: string;
}

export interface Testlet {
  id: string;
  questions: McqQuestion[];
}

export interface Exam {
  id: string;
  /** Shown in the header ribbon, e.g. "AUD Practice Test". */
  title: string;
  /** A longer description for the list of practice tests, e.g. the blueprint area's name. */
  subtitle?: string;
  durationSeconds: number;
  testlets: Testlet[];
}

/** The first line of a stem, for the overview list. */
export function stemSummary(question: McqQuestion): string {
  const first = question.stem[0];
  if (!first) return "";
  if (first.kind === "p") return first.text;
  if (first.kind === "ul") return first.items.join("; ");
  return first.rows.map(([label]) => label).join("; ");
}
