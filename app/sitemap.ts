import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://rafi-sbm.github.io/my-portfolio/',
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
