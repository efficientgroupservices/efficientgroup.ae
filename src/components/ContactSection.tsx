import Image from 'next/image';
import { ContactForm } from './ContactForm';

// "Let's Discuss Your Requirements": compact enquiry bar. Used on the homepage and reusable on inner pages.
export function ContactSection({ service }: { service?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-14">
      <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-2xl bg-navy-900 p-6 text-white md:p-8 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)]">
        <div className="absolute inset-y-0 left-0 -z-10 w-full lg:w-1/2">
          <Image src="/images/downtown-dubai-towers.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_35%] opacity-50" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/80 via-navy-900/90 to-navy-800" aria-hidden="true" />
        <div className="lg:border-r lg:border-white/20 lg:pr-8">
          <h2 id="contact-title" className="text-2xl font-extrabold leading-tight md:text-[1.7rem]">
            Let&rsquo;s Discuss Your Requirements
          </h2>
          <p className="mt-2 text-[0.95rem] text-white/85">Tell us about your work permit, visa or manpower requirement and we will guide you on the next steps.</p>
        </div>
        <ContactForm defaultService={service} />
      </div>
    </section>
  );
}
