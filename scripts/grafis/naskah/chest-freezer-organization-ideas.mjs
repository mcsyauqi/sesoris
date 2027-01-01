import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, plastik, salju, uap, roti } from '../benda.mjs';
const tas = (x, y, w, h, f, s) => L(`M${x + w * .3} ${y - h}q0-34 ${w * .2}-34t${w * .2} 34`, f, 9) + R(x, y - h, w, h, f, 10) + T(x + w / 2, y - h / 2 + 10, s, { c: '#fff', s: 26 });
const pak = (x, y, f, s, h = 250) => R(x, y - h, 44, h, f, 8, `stroke="${W.biruTua}" stroke-width="4"`) + `<g transform="rotate(-90 ${x + 31} ${y - h + 16})">${T(x + 31, y - h + 16, s, { a: 'end', s: 26, c: '#fff' })}</g>`;
export default [
  { nama: 'chest-freezer-tonight-on-top-roasts-below', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Chest freezer cut open: baskets on top hold fish, pizza and berries to eat soon, lift-out bags of meat, vegetables and soup stand in the middle, roasts and whole birds lie at the bottom, and bread sits on the step above the compressor',
    html: judul('Tonight\'s food on top,<br>big roasts at the bottom') + adegan(1080, `
      ${R(0, 800, 800, 120, W.kayu)}
      ${P('M40 130L76 6H724L760 130Z', '#fff', `stroke="${C.gelap}" stroke-width="8" stroke-linejoin="round"`)}${R(70, 112, 660, 12, W.abu, 5)}
      ${R(36, 130, 728, 680, '#fff', 14, `stroke="${C.gelap}" stroke-width="8"`)}${P('M64 156H736V590H560V782H64Z', '#DCEFF7')}
      ${R(584, 614, 152, 168, W.abuMuda, 8)}${L('M610 640h100M610 664h100M610 688h100', W.abuTua, 7)}${T(660, 746, 'Motor', { c: W.abuTua, s: 26 })}
      ${[[84, 300, ], [408, 300]].map(([x, w]) => P(`M${x} 190h${w}l-14 130h${-(w - 28)}Z`, '#ffffffbb', `stroke="${C.aksen}" stroke-width="7" stroke-linejoin="round"`) + L(`M${x + 8} 232h${w - 16}M${x + 12} 276h${w - 24}`, C.aksen, 4)).join('')}
      ${P('M120 312q40-60 110-34l34-22v62l-34-16q-70 30-110 10Z', W.biruTua)}${O(146, 300, 4, '#fff')}${R(276, 250, 92, 60, W.bata, 5)}${O(322, 280, 20, C.aksenMuda)}
      ${[0, 1, 2, 3, 4, 5].map((i) => O(450 + i * 24, 300 - (i % 2) * 20, 14, i % 2 ? W.bata : W.biruTua)).join('')}${[0, 1, 2].map((i) => `<ellipse cx="${610 + i * 32}" cy="296" rx="26" ry="18" fill="${W.kayu}"/>`).join('')}
      ${T(234, 222, 'Eat this week', { s: 27 })}${T(558, 222, 'Daily extras', { s: 27 })}
      ${tas(80, 556, 108, 150, W.merah, 'Meat')}${tas(200, 556, 108, 166, C.utama, 'Veg')}${tas(320, 556, 108, 150, C.aksenTua, 'Fruit')}${tas(440, 556, 108, 166, C.utamaTua, 'Soup')}
      ${roti(596, 590, 124, 84)}${T(658, 484, 'Bread')}
      ${P('M84 772q-10-120 90-120t104 120Z', W.kayu)}${L('M84 740q-20-20-4-34M272 740q24-22 6-38', W.kayu, 22)}${T(180, 740, 'Whole bird', { s: 26 })}
      ${P('M330 772v-76q0-34 34-34h130q40 0 40 40v70Z', W.bata)}${L('M352 666v104M506 666v104', '#F7E3CB', 5)}${T(432, 740, 'Roast', { c: '#fff', s: 30 })}
      ${salju(312, 604, 20)}${salju(528, 604, 16)}
      ${T(48, 866, 'One lift-out bag per food group', { a: 'start' })}`) },
  { nama: 'file-flat-frozen-packs-like-records', h: 1090, bg: C.gelap, logo: { terang: 1 },
    alt: 'Soup cools in a shallow pan, a sealed bag freezes flat on a tray at one inch thick, and solid packs labeled chili, rice, beans, sauce and beef stand upright in a crate like records. A pile of soft unfrozen bags is crossed out',
    html: judul('Freeze it flat, then file<br>it like a record', '#fff') + adegan(1090, `
      ${R(0, 0, 800, 330, C.muda)}${R(0, 320, 800, 24, W.kayuTua)}
      ${P('M50 250H300l-18 66H68Z', W.abuTua)}${R(36, 240, 278, 16, W.abu, 6)}${P('M58 256H292l-6 22H64Z', W.bata)}${uap(176, 226, 1.1)}${T(176, 60, 'Cool it shallow')}
      ${panah(338, 270, 398, 270, C.aksen)}
      ${R(420, 296, 340, 18, W.abu, 6)}${R(446, 248, 288, 48, W.bata, 16, `stroke="${W.biruTua}" stroke-width="5"`)}${R(712, 244, 28, 56, W.biruTua, 5)}${L('M420 248v48M408 248h24M408 296h24', C.aksenTua, 5)}
      ${T(590, 170, ['Press the air out,', '1 in. thick'])}${salju(450, 90, 24)}${salju(740, 60, 20)}${T(590, 70, 'On a tray until solid', { s: 26 })}
      ${[['Chili', W.merah], ['Rice', W.abuTua], ['Beans', W.kayuTua], ['Sauce', C.aksenTua], ['Beef', W.bata], ['Soup', C.utama], ['Stock', W.biruTua]].map(([s, f], i) => pak(70 + i * 56, 760 - (i === 3 ? 70 : 0), f, s, 290)).join('')}
      ${P('M40 610H490L476 790H54Z', W.kayu)}${L('M48 670H484M52 730H480', W.kayuTua, 6)}${R(30, 598, 470, 24, W.kayuTua, 6)}${R(200, 690, 130, 26, W.kayuTua, 13)}
      ${T(265, 846, 'Labels on the top edge', { c: '#fff' })}
      ${panah(590, 360, 510, 440, C.aksen, -.25)}
      ${[0, 1, 2].map((i) => P(`M${556 - i * 4} ${720 - i * 46}q0-44 30-44h120q34 0 34 44-90 22-184 0Z`, [C.tengah, C.aksenMuda, W.bata][i], `stroke="${W.biruTua}" stroke-width="4"`)).join('')}${silang(740, 566, 28)}
      ${T(644, 776, ['Still soft:', 'do not stack'], { c: '#fff', c2: C.aksenMuda })}`) },
];
