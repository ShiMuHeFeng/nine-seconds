// Nine seconds before the deadline — entry program (Node 22, standard library only).
// The entry is the X post itself; this program only hands the grader the post's
// address by copying POST.json from the repository into the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const postPath = join(repoRoot, "POST.json");
const postText = readFileSync(postPath, "utf8");
const post = JSON.parse(postText) as { url?: unknown };
const url = typeof post.url === "string" ? post.url : "";
const statusId = url.match(/^https:\/\/(?:x\.com|twitter\.com)\/[^/]+\/status\/(\d+)\/?$/)?.[1];
if (!statusId) {
  throw new Error("POST.json must name an X post URL with a numeric status id");
}

mkdirSync(outputRoot, { recursive: true });
writeFileSync(join(outputRoot, "POST.json"), postText);
