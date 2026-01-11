import type { Product } from '@/types';

// ========================================
// Mock Data
// 개발용 샘플 상품 데이터
// ========================================

// Unsplash 이미지 URL (실제 이미지)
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

export const mockProducts: Product[] = [
    {
        id: '1',
        name: '프리미엄 캐시미어 오버핏 코트',
        description: '최고급 캐시미어 100% 소재로 제작된 오버핏 코트입니다. 부드러운 촉감과 뛰어난 보온성을 자랑합니다.',
        price: 458000,
        originalPrice: 598000,
        images: [IMAGES.coat],
        category: '아우터',
        tags: ['캐시미어', '코트', '오버핏'],
        stock: 12,
        rating: 4.8,
        reviewCount: 234,
        badge: 'SALE',
        createdAt: '2024-12-15T00:00:00Z',
    },
    {
        id: '2',
        name: '소프트 램스울 니트 스웨터',
        description: '포근하고 따뜻한 램스울 소재의 니트 스웨터. 다양한 스타일링이 가능합니다.',
        price: 128000,
        images: [IMAGES.sweater],
        category: '상의',
        tags: ['니트', '스웨터', '램스울'],
        stock: 45,
        rating: 4.6,
        reviewCount: 189,
        badge: 'NEW',
        createdAt: '2024-12-20T00:00:00Z',
    },
    {
        id: '3',
        name: '핸드메이드 이탈리안 레더 백',
        description: '이탈리아 장인이 직접 제작한 프리미엄 레더 백. 세련된 디자인과 뛰어난 내구성.',
        price: 698000,
        originalPrice: 890000,
        images: [IMAGES.leatherBag],
        category: '가방',
        tags: ['레더', '핸드메이드', '이탈리안'],
        stock: 3,
        rating: 4.9,
        reviewCount: 67,
        badge: 'LIMITED',
        createdAt: '2024-11-28T00:00:00Z',
    },
    {
        id: '4',
        name: '미니멀 데일리 토트백',
        description: '일상에서 편하게 사용할 수 있는 미니멀 디자인의 토트백입니다.',
        price: 89000,
        images: [IMAGES.toteBag],
        category: '가방',
        tags: ['토트백', '미니멀', '데일리'],
        stock: 78,
        rating: 4.5,
        reviewCount: 412,
        createdAt: '2024-12-10T00:00:00Z',
    },
    {
        id: '5',
        name: '울 블렌드 와이드 슬랙스',
        description: '고급스러운 울 블렌드 소재의 와이드 핏 슬랙스. 편안하면서도 세련된 실루엣.',
        price: 168000,
        images: [IMAGES.pants],
        category: '하의',
        tags: ['슬랙스', '와이드', '울'],
        stock: 23,
        rating: 4.7,
        reviewCount: 156,
        badge: 'HOT',
        createdAt: '2024-12-18T00:00:00Z',
    },
    {
        id: '6',
        name: '실크 새틴 블라우스',
        description: '고급스러운 광택의 실크 새틴 블라우스. 특별한 날을 위한 완벽한 선택.',
        price: 248000,
        images: [IMAGES.blouse],
        category: '상의',
        tags: ['블라우스', '실크', '새틴'],
        stock: 18,
        rating: 4.8,
        reviewCount: 89,
        badge: 'NEW',
        createdAt: '2024-12-22T00:00:00Z',
    },
    {
        id: '7',
        name: '빈티지 골드 이어링',
        description: '클래식한 빈티지 무드의 골드 이어링. 어떤 스타일에도 잘 어울립니다.',
        price: 58000,
        images: [IMAGES.earring],
        category: '액세서리',
        tags: ['이어링', '골드', '빈티지'],
        stock: 56,
        rating: 4.4,
        reviewCount: 267,
        createdAt: '2024-12-05T00:00:00Z',
    },
    {
        id: '8',
        name: '스페셜 에디션 향수 50ml',
        description: '한정판으로 출시된 스페셜 에디션 향수. 은은하고 세련된 향이 오래 지속됩니다.',
        price: 178000,
        originalPrice: 220000,
        images: [IMAGES.perfume],
        category: '뷰티',
        tags: ['향수', '한정판', '스페셜'],
        stock: 5,
        rating: 4.9,
        reviewCount: 342,
        badge: 'LIMITED',
        createdAt: '2024-12-01T00:00:00Z',
    },
];

export const categories = [
    { id: '1', name: '아우터', slug: 'outer', icon: '🧥', productCount: 24 },
    { id: '2', name: '상의', slug: 'top', icon: '👕', productCount: 56 },
    { id: '3', name: '하의', slug: 'bottom', icon: '👖', productCount: 38 },
    { id: '4', name: '가방', slug: 'bag', icon: '👜', productCount: 42 },
    { id: '5', name: '액세서리', slug: 'accessory', icon: '💍', productCount: 67 },
    { id: '6', name: '뷰티', slug: 'beauty', icon: '✨', productCount: 31 },
];

// ========================================
// Mock Reviews Data
// ========================================

export interface Review {
    id: string;
    productId: string;
    userId: string;
    userName: string;
    rating: number;
    content: string;
    images?: string[];
    helpful: number;
    createdAt: string;
    purchaseVerified: boolean;
    size?: string;
    height?: string;
    weight?: string;
}

