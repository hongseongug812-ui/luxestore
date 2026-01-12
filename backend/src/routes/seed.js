// ========================================
// Seed Routes
// ========================================

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');
const Review = require('../models/Review');

// Mock Data
const IMAGES = {
    coat: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
    sweater: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
    leatherBag: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
    toteBag: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80',
    pants: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    blouse: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&q=80',
    earring: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    perfume: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
};

const mockProducts = [
    { name: '프리미엄 캐시미어 오버핏 코트', description: '최고급 캐시미어 100% 소재로 제작된 오버핏 코트입니다.', price: 458000, originalPrice: 598000, images: [IMAGES.coat], category: '아우터', tags: ['캐시미어', '코트'], stock: 12, rating: 4.8, reviewCount: 234, badge: 'SALE' },
    { name: '소프트 램스울 니트 스웨터', description: '포근하고 따뜻한 램스울 소재의 니트 스웨터.', price: 128000, images: [IMAGES.sweater], category: '상의', tags: ['니트', '스웨터'], stock: 45, rating: 4.6, reviewCount: 189, badge: 'NEW' },
    { name: '핸드메이드 이탈리안 레더 백', description: '이탈리아 장인이 직접 제작한 프리미엄 레더 백.', price: 698000, originalPrice: 890000, images: [IMAGES.leatherBag], category: '가방', tags: ['레더', '핸드메이드'], stock: 3, rating: 4.9, reviewCount: 67, badge: 'LIMITED' },
    { name: '미니멀 데일리 토트백', description: '일상에서 편하게 사용할 수 있는 토트백입니다.', price: 89000, images: [IMAGES.toteBag], category: '가방', tags: ['토트백', '미니멀'], stock: 78, rating: 4.5, reviewCount: 412 },
    { name: '울 블렌드 와이드 슬랙스', description: '고급스러운 울 블렌드 소재의 와이드 핏 슬랙스.', price: 168000, images: [IMAGES.pants], category: '하의', tags: ['슬랙스', '와이드'], stock: 23, rating: 4.7, reviewCount: 156, badge: 'HOT' },
    { name: '실크 새틴 블라우스', description: '고급스러운 광택의 실크 새틴 블라우스.', price: 248000, images: [IMAGES.blouse], category: '상의', tags: ['블라우스', '실크'], stock: 18, rating: 4.8, reviewCount: 89, badge: 'NEW' },
    { name: '빈티지 골드 이어링', description: '클래식한 빈티지 무드의 골드 이어링.', price: 58000, images: [IMAGES.earring], category: '액세서리', tags: ['이어링', '골드'], stock: 56, rating: 4.4, reviewCount: 267 },
    { name: '스페셜 에디션 향수 50ml', description: '한정판으로 출시된 스페셜 에디션 향수.', price: 178000, originalPrice: 220000, images: [IMAGES.perfume], category: '뷰티', tags: ['향수', '한정판'], stock: 5, rating: 4.9, reviewCount: 342, badge: 'LIMITED' },
];

const categories = [
    { name: '아우터', slug: 'outer', icon: '🧥', productCount: 24 },
    { name: '상의', slug: 'top', icon: '👕', productCount: 56 },
    { name: '하의', slug: 'bottom', icon: '👖', productCount: 38 },
    { name: '가방', slug: 'bag', icon: '👜', productCount: 42 },
    { name: '액세서리', slug: 'accessory', icon: '💍', productCount: 67 },
    { name: '뷰티', slug: 'beauty', icon: '✨', productCount: 31 },
];

// POST /api/seed - 데이터 시드
router.post('/', async (req, res) => {
    try {
        // 기존 데이터 삭제
        await Promise.all([
            Product.deleteMany({}),
            Category.deleteMany({}),
            Review.deleteMany({}),
        ]);

        // 카테고리 삽입
        const insertedCategories = await Category.insertMany(categories);

        // 상품 삽입
        const insertedProducts = await Product.insertMany(mockProducts);

        // 샘플 리뷰 생성
        const sampleReviews = [
            { productId: insertedProducts[0]._id, userId: 'u1', userName: '김**', rating: 5, content: '정말 따뜻하고 품질이 좋아요!', helpful: 45, purchaseVerified: true, size: 'M' },
            { productId: insertedProducts[0]._id, userId: 'u2', userName: '이**', rating: 5, content: '선물용으로 구매했는데 너무 만족합니다.', helpful: 23, purchaseVerified: true, size: 'L' },
            { productId: insertedProducts[1]._id, userId: 'u3', userName: '최**', rating: 5, content: '램스울이라 따뜻하면서도 가벼워요.', helpful: 34, purchaseVerified: true, size: 'M' },
            { productId: insertedProducts[2]._id, userId: 'u4', userName: '정**', rating: 5, content: '이탈리안 가죽 특유의 고급스러운 냄새가 나요.', helpful: 67, purchaseVerified: true },
            { productId: insertedProducts[3]._id, userId: 'u5', userName: '박**', rating: 4, content: '가성비 좋은 데일리 가방입니다.', helpful: 28, purchaseVerified: true },
        ];

        const insertedReviews = await Review.insertMany(sampleReviews);

        res.json({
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
        res.status(500).json({ success: false, error: '데이터 시드에 실패했습니다', details: error.message });
    }
});

// GET /api/seed - 시드 상태 확인
router.get('/', async (req, res) => {
    try {
        const [productCount, categoryCount, reviewCount] = await Promise.all([
            Product.countDocuments(),
            Category.countDocuments(),
            Review.countDocuments(),
        ]);

        res.json({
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
        res.status(500).json({ success: false, error: 'MongoDB 연결 실패', details: error.message });
    }
});

module.exports = router;
