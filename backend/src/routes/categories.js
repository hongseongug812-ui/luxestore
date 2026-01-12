// ========================================
// Categories Routes
// ========================================

const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

// GET /api/categories - 카테고리 목록 조회
router.get('/', async (req, res) => {
    try {
        const categories = await Category.find()
            .sort({ name: 1 })
            .lean();

        res.json({
            success: true,
            data: categories.map((c) => ({
                ...c,
                id: c._id.toString(),
            })),
        });
    } catch (error) {
        console.error('Categories API Error:', error);
        res.status(500).json({ success: false, error: '카테고리 목록을 불러오는데 실패했습니다' });
    }
});

module.exports = router;
