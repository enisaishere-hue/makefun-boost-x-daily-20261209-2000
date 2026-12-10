// Boost entry carrier for the 2026-12-09 edition.
//
// The bounty scores four public quote posts on X, named in POSTS.json.
// This program's single job is to hand that file to the grader exactly
// as committed: read it from the bot folder, sanity-check its shape,
// then place an identical copy in the output folder.
//
// Deterministic by construction: no network calls, no clock reads, no
// random values, and the bytes written are the bytes read, so repeated
// runs produce identical output. Standard library only.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function fail(message: string): never {
  process.stderr.write(`boost carrier: ${message}\n`);
  process.exit(1);
}

const sourcePath = join(botDir, 'POSTS.json');

let payload: Buffer;
try {
  payload = readFileSync(sourcePath);
} catch (err) {
  fail(`could not open ${sourcePath} (${(err as Error).message})`);
}

let document: unknown;
try {
  document = JSON.parse(payload!.toString('utf8'));
} catch (err) {
  fail(`POSTS.json does not parse (${(err as Error).message})`);
}

const entries = (document as { posts?: unknown } | null)?.posts;
if (!Array.isArray(entries)) {
  fail('POSTS.json needs a top-level "posts" array');
}
if (entries.length === 0 || entries.length > 4) {
  fail(`expected 1 to 4 post addresses, found ${entries.length}`);
}

const addressShape = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+$/;
const unique = new Set<string>();
for (const entry of entries as unknown[]) {
  if (typeof entry !== 'string' || !addressShape.test(entry)) {
    fail(`entry is not an X status address: ${String(entry)}`);
  }
  if (unique.has(entry)) {
    fail(`entry listed twice: ${entry}`);
  }
  unique.add(entry);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POSTS.json'), payload!);
const handles = [...unique].map((address) => address.split('/')[3]);
process.stdout.write(
  `carried ${entries.length} post address(es) by @${handles[0]} to ${outDir}\n`,
);
