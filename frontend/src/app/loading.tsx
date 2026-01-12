'use client';

import { motion } from 'framer-motion';

// ========================================
// Global Loading UI
// Root Layout 로딩 상태
// ========================================

export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
            >
                {/* Logo Pulse */}
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="mb-6"
                >
                    <span className="text-4xl font-bold">
                        <span className="text-primary">LUXE</span>
                        <span>STORE</span>
                    </span>
                </motion.div>

                {/* Loading Dots */}
                <div className="flex items-center justify-center gap-2">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -8, 0],
                                opacity: [0.5, 1, 0.5],
                            }}
                            transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                delay: i * 0.15,
                            }}
                            className="w-2 h-2 bg-primary rounded-full"
                        />
                    ))}
                </div>

                <p className="text-sm text-foreground-muted mt-4">로딩 중...</p>
            </motion.div>
        </div>
    );
}
