import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { nav } from '@/lib/nav';
import { PageHeader } from '@/components/PageHeader';
import { site } from '@/lib/site';

// New hub page (not on the old site): links every service and visa page so search engines and AI crawlers
// can reach them all within two clicks of the homepage.
export const metadata: Metadata = {
  title: 'All Services',
  description:
    'All services from Efficient Group of Companies in the UAE: business setup, PRO and document clearing, UAE and international visas, manpower supply, recruitment, VAT, travel and digital services.',
  alternates: { canonical: '/services/' },
};

export default function ServicesPage() {
  const groups = nav.flatMap((n) => n.groups ?? []);
  return (
    <>
      <PageHeader title="All Services" intro={site.description} crumbs={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }]} />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <section key={g.title} className="rounded-2xl border border-line p-6">
            <h2 className="text-lg font-extrabold text-navy-900">{g.title}</h2>
            <ul className="mt-3 space-y-1.5">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex items-center gap-1.5 text-[0.95rem] text-ink/85 hover:text-brand-600">
                    <ArrowRight className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" /> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
