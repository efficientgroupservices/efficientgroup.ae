import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  CircleCheck,
  FileText,
  Headset,
  IdCard,
  Laptop,
  Layers,
  Plane,
  ShieldCheck,
  ShoppingCart,
  UserRound,
  UsersRound,
  Wrench,
} from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';
import { ContactSection } from '@/components/ContactSection';
import { SkylineArt } from '@/components/SkylineArt';
import { getEntry, getLatestPosts, imageSrc } from '@/lib/content';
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
  { icon: ShieldCheck, label: 'Trusted & Reliable' },
  { icon: Layers, label: 'UAE Compliant' },
  { icon: UsersRound, label: 'Expert Consultants' },
  { icon: Headset, label: '24/7 Support' },
];

const services = [
  { icon: Building2, title: 'Business Setup', text: 'Start and grow your business in the UAE.', href: '/business-setup/' },
  { icon: Layers, title: 'Company Formation', text: 'Register your company in mainland, free zone or offshore.', href: '/instant-license-services/' },
  { icon: FileText, title: 'PRO & Document Clearing', text: 'Complete PRO services, documentation and government liaison.', href: '/documents-clearing-services/' },
  { icon: IdCard, title: 'UAE Visa Services', text: 'All types of UAE visas including employment, family and visit visas.', href: '/uae-visa-services/' },
  { icon: UsersRound, title: 'Recruitment & Manpower', text: 'Reliable manpower supply and recruitment solutions.', href: '/manpower-supplier-in-uae/' },
  { icon: Wrench, title: 'Technical Services', text: 'Skilled technical workforce for various industries and projects.', href: '/technical-and-maintenance-services/' },
  { icon: Calculator, title: 'VAT & Accounting', text: 'VAT registration, filing and complete accounting support.', href: '/vat-services/' },
  { icon: Plane, title: 'Travel & Tourism', text: 'UAE visit visas, holiday packages and travel support for individuals and families.', href: '/international-visa-services/' },
  { icon: Laptop, title: 'Website & Digital Services', text: 'Website development, SEO and digital marketing to grow your business.', href: '/websites-development-services/' },
  { icon: ShoppingCart, title: 'E-Commerce', text: 'Setup and support for your e-commerce business in the UAE and beyond.', href: '/e-trader-license/' },
];

const why = ['Professional Team', 'Diverse Services', 'Reliable Support', 'Tailored Solutions'];
const consultantRoles = ['Business Consultant', 'Visa & PRO Consultant', 'Corporate Consultant', 'HR & Manpower Consultant'];

