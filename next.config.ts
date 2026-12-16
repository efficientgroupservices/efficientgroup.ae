import type { NextConfig } from 'next';
import oldSlugRedirects from './data/redirects-old-slugs.json';
import retiredRedirects from './data/redirects-retired.json';
import mergedPostRedirects from './data/redirects-blog-review.json';

// Two ways to build the site:
// - `npm run build`: a Node.js server (DigitalOcean Web Service, Vercel). Real 301/308 redirects and security headers.
// - `npm run build:static`: plain HTML files in `out/` for a static host (DigitalOcean's free Static Site plan).
//   A static host cannot send redirects, so scripts/build-static.mjs writes an instant-forward page for each old URL.
const isStatic = process.env.STATIC_EXPORT === '1';

async function headers() {
  return [
    {
      source: '/:path*',
      headers: [
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    },
    { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/wp-content/uploads/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
  ];
}

async function redirects() {
  // Old post URLs WordPress already redirects (from _wp_old_slug), then theme demo pages, empty shop pages
  // and other WordPress URL shapes, each sent to the closest real page; then duplicate and thin posts merged in the
  // December 2026 blog review.
  return [...oldSlugRedirects, ...retiredRedirects, ...mergedPostRedirects].map((r) => ({ source: r.source, destination: r.destination, permanent: true }));
}

const nextConfig: NextConfig = {
  // Every WordPress URL ends in "/", so keep it that way to protect rankings.
  trailingSlash: true,
  output: isStatic ? 'export' : 'standalone',
  poweredByHeader: false,
  images: isStatic
    ? { unoptimized: true }
    : {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [{ protocol: 'https', hostname: 'efficientgroup.ae', pathname: '/wp-content/uploads/**' }],
      },
  ...(isStatic ? {} : { headers, redirects }),
};

export default nextConfig;
