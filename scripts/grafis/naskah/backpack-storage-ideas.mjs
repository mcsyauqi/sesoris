import { C, W, judul, adegan, T, R, O, P, L, G, panah, ransel, buku } from '../benda.mjs';
const kotakbekal = (x, y, s = 1) => G(x, y, L('M30-58q0-24 24-24t24 24', C.ink, 7) + R(0, -60, 108, 60, C.aksen, 10) + R(0, -36, 108, 6, C.ink) + R(46, -42, 16, 18, C.aksenMuda, 3), s);
const lembar = (x, y, r = 0) => G(x, y, R(0, -70, 54, 70, '#fff', 3, `stroke="${W.abu}" stroke-width="3"`) + L('M10-54h34M10-40h34M10-26h20', W.abu, 4), 1, r);
export default [
  { nama: 'house-with-a-spot-for-every-bag', h: 1080, bg: W.biru, logo: { terang: 1 },
    alt: 'House cutaway with four bags: a school backpack on a low hook by the front door, a laptop bag on a shelf beside the desk, an open gym bag on a hook with air around it, and a hiking pack hanging in a dry closet with its buckles fastened',
    html: judul('Every bag lives next to<br>the place you use it') + adegan(1080, `
      ${P('M0 120L400 0 800 120V150H0Z', C.gelap)}${R(30, 140, 740, 680, W.kayuTua)}${R(48, 158, 350, 310, W.terang)}${R(416, 158, 336, 310, C.aksenMuda)}${R(48, 486, 300, 316, C.muda)}${R(366, 486, 386, 316, W.terang)}${R(0, 820, 800, 100, C.tengah)}
      ${R(70, 360, 240, 14, W.kayuTua, 3)}${R(80, 374, 12, 94, W.kayuTua)}${R(290, 374, 12, 94, W.kayuTua)}${R(120, 290, 100, 62, C.ink, 5)}${R(128, 298, 84, 46, '#9CC7DA', 2)}${R(104, 352, 132, 8, W.abuTua, 3)}
      ${R(286, 276, 104, 12, W.kayuTua, 3)}${L('M316 216q0-22 22-22t22 22', C.ink, 6)}${R(294, 214, 88, 62, W.biruTua, 8)}${R(294, 236, 88, 6, C.ink)}${T(176, 206, ['Laptop bag:', 'by the desk'], { s: 27 })}
      ${R(440, 246, 130, 222, W.kayu, 4)}${R(452, 258, 106, 210, '#fff')}${R(452, 274, 106, 8, W.abuTua)}${ransel(505, 450, C.aksenTua, .9)}${R(476, 288, 58, 22, W.bata, 10)}${T(662, 300, ['Hiking', 'pack: dry', 'closet,', 'buckled'], { s: 27 })}
      ${R(64, 600, 110, 202, C.utama, 4)}${R(78, 616, 82, 70, '#9CC7DA', 3)}${O(162, 710, 7, C.aksenMuda)}${R(196, 606, 130, 14, W.kayuTua, 4)}${L('M260 620v16', C.ink, 7)}${ransel(260, 796, C.utama, .98)}${T(198, 530, ['School bag: low', 'hook by the door'], { s: 27 })}
      ${R(470, 570, 190, 14, W.kayuTua, 4)}${L('M564 584v20M564 604L486 690M564 604l80 86', C.ink, 7)}${R(466, 680, 200, 96, W.bata, 44)}${P('M506 682q58-34 118 0Z', C.ink)}${L('M500 740h132', '#ffffff88', 5)}${L('M680 640q-12-16 0-32t0-32M712 650q-12-16 0-32t0-32', W.biruTua, 6)}${T(558, 536, 'Gym bag: hung open')}
      ${T(48, 880, 'Empty it first, then hang it', { a: 'start' })}`) },
  { nama: 'backpack-emptied-on-the-way-from-the-door', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Child walks in from the front door and the backpack empties along the way: papers land in a tray by the door, the lunch box goes to the kitchen counter, homework goes to the table and the packed bag returns to its hook',
    html: judul('Two minutes at the door<br>empty the whole bag') + adegan(1080, `
      ${R(0, 0, 800, 400, W.terang)}${R(0, 400, 800, 20, '#fff')}${R(0, 420, 800, 60, W.kayu)}
      ${R(30, 60, 160, 342, C.utama, 5)}${R(50, 84, 120, 110, '#9CC7DA', 4)}${O(174, 250, 9, C.aksenMuda)}
      ${R(226, 92, 130, 16, W.kayuTua, 5)}${L('M290 108v18', C.ink, 8)}${ransel(290, 300, C.aksen, 1.05)}${T(290, 54, 'Back on the hook')}
      ${R(410, 270, 130, 14, W.kayuTua, 3)}${L('M430 284v118M520 284v118', W.kayuTua, 10)}${P('M414 270l8-34H528l8 34Z', C.utama)}${lembar(440, 246, -6)}${lembar(470, 244, 8)}${T(480, 112, ['To sign:', 'the tray'])}
      ${G(660, 402, O(0, -216, 34, '#D9A27C') + P('M-36-212c-4-34 14-50 37-50s40 16 36 50c-8-14-18-20-30-24-14 8-30 8-43 24Z', '#3A322A') + O(-12, -212, 3.5, C.ink) + O(10, -212, 3.5, C.ink) + L('M-10-198q9 8 18 0', C.ink, 3) + R(-32, -182, 64, 96, W.bata, 18) + R(-26, -92, 22, 92, C.gelap) + R(4, -92, 22, 92, C.gelap) + L('M-28-164l-50 50M28-164l34 54', '#D9A27C', 13))}${kotakbekal(540, 330, .7)}
      ${R(0, 480, 800, 440, C.muda)}${panah(640, 430, 640, 524, C.aksen)}${panah(600, 430, 300, 530, C.aksen, .1)}
      ${R(440, 690, 360, 24, W.kayuTua)}${R(460, 714, 340, 120, C.utama)}${kotakbekal(500, 690, 1.15)}${R(660, 590, 40, 100, W.biruTua, 12)}${R(666, 574, 28, 20, C.ink, 4)}${T(600, 562, 'Lunch box: kitchen')}
      ${R(40, 690, 350, 22, W.kayu, 4)}${R(60, 712, 20, 130, W.kayu)}${R(350, 712, 20, 130, W.kayu)}${P('M90 690l20-96h130l-12 96Z', '#fff', `stroke="${W.abu}" stroke-width="4"`)}${L('M128 618h86M124 640h86M120 662h54', W.abu, 5)}${buku(262, 690, 90, 84)}${T(214, 572, 'Homework: table')}
      ${T(48, 890, 'Repack it for tomorrow', { a: 'start' })}`) },
];
