'use client';

import { motion } from 'framer-motion';
import { Truck, Gift } from 'lucide-react';
import { cn } from '@/lib/utils';

// ========================================
// FreeShippingBar Component
// 무료 배송 게이지 (전환율 향상)
// ========================================

interface FreeShippingBarProps {
    currentTotal: number;
    threshold?: number; // 무료배송 기준 금액
    className?: string;
}

export function FreeShippingBar({
    currentTotal,
    threshold = 50000,
    className
}: FreeShippingBarProps) {
    const remaining = Math.max(0, threshold - currentTotal);
    const progress = Math.min(100, (currentTotal / threshold) * 100);
    const isAchieved = currentTotal >= threshold;

    return (
        <div className={cn('p-4 bg-card border border-border rounded-xl', className)}>
            {/* Status Message */}
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    {isAchieved ? (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', damping: 10 }}
                        >
                            <Gift className="w-5 h-5 text-green-500" />
                        </motion.div>
                    ) : (
                        <Truck className="w-5 h-5 text-primary" />
                    )}
                    <span className={cn(
                        'text-sm font-medium',
                        isAchieved ? 'text-green-500' : 'text-foreground'
                    )}>
                        {isAchieved
                            ? '무료배송 달성! 🎉'
                            : `${remaining.toLocaleString()}원 더 담으면 무료배송! 🚛`
                        }
                    </span>
                </div>

                {!isAchieved && (
                    <span className="text-xs text-foreground-muted">
                        {threshold.toLocaleString()}원 이상
                    </span>
                )}
            </div>

            {/* Progress Bar */}
            <div className="relative h-2.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={cn(
                        'absolute inset-y-0 left-0 rounded-full',
                        isAchieved
                            ? 'bg-gradient-to-r from-green-400 to-green-500'
                            : 'bg-gradient-to-r from-primary/70 to-primary'
                    )}
                />

                {/* Animated Shine Effect */}
                {isAchieved && (
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '200%' }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatDelay: 2,
                            ease: 'easeInOut'
                        }}
                        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                )}
            </div>

            {/* Achievement Animation */}
            {isAchieved && (
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-green-500 mt-2"
                >
                    ✨ 축하합니다! 이 주문은 배송비가 무료입니다
                </motion.p>
            )}
        </div>
    );
}
