import { C, W, judul, adegan, T, R, O, P, L, G, panah, boks, buku, silang, centang } from '../benda.mjs';
const benang = (x, y, r, c) => O(x, y, r, c) + L(`M${x - r * .7} ${y - r * .3}q${r * .7} ${r * .8} ${r * 1.4} 0M${x - r * .5} ${y + r * .3}q${r * .5} ${r * .5} ${r} 0`, '#ffffff99', 3);
const kainLipat = (x, y, w) => [C.aksen, C.tengah, W.bata, C.aksenMuda, W.biruTua].map((c, i) => R(x, y - 18 * (i + 1), w, 16, c, 7)).join('');
const rim = (x, y) => R(x, y - 44, 170, 44, '#fff', 3, `stroke="${W.abu}" stroke-width="3"`) + [10, 19, 28].map((d) => L(`M${x + 4} ${y - d}h162`, W.abuMuda, 2)).join('') + R(x + 54, y - 46, 60, 48, W.biruTua);
export default [
  { nama: 'craft-room-soft-in-cubes-flat-in-drawers', h: 1060, bg: C.latar2, logo: { terang: 1 },
    alt: 'Craft room scene: yarn and folded fabric in open cubes, paper lying flat in drawers, scissors and rulers on a pegboard, the current project on a rolling cart, seasonal stock in lidded boxes on top and bulky rolls on open shelves',
    html: judul('Soft goes in cubes,<br>flat goes in drawers') + adegan(1060, `
      ${R(0, 750, 800, 150, W.kayu)}
      ${boks(56, 150, 134, 84, W.biru, W.biruTua)}${boks(208, 150, 134, 84, C.aksenMuda, C.aksen)}${T(200, 36, 'SAMLA: seasonal stock', { s: 26 })}
      ${R(40, 150, 320, 600, '#fff', 4)}${[0, 1, 2, 3].map((i) => [0, 1].map((k) => R(54 + k * 152, 164 + i * 146, 140, 134, i === 1 ? C.gelap : C.utamaTua)).join('')).join('')}
      ${kainLipat(64, 298, 120)}${kainLipat(216, 298, 120)}
      ${benang(92, 412, 30, C.aksen)}${benang(150, 414, 28, W.bata)}${benang(122, 366, 28, C.aksenMuda)}${benang(244, 412, 30, C.tengah)}${benang(302, 414, 28, '#fff')}${benang(272, 366, 28, W.biruTua)}
      ${R(54, 456, 292, 134, '#fff')}${T(200, 508, ['KALLAX cubes:', 'fabric and yarn'], { c2: C.aksenTua })}
      ${kainLipat(64, 736, 120)}${boks(214, 736, 124, 92, C.tengah)}
      ${R(408, 20, 352, 226, W.kayuMid, 8)}${Array.from({ length: 40 }, (_, i) => O(430 + (i % 10) * 34, 46 + Math.floor(i / 10) * 56, 3.5, W.kayuTua)).join('')}
      ${G(470, 70, O(-16, 0, 14, 'none', `stroke="${C.aksen}" stroke-width="8"`) + O(16, 0, 14, 'none', `stroke="${C.aksen}" stroke-width="8"`) + L('M-10 14L12 96M10 14L-12 96', W.abuMuda, 9))}${R(530, 60, 32, 120, C.aksenMuda, 3)}${[0, 1, 2, 3, 4, 5].map((i) => R(530, 72 + i * 18, i % 2 ? 9 : 16, 3, C.ink)).join('')}${O(616, 96, 32, 'none', `stroke="${W.bata}" stroke-width="15"`)}${O(702, 96, 30, 'none', `stroke="${C.utama}" stroke-width="15"`)}
      ${R(408, 196, 352, 50, C.gelap)}${T(584, 230, 'SKÅDIS: scissors, rulers', { c: '#fff', s: 26 })}
      ${R(400, 290, 360, 16, W.kayuTua, 4)}${R(416, 306, 176, 444, '#fff', 4)}${[0, 1, 2, 3].map((i) => R(426, 318 + i * 62, 156, 52, W.abuMuda, 4) + R(484, 340 + i * 62, 40, 7, W.abuTua, 3)).join('')}
      ${R(410, 566, 194, 62, W.kayuMid, 4)}${P('M426 566l12-26h140l12 26Z', '#fff')}${L('M434 556h148M438 548h140', C.aksen, 3)}${R(486, 590, 40, 8, C.ink, 3)}
      ${T(504, 672, ['ALEX:', 'paper, vinyl'], { s: 26, c2: C.aksenTua })}
      ${R(630, 476, 9, 250, C.ink)}${R(751, 476, 9, 250, C.ink)}${[540, 630, 716].map((y) => R(626, y, 138, 14, C.utama, 4)).join('')}${O(642, 742, 13, C.ink)}${O(748, 742, 13, C.ink)}
      ${R(650, 506, 40, 34, W.bata, 4)}${R(700, 486, 12, 54, C.aksen)}${R(718, 494, 12, 46, W.biruTua)}${benang(672, 606, 24, C.aksenMuda)}${benang(720, 606, 24, C.aksen)}${boks(650, 716, 94, 46, C.tengah)}
      ${T(692, 356, ['RÅSKOG:', "today's", 'project'], { s: 26 })}
      ${T(48, 818, ['IVAR shelves take', 'the bulky rolls'], { a: 'start' })}${R(330, 834, 220, 16, W.kayuTua, 3)}${R(346, 850, 14, 50, W.kayuTua)}${R(520, 850, 14, 50, W.kayuTua)}${[C.aksen, W.bata, C.utama].map((c, i) => R(344 + i * 66, 780, 60, 54, c, 27) + O(374 + i * 66, 807, 11, W.terang)).join('')}`) },
  { nama: 'craft-drawer-holds-one-ream-not-two', h: 1050, bg: C.latar, logo: { terang: 1 },
    alt: 'A craft drawer rated for 9 pounds holds one 5 pound ream of paper but bends under two. On a rolling cart the paint sits on the bottom tier and brushes on top, and a sewing machine stands on a cube shelf rated for 29 pounds',
    html: judul('One ream is fine,<br>two overload the drawer') + adegan(1050, `
      ${R(0, 318, 800, 572, C.latar2)}
      ${rim(120, 214)}${P('M48 168h40v50h236v-50h40v86H48Z', C.utama)}${R(178, 226, 56, 12, C.aksenMuda, 5)}${centang(338, 118, 28)}
      ${T(206, 104, 'One ream: 5 lb')}
      ${G(528, 178, rim(0, 0), 1, 0)}${rim(520, 228)}${P('M436 160h40v54q138 56 236 0v-54h40v76q-158 74-316 0Z', C.utama)}${R(566, 252, 56, 12, C.aksenMuda, 5)}${silang(734, 92, 28)}
      ${T(576, 78, 'Two reams: 10 lb')}
      ${T(400, 302, 'ALEX drawer limit: 9 lb', { c: C.aksenTua })}
      ${R(70, 420, 12, 330, C.ink)}${R(300, 420, 12, 330, C.ink)}${[500, 620, 740].map((y) => R(60, y, 262, 18, C.utama, 5)).join('')}${O(84, 776, 18, C.ink)}${O(298, 776, 18, C.ink)}
      ${R(150, 440, 60, 60, C.aksenMuda, 6)}${L('M164 440l-10-54M180 440V376M196 440l12-50', W.kayuTua, 7)}${L('M154 386l-3-14M180 376v-16M208 390l5-14', C.aksen, 13)}${boks(110, 620, 80, 52, C.tengah)}${boks(202, 620, 80, 52, C.aksenMuda, C.aksen)}
      ${[C.aksen, W.bata, W.biruTua, C.utama].map((c, i) => R(90 + i * 52, 678, 44, 62, c, 7) + R(100 + i * 52, 662, 24, 18, C.ink, 3)).join('')}
      ${T(190, 346, 'Light brushes up top')}${T(190, 834, 'Heavy paint down low')}
      ${R(430, 560, 330, 230, '#fff', 4, `stroke="${W.abu}" stroke-width="5"`)}${R(590, 562, 10, 226, W.abu)}${boks(456, 788, 114, 110, C.tengah)}${boks(622, 788, 114, 110, C.aksen, C.aksenTua)}
      ${P('M480 560v-26h230v26Z', C.utamaTua)}${P('M660 534V430H520c-20 0-24 16-24 36v20h34v-20h92v68Z', C.utama)}${L('M512 486v44', W.abu, 7)}${O(676, 458, 24, C.aksen)}${R(560, 412, 22, 20, W.bata, 3)}
      ${T(595, 380, 'KALLAX shelf limit: 29 lb', { s: 26 })}`) },
];
