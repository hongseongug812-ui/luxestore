// ========================================
// SEO Metadata Helpers
// 각 페이지에서 사용할 수 있는 메타데이터 생성 유틸
// ========================================

import { Metadata } from 'next';

const SITE_NAME = 'LUXE STORE';
const SITE_URL = 'https://luxestore.com';
const DEFAULT_IMAGE = '/og-image.jpg';

interface SEOProps {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    type?: 'website' | 'article';
    noIndex?: boolean;
    keywords?: string[];
}

export function generateSEOMetadata({
    title,
    description = '2025 트렌드를 선도하는 프리미엄 라이프스타일 쇼핑몰. 엄선된 상품과 특별한 경험을 제공합니다.',
    image = DEFAULT_IMAGE,
    url = SITE_URL,
    type = 'website',
    noIndex = false,
    keywords = ['쇼핑몰', '프리미엄', '패션', '라이프스타일', '온라인 쇼핑'],
}: SEOProps): Metadata {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | 2025 프리미엄 쇼핑몰`;

    return {
        title: fullTitle,
        description,
        keywords,
        authors: [{ name: SITE_NAME }],
        creator: SITE_NAME,
        publisher: SITE_NAME,
        formatDetection: {
            email: false,
            address: false,
            telephone: false,
        },
        metadataBase: new URL(SITE_URL),
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: fullTitle,
            description,
            url,
            siteName: SITE_NAME,
            images: [
                {
                    url: image,
                    width: 1200,
                    height: 630,
                    alt: fullTitle,
                },
            ],
            locale: 'ko_KR',
            type,
        },
        twitter: {
            card: 'summary_large_image',
            title: fullTitle,
            description,
            images: [image],
        },
        robots: noIndex ? {
            index: false,
            follow: false,
        } : {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        verification: {
            google: 'google-site-verification-code',
            yandex: 'yandex-verification-code',
        },
    };
}

// Product Schema (JSON-LD)
export function generateProductSchema(product: {
    id: string;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    image: string;
    rating: number;
    reviewCount: number;
    inStock: boolean;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: product.image,
        sku: product.id,
        offers: {
            '@type': 'Offer',
            url: `${SITE_URL}/products/${product.id}`,
            priceCurrency: 'KRW',
            price: product.price,
            priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            seller: {
                '@type': 'Organization',
                name: SITE_NAME,
            },
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
            bestRating: 5,
            worstRating: 1,
        },
        brand: {
            '@type': 'Brand',
            name: SITE_NAME,
        },
    };
}

// Organization Schema (JSON-LD)
export function generateOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        sameAs: [
            'https://instagram.com/luxestore',
            'https://youtube.com/luxestore',
        ],
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+82-1588-0000',
            contactType: 'customer service',
            availableLanguage: 'Korean',
        },
        address: {
            '@type': 'PostalAddress',
            streetAddress: '테헤란로 123',
            addressLocality: '강남구',
            addressRegion: '서울특별시',
            postalCode: '06234',
            addressCountry: 'KR',
        },
    };
}

// BreadcrumbList Schema
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: `${SITE_URL}${item.url}`,
        })),
    };
}