export const mockReviews: Review[] = [
    {
        id: 'r1',
        productId: '1',
        userId: 'u1',
        userName: '김**',
        rating: 5,
        content: '정말 따뜻하고 품질이 좋아요! 캐시미어 100%라 그런지 촉감이 정말 부드럽습니다. 오버핏이라 레이어링하기도 좋고, 색상도 사진과 동일합니다. 강력 추천해요!',
        images: ['https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400'],
        helpful: 45,
        createdAt: '2024-12-20T10:30:00Z',
        purchaseVerified: true,
        size: 'M',
        height: '168cm',
        weight: '55kg',
    },
    {
        id: 'r2',
        productId: '1',
        userId: 'u2',
        userName: '이**',
        rating: 5,
        content: '선물용으로 구매했는데 너무 만족합니다. 포장도 고급스럽게 해주셔서 좋았어요. 배송도 빨랐습니다.',
        helpful: 23,
        createdAt: '2024-12-18T14:20:00Z',
        purchaseVerified: true,
        size: 'L',
    },
    {
        id: 'r3',
        productId: '1',
        userId: 'u3',
        userName: '박**',
        rating: 4,
        content: '디자인은 예쁜데 생각보다 좀 무거워요. 그래도 보온성은 최고입니다.',
        helpful: 12,
        createdAt: '2024-12-15T09:00:00Z',
        purchaseVerified: true,
        size: 'S',
        height: '160cm',
        weight: '48kg',
    },
    {
        id: 'r4',
        productId: '2',
        userId: 'u4',
        userName: '최**',
        rating: 5,
        content: '램스울이라 따뜻하면서도 가벼워요. 색감도 너무 예쁘고 핏도 좋습니다!',
        images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400'],
        helpful: 34,
        createdAt: '2024-12-22T16:45:00Z',
        purchaseVerified: true,
        size: 'M',
    },
    {
        id: 'r5',
        productId: '3',
        userId: 'u5',
        userName: '정**',
        rating: 5,
        content: '이탈리안 가죽 특유의 고급스러운 냄새가 나요. 스티칭도 깔끔하고 정말 만족합니다. 가격이 좀 있지만 그만한 가치가 있어요.',
        images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400'],
        helpful: 67,
        createdAt: '2024-12-10T11:00:00Z',
        purchaseVerified: true,
    },
];

// ========================================
// Size Guide Data
// ========================================

export interface SizeGuide {
    category: string;
    sizes: {
        name: string;
        chest?: string;
        shoulder?: string;
        length?: string;
        sleeve?: string;
        waist?: string;
        hip?: string;
        thigh?: string;
        inseam?: string;
    }[];
    modelInfo?: {
        height: string;
        weight: string;
        wearingSize: string;
    };
}

export const sizeGuides: Record<string, SizeGuide> = {
    '아우터': {
        category: '아우터',
        sizes: [
            { name: 'S', chest: '106', shoulder: '44', length: '108', sleeve: '60' },
            { name: 'M', chest: '110', shoulder: '46', length: '110', sleeve: '61' },
            { name: 'L', chest: '114', shoulder: '48', length: '112', sleeve: '62' },
            { name: 'XL', chest: '118', shoulder: '50', length: '114', sleeve: '63' },
        ],
        modelInfo: { height: '175cm', weight: '58kg', wearingSize: 'M' },
    },
    '상의': {
        category: '상의',
        sizes: [
            { name: 'S', chest: '96', shoulder: '40', length: '64', sleeve: '58' },
            { name: 'M', chest: '100', shoulder: '42', length: '66', sleeve: '59' },
            { name: 'L', chest: '104', shoulder: '44', length: '68', sleeve: '60' },
            { name: 'XL', chest: '108', shoulder: '46', length: '70', sleeve: '61' },
        ],
        modelInfo: { height: '170cm', weight: '52kg', wearingSize: 'S' },
    },
    '하의': {
        category: '하의',
        sizes: [
            { name: 'S', waist: '68', hip: '94', thigh: '56', length: '100', inseam: '72' },
            { name: 'M', waist: '72', hip: '98', thigh: '58', length: '101', inseam: '73' },
            { name: 'L', waist: '76', hip: '102', thigh: '60', length: '102', inseam: '74' },
            { name: 'XL', waist: '80', hip: '106', thigh: '62', length: '103', inseam: '75' },
        ],
        modelInfo: { height: '172cm', weight: '55kg', wearingSize: 'M' },
    },
};

// ========================================
// Shipping Info
// ========================================

export const shippingInfo = {
    standard: {
        name: '일반 배송',
        price: 3000,
        freeThreshold: 50000,
        estimatedDays: '2-3일',
        description: '평일 오후 2시 이전 주문 시 당일 발송',
    },
    express: {
        name: '빠른 배송',
        price: 5000,
        estimatedDays: '1-2일',
        description: '도서산간 지역 제외',
    },
    overnight: {
        name: '새벽 배송',
        price: 7000,
        estimatedDays: '다음날 오전 7시',
        description: '수도권 한정, 밤 10시 이전 주문',
        availableAreas: ['서울', '경기', '인천'],
    },
};

export const returnPolicy = {
    period: 14,
    conditions: [
        '상품 수령 후 14일 이내 교환/반품 가능',
        '단순 변심 시 왕복 배송비 고객 부담',
        '상품 하자 시 무료 교환/반품',
        '착용 흔적, 세탁, 수선 시 교환/반품 불가',
    ],
    process: [
        '마이페이지에서 교환/반품 신청',
        '수거 기사 방문 (1-2일 내)',
        '상품 검수 후 처리 (2-3일)',
        '환불 완료 (카드 3-5일, 현금 1-2일)',
    ],
};
