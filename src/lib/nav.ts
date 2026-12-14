import pages from '@data/pages.json';

export type NavLink = { label: string; href: string };
export type NavGroup = { title: string; href?: string; links: NavLink[]; desc?: string; icon?: string; more?: NavLink };
export type NavItem = { label: string; href?: string; groups?: NavGroup[] };
export type Category = { id: string; title: string; intro: string; groups: NavGroup[] };

// Menu labels. URLs never change (they are the old WordPress slugs, typos included); only the visible label is corrected.
const LABELS: Record<string, string> = {
  'business-setup': 'Business Setup in UAE',
  'instant-license-services': 'Instant License',
  'e-trader-license': 'E-Trader License',
  'local-sponsership-arrange': 'Local Sponsorship',
  'consultation-services': 'Business Consultation',
  'trade-license-renewal': 'Trade License Renewal',
  'amendment-of-trade-license': 'Trade License Amendment',
  'freeze-your-license': 'Freeze Your License',
  'trade-license-reduction-of-payment-voucher-new': 'Payment Voucher Reduction',
  'trade-license-liquidation-cancellation': 'License Cancellation & Liquidation',
  'biz-solutions': 'Business Solutions',
  'vat-services': 'VAT Services',
  'ejari': 'Ejari (Tenancy Contract)',
  'office-for-rent': 'Office for Rent',
  'insurance-sevices': 'Insurance Services',
  'amer-services': 'Amer Services',
  'tasheel-services': 'Tasheel Services',
  'tadbeer-services': 'Tadbeer Services',
  'labour-services': 'Labour Services',
  'uae-immigration-services': 'UAE Immigration Services',
  'dubai-economic-dept-services': 'Dubai Economic Department (DED)',
  'documents-clearing-services': 'Documents Clearing',
  'company-pro-services': 'Company PRO Services',
  'medical-and-id-typing': 'Medical & Emirates ID Typing',
  'occupational-health-card': 'Occupational Health Card',
  'fine-reduce-services': 'Fine Reduction',
  'absconding-removal-services': 'Absconding Removal',
  'uae-visa-services': 'UAE Visa Overview',
  'uae-visa': 'UAE Visit Visa',
  'golden-visa': 'Golden Visa',
  'green-visa': 'Green Visa',
  '2-year-residency-visa': '2-Year Residency Visa',
  'employment-visa': 'Employment Visa',
  'partner-invester-visa': 'Partner / Investor Visa',
  'property-owner-visa': 'Property Owner Visa',
  'freelance-visa': 'Freelance Visa',
  'family-dependents-visa': 'Family / Dependents Visa',
  'housemaid-visa': 'Housemaid Visa',
  'tourist-visa': 'Tourist Visa',
  'multiple-visa': 'Multiple-Entry Visa',
  'jobseeker-visa': 'Jobseeker Visa',
  'saudi-multiple-entry-visa': 'Saudi Multiple-Entry Visa',
  'saudi-1-year-multiple-visa': 'Saudi 1-Year Multiple Visa',
  'saudi-arabia-visa': 'Saudi Arabia Visa',
  'umrah-visa': 'Umrah Visa',
  'international-visa-services': 'All International Visas',
  'usa-visa': 'USA Visa',
  'united-kingdom-visa': 'UK Visa',
  'manpower-supplier-in-uae': 'Manpower Supply',
  'recruitment-services': 'Recruitment Services',
  'technical-and-maintenance-services': 'Technical & Maintenance',
  'web-design': 'Website Design',
  'websites-development-services': 'Website Development',
  'digital-marketing': 'Digital Marketing',
  'app-development': 'Mobile App Development',
  'crotia-work-permit': 'Croatia Work Permit',
  'lithunia-work-permit': 'Lithuania Work Permit',
};

