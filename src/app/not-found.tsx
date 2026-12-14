import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-wider text-brand-600">Error 404</p>
      <h1 className="mt-2 text-4xl font-extrabold text-navy-900">Page not found</h1>
      <p className="mt-4 text-muted">The page you are looking for has moved or does not exist. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-500">
          Go to Homepage <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/services/" className="inline-flex items-center rounded-lg border border-line px-6 py-3 font-bold text-navy-900 hover:border-brand-600">
          All Services
        </Link>
      </div>
    </section>
  );
}
