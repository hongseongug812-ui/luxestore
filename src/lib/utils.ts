// ========================================
// Utility Functions
// 2025 E-Commerce Store
// ========================================

/**
 * 가격 포맷팅 (한국 원화)
 */
export function formatPrice(price: number): string {
    return new Intl.NumberFormat('ko-KR', {
        style: 'currency',
        currency: 'KRW',
    }).format(price);
}

/**
 * 가격 포맷팅 (통화 기호 없이)
 */
export function formatNumber(num: number): string {
    return new Intl.NumberFormat('ko-KR').format(num);
}

/**
 * 할인율 계산
 */
export function calculateDiscount(originalPrice: number, salePrice: number): number {
    if (originalPrice <= 0) return 0;
    return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

/**
 * 상대적 시간 표시 (예: "3일 전")
 */
export function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return '방금 전';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}분 전`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}시간 전`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}일 전`;

    return date.toLocaleDateString('ko-KR');
}

/**
 * 평점 별 개수로 변환
 */
export function ratingToStars(rating: number): { full: number; half: boolean; empty: number } {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    return { full, half, empty };
}

/**
 * 클래스네임 병합 (cn)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(' ');
}

/**
 * 재고 상태 텍스트
 */
export function getStockStatus(stock: number): { text: string; color: string } {
    if (stock === 0) return { text: '품절', color: 'text-error' };
    if (stock <= 5) return { text: `${stock}개 남음`, color: 'text-warning' };
    if (stock <= 20) return { text: '재고 부족', color: 'text-warning' };
    return { text: '재고 있음', color: 'text-success' };
}

/**
 * 디바운스 함수
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

/**
 * 쓰로틀 함수
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
    func: T,
    limit: number
): (...args: Parameters<T>) => void {
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}
