import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, centang, termometer, angin, matahari, tetes } from '../benda.mjs';
const kentang = (x, y, s = 1, f = '#C79A55') => G(x, y, P('M-54 4C-60-34-20-46 8-42 44-44 64-20 56 8 48 36 10 42-16 38-42 38-52 26-54 4Z', f) + [[-24, -10], [14, 12], [28, -18]].map(([a, b]) => O(a, b, 4.5, W.kayuTua)).join(''), s);
const bawang = (x, y, s = 1, f = '#C9703A') => G(x, y, P('M0-66C6-40 50-34 50 4 50 32 26 44 0 44S-50 32-50 4C-50-34-6-40 0-66Z', f) + L('M0-48C-24-20-24 20-4 42M0-48C24-20 24 20 4 42', W.kayuTua, 4) + L('M-10 46v8M0 46v10M10 46v8', W.kayuTua, 3), s);
export default [
  { nama: 'potatoes-in-the-dark-onions-in-the-breeze', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Kitchen with potatoes in a paper bag inside a dark low cabinet at 45 to 50 degrees, and onions across the room in a wire basket with moving air and no direct sun. Onions in a plastic bag are crossed out',
    html: judul('Potatoes want the dark,<br>onions want a breeze') + adegan(1080, `
      ${R(0, 0, 800, 800, W.terang)}${R(0, 800, 800, 120, W.kayu)}
      ${R(0, 330, 400, 26, W.kayuTua)}${R(20, 356, 370, 444, C.utama)}${R(42, 380, 326, 396, C.gelap, 4)}
      ${P('M96 776V590l16-18 16 18 16-18 16 18 16-18 16 18 16-18 16 18 16-18 16 18V776Z', W.kayu)}${[[136, 572], [196, 556], [240, 578], [170, 530]].map(([a, b]) => kentang(a, b, .66)).join('')}${P('M96 776V606l16-18 16 18 16-18 16 18 16-18 16 18 16-18 16 18 16-18 16 18V776Z', W.kayu)}${T(178, 700, ['Paper bag'], {})}
      ${termometer(322, 700, 200, .55)}${T(205, 440, '45 to 50°F', { c: '#fff', s: 34 })}${P('M390 356l70-26v470l-70-24Z', C.utamaTua)}${O(446, 590, 8, C.aksenMuda)}
      ${T(200, 296, 'Low, dark and closed')}
      ${R(70, 40, 250, 190, '#9CC7DA', 4, 'stroke="#fff" stroke-width="14"')}${matahari(196, 130, 36)}
      ${L('M630 0V250M630 250L530 380M630 250L730 380', W.abuTua, 6)}${[[580, 400], [676, 400], [628, 352], [630, 420]].map(([a, b]) => bawang(a, b, .92)).join('')}${P('M516 380H744L716 500H544Z', 'none', `stroke="${W.abuTua}" stroke-width="7" stroke-linejoin="round"`)}${L('M524 418H736M534 460H726M572 382l10 116M630 382v116M688 382l-10 116', W.abuTua, 4)}
      ${angin(470, 200, 96)}${angin(656, 250, 84)}${T(506, 70, ['Wire basket,', 'air on all sides'])}
      ${T(630, 552, 'Out of direct sun', { c: C.utamaTua })}
      ${G(634, 714, R(-90, -96, 180, 150, '#D8ECF5', 18, `stroke="${W.biruTua}" stroke-width="5"`) + bawang(-34, 4, .7) + bawang(36, 6, .7) + tetes(-60, -66, .6) + tetes(64, -60, .6))}${silang(716, 624, 26)}
      ${T(48, 860, 'Two corners of the same cool kitchen', { a: 'start', s: 27 })}`) },
  { nama: 'green-potato-out-sprouted-onion-stays', h: 1070, bg: C.aksenMuda, logo: { terang: 1 },
    alt: 'Cutting board with a firm potato and a firm onion with a small green shoot, both fine to use soon. Next to it a bin takes a green sprouted potato and a slimy, moldy onion',
    html: judul('Toss a green potato,<br>use a sprouted onion') + adegan(1070, `
      ${R(0, 400, 800, 28, W.kayuTua)}${R(0, 428, 800, 482, C.latar2)}
      ${R(30, 360, 740, 40, W.kayu, 12)}
      ${kentang(210, 276, 2.05)}${centang(330, 180, 30)}${T(190, 120, ['Firm, no green:', 'cook it'])}
      ${L('M560 190C550 130 520 110 500 96M562 190C562 130 570 100 586 70M566 190C580 140 604 126 622 120', C.tengah, 15)}${bawang(562, 274, 1.75)}${centang(672, 200, 30)}
      ${T(680, 60, ['Small shoot:', 'use it soon'])}
      ${P('M250 640H640L600 890H290Z', C.gelap)}${R(230, 622, 430, 30, W.abuTua, 12)}
      ${G(350, 560, L('M-40-60q-20-40 0-70M0-70q4-40 24-56M50-60q30-20 30-54', C.tengah, 14) + kentang(0, 0, 1.45, '#9DAF4E'), 1, -10)}
      ${G(556, 556, bawang(0, 0, 1.3, '#8A6242') + O(-24, 4, 18, C.tengah) + O(22, -8, 13, '#fff') + O(14, 24, 14, C.utama) + tetes(70, 30, .9, C.utama), 1, 12)}
      ${silang(230, 480, 26)}${silang(686, 490, 26)}
      ${T(122, 560, ['Green,', 'sprouting', 'or soft'], { c: W.merah })}${T(716, 580, ['Slimy', 'or moldy'], { c: W.merah, s: 27 })}
      ${T(445, 740, ['Cooking does not', 'remove the toxins'], { c: '#fff' })}`) },
];
