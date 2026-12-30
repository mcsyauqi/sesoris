import { C, W, judul, adegan, T, R, O, P, L, G, panah, boks, silang, orang } from '../benda.mjs';
const pohon = (x, y, s = 1) => G(x, y, R(-8, -22, 16, 22, W.kayuTua) + P('M0-150l46 60H28l34 46H38l24 24H-62l24-24h-24l34-46h-18Z', C.utama) + [[-10, -96, C.aksen], [14, -66, W.bata], [-24, -46, C.aksenMuda], [28, -34, C.aksen]].map(([a, b, c]) => O(a, b, 7, c)).join(''), s);
const koper = (x, y, f, s = 1) => G(x, y, L('M34-112v-20h40v20', C.ink, 7) + R(0, -112, 108, 106, f, 12) + L('M26-108V-10M82-108V-10', '#00000033', 6) + O(22, -4, 7, C.ink) + O(86, -4, 7, C.ink), s);
export default [
  { nama: 'attic-plywood-sheet-640-pounds-with-you-on-it', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Attic cutaway: a person and evenly spread bins share one 4 by 8 foot plywood sheet that allows 640 pounds at 20 psf. The dial below also marks 320 pounds at 10 psf, an attic without storage, and 960 pounds at 30 psf with fixed stairs. Bins piled in one corner are crossed out',
    html: judul('At 20 psf, one sheet<br>holds 640 lb with you') + adegan(1080, `
      ${P('M0 260L400 0 800 260V300L400 40 0 300Z', W.kayuTua)}${P('M0 300L400 40 800 300V470H0Z', W.terang)}
      ${L('M210 170V466M590 170V466', W.kayuMid, 14)}
      ${R(0, 470, 800, 34, W.kayuTua)}${[60, 210, 360, 510, 660].map((x) => R(x, 470, 34, 34, W.kayuMid)).join('')}
      ${R(86, 450, 628, 22, W.kayu)}${L('M90 458H710M90 465H710', W.kayuTua, 2)}
      ${boks(104, 450, 118, 84, C.tengah)}${boks(236, 450, 104, 72, C.aksenMuda, C.aksen)}${orang(400, 452, { s: .86, baju: C.aksen })}${boks(468, 450, 104, 72, W.biru, W.biruTua)}${boks(588, 450, 112, 84, C.tengah)}
      ${T(400, 548, 'One 4 x 8 ft sheet, weight spread out')}
      ${P('M48 860a190 190 0 0 1 380 0Z', '#fff')}${L('M66 860a172 172 0 0 1 344 0', C.muda, 34, 'style="stroke-linecap:butt"')}${L('M116 738a172 172 0 0 1 244 0', C.utama, 34, 'style="stroke-linecap:butt"')}
      ${P('M226 856L238 706l12 150Z', C.aksen)}${O(238, 858, 18, C.ink)}
      ${T(238, 636, '20 psf: 640 lb', { c: C.utama, s: 30 })}
      ${T(128, 846, '320', { s: 28 })}${T(346, 846, '960', { s: 28 })}
      ${T(446, 640, ['320 lb: 10 psf,', 'not for storage'], { a: 'start', s: 26, c2: C.aksenTua })}
      ${T(546, 724, ['960 lb: 30 psf,', 'fixed stairs'], { a: 'start', s: 26, c2: C.utama })}
      ${G(486, 846, R(-24, 0, 130, 10, W.kayu) + [0, 1].map((i) => boks(-16, -i * 32, 44, 26, C.aksenMuda, C.aksen)).join('') + boks(-16, -64, 44, 26, C.aksenMuda, C.aksen), 1, -7)}${silang(576, 820, 20)}`) },
  { nama: 'hot-attic-keeps-tree-closet-keeps-photos', h: 1090, bg: W.biru, logo: { terang: 1 },
    alt: 'House cutaway on a 95 degree day: the attic at 115 degrees holds an artificial tree, luggage and a cooler. A closet inside the house holds photos, candles, records and electronics, and paint, gas and propane sit in a separate shed',
    html: judul('A 115°F attic is fine for<br>the tree, not the photos') + adegan(1090, `
      ${O(690, 60, 40, C.aksen)}${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M690-2v-14" stroke="${C.aksen}" stroke-width="9" stroke-linecap="round" transform="rotate(${a} 690 60)"/>`).join('')}${T(690, 172, '95°F day')}
      ${R(0, 800, 800, 130, C.tengah)}
      ${P('M20 360L300 60 580 360Z', C.gelap)}${P('M66 346L300 98 534 346Z', C.aksenMuda)}
      ${R(48, 346, 504, 454, C.gelap)}${R(64, 364, 472, 436, W.terang)}
      ${pohon(296, 346, 1.2)}${koper(136, 346, W.biruTua, .72)}${R(372, 292, 88, 54, '#fff', 6)}${R(366, 276, 100, 22, W.merah, 6)}
      ${R(480, 130, 22, 130, '#fff', 11, `stroke="${W.abu}" stroke-width="3"`)}${R(486, 154, 10, 104, W.merah, 5)}${O(491, 262, 19, W.merah)}
      ${T(20, 60, ['115°F attic:', 'tree, luggage,', 'cooler'], { a: 'start', c2: C.aksenTua })}
      ${R(96, 440, 300, 330, W.kayuTua, 5)}${R(110, 454, 272, 138, '#E9F1EC')}${R(110, 606, 272, 150, '#E9F1EC')}
      ${G(128, 592, R(0, -84, 74, 84, '#fff', 3) + R(7, -77, 60, 54, C.tengah) + P('M7-23l22-28 16 16 10-10 12 22Z', C.utama))}${[0, 1, 2].map((i) => R(226 + i * 26, 540 - i * 12, 20, 52 + i * 12, ['#fff', C.aksenMuda, W.bata][i], 3) + P(`M${236 + i * 26} ${536 - i * 12}q-8-12 0-22 8 10 0 22Z`, C.aksen)).join('')}${G(338, 552, O(0, 0, 38, C.ink) + O(0, 0, 13, C.aksen) + O(0, 0, 3, '#fff'))}
      ${R(128, 640, 134, 90, C.ink, 6)}${R(137, 649, 116, 66, '#9CC7DA', 3)}${R(170, 730, 50, 26, C.ink, 3)}${R(284, 676, 84, 80, C.utama, 5)}${L('M298 696h56M298 714h56M298 732h36', '#fff', 5)}
      ${T(246, 420, 'Closet: photos,')}
      ${T(470, 520, ['candles,', 'records,', 'gadgets'], { s: 26 })}
      ${P('M574 560l100-74 110 74Z', W.kayuTua)}${R(590, 556, 180, 244, W.kayuMid)}${R(604, 650, 152, 150, W.terang)}
      ${T(680, 598, ['Shed: paint,', 'gas, propane'], { s: 26 })}
      ${G(610, 798, R(0, -56, 48, 56, '#fff', 4, `stroke="${W.abu}" stroke-width="4"`) + R(0, -40, 48, 22, C.utama) + L('M2-54q22-34 44 0', W.abuTua, 4))}${G(664, 798, R(0, -58, 40, 58, W.merah, 6) + P('M24-58l18-20 7 6-14 18Z', W.merah))}${G(710, 798, R(0, -72, 42, 72, '#fff', 16, `stroke="${W.abu}" stroke-width="4"`) + R(12, -88, 18, 18, W.abuTua, 4))}
      ${T(48, 862, 'Paint and fuel: away from the house', { a: 'start', s: 26 })}`) },
];
