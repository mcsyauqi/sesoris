import { C, W, judul, adegan, T, R, O, P, L, G, boks, keranjang, wadah, orang, jamDinding, kabinet } from '../benda.mjs';
const label = (x, y) => R(x, y - 92, 74, 92, C.gelap, 10) + R(x + 11, y - 80, 52, 26, C.muda, 4) + O(x + 20, y - 36, 6, '#fff') + O(x + 37, y - 36, 6, '#fff') + O(x + 54, y - 36, 6, '#fff') + R(x + 74, y - 46, 40, 20, '#fff', 2, `stroke="${C.ink}" stroke-width="2"`);
export default [
  { nama: 'closet-kit-cost-vs-organizer-hours', h: 1000, bg: C.latar2, logo: { terang: 1 },
    alt: 'One closet, two bills: a shelf with four lidded boxes, a set of small drawer boxes, three cube bins and a label maker adds up to $83.91, while an organizer working four hours at $55 to $100 an hour costs $220 to $400',
    html: judul('One closet: an $84 kit<br>or $220 to $400 of help') + adegan(1000, `
      ${R(0, 0, 800, 700, W.terang)}${R(0, 700, 800, 140, W.kayu)}
      ${kabinet(36, 720, 392, 560, W.kayu, '#fff')}${R(52, 340, 360, 14, W.kayu)}${R(52, 522, 360, 14, W.kayu)}
      ${[60, 148, 236, 324].map((x) => wadah(x + 6, 338, 72, 96, .7, C.tengah)).join('')}
      ${T(232, 214, '4 boxes, $27.96')}
      ${[66, 126, 186].map((x) => boks(x, 520, 54, 34, C.muda, C.utama) + boks(x, 478, 54, 34, C.muda, C.utama)).join('')}${label(290, 520)}
      ${T(152, 396, '6 small, $8.99', { s: 27 })}${T(338, 396, '$34.99', { s: 27 })}
      ${[64, 184, 304].map((x) => keranjang(x, 704, 100, 92, W.kayu)).join('')}
      ${T(232, 582, '3 cube bins, $11.97')}
      ${R(470, 40, 294, 320, '#fff', 16)}${jamDinding(617, 126, 62, 4, 0)}
      ${T(617, 240, ['4 hours at $55', 'to $100 an hour'], { s: 28 })}${T(617, 324, '$220 to $400', { s: 32, c: C.aksenTua })}
      ${orang(617, 700, { s: 1 })}
      ${T(232, 774, 'Kit total: $83.91', { s: 30 })}${T(617, 742, 'Plus the boxes', { s: 28 })}`) },
];
