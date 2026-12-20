// FAQ helper for long pages. It lives in its own file so that page files can import it without a circular import:
// index.ts imports every page file, so a page that imported a value back from index.ts failed the build
// ("Cannot access before initialization"). Page files: `import { faq } from './faq';` and `import type { LongPage } from './index';`.

/** Builds the FAQ block for a section's `html` field. The site turns <details> into FAQ markup. */
export const faq = (items: [string, string][]) => items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
