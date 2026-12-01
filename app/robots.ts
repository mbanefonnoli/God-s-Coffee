import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { real } from '@/lib/format';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const base = (real(site.siteUrl) ?? 'https://example.workers.dev').replace(/\/$/, '');

  // Closed to crawlers until the owner approves the demo (site.indexable).
  if (!site.indexable) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }

  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${base}/sitemap.xml`,
  };
}
