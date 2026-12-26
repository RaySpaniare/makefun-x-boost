// Boost X entry: print the four quote-post URLs handed in POSTS.json.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const raw: unknown = data.posts;
if (!Array.isArray(raw)) throw new Error("POSTS.json: posts must be an array");

// Keep only well-formed X status URLs, de-duplicated, at most four,
// preserving the handed-in order so both runs write identical bytes.
const statusUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const posts = [...new Set(raw.filter((u): u is string => typeof u === "string" && statusUrl.test(u)))].slice(0, 4);
if (posts.length === 0) throw new Error("POSTS.json: no valid post URLs");

for (const url of posts) {
  console.log(url);
}
