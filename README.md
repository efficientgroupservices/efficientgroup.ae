# efficientgroup.ae: Next.js website

This is the new efficientgroup.ae website, built with Next.js 15 (App Router), TypeScript and Tailwind CSS 4.
It replaces the WordPress site. Every URL stays exactly the same, so existing Google rankings are kept.

## Run it

```bash
npm install
cp .env.example .env.local      # optional settings, see below
npm run dev                     # http://localhost:3000
npm run build && npm start      # production
```

## Settings (`.env.local`)

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | Your AdSense publisher ID (`ca-pub-…`). While it is empty, ads are switched off and no empty ad boxes are shown. |
| `NEXT_PUBLIC_SHOW_AD_PLACEHOLDERS` | `1` shows grey "Advertisement" boxes where the ads will go. Use it for design previews only. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional form service URL (Formspree, Web3Forms…). While empty, the enquiry form opens WhatsApp with the enquiry already filled in. |

Business details (phone, email, address, social links, team, reviews) are all in `src/lib/site.ts`.

## Project layout

```
data/                    Content exported from the WordPress database (pages, posts, SEO, menus, media, redirects)
src/app/                 Routes (page.tsx = homepage)
src/components/          Header, Footer, AdSlot, ContactSection/ContactForm, PageHeader, PostCard, JsonLd …
src/lib/content.ts       Reads the data/ JSON files
src/lib/nav.ts           Main menu (built from the WordPress menu) and footer links
src/lib/schema.ts        Structured data (JSON-LD) for Google and AI assistants
src/lib/site.ts          Business details and settings
```

## Images

The WordPress uploads must keep their paths. Download every file listed in `image-urls-to-download.txt` (from the export) into
`public/wp-content/uploads/…` with the same folder structure. Old image URLs indexed by Google Images will then keep working.

Stock photos in `public/images/` are free Unsplash photos (sources in `public/images/IMAGE-CREDITS.md`). None of them shows a person.

## Status

- [x] Design system: header with mega menus, footer, trust bar, service cards, CTA banners, AdSense slots
- [x] Homepage, matching the approved design v2: v3 layout with green accents, 12 service cards, "Why Choose" strip, About with stats, 4 latest posts, enquiry bar; reviews block appears only when real reviews are added in `src/lib/site.ts`
- [x] Privacy Policy and Terms & Conditions pages (needed for AdSense)
- [x] `/services/` hub page linking to every service and visa page
- [x] Same title, description and canonical as the live site; Organization and WebSite JSON-LD
- [x] The 53 old-slug 301 redirects; `trailingSlash: true`
- [x] All inner pages: 123 service/visa/info pages and 97 blog posts on one catch-all route, blog index with pagination, category and tag archives
- [x] Demo-content clean-up at render time (`src/lib/clean.ts`); empty WordPress pages get a consultation template
- [x] `sitemap.xml`, `robots.txt` (search and AI crawlers allowed), `llms.txt`, Service/BlogPosting/FAQPage/Breadcrumb JSON-LD
- [x] 301 redirects for theme demo URLs (teams, portfolios, testimonials, events, shop pages)
- [x] `python3 scripts/check-urls.py http://localhost:3000` checks all 309 old URLs (currently 252 identical, 57 redirected, 0 problems)
- [x] RSS at `/feed/`, `llms-full.txt`, security headers, default social image, table of contents on posts, redirects for author/date archives
- [x] Lighthouse SEO score 100 on home, service, post and blog pages
- [ ] After launch: run `python3 scripts/indexnow.py`, submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools
- [ ] Copy WordPress uploads into `public/wp-content/uploads/` and set `NEXT_PUBLIC_WP_IMAGE_BASE=` (until then images load from the live WordPress site)
- [x] Official logo (colour in the header, silver in the footer, ribbon mark as the browser icon)
- [ ] Team photos, reviews and social links
