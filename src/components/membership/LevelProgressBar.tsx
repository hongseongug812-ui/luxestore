'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Star, Diamond, Gift, ChevronRight } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';

// ========================================
// LevelProgressBar Component
// 멤버십 등급 시스템 + 게이지 바
// ========================================

interface MembershipLevel {
    name: string;
    minAmount: number;
    maxAmount: number;
    color: string;
    bgColor: string;
    icon: React.ReactNode;
    benefits: string[];
    pointRate: number; // 적립률
}

const MEMBERSHIP_LEVELS: MembershipLevel[] = [
    {
        name: 'Silver',
        minAmount: 0,
        maxAmount: 300000,
        color: 'text-gray-400',
        bgColor: 'bg-gradient-to-r from-gray-300 to-gray-400',
        icon: <Star className="w-5 h-5" />,
        benefits: ['기본 적립률 1%', '생일 쿠폰 5%'],
        pointRate: 1,
    },
    {
        name: 'Gold',
        minAmount: 300000,
        maxAmount: 1000000,
        color: 'text-yellow-500',
        bgColor: 'bg-gradient-to-r from-yellow-400 to-yellow-500',
        icon: <Crown className="w-5 h-5" />,
        benefits: ['적립률 2배 (2%)', '무료 배송', '생일 쿠폰 10%'],
        pointRate: 2,
    },
    {
        name: 'Platinum',
        minAmount: 1000000,
        maxAmount: Infinity,
        color: 'text-purple-400',
        bgColor: 'bg-gradient-to-r from-purple-400 to-purple-600',
        icon: <Diamond className="w-5 h-5" />,
        benefits: ['적립률 3배 (3%)', '무료 배송', '생일 쿠폰 20%', 'VIP 전용 세일', '우선 배송'],
        pointRate: 3,
    },
];

interface LevelProgressBarProps {
    currentSpent: number; // 현재 누적 구매 금액
    className?: string;
}

export function LevelProgressBar({ currentSpent, className }: LevelProgressBarProps) {
    const [showTooltip, setShowTooltip] = useState(false);

    // 현재 등급 계산
    const currentLevel = MEMBERSHIP_LEVELS.find(
        level => currentSpent >= level.minAmount && currentSpent < level.maxAmount
    ) || MEMBERSHIP_LEVELS[MEMBERSHIP_LEVELS.length - 1];

    const nextLevel = MEMBERSHIP_LEVELS.find(level => level.minAmount > currentSpent);

    // 진행률 계산
    const progress = nextLevel
        ? ((currentSpent - currentLevel.minAmount) / (nextLevel.minAmount - currentLevel.minAmount)) * 100
        : 100;

    const remaining = nextLevel ? nextLevel.minAmount - currentSpent : 0;

    return (
        <div className={cn('p-5 bg-card border border-border rounded-2xl', className)}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className={cn('p-2.5 rounded-xl', currentLevel.bgColor, 'text-white')}
                    >
                        {currentLevel.icon}
                    </motion.div>
                    <div>
                        <p className="text-sm text-foreground-muted">현재 등급</p>
                        <p className={cn('text-lg font-bold', currentLevel.color)}>
                            {currentLevel.name} 회원
                        </p>
                    </div>
                </div>

                {/* Benefits Tooltip Trigger */}
                <div className="relative">
                    <button
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors"
                    >
                        <Gift className="w-3.5 h-3.5" />
                        혜택 보기
                    </button>

                    {/* Tooltip */}
                    {showTooltip && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute right-0 top-full mt-2 w-64 p-4 bg-background border border-border rounded-xl shadow-xl z-10"
                        >
                            <p className="text-sm font-bold mb-2">{currentLevel.name} 회원 혜택</p>
                            <ul className="space-y-1.5">
                                {currentLevel.benefits.map((benefit, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-foreground-muted">
                                        <span className="text-primary">✓</span>
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Progress Section */}
            <div className="space-y-3">
                {/* Progress Labels */}
                <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground-muted">
                        누적 {formatPrice(currentSpent)}
                    </span>
                    {nextLevel && (
                        <span className={cn('font-medium', nextLevel.color)}>
                            {nextLevel.name}까지 {formatPrice(remaining)}
                        </span>
                    )}
                </div>

                {/* Progress Bar */}
                <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(progress, 100)}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className={cn('absolute inset-y-0 left-0 rounded-full', currentLevel.bgColor)}
                    />

                    {/* Animated Glow */}
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '300%' }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                        className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                </div>

                {/* Level Milestones */}
                <div className="flex justify-between text-xs text-foreground-muted">
                    {MEMBERSHIP_LEVELS.slice(0, 3).map((level, i) => (
                        <div key={level.name} className="flex flex-col items-center">
                            <div className={cn(
                                'w-3 h-3 rounded-full mb-1',
                                currentSpent >= level.minAmount ? level.bgColor : 'bg-muted'
                            )} />
                            <span className={currentSpent >= level.minAmount ? level.color : ''}>
                                {level.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Next Level Preview */}
            {nextLevel && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-4 p-3 bg-muted rounded-xl"
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className={cn('p-1.5 rounded-lg', nextLevel.bgColor, 'text-white')}>
                                {nextLevel.icon}
                            </div>
                            <p className="text-sm">
                                <span className={cn('font-bold', nextLevel.color)}>{nextLevel.name}</span> 승급 시
                            </p>
                        </div>
                        <div className="flex items-center gap-1 text-sm font-medium text-primary">
                            적립률 {nextLevel.pointRate}배
                            <ChevronRight className="w-4 h-4" />
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

// Demo with mock data
export function LevelProgressBarDemo() {
    // Mock: 현재 누적 구매 금액
    const mockCurrentSpent = 450000; // 45만원 (Gold 등급, Platinum까지 55만원)

    return <LevelProgressBar currentSpent={mockCurrentSpent} />;
}
