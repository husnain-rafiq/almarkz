import type { MetadataRoute } from 'next';
import { business } from '@/config/business';
import { services } from '@/content/services';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/about', '/services', ...services.map((s) => `/services/${s.slug}`), '/projects', '/contact'];
  const now = new Date();
  return paths.flatMap((p) =>
    (['en', 'ar'] as const).map((l) => ({
      url: `${business.siteUrl}/${l}${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : p.startsWith('/services') ? 0.9 : 0.7,
      alternates: { languages: { 'en-SA': `${business.siteUrl}/en${p}`, 'ar-SA': `${business.siteUrl}/ar${p}` } },
    })),
  );
}
