// ========================================
// Single Product API Route
// GET: 개별 상품 조회
// ========================================

import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Product, Review } from '@/lib/models';

interface RouteParams {
    params: Promise<{ id: string }>;
}

// GET /api/products/[id] - 개별 상품 조회
export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        await connectDB();

        const { id } = await params;
        const product = await Product.findById(id).lean();

        if (!product) {
            return NextResponse.json(
                { success: false, error: '상품을 찾을 수 없습니다' },
                { status: 404 }
            );
        }

        // 해당 상품의 리뷰도 함께 조회
        const reviews = await Review.find({ productId: id })
            .sort({ createdAt: -1 })
            .limit(10)
            .lean();

        return NextResponse.json({
            success: true,
            data: {
                ...product,
                id: product._id.toString(),
                createdAt: product.createdAt?.toISOString(),
                reviews: reviews.map((r) => ({
                    ...r,
                    id: r._id.toString(),
                    productId: r.productId.toString(),
                    createdAt: r.createdAt?.toISOString(),
                })),
            },
        });
    } catch (error) {
        console.error('Product Detail API Error:', error);
        return NextResponse.json(
            { success: false, error: '상품 정보를 불러오는데 실패했습니다' },
            { status: 500 }
        );
    }
}
