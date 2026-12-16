'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types';

interface WishlistState {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  getItemCount: () => number;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => {
        if (!get().isInWishlist(product.id)) {
          set({ items: [...get().items, product] });
        }
      },
      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.id !== productId) });
      },
      toggleItem: (product) => {
        if (get().isInWishlist(product.id)) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },
      isInWishlist: (productId) => get().items.some((item) => item.id === productId),
      getItemCount: () => get().items.length,
      clearWishlist: () => set({ items: [] }),
    }),
    // v2: dropped pre-2026-09-27 catalog. skipHydration + rehydrate in CartHydration, same as the cart:
    // reading localStorage during the first render made the header badge mismatch the server HTML (React #418).
    { name: 'sesoris-wishlist-v2', skipHydration: true }
  )
);
