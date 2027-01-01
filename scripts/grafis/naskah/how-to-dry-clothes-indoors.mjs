import { C, W, judul, adegan, T, R, O, P, L, G, panah, kipas, angin, lipat, tetes } from '../benda.mjs';
const kaos = (x, y, f, s = 1) => G(x, y, P('M-34 0h68l40 30-18 30-20-12V134H-36V48L-56 60-74 30Z', f) + P('M-16 0q16 20 32 0Z', '#00000033'), s);
export default [
  { nama: 'fan-and-gaps-dry-clothes-faster', h: 1090, bg: C.latar2, logo: { terang: 1 },
    alt: 'Laundry room on a winter day: shirts hang with a gap between them on a rack while a fan blows along it, a dehumidifier collects water, the window is open a crack, the washer runs a second spin and dry pieces are already folded',
    html: judul('Air between the pieces<br>dries a rack faster') + adegan(1090, `
      ${R(0, 0, 800, 760, W.terang)}${R(0, 760, 800, 170, W.kayu)}${R(0, 750, 800, 14, '#fff')}
      ${R(556, 24, 200, 220, '#BFDDEA', 4, `stroke="#fff" stroke-width="16"`)}${L('M656 24V244', '#fff', 10)}${[[590, 70], [620, 150], [700, 90], [730, 180], [690, 210], [600, 210]].map(([a, b]) => O(a, b, 7, '#fff')).join('')}${P('M556 24l-46 24v230l46-34Z', '#9CC7DA', `stroke="#fff" stroke-width="8"`)}
      ${T(656, 300, 'Window open a crack', { s: 26 })}
      ${T(250, 50, 'Thin: 1 inch apart. Thick: a hand', { s: 26 })}
      ${L('M50 90H470M70 90V60M450 90V60', W.abuTua, 10)}${kaos(112, 94, W.bata, .78)}${kaos(260, 94, C.utama, .78)}${kaos(408, 94, W.biruTua, .78)}
      ${L('M150 180h72M150 170v20M222 170v20M298 180h72M298 170v20M370 170v20', C.aksen, 5)}
      ${L('M70 90L150 430M450 90L370 430', W.abuTua, 9)}${L('M120 300H400', W.abuTua, 8)}${R(160, 300, 54, 92, C.aksenMuda, 4)}${R(300, 300, 54, 92, C.tengah, 4)}
      ${kipas(650, 530, 1.1)}${R(560, 530, 180, 16, W.kayuTua, 4)}${R(576, 546, 14, 214, W.kayuTua)}${R(710, 546, 14, 214, W.kayuTua)}${angin(454, 356, 84)}${T(482, 466, ['Fan along', 'the rack'])}
      ${R(40, 480, 220, 280, '#fff', 12, `stroke="${W.abu}" stroke-width="6"`)}${R(60, 498, 70, 26, C.utama, 5)}${O(150, 640, 80, W.abu)}${O(150, 640, 64, W.biru)}${L('M112 640a38 38 0 1 1 38 38M138 666l12 12-14 12', C.aksen, 9)}${T(184, 520, '2x', { s: 30, a: 'start' })}${T(150, 808, 'Spin twice')}
      ${R(320, 540, 170, 220, W.abuMuda, 14)}${L('M346 570h118M346 590h118M346 610h118', W.abuTua, 6)}${R(342, 640, 126, 96, '#fff', 8)}${R(342, 680, 126, 56, W.biruTua, 8)}${tetes(405, 668, .7)}${T(405, 808, 'Dehumidifier')}
      ${lipat(590, 756, 120, C.aksen)}${lipat(590, 720, 120, C.tengah)}${lipat(590, 684, 120, W.bata)}${T(650, 808, 'Dry? Fold it')}`) },
];
