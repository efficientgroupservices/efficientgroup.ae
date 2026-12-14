import { Headset, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { WhatsAppIcon } from './Header';
import { site, whatsappLink } from '@/lib/site';

// "Talk to Our Team": form + direct contact options. Used on the homepage and reusable on service pages.
export function ContactSection({ service }: { service?: string }) {
  const cards = [
    { icon: <WhatsAppIcon className="h-6 w-6" />, label: 'WhatsApp Us', value: site.phoneDisplay, href: whatsappLink(), color: 'text-[#25d366]', external: true },
    { icon: <Phone className="h-6 w-6" aria-hidden="true" />, label: 'Call Us', value: site.phoneDisplay, href: `tel:${site.phone}`, color: 'text-brand-600' },
    { icon: <Mail className="h-6 w-6" aria-hidden="true" />, label: 'Email Us', value: site.email, href: `mailto:${site.email}`, color: 'text-brand-600' },
    { icon: <MapPin className="h-6 w-6" aria-hidden="true" />, label: 'Visit Us', value: site.address.display, href: undefined, color: 'text-navy-900' },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-4 pb-14">
      <div className="grid gap-6 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-white to-brand-50 p-6 shadow-sm md:p-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,17rem)]">
        <div className="flex flex-col justify-center">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-navy-900 text-white shadow-lg">
            <Headset className="h-8 w-8" aria-hidden="true" />
          </span>
          <h2 id="contact-title" className="mt-5 text-3xl font-extrabold text-navy-900">
            Talk to Our Team
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
            Get in touch with our specialists for business setup, visas, manpower and other corporate services in the UAE.
          </p>
        </div>
        <ContactForm defaultService={service} />
        <ul className="grid content-center gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {cards.map((c) => {
            const inner = (
              <>
                <span className={`shrink-0 ${c.color}`}>{c.icon}</span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-muted">{c.label}</span>
                  <span className="block break-words font-bold leading-snug text-navy-900">{c.value}</span>
                </span>
              </>
            );
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener' } : {})}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 transition hover:border-brand-600/40 hover:shadow-sm"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
