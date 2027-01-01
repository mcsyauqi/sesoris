import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, centang, wadah } from '../benda.mjs';
const sarang = (x, y, d, f) => [1, .74, .48].map((k, i) => R(x + (d * (1 - k)) / 2, y + (d * (1 - k)) / 2, d * k, d * k, [f, C.tengah, C.muda][i], 16 * k)).join('');
const bundar = (x, y, r, f) => [1, .7, .42].map((k, i) => O(x, y, r * k, [f, C.aksenMuda, '#fff'][i])).join('');
export default [
  { nama: 'keep-containers-that-seal-drop-cracked-ones', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Kitchen counter where clear containers with tight lids go back into a nested drawer, cracked, cloudy and lidless ones drop into a box marked let go, and a box that lost its seal now sorts batteries and crayons',
    html: judul('If the lid still seals,<br>it earns drawer space') + adegan(1080, `
      ${R(0, 400, 800, 26, W.kayuTua)}${R(0, 426, 800, 494, C.muda)}
      ${wadah(60, 400, 210, 120, .6, C.aksen)}${L('M36 262q-20 30 0 60M294 262q20 30 0 60', C.utama, 6)}${centang(272, 262, 28)}
      ${T(165, 190, ['Snaps shut, clear,', 'used this month'])}
      ${G(506, 400, R(0, -110, 190, 110, '#DDD8C4', 12, `stroke="${W.abu}" stroke-width="5"`) + L('M70-110l16 34-20 26 18 50', C.ink, 6) + O(142, -50, 22, '#C9BF9C') + O(116, -24, 10, '#C9BF9C') + R(-20, -160, 200, 22, C.aksen, 7, 'transform="rotate(-9 80 -149)"'))}${silang(706, 256, 28)}
      ${T(600, 150, ['Cracked, cloudy', 'or no lid'], { c: W.merah })}
      ${panah(165, 436, 165, 500, C.utama)}${panah(606, 436, 606, 520, W.merah)}
      ${R(36, 510, 350, 250, W.kayu, 8)}${R(54, 528, 314, 160, W.terang, 4)}${[0, 1, 2].map((i) => R(72 + i * 10, 586 + i * 26 - 20, 130 - i * 20, 102 - i * 26 + 16, [C.utama, C.tengah, C.muda][i], 10)).join('')}${[0, 1, 2, 3, 4, 5].map((i) => R(224 + i * 22, 556, 12, 132, i % 2 ? C.aksen : C.utama, 5)).join('')}
      ${R(20, 680, 382, 96, '#fff', 8)}${R(160, 718, 100, 18, C.ink, 9)}
      ${G(470, 760, P('M0-200H270L250 0H20Z', W.kayu) + P('M0-200l-30 40 36 14ZM270-200l34 36-42 18Z', W.kayuTua) + R(40, -232, 84, 54, '#DDD8C4', 8, 'transform="rotate(-14 80 -210)"') + R(150, -226, 84, 44, '#CFC9B2', 8, 'transform="rotate(12 190 -204)"') + P('M0-200H270L250 0H20Z', W.kayu) + T(135, -84, 'Let go', { s: 40 }))}
      ${G(440, 894, R(0, -74, 150, 74, '#ffffffcc', 9, `stroke="${W.biruTua}" stroke-width="4"`) + [0, 1, 2].map((i) => R(14 + i * 22, -60, 15, 52, C.gelap, 3) + R(17 + i * 22, -66, 9, 8, W.abu, 2)).join('') + [0, 1, 2].map((i) => R(86 + i * 19, -56, 12, 48, [W.bata, C.aksen, W.biruTua][i]) + P(`M${86 + i * 19}-56l6-14 6 14Z`, [W.bata, C.aksen, W.biruTua][i])).join(''))}
      ${T(48, 846, ['Lost its seal? Let it sort', 'batteries and crayons'], { a: 'start' })}`) },
  { nama: 'deep-drawer-nests-left-lids-right', h: 1060, bg: C.gelap, logo: { terang: 1 },
    alt: 'Deep kitchen drawer seen from above: square and round containers nested inside each other on the left, lids standing on edge behind a divider on the right, and small boxes with their lids in one bin at the front',
    html: judul('Nest the bowls left,<br>file the lids right', '#fff') + adegan(1060, `
      ${R(36, 10, 728, 760, W.kayuTua, 12)}${R(60, 34, 680, 690, '#F3DFC4', 6)}
      ${sarang(84, 56, 190, C.utama)}${sarang(290, 56, 150, C.utamaTua)}${bundar(178, 350, 90, C.aksen)}${bundar(366, 312, 74, W.bata)}
      ${T(366, 438, ['Biggest', 'outside'])}
      ${R(460, 34, 16, 470, W.kayuTua)}${Array.from({ length: 11 }, (_, i) => R(492 + i * 5, 60 + i * 36, 232 - i * 10, 16, [C.utama, C.aksen, W.biruTua][i % 3], 8)).join('')}
      ${T(606, 490, 'Lids on edge')}
      ${R(60, 510, 680, 16, W.kayuTua)}${R(84, 546, 632, 158, '#fff', 12, `stroke="${W.biruTua}" stroke-width="5"`)}${[0, 1, 2, 3].map((i) => R(104 + i * 76, 566, 64, 64, C.tengah, 10) + R(114 + i * 76, 576, 44, 44, C.muda, 6)).join('')}${[0, 1, 2, 3, 4, 5, 6].map((i) => R(430 + i * 38, 566, 14, 64, C.aksen, 6)).join('')}
      ${T(400, 680, 'Small boxes and their lids, one bin')}
      ${R(20, 752, 760, 62, C.utama, 8)}${R(320, 772, 160, 20, '#fff', 10)}
      ${T(48, 866, 'Leave an inch free above the pile', { a: 'start', c: '#fff' })}`) },
];
