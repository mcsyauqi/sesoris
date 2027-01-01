// Household objects for Sesoris article graphics. Every function returns SVG; (x, y) is the bottom left corner unless noted.
import { C, judul as j, svg } from './kit.mjs';
export { C };
export const W = { kayu: '#CF985F', kayuTua: '#8A5529', kayuMid: '#B97F4A', terang: '#F4F9F6', biru: '#D8ECF5', biruTua: '#3F86A8', merah: '#A3301F', bata: '#C94F3D', abu: '#8D9BA1', abuTua: '#5F6E75', abuMuda: '#D5DEE2' };
export const judul = (s, c) => j(s, { css: "font-variation-settings:'wdth' 125,'wght' 700;", ...(c ? { c } : {}) });
/** The scene: starts right under the two-line title. */
export const adegan = (h, isi) => svg({ x: 0, y: 160, w: 800, h: h - 160 }, isi);
/** Text; an array is several lines. */
export const T = (x, y, s, o = {}) => [].concat(s).map((q, i) => `<text x="${x}" y="${y + i * (o.lh || 33)}" font-family="Archivo" font-size="${o.s || 28}" font-weight="${i && o.b2 ? o.b2 : 700}" fill="${(i && o.c2) || o.c || C.ink}" text-anchor="${o.a || 'middle'}">${q}</text>`).join('');
export const R = (x, y, w, h, f, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
export const O = (x, y, r, f, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more}/>`;
export const P = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
export const L = (d, c = C.ink, w = 4, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const G = (x, y, isi, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${isi}</g>`;
/** Measuring tape, horizontal from x, or vertical when v is set. */
export const pita = (x, y, p, v, tebal = 26) => {
  const n = Math.round(p / 14), g = Array.from({ length: n + 1 }, (_, i) => v
    ? R(x, y + (i * p) / n - 1, i % 4 ? 9 : 16, 2.5, C.ink) : R(x + (i * p) / n - 1, y, 2.5, i % 4 ? 9 : 16, C.ink)).join('');
  return (v ? R(x, y, tebal, p, C.aksen) : R(x, y, p, tebal, C.aksen)) + g;
};
export const panah = (x1, y1, x2, y2, c = C.aksen, bend = 0, w = 7) => {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend, a = Math.atan2(y2 - my, x2 - mx), k = 20;
  const s = (d) => `${(x2 - k * Math.cos(a + d)).toFixed(1)} ${(y2 - k * Math.sin(a + d)).toFixed(1)}`;
  return L(`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}M${s(0.55)}L${x2} ${y2}L${s(-0.55)}`, c, w);
};
export const silang = (x, y, r = 26) => O(x, y, r, W.merah) + L(`M${x - r * .38} ${y - r * .38}L${x + r * .38} ${y + r * .38}M${x + r * .38} ${y - r * .38}L${x - r * .38} ${y + r * .38}`, '#fff', r * .24);
export const centang = (x, y, r = 26) => O(x, y, r, C.utama) + L(`M${x - r * .42} ${y}l${r * .3} ${r * .32}l${r * .54} ${-r * .6}`, '#fff', r * .24);
/** Row of books standing on y, filling width w. */
const BK = [C.aksen, C.utama, W.biruTua, C.aksenMuda, C.tengah, W.bata, C.utamaTua];
export const buku = (x, y, w, h, n0 = 0) => { let s = '', i = n0, q = x; while (q < x + w - 9) { const b = Math.min([18, 14, 22, 16][i % 4], x + w - q - 2), t = h * [1, .86, .94, .78, .9][i % 5]; s += R(q, y - t, b, t, BK[i % 7], 2) + R(q, y - t * .82, b, 4, '#ffffff88'); q += b + 2; i++; } return s; };
export const pot = (x, y, s = 1, c = C.aksen) => G(x, y, P('M0-62c-34-10-46-40-40-66 26 6 40 32 40 66Zm0 0c-6-44 10-74 0-104 22 22 24 66 0 104Zm0 0c34-10 46-40 40-66-26 6-40 32-40 66Z', C.utama) + P('M-34-62h68l-9 62h-50Z', c) + R(-39, -70, 78, 16, c, 4), s);
/** Lidded storage bin. */
export const boks = (x, y, w, h, f = C.muda, t = C.utama) => P(`M${x + 6} ${y - h}h${w - 12}l${-w * .04} ${h}h${-(w - 12 - w * .08)}Z`, f) + R(x, y - h - 4, w, Math.max(12, h * .16), t, 5) + R(x + w * .34, y - h * .55, w * .32, h * .22, '#fff', 3);
/** Woven basket. */
export const keranjang = (x, y, w, h, f = W.kayu) => P(`M${x} ${y - h}h${w}l${-w * .07} ${h}h${-w * .86}Z`, f) + [.4, .65].map((k) => L(`M${x + w * .04} ${y - h + h * k}H${x + w * .96}`, W.kayuMid, 4)).join('') + R(x - 4, y - h - 5, w + 8, 14, W.kayuTua, 6);
/** Clear container, isi 0..1 full. */
export const wadah = (x, y, w, h, isi, f, t = C.utama) => R(x, y - h, w, h, '#ffffffcc', 12, `stroke="${W.biruTua}" stroke-width="5"`) + R(x + 7, y - 6 - (h - 14) * isi, w - 14, (h - 14) * isi, f, 7) + R(x - 7, y - h - 20, w + 14, 24, t, 7);
export const toples = (x, y, f, s = 1) => G(x, y, R(0, -74, 56, 74, '#ffffffcc', 9, `stroke="${W.biruTua}" stroke-width="3.500"`) + R(5, -52, 46, 47, f, 5) + R(3, -88, 50, 16, W.abu, 4), s);
export const kaleng = (x, y, f, s = 1) => G(x, y, R(0, -58, 44, 58, f, 5) + R(0, -42, 44, 24, '#ffffffdd') + R(-1, -60, 46, 7, W.abu, 3) + R(-1, -6, 46, 7, W.abu, 3), s);
/** Hanging coat (x, y = hook). */
export const jaket = (x, y, f = C.aksen, s = 1) => G(x, y, L('M0-6v16', W.abuTua, 5) + P('M-20 14h40l34 26 8 92-22 4-8-60v76h-64v-76l-8 60-22-4 8-92Z', f) + L('M0 22v128', '#00000044', 4) + P('M-20 14L0 34 20 14Z', C.gelap), s);
export const handuk = (x, y, w, h, f) => R(x, y, w, h, f, 6) + R(x, y + h * .74, w, 10, '#ffffffaa') + R(x, y + h * .84, w, 5, '#ffffffaa');
/** Side view of a sneaker facing right. */
export const sepatu = (x, y, f, s = 1) => G(x, y, P('M4-10c0-14 0-26 4-34 8 6 18 6 26-2 10 14 24 20 40 22 10 2 14 6 14 14Z', f) + R(2, -11, 88, 11, '#fff', 5, `stroke="${C.ink}" stroke-width="2"`) + L('M36-34l-8 7M46-27l-7 7', '#fff', 4), s);
export const bot = (x, y, f, s = 1) => G(x, y, P('M4-128h44v84c24 4 42 10 42 32v4H4Z', f) + R(0, -12, 94, 12, C.ink, 5) + R(1, -134, 50, 15, C.aksenMuda, 6), s);
/** Full figure standing or sitting (x = centre, y = feet). */
export const orang = (x, y, o = {}) => G(x, y, (o.duduk
  ? P('M-26-150h56l8 72h58c10 0 14 6 14 16v62h-24v-48h-96c-14 0-18-10-18-24Z', C.gelap) + P('M-28-196c0-22 14-34 30-34s34 12 34 34v84h-62Z', o.baju || C.aksen) + P('M84-10h34c10 0 10 10 6 10h-40Z', C.ink) + L('M10-186q22 40 62 40', o.kulit || '#D9A27C', 16)
  : P('M-26-150h52l4 150h-24l-6-108-6 108h-24Z', C.gelap) + P('M-32-226c0-18 14-30 32-30s32 12 32 30l4 86h-72Z', o.baju || C.aksen) + P('M-32-10h30v10h-36c0-6 2-10 6-10ZM4-10h30c4 0 6 4 6 10h-36Z', C.ink) + L(o.lengan || 'M-30-222l-14 76M30-222l14 76', o.kulit || '#D9A27C', 15))
  + G(o.duduk ? 2 : 0, o.duduk ? -262 : -288, R(-9, 18, 18, 20, o.kulit || '#D9A27C') + O(0, 0, 30, o.kulit || '#D9A27C') + P('M-32 4c-4-28 12-42 32-42s36 14 32 42c-6-14-16-20-26-22-12 6-28 6-38 22Z', o.rambut || '#3A322A') + O(-9, 4, 3, C.ink) + O(11, 4, 3, C.ink) + L('M-7 14q8 7 16 0', C.ink, 2.6)), o.s || 1);
/** Card with centred lines; y is the top edge. */
export const kartu = (x, y, w, s, f = '#fff', o = {}) => { const q = [].concat(s); return R(x, y, w, q.length * 33 + 22, f, 12) + T(x + w / 2, y + 37, q, { s: 26, ...o }); };
/** Teddy bear sitting on y, x = centre, 120 tall. */
export const beruang = (x, y, s = 1, f = W.kayu) => G(x, y, O(-25, -98, 13, f) + O(25, -98, 13, f) + O(-25, -98, 6, W.kayuTua) + O(25, -98, 6, W.kayuTua) + `<ellipse cx="0" cy="-32" rx="32" ry="32" fill="${f}"/>` + O(-28, -11, 14, f) + O(28, -11, 14, f) + O(-33, -40, 11, f) + O(33, -40, 11, f) + O(0, -78, 32, f) + `<ellipse cx="0" cy="-68" rx="14" ry="11" fill="#F7E3CB"/><ellipse cx="0" cy="-28" rx="18" ry="19" fill="#F7E3CB"/>` + O(-12, -84, 3.6, C.ink) + O(12, -84, 3.6, C.ink) + O(0, -73, 4, C.ink), s);
/** Loaf from the side. */
export const roti = (x, y, w, h, f = W.kayu) => P(`M${x + w * .06} ${y}V${y - h * .55}C${x - w * .06} ${y - h * .7} ${x} ${y - h} ${x + w * .16} ${y - h}H${x + w * .84}C${x + w} ${y - h} ${x + w * 1.06} ${y - h * .7} ${x + w * .94} ${y - h * .55}V${y}Z`, f) + [.3, .5, .7].map((k) => L(`M${x + w * k} ${y - h * .88}l${w * .05} ${h * .24}`, W.kayuTua, 6)).join('');
/** One slice facing us, 80 x 84. */
export const iris = (x, y, s = 1, f = '#F3D9B1') => G(x, y, P('M6 0V-44C-6-52-2-84 18-84H62C82-84 86-52 74-44V0Z', f, `stroke="${W.kayuMid}" stroke-width="7" stroke-linejoin="round"`), s);
/** Mug, body 62 wide, 82 with the handle. */
export const mug = (x, y, f, s = 1) => G(x, y, L('M60-48h10a11 11 0 0 1 11 11v10a11 11 0 0 1-11 11H60', f, 9) + R(0, -62, 62, 62, f, 9) + R(0, -62, 62, 9, '#ffffff55', 4), s);
export const tetes = (x, y, s = 1, f = W.biruTua) => G(x, y, P('M0-26c-10 14-15 20-15 28a15 15 0 0 0 30 0c0-8-5-14-15-28Z', f), s);
export const uap = (x, y, s = 1, c = W.abu) => G(x, y, [-24, 0, 24].map((d) => L(`M${d} 0q-12-16 0-32t0-32`, c, 6)).join(''), s);
export const salju = (x, y, r = 24, c = W.biruTua) => [0, 60, 120].map((a) => `<g transform="rotate(${a} ${x} ${y})">${L(`M${x} ${y - r}V${y + r}M${x - r * .28} ${y - r * .85}L${x} ${y - r * .55}L${x + r * .28} ${y - r * .85}M${x - r * .28} ${y + r * .85}L${x} ${y + r * .55}L${x + r * .28} ${y + r * .85}`, c, Math.max(3, r * .14))}</g>`).join('');
/** Table fan on y, 190 tall. */
export const kipas = (x, y, s = 1) => G(x, y, R(-42, -14, 84, 14, C.ink, 7) + R(-6, -60, 12, 50, C.ink) + O(0, -120, 68, '#fff', `stroke="${W.biruTua}" stroke-width="7"`) + [0, 120, 240].map((a) => `<path d="M0-120c-26-16-26-50 0-56 26 6 26 40 0 56Z" fill="${C.tengah}" transform="rotate(${a} 0 -120)"/>`).join('') + O(0, -120, 11, C.ink), s);
export const angin = (x, y, w = 90, c = W.biruTua) => L(`M${x} ${y}h${w}M${x + 14} ${y + 24}h${w}M${x} ${y + 48}h${w}`, c, 6);
export const bulan = (x, y, r = 30, c = C.aksenMuda) => P(`M${x + r * .35} ${y - r}a${r} ${r} 0 1 0 ${r * .65} ${r * 1.45}a${r * .85} ${r * .85} 0 0 1 ${-r * .65} ${-r * 1.45}Z`, c);
export const matahari = (x, y, r = 30, c = C.aksen) => O(x, y, r, c) + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M${x} ${y - r * 1.35}v${-r * .4}" stroke="${c}" stroke-width="${r * .2}" stroke-linecap="round" transform="rotate(${a} ${x} ${y})"/>`).join('');
/** Folded sweater, 34 tall. */
export const lipat = (x, y, w, f, h = 34) => R(x, y - h, w, h, f, h / 2.4) + L(`M${x + w * .16} ${y - h / 2}H${x + w * .84}`, '#ffffff88', 4);
export const jamDinding = (x, y, r, h, m) => O(x, y, r, '#fff', `stroke="${C.ink}" stroke-width="${r * .14}"`) + L(`M${x} ${y}V${y - r * .5}`, C.ink, r * .13, `transform="rotate(${(h % 12) * 30 + m / 2} ${x} ${y})"`) + L(`M${x} ${y}V${y - r * .72}`, C.aksen, r * .09, `transform="rotate(${m * 6} ${x} ${y})"`);
/** Zip bag; isi is drawn by the caller on top. */
export const plastik = (x, y, w, h, f = '#ffffffbb') => R(x, y - h, w, h, f, 10, `stroke="${W.biruTua}" stroke-width="4"`) + R(x, y - h, w, 15, W.biruTua, 6);
export const termometer = (x, y, h, k, c = W.merah) => R(x - 11, y - h, 22, h, '#fff', 11, `stroke="${W.abu}" stroke-width="3"`) + R(x - 5, y - h * k, 10, h * k, c, 5) + O(x, y + 4, 19, c);
/** Backpack, x = centre, 160 tall. */
export const ransel = (x, y, f = C.utama, s = 1) => G(x, y, L('M-18-142q0-26 18-26t18 26', C.ink, 7) + R(-62, -78, 20, 58, C.gelap, 8) + R(42, -78, 20, 58, C.gelap, 8) + P('M-50 0V-96q0-52 50-52t50 52V0Z', f) + R(-34, -62, 68, 48, '#00000033', 10) + R(-9, -68, 18, 14, C.aksenMuda, 3) + L('M-38-90q38-18 76 0', '#00000055', 5), s);
/** Double-door freezer or fridge front; open shows the inside. */
export const kabinet = (x, y, w, h, f = W.kayu, dalam = W.terang, t = 16) => R(x, y - h, w, h, f, 8) + R(x + t, y - h + t, w - 2 * t, h - 2 * t, dalam, 4);
/** Wrist watch lying flat, x = centre, y = dial centre, 200 tall. */
export const arloji = (x, y, s = 1, tali = W.kayuTua) => G(x, y, R(-19, -104, 38, 208, tali, 10) + [-84, -70, 72, 86].map((a) => R(-3, a, 6, 7, '#ffffff88', 3)).join('') + R(40, -7, 12, 14, W.abuTua, 3) + O(0, 0, 44, W.abu) + O(0, 0, 35, '#fff') + L('M0 0V-22M0 0l14 9', C.ink, 5), s);
/** Loaded paper bag with a round label; label is drawn by the caller. */
export const kantong = (x, y, w, h, f = W.kayuTua) => P(`M${x} ${y}V${y - h}l${w / 2}-12 ${w / 2} 12V${y}Z`, f) + R(x - 3, y - h - 6, w + 6, 24, W.kayu, 4);
/** Coffee bean, 30 tall. */
export const biji = (x, y, s = 1, r = 20) => G(x, y, `<ellipse rx="12" ry="17" fill="#5A3519"/>` + L('M0-13q-7 13 0 26', '#F3DFC4', 3), s, r);
