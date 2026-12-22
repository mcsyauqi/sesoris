import Image from 'next/image';
import type { DemoShot } from '@/data/productDemos';

/** A real product photo, optionally zoomed into a square crop. Fills its (square) parent. */
export function ProductShot({ shot, images, alt }: { shot: DemoShot; images: { url: string; alt: string }[]; alt?: string }) {
  const [x, y, size] = shot.crop ?? [0, 0, 1];
  const image = images[shot.img - 1];
  if (!image) return null;
  return (
    <div className="pshot">
      <div style={{ position: 'absolute', width: `${100 / size}%`, height: `${100 / size}%`, left: `${(-x / size) * 100}%`, top: `${(-y / size) * 100}%` }}>
        <Image src={image.url} alt={alt ?? image.alt} fill sizes={size < 0.7 ? '1080px' : '(max-width: 768px) 100vw, 600px'} draggable={false} />
      </div>
    </div>
  );
}
