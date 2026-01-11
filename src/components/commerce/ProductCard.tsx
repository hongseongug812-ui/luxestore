'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Eye, Flame, Users } from 'lucide-react';
import type { Product } from '@/types';
import { cn, formatPrice, calculateDiscount } from '@/lib/utils';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';

// ========================================
// ProductCard Component
// 행동 경제학적 요소 적용:
// 1. 희소성 (Scarcity): 재고 < 5일 때 긴급 표시
// 2. 사회적 증거 (Social Proof): 실시간 시청자 수
// 3. 마이크로 인터랙션: 호버 시 이미지 전환/줌
// ========================================

interface ProductCardProps {
    product: Product;
    priority?: boolean;
    className?: string;
}

const badgeColors: Record<string, string> = {
    NEW: 'bg-blue-500',
    HOT: 'bg-red-500',
    SALE: 'bg-green-500',
    LIMITED: 'bg-purple-500',
};

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
    const { toggleItem, isInWishlist } = useWishlistStore();
    const { addItem, openCart } = useCartStore();

    const [isHovered, setIsHovered] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const isWished = isInWishlist(product.id);
    const discount = product.originalPrice
        ? calculateDiscount(product.originalPrice, product.price)
        : 0;

    // ========================================
    // 희소성 (Scarcity) - 재고 긴급 표시
    // ========================================
    const isLowStock = product.stock > 0 && product.stock <= 5;
    const isOutOfStock = product.stock === 0;

    // ========================================
    // 사회적 증거 (Social Proof) - 실시간 시청자 수
    // 실제로는 WebSocket이나 API에서 가져옴
    // ========================================
    const [viewerCount, setViewerCount] = useState(0);

    useEffect(() => {
        // 시뮬레이션: 50~300명 사이의 랜덤 시청자
        const baseViewers = Math.floor(Math.random() * 150) + 50;
        setViewerCount(baseViewers);

        // 실시간 업데이트 시뮬레이션 (±5명 변동)
        const interval = setInterval(() => {
            setViewerCount(prev => {
                const change = Math.floor(Math.random() * 11) - 5;
                return Math.max(10, prev + change);
            });
        }, 3000);

        return () => clearInterval(interval);
    }, [product.id]);

    // ========================================
    // 마이크로 인터랙션 - 호버 시 이미지 전환
    // ========================================
    useEffect(() => {
        if (isHovered && product.images.length > 1) {
            // 호버 시 두 번째 이미지로 전환
            const timer = setTimeout(() => setCurrentImageIndex(1), 200);
            return () => clearTimeout(timer);
        } else {
            setCurrentImageIndex(0);
        }
    }, [isHovered, product.images.length]);

    // 재고 상태 메시지
    const stockMessage = useMemo(() => {
        if (isOutOfStock) return { text: '품절', urgency: 'critical' };
        if (isLowStock) return { text: `${product.stock}개 남음`, urgency: 'high' };
        return null;
    }, [isOutOfStock, isLowStock, product.stock]);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isOutOfStock) return;
        addItem(product, 1);
        openCart();
    };

    const handleToggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleItem(product.id);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className={cn(
                'group relative rounded-2xl overflow-hidden',
                'bg-card border border-border',
                'hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5',
                'transition-shadow duration-300',
                isOutOfStock && 'opacity-70',
                className
            )}
        >
            <Link href={`/products/${product.id}`} className="block">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-background-tertiary">
                    {/* 이미지 전환 애니메이션 */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentImageIndex}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0"
                        >
                            <Image
                                src={product.images[currentImageIndex] || '/placeholder.jpg'}
                                alt={product.name}
                                fill
                                priority={priority}
                                className={cn(
                                    'object-cover transition-transform duration-700',
                                    isHovered && 'scale-110' // 호버 시 줌인
                                )}
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            />
                        </motion.div>
                    </AnimatePresence>

                    {/* 품절 오버레이 */}
                    {isOutOfStock && (
                        <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                            <span className="px-4 py-2 bg-foreground text-background font-bold rounded-lg">
                                SOLD OUT
                            </span>
                        </div>
                    )}

                    {/* Badge */}
                    {product.badge && !isOutOfStock && (
                        <span
                            className={cn(
                                'absolute top-3 left-3 px-2.5 py-1 text-xs font-bold text-white rounded-full',
                                badgeColors[product.badge]
                            )}
                        >
                            {product.badge}
                        </span>
                    )}

                    {/* Wishlist Button */}
                    <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={handleToggleWishlist}
                        className={cn(
                            'absolute top-3 right-3 p-2 rounded-full',
                            'bg-white/80 dark:bg-black/50 backdrop-blur-sm',
                            'opacity-0 group-hover:opacity-100 transition-opacity duration-200',
                            'hover:bg-white dark:hover:bg-black/70'
                        )}
                    >
                        <Heart
                            className={cn(
                                'w-5 h-5 transition-colors',
                                isWished ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'
                            )}
                        />
                    </motion.button>

                    {/* ========================================
              희소성 표시 (Scarcity Indicator)
              재고 5개 미만일 때 긴급 표시
          ======================================== */}
                    {isLowStock && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute top-3 left-3 mt-8"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.05, 1],
                                    opacity: [1, 0.8, 1]
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-red-500/90 backdrop-blur-sm rounded-full"
                            >
                                <Flame className="w-3.5 h-3.5 text-white" />
                                <span className="text-xs font-bold text-white">
                                    {product.stock}개 남음
                                </span>
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                                </span>
                            </motion.div>
                        </motion.div>
                    )}

                    {/* Quick Add Button */}
                    {!isOutOfStock && (
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{
                                opacity: isHovered ? 1 : 0,
                                y: isHovered ? 0 : 10
                            }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleAddToCart}
                            className={cn(
                                'absolute bottom-3 left-3 right-3',
                                'py-2.5 rounded-xl',
                                'bg-primary text-background font-semibold text-sm',
                                'opacity-100 md:opacity-0 md:group-hover:opacity-100',
                                'transition-opacity duration-200',
                                'shadow-lg shadow-primary/30'
                            )}
                        >
                            장바구니 담기
                        </motion.button>
                    )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                    {/* Category */}
                    <p className="text-xs text-foreground-muted mb-1">{product.category}</p>

                    {/* Name */}
                    <h3 className="font-medium text-foreground line-clamp-2 mb-2 min-h-[2.5rem]">
                        {product.name}
                    </h3>

                    {/* Price */}
                    <div className="flex items-center gap-2 flex-wrap">
                        {discount > 0 && (
                            <span className="text-sm font-bold text-red-500">{discount}%</span>
                        )}
                        <span className="text-lg font-bold text-foreground">
                            {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                            <span className="text-sm text-foreground-muted line-through">
                                {formatPrice(product.originalPrice)}
                            </span>
                        )}
                    </div>

                    {/* Rating & Reviews */}
                    <div className="flex items-center gap-1 mt-2 text-sm text-foreground-muted">
                        <span className="text-yellow-500">★</span>
                        <span>{product.rating.toFixed(1)}</span>
                        <span>·</span>
                        <span>리뷰 {product.reviewCount.toLocaleString()}</span>
                    </div>

                    {/* ========================================
              사회적 증거 (Social Proof)
              실시간 시청자 수 표시
          ======================================== */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-3 pt-3 border-t border-border"
                    >
                        <div className="flex items-center justify-between">
                            {/* 실시간 시청자 수 */}
                            <motion.div
                                key={viewerCount}
                                initial={{ scale: 0.95 }}
                                animate={{ scale: 1 }}
                                className="flex items-center gap-1.5"
                            >
                                <div className="relative">
                                    <Eye className="w-4 h-4 text-primary" />
                                    {/* 실시간 펄스 */}
                                    <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                    </span>
                                </div>
                                <span className="text-xs font-medium text-foreground-muted">
                                    현재 <span className="text-primary font-bold">{viewerCount}명</span>이 보는 중
                                </span>
                            </motion.div>

                            {/* 재고 경고 (희소성) */}
                            {stockMessage && (
                                <motion.span
                                    animate={{
                                        opacity: stockMessage.urgency === 'high' ? [1, 0.6, 1] : 1
                                    }}
                                    transition={{
                                        duration: 1,
                                        repeat: stockMessage.urgency === 'high' ? Infinity : 0
                                    }}
                                    className={cn(
                                        'text-xs font-bold',
                                        stockMessage.urgency === 'critical' && 'text-foreground-muted',
                                        stockMessage.urgency === 'high' && 'text-red-500'
                                    )}
                                >
                                    🔥 {stockMessage.text}
                                </motion.span>
                            )}
                        </div>
                    </motion.div>
                </div>
            </Link>
        </motion.div>
    );
}

// ========================================
// LiveViewerBadge Component
// 별도로 사용할 수 있는 실시간 시청자 뱃지
// ========================================

interface LiveViewerBadgeProps {
    count: number;
    className?: string;
}

export function LiveViewerBadge({ count, className }: LiveViewerBadgeProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
                'inline-flex items-center gap-2 px-3 py-1.5',
                'bg-card border border-border rounded-full',
                'text-sm',
                className
            )}
        >
            <div className="relative">
                <Users className="w-4 h-4 text-primary" />
                <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
            </div>
            <span className="text-foreground-muted">
                <span className="font-bold text-primary">{count}</span>명이 보는 중
            </span>
        </motion.div>
    );
}
