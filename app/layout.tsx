import type { Metadata } from 'next';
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

const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/my-portfolio' : '';

export const metadata: Metadata = {
  title: 'Shaik Balaji Mahammad Rafi | Founding AI Engineer',
  description:
    'Portfolio of Shaik Balaji Mahammad Rafi, Founding AI Engineer at Jaithraya, building applied AI products, reliable software systems, and exploring digital memory research.',
  keywords: [
    'Rafi.S.B.M',
    'rafi.s.b.m',
    'rafisbm',
    'sbmrafi',
    'sbm rafi',
    'SBM Rafi',
    's.b.m. rafi',
    's.b.m.rafi',
    'S.B.M. Rafi',
    'sbm.rafi',
    'Rafi SBM',
    'Rafi-SBM',
    'rafisbm',
    'Rafi-Luffy',
    'Rafi Luffy',
    'rafiluffy',
    'Shaik Balaji Mahammad Rafi',
    'Shaik Balaji Rafi',
    'Shaik Rafi',
    'Balaji Rafi',
    'Balaji Mahammad Rafi',
    'Shaik Mahammad Rafi',
    'S.B.M. Rafi Portfolio',
    'Rafi.S.B.M Portfolio',
    'sbmrafi Portfolio',
    'Rafi SBM Portfolio',
    'Rafi Luffy Portfolio',
    'AI Engineer',
    'Founding AI Engineer',
    'Jaithraya',
    'Distributed Systems',
    'Agentic AI',
    'Multi-Agent Systems',
    'LangGraph',
    'GraphRAG',
    'Full Stack Developer',
    'Systems Architect',
    'IIT Ropar',
    'Google Agentic AI Finalist',
    'Google Cloud Agentic AI Grand Finalist'
  ],
  authors: [{ name: 'Shaik Balaji Mahammad Rafi', url: 'https://github.com/Rafi-SBM' }],
  creator: 'Shaik Balaji Mahammad Rafi',
  metadataBase: new URL('https://rafi-sbm.github.io'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://rafi-sbm.github.io/my-portfolio/',
    title: 'Shaik Balaji Mahammad Rafi | Founding AI Engineer',
    description:
      'Founding AI Engineer at Jaithraya. Applied AI, product engineering, distributed systems, and digital memory research.',
    siteName: 'Rafi Editions ’26'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaik Balaji Mahammad Rafi | Founding AI Engineer',
    description: 'Founding AI Engineer at Jaithraya, building AI products and exploring digital memory research.'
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

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${manrope.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
