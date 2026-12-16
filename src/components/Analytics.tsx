'use client';

import Script from 'next/script';
import { useEffect } from 'react';

// Google Analytics 4 — the same property the WordPress site used through Site Kit
// (account 298675555, property 422980851, web stream 6642873387), so reports continue without a gap.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? 'G-85HNB5CPCN';

type Gtag = (...args: unknown[]) => void;

export function Analytics() {
  // Leads on this site are WhatsApp chats, phone calls and emails, not form submissions.
  // Send an event for each so they can be marked as key events (conversions) in GA4.
  useEffect(() => {
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as HTMLElement | null)?.closest('a');
      const href = a?.getAttribute('href') || '';
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (!gtag || !href) return;
      let name = '';
      if (/wa\.me|api\.whatsapp\.com|whatsapp:/i.test(href)) name = 'whatsapp_click';
      else if (href.startsWith('tel:')) name = 'phone_click';
      else if (href.startsWith('mailto:')) name = 'email_click';
      if (!name) return;
      gtag('event', name, {
        link_url: href.replace(/\?.*$/, ''),
        link_text: (a?.getAttribute('aria-label') || a?.textContent || '').trim().slice(0, 60),
        page_path: window.location.pathname,
      });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
