// ========================================
// Review Model
// ========================================

const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: [true, '상품 ID는 필수입니다'],
        },
        userId: {
            type: String,
            required: [true, '사용자 ID는 필수입니다'],
        },
        userName: {
            type: String,
            required: [true, '사용자명은 필수입니다'],
        },
        rating: {
            type: Number,
            required: [true, '평점은 필수입니다'],
            min: [1, '평점은 1 이상이어야 합니다'],
            max: [5, '평점은 5 이하여야 합니다'],
        },
        content: {
            type: String,
            required: [true, '리뷰 내용은 필수입니다'],
            maxlength: [1000, '리뷰는 1000자 이하여야 합니다'],
        },
        images: {
            type: [String],
            default: [],
        },
        helpful: {
            type: Number,
            default: 0,
            min: 0,
        },
        purchaseVerified: {
            type: Boolean,
            default: false,
        },
        size: String,
        height: String,
        weight: String,
    },
    {
        timestamps: true,
    }
);

// 인덱스 설정
reviewSchema.index({ productId: 1, createdAt: -1 });
reviewSchema.index({ userId: 1 });

module.exports = mongoose.model('Review', reviewSchema);
