import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ContactSection } from '@/components/ContactSection';
import { PageHeader } from '@/components/PageHeader';
import { anchor, catalog } from '@/lib/nav';
import { site } from '@/lib/site';

// Hub page: every service and visa page, grouped the same way as the menu, so visitors, search engines
// and AI crawlers can reach any page within two clicks of the homepage.
export const metadata: Metadata = {
  title: 'All Services',
  description:
    'All services from Efficient Group of Companies in Dubai: Europe work permits, visas for Europe and worldwide, manpower and labour supply, business setup, PRO services, UAE visas and digital services.',
  alternates: { canonical: '/services/' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="All Services" intro={site.description} crumbs={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }]} />
      <nav aria-label="Service categories" className="sticky top-[4.6rem] z-30 border-b border-line bg-white/95 backdrop-blur">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3">
          {catalog.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="block whitespace-nowrap rounded-full border border-line px-4 py-1.5 text-sm font-semibold text-navy-900 hover:border-brand-600 hover:text-brand-600">
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12">
        {catalog.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-36">
            <h2 id={`${c.id}-title`} className="text-2xl font-extrabold text-navy-900 md:text-[1.9rem]">
              {c.title}
            </h2>
            <p className="mt-1 text-muted">{c.intro}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.groups.map((g) => (
                <div key={g.title} id={anchor(g.title)} className="scroll-mt-36 rounded-2xl border border-line p-6">
                  <h3 className="text-lg font-bold text-navy-900">{g.title}</h3>
                  {g.desc && <p className="mt-0.5 text-sm text-muted">{g.desc}</p>}
                  <ul className="mt-3 grid gap-1.5">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="flex items-center gap-1.5 text-[0.95rem] text-ink/85 hover:text-brand-600">
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" /> {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <ContactSection />
    </>
  );
}
