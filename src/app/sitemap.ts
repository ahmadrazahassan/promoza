import { MetadataRoute } from 'next';
import { BRANDS, DEALS } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://promoza.com';

  // Static routes
  const staticRoutes = ['', '/deals', '/about', '/contact'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Dynamic Brand routes
  const brandRoutes = BRANDS.map((brand) => ({
    url: `${baseUrl}/brand/${brand.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Dynamic Deal routes
  const dealRoutes = DEALS.map((deal) => ({
    url: `${baseUrl}/deal/${deal.slug}`,
    lastModified: new Date(deal.createdAt),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...brandRoutes, ...dealRoutes];
}
