'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// ========================================
// Optimized Image Component
// Lazy loading + placeholder + error handling
// ========================================

interface OptimizedImageProps extends Omit<ImageProps, 'onLoad' | 'onError'> {
    fallback?: string;
    showSkeleton?: boolean;
}

export function OptimizedImage({
    src,
    alt,
    fallback = '/placeholder.jpg',
    showSkeleton = true,
    className,
    ...props
}: OptimizedImageProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);

    return (
        <div className={cn('relative overflow-hidden', className)}>
            {/* Skeleton Loader */}
            {showSkeleton && isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-muted animate-pulse"
                />
            )}

            <Image
                src={error ? fallback : src}
                alt={alt}
                className={cn(
                    'transition-opacity duration-300',
                    isLoading ? 'opacity-0' : 'opacity-100'
                )}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                    setError(true);
                    setIsLoading(false);
                }}
                {...props}
            />
        </div>
    );
}

// ========================================
// Image with Blur Placeholder
// ========================================

interface BlurImageProps extends Omit<ImageProps, 'placeholder' | 'blurDataURL'> {
    blurHash?: string;
}

export function BlurImage({
    src,
    alt,
    blurHash,
    className,
    ...props
}: BlurImageProps) {
    // Default blur placeholder (1x1 gray pixel)
    const defaultBlur = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

    return (
        <Image
            src={src}
            alt={alt}
            placeholder="blur"
            blurDataURL={blurHash || defaultBlur}
            className={className}
            {...props}
        />
    );
}

// ========================================
// Lazy Image (Intersection Observer)
// ========================================

import { useEffect, useRef } from 'react';

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    src: string;
    alt: string;
    placeholderSrc?: string;
}

export function LazyImage({
    src,
    alt,
    placeholderSrc,
    className,
    ...props
}: LazyImageProps) {
    const imgRef = useRef<HTMLImageElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '50px' }
        );

        if (imgRef.current) {
            observer.observe(imgRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={imgRef} className={cn('relative overflow-hidden', className)}>
            {!isLoaded && (
                <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            {isVisible && (
                <img
                    src={src}
                    alt={alt}
                    onLoad={() => setIsLoaded(true)}
                    className={cn(
                        'w-full h-full object-cover transition-opacity duration-300',
                        isLoaded ? 'opacity-100' : 'opacity-0'
                    )}
                    loading="lazy"
                    {...props}
                />
            )}
        </div>
    );
}
