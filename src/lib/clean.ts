import pages from '@data/pages.json';
import { hasFile } from './content';
import { imageBase } from './site';

// Leftover Reobiz theme demo text that was never replaced on the WordPress site.
const DEMO = /(lorem ipsum|egestas quis|ullamcorper|at vero eos|john doe|reobiztheme|rstheme|envato|leverage agil|dolor sit amet|consectetur|quis ipsum suspendisse|complete solution focused of any business|we are customer focused|success rate almost 100%|start your business with brainstorming|our team members|read latest updates|customers reviews)/i;
// Filler lines and buttons from the old page builder; every page now has its own clear call-to-action instead.
const FILLER = /^(advertisement|what are you waiting for\??|call now!?|whats?app now!?|discover more|read more|learn more|get started)$/i;

export const textOf = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
export const wordCount = (html: string) => (textOf(html) ? textOf(html).split(' ').length : 0);

// "USA VISA" → "USA Visa" for headings, menus and sentences.
const ACRONYMS: Record<string, string> = { Usa: 'USA', Uae: 'UAE', Uk: 'UK', Id: 'ID', Vat: 'VAT', Pro: 'PRO', Noc: 'NOC', Ded: 'DED', Gcc: 'GCC', Llc: 'LLC', Hr: 'HR', Aed: 'AED', Icp: 'ICP', Gdrfa: 'GDRFA', Mohre: 'MOHRE', Rta: 'RTA' };
export const tidyTitle = (t: string) =>
  /[A-Z]/.test(t) && t === t.toUpperCase()
    ? t.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/\b(Usa|Uae|Uk|Id|Vat|Pro|Noc|Ded|Gcc|Llc|Hr|Aed|Icp|Gdrfa|Mohre|Rta)\b/g, (m) => ACRONYMS[m]).replace(/\b(Of|In|And|For|The|To|A)\b/g, (m, _w, i: number) => (i === 0 ? m : m.toLowerCase()))
    : t;

const KEEP_CAPS = /^(UAE|USA|UK|GCC|NOC|VAT|PRO|DED|LLC|HR|ID|EID|KSA|EU|DL|RTA|MOHRE|ICP|GDRFA|AED|PDF)$/;
/** "SALARY CERTIFICATE SHOWING YOUR ANNUAL INCOME" → "Salary certificate showing your annual income". */
export const calm = (text: string) =>
  text.replace(/\baed\b/g, 'AED').replace(/\b[A-Z]{2,}(?:[ ,/&-]+[A-Z]{2,}){2,}\b/g, (run, i: number) => {
    const out = run.replace(/[A-Z]{2,}/g, (w: string) => (KEEP_CAPS.test(w) ? w : w.toLowerCase()));
    return i === 0 || /[.!?:]\s*$/.test(text.slice(0, i)) ? out.charAt(0).toUpperCase() + out.slice(1) : out;
  });

const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');
const pageByTitle = new Map((pages as { title: string; path: string }[]).map((p) => [key(p.title), p.path]));

