'use client';

import { ShoppableVideo } from '@/components/commerce/ShoppableVideo';
import { mockProducts } from '@/lib/mockData';

// ========================================
// Shoppable Video Demo Page
// 쇼퍼블 비디오 기능 시연
// ========================================

export default function ShoppableVideoPage() {
    // 비디오에 태그할 상품들
    const videoProducts = [
        {
            id: 'tag-1',
            product: mockProducts[0], // 캐시미어 코트
            position: { x: 30, y: 45 }, // 화면 왼쪽 중간
        },
        {
            id: 'tag-2',
            product: mockProducts[2], // 이탈리안 레더 백
            position: { x: 70, y: 55 }, // 화면 오른쪽 중간
        },
        {
            id: 'tag-3',
            product: mockProducts[4], // 울 블렌드 슬랙스
            position: { x: 50, y: 70 }, // 화면 하단 중앙
        },
    ];

    return (
        <div className="min-h-screen bg-black">
            <ShoppableVideo
                // 샘플 비디오 (실제 프로젝트에서는 CDN URL 사용)
                videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
                posterSrc="/video-poster.jpg"
                products={videoProducts}
                likes={12453}
                comments={847}
                shares={234}
                username="luxe_official"
                description="✨ 2025 S/S 컬렉션 공개! 프리미엄 캐시미어 코트와 이탈리안 레더백으로 완성하는 럭셔리 룩 🛍️ #LUXE #신상 #코트 #가방"
            />
        </div>
    );
}
