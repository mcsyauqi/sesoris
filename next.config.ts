import type { NextConfig } from "next";
import { readFileSync, readdirSync } from "fs";
import path from "path";

// ---------------------------------------------------------------
// Legacy Indonesian blog slugs removed on 2026-06-05 (cycle #22).
// The exact list is derived from git history (deleted files under
// content/blog/) and stored in data/legacy-blog-redirects.json.
//
// IMPORTANT (2026-07-07): the previous implementation used ~100 broad
// token matchers like `/blog/:path(.*rak-dapur.*)`. Those patterns
// repeatedly caught NEW live English articles that happened to contain
// an Indonesian token, 301-ing live content to /blog (3 incidents).
// Broad matchers are banned here: every redirect must be an exact,
// one-to-one source path. scripts/check-scheduled-publishing.mjs
// verifies no redirect source collides with a live article slug.
// ---------------------------------------------------------------
// Slugs with a clear live English equivalent get an explicit 301 in
// src/middleware.ts (data/legacy-blog-301-map.json). Config redirects run
// before middleware, so those slugs must be skipped here.
const legacyBlog301Map: Record<string, string> = JSON.parse(
  readFileSync(path.join(process.cwd(), "data", "legacy-blog-301-map.json"), "utf-8")
);
const legacyBlogSlugs: string[] = (JSON.parse(
  readFileSync(path.join(process.cwd(), "data", "legacy-blog-redirects.json"), "utf-8")
) as string[]).filter((slug) => !(slug in legacyBlog301Map));

// High-impression legacy URLs should not fall back to /blog when a relevant
// live replacement exists. These overrides are exact-source only, so they do
// not reintroduce the broad false-match redirect bug.
const legacyBlogRedirectOverrides: Record<string, string> = {
  "rak-piring-aluminium-kelebihan-dan-cara-memilih":
    "/blog/rak-piring-dapur-dish-rack-guide-best-kitchen-plate-storage-solutions",
  "rekomendasi-rak-piring-terbaik":
    "/blog/rak-piring-dapur-dish-rack-guide-best-kitchen-plate-storage-solutions",
  "rak-penyimpanan-makanan": "/blog/glass-containers-food-storage",
  "tutorial-membuat-kitchen-island-mini-dapur-kecil":
    "/blog/kitchen-island-minimalis-untuk-dapur-modern",
  "alat-camping": "/blog/tas-outdoor",
  "desain-rumah-minimalis-3-kamar":
    "/blog/simple-minimalist-home-design-transform-space-tips",
  "how-to-organize-a-studio-apartment":
    "/blog/storage-organizer-ideas",
  "rak-sabun-kamar-mandi-stainless-anti-karat":
    "/blog/bathroom-wall-shelf-ideas-transform-space-2026",
};

// These exact high-value consolidations are handled in middleware so the
// response is an explicit 301, matching the acceptance gate on the related
// Trello work. Keep their archive metadata, but do not also emit Next's
// `permanent: true` redirect (which is a 308).
const explicit301BlogSources = new Set([
  "/blog/entrance-shoe-storage-ideas",
  "/blog/entrance-shoe-storage-ideas-transform-home-first-impression-2026",
  "/blog/ideas-for-shoe-storage-in-entryway",
  "/blog/ideas-for-shoe-storage-in-garage",
  "/blog/bathroom-closet-organization-ideas-transform-storage-space-2026",
]);

