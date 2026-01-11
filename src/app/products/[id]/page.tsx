'use client';

import { ProductDetailPage } from '@/components/commerce/ProductDetailPage';
import { mockProducts } from '@/lib/mockData';
import { notFound } from 'next/navigation';
import { use } from 'react';

// ========================================
// Product Detail Page Route
// /products/[id]
// ========================================

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: PageProps) {
    const { id } = use(params);

    // 목업 데이터에서 상품 찾기
    const product = mockProducts.find(p => p.id === id);

    if (!product) {
        notFound();
    }

    return <ProductDetailPage product={product} />;
}
