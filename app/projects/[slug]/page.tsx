import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyView from '../../components/CaseStudyView';
import {
  CASE_STUDY_SLUGS,
  getAdjacentCaseStudies,
  getProjectBySlug
} from '../../content/projects';
import { OG_COVER_PATH, SITE_ORIGIN } from '../../content/assets';

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Case Study Not Found' };
  }

  const canonical = `${SITE_ORIGIN}/projects/${project.slug}/`;
  return {
    title: `${project.shortTitle} - Case Study`,
    description: project.tagline,
    alternates: { canonical },
    openGraph: {
      title: `${project.title} | Rafi S.B.M`,
      description: project.tagline,
      url: canonical,
      type: 'article',
      images: [
        {
          url: OG_COVER_PATH,
          width: 1200,
          height: 630,
          alt: project.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Rafi S.B.M`,
      description: project.tagline,
      images: [OG_COVER_PATH]
    }
  };
}

export default async function CaseStudyPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentCaseStudies(slug);
  const liveLink = project.links.find((l) => l.kind === 'live')?.url;
  const codeLink = project.links.find((l) => l.kind === 'github')?.url;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.summary,
    author: {
      '@type': 'Person',
      name: 'Shaik Balaji Mahammad Rafi',
      url: SITE_ORIGIN
    },
    url: `${SITE_ORIGIN}/projects/${project.slug}/`,
    ...(liveLink ? { sameAs: liveLink } : {}),
    ...(codeLink ? { codeRepository: codeLink } : {}),
    programmingLanguage: project.tech
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyView project={project} prevProject={prev} nextProject={next} />
    </>
  );
}
