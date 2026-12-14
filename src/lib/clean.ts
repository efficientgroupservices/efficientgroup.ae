import pages from '@data/pages.json';
import { imageBase } from './site';

// Leftover Reobiz theme demo text that was never replaced on the WordPress site.
const DEMO = /(lorem ipsum|egestas quis|ullamcorper|at vero eos|john doe|reobiztheme|rstheme|envato|leverage agil|dolor sit amet|consectetur|quis ipsum suspendisse|complete solution focused of any business|we are customer focused|success rate almost 100%|start your business with brainstorming|our team members|read latest updates|customers reviews)/i;
// Filler lines and buttons from the old page builder; every page now has its own clear call-to-action instead.
const FILLER = /^(what are you waiting for\??|call now!?|whats?app now!?|discover more|read more|learn more|get started)$/i;

export const textOf = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
export const wordCount = (html: string) => (textOf(html) ? textOf(html).split(' ').length : 0);

// "USA VISA" → "USA Visa" for headings, menus and sentences.
const ACRONYMS: Record<string, string> = { Usa: 'USA', Uae: 'UAE', Uk: 'UK', Id: 'ID', Vat: 'VAT', Pro: 'PRO', Noc: 'NOC', Ded: 'DED', Gcc: 'GCC', Llc: 'LLC' };
export const tidyTitle = (t: string) =>
  /[A-Z]/.test(t) && t === t.toUpperCase()
    ? t.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/\b(Usa|Uae|Uk|Id|Vat|Pro|Noc|Ded|Gcc|Llc)\b/g, (m) => ACRONYMS[m]).replace(/\b(Of|In|And|For|The|To|A)\b/g, (m, _w, i: number) => (i === 0 ? m : m.toLowerCase()))
    : t;

const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');
const pageByTitle = new Map((pages as { title: string; path: string }[]).map((p) => [key(p.title), p.path]));

/** "Starting from 1000 Aed" on visa pages → "AED 1,000". */
export function priceOf(html: string): string | null {
  const m = html.match(/Starting from\s*([\d,]+)\s*Aed/i);
  return m ? `AED ${Number(m[1].replace(/,/g, '')).toLocaleString('en-US')}` : null;
}

const KEEP: Record<string, string[]> = { a: ['href', 'target', 'rel'], img: ['src', 'alt', 'width', 'height'], td: ['colspan', 'rowspan'], th: ['colspan', 'rowspan'] };

