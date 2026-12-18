import { describe, expect, it } from "vitest";

import { formatNumber, parseEntry, storeNumber } from "~/exam/simulation/format";
import { reviewSegments, scoreSimulation } from "~/exam/simulation/responses";
import { parseRichText } from "~/exam/simulation/richtext";
import type { TbsQuestion } from "~/exam/simulation/types";
import type { Bank } from "../bank";
import { BLUEPRINT_SKILLS, SKILL_EXCEPTIONS, SKILL_MARKS } from "./blueprint-skills";
import { BANNED_CHARACTERS, perfectResponses, strings } from "./check";

/**
 * Checks the bank of task-based simulations, one file at a time, so that a
 * file being written cannot break the checks of the others. Set TBS_FILE to
 * a file's path (TBS_FILE=app/data/tbs/far/far-01.ts) to check only that
 * file, or run `npm run check-tbs -- <file>`, which also type-checks it.
 */
declare const process: { env: Record<string, string | undefined> };

const loaders = import.meta.glob<{ simulations: TbsQuestion[] }>("./*/*.ts");
const banks = import.meta.glob<{ bank: Bank }>("../*/index.ts");

const only = process.env.TBS_FILE?.replace(/^.*app\/data\/tbs\//, "./");
const files = Object.entries(loaders).filter(
  ([path]) => !path.endsWith(".test.ts") && (!only || path === only),
);

const BLUEPRINT = /^(I|II|III|IV|V)(-[A-K](-\d{1,2})?)?$/;
const SKILLS = ["Application", "Analysis", "Evaluation"];

/** Fewer scored responses than this is not much of a task. */
const MIN_RESPONSES = 4;

describe.each(files)("simulations in %s", (path, load) => {
  const folder = path.split("/")[1];
  const section = folder.toUpperCase();

  it("are well formed", async () => {
    const { simulations } = await load();
    expect(Array.isArray(simulations), `${path} exports no simulations`).toBe(true);
    expect(simulations.length).toBeGreaterThan(0);
    const { bank } = await banks[`../${folder}/index.ts`]();
    const areas = bank.areas.map((area) => area.code);

    for (const s of simulations) {
      const where = s.id;
      expect(s.kind, where).toBe("tbs");
      expect(s.id, where).toMatch(new RegExp(`^TBS-${section}-\\d{5}$`));
      expect(s.title?.trim(), `${where}: title`).toBeTruthy();
      expect(s.blueprint, `${where}: blueprint`).toMatch(BLUEPRINT);
      expect(areas, `${where}: blueprint area`).toContain(s.blueprint!.split("-")[0]);
      expect(SKILLS, `${where}: skill`).toContain(s.skill);
      expect(s.reference, `${where}: reference`).toMatch(new RegExp(`^/${folder}(/[a-z0-9-]+)+$`));

      expect(s.exhibits.length, `${where}: exhibits`).toBeGreaterThan(0);
      const exhibits = s.exhibits.map((e) => e.id);
      expect(new Set(exhibits).size, `${where}: repeated exhibit id`).toBe(exhibits.length);
      const areaIds = s.body.flatMap((b) => ("id" in b ? [b.id] : []));
      expect(new Set(areaIds).size, `${where}: repeated response area id`).toBe(areaIds.length);
      expect(s.body[0]?.kind, `${where}: the task opens with prose`).toBe("p");

      for (const text of strings(s)) {
        expect(text, `${where}: a character this project avoids`).not.toMatch(BANNED_CHARACTERS);
      }
    }
  });

  it("can each be answered in full, and ask for enough responses", async () => {
    const { simulations } = await load();
    for (const s of simulations) {
      const empty = scoreSimulation(s, {});
      expect(empty.total, `${s.id}: scored responses`).toBeGreaterThanOrEqual(MIN_RESPONSES);
      const score = scoreSimulation(s, perfectResponses(s));
      expect(score.correct, `${s.id}: a perfect response scores in full`).toBe(score.total);
    }
  });

  it("key every option and revision to a choice that exists, among distinct choices", async () => {
    const { simulations } = await load();
    for (const s of simulations) {
      for (const block of s.body) {
        if (block.kind === "grid") {
          for (const cell of block.rows.flat()) {
            if (cell.kind !== "options") continue;
            expect(cell.options.length, `${s.id}: options`).toBeGreaterThanOrEqual(2);
            expect(new Set(cell.options).size, `${s.id}: repeated option`).toBe(cell.options.length);
            expect(cell.options[cell.answer], `${s.id}: keyed option`).toBeDefined();
          }
        } else if (block.kind === "review") {
          for (const segment of reviewSegments(block)) {
            const where = `${s.id} segment ${segment.id}`;
            expect(segment.alternatives.length, where).toBeGreaterThanOrEqual(2);
            expect(new Set(segment.alternatives).size, where).toBe(segment.alternatives.length);
            expect(segment.alternatives, `${where}: an alternative repeats the original`).not.toContain(
              segment.original,
            );
            if (typeof segment.answer === "number") {
              expect(segment.alternatives[segment.answer], where).toBeDefined();
            }
          }
        }
      }
    }
  });

  it("key only amounts a candidate can type into the cell", async () => {
    // The perfect responses above store each key as it is; a candidate's
    // entry goes through parseEntry, which rounds to the cell's decimals and
    // keeps nine digits. A key it cannot produce could never be scored right.
    const typable = (where: string, value: number, format?: Parameters<typeof parseEntry>[1]) => {
      for (const typed of [formatNumber(value, format), String(value)]) {
        const entered = parseEntry(typed, format);
        expect(entered === null ? null : storeNumber(entered), `${where}: typing "${typed}"`).toBe(
          storeNumber(value),
        );
      }
    };
    const { simulations } = await load();
    for (const s of simulations) {
      for (const block of s.body) {
        if (block.kind === "grid") {
          block.rows.forEach((cells, row) =>
            cells.forEach((cell, column) => {
              if (cell.kind !== "number") return;
              const where = `${s.id} grid ${block.id} row ${row + 1} column ${column + 1}`;
              typable(where, cell.answer, cell.format);
            }),
          );
        } else if (block.kind === "journal" && block.answer !== "none") {
          // Journal amounts are whole numbers, as JournalEntry.tsx reads them.
          block.answer.forEach((line, i) => {
            const where = `${s.id} journal ${block.id} line ${i + 1}`;
            typable(where, (line.debit ?? line.credit)!, { style: "number" });
          });
        }
      }
    }
  });

  it("give every row of a table as many cells as it has columns", async () => {
    const { simulations } = await load();
    for (const s of simulations) {
      for (const block of s.body) {
        if (block.kind !== "grid") continue;
        for (const row of block.rows) expect(row, `${s.id} grid ${block.id}`).toHaveLength(block.widths.length);
      }
      for (const exhibit of s.exhibits) {
        for (const block of exhibit.blocks) {
          if (block.kind !== "table") continue;
          const columns = block.rows[0].length;
          for (const row of [...(block.head ?? []), ...block.rows]) {
            expect(row, `${s.id} exhibit ${exhibit.id}`).toHaveLength(columns);
          }
          if (block.widths) expect(block.widths, `${s.id} exhibit ${exhibit.id}`).toHaveLength(columns);
        }
      }
    }
  });

  it("prepare journal entries that balance, from accounts on the list, within the lines given", async () => {
    const { simulations } = await load();
    for (const s of simulations) {
      for (const block of s.body) {
        if (block.kind !== "journal") continue;
        const where = `${s.id} journal ${block.id}`;
        expect(new Set(block.accounts).size, `${where}: repeated account`).toBe(block.accounts.length);
        if (block.answer === "none") continue;
        expect(block.answer.length, where).toBeLessThanOrEqual(block.lines);
        let debits = 0;
        let credits = 0;
        for (const line of block.answer) {
          expect(block.accounts, where).toContain(line.account);
          expect((line.debit === undefined) !== (line.credit === undefined), where).toBe(true);
          expect((line.debit ?? line.credit)!, `${where}: amounts are positive`).toBeGreaterThan(0);
          debits += line.debit ?? 0;
          credits += line.credit ?? 0;
        }
        expect(Math.round(debits * 100), `${where}: debits equal credits`).toBe(Math.round(credits * 100));
      }
    }
  });

  it("explain every answer", async () => {
    const { simulations } = await load();
    for (const s of simulations) {
      for (const block of s.body) {
        if (block.kind === "grid") {
          for (const cell of block.rows.flat()) {
            if (cell.kind === "options" || cell.kind === "number") {
              expect(cell.why.trim().length, `${s.id} grid ${block.id}`).toBeGreaterThan(20);
            }
          }
        } else if (block.kind === "review") {
          for (const segment of reviewSegments(block)) {
            expect(segment.why.trim().length, `${s.id} segment ${segment.id}`).toBeGreaterThan(20);
          }
        } else if (block.kind === "journal") {
          expect(block.why.length, `${s.id} journal ${block.id}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("name a Blueprint topic that lists the simulation's skill", async () => {
    const { simulations } = await load();
    const topics = BLUEPRINT_SKILLS[section];
    expect(topics, `no Blueprint skills for ${section}`).toBeDefined();
    for (const s of simulations) {
      const code = s.blueprint!;
      const listed = topics[code];
      if (listed === undefined) {
        const under = Object.keys(topics).filter((c) => c.startsWith(`${code}-`));
        const problem = under.length
          ? `${code} is a group; the Blueprint lists its tasks under ${under.join(", ")}`
          : `the ${section} Blueprint has no ${code}`;
        expect.fail(`${s.id}: ${problem}`);
      }
      const exception = SKILL_EXCEPTIONS[s.id];
      if (exception?.blueprint === code && exception.skill === s.skill) continue;
      expect(
        listed.split(" "),
        `${s.id}: the Blueprint lists ${listed} for ${code}, not ${SKILL_MARKS[s.skill!]} (${s.skill})`,
      ).toContain(SKILL_MARKS[s.skill!]);
    }
  });

  it("leave no emphasis marker unclosed", async () => {
    const { simulations } = await load();
    const stray = (text: string) => parseRichText(text).some((run) => /\*\*|__/.test(run.text));
    for (const s of simulations) {
      const texts: string[] = [];
      for (const block of [...s.body, ...s.exhibits.flatMap((e) => e.blocks)]) {
        if (block.kind === "p") texts.push(block.text);
        if (block.kind === "ul" || block.kind === "ol") texts.push(...block.items);
        if (block.kind === "table") texts.push(...[...(block.head ?? []), ...block.rows].flat());
        if (block.kind === "grid") {
          for (const cell of block.rows.flat()) if ("text" in cell) texts.push(cell.text);
        }
      }
      for (const text of texts) expect(stray(text), `${s.id}: ${text.slice(0, 60)}`).toBe(false);
    }
  });
});

describe("the bank of simulations", () => {
  it("gives every simulation an id of its own", async () => {
    const ids: string[] = [];
    for (const [, load] of files) {
      const { simulations } = await load();
      ids.push(...simulations.map((s) => s.id));
    }
    const repeated = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(repeated).toEqual([]);
  });

  it.runIf(!only)("grants skill exceptions only to simulations that still need them", async () => {
    const byId = new Map<string, TbsQuestion>();
    for (const [, load] of files) {
      for (const s of (await load()).simulations) byId.set(s.id, s);
    }
    for (const [id, exception] of Object.entries(SKILL_EXCEPTIONS)) {
      const s = byId.get(id);
      expect(s, `${id}: no such simulation`).toBeDefined();
      expect([s!.blueprint, s!.skill], `${id}: the exception was granted for another code or skill`).toEqual([
        exception.blueprint,
        exception.skill,
      ]);
      const section = id.split("-")[1];
      const listed = BLUEPRINT_SKILLS[section][exception.blueprint]?.split(" ") ?? [];
      expect(listed, `${id}: ${exception.blueprint} lists ${exception.skill}, so needs no exception`).not.toContain(
        SKILL_MARKS[exception.skill],
      );
    }
  });
});
