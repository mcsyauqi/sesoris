import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, matahari, pita } from '../benda.mjs';
const F = [C.utama, C.aksen, W.biruTua, C.aksenMuda, W.bata, C.tengah, C.utamaTua, '#F4F9F6'];
const lp = (x, y, w, h, k = 0) => Array.from({ length: Math.floor(w / 9) }, (_, i) => R(x + i * 9, y - h + ((i * 7 + k) % 3) * 3, 8, h - ((i * 7 + k) % 3) * 3, F[(i * 5 + k) % 8])).join('');
const piring = (x, y, r) => O(x, y, r, C.ink) + O(x, y, r * .72, 'none', `stroke="#ffffff33" stroke-width="3"`) + O(x, y, r * .34, C.aksen) + O(x, y, r * .06, '#fff');
const timbangan = (x, y, w, s) => R(x, y, w, 20, W.abuTua, 6) + P(`M${x + 20} ${y + 20}h${w - 40}l14 50H${x + 6}Z`, C.gelap) + T(x + w / 2, y + 58, s, { c: '#fff', s: 30 });
export default [
  { nama: 'records-get-heavy-as-the-row-grows', h: 1090, bg: C.latar2, logo: { terang: 1 },
    alt: 'Record collections on scales: a crate of 50 records weighs about 28 pounds, a cube shelf with 200 weighs about 110 pounds, and a steel shelf fixed to the wall studs holds 500 records at about 275 pounds',
    html: judul('Fifty records weigh 28 lb,<br>five hundred weigh 275') + adegan(1090, `
      ${lp(66, 150, 180, 130)}${R(50, 76, 214, 92, W.kayu, 6)}${L('M50 106H264M50 138H264', W.kayuTua, 4)}${R(124, 90, 66, 14, W.kayuTua, 7)}${timbangan(50, 168, 214, '28 lb')}${T(157, 282, ['50 records:', 'a crate'])}
      ${R(40, 420, 280, 280, W.kayuTua, 6)}${[0, 1].flatMap((i) => [0, 1].map((k) => R(54 + i * 130, 434 + k * 130, 122, 122, W.terang) + lp(58 + i * 130, 556 + k * 130, 112, 108, i * 3 + k))).join('')}${timbangan(40, 700, 280, '110 lb')}${T(180, 816, ['200 records: cube', 'shelf or low cabinet'])}
      ${R(370, 30, 18, 770, W.kayuMid)}${R(742, 30, 18, 770, W.kayuMid)}${[0, 1, 2, 3, 4].map((i) => lp(394, 176 + i * 138, 342, 112, i * 2) + R(370, 176 + i * 138, 390, 16, W.abuTua, 3)).join('')}${[50, 740].map((y) => O(379, y + 2, 7, C.ink) + O(751, y + 2, 7, C.ink)).join('')}${timbangan(370, 740, 390, '275 lb')}
      ${T(566, 46, 'Fixed to the studs', { s: 26 })}${T(566, 850, '500: steel shelf or wall')}`) },
  { nama: 'record-shelf-dividers-keep-albums-straight', h: 1130, bg: C.gelap, logo: { terang: 1 },
    alt: 'Long record shelf screwed to the wall with a divider every 4 to 6 inches so albums stand straight up. Below, a side view shows a shelf more than 12 inches deep hiding the sleeve, and a row without dividers leaning in the sun is crossed out',
    html: judul('A divider every 4 to 6 in.<br>keeps records straight', '#fff') + adegan(1130, `
      ${R(0, 0, 800, 480, C.muda)}${R(36, 100, 728, 300, W.kayuTua, 6)}${R(54, 118, 692, 264, C.gelap)}
      ${[0, 1, 2, 3, 4].map((i) => lp(60 + i * 138, 382, 126, 212, i * 3) + (i ? R(50 + i * 138, 118, 9, 264, W.abuMuda) : '')).join('')}${O(70, 130, 7, W.abu)}${O(730, 130, 7, W.abu)}
      ${pita(188, 62, 138, 0, 26)}${T(257, 48, '4 to 6 in.')}${T(560, 70, 'Screwed to the wall')}${panah(700, 78, 728, 122, C.aksen, -.2)}
      ${T(400, 446, 'Rated above 44 lb for every foot')}
      ${R(40, 540, 330, 20, W.kayu)}${R(40, 800, 330, 20, W.kayu)}${R(40, 540, 18, 280, W.kayu)}${R(66, 562, 264, 238, C.aksen, 3)}${piring(198, 682, 58)}${T(198, 606, 'Side view')}${T(198, 780, 'Over 12 in. deep')}
      ${R(440, 790, 330, 22, W.kayu)}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => R(470 + i * 20, 590, 16, 200, F[i % 8], 2, `transform="rotate(${14 + i * 2} ${478 + i * 20} 790)"`)).join('')}${matahari(480, 560, 26)}${silang(742, 560, 28)}
      ${T(610, 860, 'Leaning warps them', { c: '#fff', s: 27 })}${T(48, 872, 'The sleeve sits fully inside', { a: 'start', c: '#fff', s: 27 })}`) },
];
