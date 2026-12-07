// The Lighthouse Keeper's Last Night — make.fun hand-in script.
//
// Copies the playable game and its screenshots into the output
// directory and writes dossier.json there via the kit's buildDossier.
// Run:  MAKEFUN_OUTPUT_DIR=out node main.ts   (default output: /output)

import { buildDossier } from "./vendor/makefun-game.ts";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// The gate's limits for this bounty: game files, screenshots and the
// dossier text cap that buildDossier applies while writing the dossier.
const caps = {
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
  index_html_max_bytes: 1048576,
  screenshots: {
    min: 3,
    max: 4,
    max_bytes: 262144,
    max_long_side: 1280,
    min_short_side: 480,
  },
  dossier_max_bytes: 1572864,
  text_max_bytes: 163840,
};

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(join(root, "game"), join(outDir, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });

const dossier = await buildDossier(outDir, caps);
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`Wrote ${outDir}`);
