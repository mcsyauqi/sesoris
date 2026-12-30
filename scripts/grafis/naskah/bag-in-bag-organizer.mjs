import { C, W, judul, adegan, T, R, O, P, L, G, pita, panah } from '../benda.mjs';
const LF = '#7A8B82', kertas = P('M-20-70h34v70h-34z', '#fff');
const tote = (f, d) => P('M-120-190h240l-22 190h-196Z', f) + L('M-60-190c0-90 120-90 120 0', d, 13);
export default [
  { nama: 'bag-insert-felt-stands-nylon-saves-room', h: 1040, bg: C.latar, logo: { terang: 1 },
    alt: 'A soft tote slumps on the floor when empty and stands up with a felt insert inside. Below, a 4 inch deep bag seen from above: thick felt walls leave a narrow gap, thin nylon walls leave room for a wallet and phone',
    html: judul('Felt props a bag up,<br>nylon saves the space') + adegan(1040, `
      ${R(0, 300, 800, 26, W.kayu)}
      ${G(180, 300, P('M-128 0c-22-60-10-100 34-112 40-10 60 14 96 4 60-16 104 10 112 46 8 34 2 50-4 62Z', C.tengah) + L('M-66-104c-40-50-90 0-66 48M50-106c50-40 100 10 74 58', C.utamaTua, 12) + L('M-40-98q30 34 84-6', C.utamaTua, 5))}
      ${T(180, 366, 'No insert: it slumps')}
      ${panah(330, 210, 424, 210)}
      ${G(580, 300, R(-88, -214, 176, 60, C.utama, 6) + P('M-120-190h240l-22 190h-196Z', C.tengah) + L('M-66-190c0-96 132-96 132 0', C.utamaTua, 12) + P('M-92-172h184l-16 158h-152Z', C.utama) + [-58, -4, 50].map((x) => R(x - 22, -96, 46, 72, C.utamaTua, 6)).join('') + R(-52, -126, 26, 60, C.ink, 5) + R(-6, -122, 9, 50, C.aksen, 3) + R(10, -126, 9, 50, C.aksenMuda, 3) + R(34, -120, 34, 50, '#fff', 3))}
      ${T(580, 366, 'Felt insert: it stands')}
      ${R(0, 408, 800, 492, W.biru)}
      ${T(48, 464, 'Same bag from above, 4 in. deep', { a: 'start' })}
      ${R(48, 500, 330, 176, C.utamaTua, 30)}${R(62, 514, 302, 148, C.utama, 22)}${R(106, 556, 214, 64, W.terang, 8)}
      ${R(116, 566, 90, 44, C.aksen, 6)}
      ${R(422, 500, 330, 176, C.utamaTua, 30)}${R(436, 514, 302, 148, W.biruTua, 22)}${R(446, 524, 282, 128, W.terang, 16)}
      ${R(460, 538, 110, 56, C.aksen, 6)}${R(586, 538, 52, 100, C.ink, 8)}${R(592, 548, 40, 78, '#9CC7DA', 3)}${R(460, 606, 110, 32, C.aksenMuda, 8)}${O(684, 588, 26, C.tengah)}
      ${T(213, 724, ['Thick felt walls', 'take the room'], { c2: C.aksenTua })}
      ${T(587, 724, ['Thin nylon walls', 'leave the room'], { c2: C.utama })}`) },
  { nama: 'measure-bag-inside-before-insert', h: 1060, bg: C.latar2, logo: { terang: 1 },
    alt: 'Cutaway of a tote with tape measures inside: length along the base, depth from front to back and height up to the zipper. The green insert sits half an inch to one inch inside the base and at least 1 inch below the zipper',
    html: judul('Measure the inside,<br>then go a little smaller') + adegan(1060, `
      ${R(0, 742, 800, 158, C.muda)}
      ${L('M270 128c0-140 250-140 250 0', C.utamaTua, 20)}
      ${P('M92 130L196 56H716L612 130Z', C.gelap)}${P('M612 130L716 56 662 640 566 716Z', W.kayuMid)}
      ${P('M92 130H612L566 716H138Z', '#F6DFC4', `stroke="${W.kayuTua}" stroke-width="10" stroke-linejoin="round"`)}
      ${L('M92 130H612', '#fff', 6, 'stroke-dasharray="4 12"')}${R(596, 116, 40, 26, C.aksen, 6)}
      ${P('M222 292H514L500 652H236Z', C.utama)}${P('M222 292l30-26h292l-30 26Z', C.utamaTua)}${P('M514 292l30-26-18 356-26 30Z', C.gelap)}
      ${[242, 332, 422].map((x) => R(x, 440, 76, 176, C.utamaTua, 8)).join('')}
      ${R(258, 372, 44, 150, C.ink, 8)}${R(264, 384, 32, 112, '#9CC7DA', 3)}${R(350, 392, 12, 120, C.aksen, 4)}${R(372, 404, 12, 110, C.aksenMuda, 4)}${R(434, 402, 52, 110, W.bata, 5)}
      ${T(368, 340, 'Insert', { c: '#fff', s: 32 })}
      ${pita(150, 150, 530, 1, 34)}${pita(152, 668, 404, 0, 34)}
      ${L('M584 706L672 634', C.aksen, 26)}
      ${T(204, 188, 'Height: base to zipper', { a: 'start' })}
      ${panah(560, 156, 560, 256, C.aksenTua)}${T(536, 236, 'At least 1 in. lower', { a: 'end', c: C.aksenTua })}
      ${T(354, 782, 'Length: along the base')}
      ${T(654, 770, ['Depth: front', 'to back'], {})}
      ${T(48, 838, 'Base of the insert: ½ to 1 in. smaller', { a: 'start', c: C.aksenTua })}`) },
  { nama: 'bag-insert-pocket-for-every-item', h: 1080, bg: C.gelap, logo: { terang: 1 },
    alt: 'Open bag insert with every item in place: phone, transit card and tissues outside, keys clipped to a strap, cash and medicine behind the zipper, pens, lip balm and a looped cable in the slots, wallet, sunglasses and a paperback in the center',
    html: judul('Give every item<br>one fixed pocket', '#fff') + adegan(1080, `
      ${R(232, 66, 110, 180, W.bata, 6)}${R(246, 84, 82, 12, '#fff')}${R(246, 106, 56, 8, '#ffffffaa')}
      ${R(362, 120, 160, 130, W.kayuTua, 12)}${R(488, 160, 44, 36, W.kayu, 8)}
      ${G(446, 92, O(-40, 0, 32, '#9CC7DA', `stroke="${C.aksen}" stroke-width="9"`) + O(40, 0, 32, '#9CC7DA', `stroke="${C.aksen}" stroke-width="9"`) + L('M-10-4q10-10 20 0', C.aksen, 9))}
      ${T(390, 40, 'Center: wallet, sunglasses, paperback', { c: '#fff' })}
      ${P('M84 212H716L676 760H124Z', C.tengah)}${P('M84 212H716L712 262H88Z', C.muda)}
      ${R(560, 146, 14, 130, C.aksen, 4)}${R(584, 130, 14, 146, W.biru, 4)}${R(612, 170, 26, 100, W.merah, 6)}${L('M664 180c-26-44 44-44 18 0-14 26 20 40 4 80', '#fff', 7)}
      ${R(546, 240, 152, 116, C.utama, 10)}${L('M596 244v108M650 244v108', C.utamaTua, 5)}
      ${T(602, 394, ['Slots: pens,', 'lip balm, cable'])}
      ${R(112, 296, 300, 118, C.utama, 12)}${L('M130 320H394', '#fff', 7, 'stroke-dasharray="4 11"')}${R(372, 306, 34, 26, C.aksen, 5)}
      ${G(196, 336, R(-46, 0, 104, 54, '#BFE0CB', 4) + O(6, 27, 15, C.utama))}${G(322, 336, R(-24, 6, 48, 50, C.aksen, 8) + R(-28, 0, 56, 16, '#fff', 4) + R(-14, 26, 28, 18, '#fff', 3))}
      ${T(262, 450, 'Zipper: cash, medicine')}
      ${R(132, 580, 360, 164, C.utamaTua, 12)}${R(158, 486, 84, 150, C.ink, 12)}${R(166, 500, 68, 130, '#9CC7DA', 4)}${R(256, 516, 112, 90, C.aksen, 8)}${R(256, 536, 112, 14, C.ink)}${P('M392 560c10-40 24-10 40-34 14 24 24-6 36 34Z', '#fff')}${R(384, 550, 92, 60, W.biru, 6)}
      ${R(132, 606, 360, 138, C.utama, 12)}${T(312, 666, ['Outside: phone,', 'transit card, tissues'], { c: '#fff' })}
      ${L('M600 470v70', C.aksen, 14)}${O(600, 552, 20, 'none', `stroke="${W.abu}" stroke-width="7"`)}
      ${G(588, 566, L('M0 0l-26 82M-20 62l16 6M-26 80l16 6', W.kayu, 11) + O(0, 6, 15, W.kayu), 1)}${G(612, 566, L('M0 0l24 80M18 60l-14 6M24 80l-15 5', W.abuMuda, 11) + O(0, 6, 15, W.abuMuda))}
      ${T(600, 700, 'Strap: keys')}`) },
];
