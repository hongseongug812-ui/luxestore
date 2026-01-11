'use client';

import { cn } from '@/lib/utils';

// ========================================
// Skip Link Component
// 키보드 접근성 - 메인 콘텐츠로 바로가기
// ========================================

interface SkipLinkProps {
    href?: string;
    className?: string;
}

export function SkipLink({ href = '#main-content', className }: SkipLinkProps) {
    return (
        <a
            href={href}
            className={cn(
                'sr-only focus:not-sr-only',
                'fixed top-4 left-4 z-[200]',
                'px-4 py-2 bg-primary text-background font-medium rounded-lg',
                'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
                'transition-transform',
                className
            )}
        >
            메인 콘텐츠로 건너뛰기
        </a>
    );
}

// ========================================
// Visually Hidden (for screen readers)
// ========================================

interface VisuallyHiddenProps {
    children: React.ReactNode;
}

export function VisuallyHidden({ children }: VisuallyHiddenProps) {
    return (
        <span className="sr-only">
            {children}
        </span>
    );
}

// ========================================
// Focus Trap (for modals)
// ========================================

import { useEffect, useRef, useCallback } from 'react';

interface FocusTrapProps {
    children: React.ReactNode;
    active?: boolean;
}

export function FocusTrap({ children, active = true }: FocusTrapProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (!active || e.key !== 'Tab') return;

        const container = containerRef.current;
        if (!container) return;

        const focusableElements = container.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
        }
    }, [active]);

    useEffect(() => {
        if (active) {
            document.addEventListener('keydown', handleKeyDown);
            // Focus first focusable element on mount
            const container = containerRef.current;
            const firstFocusable = container?.querySelector<HTMLElement>(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            firstFocusable?.focus();
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [active, handleKeyDown]);

    return (
        <div ref={containerRef}>
            {children}
        </div>
    );
}

// ========================================
// Announce (Live Region for screen readers)
// ========================================

import { useState } from 'react';

interface AnnounceProps {
    message: string;
    politeness?: 'polite' | 'assertive';
}

export function Announce({ message, politeness = 'polite' }: AnnounceProps) {
    return (
        <div
            role="status"
            aria-live={politeness}
            aria-atomic="true"
            className="sr-only"
        >
            {message}
        </div>
    );
}

// ========================================
// Custom Hook: useAnnounce
// ========================================

export function useAnnounce() {
    const [message, setMessage] = useState('');

    const announce = useCallback((text: string) => {
        setMessage('');
        // Force re-render
        setTimeout(() => setMessage(text), 50);
    }, []);

    return { message, announce };
}
