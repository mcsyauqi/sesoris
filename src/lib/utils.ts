export function formatPrice(price: number): string {
  // Product prices are stored as USD values (e.g., 19.99, 49.99).
  // Legacy data may store large IDR amounts (>= 1000); divide by 16,000 to convert.
  const usd = price >= 1000 ? price / 16000 : price;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(usd);
}

export function toUsdPrice(price: number): number {
  // Legacy: if price is IDR (>= 1000), convert to USD.
  if (price >= 1000) return Math.round((price / 16000) * 100) / 100;
  return Math.round(price * 100) / 100;
}

// Kept for backwards compatibility with imports; returns USD now.
export function toIdrPrice(price: number): number {
  return toUsdPrice(price);
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function calculateDiscount(original: number, sale: number): number {
  return Math.round(((original - sale) / original) * 100);
}

/**
 * Fit a meta description into Google's 110-160 character snippet window
 * (Ahrefs "Meta description too long", 2026-12-13). Prefers whole sentences,
 * then a clause boundary, never a mid-word cut. Short text is returned as-is.
 */
export function seoDescription(text: string, max = 160): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  let out = '';
  for (const s of t.split(/(?<=[.!?])\s+(?=[A-Z0-9"])/)) {
    if ((out + ' ' + s).trim().length > max) break;
    out = (out + ' ' + s).trim();
  }
  // Whole sentences beat a clause cut that would end on a dangling fragment.
  if (out.trim().length >= 70) return out.trim();
  const head = t.slice(0, max - 1);
  const cut = Math.max(head.lastIndexOf(', '), head.lastIndexOf('; '), head.lastIndexOf(': '), head.lastIndexOf(' - '));
  const base = cut >= 100 ? head.slice(0, cut) : head.slice(0, head.lastIndexOf(' '));
  return base.replace(/[\s,;:(-]+$/, '').replace(/\s+(and|or|with|for|to|the|a|an|of|in|plus)$/i, '') + '.';
}
