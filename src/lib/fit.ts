/** Smallest space (inches) a product needs. `opening` = supplier-published minimum cabinet opening. */
export interface FitSize { w: number; d: number; h: number; opening?: boolean }
export type FitInput = { w?: number; d?: number; h?: number };
export type FitVerdict = 'fits' | 'tight' | 'no';
export interface FitResult { verdict: FitVerdict; axes: { axis: 'w' | 'd' | 'h'; spare: number }[] }

/** Under half an inch of slack is flagged: supplier sizes are rounded and tape measures slip. */
export const TIGHT_IN = 0.5;

/** Only the sides the shopper filled in are judged. Returns null when nothing usable was entered. */
export function checkFit(size: FitSize, space: FitInput): FitResult | null {
  const axes = (['w', 'd', 'h'] as const)
    .filter((k) => Number.isFinite(space[k]) && space[k]! > 0)
    .map((axis) => ({ axis, spare: Math.round((space[axis]! - size[axis]) * 100) / 100 }));
  if (axes.length === 0) return null;
  const min = Math.min(...axes.map((a) => a.spare));
  // A published minimum opening already includes clearance, so meeting it exactly is a fit.
  const verdict = min < 0 ? 'no' : !size.opening && min < TIGHT_IN ? 'tight' : 'fits';
  return { verdict, axes };
}

/** "24", "24.5", "24 1/2", '24-1/2"' -> inches. NaN when it is not a measurement. */
export function parseInches(text: string): number {
  const m = text.trim().replace(/(["”]|in\.?|inches)$/i, '').trim()
    .match(/^(\d*[.,]?\d+|\d+\.)?(?:(?:^|[\s-]+)(\d+)\/(\d+))?$/);
  if (!m || (!m[1] && !m[2])) return NaN;
  return Number((m[1] ?? '0').replace(',', '.')) + (m[2] ? Number(m[2]) / Number(m[3]) : 0);
}
