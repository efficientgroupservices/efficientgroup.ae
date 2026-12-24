# Rules for long service pages and blog posts (2,500+ words)

Owner: Jay, for Efficient Group of Companies (efficientgroup.ae). Set on 19 December 2026.
Raised on 21 December 2026: the minimum is now 2,500 words (normally 2,500 to 3,200). This replaces every "2,000" in older
instructions, including the daily task's prompt.
These rules are for anyone, person or AI session, who writes or expands a service page.

## The goal

Every service page and blog post has at least 2,500 words of useful content that fully answers the reader's question,
ranks on Google and can be quoted by AI search (ChatGPT, Claude, Perplexity, Google AI Overviews).
Publishing nothing is better than publishing a padded or unverified page. Google treats many thin,
similar pages made at once as "scaled content abuse", so every page must be its own work.

## Where a page lives

- One file per page: `src/lib/long-pages/<slug>.ts`, default-exporting a `LongPage`. Start the file with `import { faq } from './faq';` and `import type { LongPage } from './index';`. Never import a value (such as `faq`) from `./index`: index.ts imports every page file, so that circular import makes `npm run build` fail with "Cannot access ... before initialization".
- Give the page `reviewed: 'YYYY-MM-DD'` (the Dubai date you wrote it). The site shows it as "Updated <date>" and uses it as the sitemap date; change it only when the content really changes.
- Add one import and one line to `longPages` in `src/lib/long-pages/index.ts`, keyed by the path (`'/trade-license-renewal/'`). That replaces the short version in `src/lib/page-content.ts`; do not delete the short version.
  The current short text of the country visa pages and of 15 service pages is in `src/lib/page-content-refresh.ts` (cleaned 23 December 2026); the old text in `data/pages.json` is no longer shown.
- Format models: `src/lib/page-content-business.ts` and `src/lib/page-content-work-permits.ts`. Read one in full before writing.
- A section is `{ h, p?, list?, note?, html? }`. `p` and `note` are wrapped in `<p>` by the site, list items in `<li>`. Links are plain HTML: `<a href="/ejari/">Ejari registration</a>`. The FAQ section uses `html: faq([[question, answer], ...])`.
- Title and description: update `seo.title` (60 characters or fewer, main keyword first) and `seo.description` (140 to 158 characters) of the page in `data/pages.json`. Load and save that file with Python `json.dumps(pages, ensure_ascii=False, indent=1)` so the rest of the file does not change. Never change `slug`, `path`, `url` or `id`.
- Never change a URL. Some slugs are misspelt on purpose because they already rank (`crotia-work-permit`, `lithunia-work-permit`, `insurance-sevices`, `local-sponsership-arrange`, `partner-invester-visa`). Spell the word correctly in the text.

## Facts

- Every fee, step, document, time limit, fine and rule comes from an OFFICIAL page opened in the same run: u.ae, dubai.ae, dubaidet.gov.ae / investindubai.gov.ae, mohre.gov.ae, gdrfad.gov.ae, icp.gov.ae, dubailand.gov.ae (Ejari), tax.gov.ae, the embassy, consulate or government site of the country for visas and work permits, and its official visa centre (VFS, TLScontact, BLS) for appointment and service fees.
- Write the source and the date in a comment at the top of the file, and name the source in the text ("According to GDRFA Dubai, ...").
- Give amounts with the currency and "as of <Month Year>". If the authority publishes no figure, say so and say where to check. Never invent or estimate a government fee, a processing time or a success rate.
- Never copy sentences from a source or from another website, including proservice.ae and bizzaxiss.com. Never copy blocks between two pages of this site: a country page must be about that country.
- If the official facts cannot support 2,500 useful words, skip the page (see the queue file) and take the next one.

## What a page must contain

1. Lead paragraph: the direct answer in 2 to 4 sentences, with the main keyword in the first sentence.
2. First section "<topic>: the short answer" with the key facts.
3. Question-style headings, the way people search ("How much does ... cost?", "Which documents do I need?").
4. Who can apply or who needs it, the documents, numbered steps with the official channel, cost (government fee separate from our service fee), how long it takes if officially published, common mistakes or refusal reasons, a checklist.
5. "How we help": only what the company really does. Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Main business: manpower recruitment and supply. Also work permits, visas, business setup and PRO services. It is not a government office, an employer, a sponsor or a recruiter for overseas jobs, and it does not sell job offers.
6. A section "<topic>: frequently asked questions" with 6 to 8 questions, each answer 30 to 60 words and starting with the direct answer.
   After it, as the very last section, "Official sources": `html: sources([[url, text], ...])` with 4 to 9 official pages opened in this run
   (added 23 December 2026: readers and AI search must see the sources, not only the comment in the file). Import it: `import { faq, sources } from './faq';`.
7. Three to six internal links with descriptive text to related pages that exist (check the slug in `data/pages.json`).

## One search, one page (website audit, 21 December 2026)

Some topics already have a long blog guide (for example the Poland, Romania, Serbia, Croatia and Malta work permit guides in
`src/lib/articles.ts` and `content/scheduled/`). Before writing a service page, search those files and `content/posts/` for the same topic.
If a guide exists, the service page must not repeat it: the guide explains the country's rules step by step, and the service page is the
page for people who want the service, built around how Efficient Group handles the case (who it is for, what we check and prepare, the
process with us, documents checklist, costs with government fees separate from our fee, common mistakes, FAQs about the service).
The service page links to the guide ("<Country> work permit guide"), and the guide already links back. Facts must still match the guide.

