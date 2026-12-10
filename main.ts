// Entry program for boost-x-daily-20261209-2000, the make.fun bounty that
// rewards boosting make.fun's newest posts on X.
//
// The scored artefact is the set of public X posts listed in POSTS.json:
// four quote posts from one account, each answering a different recent
// @makefunai post, each carrying make.fun or @makefunai plus the play code
// makefun-spoon-canoe-garland, and each answered post liked by that account.
// This program only has to deliver that list to the grader unchanged.
//
// Behaviour:
//   1. Locate POSTS.json in the bot directory (MAKEFUN_BOT_DIR, default /bot).
//   2. Parse it and confirm it holds a "posts" array of 1 to 4 strings.
//   3. Confirm every string is an x.com status address.
//   4. Write the original bytes to POSTS.json in the output directory
//      (MAKEFUN_OUTPUT_DIR, default /output) and exit 0.
//
// The output directory is created if missing and is never deleted, renamed
// or re-permissioned. Writing the source bytes verbatim keeps two runs
// byte-identical. No network, no clock, no randomness, no dependencies:
// Node's standard library is enough.
//
// Local trial:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDirectory = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourceFile = join(botDirectory, 'POSTS.json');
const targetFile = join(outputDirectory, 'POSTS.json');

function stop(reason: string): never {
  console.error(`boost-x entry: ${reason}`);
  process.exit(1);
}

let rawBytes: Buffer;
try {
  rawBytes = readFileSync(sourceFile);
} catch (error) {
  stop(`cannot read ${sourceFile}: ${(error as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(rawBytes!.toString('utf8'));
} catch (error) {
  stop(`POSTS.json is not valid JSON: ${(error as Error).message}`);
}

const posts = (parsed as { posts?: unknown } | null)?.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  stop('POSTS.json must contain a "posts" array with between 1 and 4 entries');
}

const statusPattern = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
const seen = new Set<string>();
for (const post of posts as unknown[]) {
  if (typeof post !== 'string' || !statusPattern.test(post)) {
    stop(`not an X status address: ${String(post)}`);
  }
  if (seen.has(post)) {
    stop(`duplicate post address: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(targetFile, rawBytes!);
