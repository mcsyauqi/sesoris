// Run: npx tsx scripts/check-product-demos.ts [file.json]  (fails if a demo claims something the catalog does not)
import assert from 'node:assert';
import fs from 'node:fs';
import { products } from '../src/data/products';
import { checkFit, parseInches } from '../src/lib/fit';
import type { DemoShot, ProductDemo } from '../src/data/productDemos';

const size = { w: 10, d: 20, h: 5 };
assert.equal(checkFit(size, {}), null);
assert.equal(checkFit(size, { w: NaN, d: 0 }), null);
assert.equal(checkFit(size, { w: 12 })?.verdict, 'fits');
assert.equal(checkFit(size, { w: 10.2, d: 30 })?.verdict, 'tight');
assert.equal(checkFit(size, { w: 12, h: 4.9 })?.verdict, 'no');
assert.equal(checkFit({ ...size, opening: true }, { w: 10 })?.verdict, 'fits');
for (const [t, n] of [['24', 24], ['24.5', 24.5], ['24 1/2', 24.5], ['24-1/2"', 24.5], ['3/4', 0.75], ['24 in.', 24], ['0,5', 0.5]] as const) assert.equal(parseInches(t), n, t);
for (const t of ['', 'abc', '-5', '1 2']) assert.ok(Number.isNaN(parseInches(t)), t);

const file = process.argv[2] ?? 'src/data/product-demos.json';
const demos = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, ProductDemo>;
const errors: string[] = [];
const seen = new Map<string, string>();
const nums = (s: string) => (s.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);

for (const [slug, demo] of Object.entries(demos)) {
  const bad = (m: string) => errors.push(`${slug}: ${m}`);
  const p = products.find((x) => x.slug === slug);
  if (!p) { bad('unknown slug'); continue; }
  const facts = JSON.stringify([p.name, p.description, p.fullDescription, p.features, p.specifications, p.images.map((i) => i.alt)]);
  const known = new Set(nums(facts));

  const shot = (s: DemoShot, where: string) => {
    if (!Number.isInteger(s.img) || s.img < 1 || s.img > p.images.length) bad(`${where}: image ${s.img} does not exist`);
    if (s.crop) {
      const [x, y, z] = s.crop;
      if (s.crop.length !== 3 || !(x >= 0 && y >= 0 && z >= 0.2 && x + z <= 1.001 && y + z <= 1.001)) bad(`${where}: crop out of range`);
    }
  };
  const text = (s: string, where: string, max: number) => {
    if (!s || s.length > max) bad(`${where}: ${s?.length ?? 0} chars (max ${max})`);
    if (/[—–]|!/.test(s)) bad(`${where}: dash or exclamation mark`);
    if (/\b(perfect|ultimate|best|guarantee|never again|effortless|transform|premium|customers?|reviews?|#1|vevor|homcom|songmics|vasagle)\b/i.test(s)) bad(`${where}: hype, brand or unproven claim`);
    for (const n of nums(s)) if (!known.has(n)) bad(`${where}: number ${n} is not in the product data`);
  };
  text(demo.problem, 'problem', 100);
  text(demo.benefit, 'benefit', 100);
  for (const s of [demo.problem, demo.benefit]) {
    if (seen.has(s)) bad(`same line as ${seen.get(s)}`);
    seen.set(s, slug);
  }
  if (!demo.scenes?.length || demo.scenes.length > 5) bad('needs 1 to 5 scenes');
  demo.scenes?.forEach((s, i) => { shot(s, `scene ${i + 1}`); text(s.cap, `scene ${i + 1}`, 90); });
  if (demo.compare) for (const k of ['a', 'b'] as const) { shot(demo.compare[k], `compare ${k}`); text(demo.compare[k].label, `compare ${k}`, 18); }
  if (demo.fit) for (const k of ['w', 'd', 'h'] as const) if (!known.has(demo.fit[k])) bad(`fit ${k}: ${demo.fit[k]} is not in the product data`);
}
if (!process.argv[2]) for (const p of products) if (p.inStock && !demos[p.slug]) errors.push(`${p.slug}: in stock but has no demo`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
const d = Object.values(demos);
console.log(`product-demos ok: ${d.length} demos, ${d.filter((x) => x.compare).length} comparisons, ${d.filter((x) => x.fit).length} fit checks`);
