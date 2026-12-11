// Records each simulation's current hash in its Ask AI answers file
// (ask-ai-answers/<section>/<id>.json). Run it once the answers have been
// read against the simulation as it stands, through
// `npm run check-tbs-answers -- <file>`, which then checks them.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createJiti } from "jiti";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const jiti = createJiti(import.meta.url, { alias: { "~": resolve(root, "app") } });

const file = process.argv[2];
if (!file) {
  console.error("Give the path of a simulation file, such as app/data/tbs/far/far-01.ts");
  process.exit(1);
}
const { simulations } = await jiti.import(resolve(root, file));
const { simulationHash } = await jiti.import(resolve(root, "app/data/tbs/check.ts"));

for (const simulation of simulations) {
  const path = resolve(root, "ask-ai-answers", simulation.id.split("-")[1].toLowerCase(), `${simulation.id}.json`);
  if (!existsSync(path)) {
    console.log(`${simulation.id}: no answers file yet`);
    continue;
  }
  const saved = JSON.parse(readFileSync(path, "utf8"));
  const hash = simulationHash(simulation);
  if (saved.hash === hash) continue;
  saved.hash = hash;
  writeFileSync(path, `${JSON.stringify(saved, null, 2)}\n`);
  console.log(`${simulation.id}: recorded hash ${hash}`);
}
