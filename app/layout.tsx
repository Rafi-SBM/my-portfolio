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
const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://rafisbm.com';
const CANONICAL_TITLE = 'Shaik Balaji Mahammad Rafi (Rafi S.B.M.) | Founding AI Engineer';
const CANONICAL_DESCRIPTION =
  'Official portfolio of Shaik Balaji Mahammad Rafi (Rafi S.B.M.), Founding AI Engineer at Jaithraya. Architecting distributed PostgreSQL & Redis workers, multi-agent AI workflows, and personal memory preservation research.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#040507'
};

export const metadata: Metadata = {
  title: {
    default: CANONICAL_TITLE,
    template: '%s | Rafi S.B.M.'
  },
  description: CANONICAL_DESCRIPTION,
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_ORIGIN,
    title: CANONICAL_TITLE,
    description: CANONICAL_DESCRIPTION,
    siteName: 'Shaik Balaji Mahammad Rafi',
    images: [
      {
        url: `${SITE_ORIGIN}/media/og-cover.png`,
        width: 1200,
        height: 630,
        alt: CANONICAL_TITLE
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: CANONICAL_TITLE,
    description: CANONICAL_DESCRIPTION,
    images: [`${SITE_ORIGIN}/media/og-cover.png`]
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: [
      { url: `${basePath}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${basePath}/icon-96.png`, sizes: '96x96', type: 'image/png' },
      { url: `${basePath}/favicon.ico`, sizes: 'any' }
    ],
    shortcut: `${basePath}/favicon.ico`,
    apple: `${basePath}/apple-touch-icon.png`
  }
};

const entityPersonJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_ORIGIN}/#person`,
  name: 'Shaik Balaji Mahammad Rafi',
  alternateName: ['Rafi S.B.M.', 'Rafi SBM', 'S.B.M. Rafi'],
  jobTitle: 'Founding AI Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'Jaithraya',
    url: 'https://www.jaithraya.com/'
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Vasireddy Venkatadri International Technological University'
  },
  url: SITE_ORIGIN,
  image: `${SITE_ORIGIN}/media/profile-rafi.webp`,
  knowsAbout: [
    'Agentic AI',
    'Multi-Agent Systems',
    'GraphRAG',
    'Distributed Systems',
    'PostgreSQL',
    'Redis',
    'BullMQ',
    'TypeScript',
    'Python'
  ],
  sameAs: [
    'https://in.linkedin.com/in/rafi-s-b-m',
    'https://www.linkedin.com/in/rafi-s-b-m/',
    'https://github.com/Rafi-SBM',
    'https://www.youtube.com/@sbmtech2389'
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('rafisbm-theme');if(t==='light'||t==='dark'){var r=document.documentElement;r.classList.toggle('light',t==='light');r.classList.toggle('dark',t==='dark');r.dataset.theme=t;r.style.colorScheme=t;var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',t==='light'?'#f8fafc':'#040507');}}catch(e){}})();"
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entityPersonJsonLd) }}
        />
      </head>
      <body className={`${manrope.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
