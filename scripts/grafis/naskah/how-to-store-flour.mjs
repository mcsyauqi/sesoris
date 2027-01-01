import { C, W, judul, adegan, T, R, O, P, L, G, panah, wadah, salju, plastik } from '../benda.mjs';
const gandum = (x, y, s = 1, c = W.kayuTua) => G(x, y, L('M0 30V-30', c, 4) + [-20, -6, 8].map((d) => L(`M0 ${d + 10}q-14-2-16-16M0 ${d + 10}q14-2 16-16`, c, 5)).join(''), s);
const karung = (x, y, w, h, f) => P(`M${x} ${y}V${y - h + 20}l12-20h${w - 24}l12 20V${y}Z`, '#fff', `stroke="${W.abu}" stroke-width="4"`) + R(x + 2, y - h * .62, w - 4, h * .34, f) + gandum(x + w / 2, y - h * .45, h / 260, '#fff');
export default [
  { nama: 'white-flour-in-the-cupboard-nut-flour-in-the-freezer', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Kitchen with a dark cupboard and a freezer side by side. The cupboard holds an airtight box of white flour and a small bag of whole wheat used every week. The freezer holds sealed packs of nut flour and whole wheat that is rarely used',
    html: judul('Oily flours go cold,<br>white flour can stay out') + adegan(1080, `
      ${R(0, 810, 800, 110, W.kayu)}
      ${R(30, 20, 390, 790, W.kayuTua, 8)}${R(50, 40, 350, 750, W.terang)}${R(50, 420, 350, 18, W.kayuMid)}
      ${wadah(90, 418, 270, 220, .8, '#F6EBDA')}${T(225, 300, ['White flour:', 'airtight'])}
      ${karung(140, 786, 170, 240, W.kayu)}${T(225, 486, ['Whole wheat you', 'use every week'])}
      ${R(440, 20, 330, 790, W.abuMuda, 16, `stroke="${W.abu}" stroke-width="6"`)}${R(464, 44, 282, 742, '#F2FAFD', 8)}${R(464, 420, 282, 12, W.abu)}${R(464, 692, 282, 12, W.abu)}
      ${salju(506, 96, 26)}${salju(708, 120, 20)}
      ${plastik(490, 416, 108, 190, '#ffffffcc')}${R(498, 290, 92, 118, '#D9B383', 8)}${plastik(614, 416, 108, 190, '#ffffffcc')}${R(622, 290, 92, 118, '#C99A63', 8)}${[[520, 320], [560, 350], [530, 384], [646, 320], [690, 346], [654, 384]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="10" ry="6" fill="${W.kayuTua}" transform="rotate(-30 ${a} ${b})"/>`).join('')}
      ${T(606, 180, 'Nut flour: freezer')}
      ${plastik(510, 690, 190, 190, '#ffffffcc')}${karung(530, 684, 150, 158, W.kayuTua)}${T(606, 738, ['Whole wheat', 'you rarely use'])}
      ${T(48, 874, 'Far from the oven and the onions', { a: 'start' })}`) },
  { nama: 'flour-freezes-four-days-then-into-the-box', h: 1090, bg: C.gelap, logo: { terang: 1 },
    alt: 'New bag of flour inside a freezer with a four day calendar, set at 0 degrees, for homes that have had bugs. On the counter the flour is poured into an airtight box with the type and best-by date taped on, and the lot code is cut from the bag and kept',
    html: judul('Had bugs before? Freeze<br>the new bag four days', '#fff') + adegan(1090, `
      ${R(40, 10, 720, 380, W.abuMuda, 16, `stroke="${W.abu}" stroke-width="6"`)}${R(66, 34, 668, 300, '#F2FAFD', 8)}${karung(110, 334, 170, 250, C.aksen)}${salju(330, 90, 26)}${salju(700, 80, 24)}${salju(340, 270, 20)}
      ${R(410, 96, 250, 200, '#fff', 10, `stroke="${C.utama}" stroke-width="6"`)}${R(410, 96, 250, 48, C.utama, 8)}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => R(430 + (i % 4) * 54, 160 + Math.floor(i / 4) * 62, 44, 50, i < 4 ? C.aksen : C.muda, 5)).join('')}${T(535, 130, '4 days', { c: '#fff' })}
      ${T(400, 374, '0°F')}
      ${panah(200, 404, 200, 470, C.aksen)}
      ${R(0, 760, 800, 24, W.kayuTua)}${R(0, 470, 800, 290, 'none')}
      ${G(236, 640, karung(-80, 90, 160, 210, C.aksen), 1, 62)}${P('M322 560q44 10 50 70v60h-34v-54q-4-40-30-54Z', '#F6EBDA')}
      ${wadah(330, 756, 250, 176, .5, '#F6EBDA')}${R(372, 668, 166, 74, C.aksenMuda, 4)}${T(455, 698, ['Bread flour', 'Best by'], { s: 26 })}
      ${T(560, 486, ['Airtight box,', 'type and date'], { c: '#fff' })}${panah(620, 530, 548, 660, C.aksen, -.2)}
      ${G(640, 742, R(0, -84, 120, 84, '#fff', 3, `stroke="${W.abu}" stroke-width="3" stroke-dasharray="8 6"`) + R(16, -66, 88, 20, C.aksen, 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => R(18 + i * 10, -36, i % 3 ? 4 : 7, 26, C.ink)).join(''), 1, -4)}
      ${T(400, 836, ['Keep the lot code from the bag,', 'so you can check a recall'], { c: '#fff' })}`) },
];
