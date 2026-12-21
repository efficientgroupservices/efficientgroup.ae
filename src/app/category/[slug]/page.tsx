import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PostList } from '@/components/PostList';
import { getPages, getPosts, getTerm, postsForTerm, termIndexable, termsWithPosts } from '@/lib/content';
import { seoMetadata } from '@/lib/meta';
import { site } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => termsWithPosts('category').map((t) => ({ slug: t.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTerm('category', (await params).slug);
  if (!t) return {};
  // A term named like a post or service page would share its title: the list page says it is a list of articles.
  const clash = [...getPages(), ...getPosts()].some((e) => e.seo.title === t.seo.title);
  const named = clash ? { ...t.seo, title: `${t.name} Articles | Efficient Group` } : t.seo;
  const seo = termIndexable('category', t.slug) ? named : { ...named, robots: { noindex: true, nofollow: false } };
  // A description of 140+ characters that says what the list holds (the old one had about 90).
  return seoMetadata(seo, t.path, {}, `${t.name}: guides for UAE residents and companies from ${site.name} in Dubai, with the official rules, steps and documents.`);
}

export default async function TermPage({ params }: Props) {
  const t = getTerm('category', (await params).slug);
  if (!t) notFound();
  return (
    <PostList
      title={t.name}
      intro={t.description || undefined}
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: t.name, path: t.path }]}
      posts={postsForTerm('category', t.slug)}
    />
  );
}
