import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, ProductOption } from '@/types';

// ========================================
// Cart Store
// 장바구니 상태 관리 + localStorage 연동
// ========================================

interface CartStore {
    items: CartItem[];
    isOpen: boolean;

    // Actions
    addItem: (product: Product, quantity?: number, options?: ProductOption[]) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;

    // Computed (as functions)
    getTotalItems: () => number;
    getTotalPrice: () => number;
    getItemByProductId: (productId: string) => CartItem | undefined;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,

            addItem: (product, quantity = 1, options) => {
                const { items } = get();
                const existingItem = items.find(item => item.product.id === product.id);

                if (existingItem) {
                    set({
                        items: items.map(item =>
                            item.product.id === product.id
                                ? { ...item, quantity: item.quantity + quantity }
                                : item
                        ),
                    });
                } else {
                    set({
                        items: [...items, { product, quantity, selectedOptions: options }],
                    });
                }
            },

            removeItem: (productId) => {
                set({
                    items: get().items.filter(item => item.product.id !== productId),
                });
            },

            updateQuantity: (productId, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(productId);
                    return;
                }

                set({
                    items: get().items.map(item =>
                        item.product.id === productId
                            ? { ...item, quantity }
                            : item
                    ),
                });
            },

            clearCart: () => set({ items: [] }),

            toggleCart: () => set({ isOpen: !get().isOpen }),
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),

            getTotalItems: () => {
                return get().items.reduce((sum, item) => sum + item.quantity, 0);
            },

            getTotalPrice: () => {
                return get().items.reduce(
                    (sum, item) => sum + item.product.price * item.quantity,
                    0
                );
            },

            getItemByProductId: (productId) => {
                return get().items.find(item => item.product.id === productId);
            },
        }),
        {
            name: 'cart-storage',
            partialize: (state) => ({ items: state.items }),
        }
    )
);
