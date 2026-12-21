import { getPosts } from '@/lib/content';
import { site } from '@/lib/site';

export const dynamic = 'force-static';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// RSS feed. The static build publishes it as /feed.xml (served as XML). /feed/, the address WordPress used, becomes a
// noindex page that points feed readers to /feed.xml (see scripts/build-static.mjs).
export function GET() {
  const items = getPosts()
    .slice(0, 30)
    .map(
      (p) => `<item><title>${esc(p.title)}</title><link>${p.url}</link><guid isPermaLink="true">${p.url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate>${p.categories
        .map((c) => `<category>${esc(c.name)}</category>`)
        .join('')}<description>${esc(p.seo.description)}</description></item>`,
    )
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(site.name)}</title><link>${site.url}/</link><description>${esc(
    site.description,
  )}</description><language>en</language><atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
