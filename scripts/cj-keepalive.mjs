// CJ API keepalive + catalog availability check. Run by .github/workflows/cj-keepalive.yml.
//
// 1. Fail loudly if CJ froze API access (30 days without a real order).
// 2. Ask CJ for a US freight quote on every in-stock catalog product. Products CJ has delisted would
//    take a customer's PayPal payment that can never be fulfilled, so the job fails and lists them.
//
// usage: CJ_API_KEY=... node scripts/cj-keepalive.mjs
import fs from 'fs';

const BASE = 'https://developers.cjdropshipping.com/api2.0/v1';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const key = process.env.CJ_API_KEY;
if (!key) throw new Error('CJ_API_KEY missing');

const auth = await (await fetch(`${BASE}/authentication/getAccessToken`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ apiKey: key }),
})).json();
if (!auth.result) throw new Error(`CJ auth failed: ${auth.message}`);
const H = { 'CJ-Access-Token': auth.data.accessToken, 'Content-Type': 'application/json' };
// CJ allows 1 request per second.
const call = async (path, body) => {
  await sleep(1200);
  const r = await fetch(BASE + path, body ? { method: 'POST', headers: H, body: JSON.stringify(body) } : { headers: H });
  return r.json();
};

const quote = (vid) => call('/logistic/freightCalculate', {
  startCountryCode: 'US', endCountryCode: 'US', zip: '90001', products: [{ vid, quantity: 1 }],
});

// Catalog: slug, price, stock flag and CJ variant id straight from the source of truth.
const src = fs.readFileSync(new URL('../src/data/products.ts', import.meta.url), 'utf8');
const re = /slug:\s*"([^"]+)"[\s\S]*?price:\s*([\d.]+)[\s\S]*?inStock:\s*(true|false)[\s\S]*?cj:\s*\{\s*pid:\s*"(\d+)",\s*vid:\s*"(\d+)"/g;
const catalog = [];
for (let m; (m = re.exec(src));) catalog.push({ slug: m[1], price: +m[2], inStock: m[3] === 'true', vid: m[5] });
if (catalog.length < 10) throw new Error(`catalog parse looks wrong: ${catalog.length} products`);

// --- 1. availability
const live = catalog.filter((p) => p.inStock);
const delisted = [];
for (const p of live) {
  const q = await quote(p.vid);
  if (!q.result || !q.data?.length) delisted.push(`${p.slug}: ${q.message}`);
}
console.log(`availability: ${live.length - delisted.length}/${live.length} in-stock products orderable at CJ`);

// --- 2. freeze alarm. CJ freezes API access after 30 days without a REAL order; sandbox orders
// do not count (proven 2026-11-29). A frozen API fails this job so GitHub emails the owner.
// ponytail: alarm only; unfreeze is manual (APIStores > Unfreeze Access > email code).
const orders = await call('/shopping/order/list?pageNum=1&pageSize=20');
if (!orders.result) throw new Error(`CJ API frozen? Unfreeze at cjdropshipping.com/my.html#/authorize/APIStores: ${orders.message}`);
console.log('CJ API: active');

if (delisted.length) {
  console.error(`\nCJ no longer sells ${delisted.length} product(s) still marked inStock on sesoris.com. Set inStock: false in src/data/products.ts:\n- ${delisted.join('\n- ')}`);
  process.exit(1);
}
