'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Star, ThumbsUp, ChevronDown, Camera, CheckCircle, User } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { mockReviews, type Review } from '@/lib/mockData';
import { cn } from '@/lib/utils';

// ========================================
// Product Review Section
// ========================================

interface ReviewSectionProps {
    productId: string;
    rating: number;
    reviewCount: number;
}

type SortOption = 'latest' | 'helpful' | 'rating-high' | 'rating-low';

export function ReviewSection({ productId, rating, reviewCount }: ReviewSectionProps) {
    const [sortBy, setSortBy] = useState<SortOption>('helpful');
    const [showPhotoOnly, setShowPhotoOnly] = useState(false);
    const [expandedReview, setExpandedReview] = useState<string | null>(null);

    const reviews = useMemo(() => {
        let filtered = mockReviews.filter(r => r.productId === productId);

        if (showPhotoOnly) {
            filtered = filtered.filter(r => r.images && r.images.length > 0);
        }

        switch (sortBy) {
            case 'latest':
                return filtered.sort((a, b) =>
                    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                );
            case 'helpful':
                return filtered.sort((a, b) => b.helpful - a.helpful);
            case 'rating-high':
                return filtered.sort((a, b) => b.rating - a.rating);
            case 'rating-low':
                return filtered.sort((a, b) => a.rating - b.rating);
            default:
                return filtered;
        }
    }, [productId, sortBy, showPhotoOnly]);

    // 평점 분포 계산
    const ratingDistribution = useMemo(() => {
        const dist = [0, 0, 0, 0, 0];
        mockReviews
            .filter(r => r.productId === productId)
            .forEach(r => dist[r.rating - 1]++);
        return dist.reverse();
    }, [productId]);

    const totalReviews = ratingDistribution.reduce((a, b) => a + b, 0);

    return (
        <div className="py-8 border-t border-border">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">
                    리뷰 <span className="text-primary">({reviewCount})</span>
                </h2>
                <Button variant="outline" size="sm">
                    리뷰 작성하기
                </Button>
            </div>

            {/* Rating Summary */}
            <div className="grid md:grid-cols-2 gap-6 p-6 bg-card rounded-2xl border border-border mb-6">
                {/* Average Score */}
                <div className="text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2">
                        <span className="text-5xl font-bold">{rating}</span>
                        <div>
                            <div className="flex">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        className={cn(
                                            'w-5 h-5',
                                            star <= Math.round(rating)
                                                ? 'fill-yellow-400 text-yellow-400'
                                                : 'text-gray-300'
                                        )}
                                    />
                                ))}
                            </div>
                            <p className="text-sm text-foreground-muted mt-1">
                                {reviewCount}개의 리뷰
                            </p>
                        </div>
                    </div>
                </div>

                {/* Rating Distribution */}
                <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((stars, index) => {
                        const count = ratingDistribution[index];
                        const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                        return (
                            <div key={stars} className="flex items-center gap-2 text-sm">
                                <span className="w-8">{stars}점</span>
                                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${percentage}%` }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="h-full bg-primary rounded-full"
                                    />
                                </div>
                                <span className="w-8 text-right text-foreground-muted">{count}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
                <button
                    onClick={() => setShowPhotoOnly(!showPhotoOnly)}
                    className={cn(
                        'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors',
                        showPhotoOnly
                            ? 'bg-primary text-background'
                            : 'bg-muted hover:bg-muted/80'
                    )}
                >
                    <Camera className="w-4 h-4" />
                    포토 리뷰
                </button>

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="px-4 py-2 bg-muted rounded-full text-sm font-medium focus:ring-2 focus:ring-primary outline-none"
                >
                    <option value="helpful">도움순</option>
                    <option value="latest">최신순</option>
                    <option value="rating-high">평점 높은순</option>
                    <option value="rating-low">평점 낮은순</option>
                </select>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
                {reviews.length === 0 ? (
                    <div className="py-12 text-center text-foreground-muted">
                        <p>아직 리뷰가 없습니다.</p>
                        <p className="text-sm mt-1">첫 번째 리뷰를 작성해보세요!</p>
                    </div>
                ) : (
                    reviews.map((review) => (
                        <ReviewCard
                            key={review.id}
                            review={review}
                            isExpanded={expandedReview === review.id}
                            onToggle={() => setExpandedReview(
                                expandedReview === review.id ? null : review.id
                            )}
                        />
                    ))
                )}
            </div>

            {/* Load More */}
            {reviews.length > 0 && (
                <div className="mt-6 text-center">
                    <Button variant="outline">
                        리뷰 더보기
                        <ChevronDown className="w-4 h-4 ml-1" />
                    </Button>
                </div>
            )}
        </div>
    );
}

// ========================================
// Review Card Component
// ========================================

interface ReviewCardProps {
    review: Review;
    isExpanded: boolean;
    onToggle: () => void;
}

function ReviewCard({ review, isExpanded, onToggle }: ReviewCardProps) {
    const [isHelpful, setIsHelpful] = useState(false);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
    };

    return (
        <motion.div
            layout
            className="p-5 bg-card border border-border rounded-xl"
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-foreground-muted" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="font-medium">{review.userName}</span>
                            {review.purchaseVerified && (
                                <span className="flex items-center gap-1 text-xs text-green-500">
                                    <CheckCircle className="w-3 h-3" />
                                    구매인증
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-foreground-muted">
                            <div className="flex">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        className={cn(
                                            'w-3 h-3',
                                            star <= review.rating
                                                ? 'fill-yellow-400 text-yellow-400'
                                                : 'text-gray-300'
                                        )}
                                    />
                                ))}
                            </div>
                            <span>·</span>
                            <span>{formatDate(review.createdAt)}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* User Info */}
            {(review.size || review.height) && (
                <div className="flex flex-wrap gap-2 mb-3">
                    {review.size && (
                        <span className="px-2 py-1 bg-muted rounded text-xs">
                            사이즈: {review.size}
                        </span>
                    )}
                    {review.height && (
                        <span className="px-2 py-1 bg-muted rounded text-xs">
                            키: {review.height}
                        </span>
                    )}
                    {review.weight && (
                        <span className="px-2 py-1 bg-muted rounded text-xs">
                            몸무게: {review.weight}
                        </span>
                    )}
                </div>
            )}

            {/* Content */}
            <p className={cn(
                'text-sm leading-relaxed mb-3',
                !isExpanded && review.content.length > 150 && 'line-clamp-3'
            )}>
                {review.content}
            </p>

            {review.content.length > 150 && (
                <button
                    onClick={onToggle}
                    className="text-sm text-primary hover:underline mb-3"
                >
                    {isExpanded ? '접기' : '더보기'}
                </button>
            )}

            {/* Images */}
            {review.images && review.images.length > 0 && (
                <div className="flex gap-2 mb-4">
                    {review.images.map((img, index) => (
                        <div
                            key={index}
                            className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted"
                        >
                            <Image
                                src={img}
                                alt={`리뷰 이미지 ${index + 1}`}
                                fill
                                className="object-cover"
                            />
                        </div>
                    ))}
                </div>
            )}

            {/* Actions */}
            <button
                onClick={() => setIsHelpful(!isHelpful)}
                className={cn(
                    'flex items-center gap-1 text-sm transition-colors',
                    isHelpful ? 'text-primary' : 'text-foreground-muted hover:text-foreground'
                )}
            >
                <ThumbsUp className={cn('w-4 h-4', isHelpful && 'fill-current')} />
                <span>도움돼요 ({review.helpful + (isHelpful ? 1 : 0)})</span>
            </button>
        </motion.div>
    );
}
