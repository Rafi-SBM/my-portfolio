import type { Metadata, Viewport } from 'next';
import { Newsreader, Instrument_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal'],
  variable: '--font-serif',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/my-portfolio' : '';
const SITE_URL = 'https://rafi-sbm.github.io/my-portfolio/';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f3ec' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0f12' },
  ],
};

export const metadata: Metadata = {
  title: 'Shaik Balaji Mahammad Rafi — Founding AI Engineer & Researcher',
  description:
    'Portfolio of Shaik Balaji Mahammad Rafi, Founding AI Engineer at Jaithraya. Applied AI products, distributed backend architecture, full-stack engineering, and long-term research in digital memory and human permanence.',
  keywords: [
    'Shaik Balaji Mahammad Rafi',
    'Rafi.S.B.M',
    'S.B.M. Rafi',
    'Rafi SBM',
    'Founding AI Engineer',
    'Jaithraya',
    'Kerala Ayurveda Ltd',
    'IIT Ropar',
    'Agentic AI',
    'GraphRAG',
    'Distributed Systems',
    'Digital Immortality',
    'Human Memory Preservation',
    'Google Cloud Agentic AI Finalist',
    'VVIT Computer Science',
  ],
  authors: [{ name: 'Shaik Balaji Mahammad Rafi', url: 'https://github.com/Rafi-SBM' }],
  creator: 'Shaik Balaji Mahammad Rafi',
  metadataBase: new URL('https://rafi-sbm.github.io'),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Shaik Balaji Mahammad Rafi — Founding AI Engineer & Researcher',
    description:
      'Founding AI Engineer at Jaithraya building applied AI systems and full-stack products, with long-term research ambitions in human memory preservation.',
    siteName: 'Shaik Balaji Mahammad Rafi',
    images: [
      {
        url: `${basePath}/media/og-cover.png`,
        width: 1200,
        height: 630,
        alt: 'Shaik Balaji Mahammad Rafi — Founding AI Engineer & Researcher',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaik Balaji Mahammad Rafi — Founding AI Engineer & Researcher',
    description:
      'Founding AI Engineer at Jaithraya. Applied AI, distributed systems, and long-term digital memory research.',
    images: [`${basePath}/media/og-cover.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
    apple: `${basePath}/favicon.svg`,
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shaik Balaji Mahammad Rafi',
  alternateName: ['Rafi.S.B.M', 'S.B.M. Rafi', 'Rafi SBM'],
  url: SITE_URL,
  image: `https://rafi-sbm.github.io${basePath}/media/profile-rafi.webp`,
  jobTitle: 'Founding AI Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'Jaithraya',
    url: 'https://www.jaithraya.com/',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Vasireddy Venkatadri Institute of Technology (VVIT)',
  },
  sameAs: [
    'https://github.com/Rafi-SBM',
    'https://www.linkedin.com/in/rafi-s-b-m/',
  ],
  knowsAbout: [
    'Artificial Intelligence',
    'Agentic AI',
    'Distributed Systems',
    'Software Architecture',
    'GraphRAG',
    'Full-Stack Product Engineering',
    'Human Memory Archives',
    'Japanese Language',
  ],
};

const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('color-scheme');
    var colorMeta = document.querySelector('meta[name="color-scheme"]');
    var themeMetas = document.querySelectorAll('meta[name="theme-color"]');
    if (stored === 'light' || stored === 'dark') {
      if (colorMeta) colorMeta.setAttribute('content', stored);
      document.documentElement.dataset.theme = stored;
      var hex = stored === 'light' ? '#f6f3ec' : '#0d0f12';
      for (var i = 0; i < themeMetas.length; i++) {
        themeMetas[i].setAttribute('content', hex);
      }
    } else {
      if (colorMeta) colorMeta.setAttribute('content', 'light dark');
      document.documentElement.removeAttribute('data-theme');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
