import { describe, expect, it } from "vitest";

import type { SkillLevel } from "~/exam/types";
import type { Bank } from "./bank";

/**
 * Checks every question bank in app/data/<section>/index.ts. Set BANK to a
 * section code (BANK=far npm test) to check one bank without loading the rest.
 */
declare const process: { env: Record<string, string | undefined> };

const loaders = import.meta.glob<{ bank: Bank }>("./*/index.ts");
const only = process.env.BANK?.toLowerCase();
const selected = Object.entries(loaders).filter(
  ([path]) => !only || path === `./${only}/index.ts`,
);

const SKILLS: SkillLevel[] = [
  "Remembering and Understanding",
  "Application",
  "Analysis",
  "Evaluation",
];
const LETTERS = ["A", "B", "C", "D"];
const BLUEPRINT = /^(I|II|III|IV|V|VI)(-[A-K](-\d{1,2})?)?$/;

describe.each(selected)("question bank %s", (path, load) => {
  it("is well formed", async () => {
    const { bank } = await load();
    const folder = path.split("/")[1];
    expect(bank.section.toLowerCase()).toBe(folder);

    const questions = bank.areas.flatMap((area) => area.questions);
    const ids = new Set<string>();
    for (const area of bank.areas) {
      for (const q of area.questions) {
        const where = `${q.id} (${bank.section} area ${area.code})`;
        expect(q.id, where).toMatch(new RegExp(`^${folder}-[a-z0-9]+(-[a-z0-9]+)*$`));
        expect(ids.has(q.id), `${where}: duplicate id`).toBe(false);
        ids.add(q.id);

        expect(q.blueprint, where).toMatch(BLUEPRINT);
        expect(q.blueprint?.split("-")[0], `${where}: blueprint is in another area`).toBe(area.code);
        expect(SKILLS, `${where}: skill`).toContain(q.skill);
        expect(q.reference, `${where}: reference`).toMatch(new RegExp(`^/${folder}(/[a-z0-9-]+)+$`));

        expect(q.stem.length, `${where}: stem`).toBeGreaterThan(0);
        for (const block of q.stem) {
          if (block.kind === "p") expect(block.text.trim().length, where).toBeGreaterThan(0);
          if (block.kind === "ul") expect(block.items.length, where).toBeGreaterThan(0);
          if (block.kind === "table") expect(block.rows.length, where).toBeGreaterThan(0);
        }

        expect(q.choices.map((c) => c.id), `${where}: choices`).toEqual(LETTERS);
        const texts = q.choices.map((c) => c.text.trim().toLowerCase());
        expect(new Set(texts).size, `${where}: repeated choice`).toBe(4);
        for (const text of texts) {
          expect(text.length, where).toBeGreaterThan(0);
          expect(text, where).not.toMatch(/^(all|none|both) of the (above|following)/);
        }
        expect(LETTERS, `${where}: answer`).toContain(q.answer);
        expect(q.explanation.length, `${where}: explanation`).toBeGreaterThan(80);
      }
    }

    // Each area's share of the bank sits inside the blueprint's range.
    for (const area of bank.areas) {
      const share = (100 * area.questions.length) / questions.length;
      const [min, max] = area.weight;
      expect(share, `${bank.section} area ${area.code} share`).toBeGreaterThanOrEqual(min);
      expect(share, `${bank.section} area ${area.code} share`).toBeLessThanOrEqual(max);
    }

    // Correct answers are spread over A to D.
    for (const letter of LETTERS) {
      const share = questions.filter((q) => q.answer === letter).length / questions.length;
      expect(share, `${bank.section}: share of answers that are ${letter}`).toBeGreaterThanOrEqual(0.18);
      expect(share, `${bank.section}: share of answers that are ${letter}`).toBeLessThanOrEqual(0.32);
    }

    // The correct choice is not habitually the longest one.
    const longest = questions.filter((q) => {
      const key = q.choices.find((c) => c.id === q.answer)!.text.length;
      return q.choices.every((c) => c.id === q.answer || c.text.length < key);
    }).length;
    expect(longest / questions.length, `${bank.section}: key is the longest choice`).toBeLessThanOrEqual(0.4);
  });
});

it.runIf(!only)("uses each question id once across all banks", async () => {
  const banks = await Promise.all(Object.values(loaders).map((load) => load()));
  const ids = banks.flatMap(({ bank }) => bank.areas.flatMap((a) => a.questions.map((q) => q.id)));
  expect(ids.length).toBe(new Set(ids).size);
});
