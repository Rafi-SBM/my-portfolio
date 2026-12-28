import type { Metadata } from 'next';
import ResearchLabView from '../components/ResearchLabView';
import { OG_COVER_PATH, SITE_ORIGIN } from '../content/assets';
import { activeResearchProgram } from '../content/research';
import { REPO_URL } from '../content/versionDrift';

export const metadata: Metadata = {
  title: 'Research Lab - Self-Healing Circuit Analysis for Versioned Connectomes',
  description:
    'What happens when old neuron IDs meet a new FlyWire release: no error, and 68.8% of cell type connections look changed. Results, code and working paper by Shaik Balaji Mahammad Rafi.',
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
    },
    subjectOf: {
      '@type': 'SoftwareSourceCode',
      name: 'flywire-agent',
      codeRepository: REPO_URL,
      programmingLanguage: 'Python',
      license: 'https://opensource.org/licenses/MIT',
      version: '0.2.0'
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
