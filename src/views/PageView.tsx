import Link from 'next/link';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { ContactSection } from '@/components/ContactSection';
import { WhatsAppIcon } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { cleanHtml, faqsOf, tidyTitle, wordCount } from '@/lib/clean';
import type { Entry } from '@/lib/content';
import { allGroups as groups } from '@/lib/nav';
import { faqSchema, graph, serviceSchema } from '@/lib/schema';
import { site, whatsappLink } from '@/lib/site';

const INFO_PAGES = ['/about/', '/contact/', '/faq/', '/partners/'];

const steps = [
  'Free consultation to understand what you need',
  'Clear list of the documents required',
  'Application prepared and submitted for you',
  'Follow-up with the authority and updates until it is done',
];

export function PageView({ e }: { e: Entry }) {
  const name = tidyTitle(e.title);
  const html = cleanHtml(e.content_html, e.title);
  const thin = wordCount(html) < 40;
  const isVisa = /-(visa|work-permit)\/$/.test(e.path) || /visa/i.test(e.title);
  const isService = !INFO_PAGES.includes(e.path);
  const isContact = e.path === '/contact/';
  const group = groups.find((g) => g.links.some((l) => l.href === e.path));
  const related = (group?.links ?? groups[0].links).filter((l) => l.href !== e.path).slice(0, 10);
  const faqs = faqsOf(html);
  const intro = e.seo.description.replace(/^["“]+|["”]+$/g, '');
  const wa = isService ? whatsappLink(`Hello Efficient Group, I am interested in ${name}.`) : whatsappLink();

  return (
    <>
      <PageHeader
        title={e.title}
        image={isVisa ? '/images/passport-visa-stamps.jpg' : undefined}
        crumbs={[{ name: 'Home', path: '/' }, ...(isService ? [{ name: 'Services', path: '/services/' }] : []), { name, path: e.path }]}
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
        <article>
          {thin || isContact ? (
            <div className="prose-content">
              {isContact ? (
                <>
                  <p className="text-lg">Call, WhatsApp or email us, or send the enquiry form below. Our consultants reply as soon as possible.</p>
                  <ul className="!mt-6 grid !list-none gap-4 !pl-0 sm:grid-cols-2">
                    {[
                      { label: 'Phone', value: site.phoneDisplay, href: `tel:${site.phone}` },
                      { label: 'Phone 2', value: site.phone2Display, href: `tel:${site.phone2}` },
                      { label: 'WhatsApp', value: site.phoneDisplay, href: wa },
                      { label: 'Email', value: site.email, href: `mailto:${site.email}` },
                      { label: 'Office', value: `${site.address.street}, ${site.address.display}` },
                    ].map((c) => (
                      <li key={c.label} className="rounded-xl border border-line p-5">
                        <span className="block text-sm font-semibold text-muted">{c.label}</span>
                        {c.href ? <a href={c.href} className="!font-bold !no-underline">{c.value}</a> : <span className="font-bold text-navy-900">{c.value}</span>}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  {isService && <p className="text-lg">{intro || `${site.name} assists individuals and companies in Dubai and across the UAE with ${name}.`}</p>}
                  {html && <div dangerouslySetInnerHTML={{ __html: html }} />}
                </>
              )}
              {isService && (
                <>
                  <h2>How we help with {name}</h2>
                  <ul className="!list-none !pl-0">
                    {steps.map((s) => (
                      <li key={s} className="flex items-start gap-2.5">
                        <CircleCheck className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" /> {s}
                      </li>
                    ))}
                  </ul>
                  <p>
                    Requirements and government fees depend on your case. Message us on WhatsApp or call {site.phoneDisplay} or {site.phone2Display} and a consultant will
                    confirm the exact documents, cost and processing time for {name}.
                  </p>
                </>
              )}
            </div>
          ) : (
            <div className="prose-content" dangerouslySetInnerHTML={{ __html: html }} />
          )}

          {isService && (
            <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl bg-brand-50 p-6">
              <p className="flex-1 text-lg font-bold text-navy-900">Need help with {name}? Talk to a consultant today.</p>
              <a href={wa} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-5 py-3 font-bold text-white hover:bg-[#126c33]">
                <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <Link href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 font-bold text-white hover:bg-brand-500">
                Send Enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </article>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl bg-navy-900 p-6 text-white">
            <h2 className="text-xl font-extrabold">Free Consultation</h2>
            <p className="mt-2 text-[0.95rem] text-white/85">{isService ? `Speak to our team about ${name}.` : 'Speak to our team.'} We reply quickly on WhatsApp.</p>
            <a href={wa} target="_blank" rel="noopener" className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 py-3 font-bold hover:bg-[#126c33]">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
            </a>
            <a href={`tel:${site.phone}`} className="mt-2 flex items-center justify-center rounded-lg border border-white/40 px-4 py-3 font-bold hover:bg-white/10">
              Call {site.phoneDisplay}
            </a>
            <a href={`tel:${site.phone2}`} className="mt-2 flex items-center justify-center rounded-lg border border-white/40 px-4 py-3 font-bold hover:bg-white/10">
              Call {site.phone2Display}
            </a>
          </div>
          <nav aria-label="Related services" className="rounded-2xl border border-line p-6">
            <h2 className="text-lg font-extrabold text-navy-900">{group?.title ?? 'Our Services'}</h2>
            <ul className="mt-3 divide-y divide-line">
              {related.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex items-center justify-between gap-2 py-2.5 text-[0.95rem] text-ink/85 hover:text-brand-600">
                    {l.label} <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      <ContactSection />
      <JsonLd data={graph(...(isService ? [serviceSchema(e)] : []), ...(faqs.length ? [faqSchema(faqs)] : []))} />
    </>
  );
}
