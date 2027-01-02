// Company PRO services in Dubai (long service page, 2,500+ words). First written by hand on 19 Dec 2026 (src/lib/page-content-business.ts);
// re-checked and expanded on 29 Dec 2026 from these official pages, all opened that day:
//   MOHRE "Issuance of Establishment Card" (page modified 27 Dec 2026), "Issuance of a Public Relations Officer Card (PRO)",
//     "Issuance of a New Work Permit - Overseas", and the MOHRE news release of 9 February 2026 on the Zero Government Bureaucracy services.
//     MOHRE's e-signature card and quota service pages returned "page not found" on 29 Dec 2026.
//   GDRFA Dubai "Establishment Card for Institutions in the Private Sector / Free Zone" (service details updated 10/10/2023),
//     "Modify the establishment card data" (18/05/2023), "Representative's Card" (12/08/2024), "Renewal of representative card" (18/05/2023),
//     "Issuing residence permits for the private sector" and "Renewing a residence permit for the private sector" (02/10/2023).
//   u.ae "Work permits" (updated 19 Oct 2026), "Recruiting on the mainland" (27 Oct 2026), "Work visa" (7 Aug 2026),
//     "Job offers and the employment process" (14 Oct 2026).
//   Invest in Dubai "Request to Issue Business License" (KA-09400, published 18 June 2026) and Dubai Land Department "Register / Renew Tenancy Contract".
// CORRECTED on 29 Dec 2026: the earlier text gave AED 200 as the fee for issuing a GDRFA establishment card. The GDRFA service page showed no
//   base fee for that service on 23, 28 and 29 Dec 2026, so the figure was removed. (AED 200 is the fee GDRFA lists for a residence permit.)
// Not stated on purpose: the AED 3,000 bank guarantee that u.ae still lists (MOHRE's work permit page does not list it), the "Ta'qeem fees"
//   line on MOHRE's establishment card page (not explained there), ICP fines, medical test and Emirates ID fees (pages not opened in this run),
//   and MOHRE's rules on how many PRO cards one person may hold.
// Figures are "as of December 2026" and name their source. Re-check the official page before changing a number.
// The blog guides on this topic (content/posts/pro-services-in-dubai-uae-business-setup-consultancy and two others) explain PRO work in general;
//   this page is the service page.

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-29',
  lead: `Company PRO services in Dubai cover the government paperwork a company has to keep up: its trade licence, its labour and immigration files, work permits, residence visas, Emirates IDs and renewals. Efficient Group of Companies acts as the PRO for companies in Dubai. We prepare, type, submit and follow up each application with DET, MOHRE, GDRFA and the other authorities, so your own staff do not spend their days at service centres.`,
  sections: [
    {
      h: `Company PRO services in Dubai: the short answer`,
      p: `PRO stands for Public Relations Officer: the person who represents a company before government departments. Every company with employees needs this work done, whether by its own PRO or by an outside firm. These are the facts most owners ask for first, each explained further down with its source.`,
      list: [
        `Two company files come first: an establishment file with the Ministry of Human Resources and Emiratisation (MOHRE) and an establishment card with GDRFA Dubai, the immigration authority.`,
        `MOHRE lists 2 working days for its establishment card, and GDRFA Dubai lists 48 hours for its card (as of December 2026).`,
        `A work permit for a worker from abroad is valid for two years. MOHRE lists AED 250, AED 1,200 or AED 3,450 for issuing it, by company category, plus AED 50 for the application.`,
        `A private sector residence permit is valid for two years. GDRFA Dubai lists a fee of AED 200, plus AED 10 knowledge dirham and AED 10 innovation dirham.`,
        `A PRO card is optional. MOHRE describes it as a subsidiary procedure, so a company can use an outside PRO firm.`,
        `The government fee is the same whoever submits the application. Our service fee is shown separately on the quotation.`,
      ],
      note: `Decisions on every application are made by the authorities. For background on how PRO work is organised, read our guide to <a href="/2025/08/10/pro-services-in-dubai-uae-business-setup-consultancy/">in-house and outsourced PRO services in Dubai</a>.`,
    },
    {
      h: `What does a PRO do for a company?`,
      list: [
        `Opens and updates the company's MOHRE establishment file and its immigration establishment card`,
        `Applies for work permits, job offers and labour contracts, entry permits, residence visas and Emirates IDs for employees`,
        `Arranges medical fitness tests and <a href="/medical-and-id-typing/">medical and Emirates ID typing</a>`,
        `Renews and cancels visas and work permits when staff join or leave`,
        `Renews and amends the <a href="/trade-license-renewal/">trade licence</a> with the economic department`,
        `Processes <a href="/family-dependents-visa/">family visas</a> for owners and employees`,
        `Handles attestation, translation and <a href="/documents-clearing-services/">document clearing</a>`,
        `Follows up applications, pays government fees on the company's behalf and reports back`,
      ],
    },
    {
      h: `Which government authorities does a company deal with?`,
      list: [
        `Department of Economy and Tourism (DET): the trade licence, its renewal and amendments. See <a href="/dubai-economic-dept-services/">Dubai Economic Department services</a>.`,
        `Ministry of Human Resources and Emiratisation (MOHRE): the establishment file, work permits, job offers, labour contracts and quotas. Its service centres are known as Tasheel. See <a href="/tasheel-services/">Tasheel services</a> and <a href="/labour-services/">labour services</a>.`,
        `GDRFA Dubai, the Dubai immigration authority: establishment cards, entry permits and residence permits. Its service centres are called Amer. See <a href="/amer-services/">Amer services</a> and <a href="/uae-immigration-services/">immigration services</a>.`,
        `Federal Authority for Identity, Citizenship, Customs and Port Security (ICP): the Emirates ID.`,
        `Domestic worker services: see our <a href="/tadbeer-services/">Tadbeer services</a> page.`,
        `Health authorities and municipalities: medical fitness tests and the <a href="/occupational-health-card/">occupational health card</a>.`,
      ],
      note: `Each authority has its own system, forms and fees. A PRO knows which application goes where and in what order, which is most of the value.`,
    },
    {
      h: `What is an establishment card, and why are there two?`,
      p: `People use "establishment card" for two different registrations, and a company that hires staff needs both. A trade licence alone is neither of them.`,
      list: [
        `MOHRE establishment card: registers the company, its owners, its authorised signatories and its activity with the Ministry, and gives it an establishment number linked to the licence. It is needed before any work permit.`,
        `Immigration establishment card: issued by GDRFA Dubai. It registers the company in the immigration system so that it can apply for entry permits and residence permits.`,
      ],
      note: `The two files are linked. MOHRE asks for a copy of the immigration establishment card that shows the owners and authorised signatories, and says the signatory must also be authorised with the immigration authority. A name that differs between the two files is a common reason for a returned application, so we compare them before anything is submitted.`,
    },
    {
      h: `What does MOHRE ask for to open the establishment file?`,
      p: `According to MOHRE's service page for the establishment card (as of December 2026), the conditions and documents are:`,
      list: [
        `A valid trade licence that shows the activity and the address.`,
        `Both sides of the Emirates ID of the owner, or the residence visa for an expatriate owner.`,
        `The partners' addendum from the economic department, if the licensees' names are not on the licence.`,
        `A copy of the immigration establishment card showing the owners and authorised signatories.`,
        `A valid and approved rental contract, except for instant licences.`,
        `The licensee must be at least 18 years old.`,
        `Time: 2 working days. Channels: the MOHRE website and app, service centres and Tawseel.`,
        `Fees: MOHRE says the service is free through its website and app apart from the government fees, and that a business centre may charge a commission of up to AED 72. The fees shown do not include tax and collection charges.`,
      ],
      note: `MOHRE announced on 9 February 2026 that the establishment card is now processed automatically when the licence request is submitted to the economic department, and that the establishment file is updated at once when the licence data changes. For a new company this can mean the labour file already exists and needs checking, not opening from nothing. We check that the file exists, that it is active and that the signatories are right.`,
    },
    {
      h: `How much does the GDRFA establishment card cost?`,
      p: `GDRFA Dubai's service page for the establishment card of private sector and free zone institutions does not show a base fee for issuing the card (checked on 29 December 2026). It does list these charges and details:`,
      list: [
        `If the application is submitted through an Amer centre: AED 100 is added.`,
        `Collection commission: AED 20 on each transaction through Commercial Bank of Dubai, and AED 50 for businesses through the payment provider.`,
        `Documents: a copy of the appendix with the partners' names, passport copies of the authorised signatories, and a notarised authorisation where a manager is authorised to sign.`,
        `Channels: the GDRFA website and smart application, a Customer Happiness Centre or an Amer centre.`,
        `Expected time: 48 hours.`,
      ],
      note: `Because the issuing fee is not published on the page, we confirm the exact amount in the system when we apply and show it on your receipt. Changing the card later has a published fee: GDRFA lists AED 100 plus 5% VAT for amending an establishment card, with AED 10 knowledge dirham, AED 10 innovation dirham and an AED 50 service fee, and an expected time of 48 hours.`,
    },
    {
      h: `Is the e-signature card still needed?`,
      p: `For years a company needed an electronic signature card from MOHRE before it could apply for work permits, and the UAE Government portal still describes that step. MOHRE's own announcement of 9 February 2026 says the card has been replaced.`,
      list: [
        `A free "Electronic Authorisation Service" in the MOHRE app now takes the place of the electronic signature.`,
        `MOHRE says it takes 2 minutes, where the e-signature service took 3 days, with no documents and no visit.`,
        `Work permit quotas are now given to establishments instantly, where the process used to take up to 10 days.`,
      ],
      note: `If your company was set up before 2026, your file may still show an older signature card. We check what the MOHRE system shows for your establishment and set up the authorisation in the current way.`,
    },
    {
      h: `What is a PRO card, and does my company need one?`,
      p: `A PRO card is issued by MOHRE to the person who will submit the company's labour transactions. MOHRE describes it as a subsidiary, optional procedure linked to opening and updating the establishment file. According to its service page (as of December 2026):`,
      list: [
        `The person must have an official file with the Ministry and a valid work permit, and be of good conduct.`,
        `The application is made by the establishment's owner and authorised signatory.`,
        `Documents: a police clearance certificate and a personal photo.`,
        `Fees: service provider fees of AED 40, and a business centre may charge a commission of up to AED 72. Tax and collection charges are not included.`,
        `Time: 2 working days.`,
      ],
      note: `GDRFA Dubai has its own "representative's card" service for the private sector and free zones. Its service page asks for a letter from the concerned authority that states the authorised signatories and a certificate of good conduct, says the representative's residence must be with the company he works for, and shows an expected time of 48 hours, with AED 100 added at an Amer centre. A small company does not have to employ its own PRO: it can appoint an outside PRO firm such as ours.`,
    },
    {
      h: `How does a new employee get a work permit and visa?`,
      p: `For a mainland company the order below follows the UAE Government portal and MOHRE. Our <a href="/employment-visa/">employment visa</a> page explains the employee's side.`,
      list: [
        `Job offer: the employer issues the official MOHRE job offer. It is in Arabic and English, with a third language the worker understands if needed, and both sides sign it.`,
        `Work permit application: the authorised signatory applies to MOHRE with the signed offer. MOHRE lists 2 working days for the service.`,
        `Payment: u.ae says the approval is valid for 60 days. If the fees are not paid in that time, it is cancelled and a new application is needed.`,
        `Entry permit: the company applies through its GDRFA file. u.ae says the work entry permit is valid for two months.`,
        `Inside those two months: the employee takes the medical fitness test and applies for the Emirates ID.`,
        `Contract: the employment contract, based on the signed offer, must be submitted to MOHRE within 14 days of the employee's arrival, or of the change of status for a person already in the UAE.`,
        `Residence permit: GDRFA Dubai issues it for two years, renewable. It asks for the passport copy, a recent photo on a white background and the approved medical examination for anyone over 18.`,
      ],
      note: `Under the labour law a contract is for a fixed term of up to three years and can be renewed. u.ae describes a platform called the Work Bundle that joins these steps. It says the bundle cuts the process from 15 steps to 5, the documents from 16 to 5, and the visits from 7 to 2. We track each employee's expiry dates and start the renewal before they lapse.`,
    },
    {
      h: `What does MOHRE check before it issues a work permit?`,
      p: `MOHRE's service page for a new work permit from overseas lists these conditions and documents (as of December 2026):`,
      list: [
        `The establishment has quota available.`,
        `The trade licence is valid and has no violation that suspends the establishment's work.`,
        `The application is submitted by the authorised signatory.`,
        `The worker is 18 or older and does not hold an active work permit.`,
        `A clear colour photo on a white background, and a passport copy valid for at least six months.`,
        `The official job offer signed by the employer and the employee.`,
        `Academic certificates by skill level: a bachelor's degree or higher for levels 1 and 2, a diploma or higher for levels 3 and 4, a high school certificate for level 5, and no certificate for levels 6 to 9.`,
        `A professional licence for regulated jobs, such as doctors, nurses, teachers, fitness trainers and advocates.`,
      ],
      note: `u.ae adds that the worker's occupation must fit the activity of the establishment, and that qualifications from abroad must be authenticated by the UAE Ministry of Foreign Affairs. We check the job title against your licence activity before the offer is typed, because a title that does not fit is slow to correct later.`,
    },
    {
      h: `Which work permit does my company need?`,
      p: `According to u.ae, MOHRE has 13 types of work permit for establishments registered with it. These are the ones companies ask us about most:`,
      list: [
        `Recruiting a worker from outside the UAE: valid for 2 years.`,
        `Transfer of a worker from another establishment: valid for 2 years.`,
        `A resident on family sponsorship, hired from inside the UAE: valid for 2 years.`,
        `Golden visa holder: valid for 2 years.`,
        `Temporary work permit: a worker already in the UAE is assigned to another company for a limited period.`,
        `Mission work permit: a worker from abroad for a temporary job or a project with a fixed end.`,
        `Part-time work permit: fewer hours or days than a full-time employee.`,
        `Juvenile work permit: for workers aged 15 to 18, valid for 1 year.`,
      ],
      note: `Choosing the right permit at the start saves a cancelled application. For example, a resident who is on a family member's visa is hired from inside the UAE with the family sponsorship permit.`,
    },
    {
      h: `How much do work permits and residence visas cost in government fees?`,
      p: `These are the government fees the authorities publish, as of December 2026. They are paid to the authority and are the same whoever submits the application.`,
      list: [
        `MOHRE work permit application: AED 50 for every company category.`,
        `MOHRE work permit for two years: AED 250 for category 1, AED 1,200 for category 2 and AED 3,450 for category 3.`,
        `Company category: u.ae says the cost of issuing and renewing a permit ranges from AED 250 to AED 3,450 by the company's classification, and that companies with a history of violations are placed in category C.`,
        `Business centre commission: MOHRE caps it at AED 72 for each service in the permit package.`,
        `GDRFA Dubai residence permit for the private sector: AED 200, plus AED 10 knowledge dirham and AED 10 innovation dirham, and an AED 500 fee when the person is inside the country.`,
        `Renewal of that residence permit: AED 200 plus the same extra charges. GDRFA notes that the fee rises by AED 100 a year when the residence period is longer than two years.`,
        `Expected time for a residence permit or its renewal: 48 hours (GDRFA Dubai).`,
      ],
      note: `MOHRE states that its listed fees do not include tax and collection charges. The medical test, the Emirates ID and health insurance are paid separately to their own providers, and we show the current amounts on your quotation.`,
    },
    {
      h: `What can stop or delay a company's applications?`,
      p: `The UAE Government portal explains when MOHRE refuses, cancels or suspends work permits. Knowing the list helps a company keep its file clean.`,
      list: [
        `The establishment gave incorrect documents.`,
        `The establishment is fictitious or does not carry out its registered activity.`,
        `The establishment does not comply with the Wages Protection System or other labour rules.`,
        `New permits can be suspended for breaking the rules on fees and fines, or for failing to provide labour accommodation where the rules require it.`,
        `A work permit is cancelled only after the worker has received all entitlements and any fines for late issue or renewal are settled.`,
      ],
      note: `On the immigration side, GDRFA Dubai states a period of 60 days to stay in the country after a residence permit expires or is cancelled. If fines have already built up, see our <a href="/fine-reduce-services/">fine reduction</a> service, and for employees who have left without notice, our <a href="/absconding-removal-services/">absconding</a> service.`,
    },
    {
      h: `In-house PRO or outsourced PRO: which is better?`,
      list: [
        `In-house PRO: a full-time employee with a salary, a visa, insurance and end-of-service cost, plus a PRO card. It suits large companies with daily transactions.`,
        `Outsourced PRO: you pay per transaction or a monthly retainer, with no visa or salary cost. It suits small and medium companies with occasional work.`,
        `Continuity: an outside firm does not go on leave or resign in the middle of your renewals.`,
        `Knowledge: a firm that submits applications every day sees rule and system changes as they happen, such as the 2026 change to the e-signature card.`,
        `Control: with either option, ask for the government receipt for every fee, so you always see what the authority charged.`,
      ],
      note: `We work both ways: single transactions when you need them, or a monthly arrangement that covers the routine work for a fixed fee.`,
    },
    {
      h: `Which documents does a company usually need to provide?`,
      list: [
        `Trade licence copy, and the partners' list if the names are not on the licence`,
        `Immigration establishment card and MOHRE establishment number`,
        `Passport and Emirates ID copies of the owners or the authorised signatory, and a notarised authorisation if a manager signs`,
        `Tenancy contract and Ejari`,
        `For each employee: a passport copy valid for at least six months and a colour photo on a white background`,
        `For skilled positions: the academic certificate for the skill level, authenticated if it was issued abroad, and a professional licence where the job needs one`,
        `The signed job offer for new employees`,
        `An authorisation for us to submit on the company's behalf`,
      ],
    },
    {
      h: `A simple PRO calendar for your company`,
      p: `Most problems come from dates nobody was watching. These are the items we put on every client's calendar:`,
      list: [
        `Trade licence: Invest in Dubai states that a mainland licence is valid for one year from the date of issue.`,
        `Tenancy contract and Ejari: renewed before the licence. Dubai Land Department lists Ejari at AED 177.75 online or AED 220 at a trustee centre.`,
        `Immigration establishment card and MOHRE establishment file: kept valid and updated when owners or signatories change.`,
        `Work permits: two years for the standard types, so each employee has a renewal date.`,
        `Residence permits and Emirates IDs: two years for a private sector residence permit, for the employee and then for family members.`,
        `Job offers and contracts: the contract goes to MOHRE within 14 days of arrival or status change.`,
        `Medical insurance and health cards: kept valid for each employee.`,
        `Cancellations: when an employee leaves, the work permit and the residence permit are cancelled promptly, so the file stays clean and quota is freed.`,
      ],
      note: `If you send us your licence and a list of your staff, we build this calendar for you at no charge and tell you which dates are closest.`,
    },
    {
      h: `Common mistakes that cause rejections`,
      list: [
        `Signatory names that differ between the MOHRE file and the immigration establishment card.`,
        `An expired trade licence, Ejari or establishment card at the time of applying.`,
        `No quota available for a new work permit.`,
        `A job title that does not fit the company's licensed activity.`,
        `Certificates for skilled positions that are missing or not authenticated.`,
        `A passport with less than six months of validity, or a photo that is not on a white background.`,
        `Letting the 60 days after a work permit approval pass without paying the fees.`,
        `Letting the two-month entry permit run out before the medical test and Emirates ID are done.`,
        `Applying for a new permit for a worker who still holds an active permit with another company.`,
      ],
    },
    {
      h: `Checklist before you hand over your PRO work`,
      list: [
        `Valid trade licence and Ejari`,
        `MOHRE establishment number and the name of the authorised signatory`,
        `Immigration establishment card copy`,
        `A list of all staff with passport, work permit and residence permit expiry dates`,
        `Any open fines, blocks or pending applications you already know about`,
        `Who in the company approves payments and signs job offers`,
        `Whether you want single transactions or a monthly arrangement`,
      ],
    },
    {
      h: `How our PRO service works`,
      list: [
        `Free consultation: you tell us what the company needs, and we list the applications, the documents and the cost.`,
        `File check: we check the MOHRE file, the immigration card and the licence before any new application.`,
        `Document check: we check every paper before it goes to the authority.`,
        `Typing and submission: we type and submit the application through the right channel, such as the MOHRE and GDRFA systems, Tasheel or Amer.`,
        `Follow-up: we track the application and deal with any request from the authority.`,
        `Delivery: you receive the permit, visa or card, with the government receipt.`,
        `Reminders: we record the expiry date and contact you before the renewal is due.`,
      ],
    },
    {
      h: `How much do PRO services cost?`,
      p: `The cost has two parts: the government fee, which the authority sets and which is the same whoever submits the application, and our service fee. The government fee depends on the transaction, the company's category with MOHRE and the channel used. We quote both parts separately before we start and give you the government receipt afterwards. For companies with regular work, a monthly PRO arrangement is usually cheaper than paying per transaction.`,
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Dubai, working since 2010. We are not a government office, an employer or a sponsor. We are the PRO for companies across Dubai: new companies that need their files opened after <a href="/business-setup/">business setup</a>, and established companies that want renewals and staff visas handled without delay. If you need the workers too, see our <a href="/manpower-supplier-in-uae/">manpower supply service</a>. Decisions on every application are made by the authorities, and no PRO can promise an approval or a processing time. What we do promise is a complete, carefully checked application, honest fees and an answer when you message us.`,
    },
    {
      h: `Company PRO services: frequently asked questions`,
      html: faq([
        [`What are PRO services in Dubai?`, `PRO services are the handling of a company's government transactions: the trade licence, the MOHRE establishment file, the immigration establishment card, work permits, residence visas and Emirates IDs. A PRO prepares each application, submits it through the right system and follows it up until the document is issued.`],
        [`Does my company need its own PRO?`, `No. MOHRE describes the PRO card as a subsidiary, optional procedure. A company can employ its own PRO, or it can appoint an outside PRO firm to prepare and submit its transactions. Small and medium companies usually choose the second option because they have only occasional work.`],
        [`What is an establishment card?`, `It is a company's registration with an authority. The MOHRE establishment card opens the labour file needed for work permits. The GDRFA Dubai establishment card registers the company with immigration, so that it can apply for entry permits and residence permits. A company with staff needs both.`],
        [`How much is the establishment card fee in Dubai?`, `GDRFA Dubai's service page shows no base fee for issuing the card as of December 2026. It lists AED 100 extra at an Amer centre and collection commissions. Amending a card costs AED 100 plus VAT and small charges. We confirm the issuing fee in the system when we apply.`],
        [`How much does a work permit cost in the UAE?`, `MOHRE lists AED 50 for the application and AED 250, AED 1,200 or AED 3,450 for a two-year work permit, depending on the company's category, as of December 2026. Tax and collection charges are extra, and a business centre may charge up to AED 72 per service.`],
        [`How long does a work permit and residence visa take?`, `MOHRE lists 2 working days for a new work permit and GDRFA Dubai lists 48 hours for a private sector residence permit, as of December 2026. These are the authorities' expected times for complete applications. The medical test, the Emirates ID and document attestation add their own time.`],
        [`What is the difference between Tasheel and Amer?`, `Tasheel centres handle MOHRE labour services, such as establishment files, work permits and labour contracts. Amer centres handle GDRFA Dubai immigration services, such as establishment cards, entry permits and residence permits. Most services are also available online, and a PRO chooses the channel that suits the case.`],
        [`Can you handle PRO work for free zone companies?`, `Yes. GDRFA Dubai's establishment card service covers free zone companies as well as the private sector. Employment approvals inside a free zone follow that zone's own process, so we confirm the steps with the zone's authority before we start any application.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page, all checked on 29 December 2026. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://www.mohre.gov.ae/en/services/issuance-of-establishment-card-2022`, `MOHRE: Issuance of an establishment card`],
        [`https://www.mohre.gov.ae/en/services/issuance-of-a-public-relations-officer-card-pro-2022`, `MOHRE: Issuance of a PRO card`],
        [`https://www.mohre.gov.ae/en/services/recruiting-a-worker-from-overseas-2022`, `MOHRE: Issuance of a new work permit from overseas`],
        [`https://www.mohre.gov.ae/en/media-center/news/9/2/2026/mohre-launches-range-of-services-eliminating-most-required-documents-in-person-visits-and`, `MOHRE: services changed under the Zero Government Bureaucracy programme (9 February 2026)`],
        [`https://www.gdrfad.gov.ae/en/services/0bae0953-6749-11ea-0320-0050569629e8`, `GDRFA Dubai: Establishment card for the private sector and free zones`],
        [`https://gdrfad.gov.ae/en/services/bf4095ea-56e2-11ea-0320-0050569629e8`, `GDRFA Dubai: Issuing residence permits for the private sector`],
        [`https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/work-permits`, `UAE Government portal: Work permits`],
        [`https://u.ae/en/information-and-services/business/doing-business/doing-business-on-the-mainland/recruiting-on-the-mainland-`, `UAE Government portal: Recruiting on the mainland`],
        [`https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/expatriates-employment-in-private-sector`, `UAE Government portal: Job offers and the employment process`],
      ]),
    },
  ],
};

export default page;
