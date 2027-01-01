import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, tetes, matahari } from '../benda.mjs';
const jahit = (x, y, w, h, nx, ny) => Array.from({ length: nx - 1 }, (_, i) => L(`M${x + (w * (i + 1)) / nx} ${y + 10}V${y + h - 10}`, '#ffffff99', 3)).join('') + Array.from({ length: ny - 1 }, (_, i) => L(`M${x + 10} ${y + (h * (i + 1)) / ny}H${x + w - 10}`, '#ffffff99', 3)).join('');
const selimut = (x, y, w, h, f) => [3, 2, 1, 0].map((i) => R(x + i * 3, y - (i + 1) * (h / 4), w - i * 6, h / 4, i % 2 ? f : C.muda, h / 8, `stroke="${C.utama}" stroke-width="3"`)).join('');
export default [
  { nama: 'comforter-folds-into-a-soft-square', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Comforter lying flat on a bed seen from above with its two long sides folding in to make thirds. On the bench below it becomes a loose soft square, and a down comforter is rolled instead',
    html: judul('Fold it loose in thirds,<br>roll it if it is down') + adegan(1080, `
      ${R(70, 10, 660, 30, W.kayuTua, 8)}${R(90, 30, 620, 480, '#fff', 14, `stroke="${W.abu}" stroke-width="4"`)}${R(130, 44, 230, 70, C.muda, 20)}${R(440, 44, 230, 70, C.muda, 20)}
      ${R(120, 134, 560, 350, C.tengah, 18)}${jahit(120, 134, 560, 350, 6, 4)}
      ${L('M307 130V490M493 130V490', C.aksenTua, 6, 'stroke-dasharray="16 12"')}
      ${panah(160, 300, 380, 300, C.aksen, -.35, 11)}${panah(640, 360, 420, 360, C.aksen, -.35, 11)}
      ${T(400, 180, 'Lay it flat first', { c: C.ink })}${T(400, 450, 'Long sides in')}
      ${panah(260, 520, 236, 590, C.aksen)}${panah(560, 520, 582, 590, C.aksen)}
      ${R(40, 770, 720, 26, W.kayuTua, 5)}${R(76, 796, 26, 80, W.kayuTua)}${R(540, 796, 26, 80, W.kayuTua)}
      ${selimut(120, 770, 230, 150, C.tengah)}
      ${O(590, 688, 82, C.tengah)}${O(590, 688, 82, 'none', `stroke="${C.utama}" stroke-width="5"`)}${L('M590 688q16-18 26 4t-26 32-52-28 44-64 74 46-54 78', C.utama, 6)}
      ${T(400, 650, ['Soft', 'square'])}${T(718, 640, ['Down:', 'roll it'], { s: 26 })}
      ${T(320, 850, 'Press with forearms, not knees')}`) },
  { nama: 'house-spots-that-keep-a-comforter-dry', h: 1090, bg: W.biru, logo: { terang: 1 },
    alt: 'House cutaway: a comforter keeps well on a closet shelf, in a closed bag under the bed and in a storage bench. The hot attic, the damp basement floor and the garage with a mouse are crossed out',
    html: judul('Store it where you live,<br>not above or below') + adegan(1090, `
      ${matahari(716, 50, 30)}${P('M20 230L330 10 640 230Z', C.gelap)}${P('M90 222L330 50 570 222Z', C.aksenMuda)}${selimut(290, 218, 110, 56, W.biruTua)}${silang(420, 176, 24)}${T(330, 134, 'Hot attic', { s: 26 })}
      ${R(40, 230, 580, 470, W.kayuTua)}${R(56, 246, 548, 208, W.terang)}${R(56, 470, 548, 214, C.muda)}
      ${R(76, 262, 170, 192, W.kayu, 4)}${R(90, 276, 142, 178, '#fff')}${R(90, 350, 142, 10, W.kayuTua)}${selimut(104, 350, 114, 62, C.tengah)}${L('M100 376H222M130 376v50M160 376v56M190 376v46', W.abuTua, 6)}${T(346, 290, 'Closet shelf', { s: 26 })}
      ${R(300, 352, 280, 44, '#fff', 12)}${R(300, 386, 280, 22, C.utama, 6)}${R(570, 316, 18, 138, W.kayuTua, 4)}${R(296, 404, 14, 50, W.kayuTua)}${R(330, 416, 190, 36, W.biruTua, 14)}${L('M344 434h160', '#fff', 4)}${R(514, 334, 50, 26, C.muda, 10)}${T(404, 334, 'Under the bed', { s: 26 })}
      ${R(110, 600, 300, 84, W.kayu, 6)}${R(100, 584, 320, 20, C.aksen, 8)}${selimut(180, 678, 150, 58, C.tengah)}${T(260, 560, 'Storage bench')}${R(470, 530, 100, 154, W.kayuMid, 4)}${O(556, 610, 7, C.ink)}
      ${P('M620 480L720 430 800 470V500H620Z', C.gelap)}${R(634, 500, 166, 200, W.abuMuda)}${T(716, 536, 'Garage', { s: 26 })}${selimut(650, 690, 110, 56, W.biruTua)}${P('M740 628q0-20 24-20 22 0 24 20Z', W.abuTua)}${O(746, 612, 7, W.abuTua)}${O(742, 622, 2, '#fff')}${L('M788 626q10-4 8-16', W.abuTua, 4)}${silang(660, 606, 24)}
      ${R(0, 700, 800, 230, W.kayuTua)}${R(56, 716, 548, 148, W.abuTua)}${tetes(120, 756)}${tetes(160, 800, .8)}${tetes(530, 760)}${P('M200 864q20-22 90-20t130 0 90 20Z', W.biruTua)}${selimut(290, 856, 130, 62, W.biruTua)}${silang(440, 800, 24)}${T(330, 756, 'Damp basement', { c: '#fff' })}`) },
];
