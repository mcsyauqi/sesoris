import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, ChevronRight } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product';
import { selfReferencingAlternates } from '@/lib/seo-alternates';

export const metadata: Metadata = {
  title: 'Sale on Home Organizers & Storage',
  description: 'When a Sesoris home organizer, storage solution or kitchen rack goes on sale, it shows up here with its original and reduced price side by side.',
  alternates: selfReferencingAlternates('/on-sale'),
  openGraph: {
    url: '/on-sale',
    type: 'website',
    siteName: 'Sesoris',
    title: 'Sale on Home Organizers & Storage | Sesoris',
    description: 'When a Sesoris home organizer, storage solution or kitchen rack goes on sale, it shows up here with its original and reduced price side by side.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630 }],
  },
};

export default function OnSalePage() {
  const saleProducts = products.filter(p => p.compareAtPrice && p.compareAtPrice > p.price);

  return (
    <>
      {/* Breadcrumb */}
      <div className="crumb">
        <div className="container">
          <div className="crumb-list">
            <Link href="/" aria-label="Home" style={{ display: 'flex', alignItems: 'center', color: 'var(--ink-muted)' }}>
              <Home style={{ width: '14px', height: '14px' }} />
            </Link>
            <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>On Sale</span>
          </div>
        </div>
      </div>

      {/* Sale Banner */}
      <div className="page-band">
        <h1>
              SPECIAL SALE
            </h1>
        <p>
            Products with a reduced price show up here.
          </p>
      </div>

      <div className="container" style={{ paddingBlock: '48px 80px' }}>
        <div className="grid-products is-five">
          {saleProducts.length === 0 && <p style={{ color: 'var(--ink-muted)', gridColumn: '1 / -1' }}>Nothing is on sale right now. <Link href="/shop" style={{ color: 'var(--brand)' }}>Browse all products</Link>.</p>}
          {saleProducts.map((product, index) => <ProductCard key={product.id} product={product} priority={index < 2} />)}
        </div>

        {saleProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ color: 'var(--ink-muted)' }}>No products on sale right now. Stay tuned for upcoming deals!</p>
          </div>
        )}
      </div>

      {/* SEO Content Section */}
      <div style={{ background: 'var(--surface-2)', padding: '48px 0' }}>
        <div className="container seo-copy">
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '16px' }}>
            Smart Shopping: Sesoris Sale Guide
          </h2>
          <p style={{ color: 'var(--ink-2)', lineHeight: '1.7', marginBottom: '16px' }}>
            Our sale section features carefully selected discounts on quality home organization products. Every product on sale maintains the same quality standards as our full-price items, you save money without compromising on performance or durability.
          </p>
          <p style={{ color: 'var(--ink-2)', lineHeight: '1.7', marginBottom: '16px' }}>
            When a Sesoris product goes on sale, it shows up here with its original and reduced price side by side.
          </p>
          <p style={{ color: 'var(--ink-2)', lineHeight: '1.7', marginBottom: '24px' }}>
            All sale purchases come with our standard 30-day return policy and free shipping on orders over $50. Sale items are available while stocks last, so shop early to secure your favorites.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/best-sellers" className="chip">
              Best Sellers
            </Link>
            <Link href="/new-arrivals" className="chip">
              New Arrivals
            </Link>
            <Link href="/shop" className="chip">
              Shop All
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
