import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { breadcrumbSchema, graph } from '@/lib/schema';

export type Crumb = { name: string; path: string };

// Inner-page banner: skyline photo, breadcrumb trail (visible + BreadcrumbList JSON-LD) and the page H1.
export function PageHeader({ title, crumbs, intro, image = '/images/dubai-skyline-silhouette-sunset.jpg', children }: { title: string; crumbs: Crumb[]; intro?: string; image?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover object-[50%_65%] opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/75">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="hover:text-white">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-3 max-w-4xl text-3xl font-extrabold leading-tight md:text-[2.6rem]">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-white/85 md:text-lg">{intro}</p>}
        {children}
      </div>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </section>
  );
}
