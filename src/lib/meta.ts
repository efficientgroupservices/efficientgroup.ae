import type { Metadata } from 'next';
import type { Seo } from './content';

export const DEFAULT_OG = '/images/dubai-skyline-burj-khalifa-sunset.jpg';

// Share image by section, so links shared on WhatsApp and Facebook show what the page is about (audit F-14).
export const ogImageFor = (path: string) =>
  /work-permit/.test(path) ? '/images/eg-visa-passport.jpg'
  : /manpower|recruitment|technical|labour|tadbeer|housemaid/.test(path) ? '/images/uae-jobs-safety-helmets.jpg'
  : /visa|umrah/.test(path) ? '/images/passport-visa-stamps.jpg'
  : /licen[cs]e|business|biz-|pro-services|ejari|vat|office|insurance|amer|tasheel|economic|clearing|sponsership|consultation|liquidation|voucher|immigration|typing|health-card|fine|absconding/.test(path) ? '/images/business-bay-dubai-sunset.jpg'
  : DEFAULT_OG;

// Same title, description and canonical as the live WordPress page.
// When the old page had no description at all, `fallback` gives it a specific one (never a duplicate of the site default).
// Many old descriptions were whole paragraphs: search results show about 155 characters, so they end on a full word there.
export const shortDescription = (d: string) => {
  const t = d.replace(/\s+/g, ' ').trim();
  if (t.length <= 160) return t;
  const cut = t.slice(0, 156);
  const sentence = cut.lastIndexOf('. ');
  return sentence > 90 ? cut.slice(0, sentence + 1) : `${cut.replace(/\s+\S*$/, '').replace(/[\s,;:–—-]+$/, '')}…`;
};

export function seoMetadata(seoIn: Seo, path: string, extra: Partial<Metadata> = {}, fallback = ''): Metadata {
  const seo = { ...seoIn, description: shortDescription(seoIn.description || fallback) };
  return {
    title: { absolute: seo.title },
    ...(seo.description ? { description: seo.description } : {}),
    alternates: { canonical: path },
    robots: seo.robots?.noindex ? { index: false, follow: !seo.robots.nofollow } : undefined,
    openGraph: { title: seo.title, ...(seo.description ? { description: seo.description } : {}), url: path, images: [ogImageFor(path)], ...((extra.openGraph as object) || {}) },
    ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== 'openGraph')),
  };
}
