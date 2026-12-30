import { C, W, judul, adegan, T, R, O, P, L, G, panah, keranjang, jaket, sepatu, bot, orang } from '../benda.mjs';
export default [
  { nama: 'mudroom-cubby-one-person-needs', h: 1070, bg: C.muda, logo: { terang: 1 },
    alt: 'One mudroom cubby filled for a single person who stands beside it: a basket of hats and gloves on top, a coat and a bag on two hooks, two pairs of everyday shoes under the bench and one pair of boots on a rimmed tray',
    html: judul('Plan one full cubby<br>for each person') + adegan(1070, `
      ${R(0, 800, 800, 110, C.tengah)}
      ${R(48, 10, 440, 790, W.kayuTua, 6)}${R(68, 30, 400, 750, W.terang)}${R(68, 194, 400, 18, W.kayuMid)}${R(68, 560, 400, 22, W.kayuMid)}${R(68, 780, 400, 20, W.kayuMid)}
      ${O(200, 78, 22, C.aksen)}${P('M250 90c0-50 70-50 70 0Z', C.utama)}${O(285, 48, 9, C.aksenMuda)}${keranjang(140, 194, 256, 100)}${T(268, 150, 'Hats, gloves')}
      ${R(88, 236, 360, 24, W.kayuTua, 5)}${jaket(176, 268, C.aksen, 1.42)}
      ${L('M364 260v18', W.abuTua, 7)}${L('M322 344c0-88 84-88 84 0', C.utamaTua, 11)}${R(302, 336, 124, 136, C.utama, 18)}${R(322, 396, 84, 58, C.utamaTua, 10)}${R(352, 390, 24, 14, C.aksen, 3)}
      ${T(364, 518, 'Two hooks')}
      ${sepatu(92, 660, C.utama, .98)}${sepatu(192, 660, C.utama, .98)}${R(68, 662, 400, 10, W.kayuMid)}${sepatu(92, 772, W.bata, .98)}${sepatu(192, 772, W.bata, .98)}
      ${T(376, 620, ['Two pairs', 'to wear daily'], { s: 26 })}
      ${orang(700, 806, { s: 1.3, baju: C.tengah, lengan: 'M-30-222l-34 58M30-222l14 76' })}
      ${bot(500, 836, W.kayuTua, .72)}${bot(548, 836, W.kayuTua, .72)}${P('M484 828h148l-10 20H494Z', W.abuTua)}
      ${T(48, 852, 'One pair of boots on a tray', { a: 'start' })}`) },
];
