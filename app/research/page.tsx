import type { Metadata } from 'next';
import ResearchLabView from '../components/ResearchLabView';
import { OG_COVER_PATH, SITE_ORIGIN } from '../content/assets';
import { activeResearchProgram } from '../content/research';

export const metadata: Metadata = {
  title: 'Research Lab - Self-Healing Circuit Analysis for Versioned Connectomes',
  description:
    'Computational neuroscience and digital memory research lab by Shaik Balaji Mahammad Rafi: versioned connectome reproducibility, FlyWire/H01/MICrONS benchmarks, and ethical digital continuity.',
  alternates: {
    canonical: `${SITE_ORIGIN}/research/`
  },
  openGraph: {
    title: `${activeResearchProgram.title} | Rafi S.B.M Research Lab`,
    description: activeResearchProgram.subtitle,
    url: `${SITE_ORIGIN}/research/`,
    images: [
      {
        url: OG_COVER_PATH,
        width: 1200,
        height: 630,
        alt: 'Rafi S.B.M Research Lab - Connectome Circuit Analysis'
      }
    ]
  }
};

export default function ResearchLabPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ResearchProject',
    name: activeResearchProgram.title,
    description: activeResearchProgram.subtitle,
    url: `${SITE_ORIGIN}/research/`,
    member: {
      '@type': 'Person',
      name: 'Shaik Balaji Mahammad Rafi',
      url: SITE_ORIGIN
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ResearchLabView />
    </>
  );
}
