import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://rafisbm.com/',
      lastModified: '2026-12-21',
    },
  ];
}
