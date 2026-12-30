import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, pita } from '../benda.mjs';
const kubus = (x, y, f) => R(x, y - 40, 40, 40, f, 4) + L(`M${x + 4} ${y - 28}H${x + 36}`, '#ffffff99', 4);
// n one cubic foot boxes, three per layer; the last one is cut to the remaining fraction
const tumpuk = (x, n, f, y = 640) => { let s = ''; for (let i = 0; i < Math.ceil(n); i++) { const kx = x + (i % 3) * 43, ky = y - Math.floor(i / 3) * 43, sisa = Math.min(1, n - i); s += sisa < 1 ? R(kx, ky - 40 * sisa, 40, 40 * sisa, f, 4) : kubus(kx, ky, f); } return s; };
const ranjang = (x, isi) => G(x, 740, R(-4, -64, 14, 84, W.kayuTua, 3) + isi);
export default [
  { nama: 'queen-bed-storage-in-cubic-foot-boxes', h: 1110, bg: C.latar, logo: { terang: 1 },
    alt: 'Four queen beds with their storage stacked as one cubic foot boxes: six shallow drawers hold about 10, four deep drawers 14.5, the space under an open 7 inch frame 19.4 and a 10 inch deep lift-up base about 27.8',
    html: judul('A lift-up queen bed<br>swallows the most boxes') + adegan(1110, `
      ${R(0, 642, 800, 308, C.muda)}${R(0, 640, 800, 8, W.kayuTua)}
      ${tumpuk(48, 10, C.aksen)}${tumpuk(240, 14.5, W.biruTua)}${tumpuk(432, 19.4, W.bata)}${tumpuk(624, 27.8, C.utama)}
      ${T(112, 440, '10', { s: 52 })}${T(304, 400, '14.5', { s: 52 })}${T(496, 314, '19.4', { s: 52 })}${T(688, 186, '27.8', { s: 52, c: C.utama })}
      ${T(48, 60, ['One box = 1 cubic foot,', 'stacked for each bed'], { a: 'start', c2: C.soft })}
      ${ranjang(44, R(0, -34, 140, 20, '#fff', 8) + R(0, -14, 140, 30, W.kayu) + [0, 1, 2].map((i) => R(5 + i * 45, -9, 41, 20, W.kayuMid, 2) + O(25 + i * 45, 1, 3, C.ink)).join(''))}
      ${ranjang(236, R(0, -34, 140, 20, '#fff', 8) + R(0, -14, 140, 38, W.kayu) + [0, 1].map((i) => R(5 + i * 67, -9, 63, 28, W.kayuMid, 2) + O(36 + i * 67, 5, 3, C.ink)).join(''))}
      ${ranjang(428, R(0, -42, 140, 20, '#fff', 8) + R(0, -22, 140, 10, W.kayuTua) + R(126, -14, 10, 38, W.kayuTua) + R(20, -4, 44, 28, C.aksen, 4) + R(72, -4, 44, 28, W.biruTua, 4))}
      ${ranjang(620, R(0, -14, 140, 38, W.kayu) + R(10, -24, 50, 22, C.aksenMuda, 4) + R(70, -28, 50, 24, C.utama, 4) + G(2, -18, R(0, -20, 142, 20, '#fff', 8) + R(0, 0, 142, 7, W.kayuTua), 1, -26) + L('M92-56V-16', W.abuTua, 5))}
      ${T(114, 804, ['Six shallow', 'drawers'], { s: 26 })}${T(306, 804, ['Four deep', 'drawers'], { s: 26 })}${T(498, 804, ['Open frame,', '7 in. high'], { s: 26 })}${T(690, 804, ['Lift-up base,', '10 in. deep'], { s: 26 })}`) },
  { nama: 'bed-drawers-need-24-inches-each-side', h: 1090, bg: C.latar2, logo: { terang: 1 },
    alt: 'Two floor plans with a queen bed 60 inches wide. With drawers open 24 inches on both sides the room must be 108 inches wide; with drawers on one side 84 inches is enough. A full bed needs 6 inches less, a king 16 inches more',
    html: judul('Leave 24 inches<br>for every open drawer') + adegan(1090, (() => {
      // plans drawn at 6 px per inch
      const kasur = (x, y, h) => R(x, y, 360, h, '#fff', 10, `stroke="${C.utama}" stroke-width="5"`) + R(x + 24, y + 18, 146, 56, C.muda, 12) + R(x + 190, y + 18, 146, 56, C.muda, 12) + P(`M${x + 3} ${y + 96}h354v${h - 106}q0 8-8 8H${x + 11}q-8 0-8-8Z`, C.tengah);
      const laci = (x, y, kiri) => R(x, y, 144, 74, W.kayu, 4) + R(x + 10, y + 10, 124, 54, W.terang) + R(x + 18, y + 18, 50, 38, C.aksen, 5) + R(x + 76, y + 18, 50, 38, W.biruTua, 5) + R(kiri ? x - 4 : x + 136, y + 22, 12, 30, W.kayuTua, 4);
      return R(64, 40, 672, 300, C.utamaTua) + R(76, 52, 648, 276, '#E9F1EC') + laci(76, 154, 1) + laci(76, 238, 1) + laci(580, 154) + laci(580, 238) + kasur(220, 58, 262)
        + T(148, 128, '24 in.') + T(652, 128, '24 in.') + T(400, 216, ['Queen bed', '60 in.'])
        + pita(76, 352, 648, 0, 30) + T(400, 420, 'Drawers on both sides: 108 in. room', { s: 30 })
        + R(64, 462, 528, 270, C.utamaTua) + R(76, 474, 504, 246, '#E9F1EC') + kasur(76, 480, 234) + laci(436, 550) + laci(436, 634) + T(508, 526, '24 in.') + T(256, 634, ['Queen bed', '60 in.'])
        + pita(76, 744, 504, 0, 30) + T(328, 812, 'One side: 84 in. room', { s: 30 })
        + T(612, 520, ['Full bed:', '6 in. less'], { a: 'start', s: 28, c2: C.aksenTua }) + T(612, 630, ['King bed:', '16 in. more'], { a: 'start', s: 28, c2: C.aksenTua })
        + T(48, 878, 'Add the frame and nightstands', { a: 'start', s: 26, c: C.soft });
    })()) },
];
