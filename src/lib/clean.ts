import { imageBase } from './site';

// Leftover Reobiz theme demo text that was never replaced on the WordPress site.
const DEMO = /(lorem ipsum|egestas quis|ullamcorper|at vero eos|john doe|reobiztheme|rstheme|envato|leverage agil|dolor sit amet|consectetur|quis ipsum suspendisse)/i;

/** Turns exported WordPress/Elementor HTML into clean article HTML: drops demo blocks and layout leftovers, fixes links and images. */
export function cleanHtml(html: string, title = ''): string {
  let s = html || '';
  s = s.replace(/<section><\/section>/g, '');
  s = s.replace(/<p class="(?:progress|counter|map|subtitle)">[\s\S]*?<\/p>/g, '');
  s = s.replace(/<div data-form-id="[^"]*">[\s\S]*?<\/div>/g, '');
  s = s.replace(/<ul class="contact">[\s\S]*?<\/ul>/g, '');
  s = s.replace(/<div class="(?:price|cta)">[\s\S]*?<\/div>/g, '');
  s = s.replace(/<img[^>]*>/g, (m) =>
    /reobiztheme|rstheme/.test(m) ? '' : m.replace(/\s(?:srcset|sizes)="[^"]*"/g, '').replace('<img', '<img loading="lazy" decoding="async"'),
  );
  s = s.replace(/<a class="button"[^>]*>[\s\S]*?<\/a>/g, (m) => (/reobiztheme|href=""|href="#"/.test(m) ? '' : m));
  s = s.replace(/<div class="card">[\s\S]*?<\/div>/g, (m) => (DEMO.test(m) ? '' : m.replace(/<a href="[^"]*reobiztheme[^"]*">([\s\S]*?)<\/a>/g, '$1')));
  s = s.replace(/<(p|ul|ol|details|blockquote|figure|h[1-6])\b[^>]*>[\s\S]*?<\/\1>/g, (m) => (DEMO.test(m) ? '' : m));
  // Every image gets alt text (falls back to the page title) so image search and screen readers can describe it.
  const alt = title.replace(/"/g, '&quot;');
  s = s.replace(/<img\b[^>]*>/g, (m) => (/\balt="[^"]+"/.test(m) ? m : m.replace(/\salt=""/, '').replace('<img', `<img alt="${alt}"`)));
  // Demo links inside text lose the link; real external links open in a new tab.
  s = s.replace(/<a\b[^>]*href="[^"]*(?:reobiztheme|rstheme)[^"]*"[^>]*>([\s\S]*?)<\/a>/g, '$1');
  s = s.replace(/<a\b(?![^>]*\btarget=)([^>]*href="https?:\/\/(?!(?:www\.)?efficientgroup\.ae)[^"]*"[^>]*)>/g, '<a$1 target="_blank" rel="noopener">');
  s = s.replace(/<h1\b/g, '<h2').replace(/<\/h1>/g, '</h2>');
  // Keep a clean outline under the page H1: if the content starts its headings at h3 or lower, shift them up.
  const levels = [...s.matchAll(/<h([2-6])\b/g)].map((m) => Number(m[1]));
  const top = levels.length ? Math.min(...levels) : 2;
  if (top > 2) s = s.replace(/<(\/?)h([3-6])\b/g, (_m, c: string, n: string) => `<${c}h${Number(n) - (top - 2)}`);
  s = s.replace(/href="https?:\/\/(?:www\.)?efficientgroup\.ae\//g, 'href="/');
  s = s.replace(/src="https?:\/\/(?:www\.)?efficientgroup\.ae\/wp-content/g, `src="${imageBase}/wp-content`);
  s = s.replace(/<(p|h[2-6])>(?:\s|&nbsp;|<br\s*\/?>)*<\/\1>/g, '');
  return s.trim();
}

export const textOf = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
export const wordCount = (html: string) => (textOf(html) ? textOf(html).split(' ').length : 0);

/** Question/answer pairs from <details> blocks, for FAQPage structured data. */
export function faqsOf(html: string): { q: string; a: string }[] {
  return [...html.matchAll(/<details><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)]
    .map((m) => ({ q: textOf(m[1]), a: textOf(m[2]) }))
    .filter((f) => f.q && f.a);
}

// "USA VISA" → "USA Visa" for use inside sentences and menus.
export const tidyTitle = (t: string) =>
  t === t.toUpperCase()
    ? t.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\bUsa\b/, 'USA').replace(/\bUae\b/, 'UAE').replace(/\bId\b/, 'ID')
    : t;

/** Adds an id to every <h2> and returns a table of contents (helps sitelinks, "jump to" results and AI citations). */
export function withHeadingIds(html: string): { html: string; toc: { id: string; text: string }[] } {
  const toc: { id: string; text: string }[] = [];
  const seen = new Set<string>();
  const out = html.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g, (m, attrs: string, inner: string) => {
    const text = textOf(inner);
    if (!text) return m;
    let id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'section';
    while (seen.has(id)) id += '-2';
    seen.add(id);
    toc.push({ id, text });
    return `<h2${attrs.replace(/\sid="[^"]*"/, '')} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}
