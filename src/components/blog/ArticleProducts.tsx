import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/types';

/** Catalog products placed inside the article body. Data and rules: src/lib/article-products.ts. */
export function ArticleProducts({ why, items }: { why: string; items: Product[] }) {
  return (
    <aside className="article-products" aria-label="Products for this step" data-article-products={items.length}>
      <p className="article-products-title">From the Sesoris shop</p>
      <p className="article-products-why">{why}</p>
      <div className="article-products-grid" data-count={items.length}>
        {items.map((product) => <ProductCard key={product.slug} product={product} />)}
      </div>
    </aside>
  );
}
