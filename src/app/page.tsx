import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Calculator,
  Castle,
  Cog,
  Droplets,
  Earth,
  Check,
  FileCheck,
  FileText,
  Handshake,
  HardHat,
  Headset,
  HeartPulse,
  House,
  IdCard,
  Landmark,
  Laptop,
  type LucideIcon,
  Quote,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  UsersRound,
  Zap,
} from 'lucide-react';
import { ContactSection } from '@/components/ContactSection';
import { PostCard } from '@/components/PostCard';
import { WhatsAppIcon } from '@/components/Header';
import { getLatestPosts } from '@/lib/content';
import { allGroups, type NavLink } from '@/lib/nav';
import { site, whatsappLink } from '@/lib/site';

// Search title of at most 65 characters (the old one had 74 and was cut in results); audit F-05, 21 Dec 2026.
const title = 'Manpower Supply, Work Permits & Visas in Dubai | Efficient Group';
const description =
  'Manpower recruitment and supply, Europe work permits, visas worldwide, business setup and PRO services from one Dubai team in Al Qusais, since 2010.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', images: ['/images/dubai-skyline-burj-khalifa-sunset.jpg'] },
};

// Menu labels for any service page, so the homepage uses the same names as the menu.
const links = new Map(allGroups.flatMap((g) => g.links).map((l) => [l.href, l]));
const pick = (...slugs: string[]): NavLink[] => slugs.map((s) => links.get(`/${s}/`)!).filter(Boolean);
const short = (l: NavLink) => ({ ...l, label: l.label.replace(/ (Work Permit|Visa)$/, '') });

const workPermits = pick('poland-work-permit', 'romania-work-permit', 'hungary-work-permit', 'malta-work-permit', 'crotia-work-permit', 'bulgaria-work-permit', 'serbia-work-permit', 'lithunia-work-permit');

type Core = { icon: LucideIcon; title: string; text: string; links: NavLink[]; more: NavLink };
const core: Core[] = [
  {
    icon: BriefcaseBusiness,
    title: 'Europe Work Permits',
    text: 'Apply from the UAE for a work permit in eight European countries. We check your documents, prepare the file and follow it up for you.',
    links: workPermits.slice(0, 6).map(short),
    more: { label: 'All work permits', href: '/services/#europe-work-permits' },
  },
  {
    icon: Castle,
    title: 'Europe Visas',
    text: 'Schengen, UK, Ireland, Cyprus and Turkey visas for UAE residents, with your forms and documents prepared and checked before you apply.',
    links: pick('schengen-visa', 'united-kingdom-visa', 'ireland-visa', 'cyprus-visa', 'turkey-visa', 'albania-visa').map(short),
    more: { label: 'All Europe visas', href: '/services/#europe' },
  },
  {
    icon: Earth,
    title: 'Non-Europe Visas',
    text: 'USA, Canada, Australia, Japan, China and 30+ more countries. Tell us where you are going and we tell you exactly what you need.',
    links: pick('usa-visa', 'canada-visa', 'australia-visa', 'japan-visa', 'china-visa', 'saudi-arabia-visa').map(short),
    more: { label: 'All international visas', href: '/international-visa-services/' },
  },
  {
    icon: HardHat,
    title: 'Manpower Recruitment & Supply',
    text: 'Construction labour, electricians, plumbers, technicians, helpers and cleaners for building, maintenance and facility projects across the UAE.',
    links: pick('manpower-supplier-in-uae', 'recruitment-services', 'technical-and-maintenance-services'),
    more: { label: 'Request manpower', href: '/manpower-supplier-in-uae/' },
  },
  {
    icon: Rocket,
    title: 'Business Setup in UAE',
    text: 'Start your company in Dubai or anywhere in the UAE, then keep its trade licence in order with renewals, amendments and approvals handled for you.',
    links: [{ label: 'Company Formation', href: '/business-setup/' }, ...pick('instant-license-services', 'e-trader-license', 'trade-license-renewal', 'amendment-of-trade-license', 'local-sponsership-arrange')],
    more: { label: 'All business setup services', href: '/services/#business-setup' },
  },
  {
    icon: IdCard,
    title: 'UAE Visas & PRO Services',
    text: 'Golden, family and employment visas, plus Amer, Tasheel and company PRO work: your government paperwork typed, submitted and followed up.',
    links: pick('golden-visa', 'family-dependents-visa', 'employment-visa', 'amer-services', 'tasheel-services', 'company-pro-services').map((l) => ({ ...l, label: l.label.replace(' / Dependents', '') })),
    more: { label: 'All UAE visa & PRO services', href: '/services/#uae-visas' },
  },
];

