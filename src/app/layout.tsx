import { products } from '@/data/products';
import type { Metadata } from 'next';
import './globals.css';
import { Header, Footer, AnnouncementBar, NewsletterPopup } from '@/components/layout';
import { AnalyticsScripts } from '@/components/layout/AnalyticsScripts';
import { CartHydration } from '@/components/layout/CartHydration';
import ScrollUX from '@/components/layout/ScrollUX';
// Font disimpan di repo (next/font/local), bukan next/font/google: unduhan Google Fonts
// saat build sering gagal di server Coolify dan menggagalkan seluruh build.
import localFont from "next/font/local";
import { selfReferencingAlternates } from '@/lib/seo-alternates';
import { SAME_AS, DOMAIN_REGISTERED, ORGANIZATION_ID } from '@/data/brand-facts';

// One variable family; headings use the width axis (font-stretch) instead of a second font.
const archivo = localFont({
  src: [
    { path: "./fonts/archivo-100-900.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: 'Sesoris - Home Organizers & Storage Solutions',
    template: '%s | Sesoris',
  },
  description: 'Shop home organizers, kitchen racks, storage boxes, and tidy-living essentials for modern households.',
  keywords: ['organizer', 'home organization', 'kitchen storage', 'containers', 'storage solutions', 'home accessories'],
  authors: [{ name: 'Sesoris' }],
  creator: 'Sesoris',
  publisher: 'Sesoris',
  metadataBase: new URL('https://www.sesoris.com'),
  alternates: {
    ...selfReferencingAlternates('https://www.sesoris.com/'),
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  icons: {
    icon: [
      { url: '/icon.webp', type: 'image/png' },
    ],
    apple: '/icon.webp',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Sesoris',
    title: 'Sesoris - Home Organizers & Storage Solutions',
    description: 'Shop home organizers, kitchen racks, storage boxes, and tidy-living essentials for modern households.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630, alt: 'Sesoris - Home Organizers & Storage Solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sesoris - Home Organizers & Storage Solutions',
    description: 'Shop home organizers, kitchen racks, storage boxes, and tidy-living essentials for modern households.',
    images: ['/og-default.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    other: {
      'msvalidate.01': ['996F171B0B725BB7D72F1A8C5E9D83A0'],
    },
  },
};

// Follows the catalog, so the store schema never shows an old price range.
const prices = products.map((p) => p.price);
const PRICE_RANGE = `$${Math.min(...prices).toFixed(2)} - $${Math.max(...prices).toFixed(2)}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <head>
        <meta name="sesoris-deploy-marker" content="2026-12-23-redesign-m4" />
        {/* Preconnect to external image hosts for faster LCP */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        {/* JSON-LD Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': ['Organization', 'OnlineStore'],
              '@id': ORGANIZATION_ID,
              name: 'Sesoris',
              alternateName: ['Sesoris Home Organization', 'Sesoris Home Organizers'],
              url: 'https://www.sesoris.com',
              logo: 'https://www.sesoris.com/logo.webp',
              description: 'Sesoris is an independent Yogyakarta-founded online home organization store for storage, kitchen, desk, and tidy-living products. It is not affiliated with similarly named fashion or jewelry websites.',
              priceRange: PRICE_RANGE,
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Yogyakarta',
                addressRegion: 'Special Region of Yogyakarta',
                addressCountry: 'ID',
              },
              // Earliest verifiable year: sesoris.com registry record (see src/data/brand-facts.ts).
              foundingDate: DOMAIN_REGISTERED.year,
              foundingLocation: {
                '@type': 'Place',
                name: 'Yogyakarta, Indonesia',
              },
              areaServed: ['United States'],
              knowsAbout: ['Home organization', 'Storage solutions', 'Kitchen organization', 'Desk organization'],
              hasMerchantReturnPolicy: {
                '@type': 'MerchantReturnPolicy',
                returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                merchantReturnDays: 30,
                returnMethod: 'https://schema.org/ReturnByMail',
              },
              hasShippingService: {
                '@type': 'ShippingService',
                name: 'Sesoris Shipping',
                // Live checkout: one flat-rate standard service, US addresses only (src/lib/checkout.ts).
                serviceType: ['Standard'],
                areaServed: 'US',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+62-851-3621-2005',
                contactType: 'customer service',
                areaServed: ['US'],
                availableLanguage: ['English', 'Indonesian'],
              },
              sameAs: SAME_AS,
            }),
          }}
        />
        {/* JSON-LD WebSite Schema for Search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Sesoris',
              url: 'https://www.sesoris.com',
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: 'https://www.sesoris.com/shop?search={search_term_string}',
                },
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </head>
      <body className={archivo.className}>
        <AnalyticsScripts />
        <CartHydration />
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <AnnouncementBar />
          <Header />
          <main style={{ flex: 1 }}>{children}</main>
          <Footer />
          <NewsletterPopup />
          <ScrollUX />
        </div>
      </body>
    </html>
  );
}
