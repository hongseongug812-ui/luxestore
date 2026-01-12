'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import {
    Play, Pause, Volume2, VolumeX, Heart, MessageCircle,
    Share2, ShoppingBag, X, Plus, Minus, Check
} from 'lucide-react';
import Image from 'next/image';
import { cn, formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import type { Product, ProductOption } from '@/types';

// ========================================
// ShoppableVideo Component
// 틱톡/릴스 스타일 세로형 전체 화면 비디오
// Thumb Zone Design 적용
// ========================================

interface ProductTag {
    id: string;
    product: Product;
    position: { x: number; y: number }; // % 기준
}

interface ShoppableVideoProps {
    videoSrc: string;
    posterSrc?: string;
    products: ProductTag[];
    likes?: number;
    comments?: number;
    shares?: number;
    username?: string;
    description?: string;
    className?: string;
}

export function ShoppableVideo({
    videoSrc,
    posterSrc,
    products,
    likes = 0,
    comments = 0,
    shares = 0,
    username = 'LUXE STORE',
    description = '',
    className,
}: ShoppableVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [showControls, setShowControls] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isLiked, setIsLiked] = useState(false);

    // 비디오 재생/정지
    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    // 음소거 토글
    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    // 컨트롤 자동 숨김
    useEffect(() => {
        if (isPlaying) {
            const timer = setTimeout(() => setShowControls(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [isPlaying, showControls]);

    return (
        <div
            className={cn(
                'relative w-full h-[100dvh] bg-black overflow-hidden',
                className
            )}
            onClick={() => setShowControls(true)}
        >
            {/* Video */}
            <video
                ref={videoRef}
                src={videoSrc}
                poster={posterSrc}
                loop
                muted={isMuted}
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                onClick={togglePlay}
            />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />

            {/* Play/Pause Indicator */}
            <AnimatePresence>
                {showControls && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        onClick={togglePlay}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="p-4 rounded-full bg-black/30 backdrop-blur-sm">
                            {isPlaying ? (
                                <Pause className="w-12 h-12 text-white" />
                            ) : (
                                <Play className="w-12 h-12 text-white fill-white" />
                            )}
                        </div>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Product Tags (플로팅 상품 태그) */}
            {products.map((tag) => (
                <ProductTagButton
                    key={tag.id}
                    product={tag.product}
                    position={tag.position}
                    onClick={() => setSelectedProduct(tag.product)}
                />
            ))}

            {/* Right Side Actions (틱톡 스타일) */}
            <div className="absolute right-4 bottom-32 flex flex-col items-center gap-6">
                {/* Like */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className="flex flex-col items-center gap-1"
                >
                    <div className="p-3 rounded-full bg-black/30 backdrop-blur-sm">
                        <Heart
                            className={cn(
                                'w-7 h-7 transition-colors',
                                isLiked ? 'fill-red-500 text-red-500' : 'text-white'
                            )}
                        />
                    </div>
                    <span className="text-xs text-white font-medium">
                        {(likes + (isLiked ? 1 : 0)).toLocaleString()}
                    </span>
                </motion.button>

                {/* Comments */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="flex flex-col items-center gap-1"
                >
                    <div className="p-3 rounded-full bg-black/30 backdrop-blur-sm">
                        <MessageCircle className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-xs text-white font-medium">
                        {comments.toLocaleString()}
                    </span>
                </motion.button>

                {/* Share */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="flex flex-col items-center gap-1"
                >
                    <div className="p-3 rounded-full bg-black/30 backdrop-blur-sm">
                        <Share2 className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-xs text-white font-medium">
                        {shares.toLocaleString()}
                    </span>
                </motion.button>

                {/* Mute Toggle */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleMute}
                    className="p-3 rounded-full bg-black/30 backdrop-blur-sm"
                >
                    {isMuted ? (
                        <VolumeX className="w-6 h-6 text-white" />
                    ) : (
                        <Volume2 className="w-6 h-6 text-white" />
                    )}
                </motion.button>
            </div>

            {/* Bottom Info */}
            <div className="absolute left-4 right-20 bottom-32">
                <p className="text-white font-bold text-lg mb-2">@{username}</p>
                <p className="text-white/90 text-sm line-clamp-2">{description}</p>

                {/* Products Preview */}
                <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-hide">
                    {products.map((tag) => (
                        <motion.button
                            key={tag.id}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedProduct(tag.product)}
                            className="flex items-center gap-2 px-3 py-2 bg-white/20 backdrop-blur-sm rounded-full"
                        >
                            <ShoppingBag className="w-4 h-4 text-white" />
                            <span className="text-xs text-white font-medium whitespace-nowrap">
                                {formatPrice(tag.product.price)}
                            </span>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Bottom Action Sheet (Thumb Zone) */}
            <BottomActionSheet
                product={products[0]?.product}
                onBuyNow={() => setSelectedProduct(products[0]?.product)}
            />

            {/* Option Selection Sheet */}
            <AnimatePresence>
                {selectedProduct && (
                    <OptionSelectionSheet
                        product={selectedProduct}
                        onClose={() => setSelectedProduct(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

// ========================================
// ProductTagButton Component
// 비디오 위 플로팅 상품 태그
// ========================================

interface ProductTagButtonProps {
    product: Product;
    position: { x: number; y: number };
    onClick: () => void;
}

function ProductTagButton({ product, position, onClick }: ProductTagButtonProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            style={{ left: `${position.x}%`, top: `${position.y}%` }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
        >
            <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                    setIsExpanded(!isExpanded);
                    if (!isExpanded) onClick();
                }}
                className="relative"
            >
                {/* Pulse Animation */}
                <span className="absolute inset-0 rounded-full bg-white/40 animate-ping" />

                {/* Tag Button */}
                <motion.div
                    animate={{ scale: isExpanded ? 1.1 : 1 }}
                    className={cn(
                        'relative flex items-center gap-2 px-3 py-2',
                        'bg-white/90 backdrop-blur-md rounded-full',
                        'shadow-lg shadow-black/20'
                    )}
                >
                    <div className="relative w-8 h-8 rounded-full overflow-hidden bg-gray-100">
                        <Image
                            src={product.images[0] || '/placeholder.jpg'}
                            alt={product.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="text-left">
                        <p className="text-xs font-medium text-gray-900 line-clamp-1 max-w-[100px]">
                            {product.name}
                        </p>
                        <p className="text-xs font-bold text-primary">
                            {formatPrice(product.price)}
                        </p>
                    </div>
                    <ShoppingBag className="w-4 h-4 text-primary ml-1" />
                </motion.div>
            </motion.button>
        </motion.div>
    );
}

// ========================================
// BottomActionSheet Component
// Thumb Zone 최적화 하단 고정 액션 시트
// ========================================

interface BottomActionSheetProps {
    product?: Product;
    onBuyNow: () => void;
}

function BottomActionSheet({ product, onBuyNow }: BottomActionSheetProps) {
    const { addItem, openCart } = useCartStore();

    const handleAddToCart = () => {
        if (product) {
            addItem(product, 1);
            openCart();
        }
    };

    if (!product) return null;

    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className={cn(
                'absolute bottom-0 left-0 right-0',
                'bg-background/95 backdrop-blur-xl',
                'border-t border-border',
                'px-4 py-4 pb-safe',
                'safe-area-inset-bottom'
            )}
        >
            <div className="flex items-center gap-3">
                {/* Product Mini Info */}
                <div className="flex-1 flex items-center gap-3 min-w-0">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <Image
                            src={product.images[0] || '/placeholder.jpg'}
                            alt={product.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                            {product.name}
                        </p>
                        <p className="text-lg font-bold text-primary">
                            {formatPrice(product.price)}
                        </p>
                    </div>
                </div>

                {/* Action Buttons (Thumb Zone) */}
                <div className="flex gap-2 flex-shrink-0">
                    <Button
                        variant="secondary"
                        size="md"
                        onClick={handleAddToCart}
                        className="px-4"
                    >
                        <ShoppingBag className="w-5 h-5" />
                    </Button>
                    <Button
                        variant="primary"
                        size="md"
                        onClick={onBuyNow}
                        className="px-6"
                    >
                        구매하기
                    </Button>
                </div>
            </div>
        </motion.div>
    );
}

// ========================================
// OptionSelectionSheet Component
// 스와이프 가능한 옵션 선택 시트
// ========================================

interface OptionSelectionSheetProps {
    product: Product;
    onClose: () => void;
}

function OptionSelectionSheet({ product, onClose }: OptionSelectionSheetProps) {
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const { addItem, openCart } = useCartStore();

    // 샘플 옵션 데이터
    const sizes = ['S', 'M', 'L', 'XL'];
    const colors = [
        { name: '블랙', value: '#000000' },
        { name: '화이트', value: '#FFFFFF' },
        { name: '베이지', value: '#D4B896' },
        { name: '네이비', value: '#1a237e' },
    ];

    const handleAddToCart = () => {
        const options: ProductOption[] = [];
        if (selectedSize) {
            options.push({ type: 'size', name: '사이즈', value: selectedSize });
        }
        if (selectedColor) {
            options.push({ type: 'color', name: '색상', value: selectedColor });
        }
        addItem(product, quantity, options);
        openCart();
        onClose();
    };

    const handleDragEnd = (_: unknown, info: PanInfo) => {
        if (info.offset.y > 100) {
            onClose();
        }
    };

    return (
        <>
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 z-40"
            />

            {/* Sheet */}
            <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                drag="y"
                dragConstraints={{ top: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                className={cn(
                    'absolute bottom-0 left-0 right-0 z-50',
                    'bg-background rounded-t-3xl',
                    'max-h-[80vh] overflow-hidden'
                )}
            >
                {/* Drag Handle */}
                <div className="flex justify-center py-3">
                    <div className="w-10 h-1 bg-border rounded-full" />
                </div>

                {/* Content */}
                <div className="px-5 pb-8 max-h-[70vh] overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex gap-4">
                            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-muted">
                                <Image
                                    src={product.images[0] || '/placeholder.jpg'}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg text-foreground">
                                    {product.name}
                                </h3>
                                <p className="text-2xl font-bold text-primary mt-1">
                                    {formatPrice(product.price)}
                                </p>
                                {product.stock <= 5 && product.stock > 0 && (
                                    <p className="text-sm text-red-500 mt-1">
                                        🔥 {product.stock}개 남음
                                    </p>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-full hover:bg-muted transition-colors"
                        >
                            <X className="w-5 h-5 text-foreground-muted" />
                        </button>
                    </div>

                    {/* Size Options */}
                    <div className="mb-6">
                        <p className="text-sm font-medium text-foreground mb-3">사이즈</p>
                        <div className="flex flex-wrap gap-2">
                            {sizes.map((size) => (
                                <motion.button
                                    key={size}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedSize(size)}
                                    className={cn(
                                        'px-6 py-3 rounded-xl border-2 font-medium transition-all',
                                        selectedSize === size
                                            ? 'border-primary bg-primary/10 text-primary'
                                            : 'border-border hover:border-primary/50'
                                    )}
                                >
                                    {size}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Color Options */}
                    <div className="mb-6">
                        <p className="text-sm font-medium text-foreground mb-3">색상</p>
                        <div className="flex flex-wrap gap-3">
                            {colors.map((color) => (
                                <motion.button
                                    key={color.name}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedColor(color.name)}
                                    className={cn(
                                        'flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all',
                                        selectedColor === color.name
                                            ? 'border-primary bg-primary/10'
                                            : 'border-border hover:border-primary/50'
                                    )}
                                >
                                    <span
                                        className="w-5 h-5 rounded-full border border-gray-300"
                                        style={{ backgroundColor: color.value }}
                                    />
                                    <span className="text-sm font-medium">{color.name}</span>
                                    {selectedColor === color.name && (
                                        <Check className="w-4 h-4 text-primary" />
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Quantity */}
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

                    {/* Total & Actions */}
                    <div className="sticky bottom-0 bg-background pt-4 border-t border-border">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-foreground-muted">총 결제금액</span>
                            <span className="text-2xl font-bold text-primary">
                                {formatPrice(product.price * quantity)}
                            </span>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                variant="secondary"
                                size="lg"
                                onClick={handleAddToCart}
                                className="flex-1"
                            >
                                장바구니
                            </Button>
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={() => {
                                    handleAddToCart();
                                    // TODO: Navigate to checkout
                                }}
                                className="flex-1"
                            >
                                바로 구매
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
}