/** Turns exported WordPress/Elementor HTML into clean, readable article HTML. */
export function cleanHtml(html: string, title = ''): string {
  let s = html || '';
  s = s.replace(/<section><\/section>/g, '');
  s = s.replace(/<p class="(?:progress|counter|map|subtitle)">[\s\S]*?<\/p>/g, '');
  s = s.replace(/<div data-form-id="[^"]*">[\s\S]*?<\/div>/g, '');
  s = s.replace(/<ul class="contact">[\s\S]*?<\/ul>/g, '');
  s = s.replace(/<div class="(?:price|cta)">[\s\S]*?<\/div>/g, '');
  s = s.replace(/<(style|script)\b[\s\S]*?<\/\1>/gi, '');

  // Demo images and demo links go; the words inside a demo link stay.
  s = s.replace(/<img\b[^>]*>/g, (m) => (/reobiztheme|rstheme/.test(m) ? '' : m));
  s = s.replace(/<a class="button"[^>]*href="[^"]*(?:reobiztheme|rstheme)[^"]*"[^>]*>[\s\S]*?<\/a>/g, '');
  s = s.replace(/Lorem ipsum[^<]*(?:<br\s*\/?>[^<]*)?/g, '');
  s = s.replace(/<a\b[^>]*href="[^"]*(?:reobiztheme|rstheme)[^"]*"[^>]*>([\s\S]*?)<\/a>/g, '$1');
  // Old buttons: filler text, dead links and short-links to unknown WhatsApp numbers are removed.
  s = s.replace(/<a class="button"[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (m, href: string, inner: string) => (!href || href === '#' || /wa\.link|wa\.me/.test(href) || FILLER.test(textOf(inner)) ? '' : m));

  // Cards keep their box; every other wrapper <div> from the page builder is dropped.
  s = s.replace(/<div class="card">([\s\S]*?)<\/div>/g, '<article data-card>$1</article>');
  s = s.replace(/<\/?div\b[^>]*>/g, '');
  // Strip page-builder classes, inline styles and data attributes (some of them made text invisible).
  s = s.replace(/<([a-z][a-z0-9]*)\b([^>]*)>/gi, (m, tag: string, attrs: string) => {
    const t = tag.toLowerCase();
    if (t === 'article' && /data-card/.test(attrs)) return '<article class="card">';
    const keep = KEEP[t] ?? [];
    const kept = [...attrs.matchAll(/([a-z-]+)="([^"]*)"/gi)].filter(([, n]) => keep.includes(n.toLowerCase())).map(([, n, v]) => ` ${n}="${v}"`).join('');
    const button = t === 'a' && /class="button"/.test(attrs) ? ' class="button"' : '';
    return `<${t}${button}${kept}${/\/\s*$/.test(attrs) ? ' /' : ''}>`;
  });

  // Demo blocks and filler lines.
  s = s.replace(/<article class="card">[\s\S]*?<\/article>/g, (m) => (DEMO.test(m) ? '' : m));
  s = s.replace(/<(p|ul|ol|details|blockquote|figure|h[1-6])\b[^>]*>[\s\S]*?<\/\1>/g, (m) => (DEMO.test(m) || FILLER.test(textOf(m)) ? '' : m));

  // Headings: no shouting capitals, no trailing "!", one clean outline under the page H1.
  s = s.replace(/<h1\b/g, '<h2').replace(/<\/h1>/g, '</h2>');
  s = s.replace(/<(h[2-6])>([\s\S]*?)<\/\1>/g, (_m, h: string, inner: string) => `<${h}>${/<a\b/.test(inner) ? inner : tidyTitle(textOf(inner)).replace(/\s*!+$/, '')}</${h}>`);
  const levels = [...s.matchAll(/<h([2-6])\b/g)].map((m) => Number(m[1]));
  const top = levels.length ? Math.min(...levels) : 2;
  if (top > 2) s = s.replace(/<(\/?)h([3-6])\b/g, (_m, c: string, n: string) => `<${c}h${Number(n) - (top - 2)}`);
  // Card titles link to the matching service page.
  s = s.replace(/(<article class="card">[\s\S]*?<h3>)([\s\S]*?)(<\/h3>)/g, (m, a: string, inner: string, b: string) => {
    const k = key(textOf(inner));
    const path = pageByTitle.get(k) ?? pageByTitle.get(k + 'services') ?? pageByTitle.get(k.replace(/services$/, ''));
    return path ? `${a}<a href="${path}">${tidyTitle(textOf(inner))}</a>${b}` : `${a}${tidyTitle(textOf(inner))}${b}`;
  });

  // Line breaks: a break in the middle of a sentence becomes a space, a break between sentences a new paragraph.
  s = s.replace(/<p>([\s\S]*?)<\/p>/g, (_m, inner: string) => `<p>${inner.replace(/\s*<br\s*\/?>\s*(?=[a-z(])/g, ' ').replace(/\s*<br\s*\/?>\s*/g, '</p><p>')}</p>`);

  // Images: lazy loading and alt text; links: internal ones relative, external ones in a new tab.
  const alt = title.replace(/"/g, '&quot;');
  s = s.replace(/<img\b([^>]*?)\s*\/?>/g, (_m, attrs: string) => `<img loading="lazy" decoding="async"${/\balt="[^"]+"/.test(attrs) ? attrs : `${attrs.replace(/\salt=""/, '')} alt="${alt}"`} />`);
  s = s.replace(/href="https?:\/\/(?:www\.)?efficientgroup\.ae\//g, 'href="/');
  s = s.replace(/src="https?:\/\/(?:www\.)?efficientgroup\.ae\/wp-content/g, `src="${imageBase}/wp-content`);
  s = s.replace(/<a\b(?![^>]*\btarget=)([^>]*href="https?:\/\/[^"]*"[^>]*)>/g, '<a$1 target="_blank" rel="noopener">');

  // Empty leftovers.
  for (let i = 0; i < 3; i++) s = s.replace(/<(p|h[2-6]|li|ul|ol|strong|em|span|a)\b[^>]*>(?:\s|&nbsp;)*<\/\1>/g, '');
  s = s.replace(/\bCertifcate\b/g, 'Certificate');
  // Cards: the old theme's stock icons go (they rendered huge and said nothing); real logos stay.
  s = s.replace(/<article class="card">[\s\S]*?<\/article>/g, (m) => m.replace(/<img\b[^>]*\/wp-content\/uploads\/2023\/07\/[^>]*>/g, ''));
  // A run of cards that are only a title becomes a tick list; other runs of cards sit in a grid.
  const CARD = '<article class="card">[\\s\\S]*?<\\/article>';
  s = s.replace(new RegExp(`(?:${CARD}\\s*){2,}`, 'g'), (run) => {
    const cards = [...new Set(run.match(new RegExp(CARD, 'g')) ?? [])]; // the old pages repeated some cards
    const titleOnly = cards.every((c) => /^<article class="card">\s*<h[2-4]>[\s\S]*?<\/h[2-4]>\s*<\/article>$/.test(c));
    if (titleOnly) return `<ul class="checklist">${cards.map((c) => `<li>${c.replace(/<\/?(?:article|h[2-4])\b[^>]*>/g, '').trim()}</li>`).join('')}</ul>\n`;
    return `<div class="card-grid">${cards.join('')}</div>\n`;
  });
  // Headings left with nothing under them (their section was a slider, form or demo block) are removed.
  for (let i = 0; i < 4; i++) {
    s = s.replace(/<h([2-6])>(?:(?!<\/h\1>)[\s\S])*<\/h\1>\s*(?=<h([2-6])>|$)/g, (m, a: string, b?: string) => (!b || Number(b) <= Number(a) ? '' : m));
  }
  return s.replace(/\n{3,}/g, '\n\n').trim();
}

/** Question/answer pairs from <details> blocks, for FAQPage structured data. */
export function faqsOf(html: string): { q: string; a: string }[] {
  return [...html.matchAll(/<details><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)]
    .map((m) => ({ q: textOf(m[1]), a: textOf(m[2]) }))
    .filter((f) => f.q && f.a);
}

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

// Pages that showed another page's article on the old site (the Manpower Supply text was pasted onto these).
const MANPOWER_PAGES = ['/manpower-supplier-in-uae/'];
export const hasWrongContent = (path: string, html: string) => /Manpower Supply Services in Dubai/.test(html) && !MANPOWER_PAGES.includes(path);
