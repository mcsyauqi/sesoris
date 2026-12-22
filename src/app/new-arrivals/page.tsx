import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, ChevronRight } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product';
import { selfReferencingAlternates } from '@/lib/seo-alternates';

export const metadata: Metadata = {
  title: 'Sesoris New Arrivals | Home Organizers 2026',
  description: 'Browse the latest Sesoris collection: home organizers, kitchen storage, and practical home living accessories for 2026.',
  alternates: selfReferencingAlternates('/new-arrivals'),
  openGraph: {
    url: '/new-arrivals',
    type: 'website',
    siteName: 'Sesoris',
    title: 'Sesoris New Arrivals | Home Organizers 2026 | Sesoris',
    description: 'Browse the latest Sesoris collection: home organizers, kitchen storage, and practical home living accessories for 2026.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630 }],
  },
};

export default function NewArrivalsPage() {
  const newProducts = products.filter(p => p.isNew);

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
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>New Arrivals</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBlock: '0 80px' }}>
        <div className="page-band">
          <span className="band-tag">
            Latest Collection
          </span>
          <h1>
            New Arrivals
          </h1>
          <p>
            Discover our latest collection with modern designs and premium quality
          </p>
        </div>

        <div className="grid-products is-five">
          {newProducts.map((product, index) => <ProductCard key={product.id} product={product} priority={index < 2} />)}
        </div>

        {newProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ color: 'var(--ink-muted)' }}>No new products available at the moment.</p>
          </div>
        )}
      </div>

      {/* SEO Content Section */}
      <div style={{ background: 'var(--surface-2)', padding: '48px 0' }}>
        <div className="container seo-copy">
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '16px' }}>
            Fresh Arrivals at Sesoris
          </h2>
          <p style={{ color: 'var(--ink-2)', lineHeight: '1.7', marginBottom: '16px' }}>
            We regularly update our collection with the latest home organization products, storage solutions, and lifestyle accessories. Our new arrivals feature innovative designs selected to meet the evolving needs of modern Indonesian homes.
          </p>
          <p style={{ color: 'var(--ink-2)', lineHeight: '1.7', marginBottom: '16px' }}>
            Whether you are looking for space-saving furniture, smart kitchen organizers, or stylish desk accessories, our newest products bring fresh solutions to everyday challenges. Each new arrival is carefully vetted for quality, durability, and design before joining the Sesoris collection.
          </p>
          <p style={{ color: 'var(--ink-2)', lineHeight: '1.7', marginBottom: '24px' }}>
            Be the first to discover the latest home living products. New items are added weekly, so bookmark this page and check back regularly to find the freshest additions to our catalog.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/best-sellers" className="chip">
              Best Sellers
            </Link>
            <Link href="/on-sale" className="chip">
              On Sale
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
