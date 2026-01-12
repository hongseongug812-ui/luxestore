'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
    ArrowLeft, MapPin, CreditCard, Truck, Gift,
    ChevronDown, Check, Loader2, ShieldCheck, Lock
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cartStore';
import { cn, formatPrice } from '@/lib/utils';

// ========================================
// Checkout Page
// ========================================

const SHIPPING_OPTIONS = [
    { id: 'standard', label: '일반 배송', price: 3000, days: '2-3일 소요' },
    { id: 'express', label: '빠른 배송', price: 5000, days: '1-2일 소요' },
    { id: 'free', label: '무료 배송', price: 0, days: '3-5일 소요', minOrder: 50000 },
];

const PAYMENT_METHODS = [
    { id: 'card', label: '신용/체크카드', icon: '💳' },
    { id: 'kakao', label: '카카오페이', icon: '🟡' },
    { id: 'naver', label: '네이버페이', icon: '🟢' },
    { id: 'toss', label: '토스페이', icon: '🔵' },
    { id: 'bank', label: '무통장입금', icon: '🏦' },
];

export default function CheckoutPage() {
    const router = useRouter();
    const { items, getTotalPrice, clearCart } = useCartStore();

    const [isLoading, setIsLoading] = useState(false);
    const [step, setStep] = useState(1); // 1: 배송지, 2: 결제
    const [orderComplete, setOrderComplete] = useState(false);

    const [shippingInfo, setShippingInfo] = useState({
        name: '',
        phone: '',
        address: '',
        addressDetail: '',
        memo: '',
    });

    const [selectedShipping, setSelectedShipping] = useState('standard');
    const [selectedPayment, setSelectedPayment] = useState('card');
    const [usePoints, setUsePoints] = useState(0);
    const [couponCode, setCouponCode] = useState('');
    const [couponDiscount, setCouponDiscount] = useState(0);

    const userPoints = 12500; // Mock user points

    const subtotal = getTotalPrice();
    const shippingFee = subtotal >= 50000 ? 0 : SHIPPING_OPTIONS.find(s => s.id === selectedShipping)?.price || 3000;
    const totalDiscount = usePoints + couponDiscount;
    const finalTotal = subtotal + shippingFee - totalDiscount;

    // 장바구니가 비었으면 리다이렉트
    useEffect(() => {
        if (items.length === 0 && !orderComplete) {
            router.push('/');
        }
    }, [items, orderComplete, router]);

    const handleApplyCoupon = () => {
        if (couponCode === 'WELCOME10') {
            setCouponDiscount(Math.floor(subtotal * 0.1));
        } else if (couponCode === 'LUXE5000') {
            setCouponDiscount(5000);
        } else {
            alert('유효하지 않은 쿠폰입니다.');
        }
    };

    const handleSubmitOrder = async () => {
        if (!shippingInfo.name || !shippingInfo.phone || !shippingInfo.address) {
            alert('배송 정보를 모두 입력해주세요.');
            return;
        }

        setIsLoading(true);

        // Mock order processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        // 주문 완료
        setOrderComplete(true);
        clearCart();
        setIsLoading(false);
    };

    // 주문 완료 화면
    if (orderComplete) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center px-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                        className="w-20 h-20 mx-auto mb-6 bg-green-500 rounded-full flex items-center justify-center"
                    >
                        <Check className="w-10 h-10 text-white" />
                    </motion.div>
                    <h1 className="text-2xl font-bold mb-2">주문이 완료되었습니다!</h1>
                    <p className="text-foreground-muted mb-6">
                        주문번호: ORD-{Date.now().toString().slice(-8)}
                    </p>
                    <div className="flex gap-3 justify-center">
                        <Link href="/mypage">
                            <Button variant="outline">주문 내역 보기</Button>
                        </Link>
                        <Link href="/products">
                            <Button>쇼핑 계속하기</Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pb-32 md:pb-8">
            {/* Header */}
            <div className="sticky top-0 md:top-16 z-30 bg-background border-b border-border">
                <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
                    <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-lg">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <h1 className="text-xl font-bold">주문/결제</h1>
                </div>

                {/* Progress Steps */}
                <div className="max-w-4xl mx-auto px-4 pb-4">
                    <div className="flex items-center gap-2">
                        <StepIndicator step={1} current={step} label="배송지" />
                        <div className="flex-1 h-0.5 bg-border" />
                        <StepIndicator step={2} current={step} label="결제" />
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-6">
                <div className="grid md:grid-cols-3 gap-6">
                    {/* Left: Forms */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Shipping Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-card border border-border rounded-2xl p-6"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <MapPin className="w-5 h-5 text-primary" />
                                <h2 className="font-bold">배송지 정보</h2>
                            </div>

                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="받는 분 이름"
                                        value={shippingInfo.name}
                                        onChange={(e) => setShippingInfo(prev => ({ ...prev, name: e.target.value }))}
                                        className="px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="연락처"
                                        value={shippingInfo.phone}
                                        onChange={(e) => setShippingInfo(prev => ({ ...prev, phone: e.target.value }))}
                                        className="px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                    />
                                </div>
                                <input
                                    type="text"
                                    placeholder="주소"
                                    value={shippingInfo.address}
                                    onChange={(e) => setShippingInfo(prev => ({ ...prev, address: e.target.value }))}
                                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                />
                                <input
                                    type="text"
                                    placeholder="상세 주소"
                                    value={shippingInfo.addressDetail}
                                    onChange={(e) => setShippingInfo(prev => ({ ...prev, addressDetail: e.target.value }))}
                                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                />
                                <input
                                    type="text"
                                    placeholder="배송 메모 (선택)"
                                    value={shippingInfo.memo}
                                    onChange={(e) => setShippingInfo(prev => ({ ...prev, memo: e.target.value }))}
                                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                        </motion.div>

                        {/* Shipping Options */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-card border border-border rounded-2xl p-6"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <Truck className="w-5 h-5 text-primary" />
                                <h2 className="font-bold">배송 방법</h2>
                            </div>

                            <div className="space-y-2">
                                {SHIPPING_OPTIONS.map((option) => {
                                    const isDisabled = option.minOrder && subtotal < option.minOrder;
                                    return (
                                        <label
                                            key={option.id}
                                            className={cn(
                                                'flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors',
                                                selectedShipping === option.id && !isDisabled
                                                    ? 'border-primary bg-primary/5'
                                                    : 'border-border hover:border-primary/50',
                                                isDisabled && 'opacity-50 cursor-not-allowed'
                                            )}
                                        >
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="radio"
                                                    name="shipping"
                                                    value={option.id}
                                                    checked={selectedShipping === option.id}
                                                    onChange={() => !isDisabled && setSelectedShipping(option.id)}
                                                    disabled={isDisabled}
                                                    className="w-4 h-4 text-primary"
                                                />
                                                <div>
                                                    <p className="font-medium">{option.label}</p>
                                                    <p className="text-sm text-foreground-muted">{option.days}</p>
                                                </div>
                                            </div>
                                            <p className="font-bold">
                                                {option.price === 0
                                                    ? '무료'
                                                    : formatPrice(option.price)
                                                }
                                            </p>
                                        </label>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Payment Methods */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-card border border-border rounded-2xl p-6"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <CreditCard className="w-5 h-5 text-primary" />
                                <h2 className="font-bold">결제 수단</h2>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                {PAYMENT_METHODS.map((method) => (
                                    <button
                                        key={method.id}
                                        onClick={() => setSelectedPayment(method.id)}
                                        className={cn(
                                            'p-4 border rounded-xl text-center transition-colors',
                                            selectedPayment === method.id
                                                ? 'border-primary bg-primary/5'
                                                : 'border-border hover:border-primary/50'
                                        )}
                                    >
                                        <span className="text-2xl block mb-1">{method.icon}</span>
                                        <span className="text-sm font-medium">{method.label}</span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>

                        {/* Coupons & Points */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-card border border-border rounded-2xl p-6"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <Gift className="w-5 h-5 text-primary" />
                                <h2 className="font-bold">할인</h2>
                            </div>

                            {/* Coupon */}
                            <div className="mb-4">
                                <label className="text-sm font-medium mb-2 block">쿠폰</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="쿠폰 코드 입력"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                        className="flex-1 px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                    />
                                    <Button variant="outline" onClick={handleApplyCoupon}>
                                        적용
                                    </Button>
                                </div>
                                {couponDiscount > 0 && (
                                    <p className="text-sm text-green-500 mt-2">
                                        ✓ {formatPrice(couponDiscount)} 할인 적용됨
                                    </p>
                                )}
                            </div>

                            {/* Points */}
                            <div>
                                <label className="text-sm font-medium mb-2 block">
                                    포인트 사용
                                    <span className="text-foreground-muted ml-2">
                                        (보유: {userPoints.toLocaleString()}P)
                                    </span>
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        placeholder="사용할 포인트"
                                        value={usePoints || ''}
                                        onChange={(e) => setUsePoints(Math.min(Number(e.target.value), userPoints, subtotal))}
                                        className="flex-1 px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                    />
                                    <Button
                                        variant="outline"
                                        onClick={() => setUsePoints(Math.min(userPoints, subtotal))}
                                    >
                                        전액 사용
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="md:col-span-1">
                        <div className="sticky top-40">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-card border border-border rounded-2xl p-6"
                            >
                                <h2 className="font-bold mb-4">주문 상품 ({items.length})</h2>

                                {/* Items */}
                                <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
                                    {items.map((item) => (
                                        <div key={item.product.id} className="flex gap-3">
                                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                                                <Image
                                                    src={item.product.images[0]}
                                                    alt={item.product.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium truncate">{item.product.name}</p>
                                                <p className="text-xs text-foreground-muted">수량: {item.quantity}</p>
                                                <p className="text-sm font-bold">{formatPrice(item.product.price * item.quantity)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Summary */}
                                <div className="border-t border-border pt-4 space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-foreground-muted">상품 금액</span>
                                        <span>{formatPrice(subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-foreground-muted">배송비</span>
                                        <span className={shippingFee === 0 ? 'text-green-500' : ''}>
                                            {shippingFee === 0 ? '무료' : formatPrice(shippingFee)}
                                        </span>
                                    </div>
                                    {totalDiscount > 0 && (
                                        <div className="flex justify-between text-sm text-red-500">
                                            <span>할인</span>
                                            <span>-{formatPrice(totalDiscount)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
                                        <span>총 결제금액</span>
                                        <span className="text-primary">{formatPrice(finalTotal)}</span>
                                    </div>
                                </div>

                                {/* Submit */}
                                <Button
                                    fullWidth
                                    size="lg"
                                    onClick={handleSubmitOrder}
                                    disabled={isLoading}
                                    className="mt-6"
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>{formatPrice(finalTotal)} 결제하기</>
                                    )}
                                </Button>

                                {/* Security Badge */}
                                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-foreground-muted">
                                    <ShieldCheck className="w-4 h-4" />
                                    <span>안전한 결제</span>
                                    <Lock className="w-4 h-4" />
                                    <span>보안 연결</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Step Indicator Component
function StepIndicator({ step, current, label }: { step: number; current: number; label: string }) {
    const isComplete = current > step;
    const isActive = current >= step;

    return (
        <div className="flex items-center gap-2">
            <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors',
                isComplete ? 'bg-green-500 text-white' :
                    isActive ? 'bg-primary text-background' :
                        'bg-muted text-foreground-muted'
            )}>
                {isComplete ? <Check className="w-4 h-4" /> : step}
            </div>
            <span className={cn(
                'text-sm font-medium',
                isActive ? 'text-foreground' : 'text-foreground-muted'
            )}>
                {label}
            </span>
        </div>
    );
}
