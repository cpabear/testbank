/**
 * Everything about a simulation's responses that is not on screen: the id a
 * response is stored under, what counts as right, and the answer key.
 */
import { formatNumber, storeNumber } from "./format";
import type {
  GridBlock,
  JournalBlock,
  JournalLine,
  NumberFormat,
  Responses,
  ReviewDocument,
  ReviewSegment,
  RichText,
  TbsBlock,
  TbsQuestion,
} from "./types";

/** "A" for the first column, "AA" after "Z". */
export function columnLetter(column: number): string {
  let letters = "";
  for (let n = column; n >= 0; n = Math.floor(n / 26) - 1) {
    letters = String.fromCharCode(65 + (n % 26)) + letters;
  }
  return letters;
}

/** The spreadsheet address of a cell, from zero-based indexes. */
export function cellAddress(row: number, column: number): string {
  return `${columnLetter(column)}${row + 1}`;
}

export const gridResponseId = (grid: GridBlock, row: number, column: number) =>
  `${grid.id}.${cellAddress(row, column)}`;

export const reviewResponseId = (review: ReviewDocument, segment: ReviewSegment) =>
  `${review.id}.${segment.id}`;

/** Checked when the candidate decides that no entry is required. */
export const journalNoneId = (journal: JournalBlock) => `${journal.id}.none`;

export const journalLineIds = (journal: JournalBlock, line: number) => ({
  account: `${journal.id}.${line}.account`,
  debit: `${journal.id}.${line}.debit`,
  credit: `${journal.id}.${line}.credit`,
});

/** Every response id of a journal entry's table, for clearing it at once. */
export function journalTableIds(journal: JournalBlock): string[] {
  return Array.from({ length: journal.lines }, (_, line) =>
    Object.values(journalLineIds(journal, line)),
  ).flat();
}

/** The segments of a document, in reading order. */
export function reviewSegments(review: ReviewDocument): ReviewSegment[] {
  const segments: ReviewSegment[] = [];
  for (const block of review.blocks) {
    if (block.kind === "fields") continue;
    const groups = block.kind === "p" ? [block.parts] : block.items;
    for (const parts of groups) {
      for (const part of parts) if (typeof part !== "string") segments.push(part);
    }
  }
  return segments;
}

/** What a segment reads as once a response is accepted. Null when it is deleted. */
export function reviewText(segment: ReviewSegment, response: string | undefined): string | null {
  if (response === undefined || response === "original") return segment.original;
  if (response === "delete") return null;
  return segment.alternatives[Number(response)] ?? segment.original;
}

/** Whether one block of a task has been attempted. Null when it asks for no response. */
function blockAttempted(block: TbsBlock, responses: Responses): boolean | null {
  const given = (id: string) => id in responses;
  if (block.kind === "grid") {
    const ids = block.rows.flatMap((cells, row) =>
      cells.flatMap((cell, column) =>
        cell.kind === "options" || cell.kind === "number"
          ? [gridResponseId(block, row, column)]
          : [],
      ),
    );
    return ids.length > 0 ? ids.some(given) : null;
  }
  if (block.kind === "journal") {
    return given(journalNoneId(block)) || journalTableIds(block).some(given);
  }
  if (block.kind === "review") {
    return reviewSegments(block).every((segment) => given(reviewResponseId(block, segment)));
  }
  return null;
}

/**
 * Whether a simulation counts as attempted. As in the exam, each of its
 * response areas must have been: a table or a journal entry by any response
 * in it, and a document to review by a response to every passage.
 */
export function simulationAttempted(question: TbsQuestion, responses: Responses): boolean {
  const areas = question.body
    .map((block) => blockAttempted(block, responses))
    .filter((attempted) => attempted !== null);
  return areas.length > 0 && areas.every(Boolean);
}

const JOURNAL_FORMAT: NumberFormat = { style: "number" };

/** One line of a journal entry, reduced to something that can be compared. */
function lineKey(line: JournalLine): string {
  const amount = (value: number | undefined) => (value === undefined ? "" : storeNumber(value));
  return `${line.account}|${amount(line.debit)}|${amount(line.credit)}`;
}

