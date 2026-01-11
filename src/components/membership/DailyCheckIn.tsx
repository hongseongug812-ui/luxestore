'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Sparkles, Calendar, Flame, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

// ========================================
// DailyCheckIn Component
// 출석 체크 + 룰렛/선물 상자 애니메이션 + 폭죽
// ========================================

interface RewardTier {
    points: number;
    probability: number;
    label: string;
    color: string;
}

const REWARD_TIERS: RewardTier[] = [
    { points: 100, probability: 0.4, label: '100P', color: 'text-gray-400' },
    { points: 200, probability: 0.25, label: '200P', color: 'text-blue-400' },
    { points: 300, probability: 0.15, label: '300P', color: 'text-green-400' },
    { points: 500, probability: 0.12, label: '500P', color: 'text-yellow-400' },
    { points: 1000, probability: 0.08, label: '1000P', color: 'text-red-500' },
];

interface DailyCheckInProps {
    consecutiveDays?: number;
    lastCheckIn?: Date | null;
    className?: string;
    onCheckIn?: (points: number) => void;
}

export function DailyCheckIn({
    consecutiveDays = 3,
    lastCheckIn,
    className,
    onCheckIn
}: DailyCheckInProps) {
    const [isOpening, setIsOpening] = useState(false);
    const [isOpened, setIsOpened] = useState(false);
    const [reward, setReward] = useState<number | null>(null);
    const [showConfetti, setShowConfetti] = useState(false);
    const [canCheckIn, setCanCheckIn] = useState(true);

    // 오늘 이미 체크인했는지 확인
    useEffect(() => {
        if (lastCheckIn) {
            const today = new Date().toDateString();
            const lastCheckInDate = new Date(lastCheckIn).toDateString();
            setCanCheckIn(today !== lastCheckInDate);
        }
    }, [lastCheckIn]);

    // 랜덤 포인트 계산
    const getRandomReward = useCallback(() => {
        const random = Math.random();
        let cumulative = 0;

        for (const tier of REWARD_TIERS) {
            cumulative += tier.probability;
            if (random <= cumulative) {
                return tier.points;
            }
        }

        return REWARD_TIERS[0].points;
    }, []);

    // 체크인 처리
    const handleCheckIn = () => {
        if (!canCheckIn || isOpening) return;

        setIsOpening(true);

        // 선물 상자 열리는 애니메이션
        setTimeout(() => {
            const points = getRandomReward();
            setReward(points);
            setIsOpened(true);
            setShowConfetti(true);
            setCanCheckIn(false);

            onCheckIn?.(points);

            // 폭죽 효과 종료
            setTimeout(() => setShowConfetti(false), 3000);
        }, 1500);
    };

    const resetDemo = () => {
        setIsOpening(false);
        setIsOpened(false);
        setReward(null);
        setCanCheckIn(true);
    };

    return (
        <div className={cn('relative p-6 bg-card border border-border rounded-2xl overflow-hidden', className)}>
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5" />

            {/* Confetti Effect */}
            <AnimatePresence>
                {showConfetti && <ConfettiEffect />}
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="p-2.5 rounded-xl bg-primary text-background"
                        >
                            <Calendar className="w-5 h-5" />
                        </motion.div>
                        <div>
                            <h3 className="font-bold">오늘의 출석 체크</h3>
                            <p className="text-sm text-foreground-muted">
                                매일 방문하면 포인트가 팡팡!
                            </p>
                        </div>
                    </div>

                    {/* Consecutive Days Badge */}
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-500/10 rounded-full">
                        <Flame className="w-4 h-4 text-orange-500" />
                        <span className="text-sm font-bold text-orange-500">
                            {consecutiveDays}일 연속
                        </span>
                    </div>
                </div>

                {/* Gift Box / Result Area */}
                <div className="flex flex-col items-center py-8">
                    <AnimatePresence mode="wait">
                        {!isOpened ? (
                            <motion.div
                                key="gift-box"
                                initial={{ scale: 1 }}
                                animate={isOpening ? {
                                    scale: [1, 1.2, 1.1],
                                    rotate: [0, -10, 10, -10, 10, 0],
                                } : { scale: 1 }}
                                transition={{ duration: 1.5 }}
                                className="relative"
                            >
                                {/* Gift Box */}
                                <motion.div
                                    className="relative w-28 h-28 cursor-pointer"
                                    whileHover={canCheckIn && !isOpening ? { scale: 1.05 } : {}}
                                    onClick={handleCheckIn}
                                >
                                    {/* Box Body */}
                                    <div className={cn(
                                        'absolute inset-0 rounded-2xl',
                                        'bg-gradient-to-br from-primary to-primary/80',
                                        'shadow-lg shadow-primary/30',
                                        !canCheckIn && 'opacity-50'
                                    )}>
                                        {/* Ribbon */}
                                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 bg-yellow-400" />
                                        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-4 bg-yellow-400" />
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                            <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                                                <Sparkles className="w-4 h-4 text-yellow-800" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Sparkle Effects */}
                                    {canCheckIn && !isOpening && (
                                        <>
                                            <motion.div
                                                animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.2, 0.8] }}
                                                transition={{ duration: 1.5, repeat: Infinity }}
                                                className="absolute -top-2 -right-2 text-yellow-400"
                                            >
                                                ✨
                                            </motion.div>
                                            <motion.div
                                                animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.2, 0.8] }}
                                                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                                                className="absolute -bottom-2 -left-2 text-yellow-400"
                                            >
                                                ✨
                                            </motion.div>
                                        </>
                                    )}

                                    {/* Opening Particles */}
                                    {isOpening && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="absolute inset-0"
                                        >
                                            {[...Array(8)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ scale: 0, x: 0, y: 0 }}
                                                    animate={{
                                                        scale: [0, 1, 0],
                                                        x: Math.cos((i * Math.PI) / 4) * 60,
                                                        y: Math.sin((i * Math.PI) / 4) * 60,
                                                    }}
                                                    transition={{ duration: 1, delay: 0.5 }}
                                                    className="absolute top-1/2 left-1/2 w-3 h-3 bg-yellow-400 rounded-full"
                                                />
                                            ))}
                                        </motion.div>
                                    )}
                                </motion.div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="reward"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: 'spring', damping: 15 }}
                                className="text-center"
                            >
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                    className="text-6xl mb-4"
                                >
                                    🎉
                                </motion.div>
                                <p className="text-2xl font-bold text-primary mb-2">
                                    +{reward?.toLocaleString()}P
                                </p>
                                <p className="text-foreground-muted">
                                    축하해요! 포인트를 획득했어요
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Action Button */}
                {!isOpened ? (
                    <Button
                        fullWidth
                        size="lg"
                        onClick={handleCheckIn}
                        disabled={!canCheckIn || isOpening}
                        className="font-bold"
                    >
                        {isOpening ? (
                            <span className="flex items-center gap-2">
                                <motion.span
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                >
                                    ✨
                                </motion.span>
                                열리는 중...
                            </span>
                        ) : canCheckIn ? (
                            <span className="flex items-center gap-2">
                                <Gift className="w-5 h-5" />
                                선물 상자 열기
                            </span>
                        ) : (
                            '오늘 이미 출석했어요!'
                        )}
                    </Button>
                ) : (
                    <div className="text-center">
                        <p className="text-sm text-foreground-muted mb-3">
                            🔥 <span className="font-bold text-orange-500">내일도 오면 추가 보너스!</span>
                        </p>
                        <button
                            onClick={resetDemo}
                            className="text-sm text-primary hover:underline"
                        >
                            데모 다시 하기
                        </button>
                    </div>
                )}

                {/* Streak Info */}
                <div className="mt-4 flex items-center justify-center gap-1">
                    {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                        <div
                            key={day}
                            className={cn(
                                'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold',
                                day <= consecutiveDays
                                    ? 'bg-primary text-background'
                                    : 'bg-muted text-foreground-muted'
                            )}
                        >
                            {day}
                        </div>
                    ))}
                </div>
                <p className="text-center text-xs text-foreground-muted mt-2">
                    7일 연속 출석 시 <span className="text-primary font-bold">보너스 2000P!</span>
                </p>
            </div>
        </div>
    );
}

// ========================================
// Confetti Effect Component
// CSS 기반 폭죽 효과
// ========================================

function ConfettiEffect() {
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#A855F7', '#F59E0B', '#10B981'];
    const confettiCount = 50;

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
            {[...Array(confettiCount)].map((_, i) => {
                const color = colors[i % colors.length];
                const left = Math.random() * 100;
                const delay = Math.random() * 0.5;
                const duration = 2 + Math.random() * 2;
                const size = 6 + Math.random() * 8;
                const rotation = Math.random() * 360;

                return (
                    <motion.div
                        key={i}
                        initial={{
                            x: `${left}%`,
                            y: -20,
                            rotate: 0,
                            opacity: 1,
                        }}
                        animate={{
                            y: '100vh',
                            rotate: rotation + 720,
                            opacity: [1, 1, 0],
                        }}
                        transition={{
                            duration,
                            delay,
                            ease: 'easeIn',
                        }}
                        style={{
                            position: 'absolute',
                            left: 0,
                            width: size,
                            height: size * 0.6,
                            backgroundColor: color,
                            borderRadius: 2,
                        }}
                    />
                );
            })}
        </div>
    );
}

// Demo component
export function DailyCheckInDemo() {
    return <DailyCheckIn consecutiveDays={3} />;
}
