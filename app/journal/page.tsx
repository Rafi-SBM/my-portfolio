import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader, SiteFooter } from '../components/SiteChrome';
import ResearchJournalList from '../components/ResearchJournalList';
import { OG_COVER_PATH, SITE_ORIGIN } from '../content/assets';

export const metadata: Metadata = {
  title: 'Research Journal - Systems Engineering, Applied AI & Research Notes',
  description:
    'Technical articles, connectome reproducibility notes, distributed systems essays, RAG retrieval comparisons, and failure postmortems by Shaik Balaji Mahammad Rafi.',
  alternates: {
    canonical: `${SITE_ORIGIN}/journal/`
  },
  openGraph: {
    title: 'Research Journal | Shaik Balaji Mahammad Rafi',
    description:
      'Systems engineering essays, computational neuroscience notes, GraphRAG findings, and honest engineering postmortems.',
    url: `${SITE_ORIGIN}/journal/`,
    images: [
      {
        url: OG_COVER_PATH,
        width: 1200,
        height: 630,
        alt: 'Rafi S.B.M Research Journal'
      }
    ]
  }
};

export default function JournalIndexPage() {
  return (
    <>
      <SiteHeader />

      <main id="content" className="subpage-shell">
        <div className="subpage-container">
          <nav className="breadcrumb-row" aria-label="Breadcrumb">
            <Link href="/">
              <ArrowLeft size={14} style={{ display: 'inline', marginRight: 6 }} />
              Portfolio Overview
            </Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumb-current">Research Journal</span>
          </nav>

          <header className="directory-hero-block">
            <span className="section-overline">TECHNICAL WRITING &amp; EXPERIMENT NOTES</span>
            <h1 className="subpage-main-heading">Research Journal</h1>
            <p className="subpage-lead">
              Architectural notes, distributed systems lessons, failure postmortems, and scientific
              notes bridging production software and computational connectomics.
            </p>
          </header>

          <ResearchJournalList />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
