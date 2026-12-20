// Long-form (2,000+ words) service pages, one file per page, added by the daily page-writing task.
// A page listed here replaces the short version in ../page-content.ts for the same path.
// To add one: create ./<slug>.ts that default-exports a LongPage, then add one import and one line below.
// Rules and the queue: content/PAGE-RULES.md and content/page-queue.md.

import tradeLicenseRenewal from './trade-license-renewal';
import instantLicenseServices from './instant-license-services';
import eTraderLicense from './e-trader-license';

export type LongSection = { h: string; p?: string; list?: string[]; note?: string; html?: string };
export type LongPage = { lead: string; sections: LongSection[]; noNote?: boolean };

/** Builds the FAQ block for a section's `html` field. The site turns <details> into FAQ markup. */
export const faq = (items: [string, string][]) => items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

export const longPages: Record<string, LongPage> = {
  // '/trade-license-renewal/': tradeLicenseRenewal,
  '/trade-license-renewal/': tradeLicenseRenewal,
  '/instant-license-services/': instantLicenseServices,
  '/e-trader-license/': eTraderLicense,
};
