'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
    Search, X, Home, Flame, Tag, User, Clock,
    TrendingUp, ChevronRight, Command, CornerDownLeft,
    Mic, MicOff, Sparkles, History, Trash2
} from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { useRecentlyViewedStore } from '@/store/recommendationStore';
import { mockProducts } from '@/lib/mockData';
import { advancedSearch, correctTypo, getSuggestions, popularSearches } from '@/lib/search';
import type { Product } from '@/types';

// ========================================
// CommandPalette Component
// Cmd+K 검색 모달 + 고급 검색 기능
// ========================================

// Quick Links 데이터
const QUICK_LINKS = [
    { id: 'home', label: '홈', icon: Home, href: '/' },
    { id: 'best', label: '베스트', icon: Flame, href: '/products?sort=best' },
    { id: 'sale', label: '세일', icon: Tag, href: '/products?filter=sale' },
    { id: 'mypage', label: '마이페이지', icon: User, href: '/mypage' },
    { id: 'faq', label: 'FAQ', icon: Sparkles, href: '/faq' },
    { id: 'contact', label: '1:1 문의', icon: User, href: '/contact' },
];

// 검색 히스토리 로컬 스토리지 키
const SEARCH_HISTORY_KEY = 'luxe-search-history';
const MAX_HISTORY = 10;

interface CommandPaletteProps {
    isOpen: boolean;
    onClose: () => void;
}

