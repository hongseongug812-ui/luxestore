'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, HelpCircle, Truck, CreditCard, RotateCcw, User, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';

// ========================================
// FAQ Page
// ========================================

interface FAQItem {
    id: string;
    question: string;
    answer: string;
    category: string;
}

const FAQ_CATEGORIES = [
    { id: 'all', label: '전체', icon: HelpCircle },
    { id: 'shipping', label: '배송', icon: Truck },
    { id: 'payment', label: '결제', icon: CreditCard },
    { id: 'return', label: '교환/반품', icon: RotateCcw },
    { id: 'account', label: '회원', icon: User },
    { id: 'coupon', label: '쿠폰/적립금', icon: Tag },
];

const FAQ_DATA: FAQItem[] = [
    {
        id: '1',
        question: '배송은 얼마나 걸리나요?',
        answer: '일반 배송은 결제 완료 후 2-3일(영업일 기준) 내에 도착합니다. 빠른 배송 선택 시 1-2일 내 배송되며, 새벽 배송은 수도권 한정으로 밤 10시 이전 주문 시 다음날 오전 7시까지 도착합니다.',
        category: 'shipping',
    },
    {
        id: '2',
        question: '무료 배송 조건은 무엇인가요?',
        answer: '50,000원 이상 구매 시 무료 배송됩니다. 무료 배송 금액 미만 주문 시 배송비 3,000원이 부과됩니다.',
        category: 'shipping',
    },
    {
        id: '3',
        question: '해외 배송이 가능한가요?',
        answer: '현재 해외 배송은 지원하지 않습니다. 국내 배송만 가능하며, 추후 해외 배송 서비스를 준비 중입니다.',
        category: 'shipping',
    },
    {
        id: '4',
        question: '어떤 결제 수단을 사용할 수 있나요?',
        answer: '신용/체크카드, 카카오페이, 네이버페이, 토스페이, 무통장입금을 지원합니다. 모든 결제는 SSL 암호화로 안전하게 처리됩니다.',
        category: 'payment',
    },
    {
        id: '5',
        question: '결제 후 주문 취소가 가능한가요?',
        answer: '배송 전 주문 취소는 마이페이지에서 직접 가능합니다. 배송 시작 후에는 상품 수령 후 교환/반품 절차를 이용해 주세요.',
        category: 'payment',
    },
    {
        id: '6',
        question: '교환/반품은 어떻게 하나요?',
        answer: '마이페이지 > 주문내역에서 교환/반품 신청이 가능합니다. 상품 수령 후 14일 이내 신청해 주세요. 단순 변심 시 왕복 배송비는 고객 부담입니다.',
        category: 'return',
    },
    {
        id: '7',
        question: '교환/반품이 불가능한 경우는?',
        answer: '착용 흔적이 있는 경우, 세탁/수선한 경우, 상품 태그를 제거한 경우, 향수/화장품 개봉 후에는 교환/반품이 불가합니다.',
        category: 'return',
    },
    {
        id: '8',
        question: '회원가입 혜택은 무엇인가요?',
        answer: '신규 가입 시 1,000P 적립금을 드립니다. 또한 구매금액에 따른 등급 혜택(최대 5% 적립), 생일 쿠폰, 회원 전용 할인 등의 혜택을 받으실 수 있습니다.',
        category: 'account',
    },
    {
        id: '9',
        question: '비밀번호를 잊어버렸어요.',
        answer: '로그인 페이지에서 "비밀번호를 잊으셨나요?" 링크를 클릭하시면 가입하신 이메일로 비밀번호 재설정 링크가 발송됩니다.',
        category: 'account',
    },
    {
        id: '10',
        question: '쿠폰은 어떻게 사용하나요?',
        answer: '결제 페이지에서 쿠폰 코드를 입력하거나, 마이페이지 > 쿠폰함에서 보유 쿠폰을 확인 후 적용하실 수 있습니다. 쿠폰별로 사용 조건이 다르니 확인해 주세요.',
        category: 'coupon',
    },
    {
        id: '11',
        question: '적립금 사용 방법이 궁금해요.',
        answer: '결제 시 보유 적립금을 전액 또는 일부 사용하실 수 있습니다. 적립금은 1P = 1원으로 사용되며, 최소 1,000P 이상부터 사용 가능합니다.',
        category: 'coupon',
    },
];

export default function FAQPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const filteredFAQ = FAQ_DATA.filter(item => {
        const matchesSearch = item.question.includes(searchQuery) ||
            item.answer.includes(searchQuery);
        const matchesCategory = selectedCategory === 'all' ||
            item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-background pb-20 md:pb-8">
            <div className="max-w-3xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">자주 묻는 질문</h1>
                    <p className="text-foreground-muted">
                        궁금한 점이 있으시면 먼저 FAQ를 확인해 보세요
                    </p>
                </div>

                {/* Search */}
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                    <input
                        type="text"
                        placeholder="궁금한 내용을 검색해 보세요"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                    />
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {FAQ_CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={cn(
                                'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors',
                                selectedCategory === cat.id
                                    ? 'bg-primary text-background'
                                    : 'bg-muted hover:bg-muted/80'
                            )}
                        >
                            <cat.icon className="w-4 h-4" />
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* FAQ List */}
                <div className="space-y-3">
                    {filteredFAQ.length === 0 ? (
                        <div className="py-12 text-center text-foreground-muted">
                            <HelpCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                            <p>검색 결과가 없습니다.</p>
                            <p className="text-sm mt-1">다른 키워드로 검색해 보세요.</p>
                        </div>
                    ) : (
                        filteredFAQ.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                className="bg-card border border-border rounded-xl overflow-hidden"
                            >
                                <button
                                    onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                                    className="w-full flex items-center justify-between p-5 text-left"
                                >
                                    <span className="font-medium pr-4">{item.question}</span>
                                    <ChevronDown
                                        className={cn(
                                            'w-5 h-5 text-foreground-muted flex-shrink-0 transition-transform',
                                            expandedId === item.id && 'rotate-180'
                                        )}
                                    />
                                </button>
                                <AnimatePresence>
                                    {expandedId === item.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                        >
                                            <div className="px-5 pb-5 pt-0 text-foreground-muted leading-relaxed">
                                                {item.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Contact CTA */}
                <div className="mt-12 p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl text-center">
                    <h3 className="font-bold text-lg mb-2">원하는 답변을 찾지 못하셨나요?</h3>
                    <p className="text-foreground-muted mb-4">
                        1:1 문의를 남겨주시면 빠르게 답변 드리겠습니다.
                    </p>
                    <a
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-background rounded-xl font-medium hover:brightness-110 transition-all"
                    >
                        1:1 문의하기
                    </a>
                </div>
            </div>
        </div>
    );
}
