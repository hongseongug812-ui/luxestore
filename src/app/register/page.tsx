'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, User, Phone, Check, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

// ========================================
// Register Page
// ========================================

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        passwordConfirm: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [agreements, setAgreements] = useState({
        all: false,
        terms: false,
        privacy: false,
        marketing: false,
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleAgreementChange = (key: string, checked: boolean) => {
        if (key === 'all') {
            setAgreements({
                all: checked,
                terms: checked,
                privacy: checked,
                marketing: checked,
            });
        } else {
            const newAgreements = { ...agreements, [key]: checked };
            newAgreements.all = newAgreements.terms && newAgreements.privacy && newAgreements.marketing;
            setAgreements(newAgreements);
        }
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = '이름을 입력해주세요.';
        }
        if (!formData.email.includes('@')) {
            newErrors.email = '올바른 이메일을 입력해주세요.';
        }
        if (formData.phone && !/^01[0-9]{8,9}$/.test(formData.phone.replace(/-/g, ''))) {
            newErrors.phone = '올바른 휴대폰 번호를 입력해주세요.';
        }
        if (formData.password.length < 6) {
            newErrors.password = '비밀번호는 6자 이상이어야 합니다.';
        }
        if (formData.password !== formData.passwordConfirm) {
            newErrors.passwordConfirm = '비밀번호가 일치하지 않습니다.';
        }
        if (!agreements.terms || !agreements.privacy) {
            newErrors.agreements = '필수 약관에 동의해주세요.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setIsLoading(true);

        // Mock registration
        await new Promise(resolve => setTimeout(resolve, 1500));

        localStorage.setItem('user', JSON.stringify({
            email: formData.email,
            name: formData.name,
            level: 'Silver',
            points: 1000, // 신규 가입 포인트
        }));

        router.push('/mypage?welcome=true');
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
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
                        회원가입
                    </h1>
                    <p className="text-sm text-foreground-muted mt-2">
                        가입 즉시 <span className="text-primary font-bold">1,000P</span> 적립!
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium mb-2">이름 *</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                placeholder="홍길동"
                                className={cn(
                                    'w-full pl-12 pr-4 py-3 bg-muted border rounded-xl outline-none transition-colors',
                                    errors.name ? 'border-red-500' : 'border-border focus:ring-2 focus:ring-primary focus:border-primary'
                                )}
                            />
                        </div>
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-2">이메일 *</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                placeholder="example@email.com"
                                className={cn(
                                    'w-full pl-12 pr-4 py-3 bg-muted border rounded-xl outline-none transition-colors',
                                    errors.email ? 'border-red-500' : 'border-border focus:ring-2 focus:ring-primary focus:border-primary'
                                )}
                            />
                        </div>
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-sm font-medium mb-2">휴대폰 번호</label>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => handleChange('phone', e.target.value)}
                                placeholder="01012345678"
                                className={cn(
                                    'w-full pl-12 pr-4 py-3 bg-muted border rounded-xl outline-none transition-colors',
                                    errors.phone ? 'border-red-500' : 'border-border focus:ring-2 focus:ring-primary focus:border-primary'
                                )}
                            />
                        </div>
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-2">비밀번호 *</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={(e) => handleChange('password', e.target.value)}
                                placeholder="6자 이상"
                                className={cn(
                                    'w-full pl-12 pr-12 py-3 bg-muted border rounded-xl outline-none transition-colors',
                                    errors.password ? 'border-red-500' : 'border-border focus:ring-2 focus:ring-primary focus:border-primary'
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
                        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                    </div>

                    {/* Password Confirm */}
                    <div>
                        <label className="block text-sm font-medium mb-2">비밀번호 확인 *</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={formData.passwordConfirm}
                                onChange={(e) => handleChange('passwordConfirm', e.target.value)}
                                placeholder="비밀번호 재입력"
                                className={cn(
                                    'w-full pl-12 pr-4 py-3 bg-muted border rounded-xl outline-none transition-colors',
                                    errors.passwordConfirm ? 'border-red-500' : 'border-border focus:ring-2 focus:ring-primary focus:border-primary'
                                )}
                            />
                        </div>
                        {errors.passwordConfirm && <p className="text-red-500 text-sm mt-1">{errors.passwordConfirm}</p>}
                    </div>

                    {/* Agreements */}
                    <div className="pt-4 space-y-3">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <Checkbox
                                checked={agreements.all}
                                onChange={(checked) => handleAgreementChange('all', checked)}
                            />
                            <span className="font-medium">전체 동의</span>
                        </label>
                        <div className="h-px bg-border" />
                        <label className="flex items-center gap-3 cursor-pointer">
                            <Checkbox
                                checked={agreements.terms}
                                onChange={(checked) => handleAgreementChange('terms', checked)}
                            />
                            <span className="text-sm">
                                <span className="text-red-500">[필수]</span> 이용약관 동의
                            </span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <Checkbox
                                checked={agreements.privacy}
                                onChange={(checked) => handleAgreementChange('privacy', checked)}
                            />
                            <span className="text-sm">
                                <span className="text-red-500">[필수]</span> 개인정보 처리방침 동의
                            </span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <Checkbox
                                checked={agreements.marketing}
                                onChange={(checked) => handleAgreementChange('marketing', checked)}
                            />
                            <span className="text-sm">
                                <span className="text-foreground-muted">[선택]</span> 마케팅 정보 수신 동의
                            </span>
                        </label>
                        {errors.agreements && <p className="text-red-500 text-sm">{errors.agreements}</p>}
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        fullWidth
                        size="lg"
                        disabled={isLoading}
                        className="mt-6"
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                가입하기
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </>
                        )}
                    </Button>
                </form>

                {/* Login Link */}
                <p className="text-center mt-6 text-foreground-muted">
                    이미 회원이신가요?{' '}
                    <Link href="/login" className="text-primary font-medium hover:underline">
                        로그인
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}

// Custom Checkbox
function Checkbox({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
    return (
        <button
            type="button"
            onClick={() => onChange(!checked)}
            className={cn(
                'w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors',
                checked
                    ? 'bg-primary border-primary'
                    : 'border-border hover:border-primary/50'
            )}
        >
            {checked && <Check className="w-3 h-3 text-background" />}
        </button>
    );
}
