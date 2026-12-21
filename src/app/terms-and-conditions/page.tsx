import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Terms for using the ${site.name} website and our visa, work permit, manpower, PRO and business setup services in the UAE: fees and refunds.`,
  alternates: { canonical: '/terms-and-conditions/' },
};

const UPDATED = '14 December 2026';

export default function Terms() {
  return (
    <>
      <PageHeader title="Terms & Conditions" crumbs={[{ name: 'Home', path: '/' }, { name: 'Terms & Conditions', path: '/terms-and-conditions/' }]} />
      <article className="prose-content mx-auto max-w-3xl px-4 py-12">
        <p>
          <strong>Last updated:</strong> {UPDATED}
        </p>
        <p>
          These terms apply to your use of <Link href="/">efficientgroup.ae</Link> and to services provided by {site.name}. By using the website or our
          services, you agree to them.
        </p>

        <h2>Information on this website</h2>
        <p>
          The guides, news articles and service descriptions on this website are for general information. UAE rules, fees and processing times change often
          and depend on each case. Please confirm the current requirements with our consultants before you act on any information.
        </p>

        <h2>Our services</h2>
        <ul>
          <li>Each service, its fee and what it includes are confirmed with you before we start.</li>
          <li>
            Approval of visas, licences, permits and other applications is decided by the relevant government authority, free zone, embassy or consulate. We
            cannot guarantee approval or a specific processing time.
          </li>
          <li>You are responsible for giving us complete, correct and genuine documents and information.</li>
          <li>Government fees paid on your behalf are generally non-refundable once submitted to the authority.</li>
        </ul>

        <h2>Payments and refunds</h2>
        <p>
          Payment terms are agreed in your quotation or invoice. Our service fees are refundable only as stated in that quotation or invoice, or where
          required by UAE law.
        </p>

        <h2>Use of the website</h2>
        <ul>
          <li>Do not misuse the website, try to gain unauthorised access, or submit false or harmful information through our forms.</li>
          <li>The content, design and logo of this website belong to {site.name} and may not be copied without permission.</li>
        </ul>

        <h2>Third-party links</h2>
        <p>
          The website may link to other websites, including government portals. We are not responsible for the content, offers or
          privacy practices of those websites.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, we are not liable for any loss arising from use of the information on this website, or from decisions or delays
          by government authorities and other third parties.
        </p>

        <h2>Privacy</h2>
        <p>
          How we handle your personal information is explained in our <Link href="/privacy-policy/">Privacy Policy</Link>.
        </p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the Emirate of Dubai and the federal laws of the United Arab Emirates.</p>

        <h2>Contact us</h2>
        <p>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          Phone / WhatsApp: <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
        </p>
      </article>
    </>
  );
}
