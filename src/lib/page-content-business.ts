// Long-form service pages for Business Setup and Company PRO Services (2,000+ words each).
// Written 19 Dec 2026 from official pages opened that day:
//   u.ae "Steps to start a business on the mainland", dubai.ae "Starting a Business", dubaidet.gov.ae business licensing,
//   mohre.gov.ae services (establishment card, e-signature card, PRO card), eservices.mohre.gov.ae (Tasheel establishment services)
//   and gdrfad.gov.ae (establishment card for private sector / free zone).
// Figures are "as of December 2026". Re-check the official page before changing a number.

import { sources } from './long-pages/faq';

const faq = (items: [string, string][]) => items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

export const businessSetup = {
  lead: 'To set up a business on the Dubai mainland you choose your activity, licence type and legal form, then complete three steps with the Dubai Department of Economy and Tourism (DET): initial approval, trade name reservation and licence issuance. Most activities now allow 100% foreign ownership. Efficient Group of Companies handles the paperwork for you, from the first application to the licence, visas and renewals.',
  sections: [
    {
      h: 'Business setup in Dubai: the short answer',
      p: 'A company in the UAE is set up either on the mainland, where the emirate\'s economic department issues the licence, or in a free zone, where the zone\'s own authority does. In Dubai the mainland authority is the Department of Economy and Tourism (DET), and applications go through the Invest in Dubai platform or a service centre. According to the UAE Government portal u.ae, once the payment voucher for a trade licence is issued it must be paid within 30 days, or the application is cancelled. The exact cost depends on your activity, legal form, office and number of visas, so we give you a written quotation before you pay anything.',
    },
    {
      h: 'Mainland or free zone: which one fits your business?',
      p: 'This is the first decision, because it changes who licenses you and where you can trade.',
      list: [
        'Mainland company: licensed by the economic department of the emirate (DET in Dubai). It can trade across the UAE, deal directly with customers and work with government entities.',
        'Free zone company: licensed by the free zone authority. Dubai has more than 20 free zones, each with its own rules. According to dubai.ae, free zones offer 100% foreign ownership, customs duty and tax exemptions, and support for particular industries.',
        'Trading on the mainland from a free zone: a free zone company normally needs an additional arrangement to trade on the mainland. dubai.ae describes a "dual licence" that lets companies in certain free zones extend to the mainland, currently available with five free zones.',
        'Free zone legal forms include the Free Zone Establishment (FZE, one shareholder), the Free Zone Company (FZCO, at least two shareholders) and a branch of a local or foreign company.',
      ],
      note: 'In simple terms: choose the mainland if your customers are in the local market or you want to bid for government work, and look at a free zone if you mainly import, export or serve clients abroad. We compare both for your activity before you decide.',
    },
    {
      h: 'Which licence type do I need?',
      p: 'The licence follows the activity. dubai.ae lists these mainland licence types:',
      list: [
        'Commercial licence: buying and selling goods and services, including import and export, logistics, construction and real estate.',
        'Professional licence: individuals and firms that offer services based on intellectual or artistic ability, such as consultancy.',
        'Industrial licence: manufacturing, production and packaging.',
        'E-Trader licence: home-based individuals who sell through social media or other online platforms. See our <a href="/e-trader-license/">E-Trader licence</a> page.',
        'Dual licence: for companies in certain free zones that want to work on the mainland too.',
      ],
      note: 'The UAE has more than 2,000 business activities, and one licence can carry more than one activity. The activity you choose decides the licence type and the legal forms that are allowed, so it is worth getting the wording right at the start. Changing it later means a <a href="/amendment-of-trade-license/">trade licence amendment</a>.',
    },
    {
      h: 'Which legal form should I choose?',
      p: 'The legal form decides who owns the company and who is liable for its debts. The main mainland forms listed on dubai.ae are:',
      list: [
        'Sole proprietorship (establishment): one owner, who is personally liable for all the obligations of the business.',
        'Civil company: two or more partners in a professional activity, for example consultancy or training.',
        'Limited liability company (LLC): each partner is liable only up to their share of the capital. It can have a UAE or foreign owner and up to 50 partners. A one-person LLC is also possible.',
        'General partnership and limited partnership: partners are liable with their personal funds, except limited partners, who are liable up to their capital share.',
        'Private and public joint stock companies: for larger businesses with many shareholders.',
        'Branch of a foreign, free zone or other-emirate company: the branch stays legally dependent on its parent.',
      ],
      note: 'Most small and medium businesses in Dubai choose an LLC or a sole establishment. We explain the difference in liability, visas and cost for your case.',
    },
    {
      h: 'Can a foreigner own 100% of a company in Dubai?',
      p: 'For most activities, yes. dubai.ae states that most activities allow 100% foreign ownership, while certain strategic sectors and activities still require an Emirati partner, and it publishes a list of the restricted activities. Separately, u.ae explains that a local service agent (LSA) agreement is required for some forms, such as civil establishments and companies wholly owned by non-GCC nationals: the agent is appointed by a contract attested by a notary or court. If your activity needs a partner or an agent, see our <a href="/local-sponsership-arrange/">local sponsorship</a> service. We check your exact activity against the current list before you apply.',
    },
    {
      h: 'How do I set up a mainland company in Dubai, step by step?',
      p: 'The UAE Government portal lists the standard steps, and DET groups the registration itself into three: initial approval, trade name and licence.',
      list: [
        'Identify your business activity or activities.',
        'Select the legal form that matches the activity.',
        'Apply for initial approval. DET reviews the activities, the partners and the legal form.',
        'Reserve your trade name. In Dubai you can do this before or after initial approval.',
        'Prepare the Memorandum of Association (MoA) and, where required, the local service agent agreement, and have them attested.',
        'Choose a business location and sign the tenancy contract. In Dubai the lease must be registered with <a href="/ejari/">Ejari</a>.',
        'Get any additional approvals your activity needs from other authorities.',
        'Submit the documents, pay the fees within 30 days of the payment voucher and receive the licence.',
      ],
    },
    {
      h: 'What is initial approval?',
      p: 'Initial approval means the government has no objection to the business being established. It lets you go on to the next steps, such as renting premises and signing the MoA, but it does not yet allow you to operate or trade. According to dubai.ae, the essential documents are:',
      list: [
        'A copy of the passport or Emirates ID of each licensee',
        'A copy of the residence permit or visa of the applicant, if they have one',
        'The articles of association (not needed for a one-person LLC)',
        'For a branch: a copy of the parent company\'s licence, and for companies from another emirate the board resolution, authorisation letter, commercial registration and MoA of the parent',
      ],
      note: 'Documents issued outside the UAE must be attested by the UAE Embassy and the foreign ministry in the country of origin, counter-attested by the UAE Ministry of Foreign Affairs and legally translated into Arabic. This is usually the slowest part for foreign companies, so start it early. Our <a href="/documents-clearing-services/">documents clearing</a> team handles attestation and translation.',
    },
    {
      h: 'What are the rules for a trade name?',
      p: 'The trade name is the official name of the business on its licence and contracts. u.ae lists these rules:',
      list: [
        'It must be followed by the legal form, for example LLC or EST.',
        'It must not violate public morals or public order.',
        'It must suit the activity and the legal status of the business.',
        'It must not include names of religions or governing authorities, or the names or logos of external bodies.',
        'It must not already be registered.',
      ],
      note: 'The emirate\'s economic department registers the trade name, while trademarks are registered with the Ministry of Economy. A trade name certificate must be renewed. We search the name for you and suggest alternatives if it is taken.',
    },
    {
      h: 'Do I need an office and Ejari?',
      p: 'A mainland business needs a physical address. According to u.ae, the premises must meet the rules of the economic department and the municipality, and you need a rental agreement for the office or warehouse. In Dubai the lease must be registered with Ejari, and the attested tenancy contract is one of the documents for the licence. If you do not have premises yet, we can help with an <a href="/office-for-rent/">office for rent</a> and with the <a href="/ejari/">Ejari registration</a>. Some licence options, such as the <a href="/instant-license-services/">instant licence</a> and the E-Trader licence, have their own conditions on premises, which we explain before you choose.',
    },
    {
      h: 'Which activities need extra approvals?',
      p: 'Some activities need approval from another authority before the licence is issued. Examples from the UAE Government portal:',
      list: [
        'Manpower supply and recruitment: Ministry of Human Resources and Emiratisation (MOHRE)',
        'Banks, exchange houses and insurance: Central Bank of the UAE',
        'Financial consultancy and brokerage: Securities and Commodities Authority',
        'Travel agencies with ticketing and air cargo: General Civil Aviation Authority',
        'Telecommunications: Telecommunications and Digital Government Regulatory Authority (TDRA)',
        'Agriculture, veterinary and environmental consulting: Ministry of Climate Change and Environment',
        'Land transport and ship registration: Ministry of Energy and Infrastructure',
        'Auditing and branches of foreign companies: Ministry of Economy',
        'Legal and security activities: their own regulators',
      ],
      note: 'Check this before you sign a lease. If the approval has conditions you cannot meet, it is better to know before you have paid rent.',
    },
    {
      h: 'Which documents do I need for the licence?',
      p: 'u.ae lists these for all legal forms:',
      list: [
        'The initial approval receipt and the documents already submitted',
        'The tenancy contract, attested and registered with Ejari in Dubai',
        'The attested Memorandum of Association, for companies',
        'Approvals from other government entities, if your activity needs them',
        'The attested service agent contract, where the legal form requires an agent',
      ],
    },
    {
      h: 'What happens after the licence is issued?',
      p: 'The licence lets you trade, but a company that wants to hire staff and sponsor visas has a few more registrations to complete. This is where setup turns into PRO work:',
      list: [
        'Immigration establishment card: registers the company with GDRFA Dubai so it can apply for visas.',
        'MOHRE establishment file: opens the company\'s labour file so it can apply for work permits.',
        'Visas: the investor or partner visa, then <a href="/employment-visa/">employment visas</a> for staff and <a href="/family-dependents-visa/">family visas</a>.',
        'Corporate bank account, and <a href="/vat-services/">VAT registration</a> if your turnover requires it.',
        'Yearly <a href="/trade-license-renewal/">trade licence renewal</a>, with a valid Ejari.',
      ],
      note: 'Our <a href="/company-pro-services/">company PRO services</a> cover all of these, so one team takes you from the first application to a working company.',
    },
    {
      h: 'How much does business setup in Dubai cost?',
      p: 'There is no single price, and we would rather tell you that than quote a low figure that grows later. The total depends on:',
      list: [
        'The activity and licence type, and whether extra approvals are needed',
        'The legal form, and whether you need a local partner or service agent',
        'The trade name (some names carry extra fees)',
        'The office: its rent and the Ejari',
        'The number of visas you need',
        'Attestation and translation of foreign documents',
      ],
      note: 'Government fees are set by DET and the other authorities and can change. dubai.ae also gives no fixed mainland figures, for the same reason. We send you an itemised quotation that separates government fees from our service fee, and you approve it before we start.',
    },
    {
      h: 'Common mistakes that delay a new licence',
      list: [
        'Choosing an activity that does not match what the business really does, then needing an amendment.',
        'Signing a lease before checking that the premises suit the activity and the approvals can be obtained.',
        'Picking a trade name that breaks the naming rules or is already registered.',
        'Foreign documents that are not attested and translated.',
        'Letting the payment voucher pass its 30 days, which cancels the application.',
        'Forgetting the steps after the licence: establishment card, labour file and visas.',
      ],
    },
    {
      h: 'Checklist before you start',
      list: [
        'Activity or activities written down in plain words',
        'Mainland or free zone decided',
        'Legal form and partners agreed, with each partner\'s share',
        'Three or more trade name options',
        'Passport copies of all partners, and UAE visa and Emirates ID copies if they are residents',
        'Budget for licence, office, visas and attestation',
        'Any special approval for your activity identified',
      ],
    },
    {
      h: 'How we help',
      p: 'We advise on the activity, licence type and legal form, apply for initial approval and the trade name, arrange the MoA and its attestation, help with the office and Ejari, obtain the licence and then open the immigration and labour files and process the visas. After that we keep the company in order with <a href="/trade-license-renewal/">renewals</a>, <a href="/amendment-of-trade-license/">amendments</a>, <a href="/freeze-your-license/">licence freezing</a> and, if you ever need it, <a href="/trade-license-liquidation-cancellation/">cancellation and liquidation</a>. Licences and approvals are issued by the UAE authorities, and no consultant can guarantee a government decision. The first consultation is free.',
    },
    {
      h: 'Business setup in Dubai: frequently asked questions',
      html: faq([
        ['Can a foreigner own 100% of a mainland company in Dubai?', 'For most activities, yes. dubai.ae states that most activities allow 100% foreign ownership, while certain strategic activities still require an Emirati partner. We check your activity against the current list.'],
        ['What are the steps to get a trade licence in Dubai?', 'DET groups them into three: get initial approval, reserve your trade name and receive the licence. Before that you choose the activity and legal form, and in between you sign the MoA, rent premises with Ejari and get any extra approvals.'],
        ['What is the difference between mainland and free zone?', 'A mainland company is licensed by DET and can trade across the UAE. A free zone company is licensed by the free zone authority, with 100% foreign ownership and customs benefits, but it normally needs an extra arrangement to trade on the mainland.'],
        ['Do I need an office to open a company in Dubai?', 'A mainland business needs a physical address with a tenancy contract registered with Ejari. Some licence options, such as the E-Trader licence for home-based sellers, have different conditions.'],
        ['How long does it take to set up a company in Dubai?', 'It depends on the activity, the legal form and whether extra approvals or attested foreign documents are needed. Simple activities move quickly; regulated activities take longer. We give you a realistic timeline for your case.'],
        ['How much does a trade licence cost in Dubai?', 'The cost depends on the activity, legal form, office and visas. Government fees are set by DET and change, so we provide an itemised quotation before you pay.'],
        ['What do I need after the licence to hire staff?', 'An immigration establishment card with GDRFA Dubai and a labour file with MOHRE. After that you can apply for work permits and residence visas for employees.'],
        ['Do you guarantee the licence?', 'No. The licence is issued by the authorities. We make sure the application is complete and correct, which is what we can control.'],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://www.dubai.ae/web/dubai.ae/starting-a-business`, `dubai.ae: Starting a business`],
        [`https://u.ae/en/information-and-services/business/Doing-business/doing-business-on-the-mainland/steps-to-start-a-business-on-the-mainland`, `UAE Government portal: Steps to start a business on the mainland`],
        [`https://app.invest.dubai.ae/kb/KA-09400`, `Invest in Dubai: Request to issue a business licence`],
        [`https://app.invest.dubai.ae/kb/KA-09506`, `Invest in Dubai: Request to book a business name`],
        [`https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract/`, `Dubai Land Department: Register or renew a tenancy contract (Ejari)`],
        [`https://www.gdrfad.gov.ae/en/services/0bae0953-6749-11ea-0320-0050569629e8`, `GDRFA Dubai: Establishment card for the private sector and free zones`],
      ]),
    },
  ],
};

