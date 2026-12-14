import type { NextConfig } from 'next';
import oldSlugRedirects from './data/redirects-old-slugs.json';

const nextConfig: NextConfig = {
  // Every WordPress URL ends in "/", so keep it that way to protect rankings.
  trailingSlash: true,
  // Runs on Vercel as-is; on DigitalOcean use `node .next/standalone/server.js`.
  output: 'standalone',
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'efficientgroup.ae', pathname: '/wp-content/uploads/**' }],
  },
  async headers() {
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
  },
  async redirects() {
    // Old post URLs WordPress already redirects (from _wp_old_slug).
    const old = oldSlugRedirects.map((r) => ({ source: r.source, destination: r.destination, permanent: true }));
    // Theme demo content and empty shop pages from the old site: send visitors (and Google) to the closest real page.
    const retired: [string, string][] = [
      ['/shop', '/'], ['/cart', '/'], ['/checkout', '/'], ['/my-account', '/'],
      ['/page-2', '/services/'], ['/page-3', '/services/'], ['/onepage', '/services/'], ['/pricing-table', '/services/'],
      ['/estate-planning', '/services/'], ['/cloud-computing', '/services/'], ['/change-management', '/services/'],
      ['/team', '/about/'], ['/teams/:slug', '/about/'], ['/team-category/:slug', '/about/'],
      ['/portfolios/:slug', '/services/'], ['/portfolio-category/:slug', '/services/'],
      ['/testimonials/:slug', '/'], ['/testimonial-category/:slug', '/'],
      ['/events', '/blog/'], ['/events/:slug', '/blog/'], ['/event-category/:slug', '/blog/'],
      ['/web-stories', '/blog/'], ['/web-stories/2', '/2-year-residency-visa/'],
      ['/web-stories/business-consulting-services-in-uae', '/consultation-services/'],
      // Other WordPress URL shapes Google may still hold: author and date archives, archive pagination, comment feed.
      ['/author/:slug*', '/blog/'],
      ['/:year(\\d{4})', '/blog/'], ['/:year(\\d{4})/:month(\\d{2})', '/blog/'], ['/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})', '/blog/'],
      ['/blog/page/1', '/blog/'],
      ['/category/:slug/page/:n', '/category/:slug/'], ['/tag/:slug/page/:n', '/tag/:slug/'],
      ['/comments/feed', '/feed/'],
    ];
    return [...old, ...retired.map(([source, destination]) => ({ source, destination, permanent: true }))];
  },
};

export default nextConfig;
