import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader, SiteFooter } from '../components/SiteChrome';
import ProjectDirectory from '../components/ProjectDirectory';
import { OG_COVER_PATH, SITE_ORIGIN } from '../content/assets';

export const metadata: Metadata = {
  title: 'Projects & Case Studies - Flagship Systems, Engineering Gallery & Archive',
  description:
    'Three-tier curated index of systems architected by Shaik Balaji Mahammad Rafi: Jaithraya, PraKul, Project Chimera, Know Your Parents, IIT Ropar Live Poll Automation, Vaidyam, and developer tools.',
  alternates: {
    canonical: `${SITE_ORIGIN}/projects/`
  },
  openGraph: {
    title: 'Projects & Case Studies | Shaik Balaji Mahammad Rafi',
    description:
      'Flagship production architectures, multi-agent research prototypes, filterable engineering builds, and project archive.',
    url: `${SITE_ORIGIN}/projects/`,
    images: [
      {
        url: OG_COVER_PATH,
        width: 1200,
        height: 630,
        alt: 'Shaik Balaji Mahammad Rafi - Projects & Case Studies'
      }
    ]
  }
};

export default function ProjectsDirectoryPage() {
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
            <span className="breadcrumb-current">Projects Directory</span>
          </nav>

          <header className="directory-hero-block">
            <span className="section-overline">CURATED THREE-TIER ARCHITECTURE INDEX</span>
            <h1 className="subpage-main-heading">
              Flagship Systems, Engineering Builds &amp; Archive
            </h1>
            <p className="subpage-lead">
              Organized by depth and maturity rather than raw repository volume - separating production
              systems and flagship research architectures from applied developer tools and early prototypes.
            </p>
          </header>

          <ProjectDirectory />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
