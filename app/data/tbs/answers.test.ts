import { describe, expect, it } from "vitest";

import type { TbsQuestion } from "~/exam/simulation/types";
import { BANNED_CHARACTERS, simulationHash } from "./check";
import { TBS_PRESETS } from "./presets";

/**
 * Checks Ask AI's saved answers to the suggested questions about each
 * simulation in the bank (ask-ai-answers/README.md). Every simulation needs
 * an answer to every preset, written for its current content: the file's
 * hash must match the simulation's. After checking that an edited
 * simulation's answers still fit it, record its new hash with
 * `npm run check-tbs-answers -- <file>` (scripts/record-tbs-hashes.mjs).
 * TBS_FILE limits the run to one file of simulations, as in tbs.test.ts.
 */
declare const process: { env: Record<string, string | undefined> };

interface SavedAnswer {
  id: string;
  preset: string;
  text: string;
  followups: string[];
  model: string;
  written: string;
}

interface SavedAnswers {
  question: string;
  hash: string;
  answers: SavedAnswer[];
  versions: Record<string, number>;
}

const loaders = import.meta.glob<{ simulations: TbsQuestion[] }>("./*/*.ts");
const only = process.env.TBS_FILE?.replace(/^.*app\/data\/tbs\//, "./");
const files = Object.entries(loaders).filter(
  ([path]) => !path.endsWith(".test.ts") && (!only || path === only),
);
const saved = import.meta.glob<SavedAnswers>("/ask-ai-answers/*/*.json", {
  import: "default",
});
const answersFile = (id: string) => `/ask-ai-answers/${id.split("-")[1].toLowerCase()}/${id}.json`;

describe.each(files)("Ask AI's answers for %s", (_, load) => {
  it("answer every suggested question about each simulation", async () => {
    const { simulations } = await load();
    for (const simulation of simulations) {
      const where = simulation.id;
      const loadAnswers = saved[answersFile(simulation.id)];
      expect(loadAnswers, `${where}: no answers file`).toBeDefined();
      const file = await loadAnswers();

      expect(file.question, where).toBe(simulation.id);
      expect(file.hash, `${where}: answers written for another version of the task`).toBe(
        simulationHash(simulation),
      );

      expect(file.answers.map((a) => a.preset), `${where}: presets`).toEqual(
        TBS_PRESETS.map((p) => p.id),
      );
      for (const answer of file.answers) {
        const name = `${where} ${answer.preset}`;
        const version = file.versions[`${simulation.id}.${answer.preset}`];
        expect(version, `${name}: version`).toBeGreaterThanOrEqual(1);
        expect(answer.id, name).toBe(`${simulation.id}.${answer.preset}.v${version}`);
        expect(answer.text.trim().length, `${name}: text`).toBeGreaterThan(300);
        expect(answer.followups, `${name}: follow-ups`).toHaveLength(3);
        for (const followup of answer.followups) {
          expect(followup, `${name}: follow-up`).toMatch(/^\S.{8,118}\?$/);
        }
        expect(answer.model.trim(), `${name}: model`).toBeTruthy();
        expect(answer.written, `${name}: date`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        for (const text of [answer.text, ...answer.followups]) {
          expect(text, `${name}: a character this project avoids`).not.toMatch(BANNED_CHARACTERS);
        }
      }
    }
  });
});
