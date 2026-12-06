// news-image-20261206: a one-page front page of Sunday 6 December 2026.
// The image ships in this repository as entry.png; the program copies it to
// the output directory and verifies the copy byte-for-byte with sha256.
// Node 22, standard library only, no network.
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = new URL('./entry.png', import.meta.url);

// Known-good hash of the entry.png committed in this repository
// (1024x1024, 131208 bytes). The output must match it exactly.
const EXPECTED_SHA256 = '50bcad1dc78ccf81e3f2a7099d29bcbe403e5a601c673a975d0c537f113c5c48';

function sha256Of(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex');
}

function publishEntryImage(sourceUrl, outputDir) {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, 'entry.png');
  copyFileSync(sourceUrl, target);
  const got = sha256Of(target);
  if (got !== EXPECTED_SHA256) {
    throw new Error(`entry.png sha256 mismatch: got ${got}, expected ${EXPECTED_SHA256}`);
  }
  const bytes = statSync(target).size;
  console.log(`wrote ${target} (${bytes} bytes, sha256 ${got})`);
}

publishEntryImage(sourcePath, outDir);