const trust = [
  { icon: CalendarDays, label: 'Serving Clients Since 2010' },
  { icon: BriefcaseBusiness, label: '8 Europe Work Permit Countries' },
  { icon: Earth, label: '40+ Visa Destinations' },
  { icon: HardHat, label: 'Labour for UAE Projects' },
];

const steps = [
  { title: 'Free assessment', text: 'Share your passport, trade and experience. We tell you which countries fit your profile.' },
  { title: 'Document checklist', text: 'You get the exact list of documents the country asks for, and we check each one.' },
  { title: 'Application', text: 'We prepare the file and follow it up with the employer and the authorities.' },
  { title: 'Visa & travel', text: 'Once the permit is approved, we help you with the work visa appointment and travel.' },
];

const trades = [
  { icon: HardHat, title: 'Construction Labour', text: 'Skilled and general labour for civil, construction and infrastructure projects.' },
  { icon: Zap, title: 'Electricians', text: 'Qualified electricians and technicians for installation and maintenance.' },
  { icon: Cog, title: 'Mechanical Technicians', text: 'Experienced staff for mechanical installation and maintenance.' },
  { icon: Droplets, title: 'Plumbers', text: 'Reliable plumbers for new buildings and ongoing maintenance.' },
  { icon: UsersRound, title: 'Helpers & General Labour', text: 'Flexible general labour to support your site and warehouse teams.' },
  { icon: Sparkles, title: 'Cleaning Staff', text: 'Cleaners for offices, buildings and post-construction cleaning.' },
];

const other = [
  { icon: Calculator, title: 'VAT Services', href: '/vat-services/' },
  { icon: House, title: 'Ejari (Tenancy Contract)', href: '/ejari/' },
  { icon: ShieldCheck, title: 'Insurance Services', href: '/insurance-sevices/' },
  { icon: Building2, title: 'Office for Rent', href: '/office-for-rent/' },
  { icon: Scale, title: 'Fine Reduction', href: '/fine-reduce-services/' },
  { icon: UserCheck, title: 'Absconding Removal', href: '/absconding-removal-services/' },
  { icon: HeartPulse, title: 'Occupational Health Card', href: '/occupational-health-card/' },
  { icon: Laptop, title: 'Website & Digital', href: '/websites-development-services/' },
];

