// Blog review against the SEO/GEO checklist (16 December 2026). One place to see what happens to each old post.
//
// 1. Merged posts (word-for-word copies, thin posts and posts with wrong facts) are redirected to the best page on the
//    same topic: see data/redirects-blog-review.json.
// 2. UNLISTED posts stay online (old links keep working) but are hidden from search engines (noindex) and from the
//    blog, sitemap, feed and category pages. To bring one back, delete its slug here.
// 3. POST_SEO gives the posts that stay in search a title of at most 60 characters (search results cut longer
//    ones) and a description of 140 to 160 characters that says what the reader gets.
// 4. serviceFor() picks the service page a post links to in its "Need help" box.

// News copied from other publishers (Khaleej Times, Bloomberg, Reuters, WAM, The National, Gulf News) from Dec 2023
// to Mar 2024, plus two later news items. Republished news is duplicate content, and none of it is about the
// services the company sells. Every post dated before 1 April 2024 is in this group.
export const NEWS_BEFORE = '2024-04-01';
export const UNLISTED = new Set([
  // Later news stories, not about our services
  'abu-dhabi-foreign-trade-surges-35-in-h1-2025-as-uae-nears-aed-4-trillion-target',
  'uae-ministry-of-education-bans-mobile-phones-in-schools-new-regulations-inspections-and-confiscation-rules',
  // Phone launch news from 2024: off-topic and out of date
  'iphone-16-uae',
  'iphone-16-features',
  'iphone-15-pro-max',
  // Under 250 words: too thin to rank; the matching service pages answer these questions
  'how-to-check-your-absconding',
  'how-to-check-your-residency-fine-in-the-uae',
]);
export const isUnlisted = (e: { slug: string; date: string }) => e.date < NEWS_BEFORE || UNLISTED.has(e.slug);

