'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/commerce/ProductCard';
import { Button } from '@/components/ui/Button';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { mockProducts } from '@/lib/mockData';

// ========================================
// Wishlist Page
// ========================================

export default function WishlistPage() {
    const { items: wishlistItems, removeItem, clearWishlist } = useWishlistStore();
    const { addItem: addToCart, openCart } = useCartStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // productId로 실제 Product 객체 조회
    const products = useMemo(() => {
        return wishlistItems
            .map(item => mockProducts.find(p => p.id === item.productId))
            .filter(Boolean) as typeof mockProducts;
    }, [wishlistItems]);

    // SSR 방지
    if (!mounted) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse text-foreground-muted">로딩 중...</div>
            </div>
        );
    }

    const handleAddAllToCart = () => {
        products.forEach(product => {
            addToCart(product, 1);
        });
        openCart();
    };

    return (
        <div className="min-h-screen bg-background pb-20 md:pb-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 py-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                            찜한 상품
                        </h1>
                        <p className="text-foreground-muted mt-1">
                            {products.length}개의 상품
                        </p>
                    </div>

                    {products.length > 0 && (
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={clearWishlist}>
                                <Trash2 className="w-4 h-4 mr-1" />
                                전체 삭제
                            </Button>
                            <Button size="sm" onClick={handleAddAllToCart}>
                                <ShoppingBag className="w-4 h-4 mr-1" />
                                전체 장바구니 담기
                            </Button>
                        </div>
                    )}
                </div>

                {/* Empty State */}
                {products.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="py-20 text-center"
                    >
                        <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                        <h2 className="text-xl font-bold mb-2">찜한 상품이 없습니다</h2>
                        <p className="text-foreground-muted mb-6">
                            마음에 드는 상품을 찜해보세요!
                        </p>
                        <Link href="/products">
                            <Button>
                                쇼핑하러 가기
                                <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                        </Link>
                    </motion.div>
                ) : (
                    <>
                        {/* Products Grid */}
                        <motion.div
                            layout
                            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                        >
                            <AnimatePresence mode="popLayout">
                                {products.map((product, index) => (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="relative"
                                    >
                                        <ProductCard product={product} />
                                        {/* Quick Remove Button */}
                                        <button
                                            onClick={() => removeItem(product.id)}
                                            className="absolute top-2 left-2 z-10 p-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors"
                                            aria-label="찜 목록에서 제거"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>

                        {/* Bottom CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-8 p-6 bg-card border border-border rounded-2xl"
                        >
                            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                                <div>
                                    <p className="font-bold">마음에 드는 상품을 발견하셨나요?</p>
                                    <p className="text-sm text-foreground-muted">
                                        장바구니에 담고 결제를 진행해보세요!
                                    </p>
                                </div>
                                <Button onClick={handleAddAllToCart}>
                                    전체 장바구니 담기
                                    <ShoppingBag className="w-4 h-4 ml-1" />
                                </Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </div>
        </div>
    );
}
