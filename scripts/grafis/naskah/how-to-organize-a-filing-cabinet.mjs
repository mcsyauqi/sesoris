import { C, W, judul, adegan, T, R, O, P, L, G, panah, pot } from '../benda.mjs';
const kertas = (x, y, r = 0, s = 1) => G(x, y, R(0, 0, 76, 96, '#fff', 3, `stroke="${W.abu}" stroke-width="3"`) + L('M14 24h48M14 42h48M14 60h30', W.abu, 5), s, r);
const map = (x, y, w, h, f, k) => P(`M${x} ${y}V${y - h + 18}h${w * k}v-18h${w * .34}v18h${w * (.66 - k)}V${y}Z`, f);
export default [
  { nama: 'home-office-birth-papers-safe-slips-shredded', h: 1090, bg: C.latar2, logo: { terang: 1 },
    alt: 'Home office showing how long papers stay: birth and marriage papers in a locked safe forever, tax returns in a cabinet for 3 to 7 years, bank statements and pay stubs in a desk tray for 1 year, and ATM slips going into a shredder now',
    html: judul('Birth papers stay for life,<br>ATM slips go today') + adegan(1090, `
      ${R(0, 0, 800, 770, W.terang)}${R(0, 770, 800, 160, W.kayu)}
      ${R(36, 300, 290, 20, W.kayuTua, 4)}${L('M70 320v46M292 320v46', W.kayuTua, 12)}${R(60, 60, 240, 240, C.gelap, 14)}${R(80, 80, 200, 200, W.abuTua, 8)}${O(200, 180, 46, W.abuMuda)}${L('M200 140v80M160 180h80M172 152l56 56M228 152l-56 56', C.gelap, 7)}${O(200, 180, 14, C.aksen)}${R(96, 160, 16, 50, C.aksen, 4)}
      ${T(470, 90, ['Forever, locked:', 'birth, marriage, wills'])}${kertas(360, 176, -8)}${kertas(440, 170, 4)}${O(498, 246, 15, C.aksen)}${panah(350, 236, 306, 236, C.aksen)}
      ${R(40, 420, 250, 350, W.abu, 8)}${R(56, 438, 218, 150, W.abuMuda, 5)}${R(56, 604, 218, 150, W.abuMuda, 5)}${R(128, 560, 74, 14, C.ink, 7)}${R(128, 724, 74, 14, C.ink, 7)}${T(165, 490, ['3 to 7 years:', 'tax returns'])}${T(165, 672, 'W-2s, 1099s')}
      ${R(340, 560, 430, 22, W.kayuTua, 4)}${R(356, 582, 20, 188, W.kayuTua)}${R(734, 582, 20, 188, W.kayuTua)}
      ${kertas(376, 452, 0, .9)}${kertas(396, 444, 5, .9)}${R(360, 530, 170, 30, C.aksen, 6)}${T(566, 396, ['1 year: statements,', 'pay stubs'])}${pot(700, 560, .8)}
      ${R(470, 650, 210, 56, C.gelap, 10)}${R(484, 706, 182, 64, W.abuMuda)}${Array.from({ length: 9 }, (_, i) => L(`M${500 + i * 19} 708q6 16 0 50`, '#fff', 8)).join('')}${G(534, 590, R(0, 0, 80, 70, '#fff', 2, `stroke="${W.abu}" stroke-width="3"`) + L('M12 20h54M12 38h40', W.abu, 5))}${R(484, 650, 182, 10, C.ink, 4)}
      ${T(576, 824, 'Shred now: ATM slips')}
      ${T(48, 824, ['3 years is the usual', 'IRS rule'], { a: 'start', s: 27, c2: C.gelap })}`) },
  { nama: 'filing-cabinet-heavy-archive-in-the-bottom', h: 1090, bg: C.gelap, logo: { terang: 1 },
    alt: 'Two-drawer filing cabinet pulled open from the side: this year\'s bills at the front of the top drawer with insurance and health behind, and heavy past tax years with home records in the bottom drawer that keeps the cabinet steady',
    html: judul('A heavy bottom drawer<br>keeps the cabinet steady', '#fff') + adegan(1090, `
      ${R(0, 820, 800, 110, W.kayuTua)}
      ${R(36, 20, 560, 800, W.abu, 10)}${R(56, 44, 520, 360, C.utamaTua, 4)}${R(56, 436, 520, 360, C.utamaTua, 4)}
      ${map(84, 380, 108, 210, W.biruTua, .1)}${map(150, 380, 108, 196, C.tengah, .5)}${map(216, 380, 108, 210, C.aksenMuda, .1)}${map(372, 380, 120, 210, C.aksen, .1)}${map(440, 380, 120, 196, W.bata, .5)}
      ${R(56, 290, 540, 114, W.abuMuda, 4)}${R(596, 60, 30, 344, W.abuMuda, 6)}${R(626, 170, 22, 100, C.ink, 8)}
      ${T(210, 346, ['Insurance, health'], { s: 27 })}${T(466, 346, ['Bills this year'], { s: 27 })}${T(316, 104, 'Monthly files in front', { c: C.aksenMuda })}
      ${map(76, 772, 130, 230, W.kayuTua, .1)}${map(130, 772, 130, 214, W.kayu, .5)}${map(184, 772, 130, 230, W.kayuTua, .5)}${map(250, 772, 120, 214, W.kayu, .2)}${map(390, 772, 150, 200, W.biruTua, .1)}
      ${R(56, 690, 540, 106, W.abuMuda, 4)}${R(596, 452, 30, 344, W.abuMuda, 6)}${R(626, 560, 22, 100, C.ink, 8)}
      ${T(330, 752, 'Past tax years, home records', { s: 27 })}
      ${panah(700, 520, 700, 740, C.aksen, 0, 12)}${T(714, 470, ['Weight', 'down low'], { c: '#fff', s: 26 })}
      ${T(712, 90, ['One', 'drawer', 'open at', 'a time'], { c: '#fff', s: 26 })}
      ${T(48, 884, 'Leave 3 to 4 inches free in each', { a: 'start', c: '#fff' })}`) },
];
