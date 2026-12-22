import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { bundles } from '@/data/bundles';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { getProductImageAlt } from '@/lib/product-image-alt';
import { selfReferencingAlternates } from '@/lib/seo-alternates';

export const metadata: Metadata = {
  title: 'Bundle Deals, Save Up to 18% | Sesoris',
  description: 'Shop curated product bundles at Sesoris and save up to 18%. Kitchen Starter Kit, Home Office Bundle, Organizer Essential, and more.',
  alternates: selfReferencingAlternates('/bundles'),
  openGraph: {
    url: '/bundles',
    type: 'website',
    siteName: 'Sesoris',
    title: 'Bundle Deals, Save Up to 18% | Sesoris',
    description: 'Shop curated product bundles and save up to 18% vs buying separately.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630 }],
  },
};

export default function BundlesPage() {
  return (
    <>
      {/* Hero */}
      <div className="page-band">
        <span className="band-tag">Bundle Deals</span>
        <h1>
            Save More, Buy Together
          </h1>
        <p>
            Curated product sets designed to work perfectly together, at up to 18% off.
          </p>
      </div>

      {/* Bundles grid */}
      <div className="container" style={{ padding: '64px 16px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '28px',
        }}>
          {bundles.map((bundle) => {
            const bundleProducts = bundle.productIds
              .map((id) => products.find((p) => p.id === id))
              .filter(Boolean);

            return (
              <Link
                key={bundle.id}
                href={`/bundles/${bundle.slug}`}
                style={{ textDecoration: 'none' }}
              >
                <div style={{
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  background: 'white',
                  transition: 'box-shadow 0.2s, transform 0.2s',
                  cursor: 'pointer',
                }}>
                  {/* Bundle image */}
                  <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
                    <Image
                      src={bundle.image}
                      alt={bundle.name}
                      fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      display: 'flex',
                      gap: '6px',
                    }}>
                      {bundle.badge && (
                        <span style={{
                          background: 'var(--brand)',
                          color: 'white',
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-sm)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}>
                          {bundle.badge}
                        </span>
                      )}
                      <span style={{
                        background: 'var(--accent)',
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-sm)',
                      }}>
                        -{bundle.discountPercent}%
                      </span>
                    </div>
                  </div>

                  <div style={{ padding: '20px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px' }}>
                      {bundle.name}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--ink-muted)', marginBottom: '16px', lineHeight: '1.5' }}>
                      {bundle.description}
                    </p>

                    {/* Product thumbnails */}
                    <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
                      {bundleProducts.map((product) => product && (
                        <div
                          key={product.id}
                          style={{ width: '48px', height: '48px', position: 'relative', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--line)' }}
                        >
                          <Image
                            src={product.images[0].url}
                            alt={getProductImageAlt(product)}
                            fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                            style={{ objectFit: 'cover' }}
                          />
                        </div>
                      ))}
                      <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--radius)',
                        background: 'var(--surface-2)',
                        border: '1px dashed var(--line-strong)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        color: 'var(--ink-muted)',
                        fontWeight: 600,
                      }}>
                        {bundle.productIds.length} items
                      </div>
                    </div>

                    {/* Price */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                          <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--ink)' }}>
                            {formatPrice(bundle.bundlePrice)}
                          </span>
                          <span style={{ fontSize: '13px', color: 'var(--ink-faint)', textDecoration: 'line-through' }}>
                            {formatPrice(bundle.originalPrice)}
                          </span>
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--success)', fontWeight: 600 }}>
                          Save {formatPrice(bundle.originalPrice - bundle.bundlePrice)}
                        </div>
                      </div>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: 'var(--brand)',
                        fontWeight: 600,
                        fontSize: '14px',
                      }}>
                        View Bundle
                        <ArrowRight style={{ width: '14px', height: '14px' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
