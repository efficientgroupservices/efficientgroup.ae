import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight, CircleCheck, CircleHelp, FileText, Info, ListChecks, type LucideIcon, Phone, ShieldCheck, Star, Users, Wallet } from 'lucide-react';
import { ContactSection } from '@/components/ContactSection';
import { WhatsAppIcon } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { calm, cleanHtml, dropClaims, faqsOf, hasWrongContent, priceOf, textOf, tidyTitle, wordCount } from '@/lib/clean';
import type { Entry } from '@/lib/content';
import { faqHtml } from '@/lib/faqs';
import { allGroups as groups, catalog } from '@/lib/nav';
import { isWritten, longDate, pageContentHtml, REVIEWED, reviewedOn } from '@/lib/page-content';
import { EmailLink } from '@/components/EmailLink';
import { breadcrumbSchema, faqSchema, graph, serviceSchema } from '@/lib/schema';
import { site, whatsappLink } from '@/lib/site';

const INFO_PAGES = ['/about/', '/contact/', '/faq/', '/partners/'];

const steps = [
  'Free consultation to understand what you need',
  'Clear list of the documents required',
  'Application prepared and submitted for you',
  'Follow-up with the authority and updates until it is done',
];

// Country visa pages that only had a short requirements list also explain the process and what to expect.
const visaPaths = new Set(catalog.find((c) => c.id === 'international-visas')!.groups.flatMap((g) => g.links.map((l) => l.href)));
const visaExtra = (name: string) => {
  const visa = /visa$/i.test(name) ? name : `${name} visa`;
  return (
    `<h2>How the ${visa} process works</h2><ul>` +
    [
      'Send us a copy of your passport and UAE residence visa on WhatsApp',
      'We confirm the visa type, the documents and the embassy fees for your nationality',
      'We prepare the application and forms, and book the appointment where one is needed',
      'You attend biometrics or an interview if the embassy asks for it, and we follow up until the decision',
    ]
      .map((s) => `<li>${s}</li>`)
      .join('') +
    `</ul><h2>Good to know before you apply</h2><ul>` +
    [
      'Requirements differ by nationality and by the type of UAE visa you hold',
      'Your passport should be valid for at least six months after your trip',
      'Apply well before your travel date: each embassy sets its own processing time',
      'The decision on every application is made by the embassy or consulate',
    ]
      .map((s) => `<li>${s}</li>`)
      .join('') +
    '</ul>'
  );
};

type Block = { id: string; title: string; body: string; wide: boolean; icon: LucideIcon };

const iconFor = (title: string): LucideIcon =>
  /document|paper|require/i.test(title) ? FileText
  : /step|process|how (it|we|the|to)|works/i.test(title) ? ListChecks
  : /who|family|sponsor|for employers/i.test(title) ? Users
  : /benefit|why|advantage/i.test(title) ? Star
  : /price|cost|fee|fine/i.test(title) ? Wallet
  : /important|good to know|note/i.test(title) ? ShieldCheck
  : /question|faq/i.test(title) ? CircleHelp
  : /what|about|option|type|route|service/i.test(title) ? Info
  : CircleCheck;

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'section';

