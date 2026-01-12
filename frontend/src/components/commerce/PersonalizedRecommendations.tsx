'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, ChevronRight, Clock, TrendingUp } from 'lucide-react';
import { ProductCard } from '@/components/commerce/ProductCard';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { Section } from '@/components/layout/BentoGrid';
import { useRecentlyViewedStore, useUserPreferencesStore } from '@/store/recommendationStore';
import { mockProducts } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

// ========================================
// PersonalizedRecommendations Component
// 초개인화 추천 시스템 프론트엔드
// ========================================

interface PersonalizedRecommendationsProps {
    className?: string;
}

export function PersonalizedRecommendations({ className }: PersonalizedRecommendationsProps) {
    const { items: recentItems, getRecentCategories } = useRecentlyViewedStore();
    const { userName, preferences } = useUserPreferencesStore();
    const [isLoading, setIsLoading] = useState(true);
    const [recommendations, setRecommendations] = useState<Product[]>([]);

    // Mock AI 추천 로직 (실제로는 백엔드 API 호출)
    useEffect(() => {
        const fetchRecommendations = async () => {
            setIsLoading(true);

            // 시뮬레이션: API 호출 딜레이
            await new Promise(resolve => setTimeout(resolve, 800));

            const recentCategories = getRecentCategories();
            const recentProductIds = recentItems.map(item => item.productId);

            // 추천 로직:
            // 1. 최근 본 카테고리의 상품 우선
            // 2. 이미 본 상품 제외
            // 3. 높은 평점순
            let recommended = mockProducts
                .filter(product => !recentProductIds.includes(product.id))
                .sort((a, b) => {
                    // 선호 카테고리 가중치
                    const aWeight = recentCategories.indexOf(a.category);
                    const bWeight = recentCategories.indexOf(b.category);
                    const aCategoryScore = aWeight === -1 ? 100 : aWeight;
                    const bCategoryScore = bWeight === -1 ? 100 : bWeight;

                    if (aCategoryScore !== bCategoryScore) {
                        return aCategoryScore - bCategoryScore;
                    }

                    // 평점순
                    return b.rating - a.rating;
                })
                .slice(0, 8);

            // 최근 본 게 없으면 인기 상품
            if (recentItems.length === 0) {
                recommended = mockProducts
                    .sort((a, b) => b.rating - a.rating)
                    .slice(0, 8);
            }

            setRecommendations(recommended);
            setIsLoading(false);
        };

        fetchRecommendations();
    }, [recentItems, getRecentCategories]);

    // 최근 본 상품이 없으면 다른 메시지
    const sectionTitle = recentItems.length > 0
        ? `${userName}님을 위한 취향 저격 아이템`
        : '오늘의 추천 아이템';

    const sectionSubtitle = recentItems.length > 0
        ? `최근 관심사를 분석해 엄선했어요 ✨`
        : 'LUXE가 추천하는 인기 상품이에요';

    return (
        <Section
            title={sectionTitle}
            subtitle={sectionSubtitle}
            className={cn('bg-gradient-to-b from-background to-background-secondary/30', className)}
            action={
                <Link href="/products">
                    <Button variant="ghost" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
                        더보기
                    </Button>
                </Link>
            }
        >
            {/* AI 추천 뱃지 */}
            <div className="flex items-center gap-2 mb-6">
                <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="p-2 rounded-full bg-primary/10"
                >
                    <Sparkles className="w-4 h-4 text-primary" />
                </motion.div>
                <span className="text-sm text-foreground-muted">
                    AI가 분석한 맞춤 추천
                </span>
            </div>

            {/* 추천 상품 그리드 */}
            {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <RecommendationSkeleton key={i} />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {recommendations.slice(0, 4).map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </div>
            )}
        </Section>
    );
}

// ========================================
// RecentlyViewedSection Component
// 최근 본 상품 섹션
// ========================================

export function RecentlyViewedSection({ className }: { className?: string }) {
    const { items } = useRecentlyViewedStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // 최근 본 상품을 mock 데이터에서 찾기
    const recentProducts = useMemo(() => {
        if (!mounted) return [];
        return items
            .slice(0, 8)
            .map(item => mockProducts.find(p => p.id === item.productId))
            .filter(Boolean) as Product[];
    }, [items, mounted]);

    if (!mounted || recentProducts.length === 0) {
        return null;
    }

    return (
        <Section
            title="최근 본 상품"
            subtitle="다시 한번 확인해보세요"
            className={className}
            action={
                <div className="flex items-center gap-1 text-sm text-foreground-muted">
                    <Clock className="w-4 h-4" />
                    <span>최근 {items.length}개</span>
                </div>
            }
        >
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
                {recentProducts.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex-shrink-0 w-[160px] md:w-[200px]"
                    >
                        <ProductCard product={product} />
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}

// ========================================
// TrendingSection Component
// 실시간 트렌딩 섹션
// ========================================

export function TrendingSection({ className }: { className?: string }) {
    const [isLoading, setIsLoading] = useState(true);
    const [trending, setTrending] = useState<Product[]>([]);

    useEffect(() => {
        // Mock 트렌딩 데이터
        setTimeout(() => {
            const trendingProducts = mockProducts
                .filter(p => p.badge === 'HOT' || p.reviewCount > 500)
                .slice(0, 4);
            setTrending(trendingProducts);
            setIsLoading(false);
        }, 600);
    }, []);

    return (
        <Section
            title="🔥 실시간 인기 급상승"
            subtitle="지금 가장 많이 찾는 아이템"
            className={className}
            action={
                <div className="flex items-center gap-1 text-sm text-red-500">
                    <TrendingUp className="w-4 h-4" />
                    <span>LIVE</span>
                </div>
            }
        >
            {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <RecommendationSkeleton key={i} />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {trending.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </div>
            )}
        </Section>
    );
}

// ========================================
// Skeleton Component for Recommendations
// ========================================

function RecommendationSkeleton() {
    return (
        <div className="rounded-2xl overflow-hidden bg-card border border-border">
            <Skeleton className="aspect-square w-full" />
            <div className="p-4 space-y-3">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <div className="flex gap-2">
                    <Skeleton className="h-5 w-12" />
                    <Skeleton className="h-5 w-20" />
                </div>
            </div>
        </div>
    );
}
