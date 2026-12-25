import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { Home, ChevronRight, ArrowLeft } from 'lucide-react';
import { Metadata } from 'next';
import { selfReferencingAlternates } from '@/lib/seo-alternates';
import { withHeadingIds } from '@/lib/stat-toc';
import { ArticleToc } from '@/components/blog/ArticleToc';
import { DEFAULT_AUTHOR, authorUrl } from '@/data/authors';
import './stats.css';

// Statistics page: body HTML and schema are generated from a source-checked build
// (reports/statistic-pages/sesoris.com/furniture-spending-statistics in the
// Creativism workspace). Every number there is matched to its publisher.
// A static segment takes priority over /blog/[slug], so this page owns the URL.
export const dynamic = 'force-static';

const SLUG = 'furniture-spending-statistics';

interface StatMeta {
  title: string;
  description: string;
  updated: string;
  updatedLabel: string;
  hero: string;
  jsonLd: Record<string, unknown>;
}

function load(): { meta: StatMeta; html: string } {
  const dir = path.join(process.cwd(), 'content', 'stats');
  const meta = JSON.parse(fs.readFileSync(path.join(dir, `${SLUG}.json`), 'utf8')) as StatMeta;
  const html = fs.readFileSync(path.join(dir, `${SLUG}.html`), 'utf8');
  return { meta, html };
}

export function generateMetadata(): Metadata {
  const { meta } = load();
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: selfReferencingAlternates(`/blog/${SLUG}`),
    openGraph: {
      url: `/blog/${SLUG}`,
      siteName: 'Sesoris',
      title: meta.title,
      description: meta.description,
      images: [meta.hero],
      type: 'article',
      publishedTime: meta.updated,
      modifiedTime: meta.updated,
      authors: [authorUrl(DEFAULT_AUTHOR)],
    },
  };
}

export default function FurnitureSpendingStatisticsPage() {
  const { meta, html: source } = load();
  const { html, toc } = withHeadingIds(source);
  const author = DEFAULT_AUTHOR;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(meta.jsonLd) }} />

      <div className="crumb">
        <div className="container">
          <div className="crumb-list">
            <Link href="/" aria-label="Home" style={{ display: 'flex', alignItems: 'center', color: 'var(--ink-muted)' }}>
              <Home style={{ width: '14px', height: '14px' }} />
            </Link>
            <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
            <Link href="/blog" style={{ color: 'var(--ink-muted)' }}>Blog</Link>
            <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Data &amp; Research</span>
          </div>
        </div>
      </div>

      <article className="has-toc">
        <header className="article-head">
          <div className="article-measure">
            <span className="text-link" style={{ fontSize: '14px' }}>Data &amp; Research</span>
            <h1 className="article-title">{meta.title}</h1>
            <p className="article-dek">{meta.description}</p>
            <div className="article-byline">
              <div className="article-author">
                <span className="article-avatar" aria-hidden>{author.avatar}</span>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--ink)' }}>
                    <Link href={`/authors/${author.slug}`} rel="author" className="text-link">{author.name}</Link>
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--ink-muted)' }}>
                    Last updated <time dateTime={meta.updated}>{meta.updatedLabel}</time>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="container">
          <div className="article-measure">
            <div style={{ position: 'relative' }}>
              <ArticleToc items={toc} />
              <div className="stat-page" style={{ padding: '32px 0 48px' }} dangerouslySetInnerHTML={{ __html: html }} />
            </div>

            <div style={{ paddingBottom: '48px', borderTop: '1px solid var(--line)', paddingTop: '24px' }}>
              <Link href="/blog" className="text-link">
                <ArrowLeft aria-hidden />
                Back to the blog
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
