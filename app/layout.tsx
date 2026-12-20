import type { Metadata, Viewport } from 'next';
import { Manrope, Space_Mono } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
});

const mono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap'
});

const defaultProdBase = process.env.NODE_ENV === 'production' ? '/my-portfolio' : '';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? defaultProdBase;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rafi-sbm.github.io/my-portfolio/';
const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://rafi-sbm.github.io';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#040507'
};

export const metadata: Metadata = {
  title: 'Shaik Balaji Mahammad Rafi | Founding AI Engineer',
  description:
    'Portfolio of Shaik Balaji Mahammad Rafi (Rafi.S.B.M), Founding AI Engineer at Jaithraya, building production AI systems, distributed infrastructure, and exploring digital memory research.',
  keywords: [
    'Rafi.S.B.M',
    'rafi.s.b.m',
    'rafisbm',
    'sbmrafi',
    'sbm rafi',
    'SBM Rafi',
    'Rafi SBM',
    'Rafi-SBM',
    'Shaik Balaji Mahammad Rafi',
    'Founding AI Engineer',
    'Jaithraya',
    'PraKul',
    'AI Engineer',
    'Agentic AI',
    'Multi-Agent Systems',
    'Distributed Systems',
    'LangGraph',
    'GraphRAG',
    'Full Stack Developer',
    'Systems Architect',
    'IIT Ropar',
    'Kerala Ayurveda',
    'Google Agentic AI Finalist',
    'Google Cloud Agentic AI Grand Finalist'
  ],
  authors: [{ name: 'Shaik Balaji Mahammad Rafi', url: 'https://github.com/Rafi-SBM' }],
  creator: 'Shaik Balaji Mahammad Rafi',
  metadataBase: new URL(SITE_ORIGIN),
  alternates: {
    canonical: SITE_URL
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Shaik Balaji Mahammad Rafi | Founding AI Engineer',
    description:
      'Founding AI Engineer at Jaithraya. Applied AI, distributed systems, product engineering, and long-term digital memory research.',
    siteName: 'Rafi Editions ’26',
    images: [
      {
        url: `${basePath}/media/og-cover.png`,
        width: 1200,
        height: 630,
        alt: 'Shaik Balaji Mahammad Rafi — Founding AI Engineer'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaik Balaji Mahammad Rafi | Founding AI Engineer',
    description:
      'Founding AI Engineer at Jaithraya, building AI products and exploring digital memory research.',
    images: [`${basePath}/media/og-cover.png`]
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
    apple: `${basePath}/favicon.svg`
  }
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shaik Balaji Mahammad Rafi',
  alternateName: 'Rafi.S.B.M',
  url: SITE_URL,
  image: `${SITE_ORIGIN}${basePath}/media/profile-rafi.webp`,
  jobTitle: 'Founding AI Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'Jaithraya',
    url: 'https://www.jaithraya.com/'
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Vasireddy Venkatadri Institute of Technology (VVIT)'
  },
  sameAs: ['https://github.com/Rafi-SBM', 'https://www.linkedin.com/in/rafi-s-b-m/'],
  knowsAbout: [
    'Artificial Intelligence',
    'Agentic AI',
    'Distributed Systems',
    'GraphRAG',
    'Software Architecture',
    'Digital Memory Research',
    'Japanese Language'
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className={`${manrope.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
