import type { MetadataRoute } from 'next';
import { blogPageCount, getPages, getPosts, postsForTerm, termIndexable, termsWithPosts } from '@/lib/content';
import { site } from '@/lib/site';
import { isWritten, reviewedOn } from '@/lib/page-content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${site.url}${path}`;
  const posts = getPosts();
  const newest = posts[0]?.modified;
  return [
    { url: u('/'), lastModified: newest, priority: 1 },
    { url: u('/services/'), priority: 0.9 },
    // The date the page text really changed: the review date of a long page, 16 Dec 2026 for the short pages written then,
    // otherwise the old WordPress date (audit F-10).
    ...getPages().map((p) => ({ url: u(p.path), lastModified: reviewedOn(p.path) ?? (isWritten(p.path) ? '2026-12-16' : p.modified), priority: 0.8 })),
    { url: u('/blog/'), lastModified: newest, priority: 0.7 },
    ...Array.from({ length: blogPageCount() - 1 }, (_, i) => ({ url: u(`/blog/page/${i + 2}/`) })),
    ...posts.map((p) => ({ url: u(p.path), lastModified: p.modified, priority: 0.6 })),
    ...(['category', 'post_tag'] as const).flatMap((k) => termsWithPosts(k).filter((t) => termIndexable(k, t.slug)).map((t) => ({ url: u(t.path), lastModified: postsForTerm(k, t.slug)[0]?.modified, priority: 0.3 }))),
    { url: u('/privacy-policy/'), priority: 0.2 },
    { url: u('/terms-and-conditions/'), priority: 0.2 },
  ];
}
