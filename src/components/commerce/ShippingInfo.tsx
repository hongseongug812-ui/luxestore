'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, RotateCcw, ChevronDown, ChevronUp, Clock, MapPin, AlertCircle, CheckCircle } from 'lucide-react';
import { shippingInfo, returnPolicy } from '@/lib/mockData';
import { cn, formatPrice } from '@/lib/utils';

// ========================================
// Shipping Info Section
// 상품 상세에서 사용하는 배송/교환 정보
// ========================================

interface ShippingInfoSectionProps {
    productPrice: number;
    stock: number;
}

export function ShippingInfoSection({ productPrice, stock }: ShippingInfoSectionProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const isFreeShipping = productPrice >= shippingInfo.standard.freeThreshold;

    // 예상 도착일 계산
    const getEstimatedDate = (days: string) => {
        const today = new Date();
        const minDays = parseInt(days.split('-')[0]) || 2;
        const maxDays = parseInt(days.split('-')[1] || days) || 3;

        const minDate = new Date(today);
        minDate.setDate(today.getDate() + minDays);

        const maxDate = new Date(today);
        maxDate.setDate(today.getDate() + maxDays);

        const formatDate = (d: Date) => `${d.getMonth() + 1}/${d.getDate()}(${['일', '월', '화', '수', '목', '금', '토'][d.getDay()]})`;

        return `${formatDate(minDate)} ~ ${formatDate(maxDate)}`;
    };

    return (
        <div className="border border-border rounded-xl overflow-hidden">
            {/* Main Info */}
            <div className="p-4 space-y-3">
                {/* Shipping */}
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <Truck className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <p className="font-medium">배송비</p>
                            <p className={cn(
                                'font-bold',
                                isFreeShipping ? 'text-green-500' : ''
                            )}>
                                {isFreeShipping ? '무료배송' : formatPrice(shippingInfo.standard.price)}
                            </p>
                        </div>
                        {!isFreeShipping && (
                            <p className="text-sm text-foreground-muted mt-1">
                                {formatPrice(shippingInfo.standard.freeThreshold - productPrice)} 더 구매하면 무료배송!
                            </p>
                        )}
                    </div>
                </div>

                {/* Estimated Arrival */}
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                        <Clock className="w-5 h-5 text-blue-500" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <p className="font-medium">예상 도착일</p>
                            <p className="font-medium text-blue-500">
                                {getEstimatedDate(shippingInfo.standard.estimatedDays)}
                            </p>
                        </div>
                        <p className="text-sm text-foreground-muted mt-1">
                            {shippingInfo.standard.description}
                        </p>
                    </div>
                </div>

                {/* Stock Status */}
                <div className="flex items-start gap-3">
                    <div className={cn(
                        'p-2 rounded-lg',
                        stock <= 5 ? 'bg-red-500/10' : 'bg-green-500/10'
                    )}>
                        {stock <= 5 ? (
                            <AlertCircle className="w-5 h-5 text-red-500" />
                        ) : (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <p className="font-medium">재고 현황</p>
                            <p className={cn(
                                'font-medium',
                                stock <= 5 ? 'text-red-500' : 'text-green-500'
                            )}>
                                {stock <= 5 ? `${stock}개 남음` : '재고 있음'}
                            </p>
                        </div>
                        {stock <= 5 && stock > 0 && (
                            <p className="text-sm text-red-500 mt-1">
                                품절 임박! 서둘러 주문하세요
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Expandable Details */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between px-4 py-3 bg-muted/50 border-t border-border hover:bg-muted transition-colors"
            >
                <span className="flex items-center gap-2 text-sm font-medium">
                    <RotateCcw className="w-4 h-4" />
                    교환/반품 안내
                </span>
                {isExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                ) : (
                    <ChevronDown className="w-4 h-4" />
                )}
            </button>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-4 bg-muted/30 space-y-4">
                            {/* Return Conditions */}
                            <div>
                                <p className="font-medium text-sm mb-2">교환/반품 조건</p>
                                <ul className="text-sm text-foreground-muted space-y-1">
                                    {returnPolicy.conditions.map((condition, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <span className="text-primary">•</span>
                                            {condition}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Return Process */}
                            <div>
                                <p className="font-medium text-sm mb-2">교환/반품 절차</p>
                                <div className="grid grid-cols-4 gap-2 text-center">
                                    {returnPolicy.process.map((step, i) => (
                                        <div key={i} className="relative">
                                            <div className="w-8 h-8 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm mb-1">
                                                {i + 1}
                                            </div>
                                            <p className="text-xs text-foreground-muted">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ========================================
// Restock Notification Button
// ========================================

interface RestockNotificationProps {
    productId: string;
    productName: string;
}

export function RestockNotification({ productId, productName }: RestockNotificationProps) {
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [email, setEmail] = useState('');
    const [showForm, setShowForm] = useState(false);

    const handleSubscribe = () => {
        if (email) {
            setIsSubscribed(true);
            setShowForm(false);
            // 실제로는 API 호출
            console.log(`Subscribed to restock: ${productId}, ${email}`);
        }
    };

    if (isSubscribed) {
        return (
            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-center">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="font-medium text-green-500">재입고 알림 설정 완료!</p>
                <p className="text-sm text-foreground-muted mt-1">
                    상품이 입고되면 알려드릴게요
                </p>
            </div>
        );
    }

    return (
        <div className="p-4 bg-muted rounded-xl">
            {!showForm ? (
                <button
                    onClick={() => setShowForm(true)}
                    className="w-full py-3 bg-background border border-border rounded-xl font-medium hover:border-primary transition-colors"
                >
                    🔔 재입고 알림 받기
                </button>
            ) : (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3"
                >
                    <p className="text-sm font-medium">
                        {productName} 재입고 시 알려드릴게요!
                    </p>
                    <input
                        type="email"
                        placeholder="이메일 주소 입력"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                    />
                    <div className="flex gap-2">
                        <button
                            onClick={() => setShowForm(false)}
                            className="flex-1 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
                        >
                            취소
                        </button>
                        <button
                            onClick={handleSubscribe}
                            className="flex-1 py-2 bg-primary text-background rounded-lg hover:brightness-110 transition-all"
                        >
                            알림 신청
                        </button>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
