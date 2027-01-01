import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, pita, lipat } from '../benda.mjs';
const F = [C.utama, C.aksen, W.biruTua, C.aksenMuda, W.bata, C.tengah, W.kayu];
const tumpuk = (x, y, n, w = 148, k = 0) => Array.from({ length: n }, (_, i) => lipat(x + 6, y - i * 38, w - 12, F[(i + k) % 7], 36)).join('');
const gantungan = (x, y, s = 1) => G(x, y, L('M0 0v-16q20-4 16-22t-26-8', W.abuTua, 7) + L('M0 0L-110 62H110Z', C.ink, 9), s);
export default [
  { nama: 'four-sweaters-per-foot-of-shelf', h: 1090, bg: C.latar2, logo: { terang: 1 },
    alt: 'Closet shelves to scale with folded sweaters in stacks of four: a 24 inch shelf holds 8, a 36 inch shelf 12 and a 48 inch shelf 16, which is four sweaters per foot. A taller pile beside them leans over and is crossed out',
    html: judul('Every foot of shelf<br>holds four sweaters') + adegan(1090, `
      ${R(0, 830, 800, 100, W.kayu)}
      ${tumpuk(48, 196, 4)}${tumpuk(196, 196, 4, 148, 2)}${R(40, 196, 312, 18, W.kayuTua, 3)}${pita(48, 222, 296, 0, 24)}${T(196, 290, '24 in. shelf')}${T(430, 140, '8', { s: 84 })}${T(430, 180, 'sweaters')}
      ${G(648, 290, Array.from({ length: 8 }, (_, i) => G(i * i * 1.5 - 70, -i * 36, lipat(0, 0, 136, F[(i + 3) % 7]), 1, i * 1.7)).join(''))}${silang(594, 20, 26)}${R(560, 290, 200, 14, W.kayuTua, 3)}${T(660, 344, 'Taller piles lean', { s: 26 })}
      ${[0, 1, 2].map((i) => tumpuk(316 + i * 148, 536, 4, 148, i * 2 + 1)).join('')}${R(308, 536, 460, 18, W.kayuTua, 3)}${pita(316, 562, 444, 0, 24)}${T(538, 630, '36 in. shelf')}${T(170, 480, '12', { s: 84 })}${T(170, 520, 'sweaters')}
      ${[0, 1, 2, 3].map((i) => tumpuk(48 + i * 148, 790, 4, 148, i * 3)).join('')}${R(40, 790, 608, 18, W.kayuTua, 3)}${pita(48, 816, 592, 0, 24)}${T(344, 886, '48 in. shelf')}${T(716, 740, '16', { s: 72 })}${T(716, 780, 'sweaters', { s: 26 })}`) },
  { nama: 'drape-a-sweater-over-the-hanger-bar', h: 1080, bg: C.muda, logo: { terang: 1 },
    alt: 'Closet rod with a sweater draped over the hanger bar, its weight resting along the whole bar, next to a sweater hung by the shoulders with stretched bumps, crossed out. Below, a sweater folded in half lengthwise lies with the hanger hook at the armpit',
    html: judul('Drape the sweater over<br>the bar, not the shoulders') + adegan(1080, `
      ${R(0, 30, 800, 18, W.kayuTua)}
      ${L('M224 92v-16q20-4 16-22t-26-8', W.abuTua, 7)}${L('M224 92L84 170H364Z', C.ink, 10)}
      ${P('M118 160H222V372q0 12-12 12H130q-12 0-12-12Z', C.aksen)}${P('M232 160h100v150q0 12-12 12h-76q-12 0-12-12Z', C.aksenTua)}${P('M118 160q106-34 214 0v20H118Z', C.aksen)}${L('M118 360H222M118 346H222M232 300H332', '#ffffff88', 5)}
      ${T(224, 428, ['Weight rests', 'along the bar'], { c: C.utamaTua })}
      ${L('M588 92v-16q20-4 16-22t-26-8', W.abuTua, 7)}${P('M540 92h96q26 2 52 16 20-4 22 16l34 180-46 10-32-130V400H510V184L478 314l-46-10 34-180q2-20 22-16 26-14 52-16Z', C.tengah)}${L('M588 92L484 136M588 92L692 136', C.ink, 9)}${P('M552 92q36 38 72 0Z', C.gelap)}
      ${O(486, 112, 26, 'none', `stroke="${W.merah}" stroke-width="6"`)}${O(692, 112, 26, 'none', `stroke="${W.merah}" stroke-width="6"`)}${silang(588, 250, 34)}${T(588, 446, 'Shoulder bumps', { c: W.merah })}
      ${R(0, 500, 800, 420, '#fff')}${R(0, 500, 800, 20, C.tengah)}
      ${G(60, 580, P('M0 0h92q16 6 20 24L196 210l-40 20L112 130V270H0Z', C.aksen) + L('M0 0V270', C.aksenTua, 6, 'stroke-dasharray="14 10"') + L('M0 256H112', '#ffffff99', 6))}
      ${G(206, 688, L('M0 0L-176-26-66 106Z', C.ink, 9) + L('M0 0l18-6q20-2 22 14t-16 20', W.abuTua, 7))}
      ${panah(262, 720, 226, 696, C.aksen, 0)}
      ${T(300, 606, ['Fold in half lengthwise.', 'Hook points out at the armpit.'], { a: 'start' })}
      ${panah(346, 690, 346, 750, C.utama)}${T(380, 712, ['Body over one side,', 'sleeves over the other'], { a: 'start', c: C.utamaTua })}
      ${T(300, 812, ['Velvet or padded,', 'never thin wire'], { a: 'start', s: 27 })}`) },
];
