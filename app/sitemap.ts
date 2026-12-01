import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { real } from '@/lib/format';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (real(site.siteUrl) ?? 'https://example.workers.dev').replace(/\/$/, '');

  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
