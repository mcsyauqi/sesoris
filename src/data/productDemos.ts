import type { FitSize } from '@/lib/fit';
import demos from './product-demos.json';

/** Square crop of a product photo as [left, top, size], fractions of the photo. */
export type Crop = [number, number, number];
export interface DemoShot { img: number; crop?: Crop }
export interface DemoScene extends DemoShot { cap: string }
export interface ProductDemo {
  /** The everyday problem, in the shopper's words. */
  problem: string;
  /** Real product photos (1-based index into product.images), each showing what the caption says. */
  scenes: DemoScene[];
  benefit: string;
  /** Two photos of the same product in two states, e.g. empty and loaded. */
  compare?: { a: DemoShot & { label: string }; b: DemoShot & { label: string } };
  fit?: FitSize;
}

/** Checked by scripts/check-product-demos.ts: photos exist, and every number is in the product's own data. */
export function getProductDemo(slug: string): ProductDemo | undefined {
  return (demos as unknown as Record<string, ProductDemo>)[slug];
}
