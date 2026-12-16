import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getEntry, getPages, postImage } from '@/lib/content';
import { hasWrongContent, tidyTitle } from '@/lib/clean';
import { seoMetadata } from '@/lib/meta';
import { catalog } from '@/lib/nav';
import { pageContent } from '@/lib/page-content';
import { site } from '@/lib/site';
import { PageView } from '@/views/PageView';
import { PostView } from '@/views/PostView';

// One route serves both WordPress URL shapes, unchanged:
//   /golden-visa/                    → page
//   /2024/10/22/etisalat/            → blog post (/%year%/%monthnum%/%day%/%postname%/)
export const dynamicParams = false;
export const generateStaticParams = () => [...getPages(), ...getAllPosts()].map((e) => ({ path: e.path.split('/').filter(Boolean) }));

type Props = { params: Promise<{ path: string[] }> };
const find = async (params: Props['params']) => getEntry(`/${(await params).path.join('/')}/`);

// Old page titles in capitals ("OMAN VISA - Efficient Group of Companies") read as shouting in search results:
// they are written in title case and say where the service is offered, e.g. "Oman Visa from Dubai, UAE".
const BRAND = ` - ${site.name}`;
const travelVisas = new Set(catalog.find((c) => c.id === 'international-visas')!.groups.flatMap((g) => g.links.map((l) => l.href)));
function pageTitle(title: string, name: string, path: string) {
  const head = title.endsWith(BRAND) ? title.slice(0, -BRAND.length) : title;
  if (!/[A-Z]{3}/.test(head) || head !== head.toUpperCase()) return title;
  if (/^FAQS?$/.test(head)) return `Frequently Asked Questions${BRAND}`;
  const where = /\b(UAE|Dubai)\b/i.test(name) ? '' : travelVisas.has(path) ? ' from Dubai, UAE' : ' in Dubai, UAE';
  const full = `${name}${where}${BRAND}`;
  return full.length > 66 ? `${name}${where.replace(', UAE', '')}${BRAND}` : full;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = await find(params);
  if (!e) return {};
  if (e.type !== 'post') {
    const name = tidyTitle(e.title);
    // Pages that showed the Manpower article also carried its text as their description: give them their own.
    if (e.path === '/faq/')
      return seoMetadata({ ...e.seo, title: pageTitle(e.seo.title, name, e.path), description: `Answers to common questions about ${site.name}: our services, office location, contact numbers, costs, processing times and the documents you need.` }, e.path);
    if (e.path === '/2-year-residency-visa/')
      return seoMetadata({ ...e.seo, title: pageTitle(e.seo.title, name, e.path), description: 'A 2-year UAE residence visa through a job, your own company or family sponsorship: routes, steps and documents. We confirm cost and time before you start.' }, e.path);
    // The old description here was the theme's sample text.
    if (e.path === '/websites-development-services/')
      return seoMetadata({ ...e.seo, title: pageTitle(e.seo.title, name, e.path), description: 'Website development in Dubai and across the UAE: corporate websites, e-commerce stores and blogs that are fast, mobile-friendly and built to rank on Google.' }, e.path);
    const seo = { ...e.seo, title: pageTitle(e.seo.title, name, e.path) };
    if (hasWrongContent(e.path, e.content_html) && e.seo.description.startsWith('Manpower Supply Services')) seo.description = '';
    return seoMetadata(seo, e.path, {}, pageContent[e.path]?.lead ?? `${name} in Dubai, UAE. Contact ${site.name} for requirements, documents, cost and processing time for ${name}. Call or WhatsApp ${site.phoneDisplay}.`);
  }
  return seoMetadata(e.seo, e.path, { openGraph: { type: 'article', publishedTime: e.date, modifiedTime: e.modified, images: [postImage(e).src] } });
}

export default async function Page({ params }: Props) {
  const e = await find(params);
  if (!e) notFound();
  return e.type === 'post' ? <PostView e={e} /> : <PageView e={e} />;
}
