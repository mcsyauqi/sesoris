import { BookOpen } from 'lucide-react';
import ActiveTocLink from './ActiveTocLink';

export interface TocItem { text: string; id: string; level: number }

/**
 * Table of contents for every article type. Wide screens: a sticky column left of the text
 * (needs `has-toc` on <article>). Phones and tablets: a panel in the text flow.
 */
export function ArticleToc({ items }: { items: TocItem[] }) {
  return (
    <div className="article-toc-track">
      <nav className="article-toc" aria-label="Table of contents">
        <div className="article-toc-title">
          <BookOpen aria-hidden />
          Table of Contents
        </div>
        <ol>
          {items.map((item) => (
            <li key={item.id} data-level={item.level}>
              <a href={`#${item.id}`} className="toc-link">{item.text}</a>
            </li>
          ))}
        </ol>
      </nav>
      <ActiveTocLink pilih=".article-toc" />
    </div>
  );
}
