// Content for service pages that were empty on the old WordPress site (or showed another page's article).
// Written in December 2026 from official UAE sources (u.ae, ICP, GDRFA Dubai, MOHRE, Dubai Land Department)
// and kept general on purpose: fees, thresholds and processing times change, so pages point to a consultant for those.

type Section = { h: string; p?: string; list?: string[]; note?: string };
type Page = { lead: string; sections: Section[]; noNote?: boolean };

export const REVIEWED = 'December 2026';

const DOCS_RESIDENT = ['Passport copy (valid for at least six months)', 'Passport-size photo with a white background', 'Current visa or entry stamp copy, if you are inside the UAE'];

const workPermit = (country: string, note = '', guide = ''): Page => ({
  lead: `A ${country} work permit lets you live and work legally in ${country} for the employer named in your contract. Efficient Group of Companies helps applicants in the UAE prepare the documents and the visa application correctly the first time.`,
  sections: [
    {
      h: `How the ${country} work permit process works`,
      list: [
        `An employer in ${country} offers you a job and applies for your work authorisation with the local authorities.`,
        `Once it is approved, you apply for a long-stay work visa at the embassy or visa centre that serves UAE residents.`,
        `After you arrive, you register your address and collect your residence permit.`,
      ],
      note: note || undefined,
    },
    {
      h: 'Documents usually requested',
      list: ['Passport valid for the full contract period', 'Signed job offer or employment contract', 'Education and experience certificates, attested where required', 'Police clearance certificate', 'Passport-size photos and medical insurance', 'UAE residence visa and Emirates ID copies, if you apply from the UAE'],
    },
    {
      h: 'How we help',
      p: `We check your documents, arrange attestation and translation where needed, explain the application forms and guide you through booking your own appointment. The decision on every application is made by the authorities of ${country}.`,
    },
    ...(guide ? [{ h: `${country} work permit guide for UAE residents`, p: `Read our step-by-step guide, with fees, processing times and official sources: <a href="${guide}">${country} work permit from Dubai</a>.` }] : []),
  ],
});

