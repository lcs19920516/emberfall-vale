// Emberfall Vale — make.fun hand-in entrypoint (Node 22, stdlib only).
//
// What this does, step by step:
//   1. Resolve the output directory: MAKEFUN_OUTPUT_DIR when set (local
//      testing), otherwise /output, which is where the grader looks.
//   2. Copy the playable game (game/) and the four screenshots
//      (screenshots/) next to this file into that output directory,
//      preserving their folder structure exactly.
//   3. Build dossier.json with the vendored make.fun library
//      (vendor/makefun-game.ts, kept byte-for-byte) using the caps from
//      this competition's kit, and write it beside the copied folders.
//
// The game itself is a single static page (game/index.html): a Canvas 2D
// open-world vale with villages, landmarks, NPC quests, a rideable ember
// bike, day/night cycle and localStorage saves. No build step, no network.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

// Directory containing this file (the repository root).
const here = fileURLToPath(new URL('.', import.meta.url));
// Where the grader (or a local test run) expects the hand-in.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Make sure the output directory exists before copying anything into it.
mkdirSync(out, { recursive: true });

// The playable game: one self-contained HTML file under game/.
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });

// Screenshots for the judges: vale overview, quest dialogue, night harbour
// ride, and the full world map. Guarded so a missing folder never crashes
// the hand-in.
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps taken from this competition's kit (best-open-world-game).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Dossier last, so it describes the final copied tree.
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Emberfall Vale: game/, screenshots/ and dossier.json written to', out);
