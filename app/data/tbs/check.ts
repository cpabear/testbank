import { storeNumber } from "~/exam/simulation/format";
import {
  gridResponseId,
  journalLineIds,
  journalNoneId,
  reviewResponseId,
  reviewSegments,
} from "~/exam/simulation/responses";
import type { Responses, TbsQuestion } from "~/exam/simulation/types";

/** Helpers for the checks of simulations. */

/** The responses of a candidate who gets everything right. */
export function perfectResponses(question: TbsQuestion): Responses {
  const responses: Responses = {};
  for (const block of question.body) {
    if (block.kind === "grid") {
      block.rows.forEach((cells, row) =>
        cells.forEach((cell, column) => {
          const id = gridResponseId(block, row, column);
          if (cell.kind === "options") responses[id] = String(cell.answer);
          if (cell.kind === "number") responses[id] = storeNumber(cell.answer);
        }),
      );
    } else if (block.kind === "review") {
      for (const segment of reviewSegments(block)) {
        responses[reviewResponseId(block, segment)] = String(segment.answer);
      }
    } else if (block.kind === "journal") {
      if (block.answer === "none") {
        responses[journalNoneId(block)] = "1";
        continue;
      }
      block.answer.forEach((line, i) => {
        const ids = journalLineIds(block, i);
        responses[ids.account] = String(block.accounts.indexOf(line.account));
        if (line.debit !== undefined) responses[ids.debit] = storeNumber(line.debit);
        if (line.credit !== undefined) responses[ids.credit] = storeNumber(line.credit);
      });
    }
  }
  return responses;
}

/**
 * A short hash of a simulation's content. A saved Ask AI answer records the
 * hash of the simulation it was written for, so an answer to an older
 * version of a task is found and written again.
 */
export function simulationHash(question: TbsQuestion): string {
  // cyrb53: a fast 53-bit string hash, plenty to tell versions of a task apart.
  const text = JSON.stringify(question);
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hash = 4294967296 * (2097151 & h2) + (h1 >>> 0);
  return hash.toString(16).padStart(14, "0").slice(0, 12);
}

/**
 * Characters that read as machine-written, which this project's text avoids:
 * dashes, arrows, check marks, curly quotes, the ellipsis and minus signs,
 * decorative bullets, emoji and invisible spaces. Standard notation (×, ÷,
 * ≥, §, ½) is fine.
 */
export const BANNED_CHARACTERS =
  /[–—←-⇿✓✔✅✗❌…−‘’“”•●★◆▲ ​-‍ ⁠﻿]|\p{Extended_Pictographic}/u;

/** Every string in a value, for checks of its text. */
export function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}
