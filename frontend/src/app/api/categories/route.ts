// ========================================
// Categories API Route
// GET: 카테고리 목록 조회
// ========================================

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Category } from '@/lib/models';

// GET /api/categories - 카테고리 목록 조회
export async function GET() {
    try {
        await connectDB();

        const categories = await Category.find()
            .sort({ name: 1 })
            .lean();

        return NextResponse.json({
            success: true,
            data: categories.map((c) => ({
                ...c,
                id: c._id.toString(),
            })),
        });
    } catch (error) {
        console.error('Categories API Error:', error);
        return NextResponse.json(
            { success: false, error: '카테고리 목록을 불러오는데 실패했습니다' },
            { status: 500 }
        );
    }
}
