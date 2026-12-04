import { describe, expect, it } from "vitest";

import { storeNumber } from "../exam/simulation/format";
import {
  gridResponseId,
  journalLineIds,
  journalNoneId,
  reviewResponseId,
  reviewSegments,
  scoreSimulation,
} from "../exam/simulation/responses";
import { parseRichText } from "../exam/simulation/richtext";
import type { Responses, TbsQuestion } from "../exam/simulation/types";
import { audSimulationTestlets } from "./simulations";

const simulations = audSimulationTestlets.flat();

/** The responses of a candidate who gets everything right. */
function perfectResponses(question: TbsQuestion): Responses {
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

describe("the sample simulations", () => {
  it("come as three testlets of two", () => {
    expect(audSimulationTestlets.map((testlet) => testlet.length)).toEqual([2, 2, 2]);
  });

  it("have ids of their own, and so do their exhibits and response areas", () => {
    expect(new Set(simulations.map((s) => s.id)).size).toBe(simulations.length);
    for (const simulation of simulations) {
      const exhibits = simulation.exhibits.map((e) => e.id);
      expect(new Set(exhibits).size).toBe(exhibits.length);
      const areas = simulation.body.flatMap((b) => ("id" in b ? [b.id] : []));
      expect(new Set(areas).size).toBe(areas.length);
    }
  });

  it("ask for at least one response each", () => {
    for (const simulation of simulations) {
      expect(scoreSimulation(simulation, {}).total).toBeGreaterThan(0);
    }
  });

  it.each(simulations.map((s) => [s.id, s] as const))(
    "%s can be answered in full",
    (_, simulation) => {
      const score = scoreSimulation(simulation, perfectResponses(simulation));
      expect(score.correct).toBe(score.total);
    },
  );

  it("key every option cell and every revision to a choice that exists", () => {
    for (const simulation of simulations) {
      for (const block of simulation.body) {
        if (block.kind === "grid") {
          for (const cell of block.rows.flat()) {
            if (cell.kind === "options") expect(cell.options[cell.answer]).toBeDefined();
          }
        } else if (block.kind === "review") {
          for (const segment of reviewSegments(block)) {
            if (typeof segment.answer === "number") {
              expect(segment.alternatives[segment.answer]).toBeDefined();
            }
          }
        }
      }
    }
  });

  it("give every row of a table as many cells as it has columns", () => {
    for (const simulation of simulations) {
      for (const block of simulation.body) {
        if (block.kind !== "grid") continue;
        for (const row of block.rows) expect(row).toHaveLength(block.widths.length);
      }
      for (const exhibit of simulation.exhibits) {
        for (const block of exhibit.blocks) {
          if (block.kind !== "table") continue;
          const columns = block.rows[0].length;
          for (const row of [...(block.head ?? []), ...block.rows])
            expect(row).toHaveLength(columns);
          if (block.widths) expect(block.widths).toHaveLength(columns);
        }
      }
    }
  });

  it("prepare journal entries that balance, from accounts on the list, within the lines given", () => {
    for (const simulation of simulations) {
      for (const block of simulation.body) {
        if (block.kind !== "journal" || block.answer === "none") continue;
        expect(block.answer.length).toBeLessThanOrEqual(block.lines);
        let debits = 0;
        let credits = 0;
        for (const line of block.answer) {
          expect(block.accounts).toContain(line.account);
          // One side to a line, as the table is filled in.
          expect((line.debit === undefined) !== (line.credit === undefined)).toBe(true);
          debits += line.debit ?? 0;
          credits += line.credit ?? 0;
        }
        expect(debits).toBe(credits);
      }
    }
  });

  it("explain every answer", () => {
    for (const simulation of simulations) {
      for (const block of simulation.body) {
        if (block.kind === "grid") {
          for (const cell of block.rows.flat()) {
            if (cell.kind === "options" || cell.kind === "number") expect(cell.why).not.toBe("");
          }
        } else if (block.kind === "review") {
          for (const segment of reviewSegments(block)) expect(segment.why).not.toBe("");
        } else if (block.kind === "journal") {
          expect(block.why.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("leave no emphasis marker unclosed in their prose", () => {
    const stray = (text: string) => parseRichText(text).some((run) => /\*\*|__/.test(run.text));
    for (const simulation of simulations) {
      for (const block of simulation.body) {
        if (block.kind === "p") expect(stray(block.text)).toBe(false);
        if (block.kind === "ul" || block.kind === "ol") {
          for (const item of block.items) expect(stray(item)).toBe(false);
        }
      }
    }
  });
});

describe("the arithmetic behind the keyed amounts", () => {
  const byId = (id: string) => simulations.find((s) => s.id === id)!;
  const numbers = (id: string) =>
    byId(id).body.flatMap((block) =>
      block.kind === "grid"
        ? block.rows.map((row) =>
            row.flatMap((cell) => (cell.kind === "number" ? [cell.answer] : [])),
          )
        : [],
    );

  it("analytical procedures: expectations, and differences from the recorded amounts", () => {
    const recorded = [5_601_000, 156_000, 1_912_000, 510_000, 798_000];
    const expected = [
      8_400 * 55 * 12,
      2_400_000 * 0.065 * 0.5 + 2_000_000 * 0.065 * 0.5,
      1_850_000 * 0.25 + 1_850_000 * 1.04 * 0.75,
      3_600_000 / 8 + (480_000 / 8) * (3 / 12),
      42_000 * 18 + 6_000 * 21 * (4 / 12),
    ];
    const rows = numbers("aud-tbs-analytical-procedures").slice(1);
    rows.forEach(([expectation, difference], i) => {
      expect(expectation).toBeCloseTo(expected[i], 6);
      expect(difference).toBeCloseTo(Math.abs(recorded[i] - expected[i]), 6);
    });
  });

  it("cash: both sides of each reconciliation reach the same balance", () => {
    const [transit, outstanding, adjusted, adjustment] = numbers("aud-tbs-cash-cutoff").slice(1);
    const bank = [214_600, 38_900];
    const ledger = [197_150, 31_480];
    expect(outstanding).toEqual([9_250 + 12_700 + 6_300 + 5_000, 2_640 + 3_115 + 1_865]);
    expect(adjustment).toEqual([5_050 - 150 - 2_300, -200]);
    for (const account of [0, 1]) {
      expect(adjusted[account]).toBe(bank[account] + transit[account] - outstanding[account]);
      expect(adjusted[account]).toBe(ledger[account] + adjustment[account]);
    }
  });

  it("misstatements: the effect of each on income", () => {
    const effects = numbers("aud-tbs-misstatement-effects").slice(1).flat();
    expect(effects).toEqual([
      27_000,
      -(18_000 - (18_000 * 3) / 12),
      -(120_000 - (120_000 / 5) * (6 / 12)),
      0,
      64_000 - 40_000,
    ]);
  });
});
