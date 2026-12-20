import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';
const isVercel = process.env.VERCEL === '1' || process.env.NEXT_PUBLIC_DEPLOY_TARGET === 'vercel';
const basePath = isProd && !isVercel ? '/my-portfolio' : '';
const siteUrl = isVercel ? 'https://rafisbm.com/' : 'https://rafi-sbm.github.io/my-portfolio/';
const siteOrigin = isVercel ? 'https://rafisbm.com' : 'https://rafi-sbm.github.io';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
    NEXT_PUBLIC_SITE_ORIGIN: siteOrigin,
  },
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
