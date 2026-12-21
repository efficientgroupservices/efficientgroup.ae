import type { Metadata, Viewport } from 'next';
import './globals.css';
import { TopBar, Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Analytics } from '@/components/Analytics';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { site } from '@/lib/site';
import { graph, organizationSchema, websiteSchema } from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s - ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_AE', images: ['/images/dubai-skyline-burj-khalifa-sunset.jpg'] },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#0a2552', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* In the head of every page; a page's own `alternates` (its canonical) would replace one set in metadata. */}
        <link rel="alternate" type="application/rss+xml" title={site.name} href={`${site.url}/feed.xml`} />
      </head>
      <body suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  );
}
