/**
 * Math behind the on-screen ruler (/tools/penggaris-alat-ukur-online).
 * CSS fixes 1in at 96px, which is only a guess at the real screen. Calibration stores
 * hardware pixels per millimeter, so the scale survives browser zoom.
 * Check: `npx tsx scripts/check-ruler.ts`
 */
export const MM_PER_INCH = 25.4;
export const DEFAULT_PX_PER_MM = 96 / MM_PER_INCH;
export const MIN_PX_PER_MM = 2;
export const MAX_PX_PER_MM = 9;

/** Bank and ID cards: ISO/IEC 7810 ID-1. Quarter: US Mint specification. */
export const REFERENCES = {
  card: { label: 'Bank card or ID card', lengthMm: 85.6, widthMm: 53.98 },
  quarter: { label: 'US quarter', lengthMm: 24.26, widthMm: 24.26 },
} as const;
export type ReferenceKey = keyof typeof REFERENCES;

export function clampScale(pxPerMm: number): number {
  return Math.min(MAX_PX_PER_MM, Math.max(MIN_PX_PER_MM, pxPerMm));
}

/** What to store after calibrating: hardware pixels per millimeter. */
export function toStored(pxPerMm: number, dpr: number): string {
  return (pxPerMm * dpr).toFixed(4);
}

/** CSS pixels per millimeter for the current zoom level, or null when nothing usable is stored. */
export function fromStored(stored: string | null, dpr: number): number | null {
  const n = Number(stored);
  return stored && Number.isFinite(n) && n > 0 && dpr > 0 ? clampScale(n / dpr) : null;
}

/** SVG path for ticks every `stepMm`, `heightOf(i)` px long, growing from `y` in direction `dir`. */
export function tickPath(count: number, stepMm: number, pxPerMm: number, y: number, dir: 1 | -1, heightOf: (i: number) => number): string {
  let d = '';
  for (let i = 0; i <= count; i++) d += `M${(i * stepMm * pxPerMm).toFixed(2)} ${y}v${dir * heightOf(i)}`;
  return d;
}