### When a guide disagrees with today's official figures (Jay, 24 December 2026)

If the research for a page shows that an existing blog guide on the same topic states an outdated or wrong fact, correct the guide
in the same run, so the two pages agree:

- Only the facts that an official page opened in this run contradicts. Do not rewrite the guide, and do not touch its URL, slug, date,
  title, search title or image. If a corrected figure also appears in its description, correct it there too (140 to 160 characters).
- Fix it everywhere it appears in the guide: short answer, tables, steps, mistakes and FAQs. Add the official page to its sources and
  write "Updated on <date>: <what changed>" in its sources paragraph.
- The guide's file (`content/scheduled/`, `content/posts/`, `src/lib/articles.ts` or `src/lib/articles-guides.ts`) may then be in the
  commit. This does not count as a second page for the day, and the guide's own queue item stays unticked.
- If the official pages cannot be opened, leave the guide as it is and report the difference.
- Use the page for the reader's own case. Example: Malta has one checklist for applicants already in Malta and another for applicants
  still abroad, and only the second fits UAE residents.

## Blog posts (queue items "P1" to "P33", added 21 December 2026)

A queue item that starts with "post" is an existing blog post to bring to 2,500+ words. The same Facts, Never and Style rules apply.

- Keep the post's URL, date, slug and search topic. Rewrite and extend the body; do not start a new topic.
- Where the body lives (the queue line names the file):
  - `content/posts/<slug>.html` with `<slug>.json`: edit the HTML; in the JSON set `"reviewed"` to today's Dubai date, add every
    source you used to `"sources"`, and keep `title` (70 characters or fewer), `seoTitle` (60 or fewer) and `description` (140 to 160).
    Allowed tags only: p, h2, h3, ul, ol, li, table, thead, tbody, tr, th, td, strong, em, a, details, summary. No h1, classes or styles.
  - `src/lib/articles.ts` or `src/lib/articles-guides.ts`: edit that post's `html` and its `REVIEWED` date (that date is shared by
    the posts in the file: only change it if you re-checked the facts of every post in that file, otherwise add "Updated <date>" in
    the post's own sources paragraph).
- Structure: "Short answer" paragraph first (40 to 70 words), question headings, tables for fees and options, a "How Efficient Group of
  Companies can help" section only where a company service really relates (none for telecom, Nol, events or national news posts),
  6 to 8 FAQs as `<details><summary>`, and the sources list last.
- Add depth that a reader needs, never padding: worked examples, step-by-step for each channel (app, website, centre), costs and time
  limits from official pages, common errors and how to fix them, what to do if something goes wrong, a checklist.
- If the official facts cannot support 2,500 useful words (likely for the short telecom posts), write "P<n>. skipped YYYY-MM-DD –
  <reason>" under Done notes and take the next item. A shorter, accurate post is better than a padded one.
- Check: `python3 scripts/page-words.py /YYYY/MM/DD/<slug>/` (the post's path) prints OK after `npm run build`.

## What a page must never contain

- A promise or guarantee of a visa, permit, licence, job, approval or processing time. No "100%", "guaranteed", "no risk".
- Invented prices, reviews, staff, licences, partners or statistics about the company.
- Nationality restrictions in job or manpower content.
- Anything negative about the UAE, its authorities or its rules.
- The words of the page stuffed with keywords, keyword lists, or text hidden from readers.
- A phone number or address in the body text (the site template shows the contact details).

## Style

Plain, simple English for readers whose first language is not English. Short paragraphs and short list items.
British spelling as on the rest of the site (licence as a noun, authorise, centre). No clickbait.

## Checks before pushing

1. `npx tsc --noEmit` passes.
2. `npm run build` passes.
3. `python3 scripts/page-words.py <slug> ...` prints OK for each new page (2,500+ words and at least 6 FAQs).
4. Every internal link points to a slug that exists in `data/pages.json`.
5. `git status` shows only the page files, `src/lib/long-pages/index.ts`, `data/pages.json` and `content/page-queue.md`, plus a guide corrected under
   "When a guide disagrees with today's official figures"
   (for a blog post: its file in `content/posts/` or `src/lib/articles*.ts`, and `content/page-queue.md`).
6. Never touch `.github/workflows/`: a change there stops the automatic copy to the company repository.

## Publishing

Push to `main` of `mrjaved121/efficientgroup.ae`. The workflow `.github/workflows/sync-from-source.yml` in the company
repository (`efficientgroupservices/efficientgroup.ae`) copies new commits across twice a day, and the host rebuilds the live site.

## Links to the owner's other websites (owner, 23 Dec 2026)

Exactly two on the whole site, one per website. Do not add more, and keep these when the page is rewritten:

- `content/posts/visit-visa-validity-check.html` → https://travelaxis.me/blog/uae-visit-visa-extension/
- `content/posts/manpower-supply-in-the-uae-meeting-workforce-demands-with-efficiency-and-expertise.html` → https://bizzaxiss.com/en/guides/wps-uae-wage-protection-system
