import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PostList } from '@/components/PostList';
import { POSTS_PER_PAGE, blogPageCount, getPosts } from '@/lib/content';
import { site } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => Array.from({ length: blogPageCount() - 1 }, (_, i) => ({ n: String(i + 2) }));

type Props = { params: Promise<{ n: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = (await params).n;
  return { title: { absolute: `Blog - Page ${n} - ${site.name}` }, description: `Page ${n} of the ${site.name} blog: guides and news on UAE visas, work permits, business setup, PRO services and life in Dubai.`, alternates: { canonical: `/blog/page/${n}/` } };
}

export default async function BlogPaged({ params }: Props) {
  const n = Number((await params).n);
  const posts = getPosts().slice((n - 1) * POSTS_PER_PAGE, n * POSTS_PER_PAGE);
  if (!posts.length) notFound();
  return (
    <PostList title={`Blog: Page ${n}`} crumbs={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: `Page ${n}`, path: `/blog/page/${n}/` }]} posts={posts} page={n} pages={blogPageCount()} basePath="/blog/" />
  );
}
