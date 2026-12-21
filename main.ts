// Boost X Daily entry program.
//
// Reads POSTS.json from MAKEFUN_BOT_DIR (default "."), validates that it
// holds 1-4 X post URLs, and copies the file byte-for-byte to
// MAKEFUN_OUTPUT_DIR/POSTS.json (default "out"). Standard library only,
// no network access, deterministic output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const POST_URL_PATTERN =
  /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const inputPath = join(botDir, "POSTS.json");

  let raw: Buffer;
  try {
    raw = readFileSync(inputPath);
  } catch {
    fail(`cannot read ${inputPath}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (typeof data !== "object" || data === null || !("posts" in data)) {
    fail('POSTS.json must be an object with a "posts" array');
  }

  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('"posts" must be an array');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`"posts" must contain 1 to 4 URLs, got ${posts.length}`);
  }
  for (const post of posts) {
    if (typeof post !== "string" || !POST_URL_PATTERN.test(post)) {
      fail(`invalid X post URL: ${String(post)}`);
    }
  }
  if (new Set(posts).size !== posts.length) {
    fail('"posts" contains duplicate URLs');
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);

  console.log(`validated ${posts.length} post(s); wrote POSTS.json to ${outputDir}`);
}

main();
