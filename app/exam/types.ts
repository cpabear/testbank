import { plainText } from "./simulation/richtext";
import type { TbsQuestion } from "./simulation/types";

/** A block of a question stem. Kept structured so nothing is rendered as raw HTML. */
export type StemBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "table"; rows: [label: string, value: string][] };

export interface Choice {
  id: string;
  text: string;
}

export interface McqQuestion {
  kind: "mcq";
  id: string;
  stem: StemBlock[];
  choices: Choice[];
  /** The id of the correct choice. */
  answer: string;
  /** Why the answer is right. Not shown by the exam interface itself. */
  explanation: string;
}

/** One numbered item of a testlet: a multiple-choice question or a simulation. */
export type Question = McqQuestion | TbsQuestion;

/** A testlet holds questions of one kind. */
export interface Testlet {
  id: string;
  questions: Question[];
}

export interface Exam {
  id: string;
  /** Shown in the header ribbon, e.g. "AUD Practice Test". */
  title: string;
  durationSeconds: number;
  testlets: Testlet[];
}

/** The first line of a question, for the overview list. */
export function stemSummary(question: Question): string {
  if (question.kind === "tbs") {
    const first = question.body.find((block) => block.kind === "p");
    return first?.kind === "p" ? plainText(first.text) : "";
  }
  const first = question.stem[0];
  if (!first) return "";
  if (first.kind === "p") return first.text;
  if (first.kind === "ul") return first.items.join("; ");
  return first.rows.map(([label]) => label).join("; ");
}
