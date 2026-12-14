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
  async redirects() {
    // Old post URLs WordPress already redirects (from _wp_old_slug).
    const old = oldSlugRedirects.map((r) => ({ source: r.source, destination: r.destination, permanent: true }));
    // Theme demo content and empty shop pages from the old site: send visitors (and Google) to the closest real page.
    const retired: [string, string][] = [
      ['/shop', '/'], ['/cart', '/'], ['/checkout', '/'], ['/my-account', '/'],
      ['/page-2', '/services/'], ['/page-3', '/services/'], ['/onepage', '/services/'], ['/pricing-table', '/services/'],
      ['/team', '/about/'], ['/teams/:slug', '/about/'], ['/team-category/:slug', '/about/'],
      ['/portfolios/:slug', '/services/'], ['/portfolio-category/:slug', '/services/'],
      ['/testimonials/:slug', '/'], ['/testimonial-category/:slug', '/'],
      ['/events', '/blog/'], ['/events/:slug', '/blog/'], ['/event-category/:slug', '/blog/'],
      ['/web-stories', '/blog/'], ['/web-stories/2', '/2-year-residency-visa/'],
      ['/web-stories/business-consulting-services-in-uae', '/consultation-services/'],
    ];
    return [...old, ...retired.map(([source, destination]) => ({ source, destination, permanent: true }))];
  },
};

export default nextConfig;
