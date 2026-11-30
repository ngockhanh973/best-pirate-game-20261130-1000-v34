// TIDEDUSK entry program (Node 22, standard library only).
// Hands the game in: copies game/ and screenshots/ beside this file into the
// output directory and writes /output/dossier.json with the kit library.
// Run locally as: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import {
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The gate's own caps: text_max_bytes shapes the dossier; the rest refuse an
// entry the scorer would refuse, so this program fails in the same places.
const dossierCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, dossierCaps));
  const shotNames = ['screenshots/1-sail.jpg', 'screenshots/2-port.jpg', 'screenshots/3-battle.jpg', 'screenshots/4-tally.jpg'];
  const shotSizes = shotNames.map((name) => {
    const path = join(outputDir, name);
    return `${name} ${countWithCommas(existsSync(path) ? lstatSync(path).size : -1)} B`;
  });
  console.log(`main.ts: dossier.json written (${countWithCommas(lstatSync(join(outputDir, 'dossier.json')).size)} B); ${shotSizes.join(', ')}`);
} catch (refusal) {
  if (!(refusal instanceof DossierError)) throw refusal;
  console.error(refusalReport(outputDir, dossierCaps, refusal));
  process.exitCode = 1;
}

// ---- refusal reporting (every refusal, not just the first) ----

function countWithCommas(value: number): string {
  return value.toLocaleString('en-US');
}

function isPlainDirectory(path: string): boolean {
  try {
    return lstatSync(path).isDirectory();
  } catch {
    return false;
  }
}

function readDirOrNote(path: string, shown: string, found: string[]): unknown[] {
  try {
    return readdirSync(path, { withFileTypes: true });
  } catch {
    found.push(`dossier: ${shown} cannot be read`);
    return [];
  }
}

function collectRefusals(dir: string, caps: DossierCaps): string[] {
  const found: string[] = [];
  const gameDir = join(dir, 'game');
  if (!isPlainDirectory(gameDir)) {
    found.push('dossier: game/ is missing or not a directory (static files, index.html at its root)');
  } else {
    const files: { path: string; bytes: number }[] = [];
    const dirs: string[] = [];
    const longPaths: string[] = [];
    let entries = 0;
    const stack: string[] = [''];
    while (stack.length > 0) {
      const rel = stack.pop()!;
      const shown = rel === '' ? 'game/' : `game/${rel}/`;
      for (const entry of readDirOrNote(rel === '' ? gameDir : join(gameDir, rel), shown, found)) {
        const typed = entry as { name: string; isDirectory(): boolean; isFile(): boolean };
        const path = rel === '' ? typed.name : `${rel}/${typed.name}`;
        if (Buffer.byteLength(path) > 1000) {
          longPaths.push(`dossier cap: game/${path} is a path over 1000 bytes`);
        }
        entries++;
        const full = join(gameDir, path);
        const stat = lstatSync(full);
        if (stat.isDirectory()) {
          dirs.push(path);
          stack.push(path);
        } else if (stat.isFile()) {
          files.push({ path, bytes: stat.size });
        } else {
          found.push(`dossier: game/${path} is a symbolic link or special file`);
        }
      }
    }
    found.push(...longPaths.slice(0, 5));
    if (entries > 993) found.push(`dossier cap: game/ has ${countWithCommas(entries)} files and directories (max 993)`);
    const totalBytes = files.reduce((sum, file) => sum + file.bytes, 0);
    if (totalBytes > 50331648) found.push(`dossier cap: game/ files come to ${countWithCommas(totalBytes)} bytes (max 50,331,648)`);
    const index = files.find((file) => file.path === 'index.html');
    if (dirs.includes('index.html')) found.push('dossier: game/index.html is a directory, not the page');
    else if (index === undefined) found.push('dossier: game/index.html is missing');
    else if (index.bytes > INDEX_HTML_MAX_BYTES) found.push(`dossier cap: game/index.html is ${countWithCommas(index.bytes)} bytes (max ${countWithCommas(INDEX_HTML_MAX_BYTES)})`);
  }
  const shotsDir = join(dir, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isPlainDirectory(shotsDir)) {
    found.push('dossier: screenshots/ is missing or not a directory');
  } else {
    const shots = (readDirOrNote(shotsDir, 'screenshots/', found) as { name: string; isFile(): boolean }[])
      .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
      .map((entry) => entry.name)
      .sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
    if (shots.length > maxShots) found.push(`dossier cap: screenshots/ has ${shots.length} files (max ${maxShots})`);
    const pngHead = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const path = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
        found.push(`dossier: screenshots/${name}: bad name (letters, digits and . _ -, 1 to 128 characters)`);
      }
      if (lstatSync(path).size > maxShotBytes) {
        found.push(`dossier cap: screenshots/${name} is over ${countWithCommas(maxShotBytes)} bytes`);
      }
      const head = Buffer.alloc(8);
      const fd = openSync(path, 'r');
      try {
        readSync(fd, head, 0, 8, 0);
      } finally {
        closeSync(fd);
      }
      if (!head.equals(pngHead) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
        found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG`);
      }
    }
  }
  return found;
}

function refusalReport(dir: string, caps: DossierCaps, err: Error): string {
  let found: string[] = [];
  try {
    found = collectRefusals(dir, caps);
  } catch {
    // A file that went away mid-walk: the library's own words below still apply.
  }
  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  const head = `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length} reason${found.length === 1 ? '' : 's'}):`;
  return [head, ...found.map((line) => `  ${line}`), `(buildDossier stopped at the first it met: ${err.message})`].join('\n');
}