export const POST_SEO: Record<string, { title: string; description: string }> = {
  'how-to-improve-your-pro-service-execution-margins-and-on-time-delivery': {
    title: 'How PRO Service Firms Can Improve Margins and Delivery',
    description: 'Practical ways for PRO service providers in Dubai to deliver government paperwork on time, track every job and keep clients updated while protecting margins.',
  },
  'pro-services-in-dubai-uae-business-setup-consultancy': {
    title: 'PRO Services in Dubai: In-House vs Outsourced PRO',
    description: 'What a PRO does for a Dubai company, the difference between an in-house and an outsourced PRO, and the benefits of hiring corporate PRO services in the UAE.',
  },
  'pro-services-in-the-uae-essential-corporate-support-for-business-success': {
    title: 'What Are PRO Services in the UAE? Types and Benefits',
    description: 'PRO services in the UAE explained: visas, licences, approvals and attestation, who needs a PRO, the types of PRO providers and the benefits for your business.',
  },
  'uaes-efforts-to-achieve-net-zero-by-2050-a-sustainable-future': {
    title: 'UAE Net Zero 2050: Goals, Key Pillars and Challenges',
    description: 'What Net Zero by 2050 means for the UAE: the national commitment, the key pillars of the strategy, and the challenges and opportunities ahead for business.',
  },
  'expo-city-dubai-major-developments-and-the-future-of-global-innovation': {
    title: 'Expo City Dubai: Developments and What Comes Next',
    description: 'Expo City Dubai, the legacy of Expo 2020: the vision behind the district, its key features and developments, and what comes next for business and residents.',
  },
  'uaes-national-day-celebrations-a-grand-tribute-to-unity-and-progress': {
    title: 'UAE National Day: Its Meaning and How It Is Celebrated',
    description: 'Why the UAE celebrates National Day on 2 December, how the union of the seven emirates is marked across the country, and the traditions families enjoy.',
  },
  'expert-consultation-services-in-uae-unlocking-business-growth-and-success': {
    title: 'Business Consultation Services in the UAE: 6 Types',
    description: 'Six types of business consultation in the UAE: company setup, legal, tax and VAT, accounting, HR, and marketing. What each covers and when you need it.',
  },
  'trade-license-renewal-in-uae-a-complete-guide-for-businesses': {
    title: 'Trade License Renewal in UAE: Steps and Documents',
    description: 'How to renew a trade license in the UAE: why renewal matters, the documents you need, clearing fines first, and the steps from application to the new license.',
  },
  'expert-vat-services-in-uae-your-guide-to-navigating-tax-compliance': {
    title: 'VAT Services in the UAE: A Compliance Guide',
    description: 'How VAT works in the UAE, why businesses use VAT services, what a good provider handles (registration, returns, records) and how to choose the right one.',
  },
  'document-clearing-services-in-uae-simplifying-legal-and-business-processes': {
    title: 'Document Clearing Services in the UAE Explained',
    description: 'What document clearing companies in the UAE do: visa and licence paperwork, attestation and government submissions, and why businesses use them.',
  },
  'business-village-a-hub-for-economic-growth-and-collaboration': {
    title: 'Business Village: What It Is and Its Key Benefits',
    description: 'What a business village is, its key features, examples of successful business villages, and the benefits it offers startups and small companies.',
  },
  'golden-visa-requirements-a-comprehensive-guide-to-secure-your-path-to-residency': {
    title: 'Golden Visa Requirements by Country: A Guide',
    description: 'Golden visa requirements compared: the countries that offer residency by investment, the general rules, the benefits, how to apply and the common challenges.',
  },
  'business-setup-in-the-uae-a-comprehensive-guide-to-starting-and-expanding-your-enterprise': {
    title: 'Business Setup in the UAE: Entities, Steps, Free Zones',
    description: 'Business setup in the UAE step by step: the types of company, mainland vs free zone, the steps to register, common challenges, and how to choose a free zone.',
  },
  'manpower-supply-in-the-uae-meeting-workforce-demands-with-efficiency-and-expertise': {
    title: 'Manpower Recruitment & Supply in the UAE: A Guide',
    description: 'How manpower supply works in the UAE, the industries that rely on it, the benefits of using a supplier, the common challenges and where the sector is heading.',
  },
  etisalat: {
    title: 'Etisalat (e&) in the UAE: Services, Recharge, Support',
    description: 'Etisalat (now e&) in the UAE: its history, mobile, internet and TV services, smart services, how to recharge online and how to reach customer support.',
  },
  'nol-card-recharge-online': {
    title: 'Nol Card Recharge Online: Apps, Limits, Minimums',
    description: 'Recharge a Nol card with nol Pay, rta.ae, the RTA Dubai or S’hail app (up to AED 150). AED 20 minimum at metro machines, AED 50 at ticket offices. 2026 rules.',
  },
  'dubai-world-trade-centre': {
    title: 'Dubai World Trade Centre: Venue, Features and Events',
    description: 'Dubai World Trade Centre (DWTC) explained: its history, halls and facilities, why companies hold events there, and the kinds of exhibitions it hosts each year.',
  },
  'a-comprehensive-overview-of-business-laws-in-the-uae': {
    title: 'UAE Business Laws: Company, Tax, Labour and IP',
    description: 'An overview of UAE business laws: company law, free zone rules, foreign investment, corporate tax and VAT, employment law and intellectual property.',
  },
  'the-uae-golden-visa-a-comprehensive-guide-to-long-term-residency-in-the-uae': {
    title: 'UAE Golden Visa: Eligibility, Benefits, Cost, Steps',
    description: 'The UAE Golden Visa explained: who is eligible (investors, professionals, students), the benefits of 5 or 10 year residency, how to apply and what it costs.',
  },
  'du-quick-pay-the-easiest-way-to-pay-your-bills': {
    title: 'Du Quick Pay: How to Pay Your du Bill Online',
    description: 'How to pay your du bill or recharge with Du Quick Pay: the steps, the services you can pay for, the benefits, and how to do the same in the du app.',
  },
  'etisalat-quick-pay-a-comprehensive-guide-for-convenient-bill-payments': {
    title: 'Etisalat Quick Pay: How to Pay Your Bill Online',
    description: 'How to pay an Etisalat (e&) bill or recharge with Quick Pay: the steps, the services you can pay for, the benefits and how to use Quick Pay in the app.',
  },
  'emirates-id-fines-check-in-the-uae-a-complete-guide': {
    title: 'Emirates ID Fines Check: How to Check and Pay',
    description: 'How to check Emirates ID fines in the UAE: what causes them (late renewal, residency violations), how to check online and in apps, and how to pay or avoid them.',
  },
  'a-comprehensive-guide-to-rta-fines-in-the-uae': {
    title: 'RTA Fines in the UAE: How to Check and Pay',
    description: 'How to check and pay RTA traffic fines in Dubai and the UAE: the common fines, checking online and in apps, payment options, black points and how to dispute.',
  },
  'jobs-in-dubai': {
    title: 'Top Jobs in Dubai: High-Demand Careers (2024 Guide)',
    description: 'The jobs in highest demand in Dubai in 2024: digital marketing, software, project management, finance, healthcare, real estate and more, with what each needs.',
  },
  'online-jobs-in-uae': {
    title: 'Online Jobs in the UAE: 6 Remote Work Options',
    description: 'Six kinds of online job you can do from the UAE: writing, digital marketing, virtual assistance, design and web development, tutoring, and e-commerce.',
  },
  'visit-visa-validity-check': {
    title: 'Visit Visa Validity Check: How to Check Online',
    description: 'How to check your visit visa validity online in a few steps: why it matters, the official websites to use, the details you need and what to do if it expires.',
  },
  'how-to-check-nol-card-balance-a-step-by-step-guide': {
    title: 'Nol Card Balance Check: 4 Ways in Dubai (2026)',
    description: 'Check your Nol card balance with the Nol tag ID on rta.ae or the RTA Dubai app, with nol Pay on an NFC phone, or at a metro ticket machine. 2026 top-up rules.',
  },
  'how-to-check-visa-status': {
    title: 'How to Check UAE Visa Status: GDRFA, ICP and Amer',
    description: 'How to check your UAE visa status online: the GDRFA Dubai and ICP websites and apps, Amer centres in Dubai, and who to contact if the status is not shown.',
  },
  'how-to-check-du-balance': {
    title: 'du Balance Check Code *135#: All Ways (2026)',
    description: 'Check your du balance free with *135#, by calling 135, or in the du app and My Account. Prepaid credit, data and postpaid bills, plus how to recharge or pay.',
  },
  'how-to-check-etisalat-balance-a-step-by-step-guide': {
    title: 'Etisalat (e&) Balance Check Code *121# (2026)',
    description: 'Check your Etisalat by e& prepaid balance with *121# or by calling 121. Postpaid bills and usage are in the e& UAE app and Self-Care. Recharge and pay options.',
  },
  'bls-international-visa-passport-services-premium-lounge-a-complete-guide': {
    title: 'BLS Premium Lounge UAE: What Changed in 2026',
    description: 'BLS no longer takes Indian passport or visa applications in the UAE: Al Hind runs 16 centres since July 2026, no premium fee. BLS keeps a Spain visa lounge.',
  },
  'visa-free-countries-for-uae-residents': {
    title: 'Visa-Free Countries for UAE Residents',
    description: 'Countries UAE residents can visit without a visa or with a visa on arrival, popular destinations, and what to check before you travel on a UAE residence visa.',
  },
};

