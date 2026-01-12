// ========================================
// Product Model
// ========================================

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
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
        timestamps: true,
    }
);

// 인덱스 설정
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Product', productSchema);
