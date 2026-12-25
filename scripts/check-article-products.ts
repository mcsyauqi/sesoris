// Product gate for articles. Run: npx tsx scripts/check-article-products.ts [--list] [file.json ...]
// Every non-retired article carries `productPicks`: 2-4 in-stock products with one reason, or a skip reason.
// Published article whose product went out of stock = warning (the page hides that product by itself);
// everything else fails. Called by scripts/check-scheduled-publishing.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { checkProductPicks, type ProductPicks } from '../src/lib/article-products';

const args = process.argv.slice(2);
const dir = path.join(process.cwd(), 'content', 'blog');
const explicit = args.filter((a) => !a.startsWith('--'));
const files = explicit.length ? explicit : fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => path.join(dir, f));
const today = new Date().toISOString().slice(0, 10);
const errors: string[] = [];
const warnings: string[] = [];
const seen = new Map<string, string>();
let withProducts = 0;
let skipped = 0;

for (const file of files) {
  const post = JSON.parse(fs.readFileSync(file, 'utf8')) as {
    slug: string; date: string; retired?: boolean; content: string[]; productPicks?: ProductPicks;
  };
  if (post.retired) continue;
  const picks = post.productPicks;
  for (const e of checkProductPicks(picks, post.content)) {
    (e.startsWith('out of stock') && post.date <= today ? warnings : errors).push(`${post.slug}: ${e}`);
  }
  if (!picks) continue;
  if ('skip' in picks) {
    skipped++;
    if (args.includes('--list')) console.log(`SKIP ${post.slug}: ${picks.skip}`);
    continue;
  }
  withProducts++;
  if (seen.has(picks.why)) errors.push(`${post.slug}: same reason as ${seen.get(picks.why)}`);
  seen.set(picks.why, post.slug);
  if (args.includes('--list')) console.log(`${post.slug}: ${picks.products.join(', ')} | ${picks.why}`);
}
if (warnings.length) console.warn(`WARNING, choose a replacement:\n${warnings.join('\n')}`);
if (errors.length) {
  console.error(`ARTICLE PRODUCT GATE:\n${errors.join('\n')}`);
  process.exit(1);
}
console.log(`article products ok: ${withProducts} with products, ${skipped} skipped with a reason`);