const retiredBlogRedirects = readdirSync(path.join(process.cwd(), "content", "blog"))
  .filter((file) => file.endsWith(".json"))
  .flatMap((file) => {
    const post = JSON.parse(
      readFileSync(path.join(process.cwd(), "content", "blog", file), "utf-8")
    ) as { slug?: string; retired?: boolean; redirectTo?: string };

    if (!post.retired || !post.slug || !post.redirectTo) return [];
    if (explicit301BlogSources.has(`/blog/${post.slug}`)) return [];
    return [{
      source: `/blog/${post.slug}`,
      destination: `/blog/${post.redirectTo}`,
      permanent: true,
    }];
  });

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      // Apex -> www as a PERMANENT redirect. The Coolify proxy's own
      // "redirect to www" setting emits 307, so the app does it (308) and
      // the Coolify domain redirect is set to "both". Do NOT remove.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'sesoris.com' }],
        destination: 'https://www.sesoris.com/:path*',
        permanent: true,
      },
      // Removed standalone landing page → /shop
      {
        source: '/rak-serbaguna-multifungsi',
        destination: '/shop',
        permanent: true,
      },
      // Legacy URLs currently reported as crawl issues by Bing.
      {
        source: '/2016/07/14/nillkin-nature-tpu-case-xiaomi-mi5',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/2016/07/15/nillkin-shield-show-case-iphone-6-plus-6s-plus',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/brand/apple/ipodtouch4',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/brand/apple/ipodtouch5',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/tag/aksesorishandphone-acchp-nillkin-aksesorishandphonebandung-caseoneplusx-oneplusx',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/collections/all/products/universal-travel-socket',
        destination: '/shop',
        permanent: true,
      },
      // Exact legacy blog redirects from the Bing 404 audit. Keep these
      // one-to-one so they cannot catch unrelated future article slugs.
      {
        source: '/blog/monitor-stand-organizer',
        destination: '/blog/best-bedroom-nightstand-organizers-review-buying-guide-2026',
        permanent: true,
      },
      {
        source: '/blog/best-home-organization-hacks-2027',
        destination: '/blog/best-indoor-plant-pots-planters-home-organization-review-2026',
        permanent: true,
      },
      {
        source: '/blog/organized-home-tour-2027',
        destination: '/blog/kitchen-lifestyle-habits-organized-home-2026',
        permanent: true,
      },
      // /blog/how-to-organize-spice-drawer is a live article and must not
      // be redirected to the retired junk-drawer URL.
      // Pre-existing redirect now pointed to /blog (old destination was
      // also Indonesian and has been removed)
      {
        source: '/blog/rumah-minimalis-modern',
        destination: '/blog',
        permanent: true,
      },
      // Exact redirects for retired cannibalizing blog posts.
      // Source files remain in git as content archive, but are excluded from
      // blog lists/sitemaps via src/lib/blog.ts and redirected here.
      ...retiredBlogRedirects,
      // Exact redirects for every removed legacy Indonesian article.
      // One rule per removed slug; live English slugs can never match.
      ...legacyBlogSlugs.map((slug) => ({
        source: `/blog/${slug}`,
        destination: legacyBlogRedirectOverrides[slug] ?? '/blog',
        permanent: true,
      })),
      // Year dropped from the URL so it no longer has to move every January (approved 2027-01-01).
      {
        source: '/blog/best-over-the-sink-dish-drying-racks-review-buying-guide-2026',
        destination: '/blog/best-over-the-sink-dish-drying-racks-review-buying-guide',
        permanent: true,
      },
      {
        source: '/blog/rak-piring-dapur-dish-rack-guide-best-kitchen-plate-storage-solutions-2026',
        destination: '/blog/rak-piring-dapur-dish-rack-guide-best-kitchen-plate-storage-solutions',
        permanent: true,
      },
      {
        source: '/blog/pyrex-food-storage-containers-complete-review-buying-guide-2026',
        destination: '/blog/pyrex-food-storage-containers-complete-review-buying-guide',
        permanent: true,
      },
      {
        source: '/blog/best-pantry-organization-containers-review-buying-guide-2026',
        destination: '/blog/best-pantry-organization-containers-review-buying-guide',
        permanent: true,
      },
      {
        source: '/blog/closet-shelf-organization-ideas-transform-storage-space-2026',
        destination: '/blog/closet-shelf-organization-ideas-transform-storage-space',
        permanent: true,
      },
      {
        source: '/blog/best-under-sink-organizers-bathrooms-review-buying-guide-2026',
        destination: '/blog/best-under-sink-organizers-bathrooms-review-buying-guide',
        permanent: true,
      },
      {
        source: '/blog/organization-and-cleaning-services-vs-diy-complete-guide-home-solutions-2026',
        destination: '/blog/organization-and-cleaning-services-vs-diy-complete-guide-home-solutions',
        permanent: true,
      },
      // Legacy product slug renamed Indonesian → English
      {
        source: '/product/rak-piring-stainless-steel-2-tier',
        destination: '/category/kitchen-dining',
        permanent: true,
      },
      // NOTE (2026-06-10): the 5 Indonesian /tools/* pages were restored
      // per user strategy decision (Indonesian-keyword tools stay live on
      // the EN site). Their old homepage redirects were removed so the
      // routes can serve again. Do NOT re-add /tools/* redirects here.
      // Redirect broken /blog/best-sellers to the actual best-sellers page
      {
        source: '/blog/best-sellers',
        destination: '/best-sellers',
        permanent: true,
      },
      // Legacy Shopify /collections/* paths → new /category/* structure
      // (Ahrefs audit 2026-05-14, fix 4XX/404 errors)
      {
        source: '/collections/plastic-storage',
        destination: '/category/home-living',
        permanent: true,
      },
      {
        source: '/collections/glass-storage',
        destination: '/category/kitchen-dining',
        permanent: true,
      },
      {
        source: '/collections/kitchen-organization',
        destination: '/category/kitchen-dining',
        permanent: true,
      },
      {
        source: '/collections/pantry-organization',
        destination: '/category/kitchen-dining',
        permanent: true,
      },
      // Catch-all /collections/* → /shop (anything legacy not in specific mappings)
      {
        source: '/collections/:slug',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/collections',
        destination: '/shop',
        permanent: true,
      },
      // /blog/collections (legacy) → /blog index
      // 2026-09-27: fictional catalog replaced by real CJ US-warehouse products.
      { source: '/product/bamboo-desk-organizer', destination: '/product/stackable-storage-bins-24-pack', permanent: true },
      { source: '/product/foldable-storage-bins', destination: '/product/stackable-storage-bins-24-pack', permanent: true },
      { source: '/product/multi-purpose-storage-pouch', destination: '/product/travel-makeup-bag-large', permanent: true },
      { source: '/product/travel-toiletry-bag', destination: '/product/travel-makeup-bag-large', permanent: true },
      { source: '/product/mesh-zipper-pouches-set', destination: '/product/packing-cubes-9-piece-set', permanent: true },
      { source: '/product/hanging-travel-organizer', destination: '/product/packing-cubes-9-piece-set', permanent: true },
      { source: '/product/portable-blender', destination: '/category/kitchen-dining', permanent: true },
      { source: '/product/electric-wine-opener', destination: '/category/kitchen-dining', permanent: true },
      { source: '/product/stainless-steel-2-tier-dish-rack', destination: '/category/kitchen-dining', permanent: true },
      { source: '/product/rak-sepatu-minimalis-5-tingkat', destination: '/category/home-living', permanent: true },
      { source: '/product/rak-dinding-floating-shelf-set', destination: '/category/home-living', permanent: true },
      { source: '/product/gantungan-kunci-dinding-magnetik', destination: '/category/home-living', permanent: true },
      { source: '/product/rak-buku-minimalis-industrial', destination: '/category/home-living', permanent: true },
      { source: '/product/canvas-tote-organizer-bag', destination: '/category/bags-pouches', permanent: true },
      { source: '/product/gym-drawstring-bag', destination: '/category/bags-pouches', permanent: true },
      { source: '/product/smart-water-bottle', destination: '/shop', permanent: true },
      { source: '/product/led-desk-lamp-wireless-charger', destination: '/shop', permanent: true },
      { source: '/product/premium-gift-box-set', destination: '/shop', permanent: true },
      { source: '/product/minimalist-wallet', destination: '/shop', permanent: true },
      { source: '/product/wireless-earbuds-pro', destination: '/shop', permanent: true },
      { source: '/product/aromatherapy-diffuser', destination: '/shop', permanent: true },
      { source: '/product/ceramic-plant-pot-set', destination: '/shop', permanent: true },
      { source: '/product/multi-tool-pocket-knife', destination: '/shop', permanent: true },
      { source: '/category/tools-gadgets', destination: '/shop', permanent: true },
      { source: '/category/gift-sets', destination: '/shop', permanent: true },
      { source: '/category/personal-care', destination: '/shop', permanent: true },
      { source: '/category/tech-accessories', destination: '/shop', permanent: true },
      { source: '/category/office-desk', destination: '/shop', permanent: true },
      { source: '/bundles', destination: '/shop', permanent: true },
      { source: '/bundles/:slug', destination: '/shop', permanent: true },
      {
        source: '/blog/collections',
        destination: '/blog',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            // ponytail: structural CSP only (no script-src), so GA, PayPal and Next inline scripts keep working.
            // Tighten to a nonce-based script-src when someone has time to test checkout end to end.
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests",
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
