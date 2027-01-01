import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, pita, bulan, tetes } from '../benda.mjs';
const botol = (x, y, w, h, f, t = C.ink) => R(x, y - h + 34, w, h - 34, f, 20) + R(x + w * .16, y - h + 20, w * .68, 26, f, 4) + R(x + w * .12, y - h, w * .76, 30, t, 6) + R(x + w * .14, y - h + 70, 10, h * .45, '#ffffff55', 5);
export default [
  { nama: 'forty-ounce-tumbler-hits-the-next-shelf', h: 1060, bg: C.latar2, logo: { terang: 1 },
    alt: 'Kitchen cabinet drawn to scale with shelves about 10 inches apart. A 32 ounce Nalgene at 8.25 inches and a Hydro Flask at 9.4 inches stand inside, while a 40 ounce Stanley Quencher at 12.3 inches pokes past the shelf line. Sizes from Pack Hacker',
    html: judul('A 40 oz tumbler is taller<br>than many upper shelves') + adegan(1060, `
      ${R(36, 20, 420, 800, W.kayu, 8)}${R(56, 40, 380, 760, W.terang)}
      ${R(56, 176, 380, 22, W.kayuTua)}${R(56, 594, 380, 22, W.kayuTua)}
      ${[0, 1, 2].map((i) => R(86 + i * 112, 98, 90, 78, '#D8ECF5', 8, `stroke="${W.biruTua}" stroke-width="4"`)).join('')}
      ${botol(84, 594, 133, 313, C.aksen)}${botol(262, 594, 136, 357, C.utama)}
      ${T(150, 470, ['8.25', 'in.'], { c: C.ink, s: 32 })}${T(330, 470, ['9.4', 'in.'], { c: '#fff', s: 32 })}
      ${T(150, 250, 'Nalgene')}${T(246, 656, ['32 oz bottles fit,', 'with air to spare'])}
      ${R(86, 740, 130, 60, C.muda, 6)}${R(236, 716, 160, 84, C.tengah, 6)}
      ${L('M456 198H776', W.merah, 5, 'stroke-dasharray="6 14"')}${R(456, 594, 320, 22, W.kayuTua)}
      ${P('M520 594l-10-360h150l-10 360Z', W.bata)}${R(504, 214, 162, 30, '#fff', 8, `stroke="${W.abu}" stroke-width="4"`)}${R(594, 126, 15, 92, C.ink, 6)}${L('M662 300h32q28 0 28 30v140q0 30-28 30h-36', W.bata, 22)}
      ${T(584, 420, ['12.3', 'in.'], { c: '#fff', s: 40, lh: 44 })}${silang(700, 196, 30)}
      ${T(508, 84, ['Hits the shelf'], { c: W.merah, a: 'start' })}
      ${T(618, 660, ['Stanley Quencher, 40 oz:', 'move the shelf up or', 'pull the straw out'], { s: 26 })}
      ${T(486, 790, 'Sizes: Pack Hacker', { a: 'start', s: 26, c: C.soft })}`) },
  { nama: 'dry-bottles-upside-down-overnight', h: 1090, bg: C.gelap, logo: { terang: 1 },
    alt: 'Kitchen sink at night: bottles drain upside down on a rack with the lid, straw and seal drying beside them, soapy water waits in the sink, and in the cabinet above dry bottles stand with their lids off',
    html: judul('A night upside down<br>keeps bottles fresh', '#fff') + adegan(1090, `
      ${R(0, 0, 800, 930, W.terang)}
      ${R(36, 20, 430, 300, W.kayu, 8)}${R(54, 38, 394, 264, '#fff')}${[[80, C.aksen], [176, C.utama], [272, W.biruTua]].map(([x, f]) => R(x, 168, 74, 134, f, 16) + R(x + 12, 152, 50, 24, f, 4)).join('')}
      ${R(364, 276, 62, 26, C.ink, 6)}${R(370, 250, 50, 26, C.aksenTua, 6)}${T(250, 104, 'Dry: lids off')}
      ${R(520, 30, 240, 250, C.gelap, 4, `stroke="#fff" stroke-width="14"`)}${bulan(640, 128, 44)}${O(570, 80, 5, '#fff')}${O(720, 220, 5, '#fff')}${O(580, 220, 4, '#fff')}
      ${T(400, 380, 'Overnight: upside down, parts apart')}
      ${[[70, C.aksen], [178, C.utama], [286, W.bata]].map(([x, f]) => R(x, 408, 82, 180, f, 18) + R(x + 14, 580, 54, 30, f, 4) + tetes(x + 41, 650, .7)).join('')}
      ${R(40, 612, 350, 12, W.abuTua, 5)}${[0, 1, 2, 3].map((i) => R(60 + i * 100, 612, 8, 64, W.abuTua)).join('')}
      ${R(430, 560, 76, 40, C.ink, 8)}${R(444, 540, 48, 22, C.ink, 6)}${O(560, 580, 24, 'none', `stroke="${W.bata}" stroke-width="10"`)}${R(614, 436, 12, 166, C.aksen, 6)}${R(416, 602, 236, 12, C.tengah, 6)}
      ${R(0, 676, 800, 26, W.kayuTua)}${L('M716 676V500q0-44-44-44', W.abu, 20)}
      ${R(0, 702, 800, 228, C.muda)}${P('M330 702H780V800q0 26-26 26H356q-26 0-26-26Z', W.abuMuda)}${P('M346 730H764V796q0 14-14 14H360q-14 0-14-14Z', W.biru)}
      ${[[390, 734, 20], [430, 722, 26], [480, 736, 18], [660, 724, 24], [706, 736, 18]].map(([a, b, r]) => O(a, b, r, '#fff', `stroke="${W.biruTua}" stroke-width="3"`)).join('')}${T(554, 782, 'Daily: soap and a rinse')}
      ${T(40, 760, ['Weekly: pop', 'the seals out', 'and scrub'], { a: 'start' })}`) },
];
