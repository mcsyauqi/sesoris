import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, ChevronRight, TrendingUp } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product';
import { selfReferencingAlternates } from '@/lib/seo-alternates';

export const metadata: Metadata = {
  title: 'Sesoris Best Sellers | Top-Rated Home Organizers',
  description: 'Shop Sesoris best sellers: our most-ordered storage racks, kitchen organizers and desk organizers, picked by real customer orders and reviews.',
  alternates: selfReferencingAlternates('/best-sellers'),
  openGraph: {
    url: '/best-sellers',
    type: 'website',
    siteName: 'Sesoris',
    title: 'Sesoris Best Sellers | Top-Rated Home Organizers | Sesoris',
    description: 'Shop Sesoris best sellers: our most-ordered storage racks, kitchen organizers and desk organizers, picked by real customer orders and reviews.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630 }],
  },
};

export default function BestSellersPage() {
  const bestSellers = products.filter(p => p.isFeatured);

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
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Best Sellers</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBlock: '0 80px' }}>
        <div className="page-band">
          <span className="band-tag">
            <TrendingUp style={{ width: '16px', height: '16px' }} />
            Most Popular
          </span>
          <h1>
            Best Sellers
          </h1>
          <p>
            Our top picks for an organized home
          </p>
        </div>

        <div className="grid-products">
          {bestSellers.map((product, index) => <ProductCard key={product.id} product={product} priority={index < 2} />)}
        </div>

        {bestSellers.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ color: 'var(--ink-muted)' }}>No best-selling products available at the moment.</p>
          </div>
        )}
      </div>

      {/* SEO Content Section */}
      <div style={{ background: 'var(--surface-2)', padding: '48px 0' }}>
        <div className="container seo-copy">
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '16px' }}>
            Why Shop Our Best Sellers?
          </h2>
          <p style={{ color: 'var(--ink-2)', lineHeight: '1.7', marginBottom: '16px' }}>
            These are the pieces we recommend first: practical storage racks, kitchen organizers, and desk organizers chosen for everyday function and durable materials.
          </p>
          <p style={{ color: 'var(--ink-2)', lineHeight: '1.7', marginBottom: '16px' }}>
            At Sesoris, we curate our best sellers from categories including home organization, kitchen storage, desk accessories, and lifestyle products. Whether you are looking to declutter your home, organize your kitchen, or find the perfect gift, our top-rated products deliver exceptional value.
          </p>
          <p style={{ color: 'var(--ink-2)', lineHeight: '1.7', marginBottom: '24px' }}>
            All best-selling products come with our quality guarantee, free shipping on orders over $50, and a 30-day return policy. Shop with confidence knowing that what others love, you will love too.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/shop" className="chip">
              Shop All Products
            </Link>
            <Link href="/new-arrivals" className="chip">
              New Arrivals
            </Link>
            <Link href="/on-sale" className="chip">
              On Sale
            </Link>
            <Link href="/category/home-living" className="chip">
              Home & Decor
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
