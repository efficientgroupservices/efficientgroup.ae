import menus from '@data/menus.json';

type MenuItem = { label: string; href: string | null; children: MenuItem[] };
export type NavLink = { label: string; href: string };
export type NavGroup = { title: string; href?: string; links: NavLink[] };
export type NavItem = { label: string; href?: string; groups?: NavGroup[] };

const main = menus['Main Menu'].items as MenuItem[];
const search = (items: MenuItem[], label: string): MenuItem | null => {
  for (const i of items) {
    if (i.label === label) return i;
    const f = search(i.children, label);
    if (f) return f;
  }
  return null;
};
const find = (items: MenuItem[], label: string): MenuItem => {
  const f = search(items, label);
  if (!f) throw new Error(`Menu item not found: ${label}`);
  return f;
};

// WordPress menu labels were typed in capitals ("USA VISA"); show them in title case.
const tidy = (s: string) =>
  s === s.toUpperCase() ? s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\bUsa\b/, 'USA').replace(/\bUae\b/, 'UAE') : s;
const links = (items: MenuItem[]): NavLink[] =>
  items.filter((i) => i.href && i.href !== '#').map((i) => ({ label: tidy(i.label), href: i.href as string }));
const withSelf = (i: MenuItem): NavLink[] => [...(i.href && i.href !== '#' ? [{ label: tidy(i.label), href: i.href }] : []), ...links(i.children)];

const manpower = find(main, 'Manpower Services');
const uaeVisa = find(main, 'UAE Visa Services');
const businessSetup = find(main, 'Business Setup');
const biz = find(main, 'Biz Solutions');
const web = find(main, 'Websites Development Services');
const travel = find(main, 'Travel & Tourism');
const pro = find(main, 'Pro Services');
const intl = find(main, 'International Visa');
const proExtras = links(pro.children.filter((c) => !c.children.length));

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  {
    label: 'Services',
    groups: [
      { title: 'PRO & Government Services', href: biz.href ?? undefined, links: [...links(biz.children), ...proExtras] },
      { title: 'Manpower & Recruitment', links: links(manpower.children) },
      { title: 'Website & Digital', links: links(web.children) },
      { title: 'Travel & Tourism', links: links(travel.children) },
    ],
  },
  {
    label: 'UAE Visa',
    groups: [
      { title: 'UAE Visas', href: uaeVisa.href ?? undefined, links: withSelf(uaeVisa) },
      ...intl.children.map((region) => ({ title: `${region.label} Visas`, links: links(region.children) })),
    ],
  },
  { label: 'Business Setup', groups: [{ title: 'Business Setup', links: withSelf(businessSetup) }] },
  { label: 'Manpower', href: '/manpower-supplier-in-uae/' },
  { label: 'Blog', href: '/blog/' },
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
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact Us', href: '/contact/' },
  { label: 'Jobs in UAE', href: '/category/jobs/' },
];
export const footerResources: NavLink[] = [
  { label: 'Visa Guide', href: '/2024/09/06/checking-your-uae-visa-status-a-quick-guide/' },
  { label: 'Business Setup Guide', href: '/2024/10/30/business-setup-in-the-uae-a-comprehensive-guide-to-starting-and-expanding-your-enterprise/' },
  { label: 'Golden Visa Guide', href: '/2024/10/12/the-uae-golden-visa-a-comprehensive-guide-to-long-term-residency-in-the-uae/' },
  { label: 'UAE Laws & Regulations', href: '/category/dubai-laws/' },
  { label: 'FAQs', href: '/faq/' },
];
