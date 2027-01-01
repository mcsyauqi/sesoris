import { C, W, judul, adegan, T, R, O, P, L, G, orang } from '../benda.mjs';
const kepala = (x, y, r, b, s = 1) => G(x, y, P('M-40 60V-10C-40-34-20-44 0-44s40 10 40 34V60Z', b) + R(-8, -60, 16, 22, '#D9A27C') + O(0, -78, 27, '#D9A27C') + P('M-29-74c-4-26 10-38 29-38s33 12 29 38c-6-12-14-18-24-20-11 6-24 6-34 20Z', r) + O(-8, -76, 3, C.ink) + O(9, -76, 3, C.ink) + L('M-6-66q7 6 14 0', C.ink, 2.5), s);
const tong = (x, y, w, h, f, s) => P(`M${x + 6} ${y - h}h${w - 12}l-8 ${h}h${-(w - 28)}Z`, f) + R(x - 4, y - h - 18, w + 8, 24, W.abu, 10) + R(x + w / 2 - 24, y - 10, 48, 14, W.abuTua, 5) + T(x + w / 2, y - h / 2 + 4, s, { c: '#fff', s: 34, c2: '#fff', lh: 34 });
export default [
  { nama: 'kitchen-trash-can-grows-with-the-household', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Three kitchen trash cans growing with the household: 7 to 10 gallons for one or two people, 12 to 14.5 for two to four and 16 to 20 for five or more. Under the counter, a pull-out holds two bins of 4 to 13 gallons for trash and recycling',
    html: judul('A family of five fills<br>twice the can of a couple') + adegan(1080, `
      ${R(0, 0, 800, 470, W.terang)}${R(0, 470, 800, 50, W.kayu)}${R(0, 462, 800, 12, '#fff')}
      ${kepala(80, 300, '#3A322A', C.aksen, 1)}${kepala(164, 300, '#8A5529', C.utama, 1)}${R(20, 340, 210, 120, W.terang)}
      ${kepala(304, 250, '#3A322A', C.tengah, 1)}${kepala(388, 250, '#8A5529', C.aksen, 1)}${kepala(346, 286, '#3A322A', W.biruTua, .8)}
      ${[0, 1, 2].map((i) => kepala(556 + i * 78, 150, ['#3A322A', '#8A5529', '#5F6E75'][i], [W.bata, C.utama, C.aksen][i], .92)).join('')}${kepala(596, 204, '#3A322A', C.tengah, .78)}${kepala(672, 204, '#8A5529', W.biruTua, .78)}
      ${tong(48, 486, 140, 186, C.utama, ['7-10', 'gal'])}${tong(266, 486, 160, 236, C.gelap, ['12-14.5', 'gal'])}${tong(540, 486, 190, 306, W.kayuTua, ['16-20', 'gal'])}
      ${R(0, 520, 800, 400, C.muda)}${R(0, 540, 800, 30, W.kayuTua)}
      ${R(30, 570, 340, 270, '#fff', 4)}${R(48, 590, 304, 230, W.abuMuda, 4)}${tong(68, 806, 124, 156, C.utama, ['Trash'])}${tong(212, 806, 124, 156, W.biruTua, ['Cans'])}
      ${R(20, 820, 360, 26, W.kayu, 4)}
      ${T(412, 640, ['Sorting recycling?', 'Two bins of 4 to 13 gal', 'replace one giant can'], { a: 'start', s: 28, lh: 36 })}`) },
];
