import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, pita } from '../benda.mjs';
const F = [C.utama, C.aksen, W.biruTua, W.bata, C.tengah, W.kayuTua];
const tegak = (x, y, w, h, f) => R(x, y - h, w, h, f, 3) + R(x + w * .28, y - h * .84, w * .44, h * .42, '#ffffffbb', 3);
const tidur = (x, y, w, f, h = 46) => R(x, y - h, w, h, f, 3) + R(x + w * .2, y - h * .7, w * .36, h * .4, '#ffffffbb', 3);
export default [
  { nama: 'twelve-inch-game-box-in-a-thirteen-inch-cube', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'A cube shelf drawn to scale with a 13.25 inch opening holds four upright 12 by 12 by 3 inch game boxes with a finger of room. Side views show a 15 inch deep cube hiding the box and a fabric cube 11.73 inches deep where it sticks out',
    html: judul('The cube fits four games,<br>so check its depth next') + adegan(1080, `
      ${pita(88, 10, 424, 0, 34)}${T(646, 40, '13.25 in. opening', { s: 27 })}
      ${R(64, 56, 472, 472, C.gelap, 4)}${R(88, 80, 424, 424, W.terang)}
      ${[0, 1, 2, 3].map((i) => tegak(92 + i * 97, 504, 94, 384, F[i])).join('')}
      ${L('M484 306h26', C.aksenTua, 5)}${panah(590, 250, 516, 300, C.aksen, .2)}${T(660, 226, ['A finger', 'of room'], { c: C.aksenTua })}
      ${T(660, 420, ['Each box:', '12 x 12 x 3 in.'], { s: 27 })}
      ${R(0, 556, 800, 364, C.muda)}
      ${R(48, 600, 300, 232, C.gelap, 3)}${R(60, 612, 288, 208, W.terang)}${R(124, 622, 224, 198, C.aksen, 3)}${T(236, 712, ['Hidden', 'inside'])}${T(198, 876, '15 in. deep cube')}
      ${R(454, 600, 210, 232, C.gelap, 3)}${R(466, 612, 198, 208, W.terang)}${R(470, 622, 224, 198, C.aksen, 3)}${L('M664 594V838', W.merah, 5, 'stroke-dasharray="4 11"')}${T(566, 712, ['Sticks', 'out'])}${panah(764, 660, 704, 700, W.merah, .2)}
      ${T(448, 876, '11.73 in.', { a: 'start' })}`) },
  { nama: 'games-upright-and-short-flat-piles', h: 1080, bg: W.biru, logo: { terang: 1 },
    alt: 'Game shelf with upright boxes on top, one of them half pulled out without moving the rest, and a flat pile of five on the lower shelf with the biggest box at the bottom. Beside it a tall pile crushes its bottom box and is crossed out',
    html: judul('Stand games upright,<br>stop flat piles at five') + adegan(1080, `
      ${R(0, 810, 800, 110, W.kayu)}${R(36, 20, 470, 790, W.kayuTua, 8)}${R(56, 40, 430, 750, W.terang)}${R(56, 400, 430, 20, W.kayuTua)}
      ${[0, 1, 3, 4, 5].map((i) => tegak(64 + i * 66, 400, 60, [270, 250, 0, 276, 256, 270][i], F[i])).join('')}${tegak(196, 436, 62, 290, C.aksenMuda)}${panah(226, 446, 226, 506, C.aksen)}
      ${T(270, 86, 'Every title shows')}${T(364, 466, ['One slides out'], { s: 27 })}
      ${R(80, 736, 380, 54, C.utama, 3)}${tidur(100, 736, 330, C.aksen)}${tidur(120, 690, 290, W.biruTua)}${tidur(110, 644, 300, W.bata)}${tidur(140, 598, 240, C.tengah)}
      ${T(270, 772, 'Biggest at the base', { c: '#fff', s: 26 })}
      ${G(652, 804, P('M-110 0l10-34 60 10 50-8 90-2 8 34Z', C.utama) + L('M-100-34l40 20M100-34l-36 18', '#fff', 4) + Array.from({ length: 10 }, (_, i) => G((i * i) / 3 - 6, -34 - i * 47, tidur(-90 + (i % 3) * 6, 0, 180, F[(i + 1) % 6], 45), 1, i * .7)).join(''))}
      ${silang(560, 340, 28)}${T(652, 226, ['Bottom lid', 'bows or splits'], { c: W.merah, s: 27 })}
      ${T(48, 860, ['Bag the loose pieces first,', 'then stand the box up'], { a: 'start', s: 26 })}`) },
];
