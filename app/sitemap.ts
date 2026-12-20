import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rafi-sbm.github.io/my-portfolio/';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date('2026-12-21'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
