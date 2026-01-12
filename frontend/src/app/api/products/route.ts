// ========================================
// Products API Route
// GET: 상품 목록 조회
// POST: 상품 추가 (관리자용)
// ========================================

import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Product } from '@/lib/models';

// GET /api/products - 상품 목록 조회
export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const search = searchParams.get('search');
        const sort = searchParams.get('sort') || 'createdAt';
        const order = searchParams.get('order') === 'asc' ? 1 : -1;
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '20');
        const skip = (page - 1) * limit;

        // 필터 조건 구성
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const filter: Record<string, any> = {};

        if (category) {
            filter.category = category;
        }

        if (search) {
            filter.$text = { $search: search };
        }

        // 쿼리 실행
        const [products, total] = await Promise.all([
            Product.find(filter)
                .sort({ [sort]: order })
                .skip(skip)
                .limit(limit)
                .lean(),
            Product.countDocuments(filter),
        ]);

        return NextResponse.json({
            success: true,
            data: {
                products: products.map((p) => ({
                    ...p,
                    id: p._id.toString(),
                    createdAt: p.createdAt?.toISOString(),
                })),
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit),
                },
            },
        });
    } catch (error) {
        console.error('Products API Error:', error);
        return NextResponse.json(
            { success: false, error: '상품 목록을 불러오는데 실패했습니다' },
            { status: 500 }
        );
    }
}

// POST /api/products - 상품 추가
export async function POST(request: NextRequest) {
    try {
        await connectDB();

        const body = await request.json();
        const product = await Product.create(body);

        return NextResponse.json({
            success: true,
            data: {
                ...product.toObject(),
                id: product._id.toString(),
            },
        }, { status: 201 });
    } catch (error) {
        console.error('Create Product Error:', error);
        return NextResponse.json(
            { success: false, error: '상품 생성에 실패했습니다' },
            { status: 500 }
        );
    }
}
