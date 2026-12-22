import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JournalArticleView from '../../components/JournalArticleView';
import { OG_COVER_PATH, SITE_ORIGIN } from '../../content/assets';
import {
  getAdjacentJournalEntries,
  getJournalEntryBySlug,
  journalEntries
} from '../../content/research';

export const dynamicParams = false;

export function generateStaticParams() {
  return journalEntries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);
  if (!entry) {
    return { title: 'Journal Entry Not Found' };
  }

  const canonical = `${SITE_ORIGIN}/journal/${entry.slug}/`;
  return {
    title: entry.title,
    description: entry.summary,
    alternates: { canonical },
    openGraph: {
      title: `${entry.title} | Rafi S.B.M Journal`,
      description: entry.summary,
      url: canonical,
      type: 'article',
      publishedTime: entry.publishedAt,
      images: [
        {
          url: OG_COVER_PATH,
          width: 1200,
          height: 630,
          alt: entry.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.title,
      description: entry.summary,
      images: [OG_COVER_PATH]
    }
  };
}

export default async function JournalArticlePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);
  if (!entry) {
    notFound();
  }

  const { prev, next } = getAdjacentJournalEntries(slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: entry.title,
    description: entry.summary,
    datePublished: entry.publishedAt,
    author: {
      '@type': 'Person',
      name: 'Shaik Balaji Mahammad Rafi',
      url: SITE_ORIGIN
    },
    url: `${SITE_ORIGIN}/journal/${entry.slug}/`,
    keywords: entry.tags.join(', ')
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <JournalArticleView entry={entry} prevEntry={prev} nextEntry={next} />
    </>
  );
}
