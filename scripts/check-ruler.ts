// Runnable check for the on-screen ruler math. `npx tsx scripts/check-ruler.ts`
import assert from 'node:assert';
import { DEFAULT_PX_PER_MM, MAX_PX_PER_MM, REFERENCES, fromStored, tickPath, toStored } from '../src/lib/ruler';

const near = (a: number, b: number, tol = 0.01) => assert.ok(Math.abs(a - b) < tol, `${a} is not close to ${b}`);

// 1 cm = 96 / 2.54 CSS px, 1 in = 96 CSS px before calibration.
near(DEFAULT_PX_PER_MM * 10, 37.795);
near(DEFAULT_PX_PER_MM * 25.4, 96);

// A calibrated card keeps its physical size when the browser zoom changes.
const css = 460 / REFERENCES.card.lengthMm; // the user matched the card at 460 CSS px, dpr 1
const saved = toStored(css, 1);
near(fromStored(saved, 1)! * REFERENCES.card.lengthMm, 460, 0.05);
near(fromStored(saved, 1.25)! * 1.25 * REFERENCES.card.lengthMm, 460, 0.05);

// Nothing stored, or broken storage, falls back to the default scale.
for (const bad of [null, '', 'abc', '-3', '0']) assert.equal(fromStored(bad, 1), null);
assert.equal(fromStored('999', 1), MAX_PX_PER_MM);

// 30 cm has 301 millimeter ticks and the last one sits exactly at 300 mm.
const d = tickPath(300, 1, 4, 0, 1, () => 10);
assert.equal(d.split('M').length - 1, 301);
assert.ok(d.endsWith('M1200.00 0v10'));

console.log('ruler math OK');
