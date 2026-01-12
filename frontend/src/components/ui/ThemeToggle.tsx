'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

// ========================================
// ThemeToggle Component
// 다크모드/라이트모드 토글 버튼
// ========================================

export function ThemeToggle({ className }: { className?: string }) {
    const [isDark, setIsDark] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // 초기 테마 확인
        const saved = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (saved === 'dark' || (!saved && prefersDark)) {
            setIsDark(true);
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleTheme = () => {
        const newValue = !isDark;
        setIsDark(newValue);

        if (newValue) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    };

    // 하이드레이션 불일치 방지
    if (!mounted) {
        return (
            <div className={cn('w-10 h-10 rounded-xl bg-card', className)} />
        );
    }

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className={cn(
                'relative p-2.5 rounded-xl',
                'bg-card border border-border',
                'hover:border-primary/30 hover:bg-card-hover',
                'transition-colors duration-200',
                className
            )}
            aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
        >
            <motion.div
                initial={false}
                animate={{ rotate: isDark ? 180 : 0 }}
                transition={{ duration: 0.3 }}
            >
                {isDark ? (
                    <Moon className="w-5 h-5 text-primary" />
                ) : (
                    <Sun className="w-5 h-5 text-primary" />
                )}
            </motion.div>
        </motion.button>
    );
}
