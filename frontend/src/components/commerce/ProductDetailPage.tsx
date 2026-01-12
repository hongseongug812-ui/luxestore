'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
    Heart, ShoppingBag, Share2, ChevronLeft, Star,
    Check, Truck, Shield, RotateCcw, Plus, Minus,
    Eye, Flame
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn, formatPrice, calculateDiscount } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useRecentlyViewedStore } from '@/store/recommendationStore';
import { ReviewSection } from '@/components/commerce/ReviewSection';
import { SizeGuideTrigger } from '@/components/commerce/SizeGuide';
import { ShippingInfoSection, RestockNotification } from '@/components/commerce/ShippingInfo';
import type { Product, ProductOption } from '@/types';

// Dynamic import to avoid SSR issues with Three.js
const Product3DViewerDemo = dynamic(
    () => import('@/components/3d/Product3DViewer').then(mod => ({ default: mod.Product3DViewerDemo })),
    {
        ssr: false,
        loading: () => (
            <div className="w-full aspect-square bg-background-tertiary rounded-3xl flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-foreground-muted">3D 뷰어 로딩중...</p>
                </div>
            </div>
        )
    }
);

// ========================================
// ProductDetailPage Component
// 몰입형 상세 페이지 + 3D 뷰어 + 스크롤 애니메이션
// ========================================

interface ProductDetailPageProps {
    product: Product;
}

// 옵션 타입 정의 (넛지 전략용)
interface OptionItem {
    value: string;
    label: string;
    isBest?: boolean; // BEST 태그
    stock?: number;
    priceModifier?: number;
}

// 사이즈 옵션 (M이 BEST)
const sizeOptions: OptionItem[] = [
    { value: 'S', label: 'S (85-90)', stock: 15 },
    { value: 'M', label: 'M (90-95)', isBest: true, stock: 8 }, // BEST
    { value: 'L', label: 'L (95-100)', stock: 23 },
    { value: 'XL', label: 'XL (100-105)', stock: 12 },
];

// 색상 옵션 (블랙이 BEST)
const colorOptions: OptionItem[] = [
    { value: '블랙', label: '블랙', isBest: true }, // BEST
    { value: '화이트', label: '화이트' },
    { value: '베이지', label: '베이지' },
    { value: '네이비', label: '네이비' },
];

