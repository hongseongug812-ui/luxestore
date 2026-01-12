'use client';

import { useState, useEffect } from 'react';
import { ProductDetailPage } from '@/components/commerce/ProductDetailPage';
import { notFound } from 'next/navigation';
import { use } from 'react';
import type { Product } from '@/types';

// ========================================
// Product Detail Page Route
// /products/[id] - MongoDB 연동
// ========================================

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: PageProps) {
    const { id } = use(params);
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchProduct() {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            try {
                const res = await fetch(`${API_URL}/api/products/${id}`);
                if (!res.ok) {
                    setError(true);
                    return;
                }
                const data = await res.json();
                if (data.success && data.data) {
                    setProduct(data.data);
                } else {
                    setError(true);
                }
            } catch (err) {
                console.error('Failed to fetch product:', err);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);

    // 로딩 중
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-foreground-muted">상품 정보를 불러오는 중...</p>
                </div>
            </div>
        );
    }

    // 상품을 찾을 수 없음
    if (error || !product) {
        notFound();
    }

    return <ProductDetailPage product={product} />;
}
