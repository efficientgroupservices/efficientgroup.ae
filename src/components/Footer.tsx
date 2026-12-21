import Link from 'next/link';
import { ChevronRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { SocialIcons } from './SocialIcons';
import { WhatsAppIcon } from './WhatsAppIcon';
import { EmailLink } from './EmailLink';
import { footerNews, footerOther, footerQuick, footerServices, type NavLink } from '@/lib/nav';
import { site, whatsappLink } from '@/lib/site';

function Col({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="mb-4 text-base font-bold text-white">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="flex items-center gap-1.5 text-[0.9rem] text-white/80 hover:text-white">
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/50" aria-hidden="true" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.3fr_1fr_1fr_1fr_0.8fr_1.2fr] xl:gap-8">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-[0.9rem] leading-relaxed text-white/80">
            A Dubai-based company for Europe work permits, visas for Europe and worldwide, and Manpower Recruitment &amp; Supply, plus business setup and PRO services.
          </p>
          <SocialIcons className="mt-6" />
        </div>
        <Col title="Main Services" links={footerServices} />
        <Col title="Other Services" links={footerOther} />
        <Col title="Latest News" links={footerNews} />
        <Col title="Company" links={footerQuick} />
        <div>
          <h2 className="mb-4 text-base font-bold text-white">Get in Touch</h2>
          <address className="space-y-3 text-[0.9rem] not-italic text-white/85">
            <a href={`tel:${site.phone}`} className="flex items-center gap-2.5 hover:text-white">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" /> {site.phoneDisplay}
            </a>
            <a href={`tel:${site.phone2}`} className="flex items-center gap-2.5 hover:text-white">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" /> {site.phone2Display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center gap-2.5 hover:text-white">
              <WhatsAppIcon className="h-4 w-4 shrink-0" /> WhatsApp {site.phoneDisplay}
            </a>
            <span className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> <EmailLink className="hover:text-white" />
            </span>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {site.address.street}, {site.address.display}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" /> Office hours: {site.hours.display}
            </p>
          </address>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-[0.8rem] text-white/70 sm:flex-row">
          <p>© 2010 - {new Date().getFullYear()} {site.name}. All Rights Reserved.</p>
          <ul className="flex gap-4">
            <li>
              <Link href="/privacy-policy/" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions/" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" className="hover:text-white">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