type SearchResult = {
    type: 'quick-link' | 'product' | 'recent' | 'suggestion' | 'history' | 'correction';
    id: string;
    label: string;
    href: string;
    icon?: React.ReactNode;
    image?: string;
    price?: number;
    originalPrice?: number;
    badge?: string;
    score?: number;
};

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [searchHistory, setSearchHistory] = useState<string[]>([]);
    const [isListening, setIsListening] = useState(false);
    const [typoCorrection, setTypoCorrection] = useState<string | null>(null);

    const { items: recentlyViewed } = useRecentlyViewedStore();

    // 검색 히스토리 로드
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const history = localStorage.getItem(SEARCH_HISTORY_KEY);
            if (history) {
                setSearchHistory(JSON.parse(history));
            }
        }
    }, []);

    // 검색 히스토리 저장
    const saveToHistory = useCallback((term: string) => {
        if (!term.trim()) return;

        setSearchHistory(prev => {
            const filtered = prev.filter(h => h !== term);
            const updated = [term, ...filtered].slice(0, MAX_HISTORY);
            localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
            return updated;
        });
    }, []);

    // 검색 히스토리 삭제
    const clearHistory = useCallback(() => {
        setSearchHistory([]);
        localStorage.removeItem(SEARCH_HISTORY_KEY);
    }, []);

    // 개별 히스토리 삭제
    const removeFromHistory = useCallback((term: string) => {
        setSearchHistory(prev => {
            const updated = prev.filter(h => h !== term);
            localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
            return updated;
        });
    }, []);

    // 오타 교정 체크
    useEffect(() => {
        if (query.length >= 2) {
            const corrected = correctTypo(query);
            if (corrected !== query) {
                setTypoCorrection(corrected);
            } else {
                setTypoCorrection(null);
            }
        } else {
            setTypoCorrection(null);
        }
    }, [query]);

    // 음성 검색
    const startVoiceSearch = useCallback(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert('음성 검색을 지원하지 않는 브라우저입니다.');
            return;
        }

        const SpeechRecognition = (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition; SpeechRecognition?: new () => SpeechRecognition }).webkitSpeechRecognition ||
            (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition; SpeechRecognition?: new () => SpeechRecognition }).SpeechRecognition;
        if (!SpeechRecognition) return;

        const recognition = new SpeechRecognition();
        recognition.lang = 'ko-KR';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onresult = (event: SpeechRecognitionEvent) => {
            const transcript = event.results[0][0].transcript;
            setQuery(transcript);
        };
        recognition.onerror = () => setIsListening(false);

        recognition.start();
    }, []);

    // 검색 결과 계산 (고급 검색 적용)
    const searchResults = useMemo<SearchResult[]>(() => {
        const results: SearchResult[] = [];
        const lowerQuery = query.toLowerCase();

        if (!query) {
            // 빈 쿼리: 모든 섹션 표시

            // Quick Links
            QUICK_LINKS.forEach(link => {
                results.push({
                    type: 'quick-link',
                    id: link.id,
                    label: link.label,
                    href: link.href,
                    icon: <link.icon className="w-4 h-4" />,
                });
            });

            // Search History (최대 5개)
            searchHistory.slice(0, 5).forEach((term, i) => {
                results.push({
                    type: 'history',
                    id: `history-${i}`,
                    label: term,
                    href: `/products?q=${encodeURIComponent(term)}`,
                    icon: <History className="w-4 h-4" />,
                });
            });

            // Recent Views (최대 3개)
            recentlyViewed.slice(0, 3).forEach(item => {
                const product = mockProducts.find(p => p.id === item.productId);
                if (product) {
                    results.push({
                        type: 'recent',
                        id: `recent-${product.id}`,
                        label: product.name,
                        href: `/products/${product.id}`,
                        image: product.images[0],
                        price: product.price,
                    });
                }
            });

            // Trending Searches
            popularSearches.slice(0, 4).forEach((suggestion, i) => {
                results.push({
                    type: 'suggestion',
                    id: `suggestion-${i}`,
                    label: suggestion,
                    href: `/products?q=${encodeURIComponent(suggestion)}`,
                    icon: <TrendingUp className="w-4 h-4 text-primary" />,
                });
            });
        } else {
            // 검색어 있음: 고급 검색 적용

            // 오타 교정 제안
            if (typoCorrection) {
                results.push({
                    type: 'correction',
                    id: 'correction',
                    label: `"${typoCorrection}" 로 검색하시겠습니까?`,
                    href: `/products?q=${encodeURIComponent(typoCorrection)}`,
                    icon: <Sparkles className="w-4 h-4 text-yellow-500" />,
                });
            }

            // Quick Links 필터
            QUICK_LINKS.filter(link =>
                link.label.toLowerCase().includes(lowerQuery)
            ).forEach(link => {
                results.push({
                    type: 'quick-link',
                    id: link.id,
                    label: link.label,
                    href: link.href,
                    icon: <link.icon className="w-4 h-4" />,
                });
            });

            // 고급 검색 (퍼지 매칭 + 동의어)
            const searchResults = advancedSearch(mockProducts, query, 0.3);
            searchResults.slice(0, 6).forEach(({ item: product, score }) => {
                results.push({
                    type: 'product',
                    id: product.id,
                    label: product.name,
                    href: `/products/${product.id}`,
                    image: product.images[0],
                    price: product.price,
                    originalPrice: product.originalPrice,
                    badge: product.badge,
                    score,
                });
            });

            // 추천 검색어 (결과 없을 때)
            if (results.filter(r => r.type === 'product').length === 0) {
                const suggestions = getSuggestions(query);
                suggestions.forEach((suggestion, i) => {
                    results.push({
                        type: 'suggestion',
                        id: `suggestion-${i}`,
                        label: suggestion,
                        href: `/products?q=${encodeURIComponent(suggestion)}`,
                        icon: <Sparkles className="w-4 h-4" />,
                    });
                });
            }
        }

        return results;
    }, [query, recentlyViewed, searchHistory, typoCorrection]);

    // 선택 인덱스 범위 조정
    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    // 모달 열릴 때 포커스
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
        } else {
            setQuery('');
            setSelectedIndex(0);
        }
    }, [isOpen]);

    // 키보드 네비게이션
    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev < searchResults.length - 1 ? prev + 1 : 0
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev > 0 ? prev - 1 : searchResults.length - 1
                );
                break;
            case 'Enter':
                e.preventDefault();
                if (searchResults[selectedIndex]) {
                    if (query) saveToHistory(query);
                    router.push(searchResults[selectedIndex].href);
                    onClose();
                }
                break;
            case 'Escape':
                onClose();
                break;
        }
    }, [searchResults, selectedIndex, router, onClose, query, saveToHistory]);

    // 결과 그룹화
    const groupedResults = useMemo(() => {
        const groups: Record<string, SearchResult[]> = {
            'correction': [],
            'quick-link': [],
            'history': [],
            'recent': [],
            'product': [],
            'suggestion': [],
        };

        searchResults.forEach(result => {
            groups[result.type].push(result);
        });

        return groups;
    }, [searchResults]);

    // 현재 인덱스 계산을 위한 누적 카운트
    const getGlobalIndex = (type: string, localIndex: number) => {
        let offset = 0;
        const order = ['correction', 'quick-link', 'history', 'recent', 'product', 'suggestion'];

        for (const t of order) {
            if (t === type) break;
            offset += groupedResults[t].length;
        }

        return offset + localIndex;
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className={cn(
                            'fixed left-1/2 top-[15%] -translate-x-1/2 z-[101]',
                            'w-full max-w-xl mx-4',
                            'bg-background border border-border rounded-2xl shadow-2xl',
                            'overflow-hidden'
                        )}
                    >
                        {/* Search Input */}
                        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                            <Search className="w-5 h-5 text-foreground-muted" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="상품, 카테고리 검색... (오타 자동 교정)"
                                className={cn(
                                    'flex-1 bg-transparent text-foreground',
                                    'placeholder:text-foreground-muted',
                                    'outline-none text-lg'
                                )}
                            />

                            {/* Voice Search Button */}
                            <button
                                onClick={startVoiceSearch}
                                className={cn(
                                    'p-2 rounded-lg transition-colors',
                                    isListening
                                        ? 'bg-red-500 text-white animate-pulse'
                                        : 'hover:bg-muted'
                                )}
                                title="음성 검색"
                            >
                                {isListening ? (
                                    <MicOff className="w-4 h-4" />
                                ) : (
                                    <Mic className="w-4 h-4" />
                                )}
                            </button>

                            {query && (
                                <button
                                    onClick={() => setQuery('')}
                                    className="p-1 rounded-md hover:bg-muted transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                            <div className="flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs text-foreground-muted">
                                <span>ESC</span>
                            </div>
                        </div>

                        {/* Listening Indicator */}
                        {isListening && (
                            <div className="px-4 py-2 bg-red-500/10 border-b border-red-500/20 flex items-center gap-2">
                                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                                <span className="text-sm text-red-500">음성을 듣고 있습니다...</span>
                            </div>
                        )}

                        {/* Results */}
                        <div className="max-h-[400px] overflow-y-auto p-2">
                            {searchResults.length === 0 ? (
                                <div className="py-8 text-center text-foreground-muted">
                                    <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                    <p className="font-medium">검색 결과가 없습니다</p>
                                    <p className="text-sm mt-1">다른 검색어를 입력해보세요</p>
                                    <div className="flex flex-wrap gap-2 justify-center mt-4">
                                        {popularSearches.slice(0, 4).map((term, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setQuery(term)}
                                                className="px-3 py-1.5 bg-muted rounded-full text-sm hover:bg-primary hover:text-background transition-colors"
                                            >
                                                {term}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {/* Typo Correction */}
                                    {groupedResults['correction'].length > 0 && (
                                        <div className="mb-2">
                                            {groupedResults['correction'].map((result, i) => (
                                                <button
                                                    key={result.id}
                                                    onClick={() => {
                                                        setQuery(typoCorrection || '');
                                                    }}
                                                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-yellow-500/10 hover:bg-yellow-500/20 transition-colors text-left"
                                                >
                                                    {result.icon}
                                                    <span className="text-yellow-600 dark:text-yellow-400">{result.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {/* Quick Links */}
                                    {groupedResults['quick-link'].length > 0 && (
                                        <div className="mb-2">
                                            <p className="px-3 py-1.5 text-xs font-medium text-foreground-muted uppercase">
                                                바로가기
                                            </p>
                                            {groupedResults['quick-link'].map((result, i) => (
                                                <ResultItem
                                                    key={result.id}
                                                    result={result}
                                                    isSelected={selectedIndex === getGlobalIndex('quick-link', i)}
                                                    onClick={() => {
                                                        router.push(result.href);
                                                        onClose();
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}

                                    {/* Search History */}
                                    {groupedResults['history'].length > 0 && (
                                        <div className="mb-2">
                                            <div className="flex items-center justify-between px-3 py-1.5">
                                                <p className="text-xs font-medium text-foreground-muted uppercase flex items-center gap-1">
                                                    <History className="w-3 h-3" />
                                                    최근 검색어
                                                </p>
                                                <button
                                                    onClick={clearHistory}
                                                    className="text-xs text-foreground-muted hover:text-red-500 transition-colors"
                                                >
                                                    전체 삭제
                                                </button>
                                            </div>
                                            {groupedResults['history'].map((result, i) => (
                                                <div key={result.id} className="relative group">
                                                    <ResultItem
                                                        result={result}
                                                        isSelected={selectedIndex === getGlobalIndex('history', i)}
                                                        onClick={() => {
                                                            setQuery(result.label);
                                                        }}
                                                    />
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            removeFromHistory(result.label);
                                                        }}
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 rounded transition-all"
                                                    >
                                                        <X className="w-3 h-3 text-red-500" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Recent Views */}
                                    {groupedResults['recent'].length > 0 && (
                                        <div className="mb-2">
                                            <p className="px-3 py-1.5 text-xs font-medium text-foreground-muted uppercase flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                최근 본 상품
                                            </p>
                                            {groupedResults['recent'].map((result, i) => (
                                                <ResultItem
                                                    key={result.id}
                                                    result={result}
                                                    isSelected={selectedIndex === getGlobalIndex('recent', i)}
                                                    onClick={() => {
                                                        router.push(result.href);
                                                        onClose();
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}

                                    {/* Products */}
                                    {groupedResults['product'].length > 0 && (
                                        <div className="mb-2">
                                            <p className="px-3 py-1.5 text-xs font-medium text-foreground-muted uppercase flex items-center gap-1">
                                                <Sparkles className="w-3 h-3" />
                                                상품 ({groupedResults['product'].length}개)
                                            </p>
                                            {groupedResults['product'].map((result, i) => (
                                                <ResultItem
                                                    key={result.id}
                                                    result={result}
                                                    isSelected={selectedIndex === getGlobalIndex('product', i)}
                                                    onClick={() => {
                                                        if (query) saveToHistory(query);
                                                        router.push(result.href);
                                                        onClose();
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}

                                    {/* Suggestions */}
                                    {groupedResults['suggestion'].length > 0 && (
                                        <div className="mb-2">
                                            <p className="px-3 py-1.5 text-xs font-medium text-foreground-muted uppercase flex items-center gap-1">
                                                <TrendingUp className="w-3 h-3" />
                                                {query ? '이런 검색어는 어때요?' : '인기 검색어'}
                                            </p>
                                            {groupedResults['suggestion'].map((result, i) => (
                                                <ResultItem
                                                    key={result.id}
                                                    result={result}
                                                    isSelected={selectedIndex === getGlobalIndex('suggestion', i)}
                                                    onClick={() => {
                                                        setQuery(result.label);
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between px-4 py-2 border-t border-border text-xs text-foreground-muted bg-muted/30">
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1.5 py-0.5 bg-background rounded border">↑</kbd>
                                    <kbd className="px-1.5 py-0.5 bg-background rounded border">↓</kbd>
                                    이동
                                </span>
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1.5 py-0.5 bg-background rounded border flex items-center">
                                        <CornerDownLeft className="w-3 h-3" />
                                    </kbd>
                                    선택
                                </span>
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1.5 py-0.5 bg-background rounded border">
                                        <Mic className="w-3 h-3" />
                                    </kbd>
                                    음성
                                </span>
                            </div>
                            <span className="flex items-center gap-1">
                                <Command className="w-3 h-3" />K 로 열기
                            </span>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

// ========================================
// ResultItem Component
// ========================================

interface ResultItemProps {
    result: SearchResult;
    isSelected: boolean;
    onClick: () => void;
}

function ResultItem({ result, isSelected, onClick }: ResultItemProps) {
    return (
        <button
            onClick={onClick}
            className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl',
                'transition-colors text-left',
                isSelected
                    ? 'bg-primary/10 text-primary'
                    : 'hover:bg-muted'
            )}
        >
            {/* Icon or Image */}
            {result.image ? (
                <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <Image src={result.image} alt="" fill className="object-cover" />
                    {result.badge && (
                        <span className="absolute top-0 left-0 px-1 py-0.5 bg-primary text-background text-[10px] font-bold rounded-br">
                            {result.badge}
                        </span>
                    )}
                </div>
            ) : result.icon ? (
                <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                    isSelected ? 'bg-primary text-background' : 'bg-muted'
                )}>
                    {result.icon}
                </div>
            ) : (
                <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                    isSelected ? 'bg-primary text-background' : 'bg-muted'
                )}>
                    <Search className="w-4 h-4" />
                </div>
            )}

            {/* Label */}
            <div className="flex-1 min-w-0">
                <p className={cn(
                    'font-medium truncate',
                    isSelected ? 'text-primary' : 'text-foreground'
                )}>
                    {result.label}
                </p>
                {result.price && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">{formatPrice(result.price)}</span>
                        {result.originalPrice && (
                            <span className="text-xs text-foreground-muted line-through">
                                {formatPrice(result.originalPrice)}
                            </span>
                        )}
                    </div>
                )}
                {result.score && result.score < 1 && (
                    <span className="text-xs text-foreground-muted">
                        유사도: {Math.round(result.score * 100)}%
                    </span>
                )}
            </div>

            {/* Arrow */}
            <ChevronRight className={cn(
                'w-4 h-4 flex-shrink-0',
                isSelected ? 'text-primary' : 'text-foreground-muted'
            )} />
        </button>
    );
}

// ========================================
// useCommandPalette Hook
// Cmd+K 단축키 감지
// ========================================

export function useCommandPalette() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Cmd+K (Mac) or Ctrl+K (Windows)
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    return {
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
        toggle: () => setIsOpen(prev => !prev),
    };
}