function ArrowDot({ className = '' }: { className?: string }) {
  return (
    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-brand-600/30 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white ${className}`}>
      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
    </span>
  );
}

function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div className="mb-8 flex items-center gap-5">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-navy-900/40" aria-hidden="true" />
      <h2 id={id} className="text-center text-2xl font-extrabold text-navy-900 md:text-[2rem]">
        {children}
      </h2>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-navy-900/40" aria-hidden="true" />
    </div>
  );
}

export default function HomePage() {
  const latest = getLatestPosts(3);
  const team = site.team.length ? site.team : consultantRoles.map((role) => ({ name: '', role, photo: '' }));

  return (
    <>
      {/* HERO: full-width skyline */}
      <section className="relative isolate overflow-hidden bg-navy-950">
        <Image
          src="/images/dubai-skyline-burj-khalifa-sunset.jpg"
          alt="Dubai skyline with the Burj Khalifa at sunset"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[60%_42%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/75 via-40% to-navy-950/0 max-md:bg-navy-950/70" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 md:pb-28 md:pt-16">
          <div className="max-w-xl text-white">
            <h1 className="text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.5rem] md:text-[2.9rem]">
              Your Business Setup &amp; Corporate Services Partner in{' '}
              <span className="mt-1 block bg-gradient-to-r from-[#5aa7ff] to-[#9fd0ff] bg-clip-text text-6xl text-transparent md:text-[5.5rem] md:leading-[1]">
                UAE
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-base text-white/90 md:text-lg">
              Business setup, visa services, PRO, manpower and complete corporate solutions under one roof.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-500">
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
      <section aria-label="Why clients trust us" className="relative z-10 mx-auto -mt-12 max-w-6xl px-4">
        <ul className="grid grid-cols-2 gap-y-4 rounded-xl border border-line bg-white px-4 py-5 shadow-[0_15px_40px_-12px_rgba(10,37,82,0.25)] md:grid-cols-4 md:divide-x md:divide-line">
          {trust.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center justify-center gap-3 text-[0.95rem] font-bold text-navy-900">
              <Icon className="h-7 w-7 text-navy-900" strokeWidth={1.75} aria-hidden="true" /> {label}
            </li>
          ))}
        </ul>
      </section>

      <AdSlot className="mt-6" />

      {/* ABOUT */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2">
        <div className="img-fallback relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg">
          <Image src="/images/business-bay-dubai-sunset.jpg" alt="Business Bay towers in Dubai at sunset" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          <div className="absolute bottom-4 left-4 rounded-xl bg-navy-900/95 px-5 py-3 text-white shadow-lg">
            <p className="text-4xl font-extrabold leading-none">5+</p>
            <p className="mt-1 text-sm font-semibold leading-tight">
              Years of
              <br />
              Service
            </p>
          </div>
        </div>
        <div className="relative">
          <SkylineArt className="pointer-events-none absolute -bottom-6 right-0 hidden w-72 text-brand-600/20 lg:block" />
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600">
            <span className="h-0.5 w-6 bg-brand-600" aria-hidden="true" /> About Efficient Group
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 md:text-[2.5rem]">
            We Provide Professional Services in <span className="text-brand-600">UAE</span>
          </h2>
          <p className="relative mt-5 max-w-xl text-[1.02rem] leading-relaxed text-muted">
            Efficient Group offers a diverse range of services, including Documents Clearing (Business Setup + Pro Services), Visa Services, Manpower
            Supply, Recruitment, Technical and Maintenance, Travel &amp; Tourism, Digital Marketing, E-Commerce Solutions, and Website Development. Our
            focus is on delivering tailored solutions with professionalism and efficiency, ensuring your business success across multiple industries.
          </p>
          <Link href="/about/" className="relative mt-7 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-500">
            Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section aria-labelledby="services-title" className="mx-auto max-w-7xl px-4 pb-10">
        <SectionTitle id="services-title">Our Services in UAE</SectionTitle>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map(({ icon: Icon, title, text, href }) => (
            <li key={title}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-xl border border-line bg-white p-5 shadow-[0_6px_20px_-12px_rgba(10,37,82,0.2)] transition hover:-translate-y-0.5 hover:border-brand-600/40 hover:shadow-[0_14px_30px_-12px_rgba(21,101,216,0.35)]"
              >
                <span className="flex gap-3">
                  <Icon className="mt-0.5 h-9 w-9 shrink-0 text-brand-600" strokeWidth={1.4} aria-hidden="true" />
                  <span>
                    <span className="block font-bold leading-snug text-navy-900 group-hover:text-brand-600">{title}</span>
                    <span className="mt-1.5 block text-[0.84rem] leading-snug text-muted">{text}</span>
                  </span>
                </span>
                <ArrowDot className="mt-auto self-end" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <AdSlot />

      {/* CTA BANNERS */}
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 md:grid-cols-2">
        <div className="relative isolate min-h-52 overflow-hidden rounded-2xl bg-navy-950 p-8 text-white">
          <div className="absolute inset-y-0 right-0 -z-10 w-3/5">
            <Image src="/images/dubai-skyline-silhouette-sunset.jpg" alt="" fill sizes="(min-width: 768px) 30vw, 60vw" className="object-cover object-[30%_60%]" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 from-40% via-navy-950/80 to-navy-950/10" aria-hidden="true" />
          <h2 className="text-2xl font-extrabold md:text-[1.7rem]">Not Sure Which Setup Fits You?</h2>
          <p className="mt-2 max-w-sm text-white/90">
            Answer a few quick questions and our consultants will recommend the best company setup option for you in the UAE.
          </p>
          <Link href="#contact" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-bold text-navy-900 hover:bg-brand-50">
            Get a Recommendation <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="relative isolate min-h-52 overflow-hidden rounded-2xl bg-navy-950 p-8 text-white">
          <div className="absolute inset-y-0 right-0 -z-10 w-3/5">
            <Image src="/images/uae-jobs-safety-helmets.jpg" alt="" fill sizes="(min-width: 768px) 30vw, 60vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 from-40% via-navy-900/80 to-brand-600/10" aria-hidden="true" />
          <h2 className="text-2xl font-extrabold md:text-[1.7rem]">Jobs Hiring in UAE Now</h2>
          <p className="mt-2 max-w-sm text-white/90">Explore the latest job opportunities in the UAE, across multiple industries.</p>
          <Link href="/category/jobs/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-bold text-navy-900 hover:bg-brand-50">
            View Jobs <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* WHY US + CONSULTANTS */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-12 lg:grid-cols-[minmax(0,19rem)_1fr]">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-950 to-navy-800 p-8 text-white">
          <SkylineArt className="pointer-events-none absolute -bottom-1 -right-6 w-56 text-white/15" />
          <h2 className="relative text-2xl font-extrabold leading-tight">
            Why Choose <span className="block text-[#c8e04a]">Efficient Group?</span>
          </h2>
          <ul className="relative mt-5 space-y-2.5">
            {why.map((w) => (
              <li key={w} className="flex items-center gap-2.5 font-semibold">
                <CircleCheck className="h-5 w-5 text-[#c8e04a]" aria-hidden="true" /> {w}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,13rem)_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900">Our Expert Consultants</h2>
            <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
              Our experienced consultants provide professional guidance for business setup, visas and corporate services.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {team.map((m) => (
              <li key={m.role + m.name} className="overflow-hidden rounded-xl border border-line bg-white text-center shadow-sm">
                <div className="relative grid aspect-[4/3.4] place-items-center bg-gradient-to-b from-brand-50 to-[#dfe8f7]">
                  {m.photo ? (
                    <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(min-width: 640px) 15vw, 45vw" className="object-cover object-top" />
                  ) : (
                    <UserRound className="h-14 w-14 text-navy-800/30" strokeWidth={1.25} aria-hidden="true" />
                  )}
                </div>
                <div className="px-2 py-2.5">
                  {m.name && <p className="text-sm font-bold text-navy-900">{m.name}</p>}
                  <p className="text-[0.78rem] font-semibold leading-tight text-navy-900/80">{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* LATEST UPDATES */}
      <section aria-labelledby="latest-title" className="mx-auto max-w-7xl px-4 pb-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 id="latest-title" className="text-2xl font-extrabold text-navy-900">
            Latest Updates &amp; Guides
          </h2>
          <Link href="/blog/" className="flex items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
            View All Articles <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {latest.map((p) => {
            const src = imageSrc(p.featured_image);
            return (
              <li key={p.id}>
                <Link href={p.path} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:shadow-[0_12px_30px_-12px_rgba(10,37,82,0.3)]">
                  <div className="img-fallback relative aspect-[16/8]">
                    {src && <Image src={src} alt={p.featured_image?.alt || p.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-300 group-hover:scale-[1.03]" />}
                  </div>
                  <div className="flex flex-1 items-start gap-3 p-4">
                    <h3 className="line-clamp-3 flex-1 font-bold leading-snug text-navy-900 group-hover:text-brand-600">{p.title}</h3>
                    <ArrowDot />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <AdSlot className="mb-10" />

      <ContactSection />
    </>
  );
}
