import type { McqQuestion } from "~/exam/types";

export type SectionCode = "AUD" | "FAR" | "REG" | "BAR" | "ISC" | "TCP";

/**
 * The multiple-choice questions written for one section of the CPA Exam,
 * arranged by the areas of its blueprint. Each section's bank lives in
 * app/data/<section>/ and is exported from that folder's index.ts as `bank`.
 */
export interface Bank {
  section: SectionCode;
  /** The section's name, e.g. "Auditing and Attestation". */
  title: string;
  areas: BankArea[];
}

export interface BankArea {
  /** The area's Roman numeral in the blueprint: "I", "II", ... */
  code: string;
  /** The area's title in the blueprint. */
  title: string;
  /** The blueprint's allocation range for the area, in percent. */
  weight: [min: number, max: number];
  questions: McqQuestion[];
}
