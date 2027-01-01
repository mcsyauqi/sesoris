import { C, W, judul, adegan, T, R, O, P, L, G, panah, roti, iris, plastik, salju, kartu } from '../benda.mjs';
const pemanggang = (x, y, s = 1) => G(x, y, iris(38, -84, .9) + iris(96, -84, .9, '#E7BE86') + R(0, -110, 210, 104, W.abu, 20) + R(14, -96, 182, 76, W.abuMuda, 14) + R(210, -84, 16, 34, C.ink, 5) + R(20, -8, 24, 10, C.ink) + R(166, -8, 24, 10, C.ink), s);
const pak = (x, y, s) => G(x, y, plastik(0, 0, 176, 118) + [0, 1, 2, 3].map((i) => iris(10 + i * 24, -8, .98, i % 2 ? '#F3D9B1' : '#EBCB9C')).join('') + R(112, -48, 58, 32, '#fff', 4), s);
export default [
  { nama: 'freeze-bread-in-packs-for-one-breakfast', h: 1090, bg: C.latar2, logo: { terang: 1 },
    alt: 'A cooled loaf is sliced on a board, and packs of four to six slices go to the back of the freezer with a label that says use within three months. Two frozen slices go straight into a toaster',
    html: judul('Freeze slices in packs<br>you finish in one go') + adegan(1090, `
      ${R(0, 300, 800, 24, W.kayuTua)}${R(0, 324, 800, 606, C.muda)}
      ${R(40, 268, 420, 32, W.kayuMid, 8)}${roti(66, 268, 210, 150)}${iris(290, 266, 1.25)}${iris(336, 266, 1.25, '#EBCB9C')}
      ${G(284, 60, R(0, 0, 12, 190, W.abuMuda, 4, `stroke="${W.abu}" stroke-width="3"`) + R(-4, -64, 20, 70, C.ink, 7), 1, 6)}
      ${T(170, 84, 'Cool it fully')}${T(576, 90, ['Slice first,', '4 to 6 a pack'])}${pak(500, 300, 1.2)}
      ${panah(590, 322, 560, 410, C.aksen, -.15)}
      ${R(40, 420, 720, 300, '#F2FAFD', 14, `stroke="${W.abu}" stroke-width="12"`)}${R(46, 594, 708, 10, W.abu)}
      ${pak(76, 592, 1.02)}${pak(274, 592, 1.02)}${pak(472, 592, 1.02)}${salju(704, 480, 28)}
      ${T(300, 670, 'At the back, away from the door')}${salju(600, 662, 22)}${salju(690, 662, 22)}
      ${kartu(442, 752, 300, ['Use in 3 months'], C.aksenMuda)}
      ${pemanggang(60, 900, 1)}${panah(330, 800, 268, 820, C.aksen, .2)}${T(300, 862, ['Straight to', 'the toaster'], { a: 'start' })}`) },
  { nama: 'mold-roots-run-below-the-spot-on-bread', h: 1060, bg: C.latar2, logo: { terang: 1 },
    alt: 'A huge slice of bread cut open shows one fuzzy green spot on the crust and mold roots that reach far below it. A dry stale loaf goes to the toaster, while a moldy loaf is wrapped and dropped in a covered trash can',
    html: judul('Toast a stale loaf,<br>toss a moldy one whole') + adegan(1060, `
      ${P('M60 420V150C10 130 20 20 130 20H650c110 0 120 110 70 130V420Z', '#F3D9B1', `stroke="${W.kayuMid}" stroke-width="22" stroke-linejoin="round"`)}
      ${[[150, 320], [220, 372], [620, 340], [670, 250], [560, 380], [120, 230], [640, 120], [180, 130]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="15" ry="9" fill="#E3BE8B"/>`).join('')}
      ${L('M400 60C390 130 340 160 330 240M400 60c0 90 20 140 10 250M400 60c20 70 70 90 90 190M360 150q-40 20-60 10M412 190q30 20 34 70M350 190q-10 40-44 60M470 170q30 0 50 30', C.utama, 6)}
      ${[[350, 44, 30], [400, 38, 36], [452, 46, 30], [378, 62, 24], [428, 66, 24]].map(([a, b, r]) => O(a, b, r, C.tengah)).join('')}${[[384, 32], [414, 44], [440, 34], [356, 46]].map(([a, b]) => O(a, b, 8, '#ffffffbb')).join('')}
      ${T(576, 74, 'What you see')}${T(190, 200, ['Roots you', 'do not see'], { c: C.utamaTua })}${T(400, 392, 'Soft food: do not cut around it')}
      ${R(0, 760, 800, 140, W.kayu)}
      ${pemanggang(40, 764, 1.02)}${T(160, 498, ['Dry, no spots:', 'toast it'])}${roti(286, 764, 130, 92)}
      ${G(612, 770, P('M-82-190H82L70 0H-70Z', C.gelap) + G(116, -86, R(-94, -12, 188, 24, W.abu, 10), 1, 78))}${G(566, 560, roti(-62, 40, 130, 92) + [[-20, -26], [24, -10], [40, 14]].map(([a, b]) => O(a, b, 14, C.utama)).join('') + R(-74, -66, 154, 116, '#D8ECF599', 14, `stroke="${W.biruTua}" stroke-width="4"`), .8, 12)}
      ${T(640, 468, ['Fuzzy spot:', 'wrap, toss'], { c: W.merah })}
      ${T(48, 840, 'Then clean the bread box', { a: 'start' })}`) },
];
