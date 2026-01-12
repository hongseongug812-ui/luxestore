'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Home, Search, ShoppingBag, Heart, User, Command } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { CommandPalette, useCommandPalette } from '@/components/search/CommandPalette';
import { cn } from '@/lib/utils';

// ========================================
// Header Component
// Desktop: Top Header | Mobile: Bottom Nav Bar (Thumb Zone)
// ========================================

export function Header() {
    const { openCart, getTotalItems } = useCartStore();
    const { getTotalItems: getWishlistItems } = useWishlistStore();
    const { isOpen: isSearchOpen, open: openSearch, close: closeSearch } = useCommandPalette();

    const cartItemCount = getTotalItems();
    const wishlistCount = getWishlistItems();

    return (
        <>
            {/* Desktop Header */}
            <header className="hidden md:block sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold">
                        <span className="text-primary">LUXE</span>
                        <span className="text-foreground">STORE</span>
                    </Link>

                    {/* Navigation */}
                    <nav className="flex items-center gap-8">
                        <Link href="/products" className="text-sm font-medium hover:text-primary transition-colors">
                            전체 상품
                        </Link>
                        <Link href="/products?category=new" className="text-sm font-medium hover:text-primary transition-colors">
                            신상품
                        </Link>
                        <Link href="/products?category=best" className="text-sm font-medium hover:text-primary transition-colors">
                            베스트
                        </Link>
                        <Link href="/products?category=sale" className="text-sm font-medium hover:text-primary transition-colors">
                            세일
                        </Link>
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        {/* Search Button with Shortcut Hint */}
                        <button
                            onClick={openSearch}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                        >
                            <Search className="w-4 h-4 text-foreground-muted" />
                            <span className="text-sm text-foreground-muted hidden lg:inline">검색...</span>
                            <kbd className="hidden lg:flex items-center gap-0.5 px-1.5 py-0.5 bg-background rounded text-xs text-foreground-muted border border-border">
                                <Command className="w-3 h-3" />K
                            </kbd>
                        </button>

                        <Link href="/wishlist" className="relative p-2 rounded-lg hover:bg-card transition-colors">
                            <Heart className="w-5 h-5" />
                            {wishlistCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-background text-xs font-bold rounded-full flex items-center justify-center">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>

                        <button
                            onClick={openCart}
                            className="relative p-2 rounded-lg hover:bg-card transition-colors"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            {cartItemCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-background text-xs font-bold rounded-full flex items-center justify-center"
                                >
                                    {cartItemCount}
                                </motion.span>
                            )}
                        </button>

                        <Link href="/account" className="p-2 rounded-lg hover:bg-card transition-colors">
                            <User className="w-5 h-5" />
                        </Link>

                        {/* Theme Toggle */}
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            {/* Mobile Bottom Navigation (Thumb Zone Optimized) */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-lg border-t border-border safe-area-inset-bottom">
                <div className="flex items-center justify-around h-16 px-4">
                    <NavItem href="/" icon={<Home />} label="홈" />
                    <SearchNavItem onClick={openSearch} />
                    <CartButton count={cartItemCount} onClick={openCart} />
                    <NavItem href="/wishlist" icon={<Heart />} label="찜" badge={wishlistCount} />
                    <NavItem href="/account" icon={<User />} label="MY" />
                </div>
            </nav>

            {/* Command Palette */}
            <CommandPalette isOpen={isSearchOpen} onClose={closeSearch} />
        </>
    );
}

// NavItem Component
interface NavItemProps {
    href: string;
    icon: React.ReactNode;
    label: string;
    badge?: number;
}

function NavItem({ href, icon, label, badge }: NavItemProps) {
    return (
        <Link
            href={href}
            className="flex flex-col items-center justify-center gap-1 py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
        >
            <span className="relative">
                {icon}
                {badge !== undefined && badge > 0 && (
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-background text-[10px] font-bold rounded-full flex items-center justify-center">
                        {badge > 99 ? '99+' : badge}
                    </span>
                )}
            </span>
            <span className="text-[10px] font-medium">{label}</span>
        </Link>
    );
}

// Search NavItem for Mobile
function SearchNavItem({ onClick }: { onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="flex flex-col items-center justify-center gap-1 py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
        >
            <Search className="w-6 h-6" />
            <span className="text-[10px] font-medium">검색</span>
        </button>
    );
}

// Cart Button (Center - Highlighted)
interface CartButtonProps {
    count: number;
    onClick: () => void;
}

function CartButton({ count, onClick }: CartButtonProps) {
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={cn(
                'relative flex flex-col items-center justify-center gap-1',
                'w-14 h-14 -mt-4 rounded-full',
                'bg-primary text-background shadow-lg shadow-primary/30'
            )}
        >
            <ShoppingBag className="w-5 h-5" />
            {count > 0 && (
                <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-background text-primary text-xs font-bold rounded-full flex items-center justify-center border-2 border-primary"
                >
                    {count > 99 ? '99+' : count}
                </motion.span>
            )}
        </motion.button>
    );
}

