import type { Metadata } from 'next';
import Portfolio from './portfolio';
import { SITE_ORIGIN } from './content/assets';

export const metadata: Metadata = {
  alternates: {
    canonical: '/'
  },
  openGraph: {
    url: `${SITE_ORIGIN}/`
  }
};

export default function Page() {
  return <Portfolio />;
}
