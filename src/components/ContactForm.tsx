'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { formEndpoint, site } from '@/lib/site';

export const serviceOptions = [
  'Business Setup',
  'Company Formation',
  'PRO & Document Clearing',
  'UAE Visa',
  'Golden Visa',
  'International Visa',
  'Manpower & Recruitment',
  'VAT & Accounting',
  'Travel & Tourism',
  'Website & Digital Services',
  'Other',
];

const field =
  'w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[0.95rem] text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15';

/**
 * Enquiry form. With NEXT_PUBLIC_FORM_ENDPOINT set (Formspree, Web3Forms, Getform…) it posts there.
 * Without it, the enquiry opens in WhatsApp with every field filled in, so no lead is ever lost.
 */
export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company) return; // spam trap
    if (!formEndpoint) {
      const text = [
        'New enquiry from efficientgroup.ae',
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone/WhatsApp: ${data.phone}`,
        `Service: ${data.service}`,
        `Message: ${data.message}`,
      ].join('\n');
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setState('sent');
      return;
    }
    setState('sending');
    try {
      const res = await fetch(formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      setState(res.ok ? 'sent' : 'error');
      if (res.ok) form.reset();
    } catch {
      setState('error');
    }
  }

  if (state === 'sent')
    return (
      <div role="status" className="grid place-items-center rounded-xl border border-line bg-white p-8 text-center">
        <div>
          <p className="text-xl font-extrabold text-navy-900">Thank you!</p>
          <p className="mt-2 text-muted">Our team will contact you shortly.</p>
        </div>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2" aria-label="Enquiry form">
      <label className="sr-only" htmlFor="cf-name">Name</label>
      <input id="cf-name" name="name" required autoComplete="name" placeholder="Name *" className={field} />
      <label className="sr-only" htmlFor="cf-email">Email</label>
      <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="Email *" className={field} />
      <label className="sr-only" htmlFor="cf-phone">Phone or WhatsApp</label>
      <input id="cf-phone" name="phone" type="tel" required autoComplete="tel" placeholder="Phone / WhatsApp *" className={field} />
      <label className="sr-only" htmlFor="cf-service">Service required</label>
      <select id="cf-service" name="service" required defaultValue={defaultService ?? ''} className={field}>
        <option value="" disabled>
          Service Required *
        </option>
        {serviceOptions.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <label className="sr-only" htmlFor="cf-message">Message</label>
      <textarea id="cf-message" name="message" required rows={3} placeholder="Message *" className={`${field} sm:col-span-2`} />
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={state === 'sending'}
        className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-bold text-white transition hover:bg-brand-500 disabled:opacity-60 sm:col-span-2"
      >
        {state === 'sending' ? 'Sending…' : 'Submit Request'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
      {state === 'error' && (
        <p role="alert" className="text-sm text-red-600 sm:col-span-2">
          Something went wrong. Please WhatsApp us on {site.phoneDisplay}.
        </p>
      )}
    </form>
  );
}
