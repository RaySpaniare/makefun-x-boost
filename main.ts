import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const botDir = process.env.MAKEFUN_BOT_DIR ?? fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const address = /^https:\/\/(?:x\.com|twitter\.com)\/([a-z0-9_]{1,15})\/status\/(\d+)$/i;
const { posts } = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8'));

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list one to four published X post URLs.');
}

const accounts = new Set<string>();
const ids = new Set<string>();
for (const post of posts) {
  const match = typeof post === 'string' ? address.exec(post) : null;
  if (!match) throw new Error('Invalid X post URL. Use its direct /status/ permalink.');
  accounts.add(match[1].toLowerCase());
  ids.add(match[2]);
}

if (accounts.size !== 1 || ids.size !== posts.length) {
  throw new Error('Use distinct posts from a single account.');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POSTS.json'), JSON.stringify({ posts }) + '\n');
