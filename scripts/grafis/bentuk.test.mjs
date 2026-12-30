// node --test scripts/grafis/bentuk.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { cekDaftar } from './bentuk.mjs';
const b = (l, t, w = 180, h = 28) => ({ l, t, r: l + w, b: t + h });

// Layouts of real graphics that went live on 2026-12-29 and 12-30 and were replaced on 12-31.
test('icon rows are rejected (bag-in-bag-organizer-pocket-map)', () => {
  const rows = [170, 360, 550, 740, 930].flatMap((y) => [b(260, y, 220), b(260, y + 44, 330)]);
  assert.match(cekDaftar(rows).join(), /list layout/);
});
test('bullet columns are rejected (felt-vs-nylon-bag-organizer-insert)', () => {
  assert.match(cekDaftar([540, 610, 680, 750, 820].flatMap((y) => [b(80, y, 260), b(450, y, 240)])).join(), /list layout/);
});
test('caption grid is rejected even with only two rows (mudroom-storage-needed-per-person)', () => {
  const grid = [450, 830].flatMap((y) => [b(140, y, 120), b(520, y, 120), b(100, y + 36, 200), b(480, y + 36, 200)]);
  assert.match(cekDaftar(grid).join(), /grid layout/);
});
test('labels placed on objects in a scene pass', () => {
  assert.deepEqual(cekDaftar([b(330, 210, 330), b(470, 540, 160), b(520, 573, 200), b(112, 600, 300), b(200, 812, 230), b(180, 845, 260), b(520, 850, 150)]), []);
});
