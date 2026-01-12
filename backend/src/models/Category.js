// ========================================
// Category Model
// ========================================

const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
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

module.exports = mongoose.model('Category', categorySchema);
