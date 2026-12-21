import { newPosts } from './articles';
import pages from '@data/pages.json';
import posts from '@data/posts.json';
import events from '@data/events.json';
import portfolios from '@data/portfolios.json';
import teams from '@data/teams.json';
import testimonials from '@data/testimonials.json';
import webStories from '@data/web-stories.json';
import taxonomies from '@data/taxonomies.json';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { imageBase } from './site';
import merged from '@data/redirects-blog-review.json';
import { POST_SEO, isUnlisted } from './post-review';

export type Image = { id: number; url: string; path: string | null; alt: string; width: number | null; height: number | null };
export type TermRef = { name: string; slug: string; path: string };
export type Seo = {
  title: string;
  description: string;
  canonical: string;
  robots: { noindex: boolean; nofollow: boolean };
  focus_keyphrase: string | null;
};
export type Entry = {
  id: number;
  type: string;
  slug: string;
  path: string;
  url: string;
  title: string;
  date: string;
  modified: string;
  author: string | null;
  excerpt: string;
  featured_image: Image | null;
  categories: TermRef[];
  tags: TermRef[];
  content_html: string;
  word_count: number;
  seo: Seo;
};
export type Term = { id: number; name: string; slug: string; path: string; url: string; description: string; count: number; seo: Seo };

// The old visa pages named another company ("Green Apple Travel & Tourism"); the owner confirmed the name is Efficient Group of Companies.
// The company was founded in 2010: the old "over 10 years" / "over a decade" lines now say 15 years (owner's instruction).
const rebrand = (t: string) =>
  t
    ? t
        .replace(/Green\s+Apple\s+Travel(?:\s+(?:and|&|&amp;)\s+Tourism)?/gi, 'Efficient Group of Companies')
        .replace(/\bover 10 years\b/gi, 'over 15 years')
        .replace(/\bover a decade of experience\b/gi, 'over 15 years of experience')
        .replace(/\bfor over a decade\b/gi, 'for over 15 years')
        .replace(/(?<![-/\w])Uae(?![-\w.])/g, 'UAE') // not inside file names
    : t;
// Titles typed as "in Uae" or "Pro Services" get their acronyms back.
// Typos and a repeated name in old page titles ("INSURANCE SEVICES", "ALGERIA VISA ALGERIA VISA") are corrected too.
const acronyms = (t: string) =>
  t
    .replace(/\bUae\b/g, 'UAE')
    .replace(/\bPro (Services?|Service Provider)\b/g, 'PRO $1')
    .replace(/\bSEVICES\b/g, 'SERVICES')
    .replace(/\bSevices\b/g, 'Services')
    .replace(/ PAYMENT VOUCHER NEW\b/g, ' PAYMENT VOUCHER')
    // Misspelt names stay in the URLs (they rank), but headings and titles spell them correctly (PAGE-RULES.md).
    .replace(/\bCROTIA\b/g, 'CROATIA').replace(/\bCrotia\b/g, 'Croatia')
    .replace(/\bLITHUNIA\b/g, 'LITHUANIA').replace(/\bLithunia\b/g, 'Lithuania')
    .replace(/\bINVESTER\b/g, 'INVESTOR').replace(/\bInvester\b/g, 'Investor')
    .replace(/\bSPONSERSHIP\b/g, 'SPONSORSHIP').replace(/\bSponsership\b/g, 'Sponsorship')
    .replace(/\s*\/\s*(?=[A-Z])/g, ' / ')
    .replace(/^(.{4,}?) \1\b/, '$1');
const fix = (list: unknown) =>
  (list as Entry[]).map((e) => ({
    ...e,
    title: acronyms(e.title),
    content_html: rebrand(e.content_html),
    excerpt: rebrand(e.excerpt),
    seo: { ...e.seo, title: acronyms(e.seo.title), description: rebrand(e.seo.description) },
  }));
