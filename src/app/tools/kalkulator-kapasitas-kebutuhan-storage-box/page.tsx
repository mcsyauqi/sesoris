import { Metadata } from 'next';
import Link from 'next/link';
import { ProductCard } from '@/components/product/ProductCard';
import { getProductBySlug } from '@/data/products';
import ToolWidget from './ToolWidget';
import {
  ToolPageShell,
  ToolSection,
  FaqCards,
  RelatedLinks,
  orderedListStyle,
  unorderedListStyle,
} from '../tool-ui';

const TOOL_NAME = 'Storage Box Capacity Calculator';
const TOOL_URL = 'https://www.sesoris.com/tools/kalkulator-kapasitas-kebutuhan-storage-box';
const TOOL_DESCRIPTION =
  'Free storage box calculator. Enter your items and get an instant estimate for clothes, books, shoes, and small items, no sign-up needed.';

export const metadata: Metadata = {
  title: 'Storage Box Calculator: How Many Do You Need?',
  description: TOOL_DESCRIPTION,
  alternates: { canonical: '/tools/kalkulator-kapasitas-kebutuhan-storage-box' },
  openGraph: {
    siteName: 'Sesoris',
    images: [{ url: '/og-default.webp', width: 1200, height: 630, alt: 'Sesoris' }],
    title: 'Storage Box Calculator: How Many Do You Need? | Sesoris',
    description: TOOL_DESCRIPTION,
    type: 'website',
    url: '/tools/kalkulator-kapasitas-kebutuhan-storage-box',
  },
};

const faqs = [
  {
    q: 'What is the Storage Box Capacity Calculator?',
    a: 'The Storage Box Capacity Calculator is a free online tool that helps you estimate how many storage boxes you need in seconds, no app install required.',
  },
  {
    q: 'How do I use the Storage Box Capacity Calculator?',
    a: 'Pick a box capacity or enter the box dimensions, then type how many of each item you want to store. The number of boxes updates as you type.',
  },
  {
    q: 'Is the Storage Box Capacity Calculator free?',
    a: 'Yes, 100% free. No sign-up or login needed.',
  },
  {
    q: 'Are the results accurate?',
    a: 'Treat them as a guide. The calculator uses our own average volume per item, listed on this page, and assumes 75% of each box gets filled. Your items may be larger or smaller.',
  },
  {
    q: 'Should I buy a 66 L or a 100 L box for quilts?',
    a: 'Choose 66 L for one thick comforter or quilt and 100 L for one thick quilt plus a few lighter blankets. At 75% full, a 66 L box holds about 50 L of bedding and a 100 L box holds about 75 L. Fold the quilt and measure it before you buy, because loft varies a lot.',
  },
  {
    q: 'How do I calculate the capacity of a storage box in liters?',
    a: 'Multiply the inside length, width, and height in centimeters, then divide by 1,000. In inches, multiply the three sides and divide by 61.02. For example, a 60 x 40 x 35 cm box holds 84 L.',
  },
  {
    q: 'Does it work on my phone?',
    a: 'Yes. The tool is responsive and works on phones, tablets, and desktops.',
  },
];
// Only items a shopper can order today are shown under the calculator.
const storagePicks = ['90l-clothes-storage-bags-navy-2-pack', 'compression-bedding-storage-bag-medium-gray']
  .map((slug) => getProductBySlug(slug))
  .filter((p) => p?.inStock)
  .filter((p) => p !== undefined);

const internalLinks = [
  {
    url: 'https://www.sesoris.com/',
    title: 'Home',
  },
  {
    url: 'https://www.sesoris.com/blog',
    title: 'Blog',
  },
  {
    url: 'https://www.sesoris.com/about',
    title: 'About',
  },
  {
    url: 'https://www.sesoris.com/tools/penggaris-alat-ukur-online',
    title: 'Online ruler with cm, mm, and inch scales',
  },
];

export default function Page() {
  return (
    <ToolPageShell
      crumb={TOOL_NAME}
      title="Storage Box Capacity Calculator"
      subtitle="Enter what you want to store and see how many boxes you need. You can also turn box dimensions into liters and gallons."
    >
      <ToolWidget />

      {storagePicks.length > 0 && (
        <ToolSection title="Storage for Clothes and Bedding">
          <div className="grid-products" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            {storagePicks.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <p style={{ marginTop: '16px' }}>
            <Link href="/category/closet-storage" className="text-link">See all closet storage</Link>
          </p>
        </ToolSection>
      )}

      <ToolSection title="How to Use">
        <ol style={orderedListStyle}>
          <li>Pick a box capacity from 30 L to 120 L, or choose to work it out from the box dimensions.</li>
          <li>Enter how many clothes, comforters, books, pairs of shoes, and other small items you want to store.</li>
          <li>Read the number of boxes and the estimated total volume. Both update as you type.</li>
          <li>Repeat with different box sizes to compare which option is the most efficient.</li>
        </ol>
      </ToolSection>

      <ToolSection title="Tips for Choosing Storage Boxes">
        <ul style={unorderedListStyle}>
          <li>The calculation uses our own average volumes: 1.5 L per garment, 1 L per book, 3 L per pair of shoes, and 0.5 L per small item.</li>
          <li>A thick comforter counts as 49 L. We base that on the 52 x 42 x 30 cm (about 65 L) <Link href="/product/compression-bedding-storage-bag-medium-gray" className="text-link">bedding bag</Link> that its supplier sizes for one duvet of about 6 lb.</li>
          <li>Results already account for 75% packing efficiency, since there is always empty space between items.</li>
          <li>A 50 L box is the most versatile for clothing; a 120 L jumbo box suits comforters and seasonal items but gets heavy when full.</li>
          <li>Use vacuum bags for bulky clothing so you can fit more per box.</li>
          <li>Choose clear boxes or add labels so you can find things without unpacking everything.</li>
        </ul>
      </ToolSection>

      <ToolSection title="Frequently Asked Questions">
        <FaqCards faqs={faqs} />
      </ToolSection>

      <ToolSection title="Related Pages">
        <RelatedLinks links={internalLinks} />
      </ToolSection>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: TOOL_NAME,
          url: TOOL_URL,
          description: TOOL_DESCRIPTION,
          applicationCategory: 'UtilityApplication',
          operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0' },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
          }),
        }}
      />
    </ToolPageShell>
  );
}
