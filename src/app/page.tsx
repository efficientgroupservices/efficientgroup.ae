import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  CalendarDays,
  CircleCheck,
  FileText,
  Headset,
  IdCard,
  Laptop,
  Layers,
  MessageCircleQuestion,
  Plane,
  Quote,
  ShieldCheck,
  ShoppingCart,
  Star,
  UserRound,
  UsersRound,
  Wrench,
} from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';
import { Newsletter } from '@/components/Newsletter';
import { PostCard } from '@/components/PostCard';
import { getEntry, getLatestPosts } from '@/lib/content';
import { site } from '@/lib/site';

const home = getEntry('/')!;

// Same title, description and canonical as the live WordPress homepage.
export const metadata: Metadata = {
  title: { absolute: home.seo.title },
  description: home.seo.description,
  alternates: { canonical: '/' },
  openGraph: { title: home.seo.title, description: home.seo.description, url: '/' },
};

const trust = [
  { icon: ShieldCheck, label: 'Trusted & Reliable' },
  { icon: UsersRound, label: 'UAE Compliant' },
  { icon: Headset, label: 'Expert Consultants' },
  { icon: CalendarDays, label: '24/7 Support' },
];

const services = [
  { icon: Building2, title: 'Business Setup', text: 'Start and grow your business in the UAE.', href: '/business-setup/' },
  { icon: Layers, title: 'Company Formation', text: 'Register your company in mainland, free zone or offshore.', href: '/instant-license-services/' },
  { icon: FileText, title: 'PRO & Document Clearing', text: 'Complete PRO services, documentation and government liaison support.', href: '/documents-clearing-services/' },
  { icon: IdCard, title: 'UAE Visa Services', text: 'All types of UAE visas including employment, family and visit visas.', href: '/uae-visa-services/' },
  { icon: UsersRound, title: 'Recruitment & Manpower', text: 'Reliable manpower supply and recruitment solutions.', href: '/manpower-supplier-in-uae/' },
  { icon: Wrench, title: 'Technical Services', text: 'Skilled technical workforce for various industries and projects.', href: '/technical-and-maintenance-services/' },
  { icon: Calculator, title: 'VAT & Accounting', text: 'VAT registration, filing and complete accounting support.', href: '/vat-services/' },
  { icon: Plane, title: 'Travel & Tourism', text: 'UAE visit visas, holiday packages and travel support for individuals and families.', href: '/international-visa-services/' },
  { icon: Laptop, title: 'Website & Digital Services', text: 'Website development, SEO and digital marketing to grow your business.', href: '/websites-development-services/' },
  { icon: ShoppingCart, title: 'E-Commerce', text: 'Set up and support for your e-commerce business in the UAE and beyond.', href: '/e-trader-license/' },
];

const why = ['Professional Team', 'Diverse Services', 'Reliable Support', 'Tailored Solutions'];
const consultantRoles = ['Business Consultant', 'Visa & PRO Consultant', 'Corporate Consultant', 'HR & Manpower Consultant'];

