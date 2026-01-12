'use client';

import { LevelProgressBarDemo } from '@/components/membership/LevelProgressBar';
import { DailyCheckInDemo } from '@/components/membership/DailyCheckIn';

// ========================================
// Membership Demo Page
// 게이미피케이션 요소 데모
// ========================================

export default function MembershipPage() {
    return (
        <div className="min-h-screen bg-background py-8 px-4">
            <div className="max-w-lg mx-auto space-y-8">
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-2">
                        <span className="text-primary">LUXE</span> 멤버십
                    </h1>
                    <p className="text-foreground-muted">
                        더 많은 혜택을 누려보세요!
                    </p>
                </div>

                {/* Level Progress Bar */}
                <section>
                    <h2 className="text-lg font-bold mb-4">🏆 나의 등급</h2>
                    <LevelProgressBarDemo />
                </section>

                {/* Daily Check-in */}
                <section>
                    <h2 className="text-lg font-bold mb-4">🎁 출석 체크</h2>
                    <DailyCheckInDemo />
                </section>
            </div>
        </div>
    );
}
