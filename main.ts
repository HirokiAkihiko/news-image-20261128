// news-image-20261128 — entry program (Node 22, standard library only).
//
// The image is entry.png beside this file: a one-page newspaper front
// page summing up Saturday 28 November 2026. Lead story: the blast beside
// a middle school in Kunar, Afghanistan. Also in the page: Taiwan's local
// elections, Labor losing Victoria after 12 years, Russia's record drone
// claim and Kyiv's Black Sea ceasefire offer, plus Myanmar, Gaza, Spain
// and Germany. The program copies that image to the grader's output
// folder, so both runs write exactly the same bytes.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader sets /output itself; MAKEFUN_OUTPUT_DIR only stands in
// for it outside the container.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`entry.png is missing next to main.ts (${here})`);
  process.exit(1);
}

// A PNG starts with its 8-byte signature; refuse to hand the gate
// anything else, so a broken build fails loudly here instead of
// silently shipping a bad file.
const head = readFileSync(source).subarray(0, 8);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((byte, i) => head[i] === byte)) {
  console.error("entry.png is not a PNG (bad magic bytes)");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const bytes = statSync(target).size;
console.log(`copied entry.png (${bytes} bytes) to ${target}`);
if (bytes > 1048576) {
  console.error("entry.png is over the 1 MiB gate limit");
  process.exit(1);
}