/** "Starting from 1000 Aed" on visa pages → "AED 1,000". */
export function priceOf(html: string): string | null {
  const m = html.match(/Starting from\s*([\d,]+)\s*Aed/i);
  if (!m) return null;
  // Where the page text quotes a lower price than its "starting from" line, the lower one is the true starting price.
  const inText = [...html.matchAll(/Price[^<]{0,20}?([\d,]{3,})\s*aed/gi)].map((x) => Number(x[1].replace(/,/g, '')));
  return `AED ${Math.min(Number(m[1].replace(/,/g, '')), ...inText).toLocaleString('en-US')}`;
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

  // The manpower stock photo was pasted on unrelated pages too.
  if (!/manpower/i.test(title)) s = s.replace(/<img\b[^>]*manpower-supply-services[^>]*>/g, '');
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

  // Text the page builder left outside any paragraph gets one.
  s = s.replace(/(<\/(?:h[2-6]|p|ul|ol|article|details)>)\s*([^<\s][\s\S]*?)(?=<(?:h[2-6]|p|ul|ol|article|details|table|figure|blockquote|hr)\b|$)/g, '$1<p>$2</p>');
  // Whole paragraphs set in italics read as noise: plain text instead.
  s = s.replace(/<p>\s*<(em|i)>([\s\S]*?)<\/\1>\s*<\/p>/g, '<p>$2</p>');
  // Lines typed with a leading dash become a real list.
  s = s.replace(/<p>([\s\S]*?)<\/p>/g, (m, inner: string) => {
    const lines = inner.split(/<br\s*\/?>/).map((l) => l.trim()).filter((l) => l && !/^[.\-–•]+$/.test(l));
    if (lines.filter((l) => /^[-–•]\s*\S/.test(l)).length < 2) return m;
    let out = '';
    let open = false;
    for (const l of lines) {
      const item = /^[-–•]\s*(.+)$/.exec(l);
      if (item) out += `${open ? '' : '<ul>'}<li>${item[1]}</li>`;
      else out += `${open ? '</ul>' : ''}<p>${l}</p>`;
      open = !!item;
    }
    return out + (open ? '</ul>' : '');
  });
  s = s.replace(/<li>\s+/g, '<li>');
  // A list item with a line break in it is two items.
  s = s.replace(/<li>([^<]*?)<br\s*\/?>\s*([^<]+?)<\/li>/g, '<li>$1</li><li>$2</li>');
  // Shouting capitals inside sentences, list items and headings.
  s = s.replace(/<li>([^<]+)<\/li>/g, (m, t: string) => (/[A-Z]/.test(t) && t === t.toUpperCase() ? `<li>${tidyTitle(t.trim())}</li>` : m));
  s = s.replace(/>([^<]+)</g, (_m, t: string) => `>${calm(/[A-Z]{3}/.test(t) && t.replace(/&[a-z]+;/g, '') === t.replace(/&[a-z]+;/g, '').toUpperCase() && t.trim().length > 8 ? t.replace(t.trim(), tidyTitle(t.trim().replace(/&amp;/g, '&')).replace(/&/g, '&amp;')) : t).replace(/(?<=[a-z,] )[A-Z]{6,}\b/g, (w) => (KEEP_CAPS.test(w) ? w : w.charAt(0) + w.slice(1).toLowerCase())).replace(/\s+([,.])(?=\s|$)/g, '$1').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')')}<`);
  s = s.replace(/<(h[2-6])>([^<]+)<\/\1>/g, (_m, h: string, t: string) => `<${h}>${t.replace(/\b[A-Z]{4,}\b/g, (w) => (KEEP_CAPS.test(w) ? w : w.charAt(0) + w.slice(1).toLowerCase()))}</${h}>`);

  // Line breaks: a break in the middle of a sentence becomes a space, a break between sentences a new paragraph.
  s = s.replace(/<p>([\s\S]*?)<\/p>/g, (_m, inner: string) => `<p>${inner.replace(/\s*<br\s*\/?>\s*(?=[a-z(])/g, ' ').replace(/\s*<br\s*\/?>\s*/g, '</p><p>')}</p>`);

  // Sentences glued together ("said.The") get their space back; a rule right before a heading is doubled, so it goes.
  s = s.replace(/>([^<]+)</g, (_m, t: string) => `>${t.replace(/([a-z]{3})\.([A-Z][a-z])/g, '$1. $2')}<`);
  s = s.replace(/<hr\s*\/?>\s*(?=<h[2-6])/g, '');
  // A wall of text (120+ words in one paragraph) is split into short paragraphs at sentence ends.
  s = s.replace(/<p>([^<]{600,})<\/p>/g, (m, t: string) => {
    if (t.split(/\s+/).length < 120) return m;
    const parts: string[] = [];
    let cur = '';
    for (const sentence of t.split(/(?<=[a-z]{3}[.!?]["”’)]?)\s+(?=["“‘(]?[A-Z])/)) {
      cur += (cur ? ' ' : '') + sentence;
      if (cur.split(/\s+/).length >= 55) { parts.push(cur); cur = ''; }
    }
    if (cur && cur.split(/\s+/).length < 20 && parts.length) parts[parts.length - 1] += ` ${cur}`;
    else if (cur) parts.push(cur);
    return parts.map((x) => `<p>${x}</p>`).join('');
  });

  // Images: lazy loading and alt text; links: internal ones relative, external ones in a new tab.
  const alt = title.replace(/"/g, '&quot;');
  s = s.replace(/<img\b([^>]*?)\s*\/?>/g, (_m, attrs: string) => `<img loading="lazy" decoding="async"${/\balt="[^"]+"/.test(attrs) ? attrs : `${attrs.replace(/\salt=""/, '')} alt="${alt}"`} />`);
  s = s.replace(/href="https?:\/\/(?:www\.)?efficientgroup\.ae\//g, 'href="/');
  s = s.replace(/src="https?:\/\/(?:www\.)?efficientgroup\.ae\/wp-content/g, 'src="/wp-content');
  // Images whose file is not on this site (old uploads not copied yet) and photos hotlinked from news sites are left out.
  s = s.replace(/<img\b[^>]*\bsrc="([^"]*)"[^>]*>/g, (m, src: string) =>
    src.startsWith('/wp-content/') ? (imageBase ? m.replace(`src="${src}"`, `src="${imageBase}${src}"`) : hasFile(src) ? m : '') : /^https?:/.test(src) ? '' : m,
  );
  // Links into the old WordPress admin keep only their text; doubled words ("in in", "the The") lose the repeat.
  s = s.replace(/<a\b[^>]*href="[^"]*\/wp-admin\/[^"]*"[^>]*>([\s\S]*?)<\/a>/g, '$1');
  s = s.replace(/\b(in|the|to|of|on|for|and) \1\b/gi, '$1');
  s = s.replace(/<a\b[^>]*>\s*<\/a>/g, '').replace(/<figure\b[^>]*>\s*(?:<figcaption\b[^>]*>[\s\S]*?<\/figcaption>\s*)?<\/figure>/g, '');
  s = s.replace(/<a\b(?![^>]*\btarget=)([^>]*href="https?:\/\/[^"]*"[^>]*)>/g, '<a$1 target="_blank" rel="noopener">');

  // Empty leftovers.
  for (let i = 0; i < 3; i++) s = s.replace(/<(p|h[2-6]|li|ul|ol|strong|em|span|a)\b[^>]*>(?:\s|&nbsp;)*<\/\1>/g, '');
  s = s.replace(/\bCertifcate\b/g, 'Certificate');
  // The old visa pages styled the first letter of "visa" separately, which left "UAE v isa" and "V isa Type" in the text.
  s = s.replace(/\b([Vv]) isa(s?)\b/g, '$1isa$2');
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

// Claims in the old WordPress text that nothing on the site supports (audit 21 Dec 2026, F-02): approval rates,
// "no embassy visit" promises, theme counters ("76% Ongoing Projects"), guarantees, "leading/industry leader" lines and
// the theme's sample founder stories ("Our journey began in 2009 when our founder, Mr. John Smith…").
// A sentence that only states a doubt ("Nobody can guarantee…", "cannot be guaranteed") is kept.
const CLAIM =
  /approval rate|rate of approval|no embassy visit|no interview required|\b\d{2,3}%\s*(?:ongoing|client|project|completed)|\bguarantee(?:d|s)?\b|journey began|\bfounder\b|john smith|industry leader|leading (?:name|provider|company|providers)|one of the leading|unparalleled|top-notch|trusted name/i;
const DOUBT = /\b(?:not|cannot|can not|nobody|no one|never)\b[^.]*\bguarantee/i;
const sentencesOf = (t: string) => t.split(/(?<=[.!?])\s+(?=[A-Z"“(])/);

/**
 * Removes unsupported claims from old page text. On a country visa page the opening sales line ("Apply for Kenya…
 * with no Embassy visit… very high approval rate") is replaced once by a plain sentence about what we do.
 */
export function dropClaims(html: string, name = ''): string {
  let replaced = false;
  const plain = name
    ? `Apply for a ${name.replace(/^(?:application for|apply for)\s+/i, '')} from Dubai through Efficient Group of Companies. We tell you the documents and fees before you start, and the embassy or consulate decides every application.`
    : '';
  const fix = (inner: string) => {
    if (!CLAIM.test(textOf(inner))) return inner;
    // Blocks with links or formatting inside are kept whole unless the whole block is the claim.
    if (/<(?!\/?(?:strong|em|b|i|br)\b)[a-z]/i.test(inner)) return DOUBT.test(textOf(inner)) ? inner : '';
    const kept = sentencesOf(inner.replace(/<br\s*\/?>/g, ' ')).filter((s) => {
      const t = textOf(s);
      if (!CLAIM.test(t) || DOUBT.test(t)) return true;
      // Only a sales line that opens with "Apply…" or "Get…" is replaced; a bare "No embassy visit" line just goes.
      if (/approval rate|rate of approval|embassy visit/i.test(t) && /^\s*(?:apply|get)\b/i.test(t) && plain && !replaced) {
        replaced = true;
        return true; // replaced below
      }
      return false;
    });
    return kept
      .map((s) => (/approval rate|rate of approval|embassy visit/i.test(textOf(s)) && /^\s*(?:apply|get)\b/i.test(textOf(s)) && !DOUBT.test(textOf(s)) ? plain : s))
      .join(' ')
      .trim();
  };
  let s = html.replace(/<(p|li)>([\s\S]*?)<\/\1>/g, (_m, tag: string, inner: string) => {
    const out = fix(inner);
    return out ? `<${tag}>${out}</${tag}>` : '';
  });
  // A list or a heading left with nothing under it goes too.
  s = s.replace(/<(ul|ol)>\s*<\/\1>/g, '');
  for (let i = 0; i < 3; i++) s = s.replace(/<h([2-6])>(?:(?!<\/h\1>)[\s\S])*<\/h\1>\s*(?=<h([2-6])>|$)/g, (m, a: string, b?: string) => (!b || Number(b) <= Number(a) ? '' : m));
  return s.trim();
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

/**
 * Blog-post fixes on top of cleanHtml:
 * - stray Markdown "**" left in headings by the editor;
 * - one promotional link pasted as a heading over and over ("Get 2 Years Residency Visa") becomes one plain link;
 * - "Introduction" headings go (they say nothing) and headings lose a trailing colon;
 * - posts written with bold lines instead of headings get real <h2> headings, so readers, search engines and AI
 *   assistants can see the structure.
 */
export function tidyPost(html: string): string {
  let s = html.replace(/\*\*/g, '');
  const seen = new Set<string>();
  s = s.replace(/<h([2-6])>\s*(?:<(?:strong|em|b|i)>\s*)*(<a href="[^"]*"[^>]*>[\s\S]*?<\/a>)(?:\s*<\/(?:strong|em|b|i)>)*\s*<\/h\1>/g, (_m, _h: string, link: string) => {
    const k = textOf(link).toLowerCase();
    if (seen.has(k)) return '';
    seen.add(k);
    return `<p><strong>${link}</strong></p>`;
  });
  // Keyword lists left at the end of some posts ("Keywords: how to check visa status, UAE visa status check, …")
  // read as keyword stuffing to readers and to Google. A paragraph goes when it is 5+ short comma-separated phrases
  // with no sentence, and is labelled "Keywords:" or repeats one word in at least half the phrases. (A real list,
  // such as documents to bring, does not repeat a word like that.)
  s = s.replace(/<p>([\s\S]*?)<\/p>/g, (m, inner: string) => {
    const raw = textOf(inner);
    const t = raw.replace(/^keywords\s*:\s*/i, '').replace(/\.$/, '');
    const parts = t.split(/,\s*/);
    if (parts.length < 5 || !parts.every((x) => x.split(/\s+/).length <= 6) || /[.!?]\s/.test(t)) return m;
    const counts = new Map<string, number>();
    for (const part of parts) for (const w of new Set(part.toLowerCase().match(/[a-z]{3,}/g) ?? [])) counts.set(w, (counts.get(w) ?? 0) + 1);
    const repeated = Math.max(...counts.values()) >= parts.length / 2;
    return /^keywords\s*:/i.test(raw) || repeated ? '' : m;
  });
  s = s.replace(/<hr\s*\/?>\s*$/, '');
  s = s.replace(/<h([2-6])>\s*(?:<strong>)?\s*Introduction:?\s*(?:<\/strong>)?\s*<\/h\1>/gi, '');
  s = s.replace(/<h([2-6])>([\s\S]*?):\s*<\/h\1>/g, '<h$1>$2</h$1>');
  if ((s.match(/<h2\b/g) || []).length < 2) {
    s = s.replace(/<p>\s*<strong>([^<]{4,90})<\/strong>\s*:?\s*<\/p>/g, (_m, t: string) => `<h2>${t.trim().replace(/:$/, '')}</h2>`);
  }
  return s;
}
