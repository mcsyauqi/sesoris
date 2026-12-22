'use client';

import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { Product } from '@/types';
import type { ProductDemo } from '@/data/productDemos';
import { trackProductTool } from '@/lib/analytics';
import { ProductShot } from './ProductShot';

/** Drag (or arrow keys) to wipe between two real photos of the same product. */
export function CompareSlider({ product, compare }: { product: Product; compare: NonNullable<ProductDemo['compare']> }) {
  const [pos, setPos] = useState(50);
  const tracked = useRef(false);
  const { a, b } = compare;

  return (
    <div className="pcompare">
      <ProductShot shot={b} images={product.images} />
      <div className="pcompare-top" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <ProductShot shot={a} images={product.images} />
      </div>
      <span className="pcompare-label is-a" style={{ opacity: pos > 22 ? 1 : 0 }}>{a.label}</span>
      <span className="pcompare-label is-b" style={{ opacity: pos < 78 ? 1 : 0 }}>{b.label}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        aria-label={`Compare photos: ${a.label} and ${b.label}`}
        aria-valuetext={`${pos}% ${a.label}, ${100 - pos}% ${b.label}`}
        onChange={(e) => {
          setPos(Number(e.target.value));
          if (!tracked.current) {
            tracked.current = true;
            trackProductTool('compare', product.slug, 'dragged');
          }
        }}
      />
      <span className="pcompare-handle" aria-hidden style={{ left: `${pos}%` }}><i><MoveHorizontal /></i></span>
    </div>
  );
}
