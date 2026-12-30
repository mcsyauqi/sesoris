#!/usr/bin/env node
// Article graphics gate (2026-12-31). List graphics (icon rows, bullet columns, caption grids) kept coming back
// because they were drawn outside the repo and nothing looked at them. Every body image of an article dated from
// SINCE on must now be one of:
//   - a graphic rendered by scripts/grafis/render.mjs (measured, hash locked in data/graphics-manifest.json)
//   - a picture from scripts/generate-image.ts (same manifest, jenis "scene")
//   - a real photo: alt text carries a "Photo:" credit, or it is a catalog photo under /images/products/
//   - on data/graphics-debt.json, the frozen list of older graphics. It may only shrink.
// Covers must be photos: a flat brand-green title card is rejected.
// Runs in prebuild and in check-scheduled-publishing.mjs. Usage: node scripts/check-article-graphics.mjs [file.json ...]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { nilaiUkuran } from './grafis/periksa.mjs';

export const SINCE = '2026-12-29';
const DEBT_MAX = 48; // lower this with every repair, never raise it
const read = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');

/** @returns {string[]} reasons this body image is refused */
export function checkImage({ src, alt }, file, manifest, debt) {
  if (src.startsWith('/images/products/')) return [];
  if (!fs.existsSync(file)) return ['file is missing'];
  const m = manifest[path.basename(src)], hash = sha(file);
  if (m) {
    if (m.sha256 !== hash) return ['file differs from the one that was measured'];
    return m.jenis === 'scene' ? [] : nilaiUkuran(m);
  }
  if (/\bPhoto:\s*\S/.test(alt) || debt[src]?.sha256 === hash) return [];
  return ['not made with scripts/grafis/render.mjs and no "Photo:" credit in the alt text (see CLAUDE.md, Article graphics)'];
}

/** Share of the cover painted in the flat dark brand green. Photos stay far below 0.25. */
export async function flatGreen(file) {
  const { data } = await sharp(file).resize(120, 68, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const seen = {};
  for (let i = 0; i < data.length; i += 3) { const [r, g, b] = [data[i], data[i + 1], data[i + 2]]; if (g > r + 25 && g > b + 8 && g < 80) { const k = `${r >> 3},${g >> 3},${b >> 3}`; seen[k] = (seen[k] || 0) + 1; } }
  return Math.max(0, ...Object.values(seen)) / (data.length / 3);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifest = read('data/graphics-manifest.json', {}), debt = read('data/graphics-debt.json', {});
  const files = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync('content/blog').filter((f) => f.endsWith('.json')).map((f) => path.join('content/blog', f));
  const bad = [], used = new Set();
  if (Object.keys(debt).length > DEBT_MAX) bad.push(`data/graphics-debt.json grew past ${DEBT_MAX}: draw a scene instead of adding to the list`);
  let articles = 0;
  for (const f of files) {
    const post = read(f);
    if (post.retired || !(String(post.date) >= SINCE)) continue;
    articles++;
    if (post.image && fs.existsSync('public' + post.image) && (await flatGreen('public' + post.image)) > 0.25) bad.push(`${post.slug}: cover ${post.image} is a green title card, use a photo`);
    for (const m of (post.content || []).join('\n').matchAll(/!\[([^\]]*)\]\(([^)\s]+)\)/g)) {
      if (debt[m[2]]) used.add(m[2]);
      for (const e of checkImage({ alt: m[1], src: m[2] }, 'public' + m[2], manifest, debt)) bad.push(`${post.slug}: ${m[2]}: ${e}`);
    }
  }
  if (bad.length) { console.error('ARTICLE GRAPHICS GATE FAILED:\n - ' + bad.join('\n - ')); process.exit(1); }
  console.log(`OK - article graphics gate: ${articles} articles since ${SINCE}, ${used.size} older graphics still on data/graphics-debt.json`);
}
