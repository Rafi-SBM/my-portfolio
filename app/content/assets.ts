const defaultProdBase = process.env.NODE_ENV === 'production' ? '/my-portfolio' : '';

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? defaultProdBase;
export const SITE_ORIGIN = process.env.SITE_ORIGIN || 'https://rafisbm.com';
export const SITE_URL = process.env.SITE_URL || 'https://rafisbm.com/';

export const getAsset = (path: string) =>
  `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;

export const RESUME_PATH = getAsset('/Resume_Rafi.S.B.M.pdf');
export const PROFILE_PATH = getAsset('/media/profile-rafi.webp');
export const PROFILE_SM_PATH = getAsset('/media/profile-rafi-sm.webp');
export const OG_COVER_PATH = `${SITE_ORIGIN}${getAsset('/media/og-cover.png')}`;
