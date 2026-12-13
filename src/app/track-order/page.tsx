import type { Metadata } from 'next';
import TrackOrderPageClient from './TrackOrderPageClient';
import { selfReferencingAlternates } from '@/lib/seo-alternates';

export const metadata: Metadata = {
  title: 'Track Your Sesoris Order | Check Order Status',
  description: 'Track your Sesoris order status and check the delivery progress of your home organizers, from dispatch to arrival, using your order number.',
  alternates: selfReferencingAlternates('/track-order'),
  openGraph: {
    url: '/track-order',
    type: 'website',
    siteName: 'Sesoris',
    title: 'Track Your Sesoris Order | Check Order Status | Sesoris',
    description: 'Track your Sesoris order status and check the delivery progress of your home organizers, from dispatch to arrival, using your order number.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630 }],
  },
};

export default function TrackOrderPage() {
  return <TrackOrderPageClient />;
}
