// Scheduled blog posts (from 19 December 2026): one file pair per post in content/scheduled/.
//   <slug>.json  date, title, search title, description, focus keyword, category, image
//   <slug>.html  the article body (answer first, sections, FAQ, official sources)
//
// A post goes live at the first build on or after its date, in Dubai time. The host rebuilds the site
// on every push to main, and .github/workflows/publish-scheduled.yml pushes a small log file every day
// a post is due, so each post appears on its date without anyone touching the code.
// Until its date, a post has no page, is not on the blog or in the sitemap, and is not in the feed.
//
// To test a future day locally:  PUBLISH_DATE=2026-12-25 npm run build
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { NewPost } from './articles';

const DIR = join(process.cwd(), 'content', 'scheduled');

/** Today's date in Dubai (YYYY-MM-DD), or PUBLISH_DATE when set for a test build. */
export const publishDate = () => {
  const forced = process.env.PUBLISH_DATE;
  if (forced && /^\d{4}-\d{2}-\d{2}$/.test(forced)) return forced;
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai' }).format(new Date());
};

type Meta = Omit<NewPost, 'html'>;

const load = (): NewPost[] => {
  if (!existsSync(DIR)) return [];
  return readdirSync(DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const meta = JSON.parse(readFileSync(join(DIR, f), 'utf8')) as Meta;
      const htmlFile = join(DIR, f.replace(/\.json$/, '.html'));
      if (!existsSync(htmlFile)) throw new Error(`content/scheduled/${f} has no matching .html file`);
      if (meta.slug !== f.replace(/\.json$/, '')) throw new Error(`content/scheduled/${f}: slug must match the file name`);
      return { ...meta, html: readFileSync(htmlFile, 'utf8') };
    });
};

/** Every scheduled post, published or not (used by the checks in scripts/publish-due.mjs). */
export const allScheduledPosts = load();

/** Scheduled posts whose date has arrived in Dubai. */
export const scheduledPosts = allScheduledPosts.filter((p) => p.date.slice(0, 10) <= publishDate());
