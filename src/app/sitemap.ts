import { MetadataRoute } from 'next';

// ========================================
// Dynamic Sitemap Generator
// ========================================

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://luxestore.com';

    // Static pages
    const staticPages = [
        '',
        '/products',
        '/video',
        '/membership',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // Mock product pages (in real app, fetch from database)
    const productIds = ['1', '2', '3', '4', '5', '6', '7', '8'];
    const productPages = productIds.map((id) => ({
        url: `${baseUrl}/products/${id}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    // Category pages
    const categories = ['outer', 'top', 'bottom', 'bag', 'accessory', 'beauty'];
    const categoryPages = categories.map((cat) => ({
        url: `${baseUrl}/products?category=${cat}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: 0.6,
    }));

    return [...staticPages, ...productPages, ...categoryPages];
}
