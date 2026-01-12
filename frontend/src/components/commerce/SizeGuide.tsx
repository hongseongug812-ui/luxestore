'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Ruler, User } from 'lucide-react';
import { sizeGuides, type SizeGuide } from '@/lib/mockData';
import { cn } from '@/lib/utils';

// ========================================
// Size Guide Modal
// ========================================

interface SizeGuideModalProps {
    isOpen: boolean;
    onClose: () => void;
    category: string;
}

export function SizeGuideModal({ isOpen, onClose, category }: SizeGuideModalProps) {
    const guide = sizeGuides[category];
    const [selectedSize, setSelectedSize] = useState<string | null>(null);

    if (!guide) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 md:w-full md:max-w-2xl md:max-h-[90vh] overflow-auto bg-background rounded-2xl shadow-2xl"
                    >
                        {/* Header */}
                        <div className="sticky top-0 flex items-center justify-between p-4 border-b border-border bg-background z-10">
                            <div className="flex items-center gap-2">
                                <Ruler className="w-5 h-5 text-primary" />
                                <h2 className="text-lg font-bold">사이즈 가이드</h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Model Info */}
                            {guide.modelInfo && (
                                <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl border border-primary/20">
                                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                        <User className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-medium">모델 착용 정보</p>
                                        <p className="text-sm text-foreground-muted">
                                            키 {guide.modelInfo.height} / 몸무게 {guide.modelInfo.weight} /
                                            <span className="text-primary font-medium"> {guide.modelInfo.wearingSize} 사이즈 착용</span>
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Size Selection */}
                            <div>
                                <p className="text-sm text-foreground-muted mb-3">사이즈를 선택하면 상세 치수를 확인할 수 있습니다</p>
                                <div className="flex gap-2">
                                    {guide.sizes.map((size) => (
                                        <button
                                            key={size.name}
                                            onClick={() => setSelectedSize(
                                                selectedSize === size.name ? null : size.name
                                            )}
                                            className={cn(
                                                'px-4 py-2 rounded-lg font-medium transition-colors',
                                                selectedSize === size.name
                                                    ? 'bg-primary text-background'
                                                    : 'bg-muted hover:bg-muted/80'
                                            )}
                                        >
                                            {size.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Size Table */}
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-border">
                                            <th className="py-3 px-4 text-left font-medium">사이즈</th>
                                            {guide.sizes[0].chest && <th className="py-3 px-4 text-center font-medium">가슴</th>}
                                            {guide.sizes[0].shoulder && <th className="py-3 px-4 text-center font-medium">어깨</th>}
                                            {guide.sizes[0].length && <th className="py-3 px-4 text-center font-medium">총장</th>}
                                            {guide.sizes[0].sleeve && <th className="py-3 px-4 text-center font-medium">소매</th>}
                                            {guide.sizes[0].waist && <th className="py-3 px-4 text-center font-medium">허리</th>}
                                            {guide.sizes[0].hip && <th className="py-3 px-4 text-center font-medium">엉덩이</th>}
                                            {guide.sizes[0].thigh && <th className="py-3 px-4 text-center font-medium">허벅지</th>}
                                            {guide.sizes[0].inseam && <th className="py-3 px-4 text-center font-medium">밑위</th>}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {guide.sizes.map((size) => (
                                            <tr
                                                key={size.name}
                                                className={cn(
                                                    'border-b border-border transition-colors',
                                                    selectedSize === size.name && 'bg-primary/5'
                                                )}
                                            >
                                                <td className="py-3 px-4 font-medium">{size.name}</td>
                                                {size.chest && <td className="py-3 px-4 text-center">{size.chest}</td>}
                                                {size.shoulder && <td className="py-3 px-4 text-center">{size.shoulder}</td>}
                                                {size.length && <td className="py-3 px-4 text-center">{size.length}</td>}
                                                {size.sleeve && <td className="py-3 px-4 text-center">{size.sleeve}</td>}
                                                {size.waist && <td className="py-3 px-4 text-center">{size.waist}</td>}
                                                {size.hip && <td className="py-3 px-4 text-center">{size.hip}</td>}
                                                {size.thigh && <td className="py-3 px-4 text-center">{size.thigh}</td>}
                                                {size.inseam && <td className="py-3 px-4 text-center">{size.inseam}</td>}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <p className="text-xs text-foreground-muted mt-2">* 단위: cm / 측정 방법에 따라 1-3cm 오차가 발생할 수 있습니다.</p>
                            </div>

                            {/* Measurement Tips */}
                            <div className="p-4 bg-muted rounded-xl">
                                <p className="font-medium mb-2">📏 측정 팁</p>
                                <ul className="text-sm text-foreground-muted space-y-1">
                                    <li>• 가슴: 겨드랑이 밑 가장 두꺼운 부분을 수평으로 측정</li>
                                    <li>• 어깨: 어깨 끝에서 끝까지 직선 거리</li>
                                    <li>• 총장: 어깨 끝에서 밑단까지의 길이</li>
                                    <li>• 소매: 어깨 끝에서 소매 끝까지의 길이</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

// ========================================
// Size Guide Trigger Button
// ========================================

interface SizeGuideTriggerProps {
    category: string;
}

export function SizeGuideTrigger({ category }: SizeGuideTriggerProps) {
    const [isOpen, setIsOpen] = useState(false);

    // 사이즈 가이드가 없는 카테고리는 버튼 숨김
    if (!sizeGuides[category]) return null;

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-1 text-sm text-primary hover:underline"
            >
                <Ruler className="w-4 h-4" />
                사이즈 가이드
            </button>
            <SizeGuideModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                category={category}
            />
        </>
    );
}
