import Link from 'next/link';
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { ActiveLink } from './ActiveLink';
import { nav } from '@/lib/nav';
import { site, whatsappLink } from '@/lib/site';

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.4z" />
    </svg>
  );
}
export { WhatsAppIcon };

export function TopBar() {
  return (
    <div className="bg-navy-950 text-[0.8rem] text-white/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
        <p className="flex items-center gap-2">
          <span aria-hidden="true" className="flex h-3 w-5 overflow-hidden rounded-[2px]">
            <span className="w-1.5 bg-[#ce1126]" />
            <span className="flex flex-1 flex-col">
              <span className="flex-1 bg-[#00732f]" />
              <span className="flex-1 bg-white" />
              <span className="flex-1 bg-black" />
            </span>
          </span>
          <span className="hidden sm:inline">{site.tagline}</span>
        </p>
        <ul className="flex items-center gap-5">
          <li>
            <a href={`tel:${site.phone}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">{site.phoneDisplay}</span>
              <span className="md:hidden">Call</span>
            </a>
          </li>
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:text-white">
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </li>
          <li className="hidden sm:block">
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {site.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              item.groups ? (
                <li key={item.label} className="group relative">
                  <button
                    type="button"
                    className="flex items-center gap-1 rounded-md px-3 py-2 text-[0.9rem] font-semibold text-navy-900 hover:text-brand-600 focus:text-brand-600"
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" aria-hidden="true" />
                  </button>
                  <div
                    className={`invisible absolute top-full z-50 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${
                      item.groups.length > 2 ? 'left-1/2 -translate-x-1/2' : 'left-0'
                    }`}
                  >
                    <div
                      className={`grid gap-x-8 gap-y-5 rounded-2xl border border-line bg-white p-6 shadow-[0_20px_60px_-15px_rgba(10,37,82,0.25)] ${
                        item.groups.length > 3 ? 'w-[min(92vw,62rem)] grid-cols-4' : item.groups.length > 1 ? 'w-[40rem] grid-cols-2' : 'w-72 grid-cols-1'
                      }`}
                    >
                      {item.groups.map((g) => (
                        <div key={g.title}>
                          <p className="mb-2 text-[0.72rem] font-bold uppercase tracking-wider text-brand-600">{g.title}</p>
                          <ul className="space-y-1">
                            {g.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} className="block rounded px-1 py-0.5 text-[0.88rem] text-ink/85 hover:bg-brand-50 hover:text-brand-600">
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <ActiveLink href={item.href!}>{item.label}</ActiveLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact/"
            className="hidden items-center gap-2 rounded-lg bg-accent-500 px-5 py-3 text-[0.9rem] font-bold text-white shadow-sm transition hover:bg-accent-600 sm:inline-flex"
          >
            Get Free Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {/* Mobile menu: plain <details>, so it works without JavaScript. */}
          <details className="group/m lg:hidden">
            <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-lg border border-line text-navy-900 [&::-webkit-details-marker]:hidden">
              <Menu className="h-5 w-5 group-open/m:hidden" aria-hidden="true" />
              <X className="hidden h-5 w-5 group-open/m:block" aria-hidden="true" />
              <span className="sr-only">Menu</span>
            </summary>
            <nav aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-b border-line bg-white px-4 pb-6 shadow-xl">
              <ul className="divide-y divide-line">
                {nav.map((item) =>
                  item.groups ? (
                    <li key={item.label}>
                      <details>
                        <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-semibold text-navy-900">
                          {item.label} <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </summary>
                        {item.groups.map((g) => (
                          <div key={g.title} className="pb-3 pl-3">
                            <p className="py-1 text-xs font-bold uppercase tracking-wider text-brand-600">{g.title}</p>
                            {g.links.map((l) => (
                              <Link key={l.href} href={l.href} className="block py-1.5 text-[0.95rem] text-ink/85">
                                {l.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </details>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <Link href={item.href!} className="block py-3 font-semibold text-navy-900">
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
              <Link href="/contact/" className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-5 py-3 font-bold text-white">
                Get Free Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
