import Link from 'next/link';
import { AdSlot } from './AdSlot';
import { ContactSection } from './ContactSection';
import { PageHeader, type Crumb } from './PageHeader';
import { PostCard } from './PostCard';
import { termsWithPosts, type Entry } from '@/lib/content';

// Shared layout for the blog index, its paginated pages, and category/tag archives.
export function PostList({ title, intro, crumbs, posts, page, pages, basePath }: { title: string; intro?: string; crumbs: Crumb[]; posts: Entry[]; page?: number; pages?: number; basePath?: string }) {
  const current = crumbs[crumbs.length - 1].path.startsWith('/blog/') ? '/blog/' : crumbs[crumbs.length - 1].path;
  const href = (n: number) => (n === 1 ? `${basePath}` : `${basePath}page/${n}/`);
  return (
    <>
      <PageHeader title={title} intro={intro} crumbs={crumbs} />
      <section className="mx-auto max-w-7xl px-4 py-12">
        <nav aria-label="Blog categories" className="mb-8">
          <ul className="flex flex-wrap gap-2">
            {[{ name: 'All Articles', path: '/blog/' }, ...termsWithPosts('category').filter((t) => t.slug !== 'uncategorized')].map((t) => (
              <li key={t.path}>
                <Link
                  href={t.path}
                  aria-current={t.path === current ? 'page' : undefined}
                  className={`block rounded-full border px-4 py-1.5 text-sm font-semibold ${t.path === current ? 'border-brand-600 bg-brand-600 text-white' : 'border-line text-navy-900 hover:border-brand-600 hover:text-brand-600'}`}
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.id}>
              <PostCard post={p} as="h2" />
            </li>
          ))}
        </ul>
        {page && pages && pages > 1 && basePath && (
          <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={href(n)}
                aria-current={n === page ? 'page' : undefined}
                className={`grid h-10 min-w-10 place-items-center rounded-lg border px-3 font-semibold ${n === page ? 'border-brand-600 bg-brand-600 text-white' : 'border-line text-navy-900 hover:border-brand-600 hover:text-brand-600'}`}
              >
                {n}
              </Link>
            ))}
          </nav>
        )}
      </section>
      <AdSlot className="mb-10" />
      <ContactSection />
    </>
  );
}
