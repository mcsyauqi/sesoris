import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, ChevronRight, HelpCircle } from 'lucide-react';
import { selfReferencingAlternates } from '@/lib/seo-alternates';

export const metadata: Metadata = {
  title: 'Size Guide',
  description: 'Sesoris product size guide: dimensions and measuring tips to find the right fit for organizers, storage boxes, racks and shelves in your home.',
  alternates: selfReferencingAlternates('/size-guide'),
  openGraph: {
    url: '/size-guide',
    type: 'website',
    siteName: 'Sesoris',
    title: 'Size Guide | Sesoris',
    description: 'Sesoris product size guide: dimensions and measuring tips to find the right fit for organizers, storage boxes, racks and shelves in your home.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630 }],
  },
};

// '15 x 10 x 8 cm' -> '5.9 x 3.9 x 3.1 in. (15 x 10 x 8 cm)'
const withInches = (cm: string) =>
  `${cm.replace(' cm', '').replace(/\d+/g, (n) => String(Math.round((Number(n) / 2.54) * 10) / 10))} in. (${cm.replace(/ /g, '\u00a0')})`;

export default function SizeGuidePage() {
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
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Size Guide</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBlock: '0 80px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div className="page-band">
            <h1>
              Size Guide
            </h1>
            <p>
              Find the right size for your Sesoris products
            </p>
          </div>

          {/* Storage Containers */}
          <div style={{ marginBottom: '48px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '24px' }}>
              Storage Containers
            </h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                <thead>
                  <tr style={{ background: 'var(--brand)', color: 'white' }}>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Size</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Dimensions (L x W x H)</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Capacity</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Ideal For</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { size: 'XS', dim: '15 x 10 x 8 cm', cap: '0.5 L', use: 'Spices, small accessories' },
                    { size: 'S', dim: '20 x 15 x 10 cm', cap: '1.5 L', use: 'Snacks, stationery' },
                    { size: 'M', dim: '30 x 20 x 15 cm', cap: '4.5 L', use: 'Undergarments, toys' },
                    { size: 'L', dim: '40 x 30 x 20 cm', cap: '12 L', use: 'Clothing, shoes' },
                    { size: 'XL', dim: '50 x 40 x 30 cm', cap: '30 L', use: 'Blankets, gear' },
                  ].map((row, i) => (
                    <tr key={row.size} style={{ background: i % 2 === 0 ? 'var(--surface-2)' : 'white' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 600, color: 'var(--brand)' }}>{row.size}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--ink)' }}>{withInches(row.dim)}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--ink)' }}>{row.cap}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--ink-muted)' }}>{row.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Kitchen Items */}
          <div style={{ marginBottom: '48px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '24px' }}>
              Kitchen Items
            </h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                <thead>
                  <tr style={{ background: 'var(--brand)', color: 'white' }}>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Product</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Size</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Capacity</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Serving</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { prod: 'Lunch Box', size: '21 x 15 x 6 cm', cap: '1 L', portion: '1 adult serving' },
                    { prod: 'Lunch Box Family', size: '28 x 20 x 8 cm', cap: '2.5 L', portion: '2-3 servings' },
                    { prod: 'Tumbler Mini', size: '\u00D8 7 x 15 cm', cap: '350 ml', portion: '1-2 cups' },
                    { prod: 'Tumbler Standard', size: '\u00D8 7 x 22 cm', cap: '500 ml', portion: '2-3 cups' },
                    { prod: 'Tumbler Large', size: '\u00D8 8 x 26 cm', cap: '750 ml', portion: '3-4 cups' },
                  ].map((row, i) => (
                    <tr key={row.prod} style={{ background: i % 2 === 0 ? 'var(--surface-2)' : 'white' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 500, color: 'var(--ink)' }}>{row.prod}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--ink)' }}>{withInches(row.size)}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--brand)', fontWeight: 500 }}>{row.cap}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--ink-muted)' }}>{row.portion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bags */}
          <div style={{ marginBottom: '48px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '24px' }}>
              Bags & Organizers
            </h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                <thead>
                  <tr style={{ background: 'var(--brand)', color: 'white' }}>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Type</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Dimensions</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600 }}>Ideal For</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { type: 'Pouch Mini', dim: '15 x 10 cm', use: 'Cosmetics, cables, accessories' },
                    { type: 'Pouch Medium', dim: '22 x 15 cm', use: 'Tablet, charger, toiletries' },
                    { type: 'Tote Bag S', dim: '30 x 25 x 10 cm', use: 'Light shopping, books' },
                    { type: 'Tote Bag M', dim: '40 x 35 x 12 cm', use: 'Laptop 13", daily shopping' },
                    { type: 'Tote Bag L', dim: '45 x 40 x 15 cm', use: 'Laptop 15", gym, travel' },
                  ].map((row, i) => (
                    <tr key={row.type} style={{ background: i % 2 === 0 ? 'var(--surface-2)' : 'white' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 500, color: 'var(--ink)' }}>{row.type}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--ink)' }}>{withInches(row.dim)}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--ink-muted)' }}>{row.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* How to Measure */}
          <div style={{
            padding: '24px',
            background: 'var(--brand-tint)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '48px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <HelpCircle style={{ width: '20px', height: '20px', color: 'var(--brand)' }} />
              <span style={{ fontWeight: 600, color: 'var(--brand)' }}>Measurement Tips</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--ink)', fontSize: '14px', lineHeight: 1.8 }}>
              <li>L = Length (longest side)</li>
              <li>W = Width (second longest side)</li>
              <li>H = Height (from base to top)</li>
              <li>{'\u00D8'} = Diameter (for round products)</li>
              <li>Capacity is measured to the rim of the container</li>
            </ul>
          </div>

          {/* Contact CTA */}
          <div style={{
            padding: '24px',
            background: 'var(--surface-2)',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center',
          }}>
            <p style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              Still unsure about which size to choose?
            </p>
            <Link href="/contact" style={{ color: 'var(--brand)', fontWeight: 500 }}>
              Ask Our Customer Service
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
