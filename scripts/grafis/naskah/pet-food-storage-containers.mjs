import { C, W, judul, adegan, T, R, O, P, L, kantong, wadah } from '../benda.mjs';
const roda = (x, y) => O(x, y, 10, W.abuTua);
const kaleng = (x, y, w, h) => R(x, y - h, w, h, W.abu, 14) + R(x + 10, y - h + 20, 12, h - 40, '#ffffff66', 6) + R(x - 5, y - h - 14, w + 10, 26, W.abuTua, 8) + R(x + w / 2 - 22, y - h - 26, 44, 14, C.ink, 6);
const tulang = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-24, -7, 48, 14, '#fff', 6)}${O(-24, -8, 9, '#fff')}${O(-24, 8, 9, '#fff')}${O(24, -8, 9, '#fff')}${O(24, 8, 9, '#fff')}</g>`;
export default [
  { nama: 'pet-food-bin-by-bag-weight', h: 1000, bg: C.aksenMuda, logo: { terang: 1 },
    alt: 'Three bags of kibble next to the bins that take them: a 20 pound bag with a 28 quart bin rated for 22 pounds, a 30 pound bag with a steel can rated for 30 to 35 pounds, and a 40 pound bag with a rolling bin rated for up to 40 pounds',
    html: judul('Match the bin to the bag<br>by pounds of kibble') + adegan(1000, `
      ${R(0, 0, 800, 560, W.terang)}${R(0, 560, 800, 280, W.kayu)}
      ${kantong(26, 600, 92, 150, W.kayuTua)}${tulang(72, 520, .8)}${wadah(136, 590, 100, 150, .75, '#B97F4A')}${roda(152, 598)}${roda(220, 598)}
      ${kantong(276, 600, 104, 210, C.aksenTua)}${tulang(328, 494, .9)}${kaleng(400, 600, 106, 210)}
      ${kantong(546, 600, 112, 280, C.gelap)}${tulang(602, 460, 1)}${wadah(676, 590, 110, 270, .78, '#B97F4A')}${roda(694, 598)}${roda(768, 598)}
      ${T(130, 396, ['20 lb bag'], { s: 32 })}${T(394, 340, ['30 lb bag'], { s: 32 })}${T(664, 270, ['40 lb bag'], { s: 32 })}
      ${T(130, 660, ['28 quart bin', 'rated 22 lb'], { s: 28 })}${T(394, 660, ['Steel can rated', '30 to 35 lb'], { s: 28 })}${T(664, 660, ['Rolling bin rated', 'up to 40 lb'], { s: 28 })}
      ${T(300, 130, 'Leave the food in its own bag', { s: 30, c: C.utamaTua })}`) },
];
