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
    return oldSlugRedirects.map((r) => ({ source: r.source, destination: r.destination, permanent: true }));
  },
};

export default nextConfig;
