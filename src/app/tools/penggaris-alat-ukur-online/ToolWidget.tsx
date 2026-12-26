'use client';
import { useState, useSyncExternalStore, type MouseEvent } from 'react';
import {
  DEFAULT_PX_PER_MM,
  MAX_PX_PER_MM,
  MIN_PX_PER_MM,
  MM_PER_INCH,
  REFERENCES,
  clampScale,
  fromStored,
  tickPath,
  toStored,
  type ReferenceKey,
} from '@/lib/ruler';
import { widgetButtonRowStyle, widgetCardStyle } from '../tool-ui';

const KEY = 'sesoris-ruler-scale';
const CHANGED = 'sesoris-ruler-changed';
const LENGTH_MM = 300;
const INCHES = 11;
const PAD = 14;
const HEIGHT = 132;

function subscribe(onChange: () => void) {
  const events = ['resize', 'storage', CHANGED];
  events.forEach((e) => window.addEventListener(e, onChange));
  return () => events.forEach((e) => window.removeEventListener(e, onChange));
}
function readScale(): string {
  let saved = '';
  try { saved = localStorage.getItem(KEY) ?? ''; } catch { /* storage blocked: default scale */ }
  return `${saved}|${window.devicePixelRatio || 1}`;
}

const round = (n: number, digits: number) => String(Number(n.toFixed(digits)));
const labelStyle = { display: 'block', marginBottom: '4px', fontWeight: 600, fontSize: '14px', color: 'var(--ink)' } as const;

