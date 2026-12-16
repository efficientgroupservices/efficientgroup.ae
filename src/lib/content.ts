import { newPosts } from './articles';
import pages from '@data/pages.json';
import posts from '@data/posts.json';
import events from '@data/events.json';
import portfolios from '@data/portfolios.json';
import teams from '@data/teams.json';
import testimonials from '@data/testimonials.json';
import webStories from '@data/web-stories.json';
import taxonomies from '@data/taxonomies.json';
import { imageBase } from './site';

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
    : t;
const fix = (list: unknown) =>
  (list as Entry[]).map((e) => ({ ...e, content_html: rebrand(e.content_html), excerpt: rebrand(e.excerpt), seo: { ...e.seo, description: rebrand(e.seo.description) } }));
const pageList = fix(pages);
const postList = [...fix(posts), ...newPosts];

const all = [pageList, postList, events, portfolios, teams, testimonials, webStories].flat() as unknown as Entry[];
const byPath = new Map(all.map((e) => [e.path, e]));

export const getEntry = (path: string) => byPath.get(path);
export const getPosts = () => postList.slice().sort((a, b) => b.date.localeCompare(a.date));
export const getLatestPosts = (n: number, withImage = true) =>
  getPosts().filter((p) => !withImage || p.featured_image).slice(0, n);
export const getTerms = (taxonomy: keyof typeof taxonomies) => taxonomies[taxonomy] as unknown as Term[];

// Images live under the same /wp-content/uploads/ path as on WordPress, so old image URLs keep working.
export const imageSrc = (img: Image | null) => (img ? (img.path ? imageBase + img.path : img.url) : null);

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
export const getTerm = (kind: TermKind, slug: string) => getTerms(kind).find((t) => t.slug === slug);
