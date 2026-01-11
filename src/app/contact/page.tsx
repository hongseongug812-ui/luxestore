'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Phone, Mail, MessageCircle, Clock, Send,
    CheckCircle, ChevronRight, FileText
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

// ========================================
// Contact Page
// 1:1 문의 및 고객센터
// ========================================

const INQUIRY_TYPES = [
    { id: 'order', label: '주문/결제' },
    { id: 'shipping', label: '배송' },
    { id: 'return', label: '교환/반품' },
    { id: 'product', label: '상품 문의' },
    { id: 'account', label: '회원/적립금' },
    { id: 'other', label: '기타' },
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        type: '',
        orderId: '',
        title: '',
        content: '',
        email: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Mock submit
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitted(true);
        setIsLoading(false);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                        className="w-20 h-20 mx-auto mb-6 bg-green-500 rounded-full flex items-center justify-center"
                    >
                        <CheckCircle className="w-10 h-10 text-white" />
                    </motion.div>
                    <h1 className="text-2xl font-bold mb-2">문의가 접수되었습니다</h1>
                    <p className="text-foreground-muted mb-6">
                        빠른 시일 내에 답변 드리겠습니다.
                        <br />
                        문의 내역은 마이페이지에서 확인하실 수 있습니다.
                    </p>
                    <div className="flex gap-3 justify-center">
                        <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                            추가 문의하기
                        </Button>
                        <a href="/mypage">
                            <Button>마이페이지</Button>
                        </a>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pb-20 md:pb-8">
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">고객센터</h1>
                    <p className="text-foreground-muted">
                        궁금한 점이 있으시면 언제든 문의해 주세요
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Contact Methods */}
                    <div className="md:col-span-1 space-y-4">
                        {/* Phone */}
                        <div className="p-5 bg-card border border-border rounded-xl">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <Phone className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="font-bold">전화 문의</p>
                                    <p className="text-xl font-bold text-primary">1588-0000</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-foreground-muted">
                                <Clock className="w-4 h-4" />
                                <span>평일 09:00 - 18:00</span>
                            </div>
                        </div>

                        {/* KakaoTalk */}
                        <div className="p-5 bg-[#FEE500] rounded-xl text-[#3C1E1E]">
                            <div className="flex items-center gap-3 mb-3">
                                <MessageCircle className="w-6 h-6" />
                                <div>
                                    <p className="font-bold">카카오톡 상담</p>
                                    <p className="text-sm">@LUXESTORE</p>
                                </div>
                            </div>
                            <button className="w-full py-2 bg-[#3C1E1E] text-[#FEE500] rounded-lg font-medium text-sm">
                                채팅 상담 시작
                            </button>
                        </div>

                        {/* Email */}
                        <div className="p-5 bg-card border border-border rounded-xl">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <Mail className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="font-bold">이메일</p>
                                    <p className="text-sm text-foreground-muted">help@luxestore.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="p-5 bg-card border border-border rounded-xl">
                            <p className="font-bold mb-3">빠른 링크</p>
                            <div className="space-y-2">
                                <a href="/faq" className="flex items-center justify-between py-2 hover:text-primary transition-colors">
                                    <span className="flex items-center gap-2">
                                        <FileText className="w-4 h-4" />
                                        자주 묻는 질문
                                    </span>
                                    <ChevronRight className="w-4 h-4" />
                                </a>
                                <a href="/shipping" className="flex items-center justify-between py-2 hover:text-primary transition-colors">
                                    <span className="flex items-center gap-2">
                                        <FileText className="w-4 h-4" />
                                        배송 안내
                                    </span>
                                    <ChevronRight className="w-4 h-4" />
                                </a>
                                <a href="/returns" className="flex items-center justify-between py-2 hover:text-primary transition-colors">
                                    <span className="flex items-center gap-2">
                                        <FileText className="w-4 h-4" />
                                        교환/반품 안내
                                    </span>
                                    <ChevronRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Inquiry Form */}
                    <div className="md:col-span-2">
                        <div className="p-6 bg-card border border-border rounded-2xl">
                            <h2 className="text-xl font-bold mb-6">1:1 문의하기</h2>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Inquiry Type */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">문의 유형 *</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {INQUIRY_TYPES.map((type) => (
                                            <button
                                                key={type.id}
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, type: type.id }))}
                                                className={cn(
                                                    'py-2 px-3 rounded-lg text-sm font-medium transition-colors',
                                                    formData.type === type.id
                                                        ? 'bg-primary text-background'
                                                        : 'bg-muted hover:bg-muted/80'
                                                )}
                                            >
                                                {type.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Order ID (optional) */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        주문번호 <span className="text-foreground-muted">(선택)</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="ORD-XXXX-XXXX"
                                        value={formData.orderId}
                                        onChange={(e) => setFormData(prev => ({ ...prev, orderId: e.target.value }))}
                                        className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">이메일 *</label>
                                    <input
                                        type="email"
                                        placeholder="답변 받으실 이메일"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                        className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                    />
                                </div>

                                {/* Title */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">제목 *</label>
                                    <input
                                        type="text"
                                        placeholder="문의 제목을 입력해 주세요"
                                        required
                                        value={formData.title}
                                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                        className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                    />
                                </div>

                                {/* Content */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">문의 내용 *</label>
                                    <textarea
                                        placeholder="문의 내용을 자세히 작성해 주세요"
                                        required
                                        rows={6}
                                        value={formData.content}
                                        onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                                        className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none resize-none"
                                    />
                                </div>

                                {/* Submit */}
                                <Button
                                    type="submit"
                                    fullWidth
                                    size="lg"
                                    disabled={isLoading || !formData.type || !formData.title}
                                >
                                    {isLoading ? (
                                        <span className="animate-spin">⏳</span>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5 mr-2" />
                                            문의 접수하기
                                        </>
                                    )}
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
