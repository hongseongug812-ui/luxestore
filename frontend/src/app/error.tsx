'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

// ========================================
// Global Error Page
// ========================================

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log error to console (in production, send to error tracking service)
        console.error('Application error:', error);
    }, [error]);

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <div className="text-center">
                {/* Icon */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="w-20 h-20 mx-auto mb-6 bg-red-500/10 rounded-full flex items-center justify-center"
                >
                    <AlertTriangle className="w-10 h-10 text-red-500" />
                </motion.div>

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h1 className="text-2xl md:text-3xl font-bold mb-3">
                        문제가 발생했습니다
                    </h1>
                    <p className="text-foreground-muted mb-2 max-w-md mx-auto">
                        페이지를 로드하는 중 오류가 발생했습니다.
                    </p>
                    <p className="text-xs text-foreground-muted mb-8">
                        문제가 계속되면 고객센터로 문의해주세요.
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3"
                >
                    <Button onClick={reset} className="flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        다시 시도
                    </Button>
                    <Link href="/">
                        <Button variant="outline" className="flex items-center gap-2">
                            <Home className="w-4 h-4" />
                            홈으로 가기
                        </Button>
                    </Link>
                </motion.div>

                {/* Error Details (Development) */}
                {process.env.NODE_ENV === 'development' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-8 p-4 bg-muted rounded-lg text-left max-w-lg mx-auto"
                    >
                        <p className="text-xs font-mono text-foreground-muted break-all">
                            {error.message}
                        </p>
                        {error.digest && (
                            <p className="text-xs font-mono text-foreground-muted mt-2">
                                Digest: {error.digest}
                            </p>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
    );
}
