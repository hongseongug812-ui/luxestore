'use client';

import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

// ========================================
// BentoGrid Component
// 도시락 통 스타일 비대칭 그리드 레이아웃
// Mobile: 세로 스크롤 | Desktop: 벤토 배치
// ========================================

interface BentoGridProps {
    children: React.ReactNode;
    className?: string;
    columns?: 2 | 3 | 4;
    gap?: 'sm' | 'md' | 'lg';
}

const gapStyles = {
    sm: 'gap-2 md:gap-3',
    md: 'gap-3 md:gap-4',
    lg: 'gap-4 md:gap-6',
};

const columnStyles = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
};

export function BentoGrid({
    children,
    className,
    columns = 4,
    gap = 'md',
}: BentoGridProps) {
    return (
        <div
            className={cn(
                'grid',
                columnStyles[columns],
                gapStyles[gap],
                className
            )}
        >
            {children}
        </div>
    );
}

// ========================================
// BentoGridItem Component
// 개별 그리드 아이템 (span 옵션 + 애니메이션)
// ========================================

type BentoSize = 'default' | 'wide' | 'tall' | 'large';

interface BentoGridItemProps {
    children: React.ReactNode;
    className?: string;
    size?: BentoSize;
    index?: number;
    featured?: boolean;
    interactive?: boolean;
}

const sizeStyles: Record<BentoSize, string> = {
    default: '',
    wide: 'sm:col-span-2',
    tall: 'sm:row-span-2',
    large: 'sm:col-span-2 sm:row-span-2',
};

// 스태거 애니메이션
const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 20,
        scale: 0.95,
    },
    visible: (index: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.4,
            delay: index * 0.08,
            ease: [0.25, 0.46, 0.45, 0.94],
        },
    }),
};

export function BentoGridItem({
    children,
    className,
    size = 'default',
    index = 0,
    featured = false,
    interactive = true,
}: BentoGridItemProps) {
    return (
        <motion.div
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={itemVariants}
            whileHover={interactive ? { y: -4, transition: { duration: 0.2 } } : undefined}
            className={cn(
                'relative overflow-hidden rounded-2xl md:rounded-3xl',
                'bg-card border border-border',
                'transition-all duration-300',
                // 호버 효과
                interactive && 'hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5',
                // Featured 스타일
                featured && 'ring-2 ring-primary/20 ring-offset-2 ring-offset-background',
                // 사이즈
                sizeStyles[size],
                className
            )}
        >
            {children}
        </motion.div>
    );
}

// ========================================
// BentoCard Component
// 미리 스타일된 벤토 카드
// ========================================

interface BentoCardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    description?: string;
    icon?: React.ReactNode;
    size?: BentoSize;
    index?: number;
    href?: string;
    gradient?: boolean;
}

export function BentoCard({
    children,
    className,
    title,
    description,
    icon,
    size = 'default',
    index = 0,
    gradient = false,
}: BentoCardProps) {
    return (
        <BentoGridItem size={size} index={index} className={className}>
            <div
                className={cn(
                    'relative h-full p-5 md:p-6',
                    'flex flex-col',
                    gradient && 'bg-gradient-to-br from-card via-card to-background-tertiary'
                )}
            >
                {/* 아이콘 */}
                {icon && (
                    <div className="mb-4 p-3 w-fit rounded-xl bg-primary/10 text-primary">
                        {icon}
                    </div>
                )}

                {/* 타이틀 */}
                {title && (
                    <h3 className="text-lg md:text-xl font-semibold mb-2 text-foreground">
                        {title}
                    </h3>
                )}

                {/* 설명 */}
                {description && (
                    <p className="text-sm text-foreground-muted mb-4 line-clamp-2">
                        {description}
                    </p>
                )}

                {/* 컨텐츠 */}
                <div className="flex-1">
                    {children}
                </div>
            </div>
        </BentoGridItem>
    );
}

// ========================================
// HeroSection Component
// 메인 배너 섹션
// ========================================

interface HeroSectionProps {
    title: React.ReactNode;
    subtitle?: string;
    backgroundImage?: string;
    children?: React.ReactNode;
    className?: string;
    overlay?: boolean;
}

export function HeroSection({
    title,
    subtitle,
    backgroundImage,
    children,
    className,
    overlay = true,
}: HeroSectionProps) {
    return (
        <section
            className={cn(
                'relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center',
                'overflow-hidden',
                className
            )}
        >
            {/* 배경 */}
            {backgroundImage && (
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${backgroundImage})` }}
                >
                    {overlay && (
                        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
                    )}
                </div>
            )}

            {/* 콘텐츠 */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative z-10 text-center px-6 max-w-4xl mx-auto"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                >
                    {title}
                </motion.h1>

                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="mt-4 md:mt-6 text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto"
                    >
                        {subtitle}
                    </motion.p>
                )}

                {children && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="mt-8"
                    >
                        {children}
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
}

// ========================================
// Section Component
// 섹션 wrapper
// ========================================

interface SectionProps {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
    className?: string;
    containerClassName?: string;
    action?: React.ReactNode;
}

export function Section({
    children,
    title,
    subtitle,
    className,
    containerClassName,
    action,
}: SectionProps) {
    return (
        <section className={cn('py-12 md:py-20', className)}>
            <div className={cn('max-w-7xl mx-auto px-4 md:px-6', containerClassName)}>
                {(title || subtitle || action) && (
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 md:mb-12 gap-4">
                        <div>
                            {title && (
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="text-2xl md:text-3xl font-bold text-foreground"
                                >
                                    {title}
                                </motion.h2>
                            )}
                            {subtitle && (
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="mt-2 text-foreground-muted"
                                >
                                    {subtitle}
                                </motion.p>
                            )}
                        </div>
                        {action && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                            >
                                {action}
                            </motion.div>
                        )}
                    </div>
                )}
                {children}
            </div>
        </section>
    );
}
