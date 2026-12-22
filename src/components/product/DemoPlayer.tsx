'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '@/types';
import type { ProductDemo } from '@/data/productDemos';
import { formatPrice } from '@/lib/utils';
import { trackProductTool } from '@/lib/analytics';
import { ProductShot } from './ProductShot';

const SLIDE_MS = 4200;

/**
 * Short product demo built from the real catalog photos: problem, product in use, result.
 * Starts when scrolled into view, stops at the end, and never starts by itself under reduced motion.
 */
export function DemoPlayer({ product, demo, added, onAdd }: { product: Product; demo: ProductDemo; added: boolean; onAdd: () => void }) {
  const last = demo.scenes.length + 1;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const finished = useRef(false);

  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!touched.current) setPlaying(entry.isIntersecting);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || index >= last) return;
    const t = setTimeout(() => setIndex(index + 1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [playing, index, last]);

  useEffect(() => {
    if (index !== last || finished.current) return;
    finished.current = true;
    trackProductTool('demo', product.slug, 'reached_end');
  }, [index, last, product.slug]);

  const running = playing && index < last;
  const go = (i: number) => {
    touched.current = true;
    setPlaying(false);
    setIndex(i);
  };
  const toggle = () => {
    touched.current = true;
    if (index >= last) setIndex(0);
    setPlaying(!running);
  };

  const steps = [
    { tag: 'The problem', text: demo.problem },
    ...demo.scenes.map((s, i) => ({ tag: i === 0 ? 'How it works' : '', text: s.cap })),
    { tag: 'The result', text: demo.benefit },
  ];

  return (
    <section id="demo" className="pdemo" aria-labelledby="demo-heading">
      <h2 id="demo-heading" className="section-title">See it work</h2>
      <div className="pdemo-grid">
        <div className="pdemo-player">
          <div className="pdemo-stage" ref={stage}>
            <div className="pdemo-slide is-problem" data-on={index === 0} aria-hidden={index !== 0}>
              <p>{demo.problem}</p>
              <div className="ruler" aria-hidden />
            </div>
            {demo.scenes.map((s, i) => (
              <div key={i} className="pdemo-slide is-photo" data-on={index === i + 1} aria-hidden={index !== i + 1}>
                <ProductShot shot={s} images={product.images} alt={s.cap} />
              </div>
            ))}
            <div className="pdemo-slide is-result" data-on={index === last} inert={index !== last}>
              <p>{demo.benefit}</p>
              <button type="button" className="btn btn-primary" onClick={onAdd} disabled={!product.inStock}>
                {added ? <Check aria-hidden /> : <ShoppingBag aria-hidden />}
                {added ? 'Added to cart' : `Add to cart, ${formatPrice(product.price)}`}
              </button>
            </div>
          </div>
          <div className="pdemo-bar">
            <button type="button" className="pdemo-toggle" onClick={toggle} aria-label={running ? 'Pause demo' : index >= last ? 'Replay demo' : 'Play demo'}>
              {running ? <Pause aria-hidden /> : index >= last ? <RotateCcw aria-hidden /> : <Play aria-hidden />}
            </button>
            <div className="pdemo-segments" aria-hidden>
              {steps.map((_, i) => (
                <span key={i} data-state={i < index ? 'done' : i === index ? (running ? 'run' : 'done') : 'todo'}>
                  <i style={{ animationDuration: `${SLIDE_MS}ms` }} />
                </span>
              ))}
            </div>
          </div>
        </div>
        <ol className="pdemo-steps">
          {steps.map((s, i) => (
            <li key={i}>
              <button type="button" aria-current={index === i ? 'step' : undefined} onClick={() => go(i)}>
                {s.tag && <b>{s.tag}</b>}
                <span>{s.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
