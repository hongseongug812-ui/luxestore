// ========================================
// MongoDB Category Model
// LuxeStore Database Schema
// ========================================

import mongoose, { Schema, Document, Model } from 'mongoose';

// Category Document Interface
export interface ICategory extends Document {
    name: string;
    slug: string;
    icon: string;
    productCount: number;
    createdAt: Date;
    updatedAt: Date;
}

// Category Schema
const CategorySchema = new Schema<ICategory>(
    {
        name: {
            type: String,
            required: [true, '카테고리명은 필수입니다'],
            unique: true,
            trim: true,
        },
        slug: {
            type: String,
            required: [true, 'slug는 필수입니다'],
            unique: true,
            lowercase: true,
        },
        icon: {
            type: String,
            default: '📦',
        },
        productCount: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    {
        timestamps: true,
    }
);

// 모델 생성 (Hot Reload 대응)
const Category: Model<ICategory> =
    mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);

export default Category;
