import type { MetadataRoute } from 'next';
import { SITE_ORIGIN } from './content/assets';
import { CASE_STUDY_SLUGS } from './content/projects';
import { journalEntries } from './content/research';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticDate = '2026-12-22';

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_ORIGIN}/`, lastModified: staticDate },
    { url: `${SITE_ORIGIN}/projects/`, lastModified: staticDate },
    { url: `${SITE_ORIGIN}/research/`, lastModified: '2026-12-28' },
    { url: `${SITE_ORIGIN}/journal/`, lastModified: '2026-12-28' }
  ];

  const caseRoutes: MetadataRoute.Sitemap = CASE_STUDY_SLUGS.map((slug) => ({
    url: `${SITE_ORIGIN}/projects/${slug}/`,
    lastModified: staticDate
  }));

  const journalRoutes: MetadataRoute.Sitemap = journalEntries.map((entry) => ({
    url: `${SITE_ORIGIN}/journal/${entry.slug}/`,
    lastModified: entry.publishedAt || staticDate
  }));

  return [...coreRoutes, ...caseRoutes, ...journalRoutes];
}
