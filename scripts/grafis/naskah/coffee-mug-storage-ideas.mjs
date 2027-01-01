import { C, W, judul, adegan, T, R, O, P, L, G, panah, pita, mug, uap } from '../benda.mjs';
const M = [C.utama, C.aksen, W.biruTua, W.bata, C.tengah, C.aksenTua];
const lemari = (x, y, lb, n) => R(x, y - 150, lb * 17, 150, W.kayu, 6) + R(x + 13, y - 137, lb * 17 - 26, 124, W.terang) + Array.from({ length: n }, (_, i) => mug(x + 17 + i * 85, y - 13, M[i], .97)).join('');
export default [
  { nama: 'five-inches-of-shelf-for-every-mug', h: 1130, bg: C.latar2, logo: { terang: 1 },
    alt: 'A mug 3.5 inches across grows to 4.6 inches with its handle. Cabinets drawn to scale hold one row of four mugs at 24 inches wide, five at 30 inches and six at 36 inches, at 5 inches of shelf per mug',
    html: judul('The handle makes it<br>5 inches for every mug') + adegan(1130, `
      ${R(0, 300, 800, 20, W.kayuTua)}${R(0, 320, 800, 650, C.muda)}
      ${G(60, 300, mug(0, 0, C.aksen, 3.5))}${uap(168, 74, .9)}${T(168, 210, ['3.5 in.'], { s: 34 })}
      ${pita(60, 326, 287, 0, 26)}${T(204, 390, '4.6 in. with the handle', { s: 27 })}
      ${T(400, 60, ['The cup is small.', 'The handle takes the', 'extra inch.'], { a: 'start', s: 27 })}${panah(440, 158, 362, 190, C.aksenTua, .2)}
      ${lemari(376, 540, 24, 4)}${T(580, 372, '24 in. cabinet: 4 mugs', { s: 27 })}
      ${lemari(40, 716, 30, 5)}${T(664, 640, ['30 in.', '5 mugs'], { c2: C.aksenTua, s: 32, lh: 40 })}
      ${lemari(40, 888, 36, 6)}${T(722, 800, ['36 in.', '6 mugs'], { c2: C.aksenTua, s: 28, lh: 38 })}`) },
  { nama: 'small-kitchen-four-places-for-mugs', h: 1120, bg: C.aksenMuda, logo: { terang: 1 },
    alt: 'One small kitchen with four mug spots: a riser doubles a full cabinet, a rail holds mugs on the wall, a mug tree stands on the counter for renters and a deep drawer under it keeps mugs within easy reach',
    html: judul('One small kitchen has<br>four spots for mugs') + adegan(1120, `
      ${R(0, 0, 800, 960, W.terang)}${R(0, 850, 800, 110, W.kayu)}
      ${R(30, 20, 360, 330, W.kayu, 8)}${R(48, 38, 324, 294, '#fff')}${[[66, 0], [162, 1], [262, 2]].map(([x, i]) => mug(x, 332, M[i], .95)).join('')}${L('M62 332V250H358V332', W.abuTua, 9)}${[[72, 3], [168, 4], [264, 5]].map(([x, i]) => mug(x, 246, M[i], .95)).join('')}
      ${T(210, 96, ['Full cabinet?', 'Add a riser'], { c2: C.utama })}
      ${R(436, 118, 330, 16, W.kayuTua, 6)}${[0, 1, 2].map((i) => L(`M${490 + i * 108} 134v22q0 14-12 14`, C.ink, 6) + G(442 + i * 108, 236, mug(0, 0, M[i + 1], .95))).join('')}
      ${T(600, 50, ['No cabinet left?', 'Hang a rail'], { c2: C.utama })}
      ${R(0, 560, 800, 26, W.kayuTua)}${R(20, 586, 760, 264, C.utama)}
      ${R(70, 396, 150, 164, C.ink, 12)}${R(90, 440, 110, 90, W.abuMuda, 4)}${R(104, 410, 82, 14, W.abu, 6)}${mug(118, 530, '#fff', .7)}
      ${R(566, 548, 150, 14, W.kayuTua, 5)}${R(634, 300, 14, 250, W.kayuTua, 5)}${L('M641 350l-62-28M641 350l62-28M641 440l-62-28M641 440l62-28', W.kayuTua, 10)}${mug(538, 394, M[3], .8)}${mug(692, 394, M[0], .8)}${mug(538, 490, M[4], .8)}${mug(692, 490, M[1], .8)}
      ${T(390, 430, ['Renting?', 'Stand a tree'], { c2: C.utama })}${panah(470, 470, 524, 490, C.aksen, -.2)}
      ${R(60, 620, 520, 150, W.kayu, 6)}${R(78, 636, 484, 90, C.gelap, 4)}${[0, 1, 2, 3, 4].map((i) => mug(92 + i * 94, 744, M[i], 1.05)).join('')}${R(40, 716, 560, 92, '#fff', 8)}${R(270, 750, 100, 18, C.ink, 9)}
      ${R(620, 610, 140, 210, C.utamaTua, 6)}${O(640, 714, 8, C.aksenMuda)}
      ${T(48, 914, 'Hard to reach? Use a deep drawer', { a: 'start' })}`) },
];
