import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, salju, kantong, biji, mug, uap, tetes } from '../benda.mjs';
const kaleng = (x, y, w, h, f = C.gelap) => R(x, y - h, w, h, f, 10) + R(x - 5, y - h - 14, w + 10, 26, W.kayu, 7);
const bekal = (x, y, s, f = '#ffffffbb') => G(x, y, R(0, -96, 92, 96, f, 10, `stroke="${W.biruTua}" stroke-width="4"`) + R(0, -96, 92, 13, W.biruTua, 5) + [[22, -20], [46, -16], [70, -22], [32, -44], [60, -46], [46, -66]].map(([a, b], i) => biji(a, b, .9, i * 40)).join(''), s);
export default [
  { nama: 'beans-in-the-cupboard-extra-in-the-freezer', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Kitchen wall with coffee in three places: a dark airtight tin for this week and a sealed bag for the next two weeks inside a closed cupboard, small sealed portions in the freezer for later, and a humid fridge crossed out',
    html: judul('Cupboard now, freezer<br>later, fridge never') + adegan(1080, `
      ${R(0, 810, 800, 110, W.kayu)}
      ${R(30, 20, 430, 380, W.kayuTua, 8)}${R(50, 40, 390, 340, C.gelap)}${P('M460 20l60 30v380l-60-30Z', W.kayuMid)}${O(504, 230, 8, C.ink)}
      ${kaleng(80, 378, 120, 170, W.abuTua)}${biji(140, 300, 2)}${T(140, 120, ['This week:', 'airtight tin'], { c: '#fff', s: 27 })}
      ${kantong(270, 378, 130, 190, W.kayu)}${O(335, 300, 34, '#F3DFC4')}${biji(335, 300, 1.3)}${T(330, 90, ['Next 2 weeks:', 'sealed bag'], { c: C.aksenMuda, s: 27 })}
      ${R(540, 20, 236, 790, W.abuMuda, 16, `stroke="${W.abu}" stroke-width="6"`)}${R(560, 44, 196, 300, '#F2FAFD', 8)}${salju(590, 76, 18)}${salju(728, 84, 14)}${bekal(566, 336, .95)}${bekal(662, 336, .95)}${T(658, 156, ['Later:', 'weekly packs'], { s: 27 })}
      ${R(548, 360, 220, 10, W.abu)}${R(560, 386, 196, 400, W.biru, 8)}${R(560, 590, 196, 8, W.abu)}${kantong(610, 588, 90, 100, W.kayu)}${silang(700, 490, 26)}${tetes(590, 450)}${tetes(730, 430, .8)}${T(658, 656, ['Fridge: damp,', 'full of smells'], { s: 26, c: W.merah })}
      ${R(0, 560, 530, 24, W.kayuTua)}${R(20, 584, 490, 226, C.utama)}${R(264, 584, 4, 226, C.utamaTua)}${O(240, 690, 8, C.aksenMuda)}${O(292, 690, 8, C.aksenMuda)}
      ${mug(90, 560, C.aksen, 1.2)}${uap(128, 478, .7)}${T(340, 510, ['Cool, dark,', 'away from steam'])}
      ${T(48, 874, 'Finish an open bag in 1 to 2 weeks', { a: 'start' })}`) },
  { nama: 'split-a-new-bag-of-beans-on-day-one', h: 1090, bg: C.aksenMuda, logo: { terang: 1 },
    alt: 'Open bag of coffee beans with a roast date on its label pours into two streams: one fills an airtight tin with a week of beans, the other fills small sealed packs for the freezer. A hand grinder waits beside a cup for grinding just before brewing',
    html: judul('Split a new bag on<br>the day you buy it') + adegan(1090, `
      ${R(0, 800, 800, 130, W.kayuTua)}
      ${kantong(270, 300, 260, 264, W.kayuTua)}${R(306, 90, 188, 130, '#fff', 8)}${T(400, 134, ['Roast date,', 'not best-by'], { s: 27 })}${biji(400, 196, .9, 60)}${P('M270 296h260l-20 30H290Z', C.gelap)}
      ${[[330, 352], [306, 388], [276, 420], [250, 458], [226, 500], [214, 542]].map(([a, b], i) => biji(a, b, 1.15, i * 33)).join('')}${[[470, 352], [496, 388], [526, 420], [552, 458], [578, 496], [590, 530]].map(([a, b], i) => biji(a, b, 1.15, i * 47)).join('')}
      ${T(120, 380, ['One week:', 'dark tin'])}${T(684, 370, ['The rest:', 'freezer packs'])}
      ${R(140, 590, 150, 200, C.gelap, 12)}${R(130, 780, 170, 20, C.ink, 6)}${G(90, 600, R(-64, -14, 130, 26, C.utama, 8), 1, -24)}
      ${bekal(460, 690, 1.15)}${bekal(576, 690, 1.15)}${bekal(520, 798, 1.15)}${bekal(636, 798, 1.15)}${salju(746, 570, 26)}
      ${R(336, 676, 84, 122, W.kayuMid, 6)}${R(352, 740, 52, 34, W.kayuTua, 4)}${O(378, 757, 5, C.aksenMuda)}${P('M344 676l12-40h44l12 40Z', W.abu)}${L('M378 636v-26h44', C.ink, 8)}${O(426, 606, 11, C.aksen)}
      ${T(48, 850, ['Grind just before', 'you brew'], { a: 'start', c: '#fff' })}${mug(330, 898, C.aksen, 1)}`) },
];
