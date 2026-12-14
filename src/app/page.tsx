import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CalendarDays,
  FileText,
  Gem,
  Handshake,
  Headset,
  IdCard,
  Laptop,
  Layers,
  Plane,
  Quote,
  ShieldCheck,
  ShoppingCart,
  Star,
  UsersRound,
  Wrench,
} from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';
import { ContactSection } from '@/components/ContactSection';
import { PostCard } from '@/components/PostCard';
import { getEntry, getLatestPosts } from '@/lib/content';
import { site } from '@/lib/site';

const home = getEntry('/')!;

// Same title, description and canonical as the live WordPress homepage.
export const metadata: Metadata = {
  title: { absolute: home.seo.title },
  description: home.seo.description,
  alternates: { canonical: '/' },
  openGraph: { title: home.seo.title, description: home.seo.description, url: '/', images: ['/images/dubai-skyline-burj-khalifa-sunset.jpg'] },
};

const trust = [
  { icon: ShieldCheck, label: 'Professional Guidance' },
  { icon: Layers, label: 'UAE-Focused Solutions' },
  { icon: UsersRound, label: 'Experienced Consultants' },
  { icon: Headset, label: 'Dedicated Support' },
];

const services = [
  { icon: Building2, title: 'Business Setup', text: 'Start and grow your business in the UAE.', href: '/business-setup/' },
  { icon: Layers, title: 'Company Formation', text: 'Register your company in Mainland, Free Zone or Offshore.', href: '/instant-license-services/' },
  { icon: FileText, title: 'PRO & Document Clearing', text: 'Complete PRO services and government liaison.', href: '/documents-clearing-services/' },
  { icon: IdCard, title: 'UAE Visa Services', text: 'All types of UAE visas including employment, family and visit visas.', href: '/uae-visa-services/' },
  { icon: UsersRound, title: 'Recruitment & Manpower', text: 'Reliable manpower supply and recruitment solutions.', href: '/manpower-supplier-in-uae/' },
  { icon: Wrench, title: 'Technical Services', text: 'Skilled technical workforce for various industries.', href: '/technical-and-maintenance-services/' },
  { icon: Calculator, title: 'VAT & Accounting', text: 'VAT registration, filing and accounting support.', href: '/vat-services/' },
  { icon: Plane, title: 'Travel & Tourism', text: 'UAE visit visas, holiday packages and travel support.', href: '/international-visa-services/' },
  { icon: Laptop, title: 'Website & Digital Services', text: 'Website development, SEO and digital marketing solutions.', href: '/websites-development-services/' },
  { icon: ShoppingCart, title: 'E-Commerce', text: 'Setup and support for your e-commerce business in the UAE.', href: '/e-trader-license/' },
  { icon: BriefcaseBusiness, title: 'Business Support Services', text: 'Ongoing corporate and administrative support for your business.', href: '/biz-solutions/' },
  { icon: Gem, title: 'Golden Visa Services', text: 'Expert assistance for UAE Golden Visa eligibility and application.', href: '/golden-visa/' },
];

const why = [
  { icon: Award, title: 'Experienced Team', text: 'Industry experts with practical knowledge.' },
  { icon: Layers, title: 'Comprehensive Services', text: 'All corporate solutions under one roof.' },
  { icon: Handshake, title: 'Transparent Process', text: 'Clear guidance and honest communication.' },
  { icon: Headset, title: 'Dedicated Support', text: 'Assistance at every step of your journey.' },
];

const stats = [
  { icon: CalendarDays, big: '15+', label: 'Years of Experience' },
  { icon: UsersRound, big: '', label: 'Professional Consultants' },
  { icon: Layers, big: '', label: 'Wide Range of Services' },
];

