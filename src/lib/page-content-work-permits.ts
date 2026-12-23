// Long-form service pages for the UK and Canada work permits (2,500+ words each).
// Written 19 Dec 2026 from official pages opened that day:
//   UK: gov.uk/skilled-worker-visa (overview, your job, knowledge of English, how much it costs,
//       documents you must provide, your partner and children, apply from outside the UK) and the
//       Home Office "Sponsor a Skilled Worker" guidance.
//   Canada: canada.ca IRCC pages (apply from outside Canada, eligibility, forms and documents, after you apply,
//       work permit types, Employer Portal guide) and the IRCC overview of temporary work permit programs.
// Every figure is "as of December 2026". Re-check the official page before changing a number.

import { sources } from './long-pages/faq';

const faq = (items: [string, string][]) => items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

export const ukWorkPermit = {
  lead: 'A UK work permit for a job with a UK employer is the Skilled Worker visa. To get it you need a job offer from an employer approved by the Home Office, a certificate of sponsorship from that employer, an eligible job, a salary that meets the minimum and English at level B2. You apply online, and a decision from outside the UK usually takes 3 weeks. Efficient Group of Companies helps applicants in the UAE check their job offer and prepare a complete application.',
  sections: [
    {
      h: 'UK work permit from Dubai: the short answer',
      p: 'People often say "UK work permit", but the UK does not issue a separate permit. The route for most jobs is the Skilled Worker visa, which replaced the old Tier 2 (General) work visa. You cannot apply on your own: a UK employer that holds a sponsor licence must first give you a certificate of sponsorship. As of December 2026, the visa application fee from outside the UK is £819 for a stay of up to 3 years or £1,618 for more than 3 years, plus the healthcare surcharge of £1,035 for each year. All figures on this page come from GOV.UK and were checked in December 2026.',
    },
    {
      h: 'Who can apply for a UK Skilled Worker visa?',
      p: 'According to GOV.UK, you must meet all of these requirements:',
      list: [
        'You have a job offer from a UK employer that has been approved by the Home Office (a licensed sponsor).',
        'You have a certificate of sponsorship (CoS) from that employer with information about the role you have been offered.',
        'The job is on the list of eligible occupations.',
        'You will be paid at least the minimum salary for the job. The amount depends on the type of work and on the date you got your CoS.',
        'You can speak, read, write and understand English, usually to level B2.',
      ],
      note: 'There is no general age limit or points test to pass on your own: the route is built around the employer, the job and the salary. If one of the five points is missing, the application does not qualify, however strong your experience is.',
    },
    {
      h: 'How do I check that the UK employer is real and approved?',
      p: 'This is the first check to make, before you send documents or money to anyone.',
      list: [
        'Search for the employer on the register of licensed sponsors (workers) on GOV.UK. Only employers on this register can sponsor a Skilled Worker.',
        'The name on the register should match the company name on your job offer and, later, on your certificate of sponsorship.',
        'If the employer is not listed, it cannot sponsor you yet. It can apply for a sponsor licence: the fee is £611 for small businesses and charities or £1,682 for medium and large organisations, and processing usually takes about 8 weeks. These are the employer\'s costs.',
        'Your certificate of sponsorship shows the employer name and its sponsor licence number. You will need both in your visa application.',
      ],
      note: 'A real UK employer does not ask you to pay for sponsorship. Under the Home Office sponsor guidance, an employer may not pass the cost of a certificate of sponsorship (assigned on or after 31 December 2024) or of its sponsor licence on to the worker.',
    },
    {
      h: 'What is a certificate of sponsorship (CoS)?',
      list: [
        'It is issued by your employer, not by an agent and not by the visa centre.',
        'It is an electronic record, not a paper document. It has a reference number, and you enter that number in your visa application.',
        'It states your job title, the occupation code, your salary and the start date.',
        'You must apply for your visa within 3 months of getting your CoS.',
        'You can apply up to 3 months before the start date of the job shown on the CoS.',
      ],
      note: 'If someone sends you a "CoS letter" as a PDF and asks for a fee, be careful. The CoS is a record in the Home Office system, and the only thing you need from it is the reference number your employer gives you.',
    },
    {
      h: 'Which jobs are eligible?',
      p: 'Every job has a 4-digit occupation code. Ask your employer for the code, or find it with the CASCOT tool that GOV.UK links to, and then check it in the table of eligible occupations.',
      list: [
        'Jobs listed as "higher skilled" are eligible.',
        'Jobs listed as "medium skilled" are eligible only if the job is on the immigration salary list or the temporary shortage list.',
        'If you are extending a visa and you got your first certificate of sponsorship before 22 July 2025, you can also apply.',
        'Care workers and senior care workers in England must be sponsored by an employer registered with the Care Quality Commission.',
        'Healthcare and education jobs follow separate salary rules based on national pay scales.',
      ],
    },
    {
      h: 'What is the minimum salary?',
      p: 'As of December 2026, GOV.UK states these rules:',
      list: [
        'The standard requirement is the higher of £41,700 per year or the "going rate" for your occupation code.',
        'If you are not in healthcare or education and do not meet the usual requirement, you may still qualify in some cases with a salary of at least £33,400 per year. GOV.UK lists who can use this lower figure.',
        'Lower minimums can apply if you are extending your Skilled Worker visa or updating it because you have a new job or employer.',
        'Healthcare and education jobs use different rules, based on national pay scales.',
        'Your employer must also pay at least the national minimum wage and follow the UK rules on working hours.',
      ],
      note: 'GOV.UK gives this example: if your salary is £42,000 per year but the going rate for your job is £45,000, you do not meet the usual salary requirement, even though £42,000 is above £41,700. Always compare the offer with both figures.',
    },
    {
      h: 'What level of English do I need?',
      p: 'You must show that you can read, write, speak and understand English to level B2 on the CEFR scale. If you are extending or updating a visa that was granted before 8 January 2026, the level is B1. GOV.UK accepts these kinds of proof:',
      list: [
        'A Secure English Language Test (SELT) from an approved provider.',
        'A degree from a UK institution, even if you studied outside the UK.',
        'A degree taught in English from a non-UK institution, with an Ecctis assessment confirming it is equivalent to a UK bachelor\'s degree or higher.',
        'A UK school qualification in English, such as a GCSE or A level, that you started before you were 18.',
        'In some cases, proof of English from a previous successful visa application.',
      ],
      note: 'Citizens of some majority English-speaking countries listed on GOV.UK do not need to prove their English. Doctors, dentists, nurses, midwives and vets who have passed an English assessment accepted by their professional regulator are also covered.',
    },
    {
      h: 'How much does a UK Skilled Worker visa cost?',
      p: 'Fees as of December 2026, per person, when you apply from outside the UK (source: GOV.UK, "How much it costs"):',
      list: [
        'Application fee, stay of up to 3 years: £819',
        'Application fee, stay of more than 3 years: £1,618',
        'Application fee if your job is on the immigration salary list: £628 (up to 3 years) or £1,235 (more than 3 years)',
        'Healthcare surcharge: £1,035 for each year of your stay',
        'Money to support yourself: at least £1,270 in your bank account, held for at least 28 days in a row, with day 28 falling within 31 days of the date you apply',
        'Biometrics appointment: most visa application centres offer a free appointment within 5 working days, and some charge £76.50',
      ],
      note: 'You do not need to show the £1,270 if your employer certifies on your certificate of sponsorship that it will cover your costs for your first month in the UK, up to £1,270. Worked example (our arithmetic from the fees above, not an official quote): a 3-year visa for one person is £819 + (3 × £1,035) = £3,924, and a 5-year visa is £1,618 + (5 × £1,035) = £6,793. Our service fee is separate, and we confirm it before you start.',
    },
    {
      h: 'Which documents do I need?',
      p: 'GOV.UK lists these for every applicant:',
      list: [
        'Your certificate of sponsorship reference number',
        'Proof of your knowledge of English',
        'A valid passport or other document that shows your identity and nationality',
        'Your job title and annual salary',
        'Your job\'s occupation code',
        'The name of your employer and its sponsor licence number (both are on your certificate of sponsorship)',
      ],
      note: 'Depending on your case, you may also need: bank statements or other proof of savings, if your CoS does not show that your employer will support you; proof of your relationship to your partner or children, if they apply with you; tuberculosis (TB) test results, if you are from a country on the GOV.UK list; a criminal record certificate, if you will work in education, healthcare, therapy or social services; an ATAS certificate, if your employer says your job needs one; and a certified translation of any document that is not in English or Welsh.',
    },
    {
      h: 'When do I need a criminal record certificate?',
      p: 'You need one if you apply from outside the UK and will work in education, healthcare, therapy or social services. If you have lived in more than one country, you may need a certificate from each. GOV.UK sets the period by age: if you are under 28, it covers any country where you have stayed for 12 months or more since you turned 18; if you are 28 or over, it covers any country where you have stayed in the last 10 years. For UAE residents this usually means a UAE police clearance certificate as well as one from your home country. We tell you which ones apply to you and how to get them attested and translated.',
    },
    {
      h: 'How do I apply from the UAE, step by step?',
      list: [
        'Check the employer on the register of licensed sponsors and confirm the job, occupation code and salary.',
        'Your employer assigns your certificate of sponsorship and gives you the reference number.',
        'Prepare your English proof, your documents and, if needed, your bank statements, TB test and criminal record certificates.',
        'Apply online on GOV.UK for a Skilled Worker visa. You can save the form and finish it later.',
        'Pay the application fee and the healthcare surcharge.',
        'Prove your identity. Either scan your identity document with the "UK Immigration: ID Check" app, or give your fingerprints and photo (biometrics) at a visa application centre. Bring your passport to the appointment.',
        'Provide your supporting documents.',
        'Wait for the decision. You get an email with the result and the next steps.',
      ],
    },
    {
      h: 'How long does the decision take?',
      p: 'Once you have applied online, proved your identity and provided your documents, you usually get a decision within 3 weeks when you apply from outside the UK. GOV.UK says it can take longer if your documents need to be verified, if you are asked to attend an interview, or because of your personal circumstances, for example a criminal conviction. You may be able to pay for a faster decision: the application form tells you whether that is available. You can cancel an application, but you only get a refund of the fee if UK Visas and Immigration has not started processing it.',
    },
    {
      h: 'Can I bring my family?',
      p: 'Yes, in most cases. Your partner and children can apply as your "dependants" if they meet the eligibility requirements.',
      list: [
        'Who counts: your husband, wife, civil partner or unmarried partner, and your children under 18.',
        'Each family member applies separately online and pays their own visa fee. They need your application number (it starts with GWF or UAN).',
        'Money to show: £285 for your partner, £315 for one child and £200 for each additional child, held for 28 days in a row. GOV.UK\'s example is £600 for a partner and one child, on top of your own £1,270.',
        'They do not need to show this money if your employer states on your certificate of sponsorship that it will cover your family\'s costs for the first month.',
        'A decision on a family application from outside the UK usually takes about 3 weeks.',
      ],
      note: 'There are restrictions. Care workers and senior care workers, and people in medium-skilled jobs, can bring dependants only in limited situations set out on GOV.UK. Ask us to check your case before your family applies.',
    },
    {
      h: 'How long can I stay, and can I settle?',
      list: [
        'Your visa can last up to 5 years before you need to extend it.',
        'You can extend as many times as you like, as long as you still meet the eligibility requirements.',
        'After 5 years you may be able to apply to settle permanently in the UK.',
        'With this visa you can work in your eligible job, study, and bring your partner and children if they are eligible.',
        'If you change your job or your employer, you must apply to update your visa.',
      ],
    },
    {
      h: 'Common reasons UK work visa applications are delayed or refused',
      list: [
        'The employer is not on the register of licensed sponsors, or the CoS has expired because more than 3 months have passed.',
        'The salary is below £41,700 or below the going rate for the occupation code.',
        'The job is "medium skilled" and is not on the immigration salary list or temporary shortage list.',
        'English proof is missing, below B2, or from a test provider that is not approved.',
        'The £1,270 was not held for a full 28 days, or day 28 is more than 31 days before the application date.',
        'A required TB test, criminal record certificate or certified translation is missing.',
        'Names, dates or passport numbers on the documents do not match the certificate of sponsorship.',
      ],
    },
    {
      h: 'Checklist before you apply',
      list: [
        'Employer found on the GOV.UK register of licensed sponsors',
        'Certificate of sponsorship reference number received, and less than 3 months old',
        'Occupation code checked in the eligible occupations table',
        'Salary compared with £41,700 and with the going rate for the code',
        'English proof at level B2 ready',
        '£1,270 held for 28 days, or employer certification on the CoS',
        'Passport valid, and TB test and criminal record certificates ready if they apply to you',
        'Translations certified for any document not in English',
        'Fees budgeted: application fee plus £1,035 healthcare surcharge per year',
      ],
    },
    {
      h: 'How we help',
      p: 'We check that your employer is on the register of licensed sponsors, compare your offer with the salary and occupation rules, review your documents, arrange attestation, police clearance and translation where needed, and help you complete your online application and prepare for your biometrics appointment. We are not a UK sponsor and do not issue certificates of sponsorship or job offers. Every application is decided by UK Visas and Immigration, and no consultant can guarantee the result. For a visit rather than work, see our <a href="/united-kingdom-visa/">UK visit visa</a> service. We also help with the <a href="/canada-work-permit/">Canada work permit</a> and <a href="/services/#europe-work-permits">Europe work permits</a> such as the <a href="/poland-work-permit/">Poland work permit</a>.',
    },
    {
      h: 'UK work permit: frequently asked questions',
      html: faq([
        ['Can I apply for a UK work permit without a job offer?', 'No. For the Skilled Worker visa you need a job offer from an employer approved by the Home Office and a certificate of sponsorship from that employer before you can apply.'],
        ['How much is the UK Skilled Worker visa fee in 2026?', 'As of December 2026, the application fee from outside the UK is £819 for up to 3 years or £1,618 for more than 3 years. You also pay the healthcare surcharge of £1,035 per year.'],
        ['What is the minimum salary for a UK Skilled Worker visa?', 'The standard requirement is the higher of £41,700 per year or the going rate for your occupation. Lower figures apply in some cases listed on GOV.UK, and healthcare and education jobs follow national pay scales.'],
        ['How long does a UK work visa take from Dubai?', 'You usually get a decision within 3 weeks of applying online, proving your identity and providing your documents. It can take longer if documents must be verified or you are asked to attend an interview.'],
        ['Who pays for the certificate of sponsorship?', 'The employer. Home Office sponsor guidance does not allow an employer to pass the cost of a certificate of sponsorship or of its sponsor licence on to the worker.'],
        ['What English level is required?', 'Level B2 on the CEFR scale in reading, writing, speaking and understanding. People extending a visa granted before 8 January 2026 need level B1.'],
        ['Can my family come with me?', 'Your partner and children under 18 can usually apply as dependants. They apply separately, and you need to show £285 for a partner, £315 for one child and £200 for each additional child, unless your employer covers this. Care workers and medium-skilled jobs have restrictions.'],
        ['Do you provide UK jobs?', 'No. We do not provide jobs or certificates of sponsorship. We check your offer and help you prepare the visa application. Never pay anyone for a job offer.'],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://www.gov.uk/skilled-worker-visa/how-much-it-costs`, `GOV.UK: Skilled Worker visa, how much it costs`],
        [`https://www.gov.uk/skilled-worker-visa/your-job`, `GOV.UK: Skilled Worker visa, your job`],
        [`https://www.gov.uk/government/collections/sponsorship-information-for-employers-and-educators`, `GOV.UK: Sponsorship guidance for employers`],
      ]),
    },
  ],
};

