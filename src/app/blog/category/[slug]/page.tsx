import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Calendar, Clock, Home, ChevronRight } from 'lucide-react';
import { getAllPosts } from '@/lib/blog';
import { selfReferencingAlternates } from '@/lib/seo-alternates';

export const revalidate = 3600;

const CATEGORY_SLUGS: Record<string, string> = {
  'buying-guide': 'Buying Guide',
  'tips-tricks': 'Tips & Tricks',
  tutorial: 'Tutorial',
  'home-organization': 'Home Organization',
  'kitchen-dining': 'Kitchen & Dining',
  'storage-solutions': 'Storage Solutions',
};

function slugifyCategory(category: string) {
  return category.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function resolveCategory(slug: string) {
  const posts = getAllPosts();
  const fromMap = CATEGORY_SLUGS[slug];
  if (fromMap && posts.some((post) => post.category === fromMap)) return fromMap;
  return posts.find((post) => slugifyCategory(post.category) === slug)?.category;
}

export function generateStaticParams() {
  const categories = Array.from(new Set(getAllPosts().map((post) => post.category)));
  return categories.map((category) => ({ slug: slugifyCategory(category) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = resolveCategory(slug);
  if (!category) return {};
  return {
    title: `${category} Articles - Sesoris Blog`,
    description: `Browse every ${category} article from Sesoris to keep your home more organized, functional, and comfortable every day.`,
    alternates: selfReferencingAlternates(`/blog/category/${slug}`),
    openGraph: {
      url: `/blog/category/${slug}`,
      type: 'website',
      siteName: 'Sesoris',
      title: `${category} Articles | Sesoris`,
      description: `Read every ${category} guide from Sesoris on one easy-to-browse hub page.`,
      images: [{ url: '/og-default.webp', width: 1200, height: 630 }],
    },
  };
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = resolveCategory(slug);
  if (!category) notFound();
  const posts = getAllPosts().filter((post) => post.category === category);
  if (posts.length === 0) notFound();

  const categories = Array.from(new Set(getAllPosts().map((post) => post.category))).sort();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${category} Articles - Sesoris Blog`,
    description: `${category} article hub from Sesoris.`,
    url: `https://www.sesoris.com/blog/category/${slug}`,
    mainEntity: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `https://www.sesoris.com/blog/${post.slug}`,
      name: post.title,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="crumb">
        <div className="container">
          <div className="crumb-list">
            <Link href="/" aria-label="Home" style={{ display: 'flex', alignItems: 'center', color: 'var(--ink-muted)' }}><Home style={{ width: '14px', height: '14px' }} /></Link>
            <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
            <Link href="/blog" style={{ color: 'var(--ink-muted)', textDecoration: 'none' }}>Blog</Link>
            <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{category}</span>
          </div>
        </div>
      </div>

      <main className="container" style={{ paddingBlock: '0 80px' }}>
        <section className="page-band">
          <p className="band-tag">Blog Hub</p>
          <h1>{category} Articles</h1>
          <p>
            Explore every {category} article from Sesoris. This hub page gathers guides, checklists, and inspiration so you can find the topics most relevant to your home.
          </p>
        </section>

        <nav aria-label="Blog categories" className="chip-row">
          <Link href="/blog" className="chip">All</Link>
          {categories.map((cat) => {
            const catSlug = slugifyCategory(cat);
            return (
              <Link key={cat} href={`/blog/category/${catSlug}`} className="chip" aria-current={cat === category ? 'page' : undefined}>
                {cat}
              </Link>
            );
          })}
        </nav>

        <section className="blog-posts-grid" style={{ display: 'grid', gap: '40px 24px' }}>
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="post-card">
              <article style={{ display: 'contents' }}>
                <div className="post-card-img">
                  <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover' }} />
                </div>
                <div>
                  <p style={{ color: 'var(--brand)', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>{post.category}</p>
                  <h2 className="post-card-title" style={{ marginBottom: '8px' }}>{post.title}</h2>
                  <p style={{ color: 'var(--ink-muted)', lineHeight: 1.6, fontSize: '14px', marginBottom: '16px' }}>{post.excerpt}</p>
                  <div style={{ display: 'flex', gap: '14px', color: 'var(--ink-muted)', fontSize: '12px', alignItems: 'center' }}>
                    <span style={{ display: 'inline-flex', gap: '5px', alignItems: 'center' }}><Calendar style={{ width: '13px', height: '13px' }} />{post.dateFormatted}</span>
                    <span style={{ display: 'inline-flex', gap: '5px', alignItems: 'center' }}><Clock style={{ width: '13px', height: '13px' }} />{post.readTime}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </section>
      </main>
    </>
  );
}
