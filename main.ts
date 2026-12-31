// Boost X daily entry for 1 January 2027 (boost-x-daily-20261231-2000).
// Reads the post list beside this file and copies it to the output folder
// the grader provides, failing loudly when the list is missing or empty.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const here = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const posts: unknown = JSON.parse(raw);
if (!Array.isArray(posts) || posts.length === 0) {
  throw new Error("POSTS.json must hold at least one post address");
}
for (const post of posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify(posts, null, 2) + "\n");
console.log(`entry ready: ${posts.length} post(s) handed in`);
