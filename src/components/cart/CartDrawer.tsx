'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/Button';
import { FreeShippingBar } from '@/components/cart/FreeShippingBar';
import { cn, formatPrice } from '@/lib/utils';
import { mockProducts } from '@/lib/mockData';
import type { Product } from '@/types';

// ========================================
// CartDrawer Component (Enhanced)
// 무료 배송 게이지 + 크로스셀링 + 스티키 푸터
// ========================================

const FREE_SHIPPING_THRESHOLD = 50000;

export function CartDrawer() {
    const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice, addItem } = useCartStore();
    const totalPrice = getTotalPrice();

    // 크로스셀링 추천 상품 (장바구니에 없는 상품 중 랜덤 3개)
    const recommendedProducts = useMemo(() => {
        const cartProductIds = items.map(item => item.product.id);
        return mockProducts
            .filter(p => !cartProductIds.includes(p.id))
            .sort(() => Math.random() - 0.5)
            .slice(0, 4);
    }, [items]);

    // 빠른 추가
    const handleQuickAdd = (product: Product) => {
        addItem(product, 1);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className={cn(
                            'fixed right-0 top-0 bottom-0 z-50',
                            'w-full max-w-md bg-background',
                            'flex flex-col shadow-2xl'
                        )}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <div className="flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-primary" />
                                <h2 className="text-lg font-bold">장바구니</h2>
                                <span className="px-2 py-0.5 text-xs font-medium bg-primary text-background rounded-full">
                                    {items.length}
                                </span>
                            </div>
                            <button
                                onClick={closeCart}
                                className="p-2 rounded-lg hover:bg-muted transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Free Shipping Bar */}
                        {items.length > 0 && (
                            <div className="px-4 pt-4">
                                <FreeShippingBar
                                    currentTotal={totalPrice}
                                    threshold={FREE_SHIPPING_THRESHOLD}
                                />
                            </div>
                        )}

                        {/* Cart Items (Scrollable) */}
                        <div className="flex-1 overflow-y-auto p-4">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
                                    <p className="text-lg font-medium text-muted-foreground">
                                        장바구니가 비어있어요
                                    </p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        마음에 드는 상품을 담아보세요!
                                    </p>
                                    <Button
                                        variant="outline"
                                        className="mt-6"
                                        onClick={closeCart}
                                    >
                                        쇼핑 계속하기
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {/* Cart Items List */}
                                    <motion.ul className="space-y-3">
                                        <AnimatePresence mode="popLayout">
                                            {items.map((item) => (
                                                <motion.li
                                                    key={item.product.id}
                                                    layout
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8, x: 100 }}
                                                    className="flex gap-3 p-3 bg-card rounded-xl border border-border"
                                                >
                                                    {/* Product Image */}
                                                    <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                                                        <Image
                                                            src={item.product.images[0] || '/placeholder.jpg'}
                                                            alt={item.product.name}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>

                                                    {/* Product Info */}
                                                    <div className="flex-1 min-w-0">
                                                        <Link
                                                            href={`/products/${item.product.id}`}
                                                            onClick={closeCart}
                                                            className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors"
                                                        >
                                                            {item.product.name}
                                                        </Link>

                                                        {/* Options Display */}
                                                        {item.selectedOptions && item.selectedOptions.length > 0 && (
                                                            <p className="text-xs text-foreground-muted mt-0.5">
                                                                {item.selectedOptions.map(o => o.value).join(' / ')}
                                                            </p>
                                                        )}

                                                        <p className="text-sm font-bold text-primary mt-1">
                                                            {formatPrice(item.product.price * item.quantity)}
                                                        </p>

                                                        {/* Quantity Controls */}
                                                        <div className="flex items-center gap-2 mt-2">
                                                            <div className="flex items-center border border-border rounded-lg">
                                                                <button
                                                                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                                    className="p-1.5 hover:bg-muted transition-colors"
                                                                >
                                                                    <Minus className="w-3 h-3" />
                                                                </button>
                                                                <span className="px-3 text-sm font-medium">
                                                                    {item.quantity}
                                                                </span>
                                                                <button
                                                                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                                    className="p-1.5 hover:bg-muted transition-colors"
                                                                >
                                                                    <Plus className="w-3 h-3" />
                                                                </button>
                                                            </div>

                                                            <button
                                                                onClick={() => removeItem(item.product.id)}
                                                                className="p-1.5 text-muted-foreground hover:text-error transition-colors"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </motion.li>
                                            ))}
                                        </AnimatePresence>
                                    </motion.ul>

                                    {/* Cross-selling Section */}
                                    {recommendedProducts.length > 0 && (
                                        <div className="pt-4 border-t border-border">
                                            <div className="flex items-center gap-2 mb-3">
                                                <Sparkles className="w-4 h-4 text-primary" />
                                                <h3 className="text-sm font-medium">
                                                    함께 구매하면 좋은 상품
                                                </h3>
                                            </div>
                                            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
                                                {recommendedProducts.map((product) => (
                                                    <motion.div
                                                        key={product.id}
                                                        whileHover={{ scale: 1.02 }}
                                                        className="flex-shrink-0 w-[140px] p-2 bg-card border border-border rounded-xl"
                                                    >
                                                        <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-muted mb-2">
                                                            <Image
                                                                src={product.images[0] || '/placeholder.jpg'}
                                                                alt={product.name}
                                                                fill
                                                                className="object-cover"
                                                            />
                                                        </div>
                                                        <p className="text-xs font-medium line-clamp-1 mb-1">
                                                            {product.name}
                                                        </p>
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-xs font-bold text-primary">
                                                                {formatPrice(product.price)}
                                                            </span>
                                                            <button
                                                                onClick={() => handleQuickAdd(product)}
                                                                className={cn(
                                                                    'w-6 h-6 rounded-full',
                                                                    'bg-primary text-background',
                                                                    'flex items-center justify-center',
                                                                    'hover:bg-primary-hover transition-colors'
                                                                )}
                                                            >
                                                                <Plus className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Sticky Footer */}
                        {items.length > 0 && (
                            <div className="p-4 border-t border-border bg-background space-y-4">
                                {/* Price Summary */}
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-foreground-muted">상품 금액</span>
                                        <span>{formatPrice(totalPrice)}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-foreground-muted">배송비</span>
                                        <span className={totalPrice >= FREE_SHIPPING_THRESHOLD ? 'text-green-500' : ''}>
                                            {totalPrice >= FREE_SHIPPING_THRESHOLD ? '무료' : formatPrice(3000)}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between pt-2 border-t border-border">
                                        <span className="font-medium">총 결제 예상 금액</span>
                                        <span className="text-xl font-bold text-primary">
                                            {formatPrice(totalPrice + (totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : 3000))}
                                        </span>
                                    </div>
                                </div>

                                {/* Checkout Button */}
                                <Button fullWidth size="lg" className="font-bold">
                                    주문하기
                                </Button>

                                <button
                                    onClick={closeCart}
                                    className="w-full text-center text-sm text-foreground-muted hover:text-foreground transition-colors"
                                >
                                    쇼핑 계속하기
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