export default function ToolWidget() {
  const [saved, dprText] = useSyncExternalStore(subscribe, readScale, () => '|1').split('|');
  const dpr = Number(dprText);
  const stored = fromStored(saved || null, dpr);
  const [draft, setDraft] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [reference, setReference] = useState<ReferenceKey>('card');
  const [mm, setMm] = useState(50);
  const [typed, setTyped] = useState<{ unit: 'cm' | 'in'; text: string } | null>(null);

  const scale = draft ?? stored ?? DEFAULT_PX_PER_MM;
  const ref = REFERENCES[reference];
  const width = LENGTH_MM * scale + PAD * 2;

  function save() {
    try {
      localStorage.setItem(KEY, toStored(scale, dpr));
      window.dispatchEvent(new Event(CHANGED));
      setDraft(null);
      setMessage('Saved. This browser will open the ruler at this size next time.');
    } catch {
      setMessage('Your browser blocks storage, so this size lasts until you close the page.');
    }
    setOpen(false);
  }
  function reset() {
    try { localStorage.removeItem(KEY); } catch { /* nothing was stored */ }
    window.dispatchEvent(new Event(CHANGED));
    setDraft(null);
    setMessage('Calibration cleared. The ruler is back to the estimated size.');
  }
  function place(e: MouseEvent<SVGSVGElement>) {
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left - PAD;
    setTyped(null);
    setMm(Math.min(LENGTH_MM, Math.max(0, Math.round((x / scale) * 2) / 2)));
  }
  function type(unit: 'cm' | 'in', text: string) {
    setTyped({ unit, text });
    const n = Number(text);
    if (text && n >= 0) setMm(Math.min(LENGTH_MM, n * (unit === 'cm' ? 10 : MM_PER_INCH)));
  }

  return (
    <section style={{ ...widgetCardStyle, margin: '0 0 32px', padding: '16px' }} aria-labelledby="ruler-title">
      <h2 id="ruler-title" style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
        On-screen ruler: cm, mm and inches
      </h2>
      <p style={{ fontSize: '14px', lineHeight: 1.5, color: 'var(--ink-2)', margin: '0 0 12px' }} data-calibrated={stored !== null}>
        {draft !== null
          ? 'Adjusting the size now.'
          : stored !== null
            ? 'Calibrated for this screen.'
            : 'Estimated size. Calibrate with a bank card before you trust a measurement.'}
      </p>

      <div
        className="ruler-scroll"
        role="region"
        aria-label="Ruler, scroll sideways to see all 30 cm"
        tabIndex={0}
        style={{ overflowX: 'auto', margin: '0 -16px', background: '#fff', borderBlock: '1px solid var(--line)' }}
      >
        <svg
          width={width}
          height={HEIGHT}
          onClick={place}
          role="img"
          aria-label="Ruler with centimeters and millimeters on the top edge and inches on the bottom edge"
          style={{ display: 'block', maxWidth: 'none', cursor: 'crosshair' }}
        >
          <g transform={`translate(${PAD} 0)`} stroke="var(--ink)" strokeWidth="1" fill="none">
            <path data-ruler="mm" d={tickPath(LENGTH_MM, 1, scale, 0, 1, (i) => (i % 10 === 0 ? 30 : i % 5 === 0 ? 21 : 13))} />
            <path data-ruler="inch" d={tickPath(INCHES * 16, MM_PER_INCH / 16, scale, HEIGHT, -1, (i) => (i % 16 === 0 ? 30 : i % 8 === 0 ? 23 : i % 4 === 0 ? 17 : i % 2 === 0 ? 12 : 8))} />
          </g>
          <g transform={`translate(${PAD} 0)`} fill="var(--ink)" fontSize="14" fontWeight="600" textAnchor="middle">
            {Array.from({ length: LENGTH_MM / 10 + 1 }, (_, i) => (
              <text key={`c${i}`} x={i * 10 * scale} y={46}>{i}</text>
            ))}
            {Array.from({ length: INCHES + 1 }, (_, i) => (
              <text key={`i${i}`} x={i * MM_PER_INCH * scale} y={HEIGHT - 36}>{i}</text>
            ))}
          </g>
          <g transform={`translate(${PAD} 0)`} fill="var(--ink-muted)" fontSize="12">
            <text x="10" y={60}>cm</text>
            <text x="10" y={HEIGHT - 50}>inches</text>
          </g>
          <line x1={PAD + mm * scale} x2={PAD + mm * scale} y1="0" y2={HEIGHT} stroke="var(--accent-ink)" strokeWidth="2" data-ruler="line" />
        </svg>
      </div>

      <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--ink-2)', margin: '12px 0' }}>
        Line up one end of the object with 0, then tap the ruler at the other end.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}>
        <div>
          <label htmlFor="ruler-cm" style={labelStyle}>Length in cm</label>
          <input
            id="ruler-cm" className="field" style={{ width: '100%' }} type="number" inputMode="decimal" min="0" max={LENGTH_MM / 10} step="0.1"
            value={typed?.unit === 'cm' ? typed.text : round(mm / 10, 2)}
            onChange={(e) => type('cm', e.target.value)} onBlur={() => setTyped(null)}
          />
        </div>
        <div>
          <label htmlFor="ruler-in" style={labelStyle}>Length in inches</label>
          <input
            id="ruler-in" className="field" style={{ width: '100%' }} type="number" inputMode="decimal" min="0" max={round(LENGTH_MM / MM_PER_INCH, 2)} step="0.01"
            value={typed?.unit === 'in' ? typed.text : round(mm / MM_PER_INCH, 2)}
            onChange={(e) => type('in', e.target.value)} onBlur={() => setTyped(null)}
          />
        </div>
      </div>
      <output htmlFor="ruler-cm ruler-in" style={{ display: 'block', marginTop: '10px', fontWeight: 600, color: 'var(--ink)' }}>
        {round(mm / 10, 2)} cm = {round(mm, 1)} mm = {round(mm / MM_PER_INCH, 2)} in
      </output>

      <div style={widgetButtonRowStyle}>
        <button type="button" className={open ? 'btn btn-outline' : 'btn btn-primary'} aria-expanded={open} aria-controls="ruler-calibrate" onClick={() => { setOpen(!open); setDraft(null); setMessage(''); }}>
          {open ? 'Cancel calibration' : stored !== null ? 'Calibrate again' : 'Calibrate the ruler'}
        </button>
        {stored !== null && !open && (
          <button type="button" className="btn btn-outline" onClick={reset}>Clear calibration</button>
        )}
      </div>
      <p role="status" style={{ fontSize: '14px', color: 'var(--ink-2)', margin: message ? '10px 0 0' : 0 }}>{message}</p>

      {open && (
        <div id="ruler-calibrate" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--line)' }}>
          <h3 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--ink)', marginBottom: '10px' }}>Match a real object</h3>
          <label htmlFor="ruler-ref" style={labelStyle}>Object you have at hand</label>
          <select id="ruler-ref" className="field" style={{ width: '100%' }} value={reference} onChange={(e) => setReference(e.target.value as ReferenceKey)}>
            {Object.entries(REFERENCES).map(([key, r]) => (
              <option key={key} value={key}>{r.label} ({r.lengthMm.toFixed(2)} mm {key === 'card' ? 'long' : 'across'})</option>
            ))}
          </select>
          <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--ink-2)', margin: '12px 0' }}>
            {reference === 'card'
              ? 'Hold the card upright against the screen with its top edge on the top of the green shape. Move the slider until the bottom edges match.'
              : 'Hold the coin against the screen over the green circle. Move the slider until the edges match.'}
          </p>
          <label htmlFor="ruler-size" style={labelStyle}>Size on screen</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button type="button" className="btn btn-outline" aria-label="Slightly smaller" onClick={() => setDraft(clampScale(scale - 0.01))}>-</button>
            <input
              id="ruler-size" type="range" min={MIN_PX_PER_MM} max={MAX_PX_PER_MM} step="0.01" value={scale}
              aria-valuetext={`${round(scale * MM_PER_INCH, 0)} pixels per inch`}
              onChange={(e) => setDraft(Number(e.target.value))}
              style={{ flex: 1, minWidth: 0, height: '44px', accentColor: 'var(--brand)' }}
            />
            <button type="button" className="btn btn-outline" aria-label="Slightly larger" onClick={() => setDraft(clampScale(scale + 0.01))}>+</button>
          </div>
          <div style={{ ...widgetButtonRowStyle, marginTop: '12px' }}>
            <button type="button" className="btn btn-primary" onClick={save}>Save this size</button>
          </div>
          <div
            data-ruler="reference"
            aria-hidden
            style={{
              boxSizing: 'border-box',
              width: `${ref.widthMm * scale}px`,
              maxWidth: reference === 'card' ? '100%' : undefined,
              height: `${ref.lengthMm * scale}px`,
              margin: '20px auto 0',
              background: 'var(--brand-tint)',
              border: '1px solid var(--brand)',
              borderRadius: reference === 'card' ? `${3.18 * scale}px` : '50%',
            }}
          />
        </div>
      )}
    </section>
  );
}
