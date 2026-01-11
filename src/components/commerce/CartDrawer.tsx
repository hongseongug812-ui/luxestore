'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/Button';
import { cn, formatPrice } from '@/lib/utils';

// ========================================
// CartDrawer Component
// 슬라이드 드로어 + 애니메이션
// ========================================

export function CartDrawer() {
    const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice } = useCartStore();
    const totalPrice = getTotalPrice();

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

                        {/* Cart Items */}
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
                                <motion.ul className="space-y-4">
                                    <AnimatePresence mode="popLayout">
                                        {items.map((item) => (
                                            <motion.li
                                                key={item.product.id}
                                                layout
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.8, x: 100 }}
                                                className="flex gap-4 p-3 bg-card rounded-xl border border-border"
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
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-4 border-t border-border space-y-4">
                                {/* Total */}
                                <div className="flex items-center justify-between">
                                    <span className="text-muted-foreground">총 결제금액</span>
                                    <span className="text-xl font-bold text-primary">
                                        {formatPrice(totalPrice)}
                                    </span>
                                </div>

                                {/* Checkout Button */}
                                <Button fullWidth size="lg">
                                    결제하기
                                </Button>

                                <button
                                    onClick={closeCart}
                                    className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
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
