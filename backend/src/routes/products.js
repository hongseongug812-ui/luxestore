// ========================================
// Products Routes
// ========================================

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Review = require('../models/Review');

// GET /api/products - 상품 목록 조회
router.get('/', async (req, res) => {
    try {
        const { category, search, sort = 'createdAt', order = 'desc', page = 1, limit = 20 } = req.query;

        // 필터 조건 구성
        const filter = {};

        if (category) {
            filter.category = category;
        }

        if (search) {
            filter.$text = { $search: search };
        }

        // 쿼리 실행
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const sortOrder = order === 'asc' ? 1 : -1;

        const [products, total] = await Promise.all([
            Product.find(filter)
                .sort({ [sort]: sortOrder })
                .skip(skip)
                .limit(parseInt(limit))
                .lean(),
            Product.countDocuments(filter),
        ]);

        res.json({
            success: true,
            data: {
                products: products.map((p) => ({
                    ...p,
                    id: p._id.toString(),
                    createdAt: p.createdAt?.toISOString(),
                })),
                pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total,
                    totalPages: Math.ceil(total / parseInt(limit)),
                },
            },
        });
    } catch (error) {
        console.error('Products API Error:', error);
        res.status(500).json({ success: false, error: '상품 목록을 불러오는데 실패했습니다' });
    }
});

// GET /api/products/:id - 개별 상품 조회
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id).lean();

        if (!product) {
            return res.status(404).json({ success: false, error: '상품을 찾을 수 없습니다' });
        }

        // 해당 상품의 리뷰도 함께 조회
        const reviews = await Review.find({ productId: id })
            .sort({ createdAt: -1 })
            .limit(10)
            .lean();

        res.json({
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
        res.status(500).json({ success: false, error: '상품 정보를 불러오는데 실패했습니다' });
    }
});

// POST /api/products - 상품 추가
router.post('/', async (req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            data: {
                ...product.toObject(),
                id: product._id.toString(),
            },
        });
    } catch (error) {
        console.error('Create Product Error:', error);
        res.status(500).json({ success: false, error: '상품 생성에 실패했습니다' });
    }
});

module.exports = router;