// Business setup and PRO services: the two company-side services, shown together in their own section.
const bizLinks = [{ label: 'Company Formation', href: '/business-setup/' }, ...pick('instant-license-services', 'e-trader-license', 'trade-license-renewal', 'amendment-of-trade-license', 'local-sponsership-arrange', 'trade-license-liquidation-cancellation', 'ejari')];
const proLinks = pick('company-pro-services', 'amer-services', 'tasheel-services', 'tadbeer-services', 'labour-services', 'uae-immigration-services', 'documents-clearing-services', 'medical-and-id-typing');
const company: { icon: LucideIcon; id: string; eyebrow: string; title: string; text: string; links: NavLink[]; cta: NavLink; message: string; button: string }[] = [
  {
    icon: Rocket,
    id: 'business-setup',
    eyebrow: 'Business Setup',
    title: 'Start Your Company in the UAE',
    text: 'From choosing the activity and legal form to the trade licence in your hand. After that we keep the licence in order: renewals, amendments, Ejari and approvals.',
    links: bizLinks,
    cta: { label: 'Business setup services', href: '/business-setup/' },
    message: 'Hello Efficient Group, I want to set up a business in the UAE. Activity: , emirate: ',
    button: 'Start My Business',
  },
  {
    icon: Landmark,
    id: 'pro-services',
    eyebrow: 'PRO Services',
    title: 'Government Paperwork, Handled for You',
    text: 'One PRO team for Amer, Tasheel, Tadbeer, labour and immigration work. We type, submit and follow up each application, so your staff do not queue at counters.',
    links: proLinks,
    cta: { label: 'Company PRO services', href: '/company-pro-services/' },
    message: 'Hello Efficient Group, I need PRO services for my company. Service needed: ',
    button: 'Get PRO Support',
  },
];
const companySteps = [
  { title: 'Free consultation', text: 'Tell us what you need. We explain the options, the documents and the cost.' },
  { title: 'Documents checked', text: 'We check every paper before it goes to the authority, to avoid rejections.' },
  { title: 'Submitted for you', text: 'We type and submit the application and follow it up with the department.' },
  { title: 'Delivered', text: 'You receive the licence, permit or approval, with a reminder before it expires.' },
];

const why = [
  { icon: Award, title: 'Since 2010', text: 'More than 15 years handling permits, visas and manpower from Dubai.' },
  { icon: FileCheck, title: 'Clear Checklists', text: 'You know exactly which documents each country needs.' },
  { icon: Handshake, title: 'Transparent Process', text: 'Clear guidance and honest communication at every step.' },
  { icon: Headset, title: 'One Point of Contact', text: 'Reach your consultant on WhatsApp or phone from start to finish.' },
];

const stats = [
  { icon: CalendarDays, big: '15+', label: 'Years of Experience' },
  { icon: BriefcaseBusiness, big: '8', label: 'Europe Work Permit Countries' },
  { icon: Earth, big: '40+', label: 'Visa Destinations' },
];

