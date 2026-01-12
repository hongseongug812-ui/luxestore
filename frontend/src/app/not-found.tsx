'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// ========================================
// 404 Not Found Page
// ========================================

export default function NotFoundPage() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <div className="text-center">
                {/* Animated 404 */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="mb-8"
                >
                    <span className="text-[120px] md:text-[180px] font-bold leading-none text-primary/20">
                        404
                    </span>
                </motion.div>

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h1 className="text-2xl md:text-3xl font-bold mb-3">
                        페이지를 찾을 수 없습니다
                    </h1>
                    <p className="text-foreground-muted mb-8 max-w-md mx-auto">
                        요청하신 페이지가 삭제되었거나 주소가 변경되었을 수 있습니다.
                        주소를 다시 확인해주세요.
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3"
                >
                    <Link href="/">
                        <Button className="flex items-center gap-2">
                            <Home className="w-4 h-4" />
                            홈으로 가기
                        </Button>
                    </Link>
                    <Link href="/products">
                        <Button variant="outline" className="flex items-center gap-2">
                            <Search className="w-4 h-4" />
                            상품 둘러보기
                        </Button>
                    </Link>
                </motion.div>

                {/* Back Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8"
                >
                    <button
                        onClick={() => window.history.back()}
                        className="inline-flex items-center gap-1 text-sm text-foreground-muted hover:text-primary transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        이전 페이지로
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