// The manpower service is called "Manpower Recruitment & Supply" everywhere (owner's wording, December 2026).
const MANPOWER = 'Manpower Recruitment & Supply';
const pageList = fix(pages).map((e) =>
  e.path === '/manpower-supplier-in-uae/'
    ? {
        ...e,
        title: `${MANPOWER} in UAE`,
        content_html: e.content_html.replace(/Manpower Supply Services in Dubai, UAE/g, `${MANPOWER} in Dubai, UAE`),
        seo: {
          ...e.seo,
          // Search title and description from data/pages.json (audit F-05, 21 Dec 2026); the visible name stays the owner's wording.
          title: e.seo.title,
          description: e.seo.description,
        },
      }
    : e,
);
// Blog review (see post-review.ts): merged posts are gone (redirected), off-topic news is kept online but noindexed and
// unlisted, and the posts that stay get search titles and descriptions that fit in search results.
const MOVED = new Map((merged as { source: string; destination: string }[]).map((r) => [r.source, r.destination]));
const relink = (html: string) =>
  html.replace(/href="(?:https?:\/\/(?:www\.)?efficientgroup\.ae)?(\/[^"#?]*)/g, (m, p: string) => (MOVED.has(p) ? `href="${MOVED.get(p)}` : m));
// Rewritten posts (December 2026): content/posts/<slug>.html replaces the old WordPress text, and <slug>.json gives
// its heading, search title, description and the date the facts were checked (shown as "Updated").
type Rewrite = { title: string; seoTitle: string; description: string; reviewed: string; sources: string[] };
const REWRITES = join(process.cwd(), 'content', 'posts');
const rewriteOf = (slug: string) => {
  const html = join(REWRITES, `${slug}.html`);
  const meta = join(REWRITES, `${slug}.json`);
  if (!existsSync(html) || !existsSync(meta)) return null;
  return { html: readFileSync(html, 'utf8'), ...(JSON.parse(readFileSync(meta, 'utf8')) as Rewrite) };
};
const allPosts = [...fix(posts), ...newPosts]
  .filter((e) => !MOVED.has(e.path))
  .map((e) => {
    const hidden = isUnlisted(e);
    const r = hidden ? null : rewriteOf(e.slug);
    const seo = r ? { title: r.seoTitle, description: r.description } : POST_SEO[e.slug];
    return {
      ...e,
      ...(r ? { title: r.title, excerpt: r.description, modified: `${r.reviewed}T12:00:00` } : {}),
      content_html: relink(r ? r.html : e.content_html),
      unlisted: hidden,
      seo: { ...e.seo, ...(seo ?? {}), ...(hidden ? { robots: { noindex: true, nofollow: false } } : {}) },
    };
  });
const postList = allPosts.filter((e) => !e.unlisted);

const all = [pageList, allPosts, events, portfolios, teams, testimonials, webStories].flat() as unknown as Entry[];
const byPath = new Map(all.map((e) => [e.path, e]));

export const getEntry = (path: string) => byPath.get(path);
/** Posts shown on the blog, in feeds and in the sitemap (newest first). */
export const getPosts = () => postList.slice().sort((a, b) => b.date.localeCompare(a.date));
/** Every post that has a page, including the unlisted (noindexed) ones. */
export const getAllPosts = () => allPosts as Entry[];
export const getLatestPosts = (n: number, withImage = true) =>
  getPosts().filter((p) => !withImage || p.featured_image).slice(0, n);
export const getTerms = (taxonomy: keyof typeof taxonomies) => taxonomies[taxonomy] as unknown as Term[];

// A site image is used only when its file is in public/. The old WordPress uploads are not there (yet), and the
// WordPress server is gone, so pointing at them would show broken images. Once they are copied into
// public/wp-content/uploads/ with the same paths, they appear again automatically.
const PUBLIC_DIR = join(process.cwd(), 'public');
export const hasFile = (path: string) => {
  try {
    return existsSync(join(PUBLIC_DIR, decodeURIComponent(path.split(/[?#]/)[0])));
  } catch {
    return false;
  }
};
export const imageSrc = (img: Image | null) => {
  if (!img) return null;
  if (img.path) return imageBase ? imageBase + img.path : hasFile(img.path) ? img.path : null;
  if (img.url.startsWith('/')) return hasFile(img.url) ? img.url : null;
  return /^https?:\/\/(?:www\.)?efficientgroup\.ae\//.test(img.url) ? null : img.url;
};

// Posts without a working photo get a stock photo that fits their topic, always the same one for the same post.
const COVERS = {
  visa: ['/images/passport-visa-stamps.jpg', '/images/passport-visa-application.jpg', '/images/eg-visa-passport.jpg', '/images/eg-visa-passport-stamps.jpg'],
  jobs: ['/images/uae-jobs-safety-helmets.jpg', '/images/eg-cta-jobs-hard-hats.jpg'],
  business: ['/images/business-bay-dubai-sunset.jpg', '/images/eg-about-business-bay.jpg', '/images/downtown-dubai-towers.jpg', '/images/eg-cta-downtown-dubai.jpg'],
  dubai: ['/images/dubai-skyline-burj-khalifa-sunset.jpg', '/images/dubai-skyline-night.jpg', '/images/dubai-skyline-silhouette-sunset.jpg', '/images/eg-hero-dubai-skyline.jpg', '/images/eg-header-skyline-sunset.jpg'],
};
const coverFor = (e: Entry) => {
  const topic = `${e.title} ${e.categories.map((c) => c.slug).join(' ')}`.toLowerCase();
  const set = /visa|passport|immigration|residen|umrah|emirates id|absconding/.test(topic)
    ? COVERS.visa
    : /job|manpower|labour|labor|worker|recruit|construction/.test(topic)
      ? COVERS.jobs
      : /business|company|licen[cs]e|pro service|tax|vat|bank|invest|econom|trade|market|profit/.test(topic)
        ? COVERS.business
        : COVERS.dubai;
  const n = [...e.slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return set[n % set.length];
};
/** The picture shown for a post: its own photo when the file exists, otherwise a matching stock photo. */
export const postImage = (e: Entry) => {
  const own = imageSrc(e.featured_image);
  return own ? { src: own, alt: e.featured_image?.alt || e.title, own: true } : { src: coverFor(e), alt: '', own: false };
};

// Pages that are theme demo leftovers or empty WooCommerce pages: 301-redirected in next.config.ts instead of rebuilt.
export const RETIRED_PAGES = ['/shop/', '/cart/', '/checkout/', '/my-account/', '/page-2/', '/page-3/', '/onepage/', '/pricing-table/', '/team/', '/estate-planning/', '/cloud-computing/', '/change-management/'];

export const getPages = () =>
  pageList.filter((p) => p.path !== '/' && p.path !== '/blog/' && !RETIRED_PAGES.includes(p.path));

export const POSTS_PER_PAGE = 12;
export const blogPageCount = () => Math.ceil(getPosts().length / POSTS_PER_PAGE);

export type TermKind = 'category' | 'post_tag';
export const postsForTerm = (kind: TermKind, slug: string) =>
  getPosts().filter((p) => (kind === 'category' ? p.categories : p.tags).some((t) => t.slug === slug));
export const termsWithPosts = (kind: TermKind) => getTerms(kind).filter((t) => postsForTerm(kind, t.slug).length > 0);
/** A category or tag page worth showing in search: at least 3 listed posts, and not WordPress's "Uncategorized".
 *  Thinner list pages stay online for visitors but are noindexed and left out of the sitemap. */
export const termIndexable = (kind: TermKind, slug: string) => slug !== 'uncategorized' && postsForTerm(kind, slug).length >= 3;
export const getTerm = (kind: TermKind, slug: string) => getTerms(kind).find((t) => t.slug === slug);
