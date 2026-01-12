'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// ========================================
// Skeleton Component
// 로딩 시 반짝이는 스켈레톤 UI
// ========================================

interface SkeletonProps {
    className?: string;
    variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
    width?: string | number;
    height?: string | number;
    animation?: 'shimmer' | 'pulse' | 'none';
}

export function Skeleton({
    className,
    variant = 'rectangular',
    width,
    height,
    animation = 'shimmer',
}: SkeletonProps) {
    const variantStyles = {
        text: 'rounded h-4',
        circular: 'rounded-full',
        rectangular: 'rounded-none',
        rounded: 'rounded-xl',
    };

    const animationClass = animation === 'shimmer' ? 'skeleton' : animation === 'pulse' ? 'animate-pulse' : '';

    return (
        <div
            className={cn(
                'bg-background-tertiary',
                variantStyles[variant],
                animationClass,
                className
            )}
            style={{
                width: typeof width === 'number' ? `${width}px` : width,
                height: typeof height === 'number' ? `${height}px` : height,
            }}
        />
    );
}

// ========================================
// ProductCardSkeleton
// 상품 카드 로딩 스켈레톤
// ========================================

export function ProductCardSkeleton({ className }: { className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
                'rounded-2xl overflow-hidden bg-card border border-border',
                className
            )}
        >
            {/* 이미지 영역 */}
            <Skeleton variant="rectangular" className="aspect-square w-full" />

            {/* 정보 영역 */}
            <div className="p-4 space-y-3">
                {/* 카테고리 */}
                <Skeleton variant="text" className="w-16 h-3" />

                {/* 상품명 */}
                <div className="space-y-2">
                    <Skeleton variant="text" className="w-full h-4" />
                    <Skeleton variant="text" className="w-3/4 h-4" />
                </div>

                {/* 가격 */}
                <div className="flex items-center gap-2">
                    <Skeleton variant="text" className="w-12 h-5" />
                    <Skeleton variant="text" className="w-20 h-6" />
                </div>

                {/* 평점 */}
                <Skeleton variant="text" className="w-24 h-3" />
            </div>
        </motion.div>
    );
}

// ========================================
// BentoGridSkeleton
// 벤토 그리드 전체 로딩 스켈레톤
// ========================================

interface BentoGridSkeletonProps {
    count?: number;
    className?: string;
}

export function BentoGridSkeleton({ count = 8, className }: BentoGridSkeletonProps) {
    return (
        <div
            className={cn(
                'grid gap-4',
                'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
                className
            )}
        >
            {Array.from({ length: count }).map((_, index) => (
                <ProductCardSkeleton
                    key={index}
                    className={cn(
                        // 첫 번째 아이템은 Featured (2x2)
                        index === 0 && 'md:col-span-2 md:row-span-2'
                    )}
                />
            ))}
        </div>
    );
}

// ========================================
// CategorySkeleton
// 카테고리 로딩 스켈레톤
// ========================================

export function CategorySkeleton() {
    return (
        <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 6 }).map((_, index) => (
                <div
                    key={index}
                    className="flex flex-col items-center gap-2 p-4 min-w-[100px] rounded-2xl bg-card border border-border"
                >
                    <Skeleton variant="circular" className="w-12 h-12" />
                    <Skeleton variant="text" className="w-16 h-4" />
                    <Skeleton variant="text" className="w-10 h-3" />
                </div>
            ))}
        </div>
    );
}

// ========================================
// HeroSkeleton
// 히어로 섹션 로딩 스켈레톤
// ========================================

export function HeroSkeleton() {
    return (
        <div className="min-h-[60vh] md:min-h-[80vh] flex items-center justify-center px-6">
            <div className="text-center space-y-6 max-w-4xl mx-auto">
                <Skeleton variant="rounded" className="w-64 h-16 mx-auto" />
                <Skeleton variant="rounded" className="w-full max-w-xl h-6 mx-auto" />
                <div className="flex gap-4 justify-center">
                    <Skeleton variant="rounded" className="w-40 h-14" />
                    <Skeleton variant="rounded" className="w-32 h-14" />
                </div>
            </div>
        </div>
    );
}
