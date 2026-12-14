import { Send } from 'lucide-react';
import { newsletterAction, ads } from '@/lib/site';

// Shown only once a real newsletter form URL is set (NEXT_PUBLIC_NEWSLETTER_ACTION), so no sign-up is ever lost.
export function Newsletter() {
  if (!newsletterAction && !ads.showPlaceholders) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 pb-14">
      <div className="flex flex-col items-center gap-6 rounded-2xl bg-gradient-to-r from-navy-950 to-navy-800 px-8 py-7 text-white md:flex-row">
        <Send className="h-10 w-10 shrink-0 -rotate-12 text-white" aria-hidden="true" />
        <div className="text-center md:text-left">
          <h2 className="text-xl font-extrabold">Subscribe to Our Newsletter</h2>
          <p className="text-sm text-white/80">Get the latest updates, travel tips and business insights.</p>
        </div>
        <form action={newsletterAction || undefined} method="post" target="_blank" className="flex w-full max-w-xl overflow-hidden rounded-lg bg-white md:ml-auto">
          <label htmlFor="newsletter-email" className="sr-only">
            Your email address
          </label>
          <input id="newsletter-email" name="EMAIL" type="email" required placeholder="Your Email Address" className="min-w-0 flex-1 px-4 py-3 text-ink outline-none" />
          <button type="submit" className="bg-brand-600 px-6 font-bold text-white hover:bg-brand-500">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
