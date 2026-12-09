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

const urlPattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/;
const seen = new Set<string>();
for (let i = 0; i < posts.length; i++) {
  const entry = posts[i];
  if (typeof entry !== "string") {
    fail(`post ${i + 1} is not a string: ${JSON.stringify(entry)}`);
  }
  const match = urlPattern.exec(entry);
  if (!match) {
    fail(
      `post ${i + 1} is not a valid X post URL (expected https://x.com/<handle>/status/<digits>): ${JSON.stringify(entry)}`,
    );
  }
  const handle = match[1];
  const statusId = match[2];
  if (handle.length === 0) {
    fail(`post ${i + 1} has an empty handle: ${entry}`);
  }
  if (handle.length > 15) {
    fail(`post ${i + 1} has a handle longer than 15 characters: ${entry}`);
  }
  if (statusId.length < 10 || statusId.length > 20) {
    fail(
      `post ${i + 1} has a status id of implausible length (${statusId.length} digits, expected 10-20): ${entry}`,
    );
  }
  if (seen.has(entry)) {
    fail(`duplicate post URL: ${entry}`);
  }
  seen.add(entry);
  console.log(`accepted [${i + 1}/${posts.length}]: ${entry}`);
}

mkdirSync(outDir, { recursive: true });
const destPath = join(outDir, "POSTS.json");
writeFileSync(destPath, raw);

const copied = readFileSync(destPath);
if (!copied.equals(raw)) {
  fail("copied POSTS.json does not match the source byte-for-byte");
}

console.log(`copied ${posts.length} post URL(s) to ${destPath}`);
