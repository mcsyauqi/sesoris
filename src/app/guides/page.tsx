import type { Metadata } from 'next';
import Link from 'next/link';
import { comparisonGuides } from '@/data/comparison-guides';
import { roundupGuides } from '@/data/roundup-guides';
import { selfReferencingAlternates } from '@/lib/seo-alternates';

export const metadata: Metadata = {
  title: 'Home Organization Buying Guides',
  description: 'Sesoris roundups and side-by-side comparison guides for choosing storage boxes, shelving, shower shelves, shoe storage, kitchen racks and desk organizers.',
  alternates: selfReferencingAlternates('/guides'),
  openGraph: {
    url: '/guides',
    type: 'website',
    siteName: 'Sesoris',
    title: 'Home Organization Buying Guides | Sesoris',
    description: 'Sesoris roundups and side-by-side comparison guides for choosing storage boxes, shelving, shower shelves, shoe storage, kitchen racks and desk organizers.',
    images: [{ url: '/og-default.webp', width: 1200, height: 630, alt: 'Sesoris' }],
  },
};

export default function BuyingGuidesPage() {
  return (
    <main className="min-h-screen text-[var(--ink)]">
      <section className="page-band">
        <p className="band-tag">Sesoris buying guides</p>
        <h1>Choose storage that fits your space and routine</h1>
        <p>Each guide compares practical options side by side, explains the tradeoffs, and ends with a direct recommendation for different homes and workflows.</p>
      </section>
      <section className="mx-auto max-w-[1440px] px-[var(--gut)] pb-20">
        <h2 className="text-3xl font-bold text-[var(--brand-deep)]">Best-of roundups</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {roundupGuides.map((guide) => (
            <Link key={guide.slug} href={`/guides/${guide.slug}`} className="rounded-2xl border border-[var(--brand-line)] bg-white p-7 transition hover:bg-[var(--brand-tint)]">
              <p className="text-xs font-bold text-[var(--brand)]">{guide.eyebrow}</p>
              <h3 className="mt-3 text-2xl font-bold text-[var(--brand-deep)]">{guide.title}</h3>
              <p className="mt-3 leading-7 text-[var(--ink-2)]">{guide.description}</p>
              <span className="mt-5 inline-block font-bold text-[var(--accent-ink)]">Open roundup</span>
            </Link>
          ))}
        </div>
        <h2 className="mt-12 text-3xl font-bold text-[var(--brand-deep)]">Comparisons and reference data</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {comparisonGuides.map((guide) => (
            <Link key={guide.slug} href={`/guides/${guide.slug}`} className="rounded-2xl border border-[var(--brand-line)] bg-white p-7 transition hover:bg-[var(--brand-tint)]">
              <p className="text-xs font-bold text-[var(--brand)]">{guide.eyebrow}</p>
              <h2 className="mt-3 text-2xl font-bold text-[var(--brand-deep)]">{guide.title}</h2>
              <p className="mt-3 leading-7 text-[var(--ink-2)]">{guide.description}</p>
              <span className="mt-5 inline-block font-bold text-[var(--accent-ink)]">Open comparison guide</span>
            </Link>
          ))}
          <Link href="/guides/data-ukuran-kapasitas-wadah-makanan" className="rounded-2xl border border-[var(--brand-line)] bg-white p-7 transition hover:bg-[var(--brand-tint)]">
            <p className="text-xs font-bold text-[var(--brand)]">Reference data</p>
            <h2 className="mt-3 text-2xl font-bold text-[var(--brand-deep)]">Food container size and capacity data</h2>
            <p className="mt-3 leading-7 text-[var(--ink-2)]">Compare 20 Rubbermaid and Glasslock containers by capacity, dimensions, material, microwave use, and freezer guidance.</p>
            <span className="mt-5 inline-block font-bold text-[var(--accent-ink)]">Open reference table</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
