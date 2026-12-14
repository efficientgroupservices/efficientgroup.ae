import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getEntry, getPages, getPosts, imageSrc } from '@/lib/content';
import { hasWrongContent, tidyTitle } from '@/lib/clean';
import { seoMetadata } from '@/lib/meta';
import { pageContent } from '@/lib/page-content';
import { site } from '@/lib/site';
import { PageView } from '@/views/PageView';
import { PostView } from '@/views/PostView';

// One route serves both WordPress URL shapes, unchanged:
//   /golden-visa/                    → page
//   /2024/10/22/etisalat/            → blog post (/%year%/%monthnum%/%day%/%postname%/)
export const dynamicParams = false;
export const generateStaticParams = () => [...getPages(), ...getPosts()].map((e) => ({ path: e.path.split('/').filter(Boolean) }));

type Props = { params: Promise<{ path: string[] }> };
const find = async (params: Props['params']) => getEntry(`/${(await params).path.join('/')}/`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = await find(params);
  if (!e) return {};
  if (e.type !== 'post') {
    const name = tidyTitle(e.title);
    // Pages that showed the Manpower article also carried its text as their description: give them their own.
    if (e.path === '/faq/')
      return seoMetadata({ ...e.seo, description: `Answers to common questions about ${site.name}: our services, office location, contact numbers, costs, processing times and the documents you need.` }, e.path);
    // The old description here was the theme's sample text.
    if (e.path === '/websites-development-services/')
      return seoMetadata({ ...e.seo, description: 'Website development in Dubai and across the UAE: corporate websites, e-commerce stores and blogs that are fast, mobile-friendly and built to rank on Google.' }, e.path);
    const seo = hasWrongContent(e.path, e.content_html) && e.seo.description.startsWith('Manpower Supply Services') ? { ...e.seo, description: '' } : e.seo;
    return seoMetadata(seo, e.path, {}, pageContent[e.path]?.lead ?? `${name} in Dubai, UAE. Contact ${site.name} for requirements, documents, cost and processing time for ${name}. Call or WhatsApp ${site.phoneDisplay}.`);
  }
  const img = imageSrc(e.featured_image);
  return seoMetadata(e.seo, e.path, { openGraph: { type: 'article', publishedTime: e.date, modifiedTime: e.modified, ...(img ? { images: [img] } : {}) } });
}

export default async function Page({ params }: Props) {
  const e = await find(params);
  if (!e) notFound();
  return e.type === 'post' ? <PostView e={e} /> : <PageView e={e} />;
}
