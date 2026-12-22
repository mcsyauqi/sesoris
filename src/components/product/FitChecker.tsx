'use client';

import { useEffect, useState } from 'react';
import { Check, TriangleAlert, X } from 'lucide-react';
import { checkFit, parseInches, type FitSize } from '@/lib/fit';
import { trackProductTool } from '@/lib/analytics';

const SIDES = { w: 'Width', d: 'Depth', h: 'Height' } as const;
const inches = (n: number) => `${Number(Math.abs(n).toFixed(2))} in.`;

export function FitChecker({ slug, size }: { slug: string; size: FitSize }) {
  const [raw, setRaw] = useState({ w: '', d: '', h: '' });
  const space = { w: parseInches(raw.w), d: parseInches(raw.d), h: parseInches(raw.h) };
  const result = checkFit(size, space);
  const verdict = result?.verdict;

  useEffect(() => {
    if (!verdict) return;
    const t = setTimeout(() => trackProductTool('fit_check', slug, verdict), 1500);
    return () => clearTimeout(t);
  }, [verdict, slug]);

  let message = '';
  if (result) {
    const by = [...result.axes].sort((a, b) => a.spare - b.spare);
    const side = SIDES[by[0].axis].toLowerCase();
    if (verdict === 'no') {
      message = `Too big for this space. You need ${new Intl.ListFormat('en-US').format(by.filter((x) => x.spare < 0).map((x) => `${inches(x.spare)} more ${SIDES[x.axis].toLowerCase()}`))}.`;
    } else if (verdict === 'tight') {
      message = `A very close fit: only ${inches(by[0].spare)} to spare in ${side}. Measure again before ordering.`;
    } else {
      message = `It fits, with ${inches(by[0].spare)} to spare in ${side}${by.length > 1 ? ', the tightest side' : ''}.`;
    }
    if (by.length < 3) message += ` Checked ${by.map((x) => SIDES[x.axis].toLowerCase()).join(' and ')} only.`;
  }

  // Front view, to scale, in inches.
  const sw = space.w > 0 ? space.w : size.w;
  const sh = space.h > 0 ? space.h : size.h;
  const vw = Math.max(sw, size.w);
  const vh = Math.max(sh, size.h);
  const pad = Math.max(vw, vh) * 0.03;
  const showDrawing = space.w > 0 || space.h > 0;

  return (
    <div className="pfit" data-verdict={verdict}>
      <div className="pfit-title">{size.opening ? 'Check your cabinet opening' : 'Check it against your space'}</div>
      <div className="pfit-row">
        {(Object.keys(SIDES) as (keyof typeof SIDES)[]).map((k) => (
          <label key={k}>
            {SIDES[k]}
            <span>
              <input
                inputMode="decimal"
                autoComplete="off"
                maxLength={10}
                value={raw[k]}
                aria-invalid={raw[k].trim() !== '' && !(space[k] > 0)}
                onChange={(e) => setRaw({ ...raw, [k]: e.target.value })}
              />
              in.
            </span>
          </label>
        ))}
      </div>
      <div className="pfit-out">
        {showDrawing && (
          <svg viewBox={`${-pad} ${-pad} ${vw + pad * 2} ${vh + pad * 2}`} role="img" aria-label="Front view of the product inside your space, drawn to scale">
            <rect className="pfit-space" x={(vw - sw) / 2} y={vh - sh} width={sw} height={sh} vectorEffect="non-scaling-stroke" />
            <rect className="pfit-product" x={(vw - size.w) / 2} y={vh - size.h} width={size.w} height={size.h} vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        <p role="status">
          {verdict === 'fits' && <Check aria-hidden />}
          {verdict === 'tight' && <TriangleAlert aria-hidden />}
          {verdict === 'no' && <X aria-hidden />}
          <span>{message || (size.opening
            ? `Needs at least ${size.w} W x ${size.d} D x ${size.h} H in.`
            : `Takes up ${size.w} W x ${size.d} D x ${size.h} H in.`)}</span>
        </p>
      </div>
    </div>
  );
}