/** The lines a candidate has filled in, ignoring ones left wholly blank. */
function enteredLines(journal: JournalBlock, responses: Responses): string[] {
  const keys: string[] = [];
  for (let line = 0; line < journal.lines; line++) {
    const ids = journalLineIds(journal, line);
    const account = responses[ids.account];
    const debit = responses[ids.debit];
    const credit = responses[ids.credit];
    if (account === undefined && debit === undefined && credit === undefined) continue;
    const name = account === undefined ? "" : (journal.accounts[Number(account)] ?? "");
    keys.push(`${name}|${debit ?? ""}|${credit ?? ""}`);
  }
  return keys;
}

/** An entry is right when its lines are the expected ones, in any order. */
function journalCorrect(journal: JournalBlock, responses: Responses): boolean {
  const none = responses[journalNoneId(journal)] === "1";
  if (journal.answer === "none") return none;
  if (none) return false;
  const expected = journal.answer.map(lineKey).sort();
  const entered = enteredLines(journal, responses).sort();
  return expected.length === entered.length && expected.every((key, i) => key === entered[i]);
}

export interface SimulationScore {
  correct: number;
  /** Responses asked for: one per cell, per segment and per journal entry. */
  total: number;
}

export function scoreSimulation(question: TbsQuestion, responses: Responses): SimulationScore {
  let correct = 0;
  let total = 0;
  const mark = (right: boolean) => {
    total += 1;
    if (right) correct += 1;
  };
  for (const block of question.body) {
    if (block.kind === "grid") {
      block.rows.forEach((cells, row) =>
        cells.forEach((cell, column) => {
          const response = responses[gridResponseId(block, row, column)];
          if (cell.kind === "options") mark(response === String(cell.answer));
          else if (cell.kind === "number") mark(response === storeNumber(cell.answer));
        }),
      );
    } else if (block.kind === "review") {
      for (const segment of reviewSegments(block)) {
        mark(responses[reviewResponseId(block, segment)] === String(segment.answer));
      }
    } else if (block.kind === "journal") {
      mark(journalCorrect(block, responses));
    }
  }
  return { correct, total };
}

/** A part of the answer key, one per response area of the task. */
export type AnswerSection =
  | {
      kind: "cells";
      /** What the first column names: a cell address, or a stretch of text. */
      heading: "Cell" | "Original Text";
      rows: { label: string; answer: RichText; why: RichText }[];
    }
  | {
      kind: "journal";
      /** Counted from one, among the task's journal entries. */
      number: number;
      lines: { account: string; debit: string; credit: string }[] | "none";
      why: RichText[];
    };

/** Markup characters in plain content would otherwise be read as emphasis. */
const literal = (text: string) => text.replace(/[\\*_]/g, "\\$&");

export function answerKey(question: TbsQuestion): AnswerSection[] {
  const sections: AnswerSection[] = [];
  let journals = 0;
  for (const block of question.body) {
    if (block.kind === "grid") {
      const rows: { label: string; answer: RichText; why: RichText }[] = [];
      block.rows.forEach((cells, row) =>
        cells.forEach((cell, column) => {
          const label = cellAddress(row, column);
          if (cell.kind === "options") {
            rows.push({ label, answer: literal(cell.options[cell.answer]), why: cell.why });
          } else if (cell.kind === "number") {
            rows.push({
              label,
              answer: literal(formatNumber(cell.answer, cell.format)),
              why: cell.why,
            });
          }
        }),
      );
      sections.push({ kind: "cells", heading: "Cell", rows });
    } else if (block.kind === "review") {
      sections.push({
        kind: "cells",
        heading: "Original Text",
        rows: reviewSegments(block).map((segment) => ({
          label: segment.original,
          answer:
            segment.answer === "original"
              ? `*[Original text]* ${literal(segment.original)}`
              : segment.answer === "delete"
                ? "*[Delete Text]*"
                : literal(segment.alternatives[segment.answer]),
          why: segment.why,
        })),
      });
    } else if (block.kind === "journal") {
      journals += 1;
      const amount = (value: number | undefined) =>
        value === undefined ? "" : formatNumber(value, JOURNAL_FORMAT);
      sections.push({
        kind: "journal",
        number: journals,
        lines:
          block.answer === "none"
            ? "none"
            : block.answer.map((line) => ({
                account: line.account,
                debit: amount(line.debit),
                credit: amount(line.credit),
              })),
        why: block.why,
      });
    }
  }
  return sections;
}
