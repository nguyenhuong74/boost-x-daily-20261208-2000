import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const sourcePath = join(botDir, "POSTS.json");
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object with a "posts" field');
}

const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must contain 1 to 4 entries, got ${posts.length}`);
}

const urlPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== "string" || !urlPattern.test(entry)) {
    fail(`invalid post URL: ${JSON.stringify(entry)}`);
  }
  if (seen.has(entry)) {
    fail(`duplicate post URL: ${entry}`);
  }
  seen.add(entry);
}

mkdirSync(outDir, { recursive: true });
const destPath = join(outDir, "POSTS.json");
writeFileSync(destPath, raw);

const copied = readFileSync(destPath);
if (!copied.equals(raw)) {
  fail("copied POSTS.json does not match the source byte-for-byte");
}

console.log(`copied ${posts.length} post URL(s) to ${destPath}`);
