import { Metadata } from 'next';
import ToolWidget from './ToolWidget';
import {
  ToolPageShell,
  ToolSection,
  FaqCards,
  RelatedLinks,
  orderedListStyle,
  unorderedListStyle,
} from '../tool-ui';

const TOOL_NAME = 'Online Ruler & Measuring Tool';
const TOOL_URL = 'https://www.sesoris.com/tools/penggaris-alat-ukur-online';
const TOOL_DESCRIPTION =
  'Free online ruler with cm, mm, and inch scales, ready when the page opens. Calibrate it once with a bank card or a quarter to measure in real size.';

export const metadata: Metadata = {
  title: 'Online Ruler & Measuring Tool (cm, mm, inches)',
  description: TOOL_DESCRIPTION,
  alternates: { canonical: '/tools/penggaris-alat-ukur-online' },
  openGraph: {
    siteName: 'Sesoris',
    images: [{ url: '/og-default.webp', width: 1200, height: 630, alt: 'Sesoris' }],
    title: 'Online Ruler & Measuring Tool (cm, mm, inches) | Sesoris',
    description: TOOL_DESCRIPTION,
    type: 'website',
    url: '/tools/penggaris-alat-ukur-online',
  },
};

const faqs = [
  {
    q: 'What is the Online Ruler & Measuring Tool?',
    a: 'The Online Ruler & Measuring Tool is a free tool that shows a 30 cm ruler with cm, mm, and inch scales on your screen. No sign-up, no install.',
  },
  {
    q: 'How do I use the Online Ruler & Measuring Tool?',
    a: 'Calibrate the ruler once with a bank card or a US quarter. Then line up one end of your object with 0, tap the ruler at the other end, and read the length in cm, mm, and inches.',
  },
  {
    q: 'Is it free?',
    a: 'Yes, 100% free. No watermarks, no limits.',
  },
  {
    q: 'How accurate are the measurements?',
    a: 'Before calibration the size is only an estimate, because a browser does not know how large your screen really is. On many phones an uncalibrated centimeter is drawn too short. After you match a bank card (85.60 x 53.98 mm), the scale follows your real screen, and what is left is how carefully you line things up.',
  },
  {
    q: 'Does it work on my phone?',
    a: 'Yes. A phone shows part of the 30 cm at a time, so scroll the ruler sideways or turn the phone to landscape. Do not pinch to zoom while measuring, because that changes the size.',
  },
  {
    q: 'Do I have to calibrate every time?',
    a: 'No. The size is saved in this browser on this device and is adjusted when you change the browser zoom. Calibrate again on another device, in another browser, or on a second monitor.',
  },
];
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
    url: 'https://www.sesoris.com/tools/konverter-satuan-online',
    title: 'Online Unit Converter',
  },
  {
    url: 'https://www.sesoris.com/tools/kalkulator-kapasitas-kebutuhan-storage-box',
    title: 'Storage Box Capacity Calculator',
  },
];

export default function Page() {
  return (
    <ToolPageShell
      crumb={TOOL_NAME}
      title="Online Ruler & Measuring Tool"
      subtitle='Free Online Ruler & Measuring Tool. Measure small objects in cm, mm, and inches.'
    >
      <ToolWidget />

      <ToolSection title="How to Use">
        <ol style={orderedListStyle}>
          <li>Select "Calibrate the ruler" and hold a bank card or a US quarter against the screen. Move the slider until the green shape is the same size, then save.</li>
          <li>Place your object along the ruler with one end at 0. The top edge shows centimeters and millimeters, the bottom edge shows inches.</li>
          <li>Tap or click the ruler at the other end of the object. The orange line moves there and the length appears in cm, mm, and inches.</li>
          <li>To see how long a size is, type it in cm or inches and the line jumps to that point.</li>
        </ol>
      </ToolSection>

      <ToolSection title="Tips for More Accurate Measurements">
        <ul style={unorderedListStyle}>
          <li>Use a flat bank card or ID card for calibration. The <a href="https://en.wikipedia.org/wiki/ISO/IEC_7810" className="text-link" rel="noopener" target="_blank">ISO/IEC 7810</a> ID-1 format is 85.60 x 53.98 mm. A US quarter is 24.26 mm across, so a card gives a finer match.</li>
          <li>On a phone, rotate to landscape mode so a longer section of the scale is visible.</li>
          <li>Look straight at the screen when you read the scale. The glass sits above the pixels, so a slanted view shifts the reading.</li>
          <li>For high-precision needs (engineering, medical, sewing patterns), always double-check with a physical measuring tool.</li>
        </ul>
      </ToolSection>

      <ToolSection title="How to Read the mm Scale Online">
        <ul style={unorderedListStyle}>
          <li>On the top edge, every long numbered tick marks 1 cm. The nine short ticks between two numbers mark single millimeters, and the slightly longer tick in the middle marks 5 mm.</li>
          <li>On the bottom edge, each inch is divided into 16 steps. The longest tick inside an inch marks 1/2 in, the next longest 1/4 in, then 1/8 in, and the shortest ticks mark 1/16 in.</li>
          <li>Before calibration, the ruler online uses the web standard of 96 pixels per inch. The <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/length" className="text-link" rel="noopener" target="_blank">MDN reference on CSS lengths</a> notes that an inch or centimeter on screen does not necessarily match the physical unit. Calibrate with a card before you trust a millimeter-level result.</li>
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
