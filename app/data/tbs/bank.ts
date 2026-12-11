import type { TbsQuestion } from "~/exam/simulation/types";
import type { SectionCode } from "../bank";

/**
 * The bank of task-based simulations: app/data/tbs/<section>/*.ts, each file
 * exporting `simulations`. Found at build time, so a new file needs no change
 * here. Simulations are numbered by section, TBS-FAR-00001 and so on, and
 * listed in that order.
 */
const modules = import.meta.glob<{ simulations: TbsQuestion[] }>("./*/*.ts", { eager: true });

export const TBS_ID = /^TBS-(AUD|FAR|REG|BAR|ISC|TCP)-\d{5}$/;

/** The section a simulation was written for, from its id. */
export function simulationSection(id: string): SectionCode {
  return id.split("-")[1] as SectionCode;
}

/** Every simulation in the bank, in order of id. */
export const simulations: TbsQuestion[] = Object.entries(modules)
  .filter(([path]) => !path.endsWith(".test.ts"))
  .flatMap(([, module]) => module.simulations ?? [])
  .sort((a, b) => a.id.localeCompare(b.id));

/** The bank's simulations for one section, in order of id. */
export function sectionSimulations(section: SectionCode): TbsQuestion[] {
  return simulations.filter((s) => simulationSection(s.id) === section);
}
