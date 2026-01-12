'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, Grid3X3, LayoutList } from 'lucide-react';
import { ProductCard } from '@/components/commerce/ProductCard';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

// ========================================
// Products List Page - MongoDB 연동
// 전체 상품 목록 + 필터 + 정렬
// ========================================

// Category 타입 정의
interface Category {
    id: string;
    name: string;
    slug: string;
    icon: string;
    productCount: number;
}

type SortOption = 'latest' | 'price-low' | 'price-high' | 'rating' | 'best';
type ViewMode = 'grid' | 'list';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: 'latest', label: '최신순' },
    { value: 'best', label: '인기순' },
    { value: 'price-low', label: '낮은 가격순' },
    { value: 'price-high', label: '높은 가격순' },
    { value: 'rating', label: '평점순' },
];

export default function ProductsPage() {
    const searchParams = useSearchParams();

    // URL params
    const categoryParam = searchParams.get('category');
    const sortParam = (searchParams.get('sort') as SortOption) || 'latest';
    const queryParam = searchParams.get('q') || '';

    // Data State
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    // Filter State
    const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
    const [sortBy, setSortBy] = useState<SortOption>(sortParam);
    const [viewMode, setViewMode] = useState<ViewMode>('grid');
    const [showFilters, setShowFilters] = useState(false);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);

    // Fetch data from Backend API
    useEffect(() => {
        async function fetchData() {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    fetch(`${API_URL}/api/products`),
                    fetch(`${API_URL}/api/categories`),
                ]);

                if (productsRes.ok) {
                    const productsData = await productsRes.json();
                    if (productsData.success && productsData.data?.products) {
                        setProducts(productsData.data.products);
                    }
                }

                if (categoriesRes.ok) {
                    const categoriesData = await categoriesRes.json();
                    if (categoriesData.success && categoriesData.data) {
                        setCategories(categoriesData.data);
                    }
                }
            } catch (error) {
                console.error('Failed to fetch data:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    // 필터링 및 정렬된 상품
    const filteredProducts = useMemo(() => {
        let filtered = [...products];

        // 검색어 필터
        if (queryParam) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(queryParam.toLowerCase()) ||
                p.category.toLowerCase().includes(queryParam.toLowerCase())
            );
        }

        // 카테고리 필터
        if (selectedCategory && selectedCategory !== 'all') {
            if (selectedCategory === 'new') {
                filtered = filtered.filter(p => p.badge === 'NEW');
            } else if (selectedCategory === 'best') {
                filtered = filtered.filter(p => p.rating >= 4.5);
            } else if (selectedCategory === 'sale') {
                filtered = filtered.filter(p => p.badge === 'SALE' || p.badge === 'LIMITED');
            } else {
                // slug -> 한글 카테고리명 변환
                const categoryInfo = categories.find(c => c.slug === selectedCategory);
                const categoryName = categoryInfo?.name || selectedCategory;
                filtered = filtered.filter(p =>
                    p.category === categoryName
                );
            }
        }

        // 가격 필터
        filtered = filtered.filter(p =>
            p.price >= priceRange[0] && p.price <= priceRange[1]
        );

        // 정렬
        switch (sortBy) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'best':
                filtered.sort((a, b) => b.reviewCount - a.reviewCount);
                break;
            case 'latest':
            default:
                // 기본 순서 유지
                break;
        }

        return filtered;
    }, [products, categories, selectedCategory, sortBy, priceRange, queryParam]);

    // 카테고리 타이틀 조회
    function getCategoryTitle(category: string): string {
        switch (category) {
            case 'new': return '신상품';
            case 'best': return '베스트';
            case 'sale': return '세일';
            default: return categories.find(c => c.slug === category)?.name || '전체 상품';
        }
    }

    // 로딩 상태
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-foreground-muted">상품을 불러오는 중...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pb-20 md:pb-8">
            {/* Header */}
            <div className="sticky top-0 md:top-16 z-30 bg-background/95 backdrop-blur-lg border-b border-border">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    {/* Title & Count */}
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h1 className="text-2xl font-bold">
                                {queryParam ? `"${queryParam}" 검색 결과` :
                                    selectedCategory ? getCategoryTitle(selectedCategory) : '전체 상품'}
                            </h1>
                            <p className="text-sm text-foreground-muted mt-1">
                                총 {filteredProducts.length}개 상품
                            </p>
                        </div>

                        {/* View Mode Toggle (Desktop) */}
                        <div className="hidden md:flex items-center gap-2 bg-muted rounded-lg p-1">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={cn(
                                    'p-2 rounded-md transition-colors',
                                    viewMode === 'grid' ? 'bg-background shadow-sm' : 'hover:bg-background/50'
                                )}
                            >
                                <Grid3X3 className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={cn(
                                    'p-2 rounded-md transition-colors',
                                    viewMode === 'list' ? 'bg-background shadow-sm' : 'hover:bg-background/50'
                                )}
                            >
                                <LayoutList className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Filters Bar */}
                    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {/* Filter Toggle */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={cn(
                                'flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-colors',
                                showFilters
                                    ? 'border-primary bg-primary/10 text-primary'
                                    : 'border-border hover:border-primary/50'
                            )}
                        >
                            <SlidersHorizontal className="w-4 h-4" />
                            필터
                        </button>

                        {/* Category Pills */}
                        <div className="flex items-center gap-2">
                            <CategoryPill
                                active={!selectedCategory}
                                onClick={() => setSelectedCategory(null)}
                            >
                                전체
                            </CategoryPill>
                            {categories.slice(0, 5).map(cat => (
                                <CategoryPill
                                    key={cat.id}
                                    active={selectedCategory === cat.slug}
                                    onClick={() => setSelectedCategory(cat.slug)}
                                >
                                    {cat.icon} {cat.name}
                                </CategoryPill>
                            ))}
                        </div>

                        {/* Sort Dropdown */}
                        <div className="ml-auto">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as SortOption)}
                                className="px-3 py-2 bg-muted border-0 rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary outline-none"
                            >
                                {SORT_OPTIONS.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter Panel */}
            <AnimatePresence>
                {showFilters && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-b border-border overflow-hidden"
                    >
                        <div className="max-w-7xl mx-auto px-4 py-4">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {/* Price Range */}
                                <div>
                                    <label className="text-sm font-medium mb-2 block">가격대</label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            placeholder="최소"
                                            value={priceRange[0] || ''}
                                            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                            className="w-full px-3 py-2 bg-muted rounded-lg text-sm"
                                        />
                                        <span className="text-foreground-muted">~</span>
                                        <input
                                            type="number"
                                            placeholder="최대"
                                            value={priceRange[1] === 1000000 ? '' : priceRange[1]}
                                            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value) || 1000000])}
                                            className="w-full px-3 py-2 bg-muted rounded-lg text-sm"
                                        />
                                    </div>
                                </div>

                                {/* Quick Filters */}
                                <div>
                                    <label className="text-sm font-medium mb-2 block">빠른 필터</label>
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            onClick={() => setSelectedCategory('sale')}
                                            className="px-3 py-1.5 bg-red-500/10 text-red-500 rounded-full text-sm"
                                        >
                                            세일
                                        </button>
                                        <button
                                            onClick={() => setSelectedCategory('new')}
                                            className="px-3 py-1.5 bg-blue-500/10 text-blue-500 rounded-full text-sm"
                                        >
                                            신상품
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Reset */}
                            <button
                                onClick={() => {
                                    setSelectedCategory(null);
                                    setPriceRange([0, 1000000]);
                                    setSortBy('latest');
                                }}
                                className="mt-4 text-sm text-foreground-muted hover:text-primary"
                            >
                                필터 초기화
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Products Grid */}
            <div className="max-w-7xl mx-auto px-4 py-6">
                {filteredProducts.length === 0 ? (
                    <div className="py-20 text-center">
                        <p className="text-lg text-foreground-muted">검색 결과가 없습니다</p>
                        <Button
                            variant="outline"
                            className="mt-4"
                            onClick={() => {
                                setSelectedCategory(null);
                                setPriceRange([0, 1000000]);
                            }}
                        >
                            필터 초기화
                        </Button>
                    </div>
                ) : (
                    <motion.div
                        layout
                        className={cn(
                            'grid gap-4',
                            viewMode === 'grid'
                                ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                                : 'grid-cols-1'
                        )}
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredProducts.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

// ========================================
// Helper Components
// ========================================

function CategoryPill({
    children,
    active,
    onClick
}: {
    children: React.ReactNode;
    active: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={cn(
                'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                active
                    ? 'bg-primary text-background'
                    : 'bg-muted hover:bg-muted/80'
            )}
        >
            {children}
        </button>
    );
}
