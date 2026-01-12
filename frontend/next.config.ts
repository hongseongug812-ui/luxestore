import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Three.js 라이브러리 트랜스파일 설정
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],

  // 외부 이미지 도메인 허용
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },

  // Webpack 설정 (Three.js 호환성)
  webpack: (config) => {
    config.externals = config.externals || [];
    return config;
  },
};

export default nextConfig;

