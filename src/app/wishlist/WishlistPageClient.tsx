'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Home, ChevronRight, Heart, Trash2, ShoppingCart } from 'lucide-react';
import { useWishlistStore } from '@/stores/wishlist-store';
import { useCartStore } from '@/stores/cart-store';
import { formatPrice } from '@/lib/utils';
import { getProductImageAlt } from '@/lib/product-image-alt';

export default function WishlistPageClient() {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const { addItem } = useCartStore();

  if (items.length === 0) {
    return (
      <>
        {/* Breadcrumb */}
        <div className="crumb">
          <div className="container">
            <div className="crumb-list">
              <Link href="/" aria-label="Home" style={{ display: 'flex', alignItems: 'center', color: 'var(--ink-muted)' }}>
                <Home style={{ width: '14px', height: '14px' }} />
              </Link>
              <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
              <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Wishlist</span>
            </div>
          </div>
        </div>

        <div className="page-band is-tall">
          <h1>
            Your wishlist is empty
          </h1>
          <p>
            Save items you love by clicking the heart icon on any product.
          </p>
          <Link href="/shop" className="btn btn-light">
            Browse Products
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Breadcrumb */}
      <div className="crumb">
        <div className="container">
          <div className="crumb-list">
            <Link href="/" aria-label="Home" style={{ display: 'flex', alignItems: 'center', color: 'var(--ink-muted)' }}>
              <Home style={{ width: '14px', height: '14px' }} />
            </Link>
            <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Wishlist ({items.length} items)</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBlock: '0 80px' }}>
        <div className="page-band is-split">
          <h1>
            My Wishlist
          </h1>
          <button
            onClick={clearWishlist}
            className="btn btn-ghost-light"
          >
            <Trash2 style={{ width: '14px', height: '14px' }} />
            Clear All
          </button>
        </div>

        <div className="grid-products is-five">
          {items.map((item) => (
            <div
              key={item.id}
              className="pcard"
            >
              <div className="pcard-media">
                <Image src={item.images[0]?.url || '/placeholder.jpg'} alt={getProductImageAlt(item)} fill sizes="(max-width: 768px) 50vw, 20vw" />
                <button
                  onClick={() => removeItem(item.id)}
                  className="pcard-wish"
                  aria-pressed="true"
                >
                  <Heart />
                </button>
              </div>
              <div className="pcard-body">
                <Link
                  href={`/product/${item.slug}`}
                  className="pcard-name"
                >
                  {item.name}
                </Link>
                <div className="pcard-price" style={{ marginBottom: '12px' }}>
                  {formatPrice(item.price)}
                </div>
                <button
                  onClick={() => addItem(item)}
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  <ShoppingCart style={{ width: '16px', height: '16px' }} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
