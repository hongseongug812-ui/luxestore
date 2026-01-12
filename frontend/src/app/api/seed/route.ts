// ========================================
// Database Seed API Route
// POST: Mock 데이터를 MongoDB에 삽입
// ========================================

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Product, Category, Review } from '@/lib/models';
import { mockProducts, categories, mockReviews } from '@/lib/mockData';

// POST /api/seed - 데이터베이스 초기화 및 시드 데이터 삽입
export async function POST() {
    try {
        await connectDB();

        // 기존 데이터 삭제 (개발 환경에서만 사용)
        await Promise.all([
            Product.deleteMany({}),
            Category.deleteMany({}),
            Review.deleteMany({}),
        ]);

        // 카테고리 삽입
        const insertedCategories = await Category.insertMany(categories);
        console.log(`✅ ${insertedCategories.length}개 카테고리 삽입 완료`);

        // 상품 삽입 (id 필드 제거하고 MongoDB가 _id 생성)
        const productsToInsert = mockProducts.map(({ id, ...product }) => ({
            ...product,
            createdAt: new Date(product.createdAt),
        }));
        // 사용하지 않는 id를 void로 처리
        void mockProducts.map(p => p.id);

        const insertedProducts = await Product.insertMany(productsToInsert);
        console.log(`✅ ${insertedProducts.length}개 상품 삽입 완료`);

        // 리뷰 삽입 - productId를 실제 MongoDB ObjectId로 매핑
        const productIdMap: Record<string, string> = {};
        insertedProducts.forEach((product, index) => {
            productIdMap[mockProducts[index].id] = product._id.toString();
        });

        const reviewsToInsert = mockReviews.map(({ id, productId, ...review }) => ({
            ...review,
            productId: productIdMap[productId] || insertedProducts[0]._id,
            createdAt: new Date(review.createdAt),
        }));
        // 사용하지 않는 id를 void로 처리
        void mockReviews.map(r => r.id);

        const insertedReviews = await Review.insertMany(reviewsToInsert);
        console.log(`✅ ${insertedReviews.length}개 리뷰 삽입 완료`);

        return NextResponse.json({
            success: true,
            message: '데이터베이스 시드 완료!',
            data: {
                categories: insertedCategories.length,
                products: insertedProducts.length,
                reviews: insertedReviews.length,
            },
        });
    } catch (error) {
        console.error('Seed API Error:', error);
        return NextResponse.json(
            { success: false, error: '데이터 시드에 실패했습니다', details: String(error) },
            { status: 500 }
        );
    }
}

// GET /api/seed - 시드 상태 확인
export async function GET() {
    try {
        await connectDB();

        const [productCount, categoryCount, reviewCount] = await Promise.all([
            Product.countDocuments(),
            Category.countDocuments(),
            Review.countDocuments(),
        ]);

        return NextResponse.json({
            success: true,
            data: {
                products: productCount,
                categories: categoryCount,
                reviews: reviewCount,
                seeded: productCount > 0,
            },
        });
    } catch (error) {
        console.error('Seed Check Error:', error);
        return NextResponse.json(
            { success: false, error: 'MongoDB 연결 실패', details: String(error) },
            { status: 500 }
        );
    }
}
