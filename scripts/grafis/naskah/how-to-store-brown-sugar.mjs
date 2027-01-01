import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, salju, uap, iris, tetes } from '../benda.mjs';
const S = '#A5652F', S2 = '#7C4518';
const gula = (x, y, w, h) => P(`M${x} ${y}V${y - h * .7}q${w * .25}-${h * .4} ${w * .5}-${h * .24}t${w * .5} 0V${y}Z`, S) + Array.from({ length: 7 }, (_, i) => O(x + w * (.12 + .125 * i), y - h * (.2 + (i % 3) * .17), 3, '#D9A063')).join('');
const stoples = (x, y, w, h, isi) => R(x, y - h, w, h, '#ffffffcc', 16, `stroke="${W.biruTua}" stroke-width="5"`) + gula(x + 8, y - 6, w - 16, h * isi) + R(x - 6, y - h - 22, w + 12, 30, C.utama, 8);
const cakram = (x, y) => `<ellipse cx="${x}" cy="${y + 7}" rx="46" ry="14" fill="${W.merah}"/><ellipse cx="${x}" cy="${y}" rx="46" ry="14" fill="${W.bata}"/>`;
const kepal = (x, y, s = 1) => G(x, y, P('M-60 0L-66-44-34-78 20-84 58-58 66-16 50 0Z', S) + L('M-34-78L-14-44-60 0M-14-44L66-16M20-84L-14-44', S2, 4), s);
export default [
  { nama: 'brown-sugar-soft-in-a-small-jar', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Cool cupboard with a small full jar of brown sugar for weekly baking and a second jar with a damp clay disk for monthly use. Beside it, flat sealed bags lie in the freezer for a few times a year, and a dry fridge holds a hard lump and is crossed out',
    html: judul('Air hardens brown sugar,<br>so keep the jar full') + adegan(1080, `
      ${R(0, 810, 800, 110, W.kayu)}${R(30, 20, 430, 790, W.kayuTua, 8)}${R(50, 40, 390, 750, W.terang)}${R(50, 410, 390, 18, W.kayuMid)}
      ${stoples(150, 408, 190, 190, .88)}${T(245, 92, ['Every week:', 'small airtight jar'])}
      ${stoples(150, 788, 190, 230, .62)}${cakram(245, 638)}${T(245, 478, ['Once a month:', 'add a damp clay disk'], { s: 27 })}
      ${R(480, 20, 296, 790, W.abuMuda, 16, `stroke="${W.abu}" stroke-width="6"`)}${R(502, 44, 252, 330, '#F2FAFD', 8)}${salju(534, 78, 18)}${salju(722, 84, 16)}
      ${[0, 1, 2].map((i) => R(528 + i * 6, 320 - i * 44, 196, 38, S, 12, `stroke="${W.biruTua}" stroke-width="4"`)).join('')}${T(628, 134, ['A few times a', 'year: freezer'], { s: 27 })}
      ${R(490, 392, 276, 10, W.abu)}${R(502, 420, 252, 366, W.biru, 8)}${kepal(620, 690, 1)}${R(502, 690, 252, 8, W.abu)}${silang(714, 600, 28)}${L('M530 560q14-16 28 0t28 0M530 590q14-16 28 0t28 0', W.biruTua, 5)}${T(628, 468, ['Fridge: dry air', 'makes a brick'], { s: 27, c: W.merah })}
      ${T(48, 874, 'Freeze it flat in sealed bags', { a: 'start' })}`) },
  { nama: 'hard-brown-sugar-microwave-now-bread-by-tomorrow', h: 1090, bg: C.aksenMuda, logo: { terang: 1 },
    alt: 'Hard lump of brown sugar between two kitchens: by day it goes into a bag to knead with a little water, into the microwave under a damp towel, or into a 250 degree oven. By night it sits in a closed jar with a slice of bread or a damp clay disk',
    html: judul('Need it now? Use heat.<br>Got a day? Use bread.') + adegan(1090, `
      ${R(0, 0, 800, 500, W.terang)}${R(0, 380, 800, 24, W.kayuTua)}${R(0, 404, 800, 96, C.muda)}
      ${R(30, 196, 250, 184, W.abuTua, 12)}${R(48, 214, 160, 148, C.gelap, 6)}${P('M76 340h104l-14 20H90Z', '#fff')}${gula(84, 340, 88, 34)}${P('M70 310q58-36 116 0v12H70Z', '#ffffffdd')}${[230, 262, 294].map((y) => O(244, y, 10, C.aksen)).join('')}
      ${T(156, 124, ['Microwave, damp', 'towel: 1 to 2 min'], { s: 27 })}
      ${kepal(404, 380, 1)}${R(330, 284, 150, 96, '#D8ECF566', 12, `stroke="${W.biruTua}" stroke-width="4"`)}${tetes(370, 250)}${tetes(410, 236, .8)}${T(404, 176, ['Knead in', 'water'], { s: 27 })}
      ${R(530, 90, 240, 400, '#fff', 8, `stroke="${W.abu}" stroke-width="5"`)}${[566, 612, 658, 704].map((x) => O(x, 126, 11, C.ink)).join('')}${R(552, 190, 196, 180, C.gelap, 8)}${R(560, 320, 180, 10, W.abu)}${P('M576 306h148l-8 16H584Z', W.abuTua)}${gula(588, 308, 124, 34)}${uap(650, 266, .7, C.aksen)}${R(560, 164, 180, 10, W.abu, 5)}${T(650, 430, ['Oven, 250°F,', 'stay close'], { s: 26 })}
      ${R(0, 500, 800, 430, C.gelap)}${P('M700 540a56 56 0 1 0 50 84 48 48 0 0 1-50-84Z', C.aksenMuda)}${O(560, 560, 4, '#fff')}${O(620, 610, 4, '#fff')}${O(60, 570, 4, '#fff')}
      ${R(0, 820, 800, 22, W.kayu)}${stoples(110, 818, 180, 200, .5)}${iris(162, 740, .95)}${stoples(390, 818, 180, 200, .5)}${cakram(480, 716)}
      ${T(200, 566, 'A slice of bread', { c: '#fff' })}${T(470, 552, ['or a damp', 'clay disk'], { c: '#fff' })}${T(690, 720, ['Overnight', 'to 2 days'], { c: C.aksenMuda })}
      ${T(48, 890, 'Take the bread out once it is soft', { a: 'start', c: '#fff' })}`) },
];
