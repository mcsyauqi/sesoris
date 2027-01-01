import { C, W, judul, adegan, T, R, O, P, L, G, panah, buku, pot, bulan, pita } from '../benda.mjs';
const beban = (x, y, r, lb) => L(`M${x} 96V${y - r - 30}`, W.abuTua, 6) + L(`M${x - 24} ${y - r + 12}q0-44 24-44t24 44`, C.ink, 14) + O(x, y, r, C.gelap) + T(x, y + 14, `${lb} lb`, { c: '#fff', s: 36 });
const jangkar = (x, f) => R(x - 9, 16, 18, 74, f, 4) + L(`M${x - 9} 34h18M${x - 9} 50h18M${x - 9} 66h18`, '#00000055', 3) + R(x - 20, 82, 40, 14, C.ink, 4);
export default [
  { nama: 'strap-toggle-held-180-pounds-in-drywall', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Four wall anchors in drywall, each with a hanging weight that shows what it held in a Family Handyman pull test: ribbed plastic 80 pounds, twist-in 100, pop toggle 130 and strap toggle 180. The packages claim 22, 75, 60 and 80 pounds. A loaded shelf below pries on its top screw',
    html: judul('A strap toggle held twice<br>what ribbed plastic did') + adegan(1080, `
      ${R(0, 8, 800, 66, '#fff')}${L('M0 8H800M0 74H800', W.abu, 4)}
      ${jangkar(112, C.aksenMuda)}${jangkar(298, C.aksen)}${jangkar(478, W.abu)}${jangkar(664, W.biruTua)}
      ${P('M462 16h-34v-10h100v10h-34Z', W.abuTua)}${P('M646 16h-46v-10h128v10h-46Z', W.biruTua)}
      ${beban(112, 230, 62, 80)}${beban(298, 340, 70, 100)}${beban(478, 240, 80, 130)}${beban(664, 320, 98, 180)}
      ${T(112, 334, ['Ribbed plastic', 'pack: 22 lb'], { s: 26, c2: C.aksenTua })}${T(298, 454, ['Twist-in', 'pack: 75 lb'], { s: 26, c2: C.aksenTua })}
      ${T(478, 362, ['Pop toggle', 'pack: 60 lb'], { s: 26, c2: C.aksenTua })}${T(664, 462, ['Strap toggle', 'pack: 80 lb'], { s: 26, c2: C.aksenTua })}
      ${R(0, 540, 800, 380, C.muda)}
      ${R(48, 570, 44, 290, '#fff')}${L('M48 570V860M92 570V860', W.abu, 4)}
      ${G(92, 690, R(0, 0, 250, 20, W.kayuTua, 4) + P('M0 20h16v70h-16Z', W.abuTua) + L('M8 84L170 24', W.abuTua, 9) + buku(50, 0, 180, 92), 1, 3)}
      ${R(60, 698, 40, 9, C.ink, 3)}${panah(112, 660, 152, 606, W.merah, -.25)}${panah(366, 620, 366, 700, W.merah)}
      ${T(408, 626, ['A shelf pries like a lever.', 'Plan with the pack number,', 'never the test result.'], { a: 'start', s: 27 })}
      ${T(408, 772, ['Test: Family Handyman'], { a: 'start', s: 26, c: C.soft })}`) },
  { nama: 'tape-shelf-outline-overnight-before-drilling', h: 1060, bg: W.biru, logo: { terang: 1 },
    alt: 'Living room wall at night with a paper outline of a shelf taped above a sofa. The screws land on two hidden studs, a level sits on the outline, and a dashed line shows the wire that runs straight up from an outlet beside it',
    html: judul('Tape the shelf up for one<br>night before you drill') + adegan(1060, `
      ${R(0, 0, 800, 740, W.terang)}${R(0, 740, 800, 170, W.kayu)}${R(0, 730, 800, 16, '#fff')}
      ${R(206, 0, 44, 730, '#E9D5B8')}${R(506, 0, 44, 730, '#E9D5B8')}${L('M206 0V730M250 0V730M506 0V730M550 0V730', W.kayu, 3, 'stroke-dasharray="4 12"')}
      ${R(604, 20, 160, 170, C.gelap, 4, `stroke="#fff" stroke-width="12"`)}${bulan(690, 104, 34)}${O(636, 60, 4, '#fff')}${O(734, 150, 4, '#fff')}
      ${R(150, 180, 420, 190, '#fff', 4, `stroke="${C.aksen}" stroke-width="7" stroke-dasharray="18 12"`)}${R(140, 170, 52, 20, C.aksenMuda)}${R(528, 170, 52, 20, C.aksenMuda)}${R(140, 360, 52, 20, C.aksenMuda)}${R(528, 360, 52, 20, C.aksenMuda)}
      ${pot(310, 356, .8)}${buku(370, 356, 130, 100)}
      ${R(168, 356, 384, 16, W.kayuTua, 3)}${O(228, 364, 11, C.ink)}${O(528, 364, 11, C.ink)}
      ${R(262, 392, 232, 42, C.aksen, 6)}${R(340, 400, 76, 26, '#DDF3B5', 13)}${O(378, 413, 10, '#fff', `stroke="${C.utama}" stroke-width="3"`)}
      ${T(28, 60, ['Paper', 'outline,', 'all night'], { a: 'start' })}${panah(90, 140, 136, 172, C.aksen, -.2)}
      ${T(28, 300, ['Screws', 'hit the', 'studs'], { a: 'start', s: 26 })}${panah(126, 340, 210, 364, C.aksen, .2)}
      ${T(378, 470, 'Level after screw one', { s: 27 })}
      ${R(630, 560, 60, 84, '#fff', 8, `stroke="${W.abu}" stroke-width="4"`)}${L('M650 588v16M670 588v16', C.ink, 5)}${L('M660 556V214', W.merah, 6, 'stroke-dasharray="4 14"')}${T(680, 300, ['Wires', 'run', 'straight', 'up'], { a: 'start', s: 26, c: W.merah })}
      ${R(120, 560, 480, 140, C.tengah, 26)}${R(80, 610, 84, 130, C.utama, 24)}${R(560, 610, 60, 130, C.utama, 24)}${R(150, 650, 440, 70, C.utama, 16)}${R(110, 736, 24, 24, W.kayuTua)}${R(586, 736, 24, 24, W.kayuTua)}
      ${R(190, 590, 90, 76, C.aksen, 16, 'transform="rotate(-8 235 628)"')}
      ${T(48, 830, ['Leave room for a tall head', 'above the sofa'], { a: 'start', s: 27 })}`) },
];
