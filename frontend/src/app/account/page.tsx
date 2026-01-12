'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    User, Mail, Lock, Eye, EyeOff, LogIn, UserPlus,
    Crown, Gift, ChevronRight, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

// ========================================
// Account Page (Login/Register)
// 로그인 & 회원가입 통합 페이지
// ========================================

export default function AccountPage() {
    const router = useRouter();
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Form states
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [agreeTerms, setAgreeTerms] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // 데모용 시뮬레이션
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (mode === 'login') {
            // 로그인 성공 시뮬레이션
            localStorage.setItem('luxe-user', JSON.stringify({ email, name: '홍길동' }));
            router.push('/mypage');
        } else {
            // 회원가입 성공 시뮬레이션
            localStorage.setItem('luxe-user', JSON.stringify({ email, name }));
            router.push('/mypage');
        }

        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
            <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">

                {/* Left Side - Branding */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="hidden md:block space-y-8"
                >
                    <div>
                        <Link href="/" className="text-4xl font-bold">
                            <span className="text-primary">LUXE</span>STORE
                        </Link>
                        <p className="text-foreground-muted mt-2">
                            프리미엄 라이프스타일의 시작
                        </p>
                    </div>

                    <div className="space-y-6">
                        <BenefitItem
                            icon={<Crown />}
                            title="VIP 멤버십"
                            desc="등급별 최대 10% 추가 할인"
                        />
                        <BenefitItem
                            icon={<Gift />}
                            title="신규 가입 혜택"
                            desc="첫 구매 15% 할인 쿠폰 즉시 지급"
                        />
                        <BenefitItem
                            icon={<Sparkles />}
                            title="포인트 적립"
                            desc="구매 금액의 5% 포인트 적립"
                        />
                    </div>

                    {/* Decorative Element */}
                    <div className="relative h-48 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-8xl opacity-20">✨</span>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 text-center">
                            <p className="text-sm text-foreground-muted">
                                지금 가입하고 특별한 혜택을 받으세요
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side - Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md mx-auto"
                >
                    <div className="bg-card border border-border rounded-3xl p-8 shadow-2xl">
                        {/* Tab Switcher */}
                        <div className="flex bg-muted rounded-xl p-1 mb-8">
                            <button
                                onClick={() => setMode('login')}
                                className={cn(
                                    'flex-1 py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2',
                                    mode === 'login'
                                        ? 'bg-background text-foreground shadow-sm'
                                        : 'text-foreground-muted hover:text-foreground'
                                )}
                            >
                                <LogIn className="w-4 h-4" />
                                로그인
                            </button>
                            <button
                                onClick={() => setMode('register')}
                                className={cn(
                                    'flex-1 py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2',
                                    mode === 'register'
                                        ? 'bg-background text-foreground shadow-sm'
                                        : 'text-foreground-muted hover:text-foreground'
                                )}
                            >
                                <UserPlus className="w-4 h-4" />
                                회원가입
                            </button>
                        </div>

                        {/* Form */}
                        <AnimatePresence mode="wait">
                            <motion.form
                                key={mode}
                                initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: mode === 'login' ? 20 : -20 }}
                                transition={{ duration: 0.2 }}
                                onSubmit={handleSubmit}
                                className="space-y-5"
                            >
                                {/* Name (Register only) */}
                                {mode === 'register' && (
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">이름</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                                            <input
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="홍길동"
                                                required
                                                className="w-full pl-12 pr-4 py-3.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Email */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">이메일</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="example@email.com"
                                            required
                                            className="w-full pl-12 pr-4 py-3.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">비밀번호</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            required
                                            minLength={8}
                                            className="w-full pl-12 pr-12 py-3.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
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

                                {/* Confirm Password (Register only) */}
                                {mode === 'register' && (
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">비밀번호 확인</label>
                                        <div className="relative">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                                            <input
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                placeholder="••••••••"
                                                required
                                                className="w-full pl-12 pr-4 py-3.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Remember / Forgot (Login) */}
                                {mode === 'login' && (
                                    <div className="flex items-center justify-between text-sm">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" className="w-4 h-4 rounded border-border" />
                                            <span className="text-foreground-muted">로그인 유지</span>
                                        </label>
                                        <Link href="#" className="text-primary hover:underline">
                                            비밀번호 찾기
                                        </Link>
                                    </div>
                                )}

                                {/* Terms (Register) */}
                                {mode === 'register' && (
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={agreeTerms}
                                            onChange={(e) => setAgreeTerms(e.target.checked)}
                                            required
                                            className="w-4 h-4 mt-1 rounded border-border"
                                        />
                                        <span className="text-sm text-foreground-muted">
                                            <Link href="#" className="text-primary hover:underline">이용약관</Link> 및
                                            <Link href="#" className="text-primary hover:underline"> 개인정보처리방침</Link>에 동의합니다.
                                        </span>
                                    </label>
                                )}

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <span className="flex items-center gap-2">
                                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            처리 중...
                                        </span>
                                    ) : mode === 'login' ? (
                                        '로그인'
                                    ) : (
                                        '회원가입'
                                    )}
                                </Button>

                                {/* Divider */}
                                <div className="relative my-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-border" />
                                    </div>
                                    <div className="relative flex justify-center text-xs">
                                        <span className="px-4 bg-card text-foreground-muted">또는</span>
                                    </div>
                                </div>

                                {/* Social Login */}
                                <div className="grid grid-cols-3 gap-3">
                                    <SocialButton icon="🍋" label="카카오" />
                                    <SocialButton icon="🟢" label="네이버" />
                                    <SocialButton icon="🍎" label="Apple" />
                                </div>
                            </motion.form>
                        </AnimatePresence>
                    </div>

                    {/* Mobile Benefits */}
                    <div className="md:hidden mt-8 text-center text-sm text-foreground-muted">
                        <p>가입 시 첫 구매 <span className="text-primary font-bold">15% 할인</span> 쿠폰 지급!</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

// ========================================
// Components
// ========================================

function BenefitItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
                {icon}
            </div>
            <div>
                <p className="font-medium">{title}</p>
                <p className="text-sm text-foreground-muted">{desc}</p>
            </div>
        </div>
    );
}

function SocialButton({ icon, label }: { icon: string; label: string }) {
    return (
        <button
            type="button"
            className="flex items-center justify-center gap-2 py-3 px-4 bg-muted border border-border rounded-xl hover:bg-muted/80 transition-colors"
        >
            <span className="text-xl">{icon}</span>
            <span className="text-sm font-medium hidden sm:inline">{label}</span>
        </button>
    );
}
