import { products as catalog } from '@/data/products';
import type { Product } from '@/types';

/**
 * Real catalog products shown inside an article (2026-12-25).
 * Stored per article as `productPicks` in content/blog/<slug>.json: only slugs and one reason.
 * Name, photo and price are read from src/data/products.ts on render, so they cannot go stale.
 */
export type ProductPicks =
  | { section: number; products: string[]; why: string }
  | { skip: string };

/** In-stock picks for an article, or null when the article has none. */
export function resolveArticleProducts(
  picks: ProductPicks | undefined,
): { section: number; why: string; items: Product[] } | null {
  if (!picks || 'skip' in picks) return null;
  const items = picks.products
    .map((slug) => catalog.find((p) => p.slug === slug))
    .filter((p): p is Product => !!p && p.inStock);
  if (items.length === 0) return null;
  // The stored sentence describes every pick, so it is only used while all of them are in stock.
  const why = items.length === picks.products.length
    ? picks.why
    : 'In-stock products from our shop that fit this part of the guide.';
  return { section: picks.section, why, items };
}

const FAQ_OR_END = /\bfaq\b|frequently asked|common questions|conclusion|final thoughts/i;

export function articleH2s(content: string[]): string[] {
  return content.flatMap((l) => l.split('\n')).filter((l) => l.startsWith('## ')).map((l) => l.slice(3).trim());
}

/** Rules every article must meet. Returns readable problems; empty = pass. */
export function checkProductPicks(picks: ProductPicks | undefined, content: string[]): string[] {
  if (!picks) return ['productPicks is missing: add 2-4 products, or {"skip": "reason"} when nothing in the catalog fits'];
  if ('skip' in picks) {
    return typeof picks.skip === 'string' && picks.skip.trim().length >= 10 ? [] : ['productPicks.skip needs a real reason'];
  }
  const errors: string[] = [];
  const slugs = Array.isArray(picks.products) ? picks.products : [];
  const why = typeof picks.why === 'string' ? picks.why : '';
  if (slugs.length < 2 || slugs.length > 4) errors.push(`productPicks needs 2-4 products, has ${slugs.length}`);
  if (new Set(slugs).size !== slugs.length) errors.push('productPicks lists a product twice');
  const found: Product[] = [];
  for (const slug of slugs) {
    const p = catalog.find((x) => x.slug === slug);
    if (!p) errors.push(`unknown product "${slug}"`);
    else if (!p.inStock) errors.push(`out of stock product "${slug}"`);
    else found.push(p);
  }
  if (why.length < 40 || why.length > 220) errors.push(`productPicks.why is ${why.length} characters (40-220)`);
  if (/[—–!]/.test(why)) errors.push('productPicks.why contains a dash or an exclamation mark');
  if (/\b(perfect|ultimate|best|guaranteed?|premium|top-rated|customers?|reviews?|we tested)\b/i.test(why)) {
    errors.push('productPicks.why contains hype or an unproven claim');
  }
  const facts = JSON.stringify(found.map((p) => [p.name, p.description, p.fullDescription, p.features, p.specifications]));
  const known = new Set((facts.match(/\d+(?:\.\d+)?/g) ?? []).map(Number));
  for (const n of (why.match(/\d+(?:\.\d+)?/g) ?? []).map(Number)) {
    if (!known.has(n)) errors.push(`productPicks.why: number ${n} is not in the product data`);
  }
  const h2 = articleH2s(content);
  const heading = h2[picks.section - 1];
  if (!Number.isInteger(picks.section) || !heading) errors.push(`productPicks.section ${picks.section} does not exist (${h2.length} H2 sections)`);
  else if (FAQ_OR_END.test(heading)) errors.push(`productPicks.section points at "${heading}"; place it in the body`);
  return errors;
}
