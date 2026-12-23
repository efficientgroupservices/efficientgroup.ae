// New articles written for the Next.js site (not from the WordPress export).
// Facts were checked against the official sources linked at the end of each article on the date in `REVIEWED`.
// Visa rules change: re-check each source before editing a fact, and update `modified` when you do.
import type { Entry } from './content';
import { guidePosts } from './articles-guides';
import { scheduledPosts } from './articles-scheduled';

const REVIEWED = '16 December 2026';
const site = 'https://efficientgroup.ae';

export type NewPost = {
  slug: string;
  date: string;
  title: string;
  seoTitle: string;
  description: string;
  focus: string;
  image: { url: string; alt: string; width: number; height: number };
  category?: { name: string; slug: string; path: string };
  html: string;
};

const sourceList = (links: [string, string][]) =>
  `<h2>Official sources</h2><p>Checked on ${REVIEWED}. Rules and fees change, so check these pages before you apply.</p><ul>${links
    .map(([href, text]) => `<li><a href="${href}" target="_blank" rel="noopener">${text}</a></li>`)
    .join('')}</ul>`;

const faq = (items: [string, string][]) =>
  `<h2>Frequently asked questions</h2>${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`;

const posts: NewPost[] = [
  {
    slug: 'poland-work-permit-from-dubai-requirements-processing-time',
    date: '2026-12-16T10:00:00',
    title: 'Poland Work Permit from Dubai: Requirements, Processing Time and Appointment',
    seoTitle: 'Poland Work Permit from Dubai: Requirements & Time',
    description:
      'How UAE residents get a Poland work permit and D visa in 2026: who applies, documents, AED 861 visa fee, e-Konsulat appointment and processing time.',
    focus: 'poland work permit from dubai',
    image: { url: '/images/passport-visa-application.jpg', alt: 'Passport and visa application form', width: 1600, height: 1067 },
    html: `
<p><strong>Short answer:</strong> you cannot apply for a Poland work permit yourself. A Polish employer applies for it online. Once the permit is issued, you, as a UAE resident with a valid Emirates ID, book an appointment through e-Konsulat and apply in person for a national (D) work visa at the Polish Embassy in Abu Dhabi. The visa fee is AED 861, and the embassy aims to decide within 15 days.</p>

<h2>Who this guide is for</h2>
<p>This guide is for people living in the UAE who have, or are looking for, a job offer from an employer in Poland. If you live outside the UAE, you apply at the Polish embassy or consulate that covers your country of residence instead.</p>

<h2>Step 1: The employer applies for the work permit</h2>
<p>Poland changed its rules on 1 June 2025. Since then:</p>
<ul>
<li>The employer applies for the work permit online through the government portal praca.gov.pl. Paper and email applications are no longer accepted.</li>
<li>The old "labour market test" (proof that no local worker was available) has been removed. Instead, local offices can restrict certain protected occupations.</li>
<li>The government fee for a work permit longer than three months is PLN 400 (since 1 December 2025). The employer pays it with the application.</li>
</ul>
<p>The permit is issued by the voivode (regional governor) where the employer is based. The official pages we checked give no fixed number of days for this decision. It depends on the office and on how complete the employer's application is, so ask the employer for the application date and any update.</p>
<p>The permit names you, the employer, the job and the period of work. Check every detail against your passport before you book a visa appointment, because the visa is issued only to the person named in the permit.</p>

<h2>Step 2: Book your visa appointment on e-Konsulat</h2>
<p>UAE residents apply at the Consular Section of the Embassy of Poland in Abu Dhabi (CI Tower, office 1502, Al Bateen Street, Khalidiyah). You need a UAE residence visa and a valid Emirates ID.</p>
<ol>
<li>Register on e-Konsulat and choose "National visa - employment".</li>
<li>Fill in the preliminary form with your details and your work permit details. They must match your documents exactly.</li>
<li>Confirm the form from your email within 48 hours.</li>
<li>When your form is approved, complete the full application within 48 hours, or the booking is cancelled.</li>
<li>If there are more applicants than appointment slots, dates are given by an electronic draw. For work visas, the draw takes place every Monday.</li>
</ol>
<p>You can apply up to six months before you plan to travel, and generally no later than 15 days before.</p>

<h2>Step 3: Documents for the Poland work visa</h2>
<ul>
<li>The printed and signed e-Konsulat application form</li>
<li>One colour photo, 3.5 x 4.5 cm, white background, taken within the last six months</li>
<li>Passport issued within the last 10 years, valid for at least three months after your planned return, with two blank pages, plus a copy of the photo page</li>
<li>UAE residence visa and Emirates ID copies</li>
<li>Health or travel medical insurance with at least EUR 30,000 cover for the whole stay, from an insurer the embassy accepts</li>
<li>Proof of funds and proof of accommodation in Poland</li>
<li>Your current employment certificate (or company registration if you are self-employed)</li>
<li>The original work permit issued by the voivode, and a copy (or, for some nationalities and jobs, a registered declaration or a seasonal work permit instead)</li>
</ul>

<h2>Step 4: How much does the visa cost and how long does it take?</h2>
<table>
<thead><tr><th>Item</th><th>Details (as of ${REVIEWED})</th></tr></thead>
<tbody>
<tr><td>Work permit fee (paid by the employer)</td><td>PLN 400 for a permit longer than 3 months</td></tr>
<tr><td>Work permit processing</td><td>No fixed official time; it depends on the voivode's office</td></tr>
<tr><td>D visa fee</td><td>AED 861, paid at the embassy in cash or by card, not refunded if refused</td></tr>
<tr><td>D visa decision</td><td>Within 15 days of applying; up to 30 days in justified cases</td></tr>
<tr><td>D visa validity</td><td>Up to one year</td></tr>
</tbody>
</table>
<p>You collect your passport in person at the embassy on the day it tells you. A visa does not guarantee entry: the Polish Border Guard makes the final decision at the border.</p>

<h2>Can an agent get you an embassy appointment?</h2>
<p>The Polish Embassy in Abu Dhabi states that it does not work with any intermediaries, that agencies cannot secure visa appointments, and that the consular fee is the only fee it charges. Anyone who promises you a guaranteed appointment date or a "fast track" at the embassy is not telling the truth.</p>
<p>Before you pay anyone for a job in Poland, ask for the employer's full company name and check that it exists. A real employer will apply for your work permit in its own name.</p>

<h2>How Efficient Group of Companies can help</h2>
<p>We cannot book embassy appointments or influence a decision, and no honest agency can. What we do for clients in Dubai:</p>
<ul>
<li>Check your work permit and documents against the embassy's list before you apply</li>
<li>Arrange insurance from an accepted insurer, translations and attestation where needed</li>
<li>Explain each step of the e-Konsulat form so your details match your documents</li>
<li>Help with your other paperwork in the UAE, such as visa cancellation when you leave</li>
</ul>
<p>See our <a href="/poland-work-permit/">Poland work permit service</a> or message us on WhatsApp for a free consultation.</p>

${faq([
  ['Can I apply for a Poland work permit myself?', 'No. A Polish employer applies for the work permit online through praca.gov.pl. Once it is issued, you apply for the national (D) work visa yourself.'],
  ['How much is the Poland work visa fee in the UAE?', `AED 861 as of ${REVIEWED}, paid at the embassy in cash or by card. It is not refunded if the visa is refused.`],
  ['How long does a Poland work visa take?', 'The embassy aims to decide within 15 days of your application, and up to 30 days in justified cases. The work permit comes before that, and no official page we checked gives a fixed time for it.'],
  ['Where do UAE residents apply for a Poland work visa?', 'At the Consular Section of the Embassy of Poland in Abu Dhabi, with an appointment booked through e-Konsulat. You need a UAE residence visa and a valid Emirates ID.'],
])}

${sourceList([
  ['https://www.gov.pl/web/uae/d-type-national-visa', 'Embassy of Poland in Abu Dhabi: D-type national visa'],
  ['https://www.gov.pl/web/uae/important-changes-in-applying-for-d-type-visa-national-visa-for-work-purpose', 'Embassy of Poland in Abu Dhabi: changes in applying for a work visa'],
  ['https://www.gov.pl/web/family/thats-a-given-labour-market-laws-will-come-into-effect-on-1-june-2025', 'Polish Ministry of Family, Labour and Social Policy: new labour laws from 1 June 2025'],
  ['https://migrant.poznan.uw.gov.pl/en/node/5024', 'Poznan Voivodeship Office: new fees from 1 December 2025'],
  ['https://www.praca.gov.pl', 'praca.gov.pl (employer applications)'],
])}
<p>Updated 23 December 2026: work permit processing time and the e-Konsulat visa type corrected.</p>`,
  },
  {
    slug: 'romania-work-permit-from-dubai-2026-new-rules',
    date: '2026-12-16T10:30:00',
    title: 'Romania Work Permit from Dubai: The New 2026 Rules, Steps and Visa',
    seoTitle: 'Romania Work Permit from Dubai: New 2026 Rules',
    description:
      'Romania replaced its work permit in 2026. How UAE residents get a D/AM1 or D/AM2 work visa now: WorkinRomania.gov.ro, the 90,000 quota and the steps.',
    focus: 'romania work permit from dubai',
    image: { url: '/images/passport-visa-stamps.jpg', alt: 'Passport pages with visa stamps', width: 1600, height: 1067 },
    html: `
<p><strong>Short answer:</strong> the old Romanian work permit (the "aviz de muncă") has been replaced. Since August 2026, a Romanian employer, or an authorised placement agency acting for it, files one "single application" for you on the government platform WorkinRomania.gov.ro. After it is approved, you apply for a D/AM1 or D/AM2 work visa in person at a Romanian embassy or consulate, and after arriving you apply for a residence permit. You cannot file the application yourself.</p>

<h2>What changed in 2026</h2>
<ul>
<li>Romania's Emergency Ordinance 32/2026, published on 27 April 2026, replaced the old system of separate work permits and visas with one digital procedure.</li>
<li>The platform WorkinRomania.gov.ro now handles employer registration and work applications. The Romanian immigration inspectorate announced its launch on 7 August 2026.</li>
<li>There are now two work visas: <strong>D/AM1</strong> and <strong>D/AM2</strong> (explained below).</li>
<li>Placement agencies must now be authorised, and the reform removed any commission or fee charged to the foreign worker by these agencies.</li>
</ul>
<p>Many websites still describe the old work permit. If a guide mentions applying to IGI for an "aviz de muncă", it is out of date.</p>

<h2>D/AM1 or D/AM2: which visa applies to you?</h2>
<table>
<thead><tr><th></th><th>D/AM1</th><th>D/AM2</th></tr></thead>
<tbody>
<tr><td>For whom</td><td>Highly qualified workers (higher education or advanced skills, for example IT specialists, engineers, managers), plus teaching, research, artistic work and professional athletes</td><td>Permanent, seasonal and cross-border workers who do not qualify for D/AM1, for example cooks, drivers, carpenters and electricians</td></tr>
<tr><td>Who files the application</td><td>The registered employer</td><td>Usually an authorised placement agency for the employer; some authorised employers can file directly</td></tr>
<tr><td>Job must be on the shortage list</td><td>No</td><td>Yes</td></tr>
<tr><td>Annual quota</td><td>No</td><td>Yes: 90,000 newly admitted workers for 2026</td></tr>
</tbody>
</table>
<p>The shortage occupations list is published on WorkinRomania.gov.ro. D/AM2 applications were paused from mid-September 2026 after a court suspended the list, and restarted on 12 November 2026. Check the platform for the current status before you commit to a job.</p>

<h2>The steps from job offer to residence permit</h2>
<ol>
<li><strong>The employer registers</strong> on WorkinRomania.gov.ro and publishes a firm job offer.</li>
<li><strong>For D/AM2,</strong> the employer signs a service contract with an authorised placement agency, and you sign a three-way placement contract with the agency and the employer.</li>
<li><strong>The single application is filed</strong> with your details, qualifications, salary, contract length, working hours, accommodation and health insurance. Your employment contract must be in Romanian and in a language you understand.</li>
<li><strong>The authorities check it:</strong> the employer, the pay and conditions, your eligibility and the quota. The decision appears on the platform.</li>
<li><strong>You apply for the visa</strong> in person at the Romanian embassy or consulate for your country of residence, with your original passport and the documents the mission asks for.</li>
<li><strong>The visa is issued</strong> with an initial validity of 90 days.</li>
<li><strong>In Romania,</strong> you apply for a residence permit for work.</li>
</ol>

<h2>Where do UAE residents apply?</h2>
<p>Romania has an embassy in Abu Dhabi and a consulate general in Dubai. The office you use depends on the emirate you live in. Visa applications are started on the Romanian Foreign Ministry's eViza portal and then submitted in person. Ask the mission for its current document list and fee before your appointment: the long-stay visa fee rose from EUR 120 to EUR 300 for applications made from 27 April 2026, according to the eViza portal, so older figures online are wrong.</p>

<h2>How can you avoid Romania job scams?</h2>
<ul>
<li>Ask for the employer's full company name and the placement agency's name, and check that the agency appears in the official register on WorkinRomania.gov.ro.</li>
<li>Remember that you do not file the application yourself. Nobody can sell you a "Romania work permit" without a real employer behind it.</li>
<li>Read your employment contract and placement contract before you sign. Both must be in a language you understand.</li>
</ul>

<h2>How Efficient Group of Companies can help</h2>
<p>We are based in Dubai and help with the UAE side of the process:</p>
<ul>
<li>Checking your documents against the Romanian mission's list before your appointment</li>
<li>Police clearance, attestation and legal translation of your certificates</li>
<li>Explaining the eViza form and the appointment</li>
<li>Your UAE paperwork when you leave, such as visa cancellation</li>
</ul>
<p>See our <a href="/romania-work-permit/">Romania work permit service</a> or message us on WhatsApp for a free consultation.</p>

${faq([
  ['Can I still get a Romanian work permit (aviz de muncă)?', 'No. Since August 2026 the old work permit is replaced by one single application that the employer, or an authorised placement agency, files on WorkinRomania.gov.ro.'],
  ['What is the difference between the D/AM1 and D/AM2 visas?', 'D/AM1 is for highly qualified workers and has no quota. D/AM2 is for other permanent, seasonal and cross-border workers, the job must be on the shortage list, and there is a quota of 90,000 places for 2026.'],
  ['Do I have to pay a placement agency in Romania?', 'No. The 2026 reform removed any commission or fee charged to the foreign worker by placement agencies.'],
  ['How long is the Romanian work visa valid?', 'The D/AM1 or D/AM2 visa is issued with an initial validity of 90 days. After you arrive, you apply for a residence permit for work in Romania.'],
])}

${sourceList([
  ['https://agerpres.ro/comunicate/2025/12/30/comunicat-de-presa---guvern--1515698', 'Government of Romania press release, 30 December 2025: quota of 90,000 for 2026'],
  ['https://eviza.mae.ro/VisaFees', 'Romanian Ministry of Foreign Affairs eViza: visa fees'],
  ['https://workinromania.gov.ro/workinro/default/vize-si-sedere?lang=en', 'WorkinRomania.gov.ro: visas and residence (official platform)'],
  ['https://assets.kpmg.com/content/dam/kpmgsites/ro/pdf/2026/tnf_oug_immigration_EN.pdf.coredownload.inline.pdf', 'KPMG Romania: Emergency Ordinance 32/2026 summary'],
  ['https://www.ey.com/en_ro/technical/tax-alerts/ey-tax-alert-30-april-2026', 'EY Romania: new rules on employing foreign nationals (April 2026)'],
  ['https://www.fragomen.com/insights/romania-new-unified-work-permit-system-and-online-system-implemented.html', 'Fragomen: Romania unified work permit system (updated November 2026)'],
  ['https://knowledge.dlapiper.com/dlapiperknowledge/globalemploymentlatestdevelopments/2026/2026-work-and-secondment-permit-quota-announced', 'DLA Piper: 2026 quota of 90,000'],
])}
<p>Updated 23 December 2026: visa fee, platform launch date and the source for the 2026 quota added.</p>`,
  },
];

const intl = { name: 'International Visa', slug: 'international-visa', path: '/category/international-visa/' };

export const newPosts: Entry[] = [...posts, ...guidePosts, ...scheduledPosts].map((p, i) => {
  const path = `/${p.date.slice(0, 4)}/${p.date.slice(5, 7)}/${p.date.slice(8, 10)}/${p.slug}/`;
  const url = `${site}${path}`;
  return {
    id: -(i + 1),
    type: 'post',
    slug: p.slug,
    path,
    url,
    title: p.title,
    date: p.date,
    modified: p.date,
    author: 'Efficient Group of Companies',
    excerpt: p.description,
    featured_image: { id: 0, url: p.image.url, path: null, alt: p.image.alt, width: p.image.width, height: p.image.height },
    categories: [p.category ?? intl],
    tags: [],
    content_html: p.html.trim(),
    word_count: p.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
    seo: {
      title: p.seoTitle,
      description: p.description,
      canonical: url,
      robots: { noindex: false, nofollow: false },
      focus_keyphrase: p.focus,
      og: { title: null, description: null, image: null },
    },
  } as unknown as Entry;
});
