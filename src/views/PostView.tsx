import Image from 'next/image';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { PostCard, formatDate } from '@/components/PostCard';
import { cleanHtml, faqsOf, tidyPost, withHeadingIds } from '@/lib/clean';
import { getPosts, postImage, termsWithPosts, type Entry } from '@/lib/content';
import { serviceFor } from '@/lib/post-review';
import { articleSchema, faqSchema, graph } from '@/lib/schema';
import { site, whatsappLink } from '@/lib/site';

const liveTags = new Set(termsWithPosts('post_tag').map((t) => t.slug));

export function PostView({ e }: { e: Entry }) {
  const { html, toc } = withHeadingIds(tidyPost(cleanHtml(e.content_html, e.title)));
  const service = e.type === 'post' && e.id > 0 ? serviceFor(e.title) : null;
  const img = postImage(e);
  const cat = e.categories.find((c) => c.slug !== 'uncategorized');
  const related = getPosts()
    .filter((p) => p.id !== e.id && (cat ? p.categories.some((c) => c.slug === cat.slug) : true))
    .slice(0, 3);
  const faqs = faqsOf(html);

  return (
    <>
      <PageHeader title={e.title} crumbs={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, ...(cat ? [{ name: cat.name, path: cat.path }] : []), { name: e.title, path: e.path }]}>
        <p className="mt-4 flex items-center gap-2 text-sm text-white/80">
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <time dateTime={e.date}>{formatDate(e.date)}</time>
          {e.modified.slice(0, 10) !== e.date.slice(0, 10) && (
            <span>
              · Updated <time dateTime={e.modified}>{formatDate(e.modified)}</time>
            </span>
          )}
        </p>
      </PageHeader>

      <article className="mx-auto max-w-3xl px-4 py-12">
        <div className="img-fallback relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl">
          <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>
        {toc.length >= 3 && (
          <nav aria-label="In this article" className="mb-8 rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-extrabold text-navy-900">In this article</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[0.97rem]">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-brand-600 hover:underline">
                    {t.text.replace(/^\d+[.)]\s*/, '')}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="prose-content [&_h2]:scroll-mt-28" dangerouslySetInnerHTML={{ __html: html }} />
        {service && (
          <aside aria-label="Related service" className="mt-10 rounded-2xl border border-line bg-surface p-6">
            <p className="text-lg font-extrabold text-navy-900">Need help with {service.name}?</p>
            <p className="mt-2 text-[0.97rem] text-muted">
              {site.name} has handled paperwork for clients in Dubai since 2010. Tell us your case and we will explain the documents, cost and time before you start.
            </p>
            <p className="mt-4 flex flex-wrap gap-3">
              <Link href={service.href} className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-900">
                See {service.name}
              </Link>
              <a href={whatsappLink(`Hello Efficient Group, I read your article "${e.title}" and need help with ${service.name}.`)} target="_blank" rel="noopener" className="rounded-full px-5 py-2.5 text-sm font-bold text-brand-600 ring-1 ring-brand-600 hover:bg-brand-50">
                WhatsApp {site.phoneDisplay}
              </a>
            </p>
          </aside>
        )}
        {/* Only tags that still have a list page: the others now forward to the blog (audit F-13). */}
        {e.tags.some((t) => liveTags.has(t.slug)) && (
          <ul className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Tags">
            {e.tags.filter((t) => liveTags.has(t.slug)).map((t) => (
              <li key={t.slug}>
                <Link href={t.path} className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-600 hover:bg-brand-600 hover:text-white">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </article>


      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mx-auto max-w-7xl px-4 pb-12">
          <h2 id="related-title" className="mb-5 text-2xl font-extrabold text-navy-900">
            Related Articles
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.id}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <ContactSection />
      <JsonLd data={graph(articleSchema(e), ...(faqs.length ? [faqSchema(faqs)] : []))} />
    </>
  );
}
