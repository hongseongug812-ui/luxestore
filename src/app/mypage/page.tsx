'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    User, Package, Heart, MapPin, CreditCard, Settings,
    LogOut, ChevronRight, Crown, Gift, Truck, RotateCcw,
    Bell, HelpCircle, Star
} from 'lucide-react';
import { LevelProgressBar } from '@/components/membership/LevelProgressBar';
import { Button } from '@/components/ui/Button';
import { cn, formatPrice } from '@/lib/utils';

// ========================================
// MyPage
// ========================================

interface UserData {
    email: string;
    name: string;
    level: string;
    points: number;
}

// Mock 주문 데이터
const mockOrders = [
    {
        id: 'ORD-2024-001',
        date: '2024-12-28',
        status: '배송완료',
        items: [
            { name: '프리미엄 캐시미어 오버핏 코트', price: 458000, quantity: 1 }
        ],
        total: 458000,
    },
    {
        id: 'ORD-2024-002',
        date: '2024-12-25',
        status: '배송중',
        items: [
            { name: '소프트 램스울 니트 스웨터', price: 128000, quantity: 2 }
        ],
        total: 256000,
    },
];

export default function MyPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const isWelcome = searchParams.get('welcome') === 'true';

    const [user, setUser] = useState<UserData | null>(null);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        router.push('/');
    };

    // 로그인 안 된 상태
    if (!user) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
                <User className="w-16 h-16 text-foreground-muted mb-4" />
                <h1 className="text-xl font-bold mb-2">로그인이 필요합니다</h1>
                <p className="text-foreground-muted mb-6">
                    마이페이지를 이용하려면 로그인해주세요.
                </p>
                <div className="flex gap-3">
                    <Link href="/login">
                        <Button>로그인</Button>
                    </Link>
                    <Link href="/register">
                        <Button variant="outline">회원가입</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const menuItems = [
        { id: 'orders', label: '주문 내역', icon: Package, badge: mockOrders.length },
        { id: 'wishlist', label: '찜한 상품', icon: Heart, href: '/wishlist' },
        { id: 'address', label: '배송지 관리', icon: MapPin },
        { id: 'payment', label: '결제 수단', icon: CreditCard },
        { id: 'reviews', label: '내 리뷰', icon: Star },
        { id: 'notifications', label: '알림 설정', icon: Bell },
        { id: 'help', label: '고객센터', icon: HelpCircle },
        { id: 'settings', label: '계정 설정', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-background pb-20 md:pb-8">
            {/* Welcome Banner */}
            {isWelcome && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-primary to-primary/80 text-background"
                >
                    <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Gift className="w-6 h-6" />
                            <div>
                                <p className="font-bold">환영합니다, {user.name}님! 🎉</p>
                                <p className="text-sm opacity-90">가입 축하 1,000P가 적립되었습니다.</p>
                            </div>
                        </div>
                        <Link
                            href="/products"
                            className="px-4 py-2 bg-background text-primary rounded-lg font-medium text-sm"
                        >
                            쇼핑 시작하기
                        </Link>
                    </div>
                </motion.div>
            )}

            <div className="max-w-4xl mx-auto px-4 py-6">
                {/* Profile Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border rounded-2xl p-6 mb-6"
                >
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                                <User className="w-8 h-8 text-primary" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold">{user.name}님</h1>
                                <p className="text-foreground-muted text-sm">{user.email}</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <Crown className="w-4 h-4 text-yellow-500" />
                                    <span className="text-sm font-medium text-yellow-500">{user.level} 회원</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-1 text-sm text-foreground-muted hover:text-red-500 transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                            로그아웃
                        </button>
                    </div>

                    {/* Points & Coupons */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-muted rounded-xl">
                            <p className="text-2xl font-bold text-primary">{user.points.toLocaleString()}</p>
                            <p className="text-xs text-foreground-muted">포인트</p>
                        </div>
                        <div className="text-center p-4 bg-muted rounded-xl">
                            <p className="text-2xl font-bold">3</p>
                            <p className="text-xs text-foreground-muted">쿠폰</p>
                        </div>
                        <div className="text-center p-4 bg-muted rounded-xl">
                            <p className="text-2xl font-bold">2</p>
                            <p className="text-xs text-foreground-muted">리뷰</p>
                        </div>
                    </div>
                </motion.div>

                {/* Level Progress */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-6"
                >
                    <LevelProgressBar currentSpent={450000} />
                </motion.div>

                {/* Order Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-card border border-border rounded-2xl p-6 mb-6"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-bold">주문/배송</h2>
                        <Link href="/orders" className="text-sm text-primary hover:underline">
                            전체보기
                        </Link>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-center">
                        <div>
                            <p className="text-2xl font-bold">0</p>
                            <p className="text-xs text-foreground-muted flex items-center justify-center gap-1">
                                <CreditCard className="w-3 h-3" /> 결제완료
                            </p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold">1</p>
                            <p className="text-xs text-foreground-muted flex items-center justify-center gap-1">
                                <Package className="w-3 h-3" /> 배송준비
                            </p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-primary">1</p>
                            <p className="text-xs text-foreground-muted flex items-center justify-center gap-1">
                                <Truck className="w-3 h-3" /> 배송중
                            </p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold">5</p>
                            <p className="text-xs text-foreground-muted flex items-center justify-center gap-1">
                                <RotateCcw className="w-3 h-3" /> 배송완료
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Recent Orders */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-card border border-border rounded-2xl p-6 mb-6"
                >
                    <h2 className="font-bold mb-4">최근 주문</h2>
                    <div className="space-y-4">
                        {mockOrders.map((order) => (
                            <div
                                key={order.id}
                                className="flex items-center justify-between p-4 bg-muted rounded-xl"
                            >
                                <div>
                                    <p className="font-medium text-sm">{order.items[0].name}</p>
                                    <p className="text-xs text-foreground-muted">
                                        {order.date} · {order.id}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className={cn(
                                        'text-sm font-medium px-2 py-1 rounded-full inline-block',
                                        order.status === '배송완료'
                                            ? 'bg-green-500/10 text-green-500'
                                            : 'bg-blue-500/10 text-blue-500'
                                    )}>
                                        {order.status}
                                    </p>
                                    <p className="text-sm font-bold mt-1">{formatPrice(order.total)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Menu Items */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden"
                >
                    {menuItems.map((item, index) => (
                        <Link
                            key={item.id}
                            href={item.href || '#'}
                            className={cn(
                                'flex items-center justify-between px-6 py-4 hover:bg-muted transition-colors',
                                index !== menuItems.length - 1 && 'border-b border-border'
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className="w-5 h-5 text-foreground-muted" />
                                <span>{item.label}</span>
                                {item.badge && (
                                    <span className="px-2 py-0.5 bg-primary text-background text-xs font-bold rounded-full">
                                        {item.badge}
                                    </span>
                                )}
                            </div>
                            <ChevronRight className="w-5 h-5 text-foreground-muted" />
                        </Link>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
