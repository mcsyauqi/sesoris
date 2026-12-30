import { C, W, judul, adegan, T, R, O, P, L, G, boks, toples, kaleng } from '../benda.mjs';
// price tag tied to its object with a string; w = width, (x, y) = left end
const harga = (x, y, w, s, tali) => (tali ? L(tali, W.kayuTua, 3) : '') + P(`M${x} ${y}l20-24h${w - 20}v48h-${w - 20}Z`, '#fff') + O(x + 20, y, 6, W.kayuTua) + T(x + w / 2 + 12, y + 10, s);
const rak = (y) => R(40, y, 720, 18, W.kayuTua, 3);
export default [
  { nama: 'dollar-store-pantry-starter-kit-20-dollars', h: 1090, bg: C.latar, logo: { terang: 1 },
    alt: 'Small pantry stocked with dollar store pieces and price tags: three can organizers 4.50 dollars, turntable 1.50, four glass jars 6.00, two storage boxes 2.50, divided tray 2.00, bag clips 1.25 and two shelf liner rolls 2.50, for 20.25 dollars before tax',
    html: judul('About $20 sets up<br>a small pantry') + adegan(1090, `
      ${R(24, 14, 752, 806, W.kayuMid, 6)}${R(40, 30, 720, 774, '#E9F1EC')}
      ${rak(222)}${rak(426)}${rak(626)}${rak(800)}
      ${[0, 1].map((i) => G(80 + i * 150, 222, P('M0 0V-104h128V0Z', W.abuTua) + R(0, -84, 128, 8, W.abu) + [22, 64, 106].map((x) => O(x, -58, 7, W.abuMuda)).join(''))).join('')}
      ${harga(86, 176, 236, '2 boxes $2.50')}
      ${G(440, 222, [0, 1].map((i) => R(i * 30, -46 - i * 44, 240 - i * 60, 42, i ? C.tengah : C.utama, 21) + O(24 + i * 30, -25 - i * 44, 21, '#fff') + O(24 + i * 30, -25 - i * 44, 9, W.abu)).join(''))}
      ${harga(470, 74, 240, '2 liners $2.50', 'M490 74L476 150')}
      ${[W.kayu, '#fff', C.aksen, '#E7C66B'].map((c, i) => toples(68 + i * 68, 426, c, 1.08)).join('')}
      ${harga(98, 284, 212, '4 jars $6.00', 'M118 284L96 336')}
      ${R(420, 340, 104, 86, W.bata, 6)}${P('M420 340l12-26h80l12 26Z', W.merah)}${R(440, 304, 64, 18, C.utama, 5)}${R(540, 352, 92, 74, C.aksen, 6)}${P('M540 352l12-24h68l12 24Z', C.aksenTua)}${R(558, 318, 56, 18, C.utama, 5)}
      ${harga(530, 270, 206, 'Clips $1.25', 'M550 270L500 312')}
      ${[0, 1, 2].map((i) => G(62 + i * 126, 626, R(0, -122, 114, 122, '#ffffff88', 6, `stroke="${W.biruTua}" stroke-width="4"`) + [0, 1].map((k) => [0, 1].map((m) => O(30 + m * 54, -30 - k * 58, 25, [C.utama, W.bata, C.aksen, C.tengah][(i + k * 2 + m) % 4]) + O(30 + m * 54, -30 - k * 58, 17, W.abuMuda)).join('')).join(''))).join('')}
      ${harga(112, 476, 304, '3 can racks $4.50', 'M132 476L112 510')}
      ${R(500, 608, 220, 18, C.utama, 9)}${R(520, 536, 44, 72, C.utamaTua, 8)}${R(532, 518, 20, 20, C.ink)}${R(576, 548, 44, 60, W.bata, 8)}${R(588, 530, 20, 20, C.ink)}${R(632, 540, 44, 68, W.kayu, 8)}${R(644, 522, 20, 20, C.ink)}
      ${harga(476, 484, 256, 'Turntable $1.50', 'M496 484L510 610')}
      ${R(70, 744, 330, 56, C.utama, 8)}${[0, 1, 2].map((i) => R(82 + i * 104, 722, 96, 66, [C.aksenMuda, '#fff', W.biru][i], 5)).join('')}
      ${harga(182, 684, 200, 'Tray $2.00', 'M202 684L170 748')}
      ${P('M470 652h250v142l-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-12-10Z', '#fff')}
      ${T(595, 702, 'Total before tax', { s: 26 })}${T(595, 764, '$20.25', { s: 48, c: C.utama })}
      ${T(40, 866, ['Tasting Table prices, July 2026.', 'They vary by region.'], { a: 'start', s: 26, c: C.soft })}`) },
];
