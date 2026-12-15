import { site } from './site';

// The old FAQ page held the WordPress theme's sample questions. These are written from what the site itself states.
export const faqs: { q: string; a: string }[] = [
  {
    q: `What services does ${site.name} provide?`,
    a: `We help individuals and companies in Dubai and across the UAE with <a href="/business-setup/">business setup and trade licences</a>, PRO and government services (Amer, Tasheel, Tadbeer, Ejari and the Dubai Economic Department), <a href="/uae-visa-services/">UAE residence and visit visas</a>, <a href="/international-visa-services/">international visas for UAE residents</a>, <a href="/manpower-supplier-in-uae/">manpower supply</a> and <a href="/recruitment-services/">recruitment</a>, and website and digital marketing services. The full list is on the <a href="/services/">Services page</a>.`,
  },
  {
    q: 'Where is your office?',
    a: `Our office is at ${site.address.street}, ${site.address.display}. Office hours are ${site.hours.display}.`,
  },
  {
    q: 'How can I contact you?',
    a: `Call ${site.phoneDisplay} or ${site.phone2Display}, message us on WhatsApp on ${site.phoneDisplay}, email <a href="mailto:${site.email}">${site.email}</a>, or send the enquiry form on the <a href="/contact/">Contact page</a>.`,
  },
  {
    q: 'Is the consultation free?',
    a: 'Yes. Tell us what you need and a consultant will explain your options and the documents required, with no charge for the consultation.',
  },
  {
    q: 'How much does a service cost?',
    a: 'The cost depends on the service, the government fees that apply and the details of your case. Some visa pages show a starting price. Contact us and a consultant will confirm the cost for your case.',
  },
  {
    q: 'How long does processing take?',
    a: 'Processing time depends on the service and on the authority that handles it. When you contact us, a consultant will tell you the expected time for your application.',
  },
  {
    q: 'Which documents do I need?',
    a: 'The documents depend on the service. Most applications need a passport copy and a passport-size photo, and UAE residents are usually asked for their residence visa and Emirates ID copies. We send you the exact list for your case before you apply.',
  },
  {
    q: 'Can you help me start a company in Dubai?',
    a: 'Yes. We assist with <a href="/business-setup/">business setup</a>, the <a href="/instant-license-services/">Instant License</a>, the <a href="/e-trader-license/">E-Trader License</a> and <a href="/local-sponsership-arrange/">local sponsorship</a>.',
  },
  {
    q: 'Can you renew, amend or cancel my trade licence?',
    a: 'Yes. We handle <a href="/trade-license-renewal/">trade licence renewal</a>, <a href="/amendment-of-trade-license/">amendment</a>, <a href="/freeze-your-license/">freezing</a> and <a href="/trade-license-liquidation-cancellation/">liquidation or cancellation</a>.',
  },
  {
    q: 'Do you arrange visas for other countries?',
    a: 'Yes. We assist UAE residents with visa applications for many countries, including <a href="/schengen-visa/">Schengen</a>, the <a href="/united-kingdom-visa/">United Kingdom</a>, the <a href="/usa-visa/">USA</a>, <a href="/canada-visa/">Canada</a> and <a href="/saudi-arabia-visa/">Saudi Arabia</a>. Each visa page lists the requirements.',
  },
];

export const faqHtml =
  '<p>Quick answers to the questions we are asked most often. If yours is not here, call or WhatsApp us.</p>' +
  faqs.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('');
