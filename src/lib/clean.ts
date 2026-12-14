import { imageBase } from './site';

// Leftover Reobiz theme demo text that was never replaced on the WordPress site.
const DEMO = /(lorem ipsum|egestas quis|ullamcorper|at vero eos|john doe|reobiztheme|rstheme|envato|leverage agil|dolor sit amet|consectetur|quis ipsum suspendisse)/i;

/** Turns exported WordPress/Elementor HTML into clean article HTML: drops demo blocks and layout leftovers, fixes links and images. */
export function cleanHtml(html: string): string {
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
  s = s.replace(/<h1\b/g, '<h2').replace(/<\/h1>/g, '</h2>');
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
