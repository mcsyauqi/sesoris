import { C, W, judul, adegan, T, R, O, P, L, G, pita, panah, buku, pot } from '../benda.mjs';
const rak = (x, y, w, h, n) => R(x, y, w, h, C.utama, 3) + Array.from({ length: n }, (_, i) => { const t = h / n; return R(x + 6, y + i * t + 5, w - 12, t - 10, C.gelap) + buku(x + 9, y + (i + 1) * t - 5, w - 20, t - 18, i * 2 + x); }).join('');
export default [
  { nama: 'built-in-shelves-six-spots-in-a-house', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Cutaway of a house with built-in shelves in six spots: around a bed, above a desk, on both sides of a window seat, around a doorway, on both sides of a fireplace and stepped under the stairs',
    html: judul('Six spots in one house<br>that can hold built-ins') + adegan(1080, `
      ${P('M16 112L400 0 784 112Z', C.gelap)}${R(40, 106, 720, 730, W.kayuTua)}
      ${R(56, 120, 404, 216, W.terang)}${R(472, 120, 272, 216, W.biru)}
      ${rak(76, 136, 74, 200, 4)}${rak(366, 136, 74, 200, 4)}${rak(150, 136, 216, 44, 1)}${R(168, 240, 180, 44, W.kayu, 8)}${R(160, 278, 196, 40, C.aksen, 8)}${R(184, 260, 68, 26, '#fff', 8)}${R(264, 260, 68, 26, '#fff', 8)}${T(258, 224, 'Around a bed', { s: 26 })}
      ${rak(490, 176, 236, 50, 1)}${R(490, 270, 236, 12, W.kayuTua)}${R(500, 282, 10, 54, W.kayuTua)}${R(706, 282, 10, 54, W.kayuTua)}${R(574, 236, 60, 30, C.ink, 3)}${T(608, 160, 'Above a desk', { s: 26 })}
      ${R(56, 350, 280, 226, W.biru)}${R(348, 350, 396, 226, W.terang)}
      ${rak(64, 366, 62, 210, 4)}${rak(266, 366, 62, 210, 4)}${R(144, 400, 104, 104, '#fff')}${R(151, 407, 42, 42, '#9CC7DA')}${R(199, 407, 42, 42, '#9CC7DA')}${R(151, 455, 42, 42, '#9CC7DA')}${R(199, 455, 42, 42, '#9CC7DA')}${R(126, 530, 140, 46, W.kayu)}${R(126, 518, 140, 16, C.aksen, 6)}${T(196, 386, 'A window', { s: 26 })}
      ${rak(420, 366, 60, 210, 4)}${rak(612, 366, 60, 210, 4)}${rak(480, 366, 132, 40, 1)}${R(486, 446, 120, 130, W.kayuMid)}${O(590, 514, 6, C.ink)}${T(546, 436, 'A door', { s: 26 })}
      ${R(56, 590, 402, 232, W.terang)}${R(470, 590, 274, 232, C.muda)}
      ${rak(66, 640, 90, 182, 3)}${rak(358, 640, 90, 182, 3)}${R(156, 606, 202, 216, '#fff')}${R(146, 676, 222, 16, W.kayuTua, 3)}${R(196, 712, 122, 110, C.ink, 4)}${P('M257 730c34 34 30 88 0 88s-34-46 0-88Z', C.aksen)}${T(257, 654, 'A fireplace', { s: 26 })}
      ${[0, 1, 2, 3].map((i) => rak(480 + i * 64, 822 - 46 * (i + 1), 62, 46 * (i + 1), i + 1)).join('')}${P('M470 772h64v-46h64v-46h64v-46h82v-16h-98v46h-64v46h-64v46h-48Z', W.kayuTua)}${T(552, 628, 'Stairs', { s: 26 })}
      ${R(0, 836, 800, 84, C.tengah)}`) },
  { nama: 'shelf-height-follows-tallest-book', h: 960, bg: C.latar,
    alt: 'Three books drawn to scale on one shelf: a paperback 8 inches tall and 5 inches deep, a standard hardcover 10 and a half inches tall and 8 inches deep, and a coffee-table book 15 inches tall and 11 inches deep. Sizes from This Old House',
    html: judul('Let your tallest book<br>set the shelf height') + adegan(960, `
      ${R(24, 10, 752, 24, W.kayuMid)}${R(24, 10, 24, 640, W.kayuTua)}${R(752, 10, 24, 640, W.kayuTua)}${R(48, 34, 704, 590, '#E9F1EC')}${R(24, 624, 752, 30, W.kayuMid)}
      ${R(62, 416, 130, 208, C.aksen, 6)}${R(62, 416, 10, 208, C.aksenTua, 4)}${T(127, 402, 'Paperback', { s: 26 })}${T(132, 470, ['8 in.', 'tall'])}${T(132, 560, ['5 in.', 'deep'])}
      ${R(204, 351, 208, 273, C.utama, 6)}${R(204, 351, 14, 273, C.utamaTua, 4)}${T(315, 410, 'Hardcover', { c: '#fff' })}${R(279, 432, 72, 6, C.aksenMuda)}${T(315, 544, ['10½ in. tall', '8 in. deep'], { c: '#fff', c2: C.aksenMuda })}
      ${R(424, 234, 286, 390, C.gelap, 6)}${R(424, 234, 16, 390, C.ink, 4)}${T(575, 296, 'Coffee-table book', { c: '#fff' })}${G(575, 420, P('M-90 40l60-80 40 50 30-34 60 64Z', C.tengah) + O(50, -44, 20, C.aksen))}${T(575, 540, ['15 in. tall', '11 in. deep'], { c: '#fff', c2: C.aksenMuda })}
      ${pita(715, 234, 390, 1, 34)}
      ${T(250, 120, ['15 in. of clear height', 'fits all three'], { c2: C.utama, s: 30 })}
      ${T(48, 726, 'Book sizes: This Old House', { a: 'start', s: 26, c: C.soft })}`) },
  { nama: 'built-in-shelf-32-inch-span-stays-straight', h: 1080, bg: C.gelap, logo: { terang: 1 },
    alt: 'A bookcase bay 32 inches wide keeps its three-quarter inch plywood shelves straight while a wider bay sags under books. Below, a solid wood strip is glued to the front edge of a shelf to stiffen it',
    html: judul('Keep plywood shelves<br>to 32 inches or less', '#fff') + adegan(1080, `
      ${R(48, 20, 20, 440, W.terang)}${R(262, 20, 20, 440, W.terang)}${[20, 160, 300, 440].map((y) => R(48, y, 234, 20, W.terang)).join('')}
      ${buku(72, 160, 186, 104, 0)}${buku(72, 300, 130, 104, 3)}${pot(232, 300, .55)}${buku(72, 440, 186, 104, 5)}
      ${pita(68, 474, 194, 0, 30)}${T(165, 544, '32 in. bay', { c: '#fff' })}${T(165, 578, 'stays straight', { c: C.aksenMuda })}
      ${R(336, 20, 20, 440, W.terang)}${R(732, 20, 20, 440, W.terang)}${R(336, 20, 416, 20, W.terang)}${R(336, 440, 416, 20, W.terang)}
      ${[160, 300].map((y, k) => Array.from({ length: 9 }, (_, i) => { const u = (i + .5) / 9, d = 4 * 34 * u * (1 - u); return G(356 + i * 41.7, y + d, buku(2, 0, 40, 98, i + k * 3), 1, (0.5 - u) * 16); }).join('') + L(`M352 ${y + 10}Q544 ${y + 78} 736 ${y + 10}`, W.terang, 20, 'style="stroke-linecap:butt"')).join('')}
      ${T(544, 544, 'Wider bay', { c: '#fff' })}${T(544, 578, 'sags in the middle', { c: C.aksenMuda })}
      ${P('M48 690L130 640H752L690 690Z', W.kayu)}${P('M48 690H690V716H48Z', '#E9C79B')}${L('M48 699H690M48 708H690', W.kayuMid, 2)}
      ${P('M48 752H690V784H48Z', W.kayuTua)}${L('M60 762q120 10 240 0t380 4', W.kayuMid, 3)}
      ${[130, 300, 470, 640].map((x) => panah(x, 750, x, 722, C.aksen, 0, 6)).join('')}
      ${T(48, 832, ['Glue a solid wood strip', 'to the front edge'], { a: 'start', c: '#fff', c2: C.aksenMuda })}`) },
];
