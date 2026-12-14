import type { Metadata } from 'next';
import type { Seo } from './content';

export const DEFAULT_OG = '/images/dubai-skyline-burj-khalifa-sunset.jpg';

// Same title, description and canonical as the live WordPress page.
// When the old page had no description at all, `fallback` gives it a specific one (never a duplicate of the site default).
export function seoMetadata(seoIn: Seo, path: string, extra: Partial<Metadata> = {}, fallback = ''): Metadata {
  const seo = { ...seoIn, description: seoIn.description || fallback };
  return {
    title: { absolute: seo.title },
    ...(seo.description ? { description: seo.description } : {}),
    alternates: { canonical: path },
    robots: seo.robots?.noindex ? { index: false, follow: !seo.robots.nofollow } : undefined,
    openGraph: { title: seo.title, ...(seo.description ? { description: seo.description } : {}), url: path, images: [DEFAULT_OG], ...((extra.openGraph as object) || {}) },
    ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== 'openGraph')),
  };
}