export const companyPro = {
  lead: 'PRO services are the government paperwork a company in the UAE has to keep up: its trade licence, immigration and labour files, work permits, residence visas, Emirates IDs and renewals. Efficient Group of Companies acts as the PRO for companies in Dubai. We prepare, type, submit and follow up each application with DET, MOHRE, GDRFA and the other authorities, so your own staff do not spend their days at service centres.',
  sections: [
    {
      h: 'Company PRO services in Dubai: the short answer',
      p: 'PRO stands for Public Relations Officer: the person who represents a company before government departments. Every company with employees needs this work done, whether by its own PRO or by an outside firm. A new company first registers with two authorities: the immigration authority (GDRFA in Dubai), which issues its establishment card, and the Ministry of Human Resources and Emiratisation (MOHRE), which opens its labour file. As of December 2026, GDRFA Dubai lists the fee for issuing an establishment card for a private sector or free zone company as AED 200 plus 5% VAT and small extra charges. Only after both registrations can the company apply for work permits and visas.',
    },
    {
      h: 'What does a PRO do for a company?',
      list: [
        'Opens and renews the company\'s immigration establishment card and its MOHRE labour file',
        'Applies for work permits, labour contracts, entry permits, residence visas and Emirates IDs for employees',
        'Arranges medical fitness tests and <a href="/medical-and-id-typing/">medical and Emirates ID typing</a>',
        'Renews and cancels visas and work permits when staff join or leave',
        'Renews and amends the <a href="/trade-license-renewal/">trade licence</a> with the economic department',
        'Processes <a href="/family-dependents-visa/">family visas</a> for owners and employees',
        'Handles attestation, translation and <a href="/documents-clearing-services/">document clearing</a>',
        'Follows up applications, pays government fees on the company\'s behalf and reports back',
      ],
    },
    {
      h: 'Which government authorities does a company deal with?',
      list: [
        'Department of Economy and Tourism (DET): the trade licence, its renewal and amendments. See <a href="/dubai-economic-dept-services/">Dubai Economic Department services</a>.',
        'Ministry of Human Resources and Emiratisation (MOHRE): the establishment labour file, work permits, labour contracts and quotas. Its service centres are called Tasheel. See <a href="/tasheel-services/">Tasheel services</a> and <a href="/labour-services/">labour services</a>.',
        'GDRFA Dubai, the Dubai immigration authority: establishment cards, entry permits and residence visas. Its service centres are called Amer. See <a href="/amer-services/">Amer services</a> and <a href="/uae-immigration-services/">immigration services</a>.',
        'Federal Authority for Identity, Citizenship, Customs and Port Security (ICP): Emirates ID, and visas in the other emirates.',
        'Tadbeer centres: domestic worker visas and contracts. See <a href="/tadbeer-services/">Tadbeer services</a>.',
        'Health authorities and municipalities: medical fitness tests and the <a href="/occupational-health-card/">occupational health card</a>.',
      ],
      note: 'Each authority has its own system, forms and fees. A PRO knows which application goes where and in what order, which is most of the value.',
    },
    {
      h: 'What is an establishment card, and why are there two?',
      p: 'People use "establishment card" for two different registrations, and a company that hires staff needs both. A trade licence alone is neither of them.',
      list: [
        'Immigration establishment card: issued by GDRFA Dubai (or ICP in other emirates). It registers the company in the immigration system so that it can apply for entry permits and residence visas.',
        'MOHRE establishment card: opens the company\'s file with the Ministry of Human Resources and Emiratisation and gives it an establishment number. It is needed before any work permit can be issued.',
      ],
      note: 'The names of the authorised signatories on the MOHRE file must match what is recorded on the establishment card at the immigration authority. A mismatch here is a common reason for a rejected application, so we check it when we open the files.',
    },
    {
      h: 'How much does the GDRFA establishment card cost?',
      p: 'According to GDRFA Dubai, for an establishment card for institutions in the private sector or a free zone (as of December 2026):',
      list: [
        'Fee for issuing the establishment card: AED 200, plus 5% VAT',
        'Knowledge dirham: AED 10',
        'Innovation dirham: AED 10',
        'Service fee: AED 50',
        'Urgent fee, if you choose it: AED 100',
        'If the application is submitted through an Amer centre: AED 100 is added',
      ],
      note: 'GDRFA lists a copy of the trade licence among the required documents, and its related services are renewing the card, modifying its data and cancelling it. For a comparable card type it states an expected completion time of 48 hours. Fees are set by the authority and can change, so we confirm the current amount when we apply.',
    },
    {
      h: 'Which establishment services does MOHRE offer?',
      p: 'MOHRE lists these employer services on its website and through Tasheel:',
      list: [
        'Issuance of an establishment card: the main service that registers the company with the Ministry.',
        'Open a new establishment, update an existing establishment, and add or modify owners.',
        'Issuance of electronic signature cards: lets the owner or authorised signatory approve and apply for services.',
        'Issuance of a Public Relations Officer (PRO) card, and adding or modifying the PRO on the file.',
        'Activating a cancelled establishment.',
        'Work permit quotas for establishments.',
        'Work permits and contracts: issue, amend, renew and cancel.',
      ],
    },
    {
      h: 'What is a PRO card?',
      p: 'A PRO card is issued by MOHRE to the person who will follow up the company\'s labour transactions. MOHRE describes it as an optional, subsidiary procedure linked to opening and updating an establishment. Its conditions are that the applicant has an official file with the Ministry, with a valid work permit, and is of good conduct. The required documents listed by MOHRE are a police clearance certificate and a personal photo. A small company does not have to employ its own PRO: it can appoint an outside PRO firm such as ours to handle the work.',
    },
    {
      h: 'How does a new employee get a work permit and visa?',
      p: 'For a mainland company the usual order is the one on our <a href="/employment-visa/">employment visa</a> page:',
      list: [
        'A job offer is signed by the employer and the employee.',
        'The company applies for work permit approval from MOHRE. Free zone companies apply to the free zone authority instead.',
        'An entry permit is issued, or a change of status is done if the person is already in the UAE.',
        'The employee takes the medical fitness test.',
        'The Emirates ID application and biometrics are completed.',
        'The residence visa is issued and the labour contract is registered.',
      ],
      note: 'In the private sector the visa is commonly issued for two years and renewed with the contract. We track each employee\'s expiry dates and start the renewal before they lapse.',
    },
    {
      h: 'In-house PRO or outsourced PRO: which is better?',
      list: [
        'In-house PRO: a full-time employee with a salary, visa, insurance and end-of-service cost, plus a PRO card. It suits large companies with daily transactions.',
        'Outsourced PRO: you pay per transaction or a monthly retainer, with no visa or salary cost. It suits small and medium companies with occasional work.',
        'Continuity: an outside firm does not go on leave or resign in the middle of your renewals.',
        'Knowledge: a firm that submits applications every day sees rule and system changes as they happen.',
        'Control: with either option, ask for the government receipt for every fee, so you always see what the authority charged.',
      ],
      note: 'We work both ways: single transactions when you need them, or a monthly arrangement that covers the routine work for a fixed fee.',
    },
    {
      h: 'Which documents does a company usually need to provide?',
      list: [
        'Trade licence copy',
        'Immigration establishment card and MOHRE establishment details',
        'Memorandum of Association and the passport and Emirates ID copies of the owners or authorised signatory',
        'Tenancy contract and Ejari',
        'For each employee: passport copy, photo with a white background, attested education certificate for skilled positions, and the current visa or entry stamp if they are in the UAE',
        'The signed job offer for new employees',
        'An authorisation for us to submit on the company\'s behalf',
      ],
    },
    {
      h: 'What happens if a company misses a renewal?',
      p: 'Licences, establishment cards, work permits, visas and Emirates IDs all have expiry dates, and late renewals bring fines that grow with time. An expired trade licence or establishment card can also block new visa and work permit applications until it is renewed. If fines have already built up, see our <a href="/fine-reduce-services/">fine reduction</a> service, and for employees who have left without notice, our <a href="/absconding-removal-services/">absconding</a> service. The cheapest fix is a calendar: we keep one for each client and remind you before each date.',
    },
    {
      h: 'Common mistakes that cause rejections',
      list: [
        'Signatory names that differ between the MOHRE file and the immigration establishment card.',
        'An expired trade licence, Ejari or establishment card at the time of applying.',
        'No remaining quota for new work permits.',
        'Education certificates for skilled positions that are not attested.',
        'Photos or passport copies that do not meet the system\'s requirements.',
        'Job titles on the offer that do not match the company\'s licensed activity.',
        'Applying for the residence visa after the entry permit or medical result has expired.',
      ],
    },
    {
      h: 'A simple PRO calendar for your company',
      p: 'Most problems come from dates nobody was watching. These are the items we put on every client\'s calendar:',
      list: [
        'Trade licence: renewed every year with DET, with a valid tenancy contract and Ejari.',
        'Tenancy contract and Ejari: renewed with the landlord before the licence renewal, because the licence depends on it.',
        'Immigration establishment card: renewed before it expires, so visa applications are not blocked.',
        'MOHRE establishment file: kept up to date when owners, signatories or the PRO change.',
        'Work permits and labour contracts: renewed for each employee before the expiry date.',
        'Residence visas and Emirates IDs: renewed for each employee and for their family members.',
        'Medical insurance and health cards: kept valid, because they are checked at visa renewal.',
        'Cancellations: when an employee leaves, the work permit and visa are cancelled promptly so the company\'s file stays clean and its quota is freed.',
      ],
      note: 'If you send us your licence and a list of your staff, we build this calendar for you at no charge and tell you which dates are closest.',
    },
    {
      h: 'How our PRO service works',
      list: [
        'Free consultation: you tell us what the company needs, and we list the applications, the documents and the cost.',
        'Document check: we check every paper before it goes to the authority.',
        'Typing and submission: we type and submit the application through the right channel, such as Tasheel or Amer.',
        'Follow-up: we track the application and deal with any request from the authority.',
        'Delivery: you receive the permit, visa or card, with the government receipt.',
        'Reminders: we record the expiry date and contact you before the renewal is due.',
      ],
    },
    {
      h: 'How much do PRO services cost?',
      p: 'The cost has two parts: the government fee, which the authority sets and which is the same whoever submits the application, and our service fee. The government fee depends on the transaction, the company\'s category with MOHRE and whether you choose urgent processing. We quote both parts separately before we start and give you the government receipt afterwards. For companies with regular work, a monthly PRO arrangement is usually cheaper than paying per transaction.',
    },
    {
      h: 'How we help',
      p: 'We are the PRO for companies across Dubai: new companies that need their files opened after <a href="/business-setup/">business setup</a>, and established companies that want renewals and staff visas handled without delay. Decisions on every application are made by the authorities, and no PRO can guarantee an approval or a processing time. What we do promise is a complete, carefully checked application, honest fees and an answer when you message us.',
    },
    {
      h: 'Company PRO services: frequently asked questions',
      html: faq([
        ['What are PRO services in Dubai?', 'PRO services are the handling of a company\'s government transactions: trade licence renewals, establishment cards, work permits, residence visas, Emirates IDs and related document work with DET, MOHRE, GDRFA and ICP.'],
        ['Does my company need its own PRO?', 'No. MOHRE describes the PRO card as optional. A company can appoint an outside PRO firm to handle its transactions instead of employing a full-time PRO.'],
        ['What is an establishment card?', 'It is the company\'s registration with the immigration authority (GDRFA Dubai or ICP), which allows it to apply for visas. A separate MOHRE establishment file is needed for work permits.'],
        ['How much is the establishment card fee in Dubai?', 'As of December 2026, GDRFA Dubai lists AED 200 plus 5% VAT for issuing the card for a private sector or free zone company, plus AED 10 knowledge dirham, AED 10 innovation dirham and an AED 50 service fee.'],
        ['What is the difference between Tasheel and Amer?', 'Tasheel centres handle MOHRE labour services such as work permits and labour contracts. Amer centres handle GDRFA Dubai immigration services such as entry permits and residence visas.'],
        ['What do I need before I can hire my first employee?', 'A valid trade licence, an immigration establishment card and a MOHRE establishment file. After that the company applies for a work permit and then the entry permit and residence visa.'],
        ['Can you handle PRO work for free zone companies?', 'Yes. Free zone companies apply for work approvals through their free zone authority, and for visas through the immigration authority. We handle both.'],
        ['Do you charge more than the government fee?', 'The government fee is fixed by the authority. We add a service fee, shown separately on the quotation, and give you the government receipt.'],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://mohre.gov.ae/en/services/issuance-of-establishment-card-2022`, `MOHRE: Issuance of an establishment card`],
        [`https://www.mohre.gov.ae/en/services/issuance-of-a-public-relations-officer-card-pro-2022`, `MOHRE: Issuance of a PRO card`],
        [`https://www.gdrfad.gov.ae/en/services/0bae0953-6749-11ea-0320-0050569629e8`, `GDRFA Dubai: Establishment card for the private sector and free zones`],
        [`https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/work-permits`, `UAE Government portal: Work permits`],
        [`https://u.ae/en/information-and-services/business/Doing-business/doing-business-on-the-mainland/steps-to-start-a-business-on-the-mainland`, `UAE Government portal: Steps to start a business on the mainland`],
      ]),
    },
  ],
};
