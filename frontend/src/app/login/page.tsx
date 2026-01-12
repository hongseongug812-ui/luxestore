'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

// ========================================
// Login Page
// ========================================

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Mock login - 실제로는 API 호출
        await new Promise(resolve => setTimeout(resolve, 1500));

        // 데모용: 아무 이메일/비밀번호로 로그인 성공
        if (email && password.length >= 6) {
            localStorage.setItem('user', JSON.stringify({
                email,
                name: '홍길동',
                level: 'Gold',
                points: 12500
            }));
            router.push('/mypage');
        } else {
            setError('이메일과 비밀번호를 확인해주세요.');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Header */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block text-3xl font-bold mb-2">
                        <span className="text-primary">LUXE</span>
                        <span>STORE</span>
                    </Link>
                    <h1 className="text-xl font-medium text-foreground-muted">
                        로그인
                    </h1>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-2">이메일</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="example@email.com"
                                required
                                className={cn(
                                    'w-full pl-12 pr-4 py-3 bg-muted border border-border rounded-xl',
                                    'focus:ring-2 focus:ring-primary focus:border-primary outline-none',
                                    'transition-colors'
                                )}
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-2">비밀번호</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="6자 이상 입력"
                                required
                                minLength={6}
                                className={cn(
                                    'w-full pl-12 pr-12 py-3 bg-muted border border-border rounded-xl',
                                    'focus:ring-2 focus:ring-primary focus:border-primary outline-none',
                                    'transition-colors'
                                )}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground-muted hover:text-foreground"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-sm"
                        >
                            {error}
                        </motion.p>
                    )}

                    {/* Forgot Password */}
                    <div className="flex justify-end">
                        <Link href="/forgot-password" className="text-sm text-primary hover:underline">
                            비밀번호를 잊으셨나요?
                        </Link>
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        fullWidth
                        size="lg"
                        disabled={isLoading}
                        className="relative"
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                로그인
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </>
                        )}
                    </Button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-sm text-foreground-muted">또는</span>
                    <div className="flex-1 h-px bg-border" />
                </div>

                {/* Social Login */}
                <div className="space-y-3">
                    <button className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#FEE500] text-[#3C1E1E] rounded-xl font-medium hover:brightness-95 transition-all">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 3C6.48 3 2 6.48 2 10.8c0 2.76 1.84 5.18 4.6 6.54-.2.76-.72 2.76-.84 3.2-.14.54.2.54.42.4.18-.12 2.82-1.92 4-2.72.6.08 1.2.12 1.82.12 5.52 0 10-3.48 10-7.54C22 6.48 17.52 3 12 3z" />
                        </svg>
                        카카오로 시작하기
                    </button>
                    <button className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#03C75A] text-white rounded-xl font-medium hover:brightness-95 transition-all">
                        <span className="font-bold text-lg">N</span>
                        네이버로 시작하기
                    </button>
                </div>

                {/* Sign Up Link */}
                <p className="text-center mt-8 text-foreground-muted">
                    아직 회원이 아니신가요?{' '}
                    <Link href="/register" className="text-primary font-medium hover:underline">
                        회원가입
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}
