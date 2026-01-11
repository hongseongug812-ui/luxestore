import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product } from '@/types';

// ========================================
// Recently Viewed Store
// 최근 본 상품 관리 (LocalStorage 저장)
// ========================================

interface RecentlyViewedItem {
    productId: string;
    viewedAt: number;
    category: string;
}

interface RecentlyViewedState {
    items: RecentlyViewedItem[];
    maxItems: number;

    // Actions
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    clearAll: () => void;
    getRecentProductIds: () => string[];
    getRecentCategories: () => string[];
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
    persist(
        (set, get) => ({
            items: [],
            maxItems: 20, // 최대 20개 저장

            addItem: (product: Product) => {
                set((state) => {
                    // 기존에 있으면 제거 후 맨 앞에 추가
                    const filtered = state.items.filter(item => item.productId !== product.id);
                    const newItem: RecentlyViewedItem = {
                        productId: product.id,
                        viewedAt: Date.now(),
                        category: product.category,
                    };

                    // 최대 개수 제한
                    const updated = [newItem, ...filtered].slice(0, state.maxItems);

                    return { items: updated };
                });
            },

            removeItem: (productId: string) => {
                set((state) => ({
                    items: state.items.filter(item => item.productId !== productId),
                }));
            },

            clearAll: () => {
                set({ items: [] });
            },

            getRecentProductIds: () => {
                return get().items.map(item => item.productId);
            },

            getRecentCategories: () => {
                const categories = get().items.map(item => item.category);
                // 중복 제거하고 빈도순 정렬
                const frequency: Record<string, number> = {};
                categories.forEach(cat => {
                    frequency[cat] = (frequency[cat] || 0) + 1;
                });
                return Object.entries(frequency)
                    .sort((a, b) => b[1] - a[1])
                    .map(([cat]) => cat);
            },
        }),
        {
            name: 'luxe-recently-viewed',
            storage: createJSONStorage(() => localStorage),
        }
    )
);

// ========================================
// User Preferences Store
// 사용자 취향 분석 데이터
// ========================================

interface UserPreferences {
    favoriteCategories: string[];
    priceRange: { min: number; max: number };
    preferredBrands: string[];
    styleKeywords: string[];
}

interface UserPreferencesState {
    preferences: UserPreferences;
    userName: string;

    // Actions
    updatePreferences: (partial: Partial<UserPreferences>) => void;
    setUserName: (name: string) => void;
    analyzeFromRecentlyViewed: () => void;
}

export const useUserPreferencesStore = create<UserPreferencesState>()(
    persist(
        (set, get) => ({
            preferences: {
                favoriteCategories: [],
                priceRange: { min: 0, max: 1000000 },
                preferredBrands: [],
                styleKeywords: [],
            },
            userName: '고객',

            updatePreferences: (partial) => {
                set((state) => ({
                    preferences: { ...state.preferences, ...partial },
                }));
            },

            setUserName: (name) => {
                set({ userName: name });
            },

            analyzeFromRecentlyViewed: () => {
                const recentlyViewed = useRecentlyViewedStore.getState();
                const categories = recentlyViewed.getRecentCategories();

                set((state) => ({
                    preferences: {
                        ...state.preferences,
                        favoriteCategories: categories.slice(0, 3),
                    },
                }));
            },
        }),
        {
            name: 'luxe-user-preferences',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