export function ProductDetailPage({ product }: ProductDetailPageProps) {
    const { addItem, openCart } = useCartStore();
    const { toggleItem, isInWishlist } = useWishlistStore();
    const { addItem: addRecentlyViewed } = useRecentlyViewedStore();

    // 넛지 전략: BEST 옵션을 기본값으로 설정
    const [selectedSize, setSelectedSize] = useState<string>(
        sizeOptions.find(o => o.isBest)?.value || sizeOptions[0].value
    );
    const [selectedColor, setSelectedColor] = useState<string>(
        colorOptions.find(o => o.isBest)?.value || colorOptions[0].value
    );
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const [show3DViewer, setShow3DViewer] = useState(false);

    // 실시간 시청자 수 (사회적 증거)
    const [viewerCount, setViewerCount] = useState(0);

    // 최근 본 상품에 추가
    useEffect(() => {
        addRecentlyViewed(product);
    }, [product, addRecentlyViewed]);

    useEffect(() => {
        setViewerCount(Math.floor(Math.random() * 200) + 50);
        const interval = setInterval(() => {
            setViewerCount(prev => Math.max(30, prev + Math.floor(Math.random() * 11) - 5));
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const isWished = isInWishlist(product.id);
    const discount = product.originalPrice
        ? calculateDiscount(product.originalPrice, product.price)
        : 0;
    const isLowStock = product.stock > 0 && product.stock <= 5;

    // 스크롤 애니메이션
    const { scrollY } = useScroll();
    const headerOpacity = useTransform(scrollY, [0, 100], [0, 1]);

    // 장바구니 추가
    const handleAddToCart = () => {
        const options: ProductOption[] = [
            { type: 'size', name: '사이즈', value: selectedSize },
            { type: 'color', name: '색상', value: selectedColor },
        ];
        addItem(product, quantity, options);
        openCart();
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Sticky Header */}
            <motion.header
                style={{ opacity: headerOpacity }}
                className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border"
            >
                <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
                    <Link href="/" className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors">
                        <ChevronLeft className="w-6 h-6" />
                    </Link>
                    <h1 className="text-sm font-medium truncate max-w-[200px]">{product.name}</h1>
                    <div className="flex items-center gap-2">
                        <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                            <Share2 className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => toggleItem(product.id)}
                            className="p-2 rounded-lg hover:bg-muted transition-colors"
                        >
                            <Heart className={cn('w-5 h-5', isWished && 'fill-red-500 text-red-500')} />
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto">
                <div className="lg:grid lg:grid-cols-2 lg:gap-12">

                    {/* Left: Image Gallery / 3D Viewer */}
                    <div className="lg:sticky lg:top-20 lg:self-start">
                        {/* Image / 3D Toggle */}
                        <div className="p-4">
                            <div className="flex gap-2 mb-4">
                                <button
                                    onClick={() => setShow3DViewer(false)}
                                    className={cn(
                                        'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                                        !show3DViewer
                                            ? 'bg-primary text-background'
                                            : 'bg-muted text-foreground hover:bg-muted/80'
                                    )}
                                >
                                    📷 이미지
                                </button>
                                <button
                                    onClick={() => setShow3DViewer(true)}
                                    className={cn(
                                        'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                                        show3DViewer
                                            ? 'bg-primary text-background'
                                            : 'bg-muted text-foreground hover:bg-muted/80'
                                    )}
                                >
                                    🎮 3D 뷰어
                                </button>
                            </div>

                            {show3DViewer ? (
                                <Product3DViewerDemo />
                            ) : (
                                <>
                                    {/* Main Image */}
                                    <div className="relative aspect-square rounded-3xl overflow-hidden bg-muted">
                                        <Image
                                            src={product.images[activeImage] || '/placeholder.jpg'}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                            priority
                                        />
                                        {product.badge && (
                                            <span className="absolute top-4 left-4 px-3 py-1.5 bg-primary text-background text-sm font-bold rounded-full">
                                                {product.badge}
                                            </span>
                                        )}
                                    </div>

                                    {/* Thumbnail Gallery */}
                                    <div className="flex gap-2 mt-4 overflow-x-auto scrollbar-hide">
                                        {product.images.map((img, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => setActiveImage(idx)}
                                                className={cn(
                                                    'relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-colors',
                                                    activeImage === idx ? 'border-primary' : 'border-transparent'
                                                )}
                                            >
                                                <Image src={img || '/placeholder.jpg'} alt="" fill className="object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Right: Product Info */}
                    <div className="p-4 lg:py-8">
                        {/* Category & Social Proof */}
                        <FadeInSection>
                            <div className="flex items-center justify-between mb-2">
                                <p className="text-sm text-foreground-muted">{product.category}</p>
                                <div className="flex items-center gap-1.5 text-sm">
                                    <Eye className="w-4 h-4 text-primary" />
                                    <span className="text-foreground-muted">
                                        <span className="font-bold text-primary">{viewerCount}명</span> 보는 중
                                    </span>
                                </div>
                            </div>
                        </FadeInSection>

                        {/* Title */}
                        <FadeInSection delay={0.1}>
                            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                                {product.name}
                            </h1>
                        </FadeInSection>

                        {/* Rating */}
                        <FadeInSection delay={0.15}>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={cn(
                                                'w-5 h-5',
                                                i < Math.floor(product.rating)
                                                    ? 'fill-yellow-400 text-yellow-400'
                                                    : 'text-gray-300'
                                            )}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
                                <span className="text-sm text-foreground-muted">
                                    ({product.reviewCount.toLocaleString()}개 리뷰)
                                </span>
                            </div>
                        </FadeInSection>

                        {/* Price */}
                        <FadeInSection delay={0.2}>
                            <div className="flex items-center gap-3 mb-6">
                                {discount > 0 && (
                                    <span className="text-xl font-bold text-red-500">{discount}%</span>
                                )}
                                <span className="text-3xl font-bold text-foreground">
                                    {formatPrice(product.price)}
                                </span>
                                {product.originalPrice && (
                                    <span className="text-lg text-foreground-muted line-through">
                                        {formatPrice(product.originalPrice)}
                                    </span>
                                )}
                            </div>
                        </FadeInSection>

                        {/* Stock Warning */}
                        {isLowStock && (
                            <FadeInSection delay={0.25}>
                                <motion.div
                                    animate={{ opacity: [1, 0.7, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl mb-6"
                                >
                                    <Flame className="w-5 h-5 text-red-500" />
                                    <span className="text-sm font-medium text-red-600 dark:text-red-400">
                                        품절 임박! {product.stock}개 남았습니다
                                    </span>
                                </motion.div>
                            </FadeInSection>
                        )}

                        {/* Size Options (넛지: BEST 표시) */}
                        <FadeInSection delay={0.3}>
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <p className="text-sm font-medium text-foreground">
                                        사이즈 <span className="text-foreground-muted font-normal">선택</span>
                                    </p>
                                    <SizeGuideTrigger category={product.category} />
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {sizeOptions.map((size) => (
                                        <button
                                            key={size.value}
                                            onClick={() => setSelectedSize(size.value)}
                                            className={cn(
                                                'relative px-5 py-3 rounded-xl border-2 font-medium transition-all',
                                                selectedSize === size.value
                                                    ? 'border-primary bg-primary/10 text-primary'
                                                    : 'border-border hover:border-primary/50'
                                            )}
                                        >
                                            {size.label}
                                            {size.isBest && (
                                                <span className="absolute -top-2 -right-2 px-1.5 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded">
                                                    BEST
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </FadeInSection>

                        {/* Color Options (넛지: BEST 표시) */}
                        <FadeInSection delay={0.35}>
                            <div className="mb-6">
                                <p className="text-sm font-medium text-foreground mb-3">
                                    색상 <span className="text-foreground-muted font-normal">선택</span>
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {colorOptions.map((color) => (
                                        <button
                                            key={color.value}
                                            onClick={() => setSelectedColor(color.value)}
                                            className={cn(
                                                'relative px-5 py-3 rounded-xl border-2 font-medium transition-all',
                                                selectedColor === color.value
                                                    ? 'border-primary bg-primary/10 text-primary'
                                                    : 'border-border hover:border-primary/50'
                                            )}
                                        >
                                            {color.label}
                                            {selectedColor === color.value && (
                                                <Check className="inline-block w-4 h-4 ml-2" />
                                            )}
                                            {color.isBest && (
                                                <span className="absolute -top-2 -right-2 px-1.5 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded">
                                                    BEST
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </FadeInSection>

                        {/* Quantity */}
                        <FadeInSection delay={0.4}>
                            <div className="mb-8">
                                <p className="text-sm font-medium text-foreground mb-3">수량</p>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center border-2 border-border rounded-xl">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="p-3 hover:bg-muted transition-colors"
                                        >
                                            <Minus className="w-5 h-5" />
                                        </button>
                                        <span className="px-6 text-lg font-bold">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                            className="p-3 hover:bg-muted transition-colors"
                                        >
                                            <Plus className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <span className="text-sm text-foreground-muted">
                                        재고 {product.stock}개
                                    </span>
                                </div>
                            </div>
                        </FadeInSection>

                        {/* Total Price */}
                        <FadeInSection delay={0.45}>
                            <div className="flex items-center justify-between p-4 bg-muted rounded-2xl mb-6">
                                <span className="text-foreground-muted">총 결제금액</span>
                                <span className="text-2xl font-bold text-primary">
                                    {formatPrice(product.price * quantity)}
                                </span>
                            </div>
                        </FadeInSection>

                        {/* Action Buttons */}
                        <FadeInSection delay={0.5}>
                            <div className="flex gap-3 mb-8">
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    onClick={() => toggleItem(product.id)}
                                    className="px-6"
                                >
                                    <Heart className={cn('w-5 h-5', isWished && 'fill-red-500 text-red-500')} />
                                </Button>
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    onClick={handleAddToCart}
                                    className="flex-1"
                                    leftIcon={<ShoppingBag className="w-5 h-5" />}
                                >
                                    장바구니
                                </Button>
                                <Button
                                    variant="primary"
                                    size="lg"
                                    onClick={handleAddToCart}
                                    className="flex-1"
                                >
                                    바로 구매
                                </Button>
                            </div>
                        </FadeInSection>

                        {/* Benefits */}
                        <FadeInSection delay={0.55}>
                            <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-2xl">
                                <div className="flex flex-col items-center text-center">
                                    <Truck className="w-6 h-6 text-primary mb-2" />
                                    <span className="text-xs font-medium">무료 배송</span>
                                </div>
                                <div className="flex flex-col items-center text-center">
                                    <RotateCcw className="w-6 h-6 text-primary mb-2" />
                                    <span className="text-xs font-medium">7일 무료반품</span>
                                </div>
                                <div className="flex flex-col items-center text-center">
                                    <Shield className="w-6 h-6 text-primary mb-2" />
                                    <span className="text-xs font-medium">정품 보장</span>
                                </div>
                            </div>
                        </FadeInSection>

                        {/* Description */}
                        <FadeInSection delay={0.6}>
                            <div className="mt-8 pt-8 border-t border-border">
                                <h2 className="text-lg font-bold mb-4">상품 설명</h2>
                                <p className="text-foreground-muted leading-relaxed">
                                    {product.description}
                                </p>
                            </div>
                        </FadeInSection>

                        {/* Shipping Info Section */}
                        <FadeInSection delay={0.65}>
                            <div className="mt-8">
                                <h2 className="text-lg font-bold mb-4">배송 안내</h2>
                                <ShippingInfoSection
                                    productPrice={product.price}
                                    stock={product.stock}
                                />
                            </div>
                        </FadeInSection>

                        {/* Restock Notification (품절 시) */}
                        {product.stock === 0 && (
                            <FadeInSection delay={0.7}>
                                <div className="mt-6">
                                    <RestockNotification
                                        productId={product.id}
                                        productName={product.name}
                                    />
                                </div>
                            </FadeInSection>
                        )}

                        {/* Review Section */}
                        <FadeInSection delay={0.75}>
                            <ReviewSection
                                productId={product.id}
                                rating={product.rating}
                                reviewCount={product.reviewCount}
                            />
                        </FadeInSection>
                    </div>
                </div>
            </main>
        </div>
    );
}

// ========================================
// FadeInSection Component
// 스크롤 시 페이드인 애니메이션
// ========================================

interface FadeInSectionProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

function FadeInSection({ children, delay = 0, className }: FadeInSectionProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
                duration: 0.5,
                delay,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
