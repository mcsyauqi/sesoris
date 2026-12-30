#!/usr/bin/env node
// Guards the scheduled-publishing invariants that keep posts from being hidden
// by a timezone/date mismatch. See docs/scheduled-publishing.md.
// Run: node scripts/check-scheduled-publishing.mjs   (exit 1 on any violation)
import fs from 'fs';
import path from 'path';
import assert from 'assert';
import { execFileSync } from 'child_process';

const blogDir = path.join(process.cwd(), 'content', 'blog');
const IMG_RE = /!\[[^\]]*\]\(\/images\//;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// The exact gate getAllPosts() uses, in UTC.
const gateToday = () => new Date().toISOString().split('T')[0];
const isPublished = (date, today) => date <= today; // string compare, ISO-safe

// 1. Every post date is strict YYYY-MM-DD (what makes the string gate correct).
const files = fs.readdirSync(blogDir).filter((f) => f.endsWith('.json'));
const bad = [];
for (const f of files) {
  const d = JSON.parse(fs.readFileSync(path.join(blogDir, f), 'utf-8')).date;
  if (!DATE_RE.test(d)) bad.push(`${f}: ${JSON.stringify(d)}`);
}
assert.strictEqual(bad.length, 0, `Non-YYYY-MM-DD dates break the gate:\n${bad.join('\n')}`);

// 2. Gate boundary behaves chronologically: yesterday/today shown, tomorrow hidden.
const today = gateToday();
const day = (delta) => {
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().split('T')[0];
};
assert.ok(isPublished(day(-1), today), 'yesterday must be published');
assert.ok(isPublished(today, today), 'today must be published');
assert.ok(!isPublished(day(1), today), 'tomorrow must stay hidden');
// Lexicographic edge: a longer/time-suffixed string must NOT sneak past today.
assert.ok(!isPublished(`${today}T00:00:00`, today), 'time-suffixed date would be mis-gated');

console.log(`OK — ${files.length} posts, all YYYY-MM-DD, UTC gate boundary correct (today=${today}).`);

// 2b. Hard cap (Syauqi 2026-10-19): at most 3 non-retired articles per publish date,
//     from today to the end of the queue. Dates before today are history, not checked.
//     Dry-run: CAP_DRY_RUN_ADD=2026-11-02,2026-11-02 simulates extra articles (writes nothing).
const DAILY_CAP = 3;
const perDate = new Map();
for (const f of files) {
  const p = JSON.parse(fs.readFileSync(path.join(blogDir, f), 'utf-8'));
  if (p.retired || !DATE_RE.test(p.date) || p.date < today) continue;
  perDate.set(p.date, (perDate.get(p.date) || 0) + 1);
}
for (const extra of (process.env.CAP_DRY_RUN_ADD || '').split(',').filter(Boolean)) {
  perDate.set(extra, (perDate.get(extra) || 0) + 1);
}
const overCap = [...perDate].filter(([, n]) => n > DAILY_CAP).sort();
assert.strictEqual(
  overCap.length,
  0,
  `Dates over the ${DAILY_CAP}/day cap (move extras to the next free date, node scripts/next-publish-date.mjs):\n${overCap.map(([d, n]) => `${d}: ${n}`).join('\n')}`
);
console.log(`OK, daily cap: ${perDate.size} date(s) from ${today}, max ${Math.max(0, ...perDate.values())}/day (cap ${DAILY_CAP}).`);

// ---------------------------------------------------------------------------
// 3. Redirect safety: no redirect may ever catch a live article.
//    History: broad `/blog/:path(.*token.*)` matchers killed live articles
//    three times (2026-06). Redirects must be exact-path only, and no exact
//    source may collide with a live slug (which would 301 a real article).
// ---------------------------------------------------------------------------
const liveSlugs = new Set(files.map((f) => f.replace(/\.json$/, '')));
const nextConfig = fs.readFileSync(path.join(process.cwd(), 'next.config.ts'), 'utf-8');

// 3a. Ban broad regex matchers in redirect sources (`:path(` with wildcards).
const broadMatchers = [...nextConfig.matchAll(/source:\s*['"`]([^'"`]*:path\([^'"`]*)['"`]/g)]
  .map((m) => m[1]);
assert.strictEqual(
  broadMatchers.length,
  0,
  `Broad redirect matchers are banned (they have killed live articles before):\n${broadMatchers.join('\n')}`
);

// 3b. Every exact /blog/<slug> redirect source must NOT be a live article slug.
const redirectSources = new Set(
  [...nextConfig.matchAll(/source:\s*['"`]\/blog\/([a-z0-9-]+)['"`]/g)].map((m) => m[1])
);
const legacyPath = path.join(process.cwd(), 'data', 'legacy-blog-redirects.json');
if (fs.existsSync(legacyPath)) {
  for (const slug of JSON.parse(fs.readFileSync(legacyPath, 'utf-8'))) {
    redirectSources.add(slug);
  }
}
// 3c. Every target in the explicit legacy 301 map must be an existing,
//     non-retired article (a 301 into a missing or retired page is a chain).
const legacy301Path = path.join(process.cwd(), 'data', 'legacy-blog-301-map.json');
if (fs.existsSync(legacy301Path)) {
  const badTargets = Object.entries(JSON.parse(fs.readFileSync(legacy301Path, 'utf-8')))
    .filter(([, to]) => {
      const file = path.join(process.cwd(), 'content', 'blog', `${to}.json`);
      return !fs.existsSync(file) || JSON.parse(fs.readFileSync(file, 'utf-8')).retired;
    })
    .map(([from, to]) => `${from} -> ${to}`);
  assert.strictEqual(badTargets.length, 0, `Legacy 301 target missing or retired:\n${badTargets.join('\n')}`);
}
const collisions = [...redirectSources].filter((slug) => liveSlugs.has(slug));
assert.strictEqual(
  collisions.length,
  0,
  `Redirect source collides with a LIVE article (would 301 real content):\n${collisions.join('\n')}`
);

console.log(
  `OK — ${redirectSources.size} exact /blog redirect sources, 0 broad matchers, 0 collisions with ${liveSlugs.size} live slugs.`
);

// ---------------------------------------------------------------------------
// 4. HERO / BODY-IMAGE GATE (cycle #64).
//    scripts/generate-image.ts called a model id that Google retired
//    (imagen-4.0-generate-001:predict -> HTTP 404). Every failure was swallowed,
//    so the generator fell back to /images/blog/default-hero.webp and stripped
//    every PLACEHOLDER_IMAGE line. 63 articles shipped with one shared hero and
//    no body images while this workflow kept reporting success.
//    Only files this run actually touched are checked: the historic articles are
//    repaired separately and must not block a green pipeline forever.
// ---------------------------------------------------------------------------
const DEFAULT_HERO = '/images/blog/default-hero.webp';
let touchedArticles = [];
try {
  touchedArticles = execFileSync('git', ['status', '--porcelain', '--', 'content/blog'], { encoding: 'utf-8' })
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('D '))
    .map((line) => line.replace(/^[A-Z?!]{1,2}\s+/, '').replace(/^"|"$/g, ''))
    .filter((f) => f.endsWith('.json'));
} catch {
  console.log('Image gate: git status unavailable, nothing to compare against.');
}

const heroViolations = [];
const bodyViolations = [];
for (const rel of touchedArticles) {
  const abs = path.join(process.cwd(), rel);
  if (!fs.existsSync(abs)) continue;
  const post = JSON.parse(fs.readFileSync(abs, 'utf-8'));
  if (!post.image || post.image === DEFAULT_HERO) {
    heroViolations.push(rel + ': image=' + JSON.stringify(post.image));
  }
  const bodyImages = (post.content || []).filter((line) => IMG_RE.test(line)).length;
  if (bodyImages === 0) bodyViolations.push(rel);
}
assert.strictEqual(
  heroViolations.length,
  0,
  'Article(s) still point at the shared placeholder hero, which means image generation failed. ' +
    'Fix the image pipeline instead of publishing these:\n' + heroViolations.join('\n')
);
assert.strictEqual(
  bodyViolations.length,
  0,
  'Article(s) have zero body images (every PLACEHOLDER_IMAGE was dropped, so image generation failed):\n' +
    bodyViolations.join('\n')
);
console.log(
  `OK — image gate: ${touchedArticles.length} touched article file(s), 0 placeholder heroes, 0 image-less bodies.`
);

// ---------------------------------------------------------------------------
// 5. CORPUS RATCHET (cycle #66).
//    The cycle-#64 gate above only inspects files the CURRENT run touched, so it
//    stops a bad article from being born but says nothing about the ones already
//    in the tree. 39 pre-gate articles still point at default-hero.webp, and one
//    of them (organization-ideas-closet) reached its scheduled publish date on
//    2026-09-17 and went live with the shared placeholder while every workflow
//    stayed green. A gate that only looks at today cannot see a defect that was
//    committed a week ago and detonates on a timer.
//
//    data/image-debt.json is the grandfather list. It may SHRINK, never grow:
//    any article NOT on it that shows a defect fails the run. That blocks a
//    regression on day one without holding the daily pipeline hostage to 39
//    historic repairs. Prune a slug from the ledger in the same commit that
//    repairs it.
//
//    Defect 1 — placeholder hero: image === /images/blog/default-hero.webp.
//    Defect 2 — brand-named caption: the renderer prints markdown alt text as a
//    visible <figcaption>, and every image here is an AI illustration of a
//    generic home setting, so "Pyrex glass containers on a countertop" is a
//    reader-facing claim that the picture shows a real product it does not show.
//    scripts/generate-blog-post.ts scrubs these at the source; this is a backstop.
// ---------------------------------------------------------------------------
const debtPath = path.join(process.cwd(), 'data', 'image-debt.json');
const debt = fs.existsSync(debtPath)
  ? JSON.parse(fs.readFileSync(debtPath, 'utf-8'))
  : { placeholder_hero: [], brand_captions: [] };
const heroDebt = new Set(debt.placeholder_hero || []);
const brandDebt = new Set(debt.brand_captions || []);

const CAPTION_BRAND_RE =
  /\b(Glasslock|Pyrex|Corelle|Rubbermaid|Tupperware|Sterilite|Snapware|IKEA|PAX|IVAR|ALGOT|BOAXEL|KALLAX|BILLY|TROFAST|SKUBB|ClosetMaid|Elfa|Simplehuman|mDesign|OXO|Ziploc|Wayfair|Le Creuset|Anchor Hocking|Amazon Basics|Container Store|Lock\s*&\s*Lock)\b/i;

const newHeroDebt = [];
const newBrandDebt = [];
const repairedHero = [];
const repairedBrand = [];

for (const f of files) {
  const post = JSON.parse(fs.readFileSync(path.join(blogDir, f), 'utf-8'));
  const slug = post.slug || f.replace(/\.json$/, '');

  const hasPlaceholderHero = post.image === DEFAULT_HERO;
  if (hasPlaceholderHero && !heroDebt.has(slug)) newHeroDebt.push(slug);
  if (!hasPlaceholderHero && heroDebt.has(slug)) repairedHero.push(slug);

  const alts = [];
  for (const line of post.content || []) {
    for (const m of line.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) alts.push(m[1]);
  }
  const hasBrandCaption = alts.some((a) => CAPTION_BRAND_RE.test(a));
  if (hasBrandCaption && !brandDebt.has(slug)) newBrandDebt.push(slug);
  if (!hasBrandCaption && brandDebt.has(slug)) repairedBrand.push(slug);
}

assert.strictEqual(
  newHeroDebt.length,
  0,
  'RATCHET: article(s) point at the shared placeholder hero and are NOT in data/image-debt.json. ' +
    'Give them a real hero instead of adding them to the ledger:\n' + newHeroDebt.join('\n')
);
assert.strictEqual(
  newBrandDebt.length,
  0,
  'RATCHET: image caption(s) name a real brand on an AI-generated illustration, and the article is ' +
    'NOT in data/image-debt.json. The caption is printed as a visible <figcaption>, so it claims the ' +
    'picture shows a product it does not show. Describe the material/form instead:\n' + newBrandDebt.join('\n')
);

if (repairedHero.length || repairedBrand.length) {
  console.log(
    `NOTE — image debt repaid but still listed in data/image-debt.json ` +
      `(${repairedHero.length} hero, ${repairedBrand.length} caption). Prune them so the ratchet tightens:\n` +
      [...repairedHero, ...repairedBrand].join('\n')
  );
}
console.log(
  `OK — corpus ratchet: ${files.length} articles, 0 new placeholder heroes, 0 new brand-named captions ` +
    `(${heroDebt.size} hero + ${brandDebt.size} caption grandfathered).`
);

// ---------------------------------------------------------------------------
// 6. Article quality gate (2026-10-09). Every article that is not live yet
//    (dated after today) or is new in this checkout (untracked / added, which
//    covers the workflow's freshly generated posts and agent-written posts)
//    must meet the /artikel-seo standard: 2,000+ words, 4+ images, 7+ FAQ
//    questions in the FAQPage-schema format, a real table, 10+ internal links.
//    Cycles #73-#75 published 24 thin articles because nothing measured them.
//    Already-live articles are not re-gated here, so a fix to an old post is
//    never blocked by this check.
// ---------------------------------------------------------------------------
{
  const { checkArticle } = await import('./article-quality.mjs');
  const gateToday = new Date().toISOString().split('T')[0];
  let newFiles = new Set();
  try {
    const porcelain = execFileSync('git', ['status', '--porcelain', '--', 'content/blog'], { encoding: 'utf-8' });
    for (const line of porcelain.split(/\r?\n/)) {
      const m = line.match(/^(\?\?|A[ M]?)\s+content\/blog\/(.+\.json)$/);
      if (m) newFiles.add(m[2].trim());
    }
  } catch {
    /* not a git checkout: future-dated posts are still gated */
  }
  const thin = [];
  let gated = 0;
  for (const f of files) {
    const post = JSON.parse(fs.readFileSync(path.join(blogDir, f), 'utf-8'));
    if (post.retired) continue;
    if (!(String(post.date) > gateToday || newFiles.has(f))) continue;
    gated++;
    const verdict = checkArticle(post);
    if (!verdict.pass) thin.push(`${f} (${post.date}): ${verdict.failures.join(', ')}`);
  }
  assert.strictEqual(
    thin.length,
    0,
    'ARTICLE QUALITY GATE: these unpublished/new articles are below the standard. Expand them ' +
      '(see scripts/article-quality.mjs) before pushing:\n' + thin.join('\n')
  );
  // Graphics gate (2026-12-31): no list graphics, no green title card covers.
  execFileSync(process.execPath, ['scripts/check-article-graphics.mjs'], { stdio: 'inherit' });
  // Product gate (2026-12-25): 2-4 in-stock catalog products per article, or a recorded skip reason.
  execFileSync('npx', ['tsx', 'scripts/check-article-products.ts'], { stdio: 'inherit', shell: process.platform === 'win32' });
  console.log(`OK — article quality gate: ${gated} unpublished/new article(s) meet 2000 words, 4 images, 7 FAQ, 1 table, 10 links.`);
}