function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-leaf-600 ${center ? 'justify-center' : ''}`}>
      {center && <span className="h-0.5 w-8 bg-leaf-500" aria-hidden="true" />}
      {!center && <span className="h-3.5 w-0.5 bg-leaf-500" aria-hidden="true" />}
      {children}
      {center && <span className="h-0.5 w-8 bg-leaf-500" aria-hidden="true" />}
    </p>
  );
}

export default function HomePage() {
  const latest = getLatestPosts(4);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-navy-950">
        <Image
          src="/images/dubai-skyline-night.jpg"
          alt="Dubai skyline with the Burj Khalifa at night, reflected in the water"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[50%_36%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/80 via-45% to-navy-950/0 max-md:bg-navy-950/75" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 md:pb-28 md:pt-16">
          <div className="max-w-2xl text-white">
            <h1 className="font-extrabold leading-[1.08] tracking-tight">
              <span className="block text-2xl sm:text-3xl md:text-[2.1rem]">Your Trusted Partner for</span>
              <span className="mt-1 block text-[2.2rem] sm:text-5xl md:text-[3.4rem]">
                Business Setup &amp; Corporate Services in the <span className="text-[#4da3ff]">UAE</span>
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/90 md:text-lg">
              From company formation and business setup to visa processing, PRO services and manpower solutions, we simplify your business journey in
              the UAE.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-leaf-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-black/20 hover:bg-leaf-600">
                Get Free Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services/" className="inline-flex items-center rounded-lg border-2 border-white/80 px-6 py-3 font-bold text-white backdrop-blur-sm hover:bg-white/10">
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section aria-label="Why clients trust us" className="relative z-10 mx-auto -mt-10 max-w-6xl px-4">
        <ul className="grid grid-cols-2 gap-y-4 rounded-xl border border-line bg-white px-4 py-5 shadow-[0_15px_40px_-12px_rgba(10,37,82,0.25)] md:grid-cols-4 md:divide-x md:divide-line">
          {trust.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center justify-center gap-3 px-2 text-[0.92rem] font-bold text-navy-900">
              <Icon className="h-7 w-7 shrink-0 text-navy-900" strokeWidth={1.6} aria-hidden="true" /> {label}
            </li>
          ))}
        </ul>
      </section>

      {/* SERVICES */}
      <section aria-labelledby="services-title" className="mx-auto max-w-7xl px-4 pb-12 pt-12">
        <Eyebrow center>Our Services</Eyebrow>
        <h2 id="services-title" className="mt-2 text-center text-3xl font-extrabold text-navy-900 md:text-[2.2rem]">
          Our Business &amp; Corporate Services
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-muted">A complete range of business, visa and corporate solutions under one roof in the UAE.</p>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {services.map(({ icon: Icon, title, text, href }) => (
            <li key={title}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-xl border border-line bg-white p-4 shadow-[0_6px_20px_-12px_rgba(10,37,82,0.25)] transition hover:-translate-y-0.5 hover:border-leaf-500/50 hover:shadow-[0_14px_30px_-12px_rgba(10,37,82,0.35)] sm:p-5"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-50"><Icon className="h-7 w-7 text-brand-600" strokeWidth={1.5} aria-hidden="true" /></span>
                <span className="mt-3 block font-bold leading-snug text-navy-900">{title}</span>
                <span className="mt-1.5 block text-[0.82rem] leading-snug text-muted">{text}</span>
                <span className="mt-auto grid h-6 w-6 place-items-center self-end rounded-full bg-leaf-500/15 text-leaf-600 transition group-hover:bg-leaf-500 group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* WHY CHOOSE */}
      <section aria-labelledby="why-title" className="bg-brand-50">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 lg:grid-cols-[minmax(0,15rem)_1fr]">
          <h2 id="why-title" className="text-2xl font-extrabold leading-tight text-navy-900 md:text-[1.75rem]">
            Why Choose Efficient Group?
            <span className="mt-3 block h-1 w-14 rounded bg-leaf-500" aria-hidden="true" />
          </h2>
          <ul className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-line">
            {why.map(({ icon: Icon, title, text }) => (
              <li key={title} className="px-4 text-center">
                <Icon className="mx-auto h-10 w-10 text-brand-600" strokeWidth={1.3} aria-hidden="true" />
                <h3 className="mt-2 font-bold text-navy-900">{title}</h3>
                <p className="mx-auto mt-1 max-w-[11rem] text-[0.86rem] leading-snug text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT */}
      <section aria-labelledby="about-title" className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,13rem)]">
        <div className="img-fallback relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg md:row-span-2 lg:row-span-1">
          <Image src="/images/business-bay-dubai-sunset.jpg" alt="Business Bay towers in Dubai at sunset" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
        <div>
          <Eyebrow>About Us</Eyebrow>
          <h2 id="about-title" className="mt-2 text-2xl font-extrabold leading-tight text-navy-900 md:text-[2rem]">
            Comprehensive Business &amp; Corporate Solutions in the UAE
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Efficient Group offers a diverse range of services, including Documents Clearing (Business Setup + Pro Services), Visa Services, Manpower
            Supply, Recruitment, Technical and Maintenance, Travel &amp; Tourism, Digital Marketing, E-Commerce Solutions, and Website Development. Our
            focus is on delivering tailored solutions with professionalism and efficiency, ensuring your business success across multiple industries.
          </p>
          <Link href="/about/" className="mt-5 inline-flex items-center gap-1.5 font-bold text-leaf-600 hover:underline">
            Learn more about us <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-6 lg:border-l lg:border-line lg:pl-8">
          {stats.map(({ icon: Icon, big, label }) => (
            <li key={label} className="flex flex-col items-center gap-2 text-center lg:flex-row lg:gap-4 lg:text-left">
              <Icon className="h-9 w-9 shrink-0 text-brand-600" strokeWidth={1.3} aria-hidden="true" />
              <span>
                {big && <span className="block text-2xl font-extrabold leading-none text-navy-900">{big}</span>}
                <span className="block text-[0.9rem] font-semibold leading-snug text-navy-900/80">{label}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* TESTIMONIALS: shown only when real client reviews are added in src/lib/site.ts */}
      {site.reviews.length > 0 && (
        <section aria-labelledby="reviews-title" className="mx-auto max-w-7xl px-4 pb-12">
          <div className="grid items-center gap-6 rounded-2xl bg-navy-900 p-8 text-white lg:grid-cols-[minmax(0,15rem)_1fr]">
            <h2 id="reviews-title" className="text-2xl font-extrabold leading-tight md:text-[1.75rem]">
              What Our Clients Say
              <span className="mt-3 block h-1 w-14 rounded bg-leaf-500" aria-hidden="true" />
            </h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {site.reviews.slice(0, 2).map((r) => (
                <li key={r.name}>
                  <figure className="h-full rounded-xl bg-white p-5 text-ink">
                    <Quote className="h-7 w-7 fill-leaf-500 text-leaf-500" aria-hidden="true" />
                    <blockquote className="mt-2 text-[0.95rem]">{r.text}</blockquote>
                    <figcaption className="mt-3 flex items-center justify-between">
                      <span>
                        <span className="block font-bold text-navy-900">{r.name}</span>
                        <span className="text-sm text-muted">{r.role}</span>
                      </span>
                      <span className="flex text-accent-500" aria-label={`${r.rating} out of 5 stars`}>
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                        ))}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <AdSlot className="mb-10" />

      {/* BLOG */}
      <section aria-labelledby="latest-title" className="mx-auto max-w-7xl px-4 pb-12">
        <Eyebrow>Latest Updates &amp; Guides</Eyebrow>
        <div className="mb-5 mt-1 flex items-end justify-between gap-4">
          <h2 id="latest-title" className="text-2xl font-extrabold text-navy-900 md:text-[2rem]">
            Our Latest Blog Updates
          </h2>
          <Link href="/blog/" className="flex shrink-0 items-center gap-1 text-sm font-bold text-navy-900 hover:text-leaf-600">
            View All Articles <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((p) => (
            <li key={p.id}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </section>

      <AdSlot className="mb-10" />

      <ContactSection />
    </>
  );
}
