// Builds the site as plain HTML files in out/ for a static host (DigitalOcean Static Site plan).
//   npm run build:static
// A static host cannot send 301 redirects, so for every old WordPress URL that the server version redirects,
// this writes out/<old-path>/index.html: an instant meta-refresh page with a canonical link to the new page.
// Google treats an instant meta refresh as a permanent redirect.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = join(dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const out = join(root, 'out');

const build = spawnSync('npx', ['next', 'build'], { cwd: root, stdio: 'inherit', shell: true, env: { ...process.env, STATIC_EXPORT: '1' } });
if (build.status !== 0) process.exit(build.status ?? 1);

// The RSS feed is exported as a file called "feed". It is published as /feed.xml, which the host serves as XML.
// /feed/ (the WordPress address) would be served as a web page, so Google could index the XML as an empty page:
// it becomes a small noindex page that sends people and feed readers (via rel="alternate") to /feed.xml.
const feed = join(out, 'feed');
if (existsSync(feed) && !existsSync(join(feed, 'index.html'))) {
  const xml = readFileSync(feed);
  rmSync(feed);
  mkdirSync(feed);
  writeFileSync(join(out, 'feed.xml'), xml);
  writeFileSync(
    join(feed, 'index.html'),
    '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>RSS feed | Efficient Group of Companies</title>' +
      '<meta name="robots" content="noindex, follow"><link rel="alternate" type="application/rss+xml" title="Efficient Group of Companies" href="https://efficientgroup.ae/feed.xml">' +
      '<meta http-equiv="refresh" content="0;url=/feed.xml"></head><body><p>Our RSS feed has moved to <a href="/feed.xml">https://efficientgroup.ae/feed.xml</a>.</p></body></html>',
  );
}

const site = 'https://efficientgroup.ae';
const read = (f) => JSON.parse(readFileSync(join(root, f), 'utf8'));
const rules = [...read('data/redirects-old-slugs.json'), ...read('data/redirects-retired.json'), ...read('data/redirects-blog-review.json')];

// Turn "/teams/:slug" or "/:year(\\d{4})" into a regular expression; returns the destination with params filled in.
const compile = ({ source, destination }) => {
  const names = [];
  const pattern = source
    .replace(/\/$/, '')
    .replace(/:(\w+)(\([^)]*\))?(\*)?/g, (_m, name, re, star) => {
      names.push(name);
      return star ? '(.*)' : re ?? '([^/]+)';
    });
  const rx = new RegExp(`^${pattern}/?$`);
  return (path) => {
    const m = rx.exec(path);
    if (!m) return null;
    let to = destination;
    names.forEach((n, i) => (to = to.replace(`:${n}`, m[i + 1])));
    return to;
  };
};
const matchers = rules.map(compile);
const target = (path) => {
  for (const f of matchers) {
    const to = f(path);
    if (to) return to;
  }
  return null;
};

// Every URL the old site listed in its sitemaps, plus the old-slug sources.
const csv = readFileSync(join(root, 'data/efficientgroup-all-urls.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
const paths = new Set(rules.filter((r) => !r.source.includes(':')).map((r) => (r.source.endsWith('/') ? r.source : `${r.source}/`)));
for (const line of csv) {
  const m = line.match(/https?:\/\/[^/,]+(\/[^,]*)/);
  if (m) paths.add(m[1]);
}

// The year, month and day archives WordPress had (/2024/, /2024/12/, /2024/12/06/): one forward page for each that has posts.
for (const p of read('data/posts.json')) {
  const [, y, m, d] = p.path.match(/^\/(\d{4})\/(\d{2})\/(\d{2})\//) ?? [];
  if (y) for (const a of [`/${y}/`, `/${y}/${m}/`, `/${y}/${m}/${d}/`]) paths.add(a);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
let written = 0;
for (const path of paths) {
  const to = target(path);
  if (!to) continue;
  const file = join(out, path, 'index.html');
  if (existsSync(file)) continue; // a real page lives here
  const url = `${site}${to}`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${esc(url)}"><meta http-equiv="refresh" content="0;url=${esc(to)}"><script>location.replace(${JSON.stringify(to)})</script></head><body><p>This page has moved to <a href="${esc(to)}">${esc(url)}</a>.</p></body></html>\n`,
  );
  written++;
}
console.log(`\nStatic site ready in out/ - ${written} forward pages written for old URLs.`);
