// America in Numbers — hand-in program for make.fun's best national statistics
// site bounty (Node 22, standard library only).
//
// The entry is the static site in app/: plain files a browser opens at
// app/index.html, every script, style and figure held in the repository, so it
// works with no network at all. This program copies app/ and screenshots/ into
// the output directory and writes dossier.json there with buildDossier from
// vendor/makefun-frontend.ts — the kit's library, left byte for byte as it
// came, because the scorer rebuilds the dossier with its own copy and compares
// the two. The refusal report below is the kit's standard block: it lists
// every reason buildDossier would refuse the entry, so a local run shows all
// of them at once instead of the first one only.
//
// Run it locally before submitting:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (MAKEFUN_OUTPUT_DIR stands in for the grader's /output.)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';
import { APP_PATH_MAX_BYTES, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this bounty, as the kit's gate.json states them.
const caps: DossierCaps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 };

function handIn() {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(repoDir, 'app'), join(outDir, 'app'), { recursive: true });
  if (existsSync(join(repoDir, 'screenshots'))) {
    mkdirSync(join(outDir, 'screenshots'), { recursive: true });
    cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  }
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  const shots = existsSync(join(outDir, 'screenshots')) ? readdirSync(join(outDir, 'screenshots')).length : 0;
  console.log(`america-in-numbers: handed in the site and ${shots} screenshots with dossier.json`);
}

try {
  handIn();
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(outDir, caps, err));
  process.exitCode = 1;
}
// ---- dossier refusals: this block is the same in every make.fun site kit's main.ts ----

/**
 * Every refusal buildDossier would make of `dir` under `caps`, one line each, where buildDossier itself stops at the
 * first: a cap (`dossier cap:`) with the path over it and what was measured, a count or bytes, or another rule a file
 * breaks (`dossier:`). It reads only directory listings and each screenshot's first 8 bytes.
 */
function dossierRefusals(dir: string, caps: DossierCaps): string[] {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const isDirectory = (path: string): boolean => {
    try {
      return lstatSync(path).isDirectory();
    } catch {
      return false;
    }
  };
  const listing = (path: string, shown: string) => {
    try {
      return readdirSync(path, { withFileTypes: true });
    } catch {
      found.push(`dossier: ${shown} cannot be read`);
      return [];
    }
  };

  // app/, walked as buildDossier walks it: every file, directory and link is an entry, and the files' sizes are summed.
  const appDir = join(dir, 'app');
  const maxEntries = caps.app_max_files ?? Infinity;
  const maxAppBytes = caps.app_max_bytes ?? Infinity;
  const maxPathBytes = caps.app_path_max_bytes ?? APP_PATH_MAX_BYTES;
  if (!isDirectory(appDir)) found.push('dossier: app/ is missing or not a directory (the site is a directory of static files, its index.html at its root)');
  else {
    const files: { path: string; bytes: number }[] = [];
    let entries = 0;
    const stack = [''];
    while (stack.length > 0) {
      const rel = stack.pop()!;
      for (const e of listing(rel === '' ? appDir : join(appDir, rel), rel === '' ? 'app/' : `app/${rel}/`)) {
        const path = rel === '' ? e.name : `${rel}/${e.name}`;
        const pathBytes = Buffer.byteLength(path);
        if (pathBytes > maxPathBytes) found.push(`dossier cap: app/${path} is a path of ${n(pathBytes)} bytes (max ${n(maxPathBytes)})`);
        entries++;
        const st = lstatSync(join(appDir, path));
        if (st.isDirectory()) stack.push(path);
        else if (st.isFile()) files.push({ path, bytes: st.size });
        else found.push(`dossier: app/${path} is a symbolic link or special file (app/ holds plain files and directories only)`);
      }
    }
    if (entries > maxEntries) found.push(`dossier cap: app/ has ${n(entries)} files and directories (max ${n(maxEntries)})`);
    const total = files.reduce((sum, f) => sum + f.bytes, 0);
    if (total > maxAppBytes) {
      const largest = [...files].sort((a, b) => b.bytes - a.bytes).slice(0, 3).map((f) => `app/${f.path} (${n(f.bytes)} bytes)`);
      found.push(`dossier cap: app/'s files come to ${n(total)} bytes (max ${n(maxAppBytes)}); the largest: ${largest.join(', ')}`);
    }
    const index = files.find((f) => f.path === 'index.html');
    if (index === undefined) found.push("dossier: app/index.html is missing (the page a browser opens, at app/'s root)");
    else if (index.bytes > INDEX_HTML_MAX_BYTES) found.push(`dossier cap: app/index.html is ${n(index.bytes)} bytes (max ${n(INDEX_HTML_MAX_BYTES)})`);
  }

  // screenshots/: its plain files whose names do not start with '.', in name order, as buildDossier reads them.
  const shotsDir = join(dir, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isDirectory(shotsDir)) found.push('dossier: screenshots/ is missing or not a directory (it holds your PNG or JPEG screenshots, the first by name the cover)');
  else {
    const shots = listing(shotsDir, 'screenshots/')
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image (the first by name is the cover)');
    if (shots.length > maxShots) found.push(`dossier cap: screenshots/ has ${n(shots.length)} files (max ${n(maxShots)}): ${shots.join(', ')}`);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const path = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) found.push(`dossier: screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters, not starting with . or -`);
      const bytes = lstatSync(path).size;
      if (bytes > maxShotBytes) found.push(`dossier cap: screenshots/${name} is ${n(bytes)} bytes (max ${n(maxShotBytes)})`);
      const head = Buffer.alloc(8);
      const fd = openSync(path, 'r');
      try {
        readSync(fd, head, 0, 8, 0);
      } finally {
        closeSync(fd);
      }
      if (!head.equals(png) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
        found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG (screenshots/ holds only the images: keep a file such as shots.json beside it)`);
      }
    }
  }
  return found;
}

/** What main.ts prints on stderr when buildDossier refuses: every refusal dossierRefusals finds, then buildDossier's own words. */
function refusalReport(dir: string, caps: DossierCaps, err: Error): string {
  let found: string[] = [];
  try {
    found = dossierRefusals(dir, caps);
  } catch {
    // A file that went away mid-walk: buildDossier's own words below still name what it refused.
  }
  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length === 1 ? '1 reason' : `${found.length} reasons`}):`,
    ...found.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}
