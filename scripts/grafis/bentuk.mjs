/**
 * bentuk.mjs - rejects graphics that are a list in disguise (icon rows, bullet columns, caption grids).
 * Works on text line boxes only, so it runs without Chrome and the test covers it: node --test scripts/grafis/bentuk.test.mjs
 * A scene has labels sitting on its objects, so their positions are irregular. A list has a rhythm.
 */
const MIN_BARIS = 3, SAMA = 8;

/** Joins lines that sit directly under each other and share a left edge or a centre. */
export function blokTeks(baris) {
  const blok = [];
  for (const a of [...baris].sort((p, q) => p.t - q.t)) {
    const b = blok.find((k) => a.t - k.b < (a.b - a.t) * 0.75 && a.t > k.t && (Math.abs(a.l - k.l) <= SAMA || Math.abs(a.l + a.r - k.l - k.r) <= SAMA * 2));
    if (b) { b.l = Math.min(b.l, a.l); b.r = Math.max(b.r, a.r); b.b = Math.max(b.b, a.b); } else blok.push({ ...a });
  }
  return blok;
}

/** Longest run of values with an even step. */
function berirama(nilai) {
  const v = [...new Set(nilai.map(Math.round))].sort((a, b) => a - b);
  let maks = v.length ? 1 : 0;
  for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) {
    const langkah = v[j] - v[i]; if (langkah < 24) continue;
    let n = 2, akhir = v[j];
    for (let k = j + 1; k < v.length; k++) if (Math.abs(v[k] - akhir - langkah) <= Math.max(6, langkah * 0.12)) { n++; akhir = v[k]; }
    maks = Math.max(maks, n);
  }
  return maks;
}

/** @param {{l:number,t:number,r:number,b:number}[]} baris text lines without title and logo. @returns {string[]} reasons */
export function cekDaftar(baris) {
  const blok = blokTeks(baris), salah = [];
  for (const [nama, sumbu] of [["left edge", (b) => b.l], ["centre", (b) => (b.l + b.r) / 2]]) {
    const kolom = blok.map((a) => blok.filter((b) => Math.abs(sumbu(b) - sumbu(a)) <= SAMA));
    const n = Math.max(0, ...kolom.map((k) => berirama(k.map((b) => b.t))));
    if (n >= MIN_BARIS) { salah.push(`list layout: ${n} evenly spaced labels share one ${nama}. Put each label on its object in a scene`); break; }
  }
  // caption grid: 2+ rows that each hold 2+ captions on the same columns
  const baris2 = [];
  for (const b of blok) { const r = baris2.find((q) => Math.abs(q[0].t - b.t) <= SAMA); if (r) r.push(b); else baris2.push([b]); }
  const tengah = (b) => (b.l + b.r) / 2, isi = baris2.filter((r) => r.length >= 2);
  const kembar = isi.filter((r) => isi.some((q) => q !== r && r.filter((a) => q.some((b) => Math.abs(tengah(a) - tengah(b)) <= SAMA || Math.abs(a.l - b.l) <= SAMA)).length >= 2));
  if (kembar.length >= 2) salah.push(`grid layout: ${kembar.length} rows of captions on the same columns. Draw one scene instead of cells`);
  return salah;
}
