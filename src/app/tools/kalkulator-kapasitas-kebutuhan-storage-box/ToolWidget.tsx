'use client';
import { useState } from 'react';
import { widgetButtonRowStyle, widgetCardStyle, widgetResultStyle, widgetTitleStyle } from '../tool-ui';

const PACKING = 0.75;
const ITEMS = [
  { id: 'clothes', label: 'Clothes (pieces)', liters: 1.5, example: 30 },
  { id: 'comforters', label: 'Thick comforters or quilts', liters: 49, example: 2 },
  { id: 'books', label: 'Books', liters: 1, example: 15 },
  { id: 'shoes', label: 'Pairs of shoes', liters: 3, example: 5 },
  { id: 'small', label: 'Other small items', liters: 0.5, example: 20 },
];
const SIZES = [30, 50, 66, 80, 100, 120];
const SIDES = ['Length', 'Width', 'Height'];

const labelStyle = { display: 'block', marginBottom: '4px', fontWeight: 600, fontSize: '15px', color: 'var(--ink)' } as const;
const full = { width: '100%' } as const;

export default function ToolWidget() {
  const [size, setSize] = useState('50');
  const [unit, setUnit] = useState<'in' | 'cm'>('in');
  const [sides, setSides] = useState(['', '', '']);
  const [counts, setCounts] = useState<Record<string, string>>({});

  const perUnit = unit === 'in' ? 2.54 : 1;
  const measured = sides.reduce((v, s) => v * Math.max(0, Number(s) || 0) * perUnit, 1) / 1000;
  const box = size === 'custom' ? measured : Number(size);
  const total = ITEMS.reduce((sum, i) => sum + Math.max(0, Math.floor(Number(counts[i.id]) || 0)) * i.liters, 0);
  const boxes = box > 0 ? Math.ceil(total / (box * PACKING)) : 0;

  function reset() {
    setSize('50');
    setSides(['', '', '']);
    setCounts({});
  }

  return (
    <section style={widgetCardStyle} aria-labelledby="storage-calc-title">
      <h2 id="storage-calc-title" style={widgetTitleStyle}>How many boxes do you need?</h2>
      <div style={{ display: 'grid', gap: '16px' }}>
        <div>
          <label htmlFor="boxLiter" style={labelStyle}>Box capacity</label>
          <select id="boxLiter" className="field" style={full} value={size} onChange={(e) => setSize(e.target.value)}>
            {SIZES.map((s) => (
              <option key={s} value={s}>{s} L ({(s / 3.785412).toFixed(0)} gal)</option>
            ))}
            <option value="custom">Work it out from the box dimensions</option>
          </select>
        </div>
        {size === 'custom' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '12px' }}>
              {SIDES.map((name, i) => (
                <div key={name}>
                  <label htmlFor={`side-${i}`} style={labelStyle}>{name}</label>
                  <input id={`side-${i}`} className="field" style={full} type="number" min="0" step="0.1" inputMode="decimal" value={sides[i]} onChange={(e) => setSides(sides.map((s, n) => (n === i ? e.target.value : s)))} />
                </div>
              ))}
              <div>
                <label htmlFor="side-unit" style={labelStyle}>Unit</label>
                <select id="side-unit" className="field" style={full} value={unit} onChange={(e) => setUnit(e.target.value as 'in' | 'cm')}>
                  <option value="in">inches</option>
                  <option value="cm">cm</option>
                </select>
              </div>
            </div>
            <p style={{ margin: '10px 0 0', fontSize: '15px', color: 'var(--ink-2)' }}>
              {measured > 0
                ? `This box holds about ${measured.toFixed(1)} L (${(measured / 3.785412).toFixed(1)} gal). Use inside dimensions if you have them.`
                : 'Enter all three sides to get the capacity in liters and gallons.'}
            </p>
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          {ITEMS.map((i) => (
            <div key={i.id}>
              <label htmlFor={i.id} style={labelStyle}>{i.label}</label>
              <input id={i.id} className="field" style={full} type="number" min="0" inputMode="numeric" placeholder={`e.g. ${i.example}`} value={counts[i.id] ?? ''} onChange={(e) => setCounts({ ...counts, [i.id]: e.target.value })} />
            </div>
          ))}
        </div>
      </div>
      <div role="status" style={widgetResultStyle}>
        {total === 0 ? (
          'Enter at least one item above and the number of boxes appears here.'
        ) : box === 0 ? (
          'Enter the box dimensions to see how many you need.'
        ) : (
          <>
            <strong>Boxes needed: {boxes} x {Number(box.toFixed(1))} L</strong>
            <br />
            Estimated volume of your items: {total.toFixed(1)} L
            <br />
            <small style={{ color: 'var(--ink-muted)' }}>Assumes 75% of each box is filled, because items leave gaps.</small>
          </>
        )}
      </div>
      <div style={widgetButtonRowStyle}>
        <button type="button" className="btn btn-outline" onClick={reset}>Reset</button>
      </div>
    </section>
  );
}
