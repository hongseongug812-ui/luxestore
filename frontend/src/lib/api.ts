// ========================================
// API Configuration
// Backend API 호출을 위한 설정
// ========================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

/**
 * API 요청을 위한 헬퍼 함수
 */
export async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const res = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
        },
    });

    if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
    }

    return res.json();
}

// API Endpoints
export const api = {
    // Products
    getProducts: (params?: Record<string, string>) => {
        const query = params ? `?${new URLSearchParams(params)}` : '';
        return fetchAPI<{ success: boolean; data: { products: unknown[]; pagination: unknown } }>(`/api/products${query}`);
    },

    getProduct: (id: string) => {
        return fetchAPI<{ success: boolean; data: unknown }>(`/api/products/${id}`);
    },

    // Categories
    getCategories: () => {
        return fetchAPI<{ success: boolean; data: unknown[] }>('/api/categories');
    },

    // Seed
    seedDatabase: () => {
        return fetchAPI<{ success: boolean; data: unknown }>('/api/seed', { method: 'POST' });
    },

    checkSeedStatus: () => {
        return fetchAPI<{ success: boolean; data: { seeded: boolean } }>('/api/seed');
    },
};

export default api;
