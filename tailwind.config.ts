import type { Config } from "tailwindcss";

// ========================================
// Tailwind CSS Config
// 2025 e-Commerce - Minimalist Dark Theme
// ========================================

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class", // 다크모드 클래스 기반 전환
    theme: {
        extend: {
            // 프리미엄 블랙/그레이 컬러 팔레트
            colors: {
                // 배경 계층
                background: {
                    DEFAULT: "var(--background)",
                    secondary: "var(--background-secondary)",
                    tertiary: "var(--background-tertiary)",
                },
                // 전경 (텍스트)
                foreground: {
                    DEFAULT: "var(--foreground)",
                    muted: "var(--foreground-muted)",
                    subtle: "var(--foreground-subtle)",
                },
                // 프라이머리 (골드 액센트)
                primary: {
                    DEFAULT: "var(--primary)",
                    hover: "var(--primary-hover)",
                    dark: "var(--primary-dark)",
                },
                // 카드 & 보더
                card: {
                    DEFAULT: "var(--card)",
                    hover: "var(--card-hover)",
                },
                border: {
                    DEFAULT: "var(--border)",
                    hover: "var(--border-hover)",
                },
                // 상태 컬러
                success: "#22c55e",
                warning: "#f59e0b",
                error: "#ef4444",
            },
            // 폰트 패밀리
            fontFamily: {
                sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
                mono: ["var(--font-geist-mono)", "monospace"],
            },
            // 애니메이션
            animation: {
                "shimmer": "shimmer 2s infinite linear",
                "pulse-gold": "pulse-gold 2s infinite",
                "fade-in": "fade-in 0.5s ease-out",
                "slide-up": "slide-up 0.5s ease-out",
                "scale-in": "scale-in 0.3s ease-out",
            },
            keyframes: {
                shimmer: {
                    "0%": { transform: "translateX(-100%)" },
                    "100%": { transform: "translateX(100%)" },
                },
                "pulse-gold": {
                    "0%, 100%": { boxShadow: "0 0 0 0 rgba(212, 175, 55, 0.4)" },
                    "50%": { boxShadow: "0 0 0 8px rgba(212, 175, 55, 0)" },
                },
                "fade-in": {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                "slide-up": {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "scale-in": {
                    "0%": { opacity: "0", transform: "scale(0.95)" },
                    "100%": { opacity: "1", transform: "scale(1)" },
                },
            },
            // 반응형 브레이크포인트
            screens: {
                xs: "375px",
                sm: "640px",
                md: "768px",
                lg: "1024px",
                xl: "1280px",
                "2xl": "1536px",
            },
            // 보더 라디우스
            borderRadius: {
                "2xl": "1rem",
                "3xl": "1.5rem",
                "4xl": "2rem",
            },
        },
    },
    plugins: [],
};

export default config;
