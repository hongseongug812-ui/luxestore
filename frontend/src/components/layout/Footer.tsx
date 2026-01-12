'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Instagram,
    Youtube,
    MessageCircle,
    Phone,
    Mail,
    MapPin,
    CreditCard,
    Truck,
    ShieldCheck,
    ChevronUp
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ========================================
// Footer Component
// 회사 정보, 링크, SNS, 결제수단
// ========================================

const FOOTER_LINKS = {
    shop: [
        { label: '전체 상품', href: '/products' },
        { label: '신상품', href: '/products?category=new' },
        { label: '베스트', href: '/products?category=best' },
        { label: '세일', href: '/products?category=sale' },
    ],
    support: [
        { label: '자주 묻는 질문', href: '/faq' },
        { label: '배송 안내', href: '/shipping' },
        { label: '교환/반품', href: '/returns' },
        { label: '1:1 문의', href: '/contact' },
    ],
    policy: [
        { label: '이용약관', href: '/terms' },
        { label: '개인정보처리방침', href: '/privacy' },
        { label: '청소년보호정책', href: '/youth-policy' },
    ],
};

const SOCIAL_LINKS = [
    { label: 'Instagram', icon: Instagram, href: 'https://instagram.com', color: 'hover:text-pink-500' },
    { label: 'YouTube', icon: Youtube, href: 'https://youtube.com', color: 'hover:text-red-500' },
    { label: 'KakaoTalk', icon: MessageCircle, href: 'https://pf.kakao.com', color: 'hover:text-yellow-400' },
];

const PAYMENT_METHODS = [
    { label: 'Visa', src: '/payments/visa.svg' },
    { label: 'Mastercard', src: '/payments/mastercard.svg' },
    { label: 'Kakao Pay', src: '/payments/kakaopay.svg' },
    { label: 'Naver Pay', src: '/payments/naverpay.svg' },
    { label: 'Toss', src: '/payments/toss.svg' },
];

export function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-card border-t border-border mt-auto">
            {/* Benefits Bar */}
            <div className="border-b border-border">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center gap-3 justify-center md:justify-start">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Truck className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="font-medium text-sm">무료 배송</p>
                                <p className="text-xs text-foreground-muted">50,000원 이상 구매 시</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 justify-center">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <ShieldCheck className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="font-medium text-sm">안전 결제</p>
                                <p className="text-xs text-foreground-muted">SSL 암호화 보안</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 justify-center md:justify-end">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <CreditCard className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="font-medium text-sm">간편 결제</p>
                                <p className="text-xs text-foreground-muted">다양한 결제 수단</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 py-10">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {/* Logo & Contact */}
                    <div className="col-span-2">
                        <Link href="/" className="text-2xl font-bold inline-block mb-4">
                            <span className="text-primary">LUXE</span>
                            <span>STORE</span>
                        </Link>
                        <p className="text-sm text-foreground-muted mb-4 max-w-xs">
                            2025 트렌드를 선도하는 프리미엄 라이프스타일 쇼핑몰.
                            엄선된 상품과 특별한 경험을 제공합니다.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2 text-foreground-muted">
                                <Phone className="w-4 h-4" />
                                <span>1588-0000</span>
                                <span className="text-xs">(평일 09:00-18:00)</span>
                            </div>
                            <div className="flex items-center gap-2 text-foreground-muted">
                                <Mail className="w-4 h-4" />
                                <span>help@luxestore.com</span>
                            </div>
                            <div className="flex items-center gap-2 text-foreground-muted">
                                <MapPin className="w-4 h-4" />
                                <span>서울특별시 강남구 테헤란로 123</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-3 mt-4">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn(
                                        'p-2 bg-muted rounded-lg text-foreground-muted transition-colors',
                                        social.color
                                    )}
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h3 className="font-bold mb-4">쇼핑</h3>
                        <ul className="space-y-2">
                            {FOOTER_LINKS.shop.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-foreground-muted hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h3 className="font-bold mb-4">고객 지원</h3>
                        <ul className="space-y-2">
                            {FOOTER_LINKS.support.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-foreground-muted hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Policy Links */}
                    <div>
                        <h3 className="font-bold mb-4">정책</h3>
                        <ul className="space-y-2">
                            {FOOTER_LINKS.policy.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-foreground-muted hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-border">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        {/* Company Info */}
                        <div className="text-xs text-foreground-muted text-center md:text-left">
                            <p className="mb-1">
                                (주)럭스스토어 | 대표: 홍길동 | 사업자등록번호: 123-45-67890
                            </p>
                            <p>
                                통신판매업신고: 2025-서울강남-00000 | 개인정보관리책임자: 김보안
                            </p>
                            <p className="mt-2">
                                © 2025 LUXE STORE. All rights reserved.
                            </p>
                        </div>

                        {/* Payment Methods */}
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-foreground-muted mr-2">결제수단</span>
                            <div className="flex items-center gap-1">
                                {/* Placeholder payment icons */}
                                <div className="w-10 h-6 bg-muted rounded flex items-center justify-center text-[8px] text-foreground-muted">VISA</div>
                                <div className="w-10 h-6 bg-muted rounded flex items-center justify-center text-[8px] text-foreground-muted">MC</div>
                                <div className="w-10 h-6 bg-yellow-400/20 rounded flex items-center justify-center text-[8px] text-yellow-600">PAY</div>
                                <div className="w-10 h-6 bg-green-500/20 rounded flex items-center justify-center text-[8px] text-green-600">N</div>
                            </div>
                        </div>

                        {/* Scroll to Top */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={scrollToTop}
                            className="p-2 bg-muted rounded-lg hover:bg-primary hover:text-background transition-colors"
                            aria-label="맨 위로"
                        >
                            <ChevronUp className="w-5 h-5" />
                        </motion.button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
