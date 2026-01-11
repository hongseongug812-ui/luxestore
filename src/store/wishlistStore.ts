import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { WishlistItem } from '@/types';

// ========================================
// Wishlist Store
// 찜하기 상태 관리 + localStorage 연동
// ========================================

interface WishlistStore {
    items: WishlistItem[];

    // Actions
    addItem: (productId: string) => void;
    removeItem: (productId: string) => void;
    toggleItem: (productId: string) => void;
    clearWishlist: () => void;

    // Computed
    isInWishlist: (productId: string) => boolean;
    getTotalItems: () => number;
}

export const useWishlistStore = create<WishlistStore>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (productId) => {
                const { items, isInWishlist } = get();
                if (isInWishlist(productId)) return;

                set({
                    items: [
                        ...items,
                        { productId, addedAt: new Date().toISOString() },
                    ],
                });
            },

            removeItem: (productId) => {
                set({
                    items: get().items.filter(item => item.productId !== productId),
                });
            },

            toggleItem: (productId) => {
                const { isInWishlist, addItem, removeItem } = get();
                if (isInWishlist(productId)) {
                    removeItem(productId);
                } else {
                    addItem(productId);
                }
            },

            clearWishlist: () => set({ items: [] }),

            isInWishlist: (productId) => {
                return get().items.some(item => item.productId === productId);
            },

            getTotalItems: () => get().items.length,
        }),
        {
            name: 'wishlist-storage',
        }
    )
);
