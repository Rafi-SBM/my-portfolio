import type { MetadataRoute } from 'next';
import { SITE_ORIGIN } from './content/assets';
import { CASE_STUDY_SLUGS } from './content/projects';
import { journalEntries } from './content/research';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  // Derived from the build so lastmod reflects the latest deploy instead of
  // drifting from a frozen date. Journal entries keep their own publish dates.
  const buildDate = new Date().toISOString().slice(0, 10);

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_ORIGIN}/`, lastModified: buildDate },
    { url: `${SITE_ORIGIN}/projects/`, lastModified: buildDate },
    { url: `${SITE_ORIGIN}/research/`, lastModified: buildDate },
    { url: `${SITE_ORIGIN}/journal/`, lastModified: buildDate }
  ];

  const caseRoutes: MetadataRoute.Sitemap = CASE_STUDY_SLUGS.map((slug) => ({
    url: `${SITE_ORIGIN}/projects/${slug}/`,
    lastModified: buildDate
  }));

  const journalRoutes: MetadataRoute.Sitemap = journalEntries.map((entry) => ({
    url: `${SITE_ORIGIN}/journal/${entry.slug}/`,
    lastModified: entry.publishedAt || buildDate
  }));

  return [...coreRoutes, ...caseRoutes, ...journalRoutes];
}