export default function HomePage() {
  const latest = getLatestPosts(3);
  const team = site.team.length ? site.team : consultantRoles.map((role) => ({ name: '', role, photo: '' }));

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-y-0 right-0 w-full md:w-[64%]">
          <Image
            src="/images/dubai-skyline-burj-khalifa-sunset.jpg"
            alt="Dubai skyline with the Burj Khalifa at sunset"
            fill
            priority
            sizes="(min-width: 768px) 64vw, 100vw"
            className="object-cover object-[50%_38%]"
          />
          <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-navy-950 via-navy-950/60 to-transparent md:block" aria-hidden="true" />
        </div>
        <div className="absolute inset-0 bg-navy-950/75 md:bg-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-14 md:pb-32 md:pt-20">
          <div className="max-w-xl text-white">
            <h1 className="text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.6rem] md:text-5xl">
              Your Business Setup &amp; Corporate Services Partner in <span className="mt-1 block text-6xl md:text-8xl">UAE</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-white/85 md:text-lg">
              Business setup, visa services, PRO, manpower and complete corporate solutions under one roof in the UAE.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact/" className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3.5 font-bold text-white hover:bg-brand-500">
                Get Free Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services/" className="inline-flex items-center rounded-lg border-2 border-white/80 px-6 py-3 font-bold text-white hover:bg-white/10">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section aria-label="Why clients trust us" className="relative z-10 mx-auto -mt-14 max-w-6xl px-4">
        <ul className="grid grid-cols-2 gap-y-4 rounded-xl bg-white px-4 py-6 shadow-[0_15px_40px_-12px_rgba(10,37,82,0.25)] md:grid-cols-4 md:divide-x md:divide-line">
          {trust.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center justify-center gap-3 font-bold text-navy-900">
              <Icon className="h-7 w-7 text-navy-800" aria-hidden="true" /> {label}
            </li>
          ))}
        </ul>
      </section>

      <AdSlot className="mt-8" />

      {/* ABOUT */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2">
        <div className="img-fallback relative aspect-[16/10] overflow-hidden rounded-2xl">
          <Image src="/images/business-bay-dubai-sunset.jpg" alt="Business Bay towers in Dubai at sunset" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          <div className="absolute bottom-0 left-0 rounded-tr-2xl bg-navy-900 px-5 py-3 text-white">
            <p className="text-3xl font-extrabold leading-none">5+</p>
            <p className="text-sm font-semibold leading-tight">
              Years
              <br />
              of Service
            </p>
          </div>
        </div>
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-600">
            <span className="h-0.5 w-6 bg-brand-600" aria-hidden="true" /> About Efficient Group
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 md:text-[2.5rem]">
            We Provide Professional Services in <span className="text-brand-600">UAE</span>
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
            Efficient Group offers a diverse range of services, including Documents Clearing (Business Setup + Pro Services), Visa Services, Manpower
            Supply, Recruitment, Technical and Maintenance, Travel &amp; Tourism, Digital Marketing, E-Commerce Solutions, and Website Development. Our
            focus is on delivering tailored solutions with professionalism and efficiency, ensuring your business success across multiple industries.
          </p>
          <Link href="/about/" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 font-bold text-white hover:bg-navy-800">
            Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-4 pb-12">
        <div className="mb-8 flex flex-col items-center gap-3 md:flex-row">
          <span className="hidden h-px flex-1 bg-line md:block" aria-hidden="true" />
          <h2 className="text-center text-2xl font-extrabold text-navy-900 md:text-[1.75rem]">We Provide the Following Services in UAE</h2>
          <span className="hidden h-px flex-1 bg-line md:block" aria-hidden="true" />
          <Link href="/services/" className="flex items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
            View All Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map(({ icon: Icon, title, text, href }) => (
            <li key={title}>
              <Link
                href={href}
                className="group flex h-full gap-3 rounded-xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-600/40 hover:shadow-[0_12px_30px_-12px_rgba(21,101,216,0.35)]"
              >
                <Icon className="mt-0.5 h-8 w-8 shrink-0 text-brand-600" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  <span className="block font-bold text-navy-900 group-hover:text-brand-600">{title}</span>
                  <span className="mt-1 block text-[0.85rem] leading-snug text-muted">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <AdSlot />

      {/* CTA BANNERS */}
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 md:grid-cols-2">
        <div className="relative isolate overflow-hidden rounded-2xl bg-navy-950 p-8 text-white">
          <Image src="/images/downtown-dubai-towers.jpg" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover object-[50%_30%]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/30" aria-hidden="true" />
          <MessageCircleQuestion className="mb-3 h-10 w-10 text-white/90" strokeWidth={1.5} aria-hidden="true" />
          <h2 className="text-2xl font-extrabold">Not Sure Which Setup Fits You?</h2>
          <p className="mt-2 max-w-md text-white/85">
            Tell us about your business and our consultants will recommend the best mainland, free zone or offshore option for you.
          </p>
          <Link href="/contact/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-bold text-navy-900 hover:bg-brand-50">
            Get a Recommendation <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="relative isolate overflow-hidden rounded-2xl bg-navy-950 p-8 text-white">
          <Image src="/images/uae-jobs-safety-helmets.jpg" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-900/90 to-brand-600/30" aria-hidden="true" />
          <Briefcase className="mb-3 h-10 w-10 text-white/90" strokeWidth={1.5} aria-hidden="true" />
          <h2 className="text-2xl font-extrabold">Jobs Hiring in UAE Now</h2>
          <p className="mt-2 max-w-md text-white/85">Explore the latest job opportunities in the UAE across multiple industries.</p>
          <Link href="/category/jobs/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-bold text-navy-900 hover:bg-brand-50">
            View Jobs <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* WHY US + CONSULTANTS */}
      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-12 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <div className="rounded-2xl bg-gradient-to-br from-navy-950 to-navy-800 p-8 text-white">
          <h2 className="text-2xl font-extrabold leading-tight">
            Why Choose <span className="block text-accent-500">Efficient Group?</span>
          </h2>
          <ul className="mt-5 space-y-2.5">
            {why.map((w) => (
              <li key={w} className="flex items-center gap-2.5 font-semibold">
                <CircleCheck className="h-5 w-5 text-leaf-500" aria-hidden="true" /> {w}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid items-center gap-6 rounded-2xl border border-line bg-white p-8 md:grid-cols-[minmax(0,16rem)_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900">Our Expert Consultants</h2>
            <p className="mt-2 text-[0.95rem] text-muted">Our experienced consultants provide professional guidance for business setup, visas and corporate services.</p>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {team.map((m) => (
              <li key={m.role + m.name} className="text-center">
                <div className="mx-auto grid h-20 w-20 place-items-center overflow-hidden rounded-full border-4 border-brand-50 bg-surface">
                  {m.photo ? (
                    <Image src={m.photo} alt={`${m.name}, ${m.role}`} width={80} height={80} className="h-full w-full object-cover" />
                  ) : (
                    <UserRound className="h-9 w-9 text-navy-800/50" aria-hidden="true" />
                  )}
                </div>
                <div className="-mt-2 rounded-lg border border-line bg-white px-2 py-1.5 shadow-sm">
                  {m.name && <p className="text-sm font-bold text-navy-900">{m.name}</p>}
                  <p className="text-[0.72rem] text-muted">{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REVIEWS (only real reviews) + LATEST ARTICLES */}
      <section className={`mx-auto grid max-w-7xl gap-8 px-4 pb-14 ${site.reviews.length ? 'lg:grid-cols-[minmax(0,26rem)_1fr]' : ''}`}>
        {site.reviews.length > 0 && (
          <div>
            <h2 className="mb-4 text-2xl font-extrabold text-navy-900">Customer Reviews</h2>
            <figure className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <Quote className="h-10 w-10 fill-leaf-500 text-leaf-500" aria-hidden="true" />
              <blockquote className="mt-3 text-[1.05rem] text-ink">“{site.reviews[0].text}”</blockquote>
              <figcaption className="mt-5 flex items-center justify-between">
                <span>
                  <span className="block font-bold text-navy-900">{site.reviews[0].name}</span>
                  <span className="text-sm text-muted">{site.reviews[0].role}</span>
                </span>
                <span className="flex text-accent-500" aria-label={`${site.reviews[0].rating} out of 5 stars`}>
                  {Array.from({ length: site.reviews[0].rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </span>
              </figcaption>
            </figure>
          </div>
        )}
        <div>
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-2xl font-extrabold text-navy-900">Latest Updates &amp; Guides</h2>
            <Link href="/blog/" className="flex items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
              View All Articles <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((p) => (
              <li key={p.id}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
