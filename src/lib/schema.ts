import { site } from './site';
import type { Entry } from './content';

// Structured data (JSON-LD). Google, Bing and AI assistants read this to understand who the business is,
// what it offers and how pages relate to each other.

export const orgId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

export function organizationSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': orgId,
    name: site.name,
    foundingDate: '2010',
    alternateName: site.shortName,
    url: `${site.url}/`,
    logo: `${site.url}/images/logo.png`,
    description: site.description,
    email: site.email,
    telephone: [site.phone, site.phone2],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
    contactPoint: [
      { '@type': 'ContactPoint', telephone: site.phone, contactType: 'customer service', areaServed: 'AE', availableLanguage: ['English', 'Arabic', 'Urdu', 'Hindi'] },
      { '@type': 'ContactPoint', telephone: site.phone2, contactType: 'customer service', areaServed: 'AE', availableLanguage: ['English', 'Arabic', 'Urdu', 'Hindi'] },
    ],
    knowsAbout: [
      'Europe work permits',
      'Poland work permit',
      'Romania work permit',
      'Schengen visa',
      'UK visa',
      'International visa services',
      'Manpower supply',
      'Construction labour supply',
      'Recruitment',
      'UAE business setup',
      'PRO services',
      'UAE visa services',
    ],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return { '@type': 'WebSite', '@id': websiteId, url: `${site.url}/`, name: site.name, publisher: { '@id': orgId }, inLanguage: 'en' };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

export function articleSchema(e: Entry) {
  return {
    '@type': 'BlogPosting',
    '@id': `${e.url}#article`,
    headline: e.title,
    description: e.seo.description,
    datePublished: e.date,
    dateModified: e.modified,
    mainEntityOfPage: e.url,
    author: { '@type': 'Organization', '@id': orgId, name: site.name },
    publisher: { '@id': orgId },
    ...(e.featured_image?.path
      ? { image: `${site.url}${e.featured_image.path}` }
      : e.featured_image?.url?.startsWith('/')
        ? { image: `${site.url}${e.featured_image.url}` }
        : {}),
    ...(e.categories.length ? { articleSection: e.categories.map((c) => c.name) } : {}),
    ...(e.tags.length ? { keywords: e.tags.map((t) => t.name).join(', ') } : {}),
    inLanguage: 'en',
  };
}

export function serviceSchema(e: Entry) {
  return {
    '@type': 'Service',
    '@id': `${e.url}#service`,
    name: e.title,
    description: e.seo.description,
    url: e.url,
    provider: { '@id': orgId },
    areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
}