// The service page each post's "Need help" box links to (first match wins). Posts on general topics get none.
const SERVICES: [RegExp, { href: string; name: string }][] = [
  [/golden visa/i, { href: '/golden-visa/', name: 'Golden Visa' }],
  [/manpower/i, { href: '/manpower-supplier-in-uae/', name: 'Manpower Recruitment & Supply' }],
  [/\bjobs?\b/i, { href: '/recruitment-services/', name: 'Recruitment Services' }],
  [/\bPRO\b|pro service/i, { href: '/company-pro-services/', name: 'Company PRO Services' }],
  [/trade licen[cs]e/i, { href: '/trade-license-renewal/', name: 'Trade License Renewal' }],
  [/\bVAT\b/i, { href: '/vat-services/', name: 'VAT Services' }],
  [/document clearing/i, { href: '/documents-clearing-services/', name: 'Documents Clearing Services' }],
  [/business setup|business laws|business village|consultation/i, { href: '/business-setup/', name: 'Business Setup in UAE' }],
  [/RTA fines|traffic fines/i, { href: '/fine-reduce-services/', name: 'Fine Reduction Services' }],
  [/absconding/i, { href: '/absconding-removal-services/', name: 'Absconding Removal Services' }],
  [/visa|emirates id|residen|BLS/i, { href: '/uae-visa-services/', name: 'UAE Visa Services' }],
];
export const serviceFor = (title: string) => SERVICES.find(([rx]) => rx.test(title))?.[1] ?? null;