function Eyebrow({ children, center = false, light = false }: { children: React.ReactNode; center?: boolean; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-wider ${light ? 'text-leaf-500' : 'text-leaf-600'} ${center ? 'justify-center' : ''}`}>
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
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 via-50% to-navy-950/10 max-md:bg-navy-950/80" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-14 md:pb-32 md:pt-20">
          <div className="max-w-3xl text-white">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf-500" aria-hidden="true" />
              Trusted in the UAE since 2010
            </p>
            <h1 className="mt-6 text-[2rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.6rem] md:text-[2.9rem]">
              <span className="block">Manpower Recruitment &amp; Supply,</span>
              <span className="block">Business Setup <span className="whitespace-nowrap">in UAE,</span></span>
              <span className="block text-[#4da3ff]">
                <span className="whitespace-nowrap">Global Visas</span> <span className="whitespace-nowrap">&amp; Work Permits</span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              Visas for Europe and countries worldwide, Europe work permits, skilled workers for your projects and new company setup in the UAE.
              One experienced team in Dubai, from start to finish.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-leaf-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-black/20 hover:bg-leaf-600">
                Get Free Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink('Hello Efficient Group, I would like to ask about manpower, business setup, a visa or a work permit.')}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/5 px-6 py-3.5 font-bold text-white backdrop-blur-sm hover:bg-white/15"
              >
                <WhatsAppIcon /> WhatsApp Us
              </a>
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

      {/* MAIN SERVICES */}
      <section aria-labelledby="services-title" className="mx-auto max-w-7xl px-4 pb-14 pt-12">
        <Eyebrow center>Our Main Services</Eyebrow>
        <h2 id="services-title" className="mt-2 text-center text-3xl font-extrabold text-navy-900 md:text-[2.2rem]">
          Work Permits, Visas, Manpower &amp; Business Setup
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
          Work or travel abroad, staff your project or start your company in the UAE. One experienced team in Dubai handles the paperwork from start to finish.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {core.map(({ icon: Icon, title, text, links: list, more }) => (
            <li
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[0_10px_30px_-20px_rgba(10,37,82,0.4)] transition duration-300 hover:-translate-y-1 hover:border-brand-600/25 hover:shadow-[0_26px_50px_-26px_rgba(10,37,82,0.5)]"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-600 to-leaf-500 opacity-0 transition duration-300 group-hover:opacity-100" aria-hidden="true" />
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-navy-900 text-white shadow-[0_10px_20px_-10px_rgba(21,101,216,0.8)]">
                <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[1.3rem] font-extrabold leading-snug text-navy-900">{title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {list.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded-full bg-surface px-3 py-1.5 text-[0.82rem] font-semibold text-navy-900 ring-1 ring-line transition hover:bg-brand-600 hover:text-white hover:ring-brand-600">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <Link href={more.href} className="flex items-center justify-between border-t border-line pt-4 font-bold text-brand-600 hover:text-leaf-600">
                  {more.label}
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 transition group-hover:bg-brand-600 group-hover:text-white">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* WORK PERMITS: how it works */}
      <section aria-labelledby="permits-title" className="bg-navy-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="img-fallback relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
            <Image src="/images/passport-visa-stamps.jpg" alt="Open passport with entry stamps" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <Eyebrow light>Europe Work Permits</Eyebrow>
            <h2 id="permits-title" className="mt-2 text-2xl font-extrabold leading-tight md:text-[2rem]">
              Work in Europe: Apply for Your Work Permit from Dubai
            </h2>
            <p className="mt-3 leading-relaxed text-white/85">
              Poland, Romania, Hungary, Malta, Croatia, Bulgaria, Serbia and Lithuania hire workers from abroad in construction, logistics, hospitality,
              manufacturing and other trades. We guide you through each step:
            </p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-leaf-500 text-sm font-extrabold">{i + 1}</span>
                  <span>
                    <span className="block font-bold">{s.title}</span>
                    <span className="block text-[0.9rem] leading-snug text-white/80">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[0.82rem] text-white/60">Approvals and processing times are decided by each country&rsquo;s authorities.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {workPermits.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full border border-white/30 px-3 py-1 text-[0.85rem] font-semibold hover:border-leaf-500 hover:bg-leaf-500">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MANPOWER RECRUITMENT & SUPPLY */}
      <section aria-labelledby="manpower-title" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <Eyebrow>Manpower Recruitment &amp; Supply</Eyebrow>
          <h2 id="manpower-title" className="mt-2 text-2xl font-extrabold leading-tight text-navy-900 md:text-[2rem]">
            Construction Manpower and Skilled Labour for UAE Projects
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Tell us the trades, the number of workers and the start date. We supply screened workers for construction sites, maintenance contracts and
            facilities, and take care of their paperwork.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {trades.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold text-navy-900">{title}</span>
                  <span className="block text-[0.88rem] leading-snug text-muted">{text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsappLink('Hello Efficient Group, I need manpower for my project. Trades: , number of workers: , start date: ')}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-lg bg-leaf-500 px-5 py-3 font-bold text-white hover:bg-leaf-600"
            >
              <WhatsAppIcon /> Request Manpower
            </a>
            <Link href="/manpower-supplier-in-uae/" className="inline-flex items-center gap-1.5 rounded-lg border-2 border-navy-900 px-5 py-2.5 font-bold text-navy-900 hover:bg-navy-900 hover:text-white">
              Manpower Recruitment &amp; Supply <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="img-fallback relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
          <Image src="/images/uae-jobs-safety-helmets.jpg" alt="Rows of construction safety helmets in a site storage cage" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </section>

      {/* BUSINESS SETUP & PRO SERVICES */}
      <section aria-labelledby="company-title" className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <Eyebrow center>For Companies &amp; Investors</Eyebrow>
          <h2 id="company-title" className="mt-2 text-center text-2xl font-extrabold leading-tight text-navy-900 md:text-[2rem]">
            Business Setup and PRO Services in Dubai
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-muted">
            One team sets up your company and then looks after its government paperwork, so you can focus on running the business.
          </p>
          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            {company.map(({ icon: Icon, id, eyebrow, title, text, links: items, cta, message, button }) => (
              <article key={id} className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm md:p-8">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[0.78rem] font-bold uppercase tracking-[0.14em] text-leaf-600">{eyebrow}</p>
                    <h3 className="text-xl font-extrabold leading-tight text-navy-900 md:text-[1.4rem]">{title}</h3>
                  </div>
                </div>
                <p className="mt-4 leading-relaxed text-muted">{text}</p>
                <ul className="mt-5 grid gap-x-6 gap-y-2.5 border-t border-line pt-5 sm:grid-cols-2">
                  {items.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="flex items-start gap-2 text-[0.95rem] font-semibold text-navy-900 hover:text-brand-600">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" strokeWidth={3} aria-hidden="true" /> {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
                  <a href={whatsappLink(message)} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg bg-leaf-500 px-5 py-3 font-bold text-white hover:bg-leaf-600">
                    <WhatsAppIcon /> {button}
                  </a>
                  <Link href={cta.href} className="inline-flex items-center gap-1.5 font-bold text-navy-900 hover:text-brand-600">
                    {cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {companySteps.map((st, i) => (
              <li key={st.title} className="flex gap-3 rounded-xl border border-line bg-white p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-900 text-sm font-extrabold text-white">{i + 1}</span>
                <span>
                  <span className="block font-bold text-navy-900">{st.title}</span>
                  <span className="block text-[0.86rem] leading-snug text-muted">{st.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-5 flex items-center justify-center gap-2 text-center text-[0.9rem] text-muted">
            <FileText className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" /> Licences, permits and approvals are issued by the UAE authorities. Government fees are extra and we confirm them before you pay.
          </p>
        </div>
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
                <p className="mx-auto mt-1 max-w-[12rem] text-[0.86rem] leading-snug text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section aria-labelledby="other-title" className="mx-auto max-w-7xl px-4 pb-4 pt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Eyebrow>More Services</Eyebrow>
            <h2 id="other-title" className="mt-1 text-2xl font-extrabold text-navy-900 md:text-[1.75rem]">
              More Ways We Can Help Your Business
            </h2>
          </div>
          <Link href="/services/" className="flex shrink-0 items-center gap-1 text-sm font-bold text-navy-900 hover:text-leaf-600">
            All Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {other.map(({ icon: Icon, title, href }) => (
            <li key={title}>
              <Link href={href} className="flex h-full items-center gap-3 rounded-xl border border-line bg-white p-3.5 text-[0.92rem] font-bold text-navy-900 hover:border-leaf-500/50 hover:text-brand-600">
                <Icon className="h-6 w-6 shrink-0 text-brand-600" strokeWidth={1.5} aria-hidden="true" /> {title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ABOUT */}
      <section aria-labelledby="about-title" className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,13rem)]">
        <div className="img-fallback relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg md:row-span-2 lg:row-span-1">
          <Image src="/images/business-bay-dubai-sunset.jpg" alt="Business Bay towers in Dubai at sunset" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
        <div>
          <Eyebrow>About Us</Eyebrow>
          <h2 id="about-title" className="mt-2 text-2xl font-extrabold leading-tight text-navy-900 md:text-[2rem]">
            Your Dubai Partner for Manpower, Work Permits and Visas
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            {site.name} has worked from Dubai since 2010. Our main work is manpower recruitment and supply: construction labour, skilled tradesmen and
            helpers for companies across the UAE. We also help people work and travel abroad, with Europe, UK and Canada work permits and visas
            worldwide, and we handle business setup, PRO services and UAE visas, so you can manage all your paperwork in one place.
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
                <span className="block text-2xl font-extrabold leading-none text-navy-900">{big}</span>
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

      <ContactSection />
    </>
  );
}
