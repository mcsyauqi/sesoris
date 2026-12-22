import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getCategoryBySlug } from '@/data/products';

// All 12 categories: four tall tiles, then eight compact ones. Order + art direction only;
// names and counts come from the catalog. Images are catalog photos that read at tile size.
const TILES: [slug: string, image: string][] = [
  ['kitchen-dining', 'stackable-water-bottle-organizer-4-tier-1'],
  ['home-living', 'folding-storage-cabinet-4-tier-wheels-small-1'],
  ['bathroom-storage', 'bathroom-organizer-slim-cabinet-black-gold-legs-1'],
  ['closet-storage', 'clothes-rack-wooden-a-frame-folding-shoe-shelf-walnut-1'],
  ['shoe-storage', 'shoe-rack-bench-rubberwood-3-tier-24-inch-natural-1'],
  ['jewelry-makeup', 'rotating-jewelry-organizer-box-5-drawers-white-1'],
  ['garage-storage', 'tool-chest-rolling-5-drawer-20-inch-green-1'],
  ['home-office', 'file-cabinet-rolling-2-drawer-wood-printer-stand-1'],
  ['kids-toy-storage', 'toy-storage-montessori-bookshelf-3-tier-scalloped-1'],
  ['laundry-room', 'laundry-basket-with-lid-90l-woven-rattan-liner-1'],
  ['bags-pouches', 'three-section-pu-leather-toiletry-bag-white-1'],
  ['outdoor-travel', 'packing-cubes-9-piece-set-1'],
];

export function CategorySection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">Shop by category</h2>
            <p className="section-lede">Start with the room that bothers you most.</p>
          </div>
          <Link href="/shop" className="text-link">
            All products <ArrowRight aria-hidden />
          </Link>
        </div>

        <div className="cat-grid">
          {TILES.map(([slug, image], i) => {
            const cat = getCategoryBySlug(slug);
            if (!cat) return null;
            return (
              <Link key={slug} href={`/category/${slug}`} className={`cat-tile${i < 4 ? ` is-tall is-t${i}` : ''}`}>
                <span className="cat-tile-text">
                  <span className="cat-tile-name">{cat.name}</span>
                  <span className="cat-tile-count">
                    {cat.productCount} {cat.productCount === 1 ? 'product' : 'products'}
                  </span>
                </span>
                <span className="cat-tile-img">
                  <Image src={`/images/products/${image}.webp`} alt="" fill sizes={i === 0 ? '(max-width: 900px) 60vw, 34vw' : i < 4 ? '(max-width: 900px) 40vw, 22vw' : '(max-width: 900px) 40vw, 130px'} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