const slugs = new Set((pages as { slug: string }[]).map((p) => p.slug));
const pretty = (slug: string) => slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
const link = (slug: string): NavLink => {
  if (!slugs.has(slug)) throw new Error(`nav.ts: no page with slug "${slug}"`);
  return { label: LABELS[slug] ?? pretty(slug), href: `/${slug}/` };
};
const group = (title: string, list: string[], icon?: string, desc?: string): NavGroup => ({ title, icon, desc, links: list.map(link) });
export const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Menu version of a group: the most-used links plus a "View all" link to the full list on the Services page.
const top = (g: NavGroup, n = 4): NavGroup => (g.links.length <= n ? g : { ...g, links: g.links.slice(0, n), more: { label: `View all ${g.links.length}`, href: `/services/#${anchor(g.title)}` } });
const visas = (list: string[]) => list.map((c) => `${c}-visa`);

// ---------- The full catalogue: every service page, in one clear place each ----------
export const catalog: Category[] = [
  {
    id: 'business-setup',
    title: 'Business Setup',
    intro: 'Start a company in the UAE and keep its licence in order.',
    groups: [
      group('Start a Business', ['business-setup', 'instant-license-services', 'e-trader-license', 'local-sponsership-arrange', 'consultation-services'], 'Rocket', 'Open a new company or get a licence fast.'),
      group('Manage Your Trade License', ['trade-license-renewal', 'amendment-of-trade-license', 'freeze-your-license', 'trade-license-reduction-of-payment-voucher-new', 'trade-license-liquidation-cancellation'], 'ScrollText', 'Renew, change, freeze or cancel your licence.'),
      group('Business Support', ['biz-solutions', 'vat-services', 'ejari', 'office-for-rent', 'insurance-sevices'], 'Briefcase', 'VAT, tenancy, office space and insurance.'),
    ],
  },
  {
    id: 'pro-services',
    title: 'PRO & Government Services',
    intro: 'Government paperwork handled for you, from typing to approvals.',
    groups: [
      group('Government Centres', ['amer-services', 'tasheel-services', 'tadbeer-services', 'labour-services', 'uae-immigration-services', 'dubai-economic-dept-services'], 'Landmark', 'Amer, Tasheel, Tadbeer and other departments.'),
      group('Documents & Typing', ['documents-clearing-services', 'company-pro-services', 'medical-and-id-typing', 'occupational-health-card'], 'FileText', 'Paperwork prepared, typed and cleared for you.'),
      group('Fines & Absconding', ['fine-reduce-services', 'absconding-removal-services'], 'Scale', 'Help with fines and absconding cases.'),
    ],
  },
  {
    id: 'uae-visas',
    title: 'UAE Visas',
    intro: 'Residence and visit visas for the United Arab Emirates.',
    groups: [
      group('Residence Visas', ['uae-visa-services', 'golden-visa', 'green-visa', '2-year-residency-visa', 'employment-visa', 'partner-invester-visa', 'property-owner-visa', 'freelance-visa'], 'IdCard', 'Live and work in the UAE long term.'),
      group('Family & Household', ['family-dependents-visa', 'housemaid-visa'], 'Users', 'Sponsor your family or domestic staff.'),
      group('Visit Visas', ['uae-visa', 'tourist-visa', 'multiple-visa', 'jobseeker-visa'], 'Plane', 'Short stays, tourism and job search.'),
    ],
  },
  {
    id: 'international-visas',
    title: 'International Visas',
    intro: 'Visa assistance for UAE residents travelling abroad, by region.',
    groups: [
      group('Saudi Arabia & Umrah', ['saudi-multiple-entry-visa', 'saudi-1-year-multiple-visa', 'saudi-arabia-visa', 'umrah-visa'], 'MoonStar', 'Saudi visit, multiple-entry and Umrah visas.'),
      group('Europe', [...visas(['schengen', 'united-kingdom', 'ireland', 'cyprus', 'croatia', 'bulgaria', 'romania', 'albania', 'turkey'])], 'Castle', 'Schengen, UK and other European visas.'),
      group('Americas', visas(['usa', 'canada', 'mexico', 'brazil', 'venezuela']), 'Building2', 'USA, Canada and Latin America.'),
      group('Asia & Pacific', visas(['china', 'hong-kong', 'japan', 'south-korea', 'taiwan', 'singapore', 'malaysia', 'indonesia', 'thailand', 'cambodia', 'india', 'pakistan', 'sri-lanka', 'australia', 'new-zealand']), 'Sunrise', 'China, Japan, Australia and more.'),
      group('Middle East & Africa', visas(['bahrain', 'oman', 'jordan', 'lebanon', 'egypt', 'morocco', 'tunisia', 'algeria', 'kenya', 'tanzania', 'ghana', 'south-africa']), 'TreePalm', 'GCC, Egypt, Morocco, Kenya and more.'),
      group('Russia & Central Asia', visas(['russia', 'ukraine', 'armenia', 'kazakhstan', 'kyrgyzstan']), 'MountainSnow', 'Russia, Ukraine, Armenia, Kazakhstan.'),
      group('Europe Work Permits', ['poland', 'romania', 'hungary', 'malta', 'crotia', 'bulgaria', 'serbia', 'lithunia'].map((c) => `${c}-work-permit`), 'BriefcaseBusiness', 'Work legally in Europe.'),
    ],
  },
  {
    id: 'manpower-digital',
    title: 'Manpower & Digital',
    intro: 'Staffing for your projects and digital services for your brand.',
    groups: [
      group('Manpower & Recruitment', ['manpower-supplier-in-uae', 'recruitment-services', 'technical-and-maintenance-services'], 'HardHat', 'Skilled workers and staff for your projects.'),
      group('Website & Digital', ['web-design', 'websites-development-services', 'digital-marketing', 'app-development'], 'Laptop', 'Websites, apps and digital marketing.'),
    ],
  },
];

