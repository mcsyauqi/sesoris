import { C, W, judul, adegan, T, R, O, P, L, G, panah, pita, sepatu, bot, tetes, boks } from '../benda.mjs';
const kotak = (x, y, w, h, f, s, sz) => R(x, y - h, w, h, f, 4) + R(x - 5, y - h, w + 10, 22, C.utama, 4) + T(x + 22, y - h + 47, s, { a: 'start', s: 26, b2: 500, lh: 29 });
const hak = (x, y, f, s = 1) => G(x, y, P('M4-64c10 20 34 38 66 44 16 3 22 10 22 20H56C40-4 26-16 16-26V0H8Z', f), s);
const bening = (x, y, f) => R(x, y - 74, 128, 74, '#ffffffcc', 6, `stroke="${W.biruTua}" stroke-width="4"`) + sepatu(x + 18, y - 8, f);
export default [
  { nama: 'shoe-box-sizes-stacked-to-scale', h: 960, bg: C.latar2, logo: { terang: 1 },
    alt: 'Five shoe boxes stacked to scale by a tape: boots up to 16 inches long and 6 or more tall, flats up to 13 by 4.5, men\'s shoes up to 14 by 5, heels up to 13 by 5.5 and kids\' shoes up to 10 by 3.5 inches. Sizes from ParcelPath',
    html: judul('One box size will not fit<br>every pair at home') + adegan(960, `
      ${R(0, 580, 800, 220, W.kayu)}${R(0, 570, 800, 14, '#fff')}
      ${kotak(30, 572, 384, 144, '#D9AE7E', ['Boots', '16 long, 6 or more tall'])}${kotak(54, 428, 312, 108, '#E3C093', ['Flats', '13 long, 4.5 tall'])}
      ${kotak(430, 572, 336, 120, '#D9AE7E', ["Men's shoes", '14 long, 5 tall'])}${kotak(446, 452, 312, 132, '#E3C093', ['Heels', '13 long, 5.5 tall'])}${kotak(488, 320, 240, 84, '#D9AE7E', ["Kids' shoes", '10 long, 3.5 tall'])}
      ${bot(92, 320, W.kayuTua, 1.5)}${bot(216, 320, W.kayuTua, 1.5)}
      ${sepatu(500, 236, C.aksen, 1.25)}${hak(624, 236, C.utama, 1.15)}
      ${pita(30, 606, 384, 0, 36)}${T(222, 690, '16 inches')}
      ${T(446, 640, ['Largest sizes, in inches', 'Source: ParcelPath'], { a: 'start', s: 26 })}`) },
  { nama: 'wet-shoes-on-a-tray-dry-pairs-in-boxes', h: 1080, bg: C.muda, logo: { terang: 1 },
    alt: 'Open closet with lidded boxes of off-season pairs on the top shelf, weekly sneakers in clear drop-front boxes at eye level, flats in a divided box and boots in a long tote at the bottom. Outside the closet, wet shoes drip on a tray',
    html: judul('Dry pairs go in a box,<br>wet pairs wait on a tray') + adegan(1080, `
      ${R(0, 800, 800, 120, W.kayu)}
      ${R(36, 20, 500, 780, W.kayuTua, 8)}${R(54, 38, 464, 744, W.terang)}
      ${R(54, 200, 464, 16, W.kayuMid)}${R(54, 440, 464, 16, W.kayuMid)}${R(54, 610, 464, 16, W.kayuMid)}
      ${boks(74, 200, 130, 70, C.aksenMuda, C.aksen)}${boks(220, 200, 130, 70, C.aksenMuda, C.aksen)}${boks(366, 200, 130, 70, C.aksenMuda, C.aksen)}${T(286, 90, 'Off-season: lidded box')}
      ${bening(72, 440, C.aksen)}${bening(208, 440, C.utama)}${bening(344, 440, W.biruTua)}${bening(140, 358, W.bata)}${bening(276, 358, C.tengah)}${T(286, 262, 'Weekly: drop-front', { c: C.utama })}
      ${R(76, 536, 260, 74, C.tengah, 8)}${[0, 1, 2].map((i) => R(86 + i * 82, 546, 74, 56, W.terang, 4) + G(92 + i * 82, 596, P('M0 0C0-22 20-26 30-10 40-4 60-10 62 0Z', [W.bata, C.aksen, W.biruTua][i]))).join('')}${T(352, 560, ['Flats: split', 'the box'], { a: 'start', s: 26 })}
      
      ${R(74, 704, 330, 74, '#D8ECF5aa', 10, `stroke="${W.biruTua}" stroke-width="5"`)}${R(66, 690, 346, 20, C.utama, 7)}${G(190, 770, bot(0, 0, W.kayuTua, .62), 1, -90)}${G(330, 770, bot(0, 0, W.kayuTua, .62), 1, -90)}${T(286, 664, 'Boots: long tote')}
      ${sepatu(566, 788, W.bata, 1.15)}${sepatu(672, 788, W.bata, 1.0)}${P('M552 786h232l-12 22H564Z', W.abuTua)}
      ${tetes(596, 690)}${tetes(650, 660, 1.2)}${tetes(720, 690)}${T(662, 590, ['Wet today:', 'tray first'], { c2: C.aksenTua })}
      ${T(48, 872, 'Nothing damp goes under a lid', { a: 'start' })}`) },
];
