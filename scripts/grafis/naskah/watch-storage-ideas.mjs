import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, matahari, tetes, uap, arloji, pita } from '../benda.mjs';
export default [
  { nama: 'watch-box-on-the-dresser-away-from-phone', h: 1080, bg: C.latar2, logo: { terang: 1 },
    alt: 'Bedroom dresser in the shade with a closed watch box on one end and a phone on its charger at the other, more than 2 inches apart. A sunny windowsill and a steamy bathroom next door are crossed out as places for a watch',
    html: judul('The dresser is fine, the<br>bathroom shelf is not') + adegan(1080, `
      ${R(0, 0, 800, 800, W.terang)}${R(0, 800, 800, 120, W.kayu)}${R(510, 0, 18, 800, W.kayuTua)}${R(528, 0, 272, 800, W.biru)}
      ${R(50, 20, 210, 210, '#9CC7DA', 4, 'stroke="#fff" stroke-width="14"')}${matahari(190, 90, 32)}${R(30, 236, 250, 16, W.kayuMid, 3)}${G(112, 196, arloji(0, 0, .5))}${silang(250, 226, 26)}
      ${T(390, 120, ['Sun fades', 'the dial'], { c: W.merah })}
      ${P('M70 500l16-90H236l16 90Z', W.kayuTua)}${P('M84 492l14-72H224l14 72Z', W.biru)}${R(62, 490, 198, 70, W.kayuMid, 6)}${[0, 1, 2].map((i) => R(78 + i * 58, 476, 48, 44, '#fff', 8) + O(102 + i * 58, 494, 19, [C.utama, C.aksen, W.biruTua][i], `stroke="${W.abu}" stroke-width="4"`)).join('')}
      ${T(170, 366, 'Dry, 50 to 80°F')}
      ${R(390, 486, 58, 74, C.ink, 8, 'transform="rotate(-6 419 523)"')}${R(372, 550, 100, 10, W.abuTua, 4)}${L('M470 554q26 10 26 60', C.ink, 5)}
      ${pita(268, 520, 96, 0, 22)}${T(322, 444, ['2 inches', 'or more'], { s: 26 })}
      ${R(40, 560, 440, 240, W.kayu, 6)}${R(60, 580, 400, 92, W.kayuMid, 4)}${R(60, 688, 400, 92, W.kayuMid, 4)}${O(160, 626, 9, C.ink)}${O(360, 626, 9, C.ink)}${O(160, 734, 9, C.ink)}${O(360, 734, 9, C.ink)}
      ${uap(664, 160, 1.2, W.abu)}${uap(730, 120, .9, W.abu)}${tetes(590, 220)}${tetes(620, 290, .7)}${tetes(752, 250, .8)}
      ${T(664, 40, 'Steam')}
      ${R(560, 390, 210, 14, '#fff', 4)}${G(640, 340, arloji(0, 0, .46))}${silang(736, 344, 26)}
      ${P('M560 560H776q-6 96-76 104h-64q-70-8-76-104Z', '#fff')}${R(640, 660, 60, 140, '#fff')}${L('M668 556v-44q0-26 34-26', W.abu, 14)}
      ${T(48, 864, 'A closed drawer works too', { a: 'start' })}`) },
  { nama: 'watch-rests-face-up-around-a-cushion', h: 1060, bg: C.muda, logo: { terang: 1 },
    alt: 'Watch fastened face up around a cushion inside a wooden box, so the strap keeps its curve and the clasp stays off the case back. In front, a soft cloth wipes a second watch and a damp leather strap dries overnight under a moon',
    html: judul('Close the strap around<br>a cushion, dial facing up') + adegan(1060, `
      ${R(0, 560, 800, 340, W.kayu)}
      ${P('M90 250L140 20H660l50 230Z', W.kayuTua)}${P('M124 236L164 42H636l40 194Z', '#BFDDEA')}
      ${R(70, 250, 660, 330, W.kayuMid, 12)}${R(98, 276, 604, 278, C.gelap, 8)}
      ${R(200, 300, 400, 230, C.aksenMuda, 60)}${R(226, 316, 348, 198, '#F9E4CF', 50)}
      ${R(364, 300, 72, 230, W.kayuTua, 6)}${R(470, 400, 22, 30, W.abuTua, 5)}${O(400, 415, 86, W.abu)}${O(400, 415, 70, '#fff')}${[0, 30, 60, 90, 120, 150].map((a) => `<path d="M400 355v10M400 465v10" stroke="${C.ink}" stroke-width="5" transform="rotate(${a} 400 415)"/>`).join('')}${L('M400 415V372M400 415l28 16', C.ink, 8)}
      ${T(394, 130, 'The strap keeps its curve')}${panah(410, 146, 404, 290, C.aksen, -.25)}
      ${T(150, 400, ['Face', 'up'], { c: '#fff' })}${T(650, 400, ['Room', 'around'], { c: '#fff', s: 26 })}
      ${G(170, 710, arloji(0, 0, .78, C.utama), 1, 60)}${P('M196 690q60-50 120-10t70 60q-50 50-110 30t-80-80Z', '#fff')}${L('M226 704q50 0 100 40', W.abuMuda, 6)}
      ${T(226, 838, 'Wipe case and strap')}
      ${G(560, 690, arloji(0, 0, .78), 1, -50)}${P('M700 620a50 50 0 1 0 40 78 42 42 0 0 1-40-78Z', C.gelap)}${tetes(486, 640, .8)}
      ${T(566, 812, 'Leather dries overnight')}`) },
];
