'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { whatsappLink } from '@/lib/site';
import { WhatsAppIcon } from './WhatsAppIcon';

// Round WhatsApp button fixed to the bottom-right corner of every page.
// The pre-filled message names the page the visitor is reading, so the team knows what they are asking about.
// Clicks are recorded in Google Analytics as `whatsapp_click` by the listener in Analytics.tsx (any wa.me link).
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [href, setHref] = useState(whatsappLink());

  useEffect(() => {
    const title = document.title.split('|')[0].trim();
    setHref(
      pathname === '/' || !title
        ? whatsappLink()
        : whatsappLink(`Hello Efficient Group, I have a question about: ${title}`),
    );
  }, [pathname]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Efficient Group on WhatsApp"
      title="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition hover:scale-105 hover:bg-[#1ebe5b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6 print:hidden"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30 motion-reduce:hidden" aria-hidden="true" />
      <WhatsAppIcon className="h-7 w-7" />
      <span className="sr-only">WhatsApp chat</span>
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-navy-900 px-3 py-1.5 text-sm font-semibold text-white opacity-0 shadow transition group-hover:opacity-100 sm:block">
        Chat with us on WhatsApp
      </span>
    </a>
  );
}
