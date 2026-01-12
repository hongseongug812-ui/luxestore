// ========================================
// MongoDB Product Model
// LuxeStore Database Schema
// ========================================

import mongoose, { Schema, Document, Model } from 'mongoose';

// Product Document Interface
export interface IProduct extends Document {
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    images: string[];
    category: string;
    tags: string[];
    stock: number;
    rating: number;
    reviewCount: number;
    badge?: 'NEW' | 'HOT' | 'SALE' | 'LIMITED';
    createdAt: Date;
    updatedAt: Date;
}

// Product Schema
const ProductSchema = new Schema<IProduct>(
    {
        name: {
            type: String,
            required: [true, '상품명은 필수입니다'],
            trim: true,
            maxlength: [200, '상품명은 200자 이하여야 합니다'],
        },
        description: {
            type: String,
            required: [true, '상품 설명은 필수입니다'],
            maxlength: [2000, '설명은 2000자 이하여야 합니다'],
        },
        price: {
            type: Number,
            required: [true, '가격은 필수입니다'],
            min: [0, '가격은 0 이상이어야 합니다'],
        },
        originalPrice: {
            type: Number,
            min: [0, '원래 가격은 0 이상이어야 합니다'],
        },
        images: {
            type: [String],
            default: [],
        },
        category: {
            type: String,
            required: [true, '카테고리는 필수입니다'],
            enum: ['아우터', '상의', '하의', '가방', '액세서리', '뷰티'],
        },
        tags: {
            type: [String],
            default: [],
        },
        stock: {
            type: Number,
            required: true,
            min: [0, '재고는 0 이상이어야 합니다'],
            default: 0,
        },
        rating: {
            type: Number,
            min: [0, '평점은 0 이상이어야 합니다'],
            max: [5, '평점은 5 이하여야 합니다'],
            default: 0,
        },
        reviewCount: {
            type: Number,
            min: [0, '리뷰 수는 0 이상이어야 합니다'],
            default: 0,
        },
        badge: {
            type: String,
            enum: ['NEW', 'HOT', 'SALE', 'LIMITED'],
        },
    },
    {
        timestamps: true, // createdAt, updatedAt 자동 생성
    }
);

// 인덱스 설정 (검색 성능 향상)
ProductSchema.index({ name: 'text', description: 'text', tags: 'text' });
ProductSchema.index({ category: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ createdAt: -1 });

// 모델 생성 (Hot Reload 대응)
const Product: Model<IProduct> =
    mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
