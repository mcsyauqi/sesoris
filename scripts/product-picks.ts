// Chooses the catalog products shown inside an article (Syauqi, 2026-12-25).
// Used by generate-blog-post.ts and process-trello-tasks.ts. The article model proposes picks in its JSON;
// anything that breaks the rules in src/lib/article-products.ts is asked again here, then rejected.
import type Anthropic from '@anthropic-ai/sdk';
import { products } from '../src/data/products';
import { articleH2s, checkProductPicks, type ProductPicks } from '../src/lib/article-products';

export function getCatalogContext(): string {
  return products
    .filter((p) => p.inStock)
    .map((p) => `- ${p.slug} | ${p.name} | ${p.category.name}`)
    .join('\n');
}

export const PRODUCT_PICK_RULES = `- Choose 2-4 products from the catalog list that solve the exact problem this article is about. Judge the use, not
  shared words: a shoe rack does not fit a dish rack article, and a bread box does not fit an article on freezer containers.
- When nothing in the catalog honestly fits (for example pet food containers, plant pots, wall mounting, another
  brand's review, or a pure cleaning routine), return {"skip": "short reason"} instead. Skipping is a correct answer.
- "section": the exact text of one H2 heading where the products belong. Never the first intro section, the FAQ or the conclusion.
- "why": one plain sentence, 60-200 characters, saying what each product does for this topic. State only facts from the
  product name or description. No prices, no numbers that are not in the product name, no hype words (best, perfect,
  ultimate, premium), no exclamation marks, no em dashes. If a product differs from what the article describes, say so.`;

interface ProposedPicks { section?: unknown; products?: unknown; why?: unknown; skip?: unknown }

function normalize(raw: unknown, content: string[]): ProductPicks | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const r = raw as ProposedPicks;
  if (typeof r.skip === 'string') return { skip: r.skip.trim() };
  const clean = (t: string) => t.replace(/^#+\s*/, '').trim().toLowerCase();
  const section = typeof r.section === 'number'
    ? r.section
    : articleH2s(content).findIndex((h) => clean(h) === clean(String(r.section ?? ''))) + 1;
  return {
    section,
    products: Array.isArray(r.products) ? r.products.map(String) : [],
    why: String(r.why ?? '').replace(/\s*[—–]\s*/g, ', ').trim(),
  };
}

/** Returns valid picks (or a skip), or throws after two repair attempts. */
export async function ensureProductPicks(
  client: Anthropic,
  model: string,
  post: { title: string; content: string[] },
  proposed: unknown,
): Promise<ProductPicks> {
  let picks = normalize(proposed, post.content);
  let errors = checkProductPicks(picks, post.content);
  for (let attempt = 1; errors.length > 0 && attempt <= 2; attempt++) {
    console.log(`  [Products] attempt ${attempt}/2, fixing: ${errors.join('; ')}`);
    const message = await client.messages.create({
      model,
      max_tokens: 600,
      messages: [{
        role: 'user',
        content: `Pick products from the Sesoris shop to show inside the article "${post.title}".

RULES:
${PRODUCT_PICK_RULES}

H2 HEADINGS:
${articleH2s(post.content).map((h) => `- ${h}`).join('\n')}

CATALOG (slug | name | category):
${getCatalogContext()}

Previous answer: ${JSON.stringify(proposed ?? null)}
Problems: ${errors.join('; ')}

Return ONLY JSON: {"section": "exact H2 text", "products": ["slug", "slug"], "why": "one sentence"} or {"skip": "reason"}`,
      }],
    });
    const block = message.content.find((b) => b.type === 'text');
    try {
      proposed = JSON.parse((block && block.type === 'text' ? block.text : '').replace(/^\s*```(?:json)?|```\s*$/g, ''));
    } catch {
      proposed = null;
    }
    picks = normalize(proposed, post.content);
    errors = checkProductPicks(picks, post.content);
  }
  if (!picks || errors.length > 0) throw new Error(`PRODUCT GATE FAILED: ${errors.join('; ')}`);
  console.log(`  [Products] ${'skip' in picks ? `skipped: ${picks.skip}` : picks.products.join(', ')}`);
  return picks;
}
