export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  fullDescription?: string;
  /** <title> override (<= 50 chars, keyword first). Falls back to name. */
  seoTitle?: string;
  /** Meta description override (140-158 chars). Falls back to description. */
  metaDescription?: string;
  features?: string[];
  specifications?: { label: string; value: string }[];
  price: number;
  compareAtPrice?: number;
  images: { url: string; alt: string }[];
  category: Category;
  inStock: boolean;
  shipDays?: string;
  cj?: { pid: string; vid: string };
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  productId: string;
  name: string;
  avatar?: string;
  rating: number;
  title: string;
  content: string;
  verified: boolean;
  photoUrl?: string;
  date: string;
  helpful: number;
  location?: string;
}

export interface Bundle {
  id: string;
  name: string;
  slug: string;
  description: string;
  productIds: string[];
  bundlePrice: number;
  originalPrice: number;
  discountPercent: number;
  image: string;
  badge?: string;
  highlights?: string[];
}
