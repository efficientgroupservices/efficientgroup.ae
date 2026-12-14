import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PostList } from '@/components/PostList';
import { getTerm, postsForTerm, termsWithPosts } from '@/lib/content';
import { seoMetadata } from '@/lib/meta';
import { site } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => termsWithPosts('category').map((t) => ({ slug: t.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTerm('category', (await params).slug);
  return t ? seoMetadata(t.seo, t.path, {}, `Articles, guides and news about ${t.name} in the UAE from ${site.name}.`) : {};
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
