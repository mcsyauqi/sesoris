import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, beruang, keranjang, buku, kipas, angin, tetes, salju, plastik } from '../benda.mjs';
const kelinci = (x, y, s, f) => G(x, y, R(-22, -142, 15, 50, f, 8) + R(7, -142, 15, 50, f, 8), s) + beruang(x, y, s, f);
const jepit = (x, y) => R(x - 5, y - 12, 10, 30, C.aksen, 3);
export default [
  { nama: 'plush-storage-grows-with-the-child', h: 1090, bg: W.biru, logo: { terang: 1 },
    alt: 'Dollhouse view of four kids\' rooms. Under one, the bear sits on a high shelf and the crib stays empty. Ages one to three get one open floor bin, ages four to seven a low shelf plus a bin, and ages eight and up arrange their own cubes',
    html: judul('The younger the child,<br>the simpler the storage') + adegan(1090, `
      ${P('M0 120L400 0 800 120V150H0Z', C.gelap)}${R(30, 140, 740, 690, W.kayuTua)}
      ${R(48, 150, 330, 330, W.terang)}${R(396, 150, 356, 330, C.aksenMuda)}${R(48, 498, 300, 314, C.muda)}${R(366, 498, 386, 314, W.terang)}${R(0, 830, 800, 100, C.tengah)}
      ${T(208, 190, 'Under 1: high shelf')}${R(96, 290, 130, 12, W.kayuTua, 3)}${beruang(160, 290, .68)}
      ${R(84, 440, 250, 14, '#fff', 4)}${R(74, 350, 12, 130, W.kayuTua, 4)}${R(332, 350, 12, 130, W.kayuTua, 4)}${R(80, 358, 258, 9, W.kayu)}${R(80, 464, 258, 9, W.kayu)}${[...Array(11)].map((_, i) => R(98 + i * 21, 362, 6, 106, W.kayu)).join('')}
      ${T(300, 334, 'Empty crib', { s: 26, c: W.merah })}
      ${T(574, 226, ['Ages 4 to 7:', 'low shelf and bin'])}${R(430, 384, 160, 12, W.kayuTua, 3)}${R(430, 384, 10, 96, W.kayuTua)}${R(580, 384, 10, 96, W.kayuTua)}${beruang(474, 384, .6)}${kelinci(544, 384, .6, '#fff')}${beruang(650, 430, .6, W.kayuMid)}${beruang(700, 430, .6, W.kayu)}${keranjang(616, 480, 124, 66)}
      ${T(198, 552, ['Ages 1 to 3:', 'one open bin'])}${beruang(140, 752, .78)}${kelinci(206, 748, .78, '#fff')}${beruang(266, 752, .72, W.kayuMid)}${keranjang(90, 812, 226, 100, C.aksen)}
      ${R(486, 590, 248, 222, W.kayuTua, 4)}${[0, 1].flatMap((i) => [0, 1].map((k) => R(498 + i * 117, 602 + k * 105, 107, 95, i === k ? '#fff' : C.muda))).join('')}${buku(506, 696, 88, 74)}${beruang(668, 697, .66)}${keranjang(508, 802, 86, 60, C.aksen)}${buku(624, 802, 90, 72, 3)}
      ${T(556, 544, 'Age 8 and up: own cubes')}
      ${O(426, 680, 24, '#D9A27C')}${P('M402 680c-2-26 12-34 26-34s26 10 22 32c-8-12-30-16-48 2Z', '#3A322A')}${R(404, 706, 44, 56, C.utama, 14)}${R(408, 758, 14, 54, C.gelap)}${R(430, 758, 14, 54, C.gelap)}${L('M444 716l30-22', '#D9A27C', 10)}`) },
  { nama: 'freeze-plush-that-cannot-be-washed', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Laundry room with a bear turning in a washer set to 130 degrees, a bear in a bag inside a freezer for 24 hours, and two stuffed animals drying on a line in front of a fan until the middle is dry',
    html: judul('Plush that cannot be<br>washed can be frozen') + adegan(1080, `
      ${R(0, 800, 800, 120, W.kayu)}
      ${L('M0 40Q400 90 800 40', W.abuTua, 5)}${beruang(150, 210, 1.1)}${kelinci(290, 222, 1.1, '#fff')}${jepit(122, 62)}${jepit(178, 62)}${jepit(276, 66)}${jepit(304, 66)}
      ${tetes(130, 244, .8)}${tetes(292, 262, .8)}${angin(352, 150, 90)}${G(560, 230, '')}${kipas(560, 262, 1.05)}${R(486, 262, 148, 12, W.kayuTua, 3)}
      ${T(218, 316, ['Dry to the middle', 'before you bag it'])}${T(700, 130, ['Thick', 'stuffing:', 'one more', 'day'], { s: 26, c: C.aksenTua })}
      ${R(40, 430, 320, 370, '#fff', 14, `stroke="${W.abu}" stroke-width="6"`)}${R(64, 452, 90, 30, C.utama, 6)}${O(320, 468, 15, C.aksen)}${O(200, 630, 122, W.abu)}${O(200, 630, 102, W.biru)}${G(200, 630, beruang(0, 54, 1.05), 1, 24)}${P('M100 650q50-30 100 0t100 0a102 102 0 0 1-200 0Z', '#3F86A888')}${[[150, 580], [240, 570], [262, 612]].map(([a, b]) => O(a, b, 11, '#ffffffcc')).join('')}
      ${T(200, 782, '130°F or hotter')}
      ${R(426, 400, 320, 400, W.abuMuda, 14, `stroke="${W.abu}" stroke-width="6"`)}${R(446, 422, 280, 290, '#F2FAFD', 8)}${salju(486, 466, 26)}${salju(690, 466, 20)}${plastik(506, 700, 166, 210)}${beruang(589, 690, 1.2, W.kayuMid)}
      ${R(446, 724, 280, 62, C.gelap, 8)}${T(586, 764, '24 hours', { c: '#fff', s: 32 })}
      ${T(48, 856, ['Batteries or glued eyes?', 'Skip the washer'], { a: 'start', c2: C.gelap })}`) },
];
