import pages from '@data/pages.json';
import posts from '@data/posts.json';
import events from '@data/events.json';
import portfolios from '@data/portfolios.json';
import teams from '@data/teams.json';
import testimonials from '@data/testimonials.json';
import webStories from '@data/web-stories.json';
import taxonomies from '@data/taxonomies.json';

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

const all = [pages, posts, events, portfolios, teams, testimonials, webStories].flat() as unknown as Entry[];
const byPath = new Map(all.map((e) => [e.path, e]));

export const getEntry = (path: string) => byPath.get(path);
export const getPosts = () => (posts as unknown as Entry[]).slice().sort((a, b) => b.date.localeCompare(a.date));
export const getLatestPosts = (n: number, withImage = true) =>
  getPosts().filter((p) => !withImage || p.featured_image).slice(0, n);
export const getTerms = (taxonomy: keyof typeof taxonomies) => taxonomies[taxonomy] as unknown as Term[];

// Images live under the same /wp-content/uploads/ path as on WordPress, so old image URLs keep working.
export const imageSrc = (img: Image | null) => (img ? img.path || img.url : null);