export const pageContent: Record<string, Page> = {
  '/about/': {
    lead: 'Efficient Group of Companies is a Dubai-based consultancy that has helped people and businesses with work permits, visas, manpower and company paperwork since 2010.',
    noNote: true,
    sections: [
      {
        h: 'Who we are',
        p: 'From our office in Al Qusais, Dubai, our consultants handle the applications and government paperwork involved in working abroad, hiring staff and running a company in the UAE. We tell you the documents, cost and steps before you start, and we follow your case until it is finished.',
      },
      {
        h: 'What we do',
        list: [
          '<a href="/services/#europe-work-permits">Europe work permits</a> for Poland, Romania, Hungary, Malta, Croatia, Bulgaria, Serbia and Lithuania',
          '<a href="/uk-work-permit/">UK</a> and <a href="/canada-work-permit/">Canada</a> work permits',
          '<a href="/services/#international-visas">Visas for Europe and countries worldwide</a>, including the <a href="/schengen-visa/">Schengen visa</a>, UK, USA and Canada',
          '<a href="/manpower-supplier-in-uae/">Manpower Recruitment & Supply</a> for construction, maintenance, cleaning and other projects in the UAE',
          '<a href="/recruitment-services/">Recruitment</a> of skilled and general staff',
          '<a href="/business-setup/">Business setup</a>, <a href="/company-pro-services/">PRO services</a> and <a href="/services/#uae-visas">UAE visas</a>',
        ],
      },
      {
        h: 'How we work',
        list: ['A free first consultation to understand your case', 'A clear list of documents and the cost before you pay', 'Applications prepared, checked and submitted for you', 'Regular updates until the result is in your hands'],
      },
      {
        h: 'Why clients choose us',
        list: ['Serving clients in the UAE since 2010', 'One team for work permits, visas, manpower and company services', 'Honest advice: if your case is unlikely to succeed, we tell you before you spend money', 'An office in Dubai that you can visit, open 09:00 AM to 06:00 PM'],
      },
    ],
  },
  '/partners/': {
    lead: 'Efficient Group of Companies works with partner companies in the UAE, so that clients can be served by one team from start to finish.',
    noNote: true,
    sections: [{ h: 'Our partner companies', list: ['Efficient Documents Clearing Services LLC', 'Diamond Expert Technical Services LLC', 'Supreme Expert Technical Services LLC'] }],
  },
  '/golden-visa/': {
    lead: 'The UAE Golden Visa is a long-term residence visa, valid for 5 or 10 years and renewable, that lets you live, work and study in the UAE without a sponsor.',
    sections: [
      {
        h: 'Who can apply for a Golden Visa',
        list: [
          'Investors in public investments or in a UAE company',
          'Real estate investors who own property that meets the required value',
          'Entrepreneurs with an approved project',
          'People with exceptional talent, scientists and specialised professionals such as doctors and engineers',
          'Outstanding students and graduates',
          'Humanitarian pioneers and frontline heroes',
        ],
      },
      {
        h: 'Main benefits',
        list: ['No sponsor or employer is needed', 'A six-month, multiple-entry visa to enter the UAE and complete the residence procedures', 'You can sponsor your spouse and children', 'The visa is renewable as long as you still meet the conditions'],
      },
      {
        h: 'Documents usually requested',
        list: [...DOCS_RESIDENT, 'Proof for your category, for example a title deed, investment certificate, salary certificate or degree', 'Health insurance'],
      },
    ],
  },
  '/green-visa/': {
    lead: 'The UAE Green Visa is a five-year residence visa that lets you sponsor yourself, so you do not need an employer or a UAE national as sponsor.',
    sections: [
      {
        h: 'Who can apply for a Green Visa',
        list: [
          'Skilled employees with a valid employment contract, a bachelor’s degree or equivalent and a salary of at least AED 15,000 a month',
          'Freelancers and self-employed people with a freelance or self-employment permit from the Ministry of Human Resources and Emiratisation (MOHRE) and proof of income or financial solvency',
          'Investors and partners in a commercial activity in the UAE',
        ],
      },
      {
        h: 'Main benefits',
        list: ['Five years of residence, renewable for the same term', 'You can sponsor your family members', 'A longer grace period to stay in the UAE after the visa expires or is cancelled'],
      },
      { h: 'Documents usually requested', list: [...DOCS_RESIDENT, 'Attested degree certificate', 'Employment contract and salary proof, or your freelance permit and bank statements'] },
    ],
  },
  // The old page promised a "guaranteed" visa in 10 to 15 days: no agency can guarantee a government decision or time.
  '/2-year-residency-visa/': {
    lead: 'A 2-year residency visa is the standard UAE residence visa for people who work for a company or own a share in one. It is linked to an employer or to your own company, and you renew it while that link continues.',
    sections: [
      {
        h: 'Which route fits you',
        list: [
          'Employment visa: a UAE employer sponsors you after you accept a job offer',
          'Partner or investor visa: you set up a company, or join one as a partner, and the company sponsors your residence',
          'Family visa: once you hold a residence visa and meet the salary rules, you can sponsor your spouse, children and in some cases parents',
          'Longer options: the 5-year Green Visa and the 10-year Golden Visa, for people who meet their conditions',
        ],
      },
      {
        h: 'Steps to get a 2-year residency visa',
        list: [
          'Work permit or company approval (MOHRE for mainland companies, or the free zone authority)',
          'Entry permit, or change of status if you are already in the UAE',
          'Medical fitness test',
          'Emirates ID application and biometrics',
          'Residence visa issued',
        ],
      },
      { h: 'Documents usually requested', list: [...DOCS_RESIDENT, 'Job offer or labour contract, or the trade licence and share documents of your company', 'Attested education certificate for skilled positions'] },
      {
        h: 'How long it takes',
        p: 'The time depends on the authority, your nationality, the medical test and whether you apply from inside or outside the UAE. We tell you the expected time and the full cost before you start. Nobody can guarantee a visa or a processing time, because the decision is made by the government.',
      },
      { h: 'How we help', p: 'We compare the routes for your situation, prepare and submit each application, and follow up until your Emirates ID and residence visa are issued.' },
    ],
  },
  '/employment-visa/': {
    lead: 'An employment visa is the residence visa your employer sponsors so that you can work legally in the UAE. In the private sector it is commonly issued for two years and renewed with your contract.',
    sections: [
      {
        h: 'Steps to get an employment visa',
        list: [
          'Job offer signed by the employer and the employee',
          'Work permit approval from the Ministry of Human Resources and Emiratisation (MOHRE) for mainland companies, or from the free zone authority',
          'Entry permit, or change of status if you are already in the UAE',
          'Medical fitness test',
          'Emirates ID application and biometrics',
          'Residence visa issued and the labour contract registered',
        ],
      },
      { h: 'Documents usually requested', list: [...DOCS_RESIDENT, 'Attested education certificate for skilled positions', 'Company trade licence and establishment card copies'] },
      { h: 'How we help employers and employees', p: 'We prepare and submit each application, follow up with the authority and tell you what is needed at every step, so the visa is completed without repeated visits.' },
    ],
  },
  '/freelance-visa/': {
    lead: 'A freelance visa lets you live in the UAE and work for yourself with several clients, without being tied to one employer.',
    sections: [
      {
        h: 'Two common routes',
        list: [
          'A freelance permit from a free zone, with a residence visa sponsored by that free zone',
          'The five-year Green Visa for freelancers and self-employed people, which needs a freelance or self-employment permit from MOHRE, a bachelor’s degree or specialised diploma, and proof of income or financial solvency',
        ],
      },
      { h: 'Documents usually requested', list: [...DOCS_RESIDENT, 'CV and portfolio or proof of experience', 'Attested degree or diploma', 'Bank statements'] },
      { h: 'How we help', p: 'We compare the routes for your profession and budget, apply for the permit and complete the entry permit, medical test, Emirates ID and residence visa.' },
    ],
  },
  '/partner-invester-visa/': {
    lead: 'A partner or investor visa is the residence visa for people who own, or hold shares in, a company licensed in the UAE.',
    sections: [
      {
        h: 'Options for company owners',
        list: [
          'Standard investor or partner visa linked to your trade licence, typically valid for two years and renewable while the company is active',
          'Five-year Green Visa for investors and partners who meet the investment conditions',
          'Ten-year Golden Visa for an investment of AED 2 million or more',
        ],
      },
      { h: 'Documents usually requested', list: [...DOCS_RESIDENT, 'Trade licence copy', 'Memorandum of association or partnership contract showing your shares', 'Establishment card of the company'] },
      { h: 'How we help', p: 'We open the company immigration file, apply for your entry permit or status change, and complete the medical test, Emirates ID and visa stamping. We can also set up the company itself.' },
    ],
  },
  '/property-owner-visa/': {
    lead: 'If you own property in the UAE you may qualify for a residence visa as a property investor, without an employer as sponsor.',
    sections: [
      {
        h: 'Options for property owners',
        list: [
          'Two-year property investor visa in Dubai, applied for through the Dubai Land Department and issued by GDRFA Dubai',
          'Ten-year Golden Visa for property worth AED 2 million or more',
        ],
        note: 'Dubai eased the conditions of the two-year visa in 2026, and other emirates apply their own rules. We check which option your property qualifies for before you apply.',
      },
      { h: 'Documents usually requested', list: [...DOCS_RESIDENT, 'Title deed', 'Health insurance', 'Certificate of good conduct, where the authority asks for it', 'Bank letter if the property is mortgaged'] },
      { h: 'Can I sponsor my family?', p: 'Yes. Property investor visa holders can sponsor their spouse and children.' },
    ],
  },
  '/family-dependents-visa/': {
    lead: 'UAE residents, both employees and employers, can sponsor a residence visa for their family if they hold a valid residence visa and meet the salary condition.',
    sections: [
      {
        h: 'Main conditions',
        list: [
          'A minimum salary of AED 4,000 a month, or AED 3,000 plus accommodation',
          'A valid residence visa for the sponsor; the family’s visas are linked to it',
          'A medical fitness test for family members aged 18 and above',
          'Sponsoring parents has separate, higher conditions set by each emirate',
        ],
      },
      { h: 'Documents usually requested', list: ['Passport copies and photos of the family members', 'Attested marriage certificate', 'Attested birth certificates for children', 'Sponsor’s salary certificate or labour contract', 'Registered tenancy contract (Ejari)', 'Sponsor’s Emirates ID and visa copies'] },
      { h: 'How we help', p: 'We open the sponsorship file, apply for the entry permits or status change, and complete the medical test, Emirates ID and residence visa for each family member.' },
    ],
  },
  '/housemaid-visa/': {
    lead: 'A housemaid (domestic worker) visa lets a UAE resident sponsor a person to work in their home, such as a maid, nanny, cook or family driver.',
    sections: [
      {
        h: 'How it works',
        p: 'Domestic worker recruitment and visas are regulated by the Ministry of Human Resources and Emiratisation (MOHRE) and go through its authorised Domestic Worker Service Centres, previously known as Tadbeer.',
        list: ['Open a sponsor file', 'Sign the approved employment contract', 'Entry permit, or change of status if the worker is in the UAE', 'Medical fitness test and insurance', 'Emirates ID and residence visa'],
      },
      { h: 'What the sponsor needs', list: ['Valid UAE residence visa and Emirates ID', 'Proof of income that meets the current requirement', 'Registered tenancy contract (Ejari) showing suitable accommodation', 'Passport copy and photo of the worker'] },
    ],
  },
  '/jobseeker-visa/': {
    lead: 'The jobseeker visit visa lets skilled professionals enter the UAE to look for work without a sponsor or host. You choose a validity of 60, 90 or 120 days.',
    sections: [
      { h: 'Who can apply', p: 'Applicants must meet the education and skills criteria set by the authorities. The minimum education level is a bachelor’s degree or equivalent.' },
      { h: 'Documents usually requested', list: ['Passport copy (valid for at least six months)', 'Recent colour photo', 'Attested degree certificate'] },
      { h: 'Good to know', list: ['It is a visit visa, so you cannot start work on it', 'When you receive a job offer, your employer applies for your work permit and residence visa', 'The visa does not guarantee employment'] },
    ],
  },
  '/tourist-visa/': {
    lead: 'A UAE tourist visa lets you visit Dubai and the other emirates for leisure or to see family and friends. Whether you need one in advance depends on your nationality.',
    sections: [
      {
        h: 'Types of tourist visa',
        list: ['Short-stay tourist visas, commonly issued for 30 or 60 days', 'Five-year multiple-entry tourist visa for frequent visitors, which needs no sponsor'],
      },
      { h: 'Documents usually requested', list: ['Passport copy (valid for at least six months)', 'Passport-size photo with a white background', 'Return ticket and hotel booking or host details, where requested'] },
      { h: 'How we help', p: 'Tell us your nationality and travel dates. We confirm which visa fits, submit the application and send the visa to you by email or WhatsApp.' },
    ],
  },
  '/multiple-visa/': {
    lead: 'The five-year multiple-entry tourist visa lets you enter the UAE as many times as you like for five years, on your own sponsorship. It is open to all nationalities.',
    sections: [
      {
        h: 'Main conditions',
        list: [
          'A bank balance of USD 4,000 or the equivalent during the last six months',
          'Valid health insurance',
          'You can stay up to 90 days on each visit, and the stay can be extended for a further 90 days',
          'The total stay must not exceed 180 days in a year',
        ],
      },
      { h: 'Documents usually requested', list: ['Passport copy (valid for at least six months)', 'Recent colour photo', 'Six-month bank statement', 'Health insurance', 'Ticket and proof of accommodation'] },
    ],
  },
  '/saudi-multiple-entry-visa/': {
    lead: 'UAE residents can apply online for a Saudi Arabia eVisa for tourism, family visits and Umrah. The multiple-entry visa is valid for one year, with stays of up to 90 days.',
    sections: [
      { h: 'Who can apply', list: ['Expatriates with a valid UAE or other GCC residence visa, regardless of profession', 'The residence visa should be valid for at least three months', 'Umrah is allowed on this visa outside the Hajj season'] },
      { h: 'Documents usually requested', list: ['Passport copy (valid for at least six months)', 'UAE residence visa and Emirates ID copies', 'Passport-size photo with a white background'] },
      { h: 'How we help', p: 'We check your documents, complete the online application with the mandatory insurance and send you the approved eVisa.' },
    ],
  },
  '/tunisia-visa/': {
    lead: 'Planning a trip to Tunisia from the UAE? Whether you need a visa depends on your nationality. Some passport holders enter visa-free, and others must apply before travelling.',
    sections: [
      { h: 'Documents usually requested', list: ['Passport valid for at least six months', 'UAE residence visa copy', 'Passport-size photos with a white background', 'Bank statement for the last three months', 'Flight and hotel bookings', 'No-objection letter from your employer or sponsor'] },
      { h: 'How we help', p: 'We confirm the requirement for your nationality, prepare the application and submit it for you.' },
    ],
  },
  '/amer-services/': {
    lead: 'Amer centres are the authorised service channel of the General Directorate of Residency and Foreigners Affairs (GDRFA) in Dubai. They handle entry permits and residence visas for Dubai.',
    sections: [
      {
        h: 'Amer services we assist with',
        list: ['Entry permits and visit visas', 'New residence visas and renewals', 'Family and dependant visas', 'Change of status inside the UAE', 'Visa cancellation', 'Visit visa extension', 'Updating passport or personal details on a visa'],
      },
      { h: 'Amer or Tasheel?', p: 'Amer deals with immigration and residency through GDRFA Dubai. <a href="/tasheel-services/">Tasheel</a> deals with work permits and labour contracts through MOHRE. Most employment visas need both, in the right order.' },
    ],
  },
  '/tasheel-services/': {
    lead: 'Tasheel centres are service centres accredited by the Ministry of Human Resources and Emiratisation (MOHRE). They handle employment paperwork for private-sector companies and their staff.',
    sections: [
      {
        h: 'Tasheel services we assist with',
        list: ['New work permits and renewals', 'Labour contract registration and amendment', 'Work permit cancellation', 'Establishment card and company labour file updates', 'Requests about absence-from-work (absconding) complaints', 'Payment of MOHRE fees and fines'],
      },
      { h: 'Tasheel or Amer?', p: 'Tasheel deals with labour matters through MOHRE. <a href="/amer-services/">Amer</a> deals with entry permits and residence visas through GDRFA Dubai.' },
    ],
  },
  '/tadbeer-services/': {
    lead: 'Tadbeer is the name long used for the centres authorised by the Ministry of Human Resources and Emiratisation (MOHRE) to recruit domestic workers and process their visas. They are now called Domestic Worker Service Centres.',
    sections: [
      { h: 'Services we assist with', list: ['Hiring a maid, nanny, cook or family driver', 'New domestic worker visas, renewals and cancellations', 'Employment contracts in the approved format', 'Medical fitness test and Emirates ID', 'Transfer of a domestic worker to a new sponsor'] },
      { h: 'Related service', p: 'See our <a href="/housemaid-visa/">Housemaid Visa</a> page for the steps and what the sponsor needs.' },
    ],
  },
  '/labour-services/': {
    lead: 'Labour services cover the transactions that companies and employees complete with the Ministry of Human Resources and Emiratisation (MOHRE).',
    sections: [
      { h: 'Labour services we assist with', list: ['Job offers and labour contracts', 'New work permits, renewals and cancellations', 'Contract amendments, such as salary or job title', 'Company establishment card and labour file', 'Absence-from-work (absconding) complaints and their cancellation', 'MOHRE fees and fines'] },
      { h: 'Who it is for', p: 'Employers who want their staff paperwork kept in order, and employees who need a contract, permit or cancellation processed correctly.' },
    ],
  },
  '/uae-immigration-services/': {
    lead: 'Immigration services cover entry permits, residence visas and Emirates ID. In Dubai they are handled by GDRFA, and in the other emirates by the Federal Authority for Identity, Citizenship, Customs and Port Security (ICP).',
    sections: [
      { h: 'Immigration services we assist with', list: ['Entry permits and visit visas', 'New residence visas, renewals and cancellations', 'Change of status without leaving the UAE', 'Emirates ID applications and renewals', 'Family sponsorship', 'Overstay fines and requests to reduce them', 'Company immigration establishment card'] },
      { h: 'How we help', p: 'We tell you which authority handles your case, prepare the application and follow it up until the visa or permit is issued.' },
    ],
  },
  '/dubai-economic-dept-services/': {
    lead: 'The Dubai Economic Department, widely known as DED and now part of the Dubai Department of Economy and Tourism (DET), licenses mainland companies in Dubai.',
    sections: [
      { h: 'DED services we assist with', list: ['Trade name reservation', 'Initial approval', 'New trade licence', '<a href="/trade-license-renewal/">Trade licence renewal</a>', '<a href="/amendment-of-trade-license/">Licence amendment</a>: activities, partners, name or address', '<a href="/freeze-your-license/">Freezing a licence</a>', '<a href="/trade-license-liquidation-cancellation/">Licence cancellation and liquidation</a>'] },
      { h: 'How we help', p: 'We prepare the documents, obtain approvals from other departments where the activity needs them, and submit the transaction for you.' },
    ],
  },
  '/amendment-of-trade-license/': {
    lead: 'A trade licence amendment updates the details on your licence when your business changes. Operating with details that no longer match the licence can lead to fines.',
    sections: [
      { h: 'What you can amend', list: ['Trade name', 'Business activities: add, remove or change', 'Partners and shareholding', 'Legal form of the company', 'Manager', 'Business address'] },
      { h: 'Documents usually requested', list: ['Current trade licence copy', 'Passport copies of the partners', 'Amended memorandum of association, notarised where required', 'Registered tenancy contract (Ejari) for an address change', 'Approvals from other authorities for regulated activities'] },
      { h: 'How we help', p: 'We confirm which approvals your amendment needs, prepare the paperwork and submit it to the licensing authority.' },
    ],
  },
  '/medical-and-id-typing/': {
    lead: 'Every UAE residence visa needs a medical fitness test and an Emirates ID. We type and submit both applications accurately, so your visa is not delayed by a mistake on a form.',
    sections: [
      { h: 'What we do', list: ['Medical fitness test application for new visas and renewals', 'Emirates ID application: new, renewal or replacement', 'Booking and guidance for the biometrics appointment', 'Corrections to personal details'] },
      { h: 'Documents usually requested', list: ['Passport copy', 'Entry permit or current residence visa copy', 'Passport-size photo with a white background', 'Previous Emirates ID copy for renewals'] },
    ],
  },
  '/occupational-health-card/': {
    lead: 'An occupational health card confirms that a worker is medically fit for a job that involves food handling or close contact with the public. In Dubai it is required for staff in activities regulated by Dubai Municipality.',
    sections: [
      { h: 'Who usually needs one', list: ['Staff of restaurants, cafeterias, bakeries and food trading businesses', 'Salon and beauty centre staff', 'Fitness centre and nursery staff'] },
      { h: 'Documents usually requested', list: ['Passport and residence visa copies', 'Emirates ID copy', 'Passport-size photo', 'Company trade licence copy'] },
      { h: 'How we help', p: 'We submit the application, book the medical screening and remind you before the card is due for renewal.' },
    ],
  },
  '/fine-reduce-services/': {
    lead: 'Fines for an expired visa, a late Emirates ID renewal or a labour violation can grow quickly. In some cases the authority accepts a request to reduce or waive the fine, or to pay in instalments.',
    sections: [
      { h: 'Fines we assist with', list: ['Overstay and visa fines', 'Emirates ID late-renewal fines', 'MOHRE (labour) fines on companies', 'Trade licence late-renewal fines'] },
      { h: 'How it works', list: ['We review your case and the amount due', 'We prepare the request with supporting documents and submit it to the authority', 'We follow up and tell you the decision'] },
      { h: 'Important', p: 'The decision is made by the authority, and a reduction cannot be guaranteed. We tell you honestly whether your case has grounds before you pay for the service.' },
    ],
  },
  '/absconding-removal-services/': {
    lead: 'An absconding report, officially an absence-from-work complaint, can lead to the cancellation of a work permit and stop a worker from getting a new one. Either the employer or the worker can ask MOHRE to cancel it.',
    sections: [
      { h: 'How cancellation works', list: ['An application to cancel the complaint is submitted to the Ministry of Human Resources and Emiratisation (MOHRE)', 'MOHRE reviews the application and the supporting evidence', 'The applicant is notified of the result'] },
      { h: 'How we help', p: 'We review the case, prepare the application and documents, and follow up with MOHRE. Domestic worker cases follow a separate procedure, which we also handle.' },
      { h: 'Important', p: 'MOHRE makes the decision, so the result cannot be guaranteed.' },
    ],
  },
  '/company-pro-services/': {
    lead: 'A PRO (public relations officer) handles a company’s government paperwork. Our PRO service gives you that support without hiring a full-time employee.',
    sections: [
      { h: 'What our PRO service covers', list: ['Trade licence renewal and amendments', 'Employee visas: new, renewal and cancellation', 'Work permits and labour contracts', 'Establishment card and immigration file', 'Emirates ID and medical typing', 'Ejari and other municipality approvals', 'Document attestation and legal translation'] },
      { h: 'Why companies use it', list: ['One point of contact for every government department', 'Renewal dates tracked, so fines are avoided', 'No need to send staff to service centres'] },
    ],
  },
  '/documents-clearing-services/': {
    lead: 'Document clearing means preparing, typing and submitting your paperwork to UAE government departments and collecting the result for you.',
    sections: [
      { h: 'What we clear', list: ['Immigration: entry permits, residence visas and cancellations', 'Labour: work permits and contracts', 'Dubai Economic Department: trade licences', 'Emirates ID and medical typing', 'Ejari and municipality approvals', 'Attestation and legal translation'] },
      { h: 'How it works', list: ['You send us your documents by WhatsApp or bring them to the office', 'We check them and tell you if anything is missing', 'We type and submit the application', 'We follow up and hand over the approved document'] },
    ],
  },
  '/consultation-services/': {
    lead: 'Not sure which licence, visa or company structure fits your plans? A consultation with our team gives you a clear answer before you spend money.',
    sections: [
      { h: 'What we advise on', list: ['Mainland or free zone, and which licence type', 'Business activities and the approvals they need', 'Visa options for owners, staff and family', 'Estimated cost and steps for your case', 'Keeping your company compliant: renewals, labour and immigration files'] },
      { h: 'How it works', p: 'Call, WhatsApp or visit our office. The consultation is free, and you decide afterwards whether you want us to handle the work.' },
    ],
  },
  '/local-sponsership-arrange/': {
    lead: 'Most mainland business activities in the UAE can now be fully owned by foreign investors. Some activities and company types still need a UAE national as partner or as local service agent.',
    sections: [
      { h: 'When you may need a local sponsor or agent', list: ['Activities that remain restricted to UAE national ownership or participation', 'Professional licences and branches that need a local service agent', 'Cases where a UAE national partner helps with a specific approval'] },
      { h: 'How we help', list: ['We check whether your activity needs a sponsor at all', 'We introduce a suitable UAE national sponsor or service agent', 'We prepare a clear written agreement that protects your ownership and management rights', 'We complete the licence with the arrangement in place'] },
    ],
  },
  '/poland-work-permit/': workPermit('Poland', '', '/2026/12/16/poland-work-permit-from-dubai-requirements-processing-time/'),
  '/romania-work-permit/': workPermit('Romania', '', '/2026/12/16/romania-work-permit-from-dubai-2026-new-rules/'),
  '/hungary-work-permit/': workPermit('Hungary'),
  '/bulgaria-work-permit/': workPermit('Bulgaria'),
  '/crotia-work-permit/': workPermit('Croatia'),
  '/lithunia-work-permit/': workPermit('Lithuania'),
  '/malta-work-permit/': workPermit('Malta'),
  '/serbia-work-permit/': workPermit('Serbia', 'Serbia is not a member of the European Union, so a Serbian permit does not give the right to work in EU countries.'),
  // Written 19 Dec 2026 from GOV.UK (gov.uk/skilled-worker-visa and the Home Office sponsor guidance).
  '/uk-work-permit/': {
    lead: 'A UK work permit for a job with a UK employer is the Skilled Worker visa. It lets you come to the UK to do an eligible job for an employer approved by the Home Office. Efficient Group of Companies helps applicants in the UAE check their job offer and prepare a complete application.',
    sections: [
      {
        h: 'Who can apply for a UK Skilled Worker visa?',
        list: [
          'Your employer is a UK employer approved by the Home Office (a licensed sponsor). You can check the employer on the register of licensed sponsors on GOV.UK.',
          'You have a certificate of sponsorship (CoS) from that employer with the details of the job. It is an electronic record with a reference number, not a paper document.',
          'The job is on the list of eligible occupations.',
          'You will be paid at least the minimum salary for the job. The amount depends on the type of work and the date your CoS was issued.',
          'You can speak, read, write and understand English, and you can usually prove it.',
        ],
      },
      {
        h: 'How do I apply from the UAE?',
        list: [
          'Your employer assigns you a certificate of sponsorship and gives you its reference number.',
          'You apply online on GOV.UK. You can apply up to 3 months before the start date on your CoS, and you must apply within 3 months of getting the CoS.',
          'You prove your identity and provide your documents. You may need an appointment at a visa application centre for this.',
          'When you apply from outside the UK, you usually get a decision within 3 weeks.',
        ],
      },
      {
        h: 'What does the visa allow?',
        list: [
          'You can stay for up to 5 years before you need to extend, and you can extend as long as you still meet the requirements.',
          'Your partner and children can apply to join you as dependants if they meet the eligibility requirements.',
          'After 5 years you may be able to apply to settle in the UK.',
        ],
      },
      {
        h: 'Who pays for the certificate of sponsorship?',
        p: 'The employer. Under the Home Office sponsor rules, an employer may not pass the cost of a certificate of sponsorship (assigned on or after 31 December 2024) or of its sponsor licence on to the worker. If anyone asks you to pay for a CoS or a UK job offer, treat it as a warning sign.',
      },
      {
        h: 'Documents usually requested',
        list: ['Passport valid for your stay', 'Certificate of sponsorship reference number', 'Proof of your English language ability', 'Education and experience certificates, attested where required', 'UAE residence visa and Emirates ID copies, if you apply from the UAE'],
      },
      {
        h: 'How we help',
        p: 'We check that your employer is on the register of licensed sponsors, review your job offer and documents, arrange attestation and translation where needed, and help you prepare your online application. We are not a UK sponsor and do not issue certificates of sponsorship. Every application is decided by UK Visas and Immigration. For visits rather than work, see our <a href="/united-kingdom-visa/">UK visit visa</a> service.',
      },
    ],
  },
  // Written 19 Dec 2026 from canada.ca (IRCC: apply from outside Canada, forms and documents, Employer Portal) and ESDC.
  '/canada-work-permit/': {
    lead: 'A Canada work permit lets you work in Canada for the employer, job and period it names. With a job offer you usually need an employer-specific work permit, and your employer must complete their part before you apply. Efficient Group of Companies helps applicants in the UAE check their offer and prepare the application.',
    sections: [
      {
        h: 'What must my employer do first?',
        list: [
          'If the job needs a Labour Market Impact Assessment (LMIA), the employer applies to Employment and Social Development Canada (ESDC) and pays the CAD 1,000 processing fee. You then receive a copy of the positive LMIA and its number.',
          'If the job is LMIA-exempt, the employer submits an offer of employment in the IRCC Employer Portal and pays the CAD 230 employer compliance fee before you apply. You then receive an offer of employment number.',
        ],
      },
      {
        h: 'How do I apply from the UAE?',
        list: [
          'Answer the questionnaire on canada.ca to get your personal document checklist.',
          'Sign in to (or create) your IRCC secure account.',
          'Upload the forms and documents on your checklist.',
          'Pay the fees by credit or debit card and submit the complete application. An incomplete application may be refused.',
          'If you need to give biometrics, wait for your biometrics instruction letter and book an appointment as soon as you can.',
        ],
      },
      {
        h: 'How much does a Canada work permit cost?',
        p: 'IRCC fees as of December 2026, in Canadian dollars:',
        list: ['Work permit processing: CAD 155 (all applicants)', 'Biometrics: CAD 85 per person, or up to CAD 170 for a family applying together', 'Open work permit holder fee: CAD 100 (open work permits only)', 'Paid by the employer, not by you: LMIA processing CAD 1,000, or the employer compliance fee CAD 230'],
      },
      {
        h: 'Documents usually requested',
        list: [
          'Application for Work Permit Made Outside of Canada (IMM 1295)',
          'Your resume',
          'A copy of the positive LMIA and its number, or the offer of employment number for an LMIA-exempt job',
          'Your employment contract and job offer letter',
          'A Quebec Acceptance Certificate (CAQ), if you will work in Quebec for more than 30 days',
          'Passport, and the other documents on your personal checklist',
        ],
      },
      {
        h: 'How we help',
        p: 'We review your job offer and the LMIA or offer of employment number, check your documents against your IRCC checklist, arrange attestation and translation where needed, and help you prepare your online application. We are not a Canadian employer or recruiter. Every application is decided by Immigration, Refugees and Citizenship Canada (IRCC). The LMIA and compliance fees are the employer\'s costs, so if anyone asks you to pay for an LMIA or a job offer, treat it as a warning sign. For visits rather than work, see our <a href="/canada-visa/">Canada visa</a> service.',
      },
    ],
  },
};

export function pageContentHtml(path: string): string | null {
  const c = pageContent[path];
  if (!c) return null;
  const list = (items?: string[]) => (items ? `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>` : '');
  return (
    `<p>${c.lead}</p>` +
    c.sections.map((s) => `<h2>${s.h}</h2>${s.p ? `<p>${s.p}</p>` : ''}${list(s.list)}${s.note ? `<p>${s.note}</p>` : ''}`).join('') +
    (c.noNote ? '' : `<h2>Please note</h2><p>Rules, fees and processing times are set by the authorities and change. We confirm the current requirements for your case before you apply. Last reviewed: ${REVIEWED}.</p>`)
  );
}
