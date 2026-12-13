import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// `npm run build:static` produces a fully static site in /out (any static host).
// `npm run build` produces a regular Next.js server build (Vercel, Node) with image optimisation.
const isStatic = process.env.STATIC_EXPORT === 'true';

const nextConfig: NextConfig = {
  output: isStatic ? 'export' : undefined,
  trailingSlash: isStatic,
  images: {
    unoptimized: isStatic,
    formats: ['image/avif', 'image/webp'],
  },
  poweredByHeader: false,
};

export default withNextIntl(nextConfig);
