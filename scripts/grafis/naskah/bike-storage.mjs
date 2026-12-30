import { C, W, judul, adegan, T, R, O, P, L, G, panah, silang, centang, pita, orang } from '../benda.mjs';
const roda = (x, y, r) => O(x, y, r, 'none', `stroke="${C.ink}" stroke-width="9"`) + O(x, y, r - 9, 'none', `stroke="${W.abu}" stroke-width="3"`) + [0, 45, 90, 135].map((a) => `<path d="M${x - r + 9} ${y}H${x + r - 9}" stroke="${W.abu}" stroke-width="2" transform="rotate(${a} ${x} ${y})"/>`).join('') + O(x, y, 7, C.ink);
// side view, 330 wide, wheels on y = 0
const sepeda = (f, bat = '') => roda(62, -62, 60) + roda(268, -62, 60) + L('M62-62L118-150H226L148-62H62M118-150L148-62M226-150L268-62M226-150L218-184', f, 12) + L('M112-150l-8-24', C.ink, 9) + R(76, -186, 58, 14, C.ink, 7) + L('M218-184q30-10 34 14', C.ink, 9) + O(148, -62, 17, C.ink) + L('M148-62l22 26M160-34h22', C.ink, 7) + bat;
export default [
  { nama: 'bike-on-wheels-against-bike-hung-upright', h: 1060, bg: C.latar2, logo: { terang: 1 },
    alt: 'A bike parked on its wheels covers 72 inches of wall and 12 square feet of floor. The same bike hung upright from a hook covers 30 inches of wall and still takes 10 square feet of floor, because it reaches 48 inches into the room',
    html: judul('Hanging a bike frees<br>wall, not much floor') + adegan(1060, `
      ${R(0, 0, 800, 480, C.latar2)}${R(0, 470, 800, 430, W.kayu)}${R(0, 462, 800, 14, '#fff')}
      ${T(214, 60, 'On two wheels')}${pita(48, 84, 331, 0, 30)}${T(214, 154, '72 in. of wall', { c: C.aksenTua })}
      ${G(48, 460, sepeda(C.aksen))}
      ${T(598, 24, 'Hung upright')}${pita(529, 44, 138, 0, 30)}${T(598, 110, '30 in. of wall', { c: C.aksenTua })}
      ${L('M598 124v20', W.abuTua, 9)}${R(592, 140, 12, 132, C.ink, 6)}${R(592, 328, 12, 132, C.ink, 6)}${L('M598 206V392', C.aksen, 13)}${L('M530 250q68-26 136 0', C.ink, 10)}${R(524, 238, 26, 18, C.ink, 7)}${R(646, 238, 26, 18, C.ink, 7)}${R(578, 356, 40, 18, C.ink, 9)}${L('M598 338h36M598 338h-36', C.ink, 7)}${R(628, 330, 18, 16, W.abuTua, 4)}${R(550, 330, 18, 16, W.abuTua, 4)}
      ${R(48, 500, 331, 110, C.utama, 6)}${T(214, 548, ['12 sq ft of floor', '24 in. deep'], { c: '#fff', c2: C.aksenMuda })}
      ${R(529, 500, 138, 221, C.utama, 6)}${T(598, 562, ['10 sq ft', 'of floor', '48 in.', 'deep'], { c: '#fff', c2: C.aksenMuda })}
      ${T(48, 690, ['The floor mats are drawn', 'to the same scale'], { a: 'start', s: 26 })}
      ${T(48, 800, ['Sizes: Portland zoning code and', 'Montgomery County, MD guidelines'], { a: 'start', s: 26 })}`) },
  { nama: 'ebike-charging-spot-away-from-the-exit', h: 1070, bg: C.gelap, logo: { terang: 1 },
    alt: 'Living room at charging time: the e-bike stands on a hard floor and its own charger goes straight into a wall outlet while its owner sits awake nearby. The door stays clear, and a battery on the couch and a power strip are crossed out',
    html: judul('Charge it where you<br>can still get out', '#fff') + adegan(1070, `
      ${R(24, 0, 752, 500, W.terang)}${R(24, 500, 752, 26, '#fff')}${R(24, 526, 752, 144, W.kayu)}
      ${R(48, 110, 150, 390, C.utama, 5)}${R(66, 130, 114, 140, C.utamaTua, 4)}${R(66, 296, 114, 170, C.utamaTua, 4)}${O(182, 296, 9, C.aksenMuda)}${R(70, 58, 106, 40, C.utama, 5)}${T(123, 88, 'EXIT', { c: '#fff', s: 26 })}
      ${T(222, 580, ['Keep the way', 'out clear'])}${panah(110, 640, 110, 522, C.utama)}
      ${R(232, 290, 40, 210, W.kayuTua, 6)}${R(232, 410, 150, 24, C.tengah, 8)}${R(364, 430, 18, 70, W.kayuTua, 4)}${orang(290, 506, { duduk: 1, s: .86, baju: C.tengah })}
      ${R(226, 40, 214, 76, C.muda, 14)}${P('M286 114h32l-24 34Z', C.muda)}${T(333, 88, 'Still awake')}
      ${R(556, 236, 60, 84, '#fff', 8, `stroke="${W.abu}" stroke-width="4"`)}${L('M576 262v14M596 262v14', C.ink, 5)}${R(570, 288, 32, 30, C.ink, 5)}
      ${T(600, 190, 'Straight into the wall')}
      ${G(424, 626, sepeda(C.aksen, P('M134-138l72 0-46 50-14-4Z', C.utama) + P('M172-134l-16 22h12l-6 18 20-24h-12l8-16Z', C.aksenMuda)))}
      ${L('M586 316v40q0 26-6 90', C.ink, 6)}${R(562, 370, 48, 34, C.ink, 5)}${O(598, 387, 5, '#7BE0A0')}
      ${T(596, 658, 'Hard floor')}
      ${P('M60 770h250v66H60Z', W.bata)}${R(40, 748, 44, 98, W.merah, 16)}${R(290, 748, 44, 98, W.merah, 16)}${R(74, 722, 226, 56, W.bata, 16)}${R(146, 744, 90, 42, C.utama, 6)}${P('M196 748l-14 18h10l-5 15 17-20h-10l6-13Z', C.aksenMuda)}${silang(302, 730, 26)}
      ${T(187, 882, 'Not on the couch', { c: '#fff' })}
      ${R(410, 768, 260, 46, '#fff', 10)}${[0, 1, 2, 3].map((i) => O(444 + i * 56, 791, 15, W.abuMuda) + L(`M${439 + i * 56} 787v8M${449 + i * 56} 787v8`, C.ink, 3)).join('')}${L('M670 791q60 0 60-60', '#fff', 7)}${silang(662, 758, 26)}
      ${T(540, 724, 'No power strip', { c: '#fff' })}`) },
];