/** Splits the page text at its H2 headings: every part becomes one card (the layout used on daralmezan.com). */
function toBlocks(html: string, name: string): { lead: string; blocks: Block[] } {
  const parts = html.split(/(?=<h2\b)/);
  let pre = parts[0].startsWith('<h2') ? '' : parts.shift() ?? '';
  // The first sentence or two go under the page title; a short opening paragraph moves there completely.
  let lead = '';
  const first = /^\s*<p>([\s\S]*?)<\/p>/.exec(pre);
  if (first) {
    const text = textOf(first[1]);
    if (text.length <= 260) {
      lead = first[1];
      pre = pre.slice(first[0].length);
    } else {
      lead = (/^(.{60,230}?[.!?])\s/.exec(text) ?? [, text.slice(0, 200) + '…'])[1] as string;
    }
  }
  const raw: { title: string; body: string }[] = [];
  if (textOf(pre) || /<img|class="card/.test(pre)) raw.push({ title: name === 'Frequently Asked Questions' ? 'Questions and answers' : `About ${name}`, body: pre });
  for (const part of parts) {
    const m = /^<h2\b[^>]*>([\s\S]*?)<\/h2>([\s\S]*)$/.exec(part);
    if (m && (textOf(m[2]) || /<img/.test(m[2]))) raw.push({ title: textOf(m[1]), body: m[2] });
  }
  // Pages that start with a heading: their short opening paragraph still goes under the page title.
  if (!lead && raw[0]) {
    const p1 = /^\s*<p>([\s\S]*?)<\/p>/.exec(raw[0].body);
    if (p1 && textOf(p1[1]).length <= 260) {
      lead = p1[1];
      raw[0].body = raw[0].body.slice(p1[0].length);
      if (!textOf(raw[0].body) && !/<img/.test(raw[0].body)) raw.shift();
    }
  }
  const seen = new Set<string>();
  const blocks = raw.map(({ title, body }) => {
    let id = slug(title);
    while (seen.has(id)) id += '-2';
    seen.add(id);
    const isSteps = /step|process|how (it|the)|works/i.test(title);
    return {
      id,
      title,
      body: isSteps ? body.replace(/<ul>/, '<ol class="steps">').replace(/<\/ul>/, '</ol>') : body,
      wide: wordCount(body) > 95 || /card-grid|<table|<img|<details|checklist/.test(body),
      icon: iconFor(title),
    };
  });
  // Two cards per row, in page order: a normal card sits next to the following one; a card with no partner
  // (the next card is full width, or it is the last) takes the full row, so no gap is left.
  let waiting: Block | null = null;
  for (const b of blocks) {
    if (b.wide) {
      if (waiting) waiting.wide = true;
      waiting = null;
    } else if (waiting) waiting = null;
    else waiting = b;
  }
  if (waiting) waiting.wide = true;
  return { lead, blocks };
}

export function PageView({ e }: { e: Entry }) {
  const isFaq = e.path === '/faq/';
  const isContact = e.path === '/contact/';
  const isService = !INFO_PAGES.includes(e.path);
  const name = isFaq ? 'Frequently Asked Questions' : e.path === '/about/' ? 'About Efficient Group' : tidyTitle(e.title);
  const written = pageContentHtml(e.path);
  const wrong = hasWrongContent(e.path, e.content_html);
  // The old pages opened with a photo taken from other websites: it is dropped.
  let html = written ?? (wrong ? '' : isFaq ? faqHtml : dropClaims(cleanHtml(e.content_html, e.title).replace(/^\s*(?:<p>\s*)?<img\b[^>]*>(?:\s*<\/p>)?/, ''), visaPaths.has(e.path) ? name : ''));
  if (isContact) html = '<p>Call, WhatsApp or email us, or send the enquiry form below. Our consultants reply as soon as possible.</p>';
  else if (wordCount(html) < 40 && isService) {
    const intro = wrong && e.seo.description.startsWith('Manpower Supply Services') ? '' : calm(e.seo.description.replace(/^["“]+|["”]+$/g, ''));
    html =
      `<p>${intro || `${site.name} assists individuals and companies in Dubai and across the UAE with ${name}.`}</p>${html}` +
      `<h2>How we help with ${name}</h2><ul>${steps.map((s) => `<li>${s}</li>`).join('')}</ul>` +
      `<h2>Cost and processing time</h2><p>Requirements and government fees depend on your case. Message us on WhatsApp or call ${site.phoneDisplay} or ${site.phone2Display} and a consultant will confirm the exact documents, cost and processing time for ${name}.</p>`;
  }
  if (!written && visaPaths.has(e.path) && wordCount(html) < 250 && !/<h2>How /i.test(html)) html += visaExtra(name);
  // The visa hub lists every country page, so none of them depends on one link (audit F-13).
  if (e.path === '/international-visa-services/')
    html += `<h2>Visas by country</h2><ul class="checklist">${[...visaPaths].map((href) => `<li><a href="${href}">${groups.flatMap((g) => g.links).find((l) => l.href === href)?.label ?? href}</a></li>`).join('')}</ul>`;
  const reviewed = reviewedOn(e.path);
  const { lead, blocks } = toBlocks(html, name);
  const price = priceOf(e.content_html);
  const group = groups.find((g) => g.links.some((l) => l.href === e.path));
  // The next six pages of the same group (wrapping round), so every page in a group is linked from its neighbours,
  // not only the first six of the list.
  const siblings = group?.links ?? groups[0].links;
  const at = siblings.findIndex((l) => l.href === e.path);
  const near = at < 0
    ? siblings.slice(0, 6)
    : Array.from({ length: Math.min(6, siblings.length - 1) }, (_, k) => siblings[(at + 1 + k) % siblings.length]);
  // A small group (UK & Canada work permits) is filled up with the first pages of the main group.
  const related = near.length >= 3 ? near : [...near, ...groups[0].links.filter((l) => l.href !== e.path && !near.some((n) => n.href === l.href))].slice(0, 6);
  const faqs = faqsOf(html);
  const wa = isService ? whatsappLink(`Hello Efficient Group, I am interested in ${name}.`) : whatsappLink();
  const crumbs = [{ name: 'Home', path: '/' }, ...(isService ? [{ name: 'Services', path: '/services/' }] : []), { name, path: e.path }];

  return (
    <>
      {/* Top of the page: title on the left, photo with the "price and time" card on the right. */}
      <section className="overflow-hidden border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="px-4 py-12 lg:py-20 lg:pr-12">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
                {crumbs.map((c, i) => (
                  <li key={c.path} className="flex items-center gap-1.5">
                    {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    {i < crumbs.length - 1 ? (
                      <Link href={c.path} className="hover:text-brand-600">
                        {c.name}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-semibold text-navy-900">
                        {c.name}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="mt-6 text-[0.8rem] font-bold uppercase tracking-[0.14em] text-brand-600">{isService ? (group?.title ?? 'Our Services') : site.name}</p>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.1] text-navy-900 md:text-5xl">{name}</h1>
            {lead && <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: lead }} />}
            {reviewed && (
              <p className="mt-4 text-sm font-semibold text-muted">
                Updated <time dateTime={reviewed}>{longDate(reviewed)}</time>
              </p>
            )}
          </div>
          <div className="relative isolate flex items-center justify-center px-4 py-10 lg:px-10">
            {/* The photo runs from the middle of the page to the edge of the screen. */}
            <div className="absolute inset-y-0 left-0 -z-10 w-full lg:w-[50vw]">
              <Image src="/images/downtown-dubai-towers.jpg" alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_42%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-navy-950/15 to-navy-950/25" aria-hidden="true" />
            </div>
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
              <h2 className="text-xl font-extrabold text-navy-900">{isService ? `${name}: price and time` : 'Talk to our team'}</h2>
              {isService ? (
                <>
                  {price ? (
                    <p className="mt-3 text-navy-900">
                      Starting from <strong className="text-2xl font-extrabold text-brand-600">{price}</strong>
                    </p>
                  ) : (
                    <p className="mt-3 font-semibold text-navy-900">Message us for the price. We reply with the cost for your case.</p>
                  )}
                  <p className="mt-2 text-[0.95rem] text-muted">The time depends on your case and on the government office. We tell you the expected time before you start.</p>
                </>
              ) : (
                <p className="mt-3 text-[0.95rem] text-muted">Tell us what you need and a consultant will reply as soon as possible.</p>
              )}
              <a href={wa} target="_blank" rel="noopener" className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3.5 text-lg font-bold text-white hover:bg-leaf-600">
                <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
              </a>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  [site.phone, site.phoneDisplay],
                  [site.phone2, site.phone2Display],
                ].map(([tel, shown]) => (
                  <a key={tel} href={`tel:${tel}`} className="flex items-center justify-center gap-1.5 rounded-lg border border-line px-3 py-2.5 text-[0.92rem] font-bold text-navy-900 hover:border-brand-600 hover:text-brand-600">
                    <Phone className="h-4 w-4" aria-hidden="true" /> {shown}
                  </a>
                ))}
              </div>
              {/* A review date only where the text was written and checked in December 2026; the old WordPress pages (and
                  their prices) have not been re-checked, so they show none (audit F-07). */}
              {isService && (
                <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
                  Government fees are extra and can change.{isWritten(e.path) ? ` Information last reviewed: ${reviewed ? longDate(reviewed) : REVIEWED}.` : ''}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* The page text, one white card per topic. */}
      <div className="bg-surface">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-12 lg:grid-cols-2 lg:py-16">
          {isContact && (
            <section className="svc-card lg:col-span-2">
              <span className="svc-icon">
                <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2>Contact details</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  { label: 'Phone', value: site.phoneDisplay, href: `tel:${site.phone}` },
                  { label: 'Phone 2', value: site.phone2Display, href: `tel:${site.phone2}` },
                  { label: 'WhatsApp', value: site.phoneDisplay, href: wa },
                  { label: 'Email', value: site.email },
                  {
                    label: 'Office',
                    value: `${site.address.street}, ${site.address.display}`,
                    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.street}, ${site.address.locality}`)}`,
                  },
                  { label: 'Office hours', value: site.hours.display },
                ].map((c) => (
                  <li key={c.label} className={`rounded-xl border border-line p-5 ${c.label.startsWith('Office') ? 'sm:col-span-2' : ''}`}>
                    <span className="block text-sm font-semibold text-muted">{c.label}</span>
                    {c.label === 'Email' ? (
                      <EmailLink className="font-bold text-brand-600 hover:underline" />
                    ) : c.href ? (
                      <a
                        href={c.href}
                        className="font-bold text-brand-600 hover:underline"
                        {...(c.href.startsWith('https://') ? { target: '_blank', rel: 'noopener' } : {})}
                      >
                        {c.value}
                      </a>
                    ) : (
                      <span className="font-bold text-navy-900">{c.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {blocks.map((b) => (
            <section key={b.id} className={`svc-card ${b.wide ? 'lg:col-span-2' : ''}`}>
              <span className="svc-icon">
                <b.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 id={b.id} className="scroll-mt-28">
                {b.title}
              </h2>
              <div className="prose-content" dangerouslySetInnerHTML={{ __html: b.body }} />
            </section>
          ))}
        </div>

        {isService && related.length > 0 && (
          <section aria-labelledby="related-title" className="mx-auto max-w-7xl px-4 pb-14">
            <h2 id="related-title" className="text-2xl font-extrabold text-navy-900">
              Related services
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-4 font-bold text-navy-900 shadow-[0_6px_20px_-14px_rgba(10,37,82,0.25)] hover:border-brand-600 hover:text-brand-600">
                    {l.label}
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="pt-2">
          <ContactSection />
        </div>
      </div>
      <JsonLd data={graph(breadcrumbSchema(crumbs), ...(isService ? [serviceSchema(e)] : []), ...(faqs.length ? [faqSchema(faqs)] : []))} />
    </>
  );
}