export const canadaWorkPermit = {
  lead: 'A Canada work permit lets you work in Canada for the employer, job and period it names. With a job offer you usually need an employer-specific work permit: your employer first gets a Labour Market Impact Assessment (LMIA) or submits an offer of employment to IRCC, and then you apply online. The work permit processing fee is CAD 155, and biometrics cost CAD 85. Efficient Group of Companies helps applicants in the UAE check their offer and prepare the application.',
  sections: [
    {
      h: 'Canada work permit from Dubai: the short answer',
      p: 'You cannot buy a Canada work permit, and you cannot apply for an employer-specific permit without a real employer. The employer does its part first, and it pays for that part: CAD 1,000 for an LMIA, or CAD 230 for the employer compliance fee if the job is LMIA-exempt. You then receive an LMIA number or an offer of employment number, and you apply online through your IRCC secure account. As of December 2026, you pay CAD 155 for processing and CAD 85 for biometrics. All figures on this page come from Immigration, Refugees and Citizenship Canada (IRCC) pages on canada.ca and were checked in December 2026.',
    },
    {
      h: 'Which type of Canada work permit do I need?',
      p: 'IRCC describes two types:',
      list: [
        'Employer-specific work permit: the most common type. You need a job offer, and the employer may also need a Labour Market Impact Assessment (LMIA). The permit is usually valid only for a specific employer, job and length of time.',
        'Open work permit: for special circumstances only. It does not need a job offer and lets you work for most employers in Canada. You are eligible only in certain situations, which the tool on canada.ca checks for you.',
      ],
      note: 'If a Canadian company has offered you a job while you live in the UAE, the employer-specific permit is almost always the one that applies. The rest of this page follows that route.',
    },
    {
      h: 'What must my employer do first?',
      p: 'Before you can apply, your employer must complete one of two steps.',
      list: [
        'If the job needs an LMIA: the employer applies to Employment and Social Development Canada (ESDC) and pays the CAD 1,000 processing fee. ESDC assesses what effect hiring a foreign worker would have on Canada\'s job market and issues a positive or negative LMIA letter.',
        'If the job is LMIA-exempt: the employer submits an offer of employment to IRCC through the Employer Portal and pays the CAD 230 employer compliance fee. This must be done before you apply for your work permit.',
      ],
      note: 'IRCC is clear about the second route: if the employer does not pay the fee or submit the offer before you send your application, the work permit is refused.',
    },
    {
      h: 'What is an LMIA?',
      p: 'A Labour Market Impact Assessment is a document from ESDC that a Canadian employer may need before hiring a foreign worker. According to IRCC, a positive LMIA (sometimes called a confirmation letter) shows two things:',
      list: [
        'There is a need for a foreign worker to fill the job.',
        'No Canadian worker or permanent resident is available to do the job.',
      ],
      note: 'The employer applies for the LMIA and pays for it. Once it is approved, the employer sends you a copy of the positive LMIA and its number, together with a job offer letter and an employment contract. With those in hand, you can apply for the work permit.',
    },
    {
      h: 'What if the job is LMIA-exempt?',
      list: [
        'The employer creates the offer of employment in the IRCC Employer Portal and pays the CAD 230 compliance fee.',
        'You receive an offer of employment number. It starts with the letter "A" followed by 7 digits, and it can be used once.',
        'You enter this number in your work permit application, and you upload your employment contract.',
        'An offer number is not an approval. IRCC states that the offer information an employer submits is not vetted or verified before the work permit application is processed. The officer checks it when deciding your application.',
      ],
    },
    {
      h: 'Who can apply for a work permit from outside Canada?',
      p: 'IRCC lists these general requirements for anyone who applies from outside Canada:',
      list: [
        'You have enough money to support yourself and any family members during your stay, and to return home. The amount depends on your family size, where you will live and the work permit program.',
        'You include all the documents required with your application.',
        'You give any other documents an officer asks for to show that you can enter Canada.',
        'You show that you will leave Canada before your work permit expires.',
      ],
    },
    {
      h: 'How much does a Canada work permit cost?',
      p: 'IRCC fees as of December 2026, in Canadian dollars:',
      list: [
        'Work permit processing: CAD 155 (all applicants)',
        'Biometrics: CAD 85 per person, or up to CAD 170 for a family applying together',
        'Open work permit holder fee: CAD 100 (only if you apply for an open work permit)',
        'Paid by the employer, not by you: LMIA processing fee CAD 1,000, or the employer compliance fee CAD 230 for an LMIA-exempt job',
      ],
      note: 'Worked example (our arithmetic from the fees above, not an official quote): one person applying for an employer-specific permit pays CAD 155 + CAD 85 = CAD 240 to IRCC. You pay the fees online by credit or debit card at the end of the application. Some applicants are exempt from some or all fees. Costs such as a medical exam, police certificates, translations and our service fee are separate, and we confirm our fee before you start.',
    },
    {
      h: 'Which documents do I need?',
      p: 'IRCC asks every applicant outside Canada for:',
      list: [
        'Application for Work Permit Made Outside of Canada (form IMM 1295)',
        'A photocopy of your valid passport or travel document',
        'One photo that meets the visa photo specifications',
        'Any other items on your personal document checklist in your IRCC account',
      ],
      note: 'For an employer-specific permit, IRCC always asks for: a letter from your current employer, a reference letter from past employers, proof of past work experience such as pay slips, proof that you meet the requirements of the job (for example a licence or certification) and your resume.',
    },
    {
      h: 'Extra documents for LMIA and LMIA-exempt jobs',
      list: [
        'LMIA job: a copy of the positive LMIA and its file number, your employment contract and your job offer letter.',
        'LMIA-exempt job: your employment contract and the offer of employment number.',
        'Work in Quebec: a Quebec Acceptance Certificate (CAQ) if you will do a paid job in Quebec for more than 30 days.',
        'Family: a marriage certificate, the Family Information Form (IMM 5707) and, for common-law partners, form IMM 5409.',
        'Translations: certified translations of any document that is not in English or French.',
        'Applying from the UAE as a resident: proof of your immigration status in the country where you apply, if you are not a citizen of it. For UAE residents this means your UAE residence visa and Emirates ID.',
        'Medical exam: proof of a medical exam, if one is required for you.',
        'Using a representative: the Use of a Representative form (IMM 5476).',
      ],
      note: 'The visa office that serves your country can ask for additional documents. Your online checklist shows what applies to you.',
    },
    {
      h: 'How do I apply from the UAE, step by step?',
      p: 'These are the steps IRCC sets out for applying from outside Canada:',
      list: [
        'Check whether special instructions apply to you, and answer the questionnaire on canada.ca to get your personal document checklist.',
        'Sign in to your IRCC secure account, or create one. Paper applications are accepted only in a few situations, for example a disability that prevents you from applying online.',
        'Upload the forms and documents on your checklist. You need a scanner or a camera to make clear copies.',
        'Pay the fees with a valid credit or debit card at the end of the application.',
        'Submit the complete application in your account. IRCC may refuse an application if documents or information are missing.',
        'Give your biometrics, if you need to. Wait for the biometrics instruction letter, then book your appointment as soon as you can.',
      ],
    },
    {
      h: 'Biometrics and the medical exam',
      list: [
        'Biometrics are your fingerprints and photo. You book the appointment after you receive the biometrics instruction letter in your account.',
        'A work permit cannot be valid for longer than your biometrics. IRCC may ask you to give them again even if they are still valid, for example if they expire soon.',
        'If you need a medical exam and have not left your country yet, you can get an upfront medical exam. IRCC says that if you bring the proof to the Canadian border, the permit will not include medical conditions.',
      ],
    },
    {
      h: 'How long is the permit valid, and what does it show?',
      p: 'According to IRCC, your work permit shows the type of work you can do, the employer you can work for, where you can work, how long the permit is valid and how long you can stay in Canada. Most work permits are valid for 1 to 2 years, and a permit is never valid for longer than your passport or your biometrics. Check that your passport has enough validity before you apply, and renew it first if it expires soon. Processing times change during the year, so check the current time for your country with the processing times tool on canada.ca before you plan your travel.',
    },
    {
      h: 'What should I do after I arrive in Canada?',
      list: [
        'Get a Social Insurance Number (SIN) as soon as you arrive. You need it to work and be paid.',
        'Make sure you and any family members with you have provincial or territorial health insurance, or enough money to cover medical care until it starts.',
        'Keep to the conditions on your permit: the employer, the job and the location it names.',
        'Later you may be able to extend or change your permit, study while you work, or apply for permanent residence.',
      ],
    },
    {
      h: 'Why are Canada work permit applications refused?',
      p: 'IRCC lists these reasons on its eligibility page, and adds that an application can be refused for other reasons too:',
      list: [
        'You are medically inadmissible.',
        'You have a criminal record. You may be asked for a police certificate.',
        'You are considered a danger to Canada\'s security.',
        'You misrepresented information in your application.',
        'You plan to work for an employer listed as "ineligible" on IRCC\'s list of employers that did not comply with the conditions.',
        'The employer did not pay the compliance fee or submit the offer of employment before you applied.',
        'Documents or information are missing from the application.',
      ],
      note: 'Misrepresentation includes a false job offer or a fake LMIA, even if an agent prepared it. This is one more reason to check the offer before you apply.',
    },
    {
      h: 'How do I check a Canada job offer before I pay anyone?',
      list: [
        'Ask for the LMIA number, or the offer of employment number ("A" plus 7 digits). A real employer can give you one of them, with a copy of the positive LMIA where an LMIA is needed.',
        'Ask for the employment contract and the job offer letter. IRCC requires both for an LMIA job.',
        'Check that the employer is not on IRCC\'s public list of ineligible employers.',
        'Remember who pays what: the LMIA fee (CAD 1,000) and the compliance fee (CAD 230) are the employer\'s costs. Your own IRCC fees are CAD 155 and CAD 85.',
        'Pay IRCC fees only inside your IRCC account, by card. Nobody needs to collect "government fees" from you in cash.',
        'If anyone asks you to pay for an LMIA or for the job itself, treat it as a warning sign and get the offer checked first.',
      ],
    },
    {
      h: 'LMIA job or LMIA-exempt job: what is the difference for me?',
      p: 'The route changes what your employer does and which number you receive. Your own application to IRCC is the same online process in both cases.',
      list: [
        'Who the employer deals with: ESDC for an LMIA; IRCC, through the Employer Portal, for an LMIA-exempt offer.',
        'What the employer pays: CAD 1,000 for the LMIA; CAD 230 for the employer compliance fee.',
        'What you receive: a copy of the positive LMIA with its file number; or an offer of employment number that starts with "A".',
        'What you upload: the LMIA copy, the employment contract and the job offer letter; or the employment contract and the offer number.',
        'What you pay: CAD 155 for processing and CAD 85 for biometrics in both cases.',
      ],
      note: 'If you are not sure which route your job is on, ask the employer which number it will give you. A clear answer is a good sign, and an employer that cannot say is a reason to slow down.',
    },
    {
      h: 'Common mistakes that delay an application',
      list: [
        'Applying before the employer has submitted the offer of employment and paid the compliance fee. IRCC refuses these applications.',
        'A passport that expires soon. The permit cannot be valid for longer than the passport, so renew it first.',
        'Names, dates of birth or passport numbers that differ between the contract, the LMIA or offer and the passport.',
        'Unclear scans or photos of documents, or a photo that does not meet the visa photo specifications.',
        'Documents in Arabic, Urdu, Hindi or another language uploaded without a certified English or French translation.',
        'Experience letters with no dates, job title or duties, so the officer cannot see that you meet the job requirements.',
        'Waiting too long to book biometrics after the instruction letter arrives.',
        'Leaving a required upload empty. Where a document does not apply to you, IRCC asks for a page marked "Not applicable" instead.',
      ],
    },
    {
      h: 'Checklist before you apply',
      list: [
        'LMIA number and copy of the positive LMIA, or offer of employment number',
        'Signed employment contract and job offer letter',
        'Passport valid for the whole period you want to work',
        'Resume, reference letters and proof of past work experience',
        'Licence or certification the job requires, if any',
        'Proof of funds to support yourself and your family',
        'UAE residence visa and Emirates ID copies',
        'Police certificates and medical exam, if they apply to you',
        'Certified translations of documents not in English or French',
        'CAD 155 processing fee and CAD 85 biometrics fee ready on a credit or debit card',
      ],
    },
    {
      h: 'How we help',
      p: 'We review your job offer and the LMIA or offer of employment number, check your documents against your IRCC checklist, arrange attestation, police clearance and translation where needed, and help you complete your online application and prepare for biometrics. We are not a Canadian employer or recruiter, and we do not sell job offers or LMIAs. Every application is decided by Immigration, Refugees and Citizenship Canada, and no consultant can guarantee the result. For a visit rather than work, see our <a href="/canada-visa/">Canada visa</a> service. We also help with the <a href="/uk-work-permit/">UK work permit</a> and <a href="/services/#europe-work-permits">Europe work permits</a> such as the <a href="/poland-work-permit/">Poland work permit</a>.',
    },
    {
      h: 'Canada work permit: frequently asked questions',
      html: faq([
        ['Can I apply for a Canada work permit without a job offer?', 'For an employer-specific work permit, no: you need a job offer and either an LMIA number or an offer of employment number from your employer. Open work permits do not need a job offer, but IRCC gives them only in certain situations.'],
        ['How much is the Canada work permit fee in 2026?', 'As of December 2026, the IRCC work permit processing fee is CAD 155 and biometrics cost CAD 85 per person, or up to CAD 170 for a family applying together.'],
        ['Who pays for the LMIA?', 'The employer. The LMIA processing fee is CAD 1,000 and is paid by the employer to Employment and Social Development Canada. For an LMIA-exempt job, the employer pays a CAD 230 compliance fee to IRCC.'],
        ['What is an offer of employment number?', 'It is the number an employer gets when it submits an LMIA-exempt job offer in the IRCC Employer Portal. It starts with "A" followed by 7 digits and can be used once. You enter it in your work permit application.'],
        ['How long is a Canada work permit valid?', 'IRCC says most work permits are valid for 1 to 2 years, and never longer than your passport or your biometrics.'],
        ['Can I apply from Dubai if I am not a UAE citizen?', 'Yes. You apply online, and IRCC asks for proof of your immigration status in the country where you apply, which for UAE residents is your residence visa and Emirates ID.'],
        ['Why would a Canada work permit be refused?', 'IRCC lists reasons such as medical inadmissibility, a criminal record, misrepresentation, an ineligible employer, or the employer not submitting the offer and fee before you apply. Missing documents can also lead to a refusal.'],
        ['Do you provide jobs in Canada?', 'No. We do not provide jobs, LMIAs or job offers. We check your offer and help you prepare the application. Never pay anyone for a job offer.'],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit-outside/eligibility.html`, `Canada.ca: Work permit from outside Canada, eligibility`],
        [`https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit-outside/forms-documents.html`, `Canada.ca: Work permit forms and documents`],
        [`https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/hire-temporary-foreign/international-mobility-program/how-to-hire.html`, `Canada.ca: How to hire under the International Mobility Program`],
        [`https://www.canada.ca/en/immigration-refugees-citizenship/corporate/partners-service-providers/employer-portal/user-guide.html`, `Canada.ca: Employer Portal user guide`],
      ]),
    },
  ],
};
