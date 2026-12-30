import { C, W, judul, adegan, T, R, O, P, L, G, panah, handuk } from '../benda.mjs';
const kain = [C.aksen, W.biruTua, '#fff', W.bata, C.tengah, C.aksenMuda, C.utama];
// washer front view, drum filled to f (0..1)
let n = 0;
const cuci = (x, y, f) => { const id = `d${n++}`, t = 108 - 216 * f; return R(x, y, 300, 372, '#fff', 18, `stroke="${W.abu}" stroke-width="6"`) + R(x + 22, y + 22, 90, 34, W.abuMuda, 6) + O(x + 250, y + 40, 18, W.abu) + O(x + 200, y + 40, 10, C.aksen) + O(x + 150, y + 218, 130, W.abu) + O(x + 150, y + 218, 110, C.gelap)
  + `<clipPath id="${id}"><circle cx="${x + 150}" cy="${y + 218}" r="108"/></clipPath><g clip-path="url(#${id})">` + Array.from({ length: 48 }, (_, i) => { const kx = x + 40 + (i % 8) * 32, ky = y + 218 + t + 24 + Math.floor(i / 8) * 40; return P(`M${kx - 26} ${ky}q8-34 30-22 28-14 28 14 10 32-24 30-38 6-34-22Z`, kain[(i * 3 + Math.floor(i / 8)) % 7]); }).join('') + '</g>'; };
const kantong = (x, y, w, h, f, isi) => isi + P(`M${x} ${y}h${w}l-14 ${h}h${-(w - 28)}Z`, f) + R(x - 6, y - 6, w + 12, 16, W.abuTua, 6);
const gumpal = (x, y, w, warna) => warna.map((c, i) => P(`M${x + i * (w / warna.length) - 6} ${y + 12}q4-${52 + (i % 2) * 16} ${w / warna.length / 2 + 6}-${50 + (i % 2) * 14} ${w / warna.length / 2 + 8} 4 ${w / warna.length / 2 + 6} ${58}Z`, c)).join('');
export default [
  { nama: 'hamper-size-against-washer-drum', h: 1070, bg: W.biru, logo: { terang: 1 },
    alt: 'Two washers with 3.5 cubic foot drums, about 26 gallons each: a small 12 gallon pull-out bag fills roughly half the drum, while a large 26 gallon sorter bag fills all of it',
    html: judul('One 26 gallon bag<br>fills a medium washer') + adegan(1070, `
      ${R(0, 780, 800, 130, C.tengah)}
      ${kantong(134, 134, 128, 118, C.utama, gumpal(134, 134, 128, [C.aksen, '#fff', W.biruTua]))}${T(198, 206, '12 gal', { c: '#fff' })}
      ${kantong(498, 84, 200, 168, C.aksen, gumpal(498, 84, 200, [C.utama, '#fff', W.bata, W.biruTua, C.aksenMuda]))}${T(598, 178, '26 gal')}
      ${T(198, 46, 'Small pull-out bag')}${T(598, 16, 'Large sorter bag')}
      ${panah(198, 268, 198, 392, C.utama)}${panah(598, 268, 598, 392, C.utama)}
      ${cuci(48, 410, .46)}${cuci(448, 410, .97)}
      ${T(198, 826, 'Roughly half full')}${T(598, 826, 'Packed full')}
      ${T(48, 880, 'Drum: 3.5 cu ft, about 26 gallons', { a: 'start', s: 26 })}`) },
  { nama: 'laundry-sorter-three-bags-wet-towel-outside', h: 1070, bg: C.latar2, logo: { terang: 1 },
    alt: 'Rolling laundry sorter with three bags, lights in the first, darks and new clothes in the second, jeans and heavy towels in the third. A wet towel hangs on a wall hook and a stained shirt sits in a tub for treatment instead of going in a bag',
    html: judul('Three bags, while wet<br>and stained items wait') + adegan(1070, `
      ${R(0, 800, 800, 110, C.muda)}
      ${R(70, 40, 230, 20, W.kayuTua, 6)}${L('M184 60v24', W.abuTua, 9)}${handuk(118, 78, 132, 190, C.aksen)}${[130, 184, 238].map((x, i) => P(`M${x} ${284 + i * 8}c-14 20-10 30 0 30s14-10 0-30Z`, W.biruTua)).join('')}
      ${T(268, 140, ['Wet towels', 'dry first'], { a: 'start', c2: C.aksenTua })}
      ${P('M506 190h230l-22 96H528Z', W.biruTua)}${R(496, 178, 250, 18, W.biruTua, 8)}${P('M548 178c10-60 40-40 62-66 20 20 54 8 72 66Z', '#fff')}${P('M612 146q14-16 26 0t-8 18-18-18Z', W.bata)}${O(556, 164, 12, '#ffffffcc')}${O(700, 166, 16, '#ffffffcc')}${O(676, 172, 10, '#ffffffcc')}
      ${T(620, 76, ['Stains get treated'], {})}
      ${L('M60 772V400H740V772', W.abuTua, 14)}${R(48, 744, 704, 16, W.abuTua, 5)}${[90, 400, 710].map((x) => O(x, 790, 20, C.ink) + O(x, 790, 7, W.abu)).join('')}
      ${kantong(82, 430, 196, 306, '#fff', gumpal(82, 430, 196, ['#fff', '#F6E9CF', '#fff', '#DDEBF2']))}
      ${kantong(302, 430, 196, 306, C.gelap, gumpal(302, 430, 196, ['#1E2F5C', C.ink, W.merah, '#1E2F5C']))}
      ${kantong(522, 430, 196, 306, W.kayu, gumpal(522, 430, 196, [W.biruTua, C.aksen, '#2C6A8A', C.aksenMuda]))}
      ${T(180, 530, ['Lights'], { s: 32 })}${G(180, 600, P('M-24-34L-58-12l12 26 14-6v58h64V8l14 6 12-26-34-22c-8 14-40 14-48 0Z', '#F6E9CF', `stroke="${W.abu}" stroke-width="4"`))}
      ${T(400, 612, ['Darks and', 'new clothes'], { c: '#fff' })}${G(400, 520, P('M-24-34L-58-12l12 26 14-6v58h64V8l14 6 12-26-34-22c-8 14-40 14-48 0Z', '#1E2F5C', 'stroke="#fff" stroke-width="3"'))}
      ${T(620, 512, ['Jeans and', 'heavy towels'])}${G(620, 580, P('M-40 0H40L48 120H10L0 44-10 120H-48Z', W.biruTua) + L('M-38 14H38M0 0V40', '#fff', 3, 'stroke-dasharray="6 6"'))}`) },
];
