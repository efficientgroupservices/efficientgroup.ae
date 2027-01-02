// Employment visa in the UAE (long service page, 2,500+ words). Written on 30 Dec 2026 (Dubai date) from these official pages, all opened that day:
//   MOHRE "Issuance of a New Work Permit - Overseas", "Issuance of a New Work Permit - Transfer Work Permit",
//     "Issuance of a New Work Permit - Dependents Sponsored by Family Members" and "Issuance of a New Work Permit - Temporary Work Permits"
//     (all four: page metadata modified 29 Dec 2026).
//   GDRFA Dubai "Issuing residence permits for the private sector" and "Renewing a residence permit for the private sector"
//     (service details updated 02/10/2023) and the GDRFA Dubai FAQ page.
//   ICP "Issuing Residency Permit" and "New Identity Card Issuance" (both last updated 11 December 2024).
//   Emirates Health Services "Examination of Medical Fitness for Residency Visa" (page metadata modified 23 Dec 2026).
//   u.ae "Work visa" (updated 7 Aug 2026), "Work permits" (19 Oct 2026), "Recruiting on the mainland" (27 Oct 2026), "Preparing to work" (24 Sep 2026),
//     "Job offers and the employment process" (14 Oct 2026), "Employment of expatriates in privately held companies", "Emirates ID" (17 Feb 2026),
//     "Health conditions for UAE residence visa" (9 Nov 2026), "General provisions for the residence visa" (28 Sep 2026), "Green visa" (28 Jul 2026),
//     and the text of Federal Decree-Law No. 33 of 2021 published on u.ae (Articles 6, 9 and 13).
// Could NOT be opened on 30 Dec 2026: GDRFA Dubai "Visa Issuance for Foreigners linked with Job Contract" (the work entry permit service), the MOHRE FAQ
//   page (page not found) and the MOHAP medical fitness page. So the page gives NO figure for the entry permit fee and says where to check it.
// Not stated on purpose: the AED 3,000 bank guarantee and the electronic signature card that u.ae "Recruiting on the mainland" still describes
//   (MOHRE's own work permit page lists neither), GDRFA's cancellation fees (the FAQ page showed answers without their questions), the list of countries
//   whose workers add a national ID copy (the page only says "certain countries"), and the three-year contract term (not re-checked against the latest law).
// Where official pages differ, the page says so: 60 days from entry (ICP) against one month (u.ae "Preparing to work"); a 60-day grace period (GDRFA)
//   against "up to 6 months according to category" (u.ae); two years (GDRFA, u.ae "Work visa") against "two years or one year" (u.ae expatriates page).
// Figures are "as of December 2026" and name their source. Re-check the official page before changing a number.
// No blog guide on this site covers the employment visa itself, so nothing was corrected under "When a guide disagrees with today's official figures".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-30',
  lead: `An employment visa in the UAE is the residence visa that an employer sponsors so that a foreign worker can live and work here legally. In the private sector it rests on a work permit from the Ministry of Human Resources and Emiratisation (MOHRE), and the UAE Government portal u.ae says the standard work visa is valid for two years and renewable. Efficient Group of Companies prepares and follows up each step for employers in Dubai, from the job offer and the work permit to the medical test, the Emirates ID and the residence permit.`,
  sections: [
    {
      h: `Employment visa in the UAE: the short answer`,
      p: `People say "employment visa" for a chain of documents that two authorities issue one after the other. These are the facts most readers ask for first. Each one is explained further down with its source.`,
      list: [
        `The employer applies, not the worker. u.ae states that "the employer must apply for the standard work visa", and the labour law forbids charging the worker for the costs of recruitment and employment.`,
        `The work permit comes first. MOHRE issues it for two years and lists 2 working days for the service, as of December 2026.`,
        `MOHRE's fee for a two-year work permit is AED 250, AED 1,200 or AED 3,450, depending on the company's category, plus AED 50 for the application.`,
        `The residence permit comes last. GDRFA Dubai issues it for two years and lists a fee of AED 200 plus two AED 10 charges, with an expected time of 48 hours.`,
        `In between come the entry permit, the medical fitness test (AED 250 for employees at Emirates Health Services) and the Emirates ID (AED 100 for each year of residence).`,
        `After the worker enters the UAE the clock runs: the Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) gives 60 days from entry to finish the residence permit.`,
      ],
      note: `Every decision is made by the authorities, and no consultant can promise an approval or a processing time. What a consultant can do is send a complete, correct file the first time.`,
    },
    {
      h: `What is an employment visa, and is it the same as a work permit?`,
      p: `No. They are two different documents from two different authorities, and a worker in the private sector needs both. It helps to know which one you are waiting for.`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Document</th><th>Who issues it</th><th>What it allows</th></tr></thead><tbody>
<tr><td>Work permit</td><td>MOHRE, for companies registered with it</td><td>The right to work for that employer. According to u.ae, working without a valid work permit is illegal under Article 6 of the labour law.</td></tr>
<tr><td>Entry permit</td><td>The immigration authority: GDRFA in Dubai, ICP in the other emirates</td><td>Entry to the UAE for work. u.ae says a work entry permit is valid for two months.</td></tr>
<tr><td>Residence permit (the "employment visa")</td><td>GDRFA Dubai or ICP</td><td>The right to live in the UAE. GDRFA Dubai issues it to private sector workers for two years, renewable.</td></tr>
<tr><td>Emirates ID</td><td>ICP</td><td>The identity card every resident must hold. Its application is linked to the residence permit.</td></tr>
</tbody></table></div>`,
      note: `In everyday speech the "employment visa" is the residence permit sponsored by the employer. On this page we use the term for the whole chain, because one missing link stops the rest.`,
    },
    {
      h: `Who applies for an employment visa: the employer or the worker?`,
      p: `The employer. This is the point that protects job seekers most, so it is worth reading slowly.`,
      list: [
        `u.ae states that the employer must apply for the standard work visa. GDRFA Dubai's FAQ says the same about Dubai: if you come as an employee, your visa can only be applied for by your employer.`,
        `MOHRE's work permit service is for employers: the application must be submitted by the authorised signatory of an establishment registered with the Ministry.`,
        `Article 6 of Federal Decree-Law No. 33 of 2021 says an employer may not recruit or employ a worker before obtaining a work permit from the Ministry.`,
        `The same article forbids the employer to charge the worker for the fees and costs of recruitment and employment, directly or indirectly.`,
      ],
      note: `So nobody can sell you an employment visa. A real one always starts with a real employer and a job offer on MOHRE's official form. Two routes do not need an employer as sponsor: the <a href="/green-visa/">Green visa</a>, which u.ae describes as a five-year residence for skilled workers, freelancers and investors without a sponsor, and a work permit for a resident who is already sponsored by family, explained below.`,
    },
    {
      h: `Who can get an employment visa?`,
      p: `The conditions sit partly on the employer and partly on the worker. MOHRE's service page for a new work permit from overseas lists them (as of December 2026):`,
      list: [
        `The establishment has a valid licence, with no registered violation that suspends its operations.`,
        `The establishment has an electronic quota available for the new worker.`,
        `The application is submitted by the establishment's authorised signatory.`,
        `The worker is 18 or older.`,
        `The worker does not hold another active work permit.`,
        `A worker in a specialised profession, or in any profession that needs a licence, meets the requirements of the laws for that profession.`,
      ],
      note: `u.ae adds that the worker's occupation must match the company's business activity. On the immigration side, u.ae's general rules say applicants aged 18 and over must pass a medical test and a security check and apply for an Emirates ID.`,
    },
    {
      h: `Which documents do I need for an employment visa?`,
      p: `The list is shorter than most people expect, but each item has a detail that causes returns. For the work permit, MOHRE asks for:`,
      list: [
        `A clear colour photo of the worker with a white background.`,
        `A copy of the passport, valid for at least six months.`,
        `The official job offer form issued by the Ministry, signed by the employer and the worker.`,
        `The academic certificate that matches the skill level of the job (see the table below).`,
        `A professional licence from the competent authority where the job needs one. MOHRE gives doctors, nurses, teachers, fitness trainers and advocates as examples.`,
        `For workers from certain countries, a clear copy of both sides of their valid national ID card. We tell you if this applies to your case.`,
      ],
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Skill level of the job</th><th>Certificate MOHRE asks for</th></tr></thead><tbody>
<tr><td>Levels 1 and 2</td><td>Bachelor's degree or higher</td></tr>
<tr><td>Levels 3 and 4</td><td>Diploma or higher</td></tr>
<tr><td>Level 5</td><td>High school certificate</td></tr>
<tr><td>Levels 6 to 9</td><td>No certificate required</td></tr>
</tbody></table></div>`,
      note: `MOHRE also notes that a worker who earns less than AED 4,000 a month, or who has no degree, is not counted as skilled. According to u.ae, certificates from abroad are authenticated in the country of origin by its foreign ministry and then by the UAE embassy or consulate there, and its page on recruiting lists qualifications authenticated by the UAE Ministry of Foreign Affairs among the employer's documents. Our <a href="/documents-clearing-services/">documents clearing</a> team handles attestation and legal translation. For the residence permit, GDRFA Dubai asks for a copy of the passport, a recent photo on a white background and, for anyone over 18, the approved medical examination.`,
    },
    {
      h: `How do I get an employment visa step by step?`,
      p: `This is the order for a worker who is hired from outside the UAE by a mainland company in Dubai. The official channel is named at each step.`,
      list: [
        `Step 1. Job offer: the employer issues the offer on MOHRE's official form. u.ae says it must be in Arabic and English and in a third language the worker understands, with the annex from MOHRE's website, and that the employer must make sure the worker has read and understood it.`,
        `Step 2. Work permit application: the authorised signatory logs in with UAE Pass on MOHRE's website or app, or uses a business service centre, enters the details, attaches the documents and pays. MOHRE lists 2 working days.`,
        `Step 3. Entry permit: the employer applies to the immigration authority (GDRFA in Dubai). u.ae says the work entry permit is valid for two months.`,
        `Step 4. Arrival: the worker enters the UAE on the entry permit. From this day ICP counts 60 days to finish the residence permit.`,
        `Step 5. Medical fitness test: the worker attends an approved medical fitness centre. Emirates Health Services (EHS) lists 24 hours for the result.`,
        `Step 6. Emirates ID: the application is made with ICP, and anyone aged 15 or over gives fingerprints and a signature at an ICP service centre.`,
        `Step 7. Employment contract: employer and worker sign the contract, which must be based on the signed offer. u.ae says it must reach MOHRE within 14 days of the worker's arrival.`,
        `Step 8. Residence permit: the employer applies to GDRFA Dubai with the passport copy, the photo and the medical result. GDRFA lists 48 hours. The Emirates ID card then arrives by courier.`,
      ],
      note: `u.ae also describes the Work Bundle, a single platform that joins the work permit, residency, Emirates ID, medical test and contract. It says the bundle cuts the process from 15 steps to 5 and the visits from 7 to 2. We use whichever channel fits your company. See our <a href="/tasheel-services/">Tasheel services</a> page for the MOHRE side.`,
    },
    {
      h: `What changes if the worker is already in the UAE?`,
      p: `Many new employees are already here: they are changing jobs, they live under a family visa, or they came to look for work. The route changes with the case.`,
      list: [
        `Changing employer: MOHRE issues a transfer work permit. Its page says the new application must be submitted within 90 days of the cancellation of the previous work permit, and the fees are the same as for a worker from abroad.`,
        `Sponsored by family: a company can hire a person who holds a valid residence under a relative's sponsorship, such as a spouse, son or daughter. MOHRE issues this permit for two years, needs no quota for it, and lists AED 50 for the application and AED 250 for issuing it. The residence stays with the family sponsor. See our <a href="/family-dependents-visa/">family visa</a> page.`,
        `Short assignment: a temporary work permit lasts 6 months and needs the approval of the current employer. MOHRE lists AED 50 in federal fees and says no quota is needed.`,
        `Change of status: a person who is inside the UAE can complete the new residence without leaving. ICP lists AED 500 for the status change, and GDRFA Dubai lists AED 500 as the fee inside the country.`,
        `On a visit or tourist visa: u.ae is clear that working while holding a visit or tourist visa is prohibited, paid or unpaid, and that workers and employers who break the rule face fines. The work permit must be issued before the first working day.`,
      ],
    },
    {
      h: `How much does an employment visa cost in government fees?`,
      p: `There is no single government price for an employment visa. Each authority charges for its own step. These are the fees on the official pages we opened in December 2026.`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Step</th><th>Government fee, as of December 2026</th><th>Source</th></tr></thead><tbody>
<tr><td>Work permit application</td><td>AED 50</td><td>MOHRE</td></tr>
<tr><td>Work permit for two years</td><td>AED 250 (category 1), AED 1,200 (category 2) or AED 3,450 (category 3)</td><td>MOHRE</td></tr>
<tr><td>Work permit at a business service centre</td><td>Centre commission capped at AED 72 for each service in the permit package</td><td>MOHRE</td></tr>
<tr><td>Work entry permit</td><td>Not stated here: we could not open GDRFA's fee page on the day we checked, so read the amount on its service page or ask us</td><td>GDRFA Dubai</td></tr>
<tr><td>Medical fitness test, employees and workers</td><td>AED 250, plus the centre's printing fee</td><td>Emirates Health Services</td></tr>
<tr><td>Emirates ID for a resident</td><td>AED 100 for each year of residence, plus AED 100 smart service fee</td><td>ICP</td></tr>
<tr><td>Residence permit, private sector, in Dubai</td><td>AED 200, plus AED 10 knowledge dirham and AED 10 innovation dirham</td><td>GDRFA Dubai</td></tr>
<tr><td>Applying from inside the UAE</td><td>AED 500 more</td><td>GDRFA Dubai and ICP</td></tr>
</tbody></table></div>`,
      note: `MOHRE says its fees do not include tax and collection charges, and that apart from the federal fees the service is free on its website and app. GDRFA adds that the residence fee rises by AED 100 a year when the residence is for more than two years. EHS charges AED 300 for workers in salons, barbershops, gyms and health facilities and AED 350 for private drivers, nursery supervisors and domestic workers, because a vaccination or an extra test is included. In the other emirates, ICP lists AED 100 for the application and AED 100 for each year of the residence permit. For the entry permit fee, check GDRFA Dubai's service "Visa issuance for foreigners linked with job contract", or ask us and we will read the current amount from the system.`,
    },
    {
      h: `Who pays for the employment visa, and what is our service fee?`,
      p: `The employer pays. Article 6 of Federal Decree-Law No. 33 of 2021 forbids an employer to charge the worker for the fees and costs of recruitment and employment, whether directly or indirectly. The words "directly or indirectly" matter: the cost should not come back to the worker through salary deductions either.`,
      list: [
        `Government fees: set by MOHRE, GDRFA, ICP and the health authority. They are the same whoever submits the application.`,
        `Our service fee: what Efficient Group of Companies charges the employer for preparing, typing, submitting and following up the applications.`,
        `Quotation: we show the two parts on separate lines before we start, and you receive the government receipts afterwards.`,
      ],
      note: `We do not publish a price list here, because the total depends on the company's category with MOHRE, whether the worker is inside or outside the UAE, and how many permits you need at once. Ask for a written quotation.`,
    },
    {
      h: `How long does an employment visa take?`,
      p: `The authorities publish an expected time for each step, not one time for the whole visa. As of December 2026 the official pages list:`,
      list: [
        `New work permit: 2 working days (MOHRE).`,
        `Medical fitness result: 24 hours (Emirates Health Services).`,
        `Private sector residence permit: 48 hours (GDRFA Dubai). ICP lists 2 days for its residence permit service.`,
        `Emirates ID card: 5 days (ICP), delivered by courier.`,
      ],
      note: `These times are for complete applications and are not promises. The slow parts are usually outside the system: attesting a degree abroad, the worker's travel, booking the medical test and correcting a returned application. The deadlines matter more than the speed. The entry permit is valid for two months. ICP says the residence permit must be issued within 60 days of entry, and overstaying after that brings a fine of AED 50 a day. Another u.ae page still tells new arrivals to finish within one month, so we treat the first 30 days as the working deadline.`,
    },
    {
      h: `What does the medical fitness test check?`,
      p: `The test confirms that a new resident is free from certain communicable diseases. EHS says it is needed for a new residence permit and for each renewal, for applicants aged 18 or over.`,
      list: [
        `What to bring: EHS asks for a passport photo and a valid passport or Emirates ID.`,
        `What is tested: u.ae names HIV and tuberculosis (TB) as examples of the diseases screened.`,
        `Extra tests for some jobs: u.ae lists syphilis and hepatitis B tests for nursery workers, domestic workers, food handlers and restaurant staff, and workers in salons, beauty centres and health clubs.`,
        `If TB is found: u.ae says the person receives a conditional fitness certificate and a one-year residence visa, and is treated in the UAE.`,
        `The result: the centre sends an electronic report, which goes into the residence application.`,
      ],
      note: `We book the appointment and type the application. See our <a href="/medical-and-id-typing/">medical and Emirates ID typing</a> page.`,
    },
    {
      h: `How long is an employment visa valid, and how is it renewed?`,
      p: `u.ae describes the standard work visa as valid for two years and renewable, and GDRFA Dubai issues the private sector residence permit for two years. One u.ae page notes that the residence can be for two years or one year, depending on the contract. The work permit from MOHRE is also issued for two years.`,
      list: [
        `Renewal: GDRFA Dubai renews the residence permit on the same terms as the first issue, for AED 200 plus the two AED 10 charges, with a new medical examination for anyone over 18. It lists 48 hours.`,
        `Emirates ID: it expires with the visa. u.ae says a card renewed more than one month after its expiry brings a fine of AED 20 a day, up to AED 1,000.`,
        `Time outside the UAE: under u.ae's general rules, a residence visa is cancelled automatically if the holder stays outside the UAE for more than 180 days in a row, with some exceptions.`,
        `Who renews: u.ae says the sponsor, here the employer, must renew the residence visa before it expires.`,
      ],
      note: `We keep an expiry calendar for each client company and start renewals early. This is part of our <a href="/company-pro-services/">company PRO services</a>.`,
    },
    {
      h: `What happens to the employment visa when the job ends?`,
      p: `The visa belongs to the job, so it is cancelled when the job ends. u.ae sets out the order:`,
      list: [
        `Normally only the sponsor can cancel a residence visa.`,
        `The employer first applies to MOHRE to cancel the labour contract and the work permit. The worker signs a letter confirming that all wages and end-of-service benefits have been received.`,
        `The employer then cancels the residence visa with the immigration authority. The Emirates ID is cancelled with it.`,
        `A worker who sponsors family members cancels their visas before his or her own.`,
      ],
      note: `After cancellation there is a grace period to leave the UAE or move to a new visa. GDRFA Dubai's page on renewing private sector residence states 60 days after expiry or cancellation, and u.ae says the period can be up to 6 months according to the resident's category. Check the date on your own cancellation paper. Do not sign that you have received your dues before you have received them.`,
    },
    {
      h: `What should an employee know about the contract and probation?`,
      p: `The visa and the contract are tied together, so a few labour rules belong on this page. They come from u.ae and from the text of Federal Decree-Law No. 33 of 2021.`,
      list: [
        `The contract follows the offer. u.ae says the employer may not change the signed offer unless the worker agrees and the change is within the law.`,
        `False details are costly. u.ae says giving the Ministry false information about an offer can bring a fine of up to AED 20,000.`,
        `Probation is six months at most, and a worker cannot be put on probation twice by the same employer (Article 9).`,
        `An employer who ends the contract during probation gives at least 14 days' written notice (Article 9).`,
        `Your passport stays with you. Article 13 says the employer must not withhold the worker's official documents.`,
      ],
    },
    {
      h: `Common mistakes that delay or stop an employment visa`,
      list: [
        `Starting work on a visit visa while the permit is "in process". The permit must come first.`,
        `A passport with less than six months of validity.`,
        `A photo that is not in colour or not on a white background.`,
        `A job title that needs a degree, with a certificate that is missing, unclear or not attested.`,
        `No professional licence for a licensed profession.`,
        `No quota left on the company's MOHRE file, or an expired trade licence.`,
        `A worker who still holds an active work permit with a previous employer.`,
        `An application submitted by someone who is not the authorised signatory.`,
        `Letting the entry permit or the 60 days after entry run out before the residence permit is issued.`,
        `Sending the contract to MOHRE late, or with terms that differ from the signed offer.`,
      ],
    },
    {
      h: `Employment visa checklist`,
      p: `Tick these before the first application is submitted. Four are for the employer and four for the worker.`,
      list: [
        `For the employer: valid trade licence, MOHRE establishment file and immigration establishment card`,
        `For the employer: quota available, and a job title that fits the licensed activity`,
        `For the employer: job offer on the MOHRE form, signed by both sides`,
        `For the employer: budget for the government fees, including the worker's medical test and Emirates ID`,
        `For the worker: passport valid for six months or more, and a colour photo on a white background`,
        `For the worker: degree or diploma attested where the skill level needs it, and a professional licence if the job needs one`,
        `For the worker: the cancellation paper of the last UAE visa or work permit, if there was one`,
        `For the worker: a copy of the signed offer and, later, of the contract, kept in a safe place`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is <a href="/manpower-supplier-in-uae/">manpower supply in the UAE</a> and recruitment, and we also handle work permits, visas, business setup and PRO services. For an employment visa we work for the employer:`,
      list: [
        `We check the company's files and quota, and the worker's documents, before anything is submitted.`,
        `We prepare the job offer and the work permit application for the authorised signatory.`,
        `We apply for the entry permit or the change of status, book the medical test and type the Emirates ID application.`,
        `We submit the contract and the residence permit application and follow each one until it is issued.`,
        `We record the expiry dates and remind you before each renewal.`,
      ],
      note: `We are not a government office, and we are not the worker's employer or sponsor. We do not sell job offers or visas. If you are a job seeker, the visa comes from the company that hires you, at no cost to you. If you are an employer, ask us for a written quotation with government fees and our fee on separate lines.`,
    },
    {
      h: `Employment visa in the UAE: frequently asked questions`,
      html: faq([
        [`Who applies for an employment visa in the UAE?`, `The employer applies. u.ae states that the employer must apply for the standard work visa, and MOHRE accepts a work permit application only from the authorised signatory of a registered establishment. A worker cannot apply for his or her own employment visa.`],
        [`How much does an employment visa cost in the UAE?`, `There is no single price. As of December 2026, MOHRE lists AED 50 plus AED 250, AED 1,200 or AED 3,450 for the work permit, EHS lists AED 250 for the medical test, ICP lists AED 100 a year for the Emirates ID, and GDRFA Dubai lists AED 200 for the residence permit.`],
        [`Who pays for the employment visa?`, `The employer pays. Article 6 of Federal Decree-Law No. 33 of 2021 forbids an employer to charge the worker for the fees and costs of recruitment and employment, directly or indirectly. So the cost should not be taken back from the worker through salary deductions either.`],
        [`How long does an employment visa take?`, `It depends on each step. As of December 2026, MOHRE lists 2 working days for the work permit, EHS 24 hours for the medical result, GDRFA Dubai 48 hours for the residence permit and ICP 5 days for the Emirates ID. Attestation and travel add their own time.`],
        [`How long is an employment visa valid?`, `Two years is the standard. u.ae describes the standard work visa as valid for two years and renewable, and GDRFA Dubai issues private sector residence permits for two years. The MOHRE work permit is also issued for two years. One u.ae page adds that the residence can be for one year, depending on the contract.`],
        [`Can I work on a visit visa while my employment visa is processed?`, `No. u.ae states that working while holding a visit or tourist visa is prohibited, whether the work is paid or unpaid, and that workers and employers who break the rule face fines. The work permit must be issued before you start work.`],
        [`Can I work if my husband or father sponsors my visa?`, `Yes, with a work permit. MOHRE issues a two-year work permit to a company that hires a person holding a valid family residence. It lists AED 50 for the application and AED 250 for issuing it, and the company needs no quota for it.`],
        [`What happens to my visa if I lose my job?`, `The employer cancels the work permit with MOHRE and then the residence visa. GDRFA Dubai states a grace period of 60 days after cancellation, and u.ae says it can be up to 6 months by category. After the grace period, ICP lists a fine of AED 50 a day.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page, all checked on 30 December 2026. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://www.mohre.gov.ae/en/services/recruiting-a-worker-from-overseas-2022`, `MOHRE: Issuance of a new work permit from overseas`],
        [`https://www.mohre.gov.ae/en/services/transfer-work-permit-2022`, `MOHRE: Transfer work permit`],
        [`https://www.mohre.gov.ae/en/services/work-permits-for-dependents-sponsored-by-family-members-2022`, `MOHRE: Work permit for dependants sponsored by family members`],
        [`https://gdrfad.gov.ae/en/services/bf4095ea-56e2-11ea-0320-0050569629e8`, `GDRFA Dubai: Issuing residence permits for the private sector`],
        [`https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e64`, `ICP: Issuing a residency permit`],
        [`https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e5a`, `ICP: New identity card issuance`],
        [`https://www.ehs.gov.ae/EN/services/services-directory/examination-of-medical-fitness-for-residency-visa`, `Emirates Health Services: Examination of medical fitness for a residency visa`],
        [`https://u.ae/en/information-and-services/visa-and-emirates-id/Types-of-visas/residence-visa-for-working-in-the-uae`, `UAE Government portal: Work visa`],
        [`https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/Job-offers-and-the-employment-process`, `UAE Government portal: Job offers and the employment process`],
      ]),
    },
  ],
};

export default page;
