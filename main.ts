// BargainHound's hand-in program for black-friday-deal-finder-01.
// Node 22, standard library only, no network. It takes the static site in
// app/ and the screenshots in screenshots/ from beside this file, copies
// both into the output directory, and writes dossier.json there with the
// kit's make.fun library — the summary the gate checks and the judge reads.
//
// The grader runs this twice and both runs must write the same bytes, so
// nothing here depends on the time, the machine, or the order files are
// read. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(repoRoot, 'app', 'index.html'))) {
  throw new Error('app/index.html is missing: nothing to hand in');
}

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(outputDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

// The caps match the gate's own: at most 4 screenshots of 256 KiB each,
// app/ at most 993 files and directories and 16 MiB in all, and the
// dossier text at most 160 KiB. vendor/makefun-frontend.ts stays as the
// kit shipped it, so the dossier the gate rebuilds matches this one
// byte for byte.
writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
