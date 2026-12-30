import { C, W, judul, adegan, T, R, O, P, L, G, wadah } from '../benda.mjs';
const karung = (x, y, w, h, f, s) => P(`M${x + 8} ${y - h}q${w / 2 - 8} 14 ${w - 16} 0q14 ${h / 2} 4 ${h}H${x + 4}q-10-${h / 2} 4-${h}Z`, f) + P(`M${x + 8} ${y - h}l-6-22h${w - 4}l-6 22q-${w / 2 - 8} 14-${w - 16} 0Z`, f) + L(`M${x + 8} ${y - h}q${w / 2 - 8} 14 ${w - 16} 0`, '#00000055', 5) + R(x + 18, y - h * .7, w - 36, 88, '#fff', 8) + T(x + w / 2, y - h * .7 + 38, s);
// container volume: 15.5 px of fill per quart at width 210
const wd = (x, qt, isi, f, w = 210, y = 700) => wadah(x, y, w, qt * 15.5 * (210 / w) + 24, .97, f);
export default [
  { nama: 'atta-and-rice-same-weight-different-bins', h: 1080, bg: C.latar, logo: { terang: 1 },
    alt: 'A 20 pound bag of atta stands over a 20 quart bin while a 20 pound bag of rice stands over an 11.5 quart bin, just under 3 gallons. Smaller containers beside them: 10 quarts for 10 pounds of atta and 3 quarts for 2 pounds of besan',
    html: judul('Same 20 lb, but atta<br>needs the bigger bin') + adegan(1080, `
      ${R(0, 700, 800, 220, W.kayu)}${R(0, 700, 800, 14, W.kayuTua)}
      ${karung(66, 330, 176, 240, '#C98B4B', ['20 lb', 'atta'])}${wd(48, 20, 1, '#D9B48A')}${T(153, 560, ['20 quarts', '5 gallons'])}
      ${karung(314, 460, 176, 240, C.tengah, ['20 lb', 'rice'])}${wd(296, 11.5, 1, '#F6F1E1')}${T(401, 606, ['11.5 quarts', 'under 3 gal'])}
      ${G(632, 470, karung(-62, 0, 124, 150, '#C98B4B', ['10 lb', 'atta']))}${wd(546, 10, 1, '#D9B48A', 172)}${T(632, 600, ['10', 'quarts'])}
      ${G(80, 0, P('M-40 748h84l8 30-4 100h-92l-4-100Z', '#E7C66B') + R(-38, 790, 80, 72, '#fff', 6) + T(2, 820, ['2 lb', 'besan'], { s: 26 }))}
      ${wadah(170, 878, 118, 110, .9, '#E7C66B')}${T(306, 820, ['needs', '3 quarts'], { a: 'start' })}`) },
];
