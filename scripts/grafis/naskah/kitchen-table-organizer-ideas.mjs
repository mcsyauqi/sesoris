import { C, W, judul, adegan, T, R, O, P, L, G, pita, panah, silang, boks, pot, orang } from '../benda.mjs';
const piring = (x, y) => O(x, y, 52, '#fff') + O(x, y, 36, C.latar2) + L(`M${x - 70} ${y - 34}v68M${x + 70} ${y - 34}v68`, W.abuMuda, 7);
// tables from above, 8 px per inch, two 15 in. deep place settings
const meja = (x, inci, isi) => { const h = inci * 8, y = 236 - h / 2; return R(x, y, 212, h, W.kayu, 14) + R(x, 236 - (inci - 30) * 4, 212, (inci - 30) * 8, C.aksenMuda) + piring(x + 106, y + 60) + piring(x + 106, y + h - 60) + T(x + 106, y - 16, `${inci} in. table`) + isi(x + 106, 236); };
export default [
  { nama: 'kitchen-table-center-space-by-width', h: 990, bg: C.latar2, logo: { terang: 1 },
    alt: 'Three kitchen tables from above with two place settings each. A 36 inch table leaves about 6 inches for napkins, a 42 inch table about 12 inches for a tray, a 48 inch table about 18 inches for a turntable. With no room left, a wall shelf holds the jars',
    html: judul('A wider table leaves<br>more room in the middle') + adegan(990, `
      ${meja(48, 36, (x, y) => R(x - 72, y - 16, 74, 32, C.utama, 5) + R(x - 66, y - 9, 62, 18, '#fff', 2) + O(x + 32, y, 14, '#fff') + O(x + 66, y, 14, C.ink))}
      ${meja(294, 42, (x, y) => R(x - 90, y - 40, 180, 80, C.utama, 10) + R(x - 82, y - 32, 164, 64, C.tengah, 6) + O(x - 48, y, 22, C.aksen) + O(x, y, 22, '#fff') + O(x + 48, y, 22, W.bata))}
      ${meja(540, 48, (x, y) => O(x, y, 62, C.utama) + O(x, y, 54, C.tengah) + O(x, y - 28, 18, C.aksen) + O(x + 28, y + 6, 18, '#fff') + O(x - 26, y + 8, 18, W.bata) + O(x, y + 32, 14, C.ink) + L(`M${x + 82} ${y - 30}q16 30 0 60`, C.aksenTua, 6))}
      ${T(154, 428, ['About 6 in. free:', 'napkins, shakers'], { s: 26, c2: C.aksenTua })}
      ${T(400, 452, ['About 12 in. free:', 'a small tray'], { s: 26, c2: C.aksenTua })}
      ${T(646, 476, ['About 18 in. free:', 'a turntable'], { s: 26, c2: C.aksenTua })}
      <g transform="translate(0 -70)">${R(0, 612, 800, 288, C.muda)}${R(0, 846, 800, 54, W.kayuMid)}
      ${T(48, 672, ['No room left?', 'Use the wall'], { a: 'start', c2: C.utama })}
      ${R(330, 728, 260, 16, W.kayuTua, 4)}${L('M360 746v24M560 746v24', W.kayuTua, 9)}${pot(376, 728, .72)}${R(424, 664, 40, 64, C.utama, 8)}${R(434, 648, 20, 18, C.ink, 3)}${R(476, 672, 40, 56, W.bata, 8)}${R(486, 656, 20, 18, C.ink, 3)}${R(530, 682, 44, 46, '#fff', 5)}
      ${R(300, 786, 320, 14, W.kayu, 5)}${R(320, 800, 14, 60, W.kayuTua)}${R(586, 800, 14, 60, W.kayuTua)}${P('M372 784h62l-10-10h-42ZM486 784h62l-10-10h-42Z', '#fff')}</g>`) },
  { nama: 'kitchen-table-piles-go-to-four-spots', h: 1000, bg: C.latar, logo: { terang: 1 },
    alt: 'Kitchen scene with a cleared table: mail goes to a sorter beside the front door, homework into a lidded bin on a low shelf, chargers into one drawer, and placemats onto a slim rolling cart',
    html: judul('Four piles leave the table<br>for four nearby spots') + adegan(1000, `<g transform="translate(0 -80)">
      ${R(0, 690, 800, 232, W.kayu)}
      ${R(40, 120, 176, 570, C.utama, 6)}${R(62, 146, 132, 200, C.utamaTua, 4)}${R(62, 380, 132, 270, C.utamaTua, 4)}${O(196, 372, 11, C.aksenMuda)}
      ${R(248, 150, 150, 96, W.kayuTua, 8)}${G(270, 128, R(0, 0, 90, 60, W.biru, 3) + L('M2 4l43 30 43-30', C.aksen, 5), 1, -5)}${R(248, 184, 150, 62, W.kayuMid, 8)}
      ${T(236, 290, ['Mail: sorter', 'by the door'], { a: 'start', c2: C.aksenTua })}
      ${R(500, 176, 260, 180, W.kayuMid, 6)}${R(514, 190, 232, 70, W.kayuTua, 4)}${R(514, 272, 232, 72, W.kayu, 4)}${O(630, 308, 9, C.ink)}
      ${P('M506 226h248l14 44H492Z', W.kayu)}${R(540, 204, 38, 62, C.ink, 5)}${R(545, 211, 28, 44, '#9CC7DA')}${L('M604 246c20-60 60 20 34 0s50-30 60-4', C.utama, 7)}${R(688, 232, 34, 26, '#fff', 4)}
      ${T(630, 130, 'Chargers: one drawer')}
      ${R(268, 470, 330, 26, W.kayuTua, 8)}${R(292, 496, 20, 200, W.kayuTua)}${R(554, 496, 20, 200, W.kayuTua)}
      ${R(392, 446, 90, 24, C.utama, 5)}${O(412, 436, 15, C.aksen)}${O(438, 434, 17, W.bata)}${O(464, 436, 15, C.aksen)}
      ${panah(330, 450, 330, 344, C.utama)}${panah(556, 450, 600, 374, C.utama)}${panah(262, 500, 226, 580, C.utama, .2)}${panah(580, 520, 610, 600, C.utama, .2)}
      ${R(44, 744, 350, 18, W.kayuTua, 4)}${R(56, 762, 16, 60, W.kayuTua)}${R(366, 762, 16, 60, W.kayuTua)}
      ${boks(66, 744, 140, 100, C.tengah)}${boks(226, 744, 140, 100, C.aksenMuda, C.aksen)}${L('M284 640l24-52', C.aksen, 10)}
      ${T(48, 858, ['Homework: a lidded bin per child'], { a: 'start', s: 26 })}
      ${R(622, 558, 10, 244, C.ink)}${R(752, 558, 10, 244, C.ink)}${[620, 700, 780].map((y) => R(616, y, 152, 14, C.utama, 4)).join('')}${O(634, 808, 13, C.ink)}${O(750, 808, 13, C.ink)}
      ${R(642, 596, 100, 12, C.aksen, 3)}${R(642, 608, 100, 12, '#fff', 3)}${R(644, 666, 96, 34, C.aksenMuda, 6)}${R(644, 682, 96, 6, W.bata)}${R(644, 744, 44, 36, '#fff', 5)}${R(694, 736, 46, 44, W.biruTua, 5)}
      ${T(690, 526, 'Linens: a cart')}</g>`) },
];
