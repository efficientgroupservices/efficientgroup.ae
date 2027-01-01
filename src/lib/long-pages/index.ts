// Long-form (2,000+ words) service pages, one file per page, added by the daily page-writing task.
// A page listed here replaces the short version in ../page-content.ts for the same path.
// To add one: create ./<slug>.ts that default-exports a LongPage, then add one import and one line below.
// Rules and the queue: content/PAGE-RULES.md and content/page-queue.md.

import tradeLicenseRenewal from './trade-license-renewal';
import instantLicenseServices from './instant-license-services';
import eTraderLicense from './e-trader-license';
import manpowerSupplierInUae from './manpower-supplier-in-uae';
import recruitmentServices from './recruitment-services';
import technicalAndMaintenanceServices from './technical-and-maintenance-services';
import polandWorkPermit from './poland-work-permit';
import romaniaWorkPermit from './romania-work-permit';
import hungaryWorkPermit from './hungary-work-permit';
import maltaWorkPermit from './malta-work-permit';
import canadaWorkPermit from './canada-work-permit';
import crotiaWorkPermit from './crotia-work-permit';
import bulgariaWorkPermit from './bulgaria-work-permit';
import serbiaWorkPermit from './serbia-work-permit';
import lithuniaWorkPermit from './lithunia-work-permit';
import businessSetup from './business-setup';
import companyProServices from './company-pro-services';
import employmentVisa from './employment-visa';
import goldenVisa from './golden-visa';

export type LongSection = { h: string; p?: string; list?: string[]; note?: string; html?: string };
// `reviewed`: the date (YYYY-MM-DD) the page was written or its facts were last checked. It is shown on the page
// ("Updated …") and used as the sitemap date, so it changes only when the content really changes.
export type LongPage = { lead: string; sections: LongSection[]; noNote?: boolean; reviewed?: string };

// The faq() helper is in ./faq.ts. Page files import it from there, never from this file (circular import breaks the build).
export { faq } from './faq';

export const longPages: Record<string, LongPage> = {
  '/trade-license-renewal/': tradeLicenseRenewal,
  '/instant-license-services/': instantLicenseServices,
  '/e-trader-license/': eTraderLicense,
  '/manpower-supplier-in-uae/': manpowerSupplierInUae,
  '/recruitment-services/': recruitmentServices,
  '/technical-and-maintenance-services/': technicalAndMaintenanceServices,
  '/poland-work-permit/': polandWorkPermit,
  '/romania-work-permit/': romaniaWorkPermit,
  '/hungary-work-permit/': hungaryWorkPermit,
  '/malta-work-permit/': maltaWorkPermit,
  '/canada-work-permit/': canadaWorkPermit,
  '/crotia-work-permit/': crotiaWorkPermit,
  '/bulgaria-work-permit/': bulgariaWorkPermit,
  '/serbia-work-permit/': serbiaWorkPermit,
  '/lithunia-work-permit/': lithuniaWorkPermit,
  '/business-setup/': businessSetup,
  '/company-pro-services/': companyProServices,
  '/employment-visa/': employmentVisa,
  '/golden-visa/': goldenVisa,
};
