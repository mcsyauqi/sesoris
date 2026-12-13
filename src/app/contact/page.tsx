import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';
import { selfReferencingAlternates } from '@/lib/seo-alternates';
import { SAME_AS, ORGANIZATION_ID } from '@/data/brand-facts';

export const metadata: Metadata = {
  title: 'Contact Sesoris | Home Organizer Store',
  description: 'Contact Sesoris for questions about home organizers, kitchen storage, travel products, orders, wholesale, and customer support.',
  alternates: selfReferencingAlternates('/contact'),
  openGraph: {
    url: '/contact',
    type: 'website',
    siteName: 'Sesoris',
    title: 'Contact Sesoris | Home Organizer Store',
    description: 'Contact Sesoris for questions about home organizers, kitchen storage, travel products, orders, wholesale, and customer support.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630 }],
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'Store'],
  '@id': 'https://www.sesoris.com/contact#localbusiness',
  name: 'Sesoris',
  url: 'https://www.sesoris.com',
  image: 'https://www.sesoris.com/og-default.webp',
  description: 'Sesoris is a Yogyakarta-based online store for home organizers, kitchen storage, office desk products, and travel storage accessories, shipping to US addresses only.',
  email: 'admin@sesoris.com',
  telephone: '+62-851-3621-2005',
  priceRange: '$$',
  areaServed: ['US'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Yogyakarta',
    addressRegion: 'Special Region of Yogyakarta',
    addressCountry: 'ID',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '10:00',
      closes: '16:00',
    },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'admin@sesoris.com',
    telephone: '+62-851-3621-2005',
    areaServed: ['US'],
    availableLanguage: ['English', 'Indonesian'],
  },
  parentOrganization: { '@id': ORGANIZATION_ID },
  sameAs: SAME_AS,
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <ContactPageClient />
    </>
  );
}
