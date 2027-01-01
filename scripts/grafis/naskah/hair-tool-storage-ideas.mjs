import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, boks, uap, orang } from '../benda.mjs';
const pengering = (x, y, s = 1, r = 0, f = W.bata) => G(x, y, P('M0-30h104q34 0 34 36t-34 36H0Z', f) + R(-26, -22, 30, 56, C.ink, 4) + R(62, 36, 32, 92, f, 10) + R(70, 56, 14, 22, '#fff', 4) + O(104, 6, 17, '#ffffff66'), s, r);
const catok = (x, y, s = 1, r = 0) => G(x, y, R(0, -18, 210, 15, C.ink, 7) + R(0, 3, 210, 15, C.ink, 7) + R(8, -4, 90, 4, C.aksen) + R(8, 0, 90, 4, C.aksen) + O(204, 0, 17, C.gelap), s, r);
const keriting = (x, y, s = 1, r = 0) => G(x, y, R(0, -11, 120, 22, W.abu, 11) + R(114, -15, 92, 30, C.ink, 10) + O(150, 0, 5, C.aksen), s, r);
export default [
  { nama: 'bathroom-vanity-spot-for-each-hair-tool', h: 1090, bg: C.latar2, logo: { terang: 1 },
    alt: 'Bathroom vanity where the curling iron stands in an upright holder on the counter, the flat iron cools on a mat at the back, the dryer sits in a deep drawer below, and a labeled bin of rarely used tools is on a high closet shelf',
    html: judul('Hot tools on top,<br>cold tools below') + adegan(1090, `
      ${R(0, 0, 800, 800, W.terang)}${R(0, 800, 800, 130, W.kayu)}
      ${R(44, 20, 270, 220, '#BFDDEA', 20, 'stroke="#fff" stroke-width="16"')}${L('M80 200L160 50M120 210L210 50', '#ffffffaa', 12)}
      ${R(560, 0, 220, 800, W.kayu)}${R(578, 0, 184, 782, '#fff')}${R(578, 190, 184, 14, W.kayuTua)}${boks(596, 190, 148, 90, C.aksenMuda, C.aksen)}${T(670, 50, ['Rarely used:', 'high bin'], { s: 26 })}${[0, 1, 2, 3].map((i) => R(600, 740 - i * 44, 140, 38, [C.tengah, C.muda][i % 2], 12)).join('')}${R(578, 782, 184, 10, W.kayuTua)}${R(578, 440, 184, 14, W.kayuTua)}${R(606, 360, 50, 80, C.utama, 8)}${R(676, 330, 44, 110, W.biruTua, 8)}
      ${R(20, 470, 520, 26, '#fff', 6, `stroke="${W.abu}" stroke-width="3"`)}
      ${R(48, 448, 250, 20, C.aksen, 8)}${catok(64, 428, 1)}${uap(130, 400, .8)}${T(174, 286, ['Flat iron:', 'mat until cold'])}
      ${G(430, 408, keriting(-110, 0, .95), 1, 90)}${P('M384 376h92l-12 92h-68Z', W.abuTua)}${T(430, 226, ['Curling iron:', 'upright'], { s: 27 })}
      ${R(20, 496, 520, 304, C.utama, 4)}${R(44, 520, 472, 140, W.kayu, 4)}${R(58, 534, 444, 112, C.gelap)}${pengering(140, 572, 1, 0)}${L('M330 600a34 26 0 1 1 1 1M330 600a28 20 0 1 1 4 6', W.abu, 6)}${R(300, 534, 8, 112, W.kayu)}
      ${R(32, 648, 496, 96, '#fff', 8)}${R(220, 712, 120, 16, C.ink, 8)}${T(280, 696, 'Dryer: deep drawer')}
      ${T(48, 862, ['Unplugged, dry and', 'away from the basin'], { a: 'start' })}`) },
  { nama: 'hot-iron-cools-at-the-back-of-the-counter', h: 1080, bg: C.gelap, logo: { terang: 1 },
    alt: 'Flat iron cooling on a heat-resistant mat against the wall, unplugged, with a toddler far below who cannot reach it. Underneath, the cold iron rests in a drawer with its cord in a loose strapped loop, and a cord wound tight around the handle is crossed out',
    html: judul('Cool it at the back,<br>loop the cord loose', '#fff') + adegan(1080, `
      ${R(0, 0, 800, 500, W.terang)}
      ${R(50, 90, 70, 100, '#fff', 8, `stroke="${W.abu}" stroke-width="4"`)}${L('M74 116v18M96 116v18M74 152v18M96 152v18', C.ink, 5)}${R(170, 126, 46, 36, C.ink, 7)}${L('M156 136h14M156 152h14', W.abuTua, 5)}${L('M216 144q70 0 60 60t60 50', C.ink, 7)}${T(130, 60, 'Unplug it first')}
      ${R(220, 276, 360, 24, C.aksen, 10)}${catok(260, 254, 1.3)}${uap(330, 214, 1)}${uap(450, 190, .8)}${T(470, 100, 'On a mat until fully cold')}
      ${R(20, 300, 580, 26, '#fff', 5, `stroke="${W.abu}" stroke-width="3"`)}${R(20, 326, 560, 174, C.utama)}${O(290, 410, 8, C.aksenMuda)}${O(320, 410, 8, C.aksenMuda)}${R(303, 326, 4, 174, C.utamaTua)}
      ${orang(690, 500, { s: .78, baju: W.bata, lengan: 'M-30-222l-44-54M30-222l14 76' })}${T(690, 212, 'Out of reach')}
      ${R(0, 500, 800, 22, W.kayu)}
      ${R(40, 570, 460, 220, W.kayu, 8)}${R(60, 590, 420, 170, '#F3DFC4', 4)}${catok(84, 640, 1)}${O(390, 674, 54, 'none', `stroke="${C.ink}" stroke-width="7"`)}${O(390, 674, 42, 'none', `stroke="${C.ink}" stroke-width="7"`)}${R(372, 714, 36, 26, C.aksen, 5)}${T(196, 712, ['Loose loop,', 'soft strap'])}
      ${R(24, 760, 492, 64, '#fff', 8)}${R(210, 784, 120, 16, C.ink, 8)}
      ${R(560, 610, 210, 34, W.abuMuda, 14)}${[0, 1, 2, 3, 4, 5].map((i) => L(`M${640 + i * 18} 602l10 50`, W.bata, 9)).join('')}${silang(750, 590, 26)}${T(654, 710, ['Wound tight:', 'cord fails'], { c: '#fff', c2: C.aksenMuda })}`) },
];
