'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles, ShoppingBag, Heart, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn, formatPrice } from '@/lib/utils';
import { mockProducts } from '@/lib/mockData';
import type { Product } from '@/types';

// ========================================
// ChatBot Component
// 우측 하단 플로팅 챗봇 UI
// ========================================

interface Message {
    id: string;
    type: 'bot' | 'user';
    content: string;
    timestamp: Date;
    products?: Product[];
    quickReplies?: string[];
}

const INITIAL_MESSAGE: Message = {
    id: '1',
    type: 'bot',
    content: '안녕하세요! 👋 어떤 스타일을 찾으세요?',
    timestamp: new Date(),
    quickReplies: ['캐주얼', '미니멀', '럭셔리', '스포티'],
};

// Mock AI 응답 생성
function generateBotResponse(userMessage: string): Message {
    const lowered = userMessage.toLowerCase();

    // 스타일 키워드 매칭
    const styleKeywords: Record<string, string[]> = {
        캐주얼: ['코트', '니트'],
        미니멀: ['슬랙스', '셔츠'],
        럭셔리: ['레더', '캐시미어'],
        스포티: ['데님', '트레이닝'],
    };

    // 카테고리 키워드
    const categoryMatch: Record<string, string> = {
        코트: '아우터',
        가방: '가방',
        백: '가방',
        신발: '신발',
        슬랙스: '하의',
        바지: '하의',
    };

    let matchedProducts: Product[] = [];
    let responseText = '';

    // 스타일 매칭
    for (const [style, keywords] of Object.entries(styleKeywords)) {
        if (lowered.includes(style.toLowerCase()) || lowered.includes(style)) {
            matchedProducts = mockProducts.filter(p =>
                keywords.some(k => p.name.includes(k) || p.description.includes(k))
            ).slice(0, 3);
            responseText = `${style} 스타일을 추천드릴게요! ✨ 이런 아이템은 어떠세요?`;
            break;
        }
    }

    // 카테고리 매칭
    if (matchedProducts.length === 0) {
        for (const [keyword, category] of Object.entries(categoryMatch)) {
            if (lowered.includes(keyword)) {
                matchedProducts = mockProducts.filter(p =>
                    p.category === category
                ).slice(0, 3);
                responseText = `${keyword} 관련 추천이에요! 💫`;
                break;
            }
        }
    }

    // 가격대 매칭
    if (lowered.includes('저렴') || lowered.includes('할인') || lowered.includes('세일')) {
        matchedProducts = mockProducts
            .filter(p => p.badge === 'SALE' || (p.originalPrice && p.originalPrice > p.price))
            .slice(0, 3);
        responseText = '할인 중인 상품을 모아봤어요! 🔥';
    }

    // 신상품
    if (lowered.includes('신상') || lowered.includes('새로')) {
        matchedProducts = mockProducts.filter(p => p.badge === 'NEW').slice(0, 3);
        responseText = '따끈따끈한 신상품이에요! 🆕';
    }

    // 기본 응답
    if (!responseText) {
        const defaultResponses = [
            '어떤 스타일을 원하시나요? 캐주얼, 미니멀, 럭셔리 중에 선택해주세요! 😊',
            '원하시는 카테고리를 말씀해주세요! 코트, 가방, 신발 등을 추천해드릴 수 있어요.',
            '예산대가 있으시면 말씀해주세요! 맞춤 추천을 해드릴게요.',
        ];
        responseText = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    return {
        id: Date.now().toString(),
        type: 'bot',
        content: responseText,
        timestamp: new Date(),
        products: matchedProducts.length > 0 ? matchedProducts : undefined,
        quickReplies: matchedProducts.length === 0 ? ['코트 추천해줘', '가방 보여줘', '할인 상품'] : undefined,
    };
}

export function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // 스크롤 자동 이동
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = (message?: string) => {
        const text = message || inputValue.trim();
        if (!text) return;

        // 사용자 메시지 추가
        const userMessage: Message = {
            id: Date.now().toString(),
            type: 'user',
            content: text,
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        // 봇 응답 시뮬레이션
        setTimeout(() => {
            const botResponse = generateBotResponse(text);
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1000 + Math.random() * 500);
    };

    const handleQuickReply = (reply: string) => {
        handleSend(reply);
    };

    return (
        <>
            {/* Floating Action Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(true)}
                className={cn(
                    'fixed bottom-24 md:bottom-8 right-4 z-50',
                    'w-14 h-14 rounded-full',
                    'bg-primary text-background',
                    'shadow-lg shadow-primary/30',
                    'flex items-center justify-center',
                    isOpen && 'hidden'
                )}
            >
                <MessageCircle className="w-6 h-6" />
                {/* Notification dot */}
                <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className={cn(
                            'fixed z-50',
                            'bottom-0 right-0 md:bottom-8 md:right-4',
                            'w-full md:w-[380px]',
                            'h-[100dvh] md:h-[600px] md:max-h-[80vh]',
                            'bg-background md:rounded-2xl',
                            'border-0 md:border border-border',
                            'shadow-2xl',
                            'flex flex-col overflow-hidden'
                        )}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 bg-primary text-background">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-background/20 flex items-center justify-center">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-semibold">LUXE AI 어시스턴트</p>
                                    <p className="text-xs opacity-80">항상 도움드릴 준비가 되어있어요</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 rounded-full hover:bg-background/20 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((message) => (
                                <div key={message.id}>
                                    <div
                                        className={cn(
                                            'flex',
                                            message.type === 'user' ? 'justify-end' : 'justify-start'
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                'max-w-[80%] px-4 py-2.5 rounded-2xl',
                                                message.type === 'user'
                                                    ? 'bg-primary text-background rounded-br-md'
                                                    : 'bg-muted text-foreground rounded-bl-md'
                                            )}
                                        >
                                            <p className="text-sm">{message.content}</p>
                                        </div>
                                    </div>

                                    {/* Product Recommendations */}
                                    {message.products && message.products.length > 0 && (
                                        <div className="mt-3 space-y-2">
                                            {message.products.map((product) => (
                                                <Link
                                                    key={product.id}
                                                    href={`/products/${product.id}`}
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    <motion.div
                                                        whileHover={{ scale: 1.02 }}
                                                        className="flex gap-3 p-3 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
                                                    >
                                                        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                                                            <Image
                                                                src={product.images[0] || '/placeholder.jpg'}
                                                                alt={product.name}
                                                                fill
                                                                className="object-cover"
                                                            />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-sm font-medium truncate">{product.name}</p>
                                                            <p className="text-sm font-bold text-primary mt-1">
                                                                {formatPrice(product.price)}
                                                            </p>
                                                            <div className="flex items-center gap-1 mt-1 text-xs text-foreground-muted">
                                                                <span className="text-yellow-500">★</span>
                                                                <span>{product.rating.toFixed(1)}</span>
                                                            </div>
                                                        </div>
                                                        <ShoppingBag className="w-5 h-5 text-primary flex-shrink-0" />
                                                    </motion.div>
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                    {/* Quick Replies */}
                                    {message.quickReplies && (
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            {message.quickReplies.map((reply) => (
                                                <button
                                                    key={reply}
                                                    onClick={() => handleQuickReply(reply)}
                                                    className="px-3 py-1.5 text-sm bg-card border border-border rounded-full hover:border-primary hover:text-primary transition-colors"
                                                >
                                                    {reply}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Typing Indicator */}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-muted px-4 py-2.5 rounded-2xl rounded-bl-md">
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 bg-foreground-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-2 h-2 bg-foreground-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-2 h-2 bg-foreground-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-4 border-t border-border bg-card">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSend();
                                }}
                                className="flex gap-2"
                            >
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="메시지를 입력하세요..."
                                    className={cn(
                                        'flex-1 px-4 py-3 rounded-xl',
                                        'bg-muted border border-border',
                                        'focus:outline-none focus:border-primary',
                                        'text-sm'
                                    )}
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim()}
                                    className={cn(
                                        'px-4 py-3 rounded-xl',
                                        'bg-primary text-background',
                                        'disabled:opacity-50 disabled:cursor-not-allowed',
                                        'hover:bg-primary-hover transition-colors'
                                    )}
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
