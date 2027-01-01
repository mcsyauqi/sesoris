import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, bot, tetes, salju, kipas, angin, jaket } from '../benda.mjs';
export default [
  { nama: 'entry-to-bedroom-a-place-for-every-boot', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'House cutaway from the front door to the bedroom: wet boots stand on a tray by the door, weekly pairs on an open bench rack, tall leather boots on the closet floor with inserts in the shafts, and off-season pairs in a clear bin under the bed',
    html: judul('The wetter the boot, the<br>closer it stays to the door') + adegan(1080, `
      ${R(20, 0, 760, 820, W.kayuTua, 8)}${R(40, 20, 720, 370, W.terang)}${R(40, 410, 720, 390, C.muda)}${R(0, 820, 800, 100, C.tengah)}
      ${R(40, 20, 270, 370, W.kayu)}${R(56, 36, 238, 354, '#fff')}${R(56, 92, 238, 10, W.abuTua)}${jaket(110, 104, C.utama, .62)}${jaket(182, 104, C.aksen, .62)}${jaket(252, 104, W.biruTua, .62)}${bot(74, 388, W.kayuTua, 1.15)}${bot(178, 388, W.kayuTua, 1.15)}${R(86, 216, 30, 34, '#fff', 8, `stroke="${W.abu}" stroke-width="4"`)}${R(190, 216, 30, 34, '#fff', 8, `stroke="${W.abu}" stroke-width="4"`)}
      ${T(470, 66, ['Tall leather:', 'inserts in the shaft'])}${panah(360, 120, 240, 226, C.aksen, .15)}
      ${R(740, 180, 20, 210, W.kayuTua)}${R(350, 250, 400, 50, '#fff', 16)}${R(350, 284, 400, 24, C.utama, 6)}${R(640, 228, 90, 34, C.muda, 14)}${R(352, 306, 16, 84, W.kayuTua)}
      ${R(390, 316, 320, 70, '#ffffffcc', 8, `stroke="${W.biruTua}" stroke-width="4"`)}${G(470, 378, bot(0, 0, W.bata, .46), 1, -90)}${G(560, 378, bot(0, 0, W.bata, .46), 1, -90)}${G(650, 378, bot(0, 0, W.biruTua, .46), 1, -90)}
      ${T(554, 216, 'Off season: flat, in a bin')}
      ${R(60, 480, 170, 320, C.utama, 5)}${R(80, 504, 130, 110, '#9CC7DA', 4)}${O(212, 660, 9, C.aksenMuda)}${salju(116, 556, 18, '#fff')}${salju(170, 586, 14, '#fff')}
      ${bot(262, 782, C.utama, .8)}${bot(338, 782, C.utama, .8)}${P('M246 780H432l-12 20H258Z', C.ink)}${tetes(290, 650)}${tetes(366, 640, .8)}${T(336, 578, ['Wet today:', 'on a tray'], { c2: C.aksenTua })}
      ${R(470, 620, 270, 22, W.kayu, 5)}${R(480, 642, 14, 158, W.kayu)}${R(716, 642, 14, 158, W.kayu)}${R(480, 780, 250, 10, W.kayuMid)}${bot(504, 780, W.kayuTua, .78)}${bot(610, 780, C.gelap, .78)}
      ${T(604, 512, ['Worn weekly:', 'open rack'])}${R(520, 596, 90, 26, C.aksen, 10)}
      ${T(48, 880, 'Knock the snow off outside first', { a: 'start' })}`) },
  { nama: 'wet-boots-dry-by-a-fan-not-a-radiator', h: 1090, bg: C.gelap, logo: { terang: 1 },
    alt: 'Cutaway of a big wet boot with crumpled paper packed from toe to shaft and its insole pulled out to dry beside it, while a fan blows across. Snow is knocked off outside the door, and a boot on a radiator is crossed out',
    html: judul('Paper inside, a fan<br>outside, no radiator', '#fff') + adegan(1090, `
      ${R(0, 0, 800, 560, W.terang)}${R(0, 540, 800, 30, W.kayuTua)}
      ${P('M70 500V70H266V330c90 20 190 40 200 140v30Z', W.kayuTua)}${P('M92 482V90H244V350c100 20 190 46 200 132Z', '#F3DFC4')}${R(56, 500, 424, 40, C.ink, 14)}${R(60, 46, 216, 42, C.aksenMuda, 16)}
      ${[[130, 130, 34], [200, 124, 32], [160, 190, 38], [214, 196, 28], [126, 254, 34], [196, 262, 38], [146, 324, 38], [214, 336, 32], [132, 404, 38], [204, 412, 40], [272, 420, 36], [334, 440, 32], [390, 456, 24], [150, 456, 24], [250, 462, 20]].map(([a, b, r]) => O(a, b, r, '#fff', `stroke="${W.abu}" stroke-width="3"`) + L(`M${a - r * .5} ${b}l${r * .4} ${-r * .4} ${r * .3} ${r * .5} ${r * .3} ${-r * .3}`, W.abu, 3)).join('')}
      ${T(400, 60, ['Paper from', 'toe to shaft'])}${panah(330, 104, 262, 140, C.aksen, .2)}
      ${kipas(650, 300, 1.25)}${R(566, 300, 168, 240, W.kayu, 4)}${angin(450, 150, 100)}
      ${G(496, 418, P('M0 110C-22 40-18-50 18-66 56-60 44 0 46 40 48 80 40 112 0 110Z', C.aksen), .9)}${T(650, 400, ['Insole out'], { s: 27 })}${panah(596, 420, 552, 452, C.ink, .1)}
      ${T(370, 226, ['Cool', 'moving', 'air'], { c: W.biruTua, s: 27 })}
      ${R(40, 610, 200, 260, C.utama, 5)}${R(62, 632, 156, 100, '#9CC7DA', 4)}${salju(104, 672, 18, '#fff')}${salju(170, 700, 20, '#fff')}${O(216, 760, 9, C.aksenMuda)}${G(282, 850, bot(0, 0, W.kayuTua, .74), 1, 14)}${salju(330, 720, 16, '#fff')}${salju(376, 780, 18, '#fff')}${salju(290, 690, 13, '#fff')}
      ${T(372, 640, ['Snow off outside'], { c: '#fff' })}
      ${[0, 1, 2, 3, 4].map((i) => R(510 + i * 46, 740, 38, 110, W.abuMuda, 12)).join('')}${R(500, 756, 240, 12, W.abu)}${bot(560, 742, W.bata, .7)}${silang(700, 690, 28)}${T(630, 626, 'Heat cracks leather', { c: C.aksenMuda })}`) },
];
