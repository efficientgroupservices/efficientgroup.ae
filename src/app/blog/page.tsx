import type { Metadata } from 'next';
import { PostList } from '@/components/PostList';
import { POSTS_PER_PAGE, blogPageCount, getEntry, getPosts } from '@/lib/content';
import { seoMetadata } from '@/lib/meta';

const blog = getEntry('/blog/')!;
export const metadata: Metadata = seoMetadata(blog.seo, '/blog/');

export default function BlogPage() {
  return (
    <PostList
      title="Blog"
      intro={blog.seo.description}
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }]}
      posts={getPosts().slice(0, POSTS_PER_PAGE)}
      page={1}
      pages={blogPageCount()}
      basePath="/blog/"
    />
  );
}