export const allGroups: NavGroup[] = catalog.flatMap((c) => c.groups);
const cat = (id: string) => catalog.find((c) => c.id === id)!;

// ---------- Top menu: same top-level order as the old WordPress menu, with clear groups inside each dropdown ----------
const intl = cat('international-visas');
// Blog categories under the labels the old "Latest News" menu used (only categories that have articles).
const news: NavLink[] = [
  { label: 'All Articles', href: '/blog/' },
  { label: 'UAE Government News', href: '/category/uae-government-news/' },
  { label: 'UAE Information', href: '/category/dubai-information/' },
  { label: 'UAE Laws', href: '/category/dubai-laws/' },
  { label: 'UAE Immigration News', href: '/category/2-year-residency-visa/' },
  { label: 'International Visa', href: '/category/international-visa/' },
  { label: 'Business Services', href: '/category/business-services/' },
  { label: 'Absconding and Fine', href: '/category/absconding-and-fine/' },
  { label: 'Jobs', href: '/category/jobs/' },
];
// Five items only: what the company sells, then who it is and how to reach it. News lives in the footer.
export const nav: NavItem[] = [
  { label: 'Services', groups: [...cat('business-setup').groups, ...cat('pro-services').groups, ...cat('manpower-digital').groups].map((g) => top(g, 3)) },
  { label: 'UAE Visas', groups: cat('uae-visas').groups },
  { label: 'International Visas', groups: intl.groups.map((g) => top(g, 3)) },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerServices: NavLink[] = [
  { label: 'Business Setup', href: '/business-setup/' },
  { label: 'Company Formation', href: '/instant-license-services/' },
  { label: 'PRO & Document Clearing', href: '/documents-clearing-services/' },
  { label: 'UAE Visa Services', href: '/uae-visa-services/' },
  { label: 'Recruitment & Manpower', href: '/manpower-supplier-in-uae/' },
  { label: 'Technical Services', href: '/technical-and-maintenance-services/' },
];
export const footerQuick: NavLink[] = [
  { label: 'About Us', href: '/about/' },
  { label: 'All Services', href: '/services/' },
  { label: 'Contact Us', href: '/contact/' },
  { label: 'FAQs', href: '/faq/' },
];
export const footerNews: NavLink[] = news;
