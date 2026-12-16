import type { Metadata } from 'next';
import AccountPageClient from './AccountPageClient';

export const metadata: Metadata = {
  title: 'My Account',
  description: 'Sesoris uses guest checkout. Find your wishlist, track an order, or get help.',
  alternates: { canonical: '/account' },
  openGraph: {
    url: '/account',
    type: 'website',
    siteName: 'Sesoris',
    title: 'My Account | Sesoris',
    description: 'Guest checkout help, wishlist, and order tracking.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630 }],
  },
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountPageClient />;
}
