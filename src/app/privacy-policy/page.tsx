import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${site.name} collects, uses and protects your personal information: enquiry forms, WhatsApp messages, cookies, analytics and your rights.`,
  alternates: { canonical: '/privacy-policy/' },
};

const UPDATED = '14 December 2026';

export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader title="Privacy Policy" crumbs={[{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy/' }]} />
      <article className="prose-content mx-auto max-w-3xl px-4 py-12">
        <p>
          <strong>Last updated:</strong> {UPDATED}
        </p>
        <p>
          This Privacy Policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses and protects information when you visit{' '}
          <Link href="/">efficientgroup.ae</Link> or contact us. We are based in {site.address.display}.
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Information you give us:</strong> your name, email address, phone or WhatsApp number, the service you need and your message, when you
            fill in our enquiry form, call us, email us or message us on WhatsApp.
          </li>
          <li>
            <strong>Documents you share:</strong> when you use our visa, PRO or business setup services, you may send us copies of passports, visas, Emirates
            IDs, photos or company documents. We use these only to process the service you asked for.
          </li>
          <li>
            <strong>Technical information:</strong> your browser type, device, pages visited and approximate location, collected through cookies and similar
            technologies.
          </li>
        </ul>

        <h2>How we use your information</h2>
        <ul>
          <li>To answer your enquiry and provide the services you request.</li>
          <li>To submit applications to UAE government authorities and other bodies on your behalf, when that is part of the service.</li>
          <li>To send you updates about your application, and service information you have asked for.</li>
          <li>To improve our website and understand how visitors use it.</li>
          <li>To meet our legal and regulatory obligations in the UAE.</li>
        </ul>
        <p>We do not sell your personal information.</p>

        <h2>Cookies</h2>
        <p>Our website uses cookies. Some are needed for the site to work; others help us understand how the site is used.</p>
        <p>
          We use Google Analytics to count visits and to see which pages and buttons (such as call and WhatsApp) people use. It does not tell us
          who you are. You can block these cookies in your browser settings or with Google&rsquo;s{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">
            Analytics opt-out add-on
          </a>
          .
        </p>

        <h2>Sharing your information</h2>
        <p>We share your information only when needed to provide our services or when the law requires it, for example with:</p>
        <ul>
          <li>UAE government departments and free zone authorities that process your visa, licence or documents;</li>
          <li>embassies and consulates, for international visa applications;</li>
          <li>trusted service providers who help us run our website and communications, under confidentiality obligations.</li>
        </ul>

        <h2>How long we keep your information</h2>
        <p>
          We keep your information for as long as needed to provide the service and to meet legal, accounting and regulatory requirements. After that, it is
          deleted or anonymised.
        </p>

        <h2>Security</h2>
        <p>
          We take reasonable technical and organisational measures to protect your information. No method of transmission over the Internet is fully secure,
          so please avoid sending sensitive documents through unsecured channels.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask us to access, correct or delete the personal information we hold about you, or to stop using it for marketing. Contact us using the
          details below.
        </p>

        <h2>Links to other websites</h2>
        <p>Our website links to government portals and other websites. We are not responsible for their content or privacy practices.</p>

        <h2>Changes to this policy</h2>
        <p>We may update this Privacy Policy from time to time. The date at the top of this page shows when it was last changed.</p>

        <h2>Contact us</h2>
        <p>
          {site.name}
          <br />
          {site.address.street}, {site.address.display}
          <br />
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          Phone / WhatsApp: <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
        </p>
      </article>
    </>
  );
}
