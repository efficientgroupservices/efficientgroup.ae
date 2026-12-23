// Manpower supplier in UAE (long service page, 2,000+ words). Written 21 Dec 2026 from official pages opened that day:
//   MOHRE "Issuance of a New License for Temporary Employment and Mediation Agency" (mohre.gov.ae, page modified 19 Dec 2026)
//     and "Renewal of Recruitment/Temporary Employment and Mediation Agency License" (modified 21 Dec 2026).
//   Cabinet Resolution No. (1) of 2022, implementing regulation of Federal Decree-Law No. (33) of 2021 (MOHRE copy, unofficial translation):
//     Article 6 (work permit types), Article 9 (employment agencies) and Article 15 (working hours and overtime).
//   u.ae "Working hours and overtime" (updated 12 Aug 2026), "Labour accommodation" (12 Aug 2026), "Work permits" (19 Oct 2026),
//     "Payment of salaries/wages" (14 Oct 2026), "Insurance against defaulting/non-compliant employers" (7 Aug 2025),
//     "Protection of workers' rights" (15 Oct 2026) and "Getting a health insurance" (source line: MoHRE, 28 Oct 2025).
//   MOHRE "The Midday Break" guidance page and MOHRE news of 3 June 2025 on the 2025 midday break (fine amounts).
//   MOHRE "The Basic Health Insurance Scheme" guidance page (modified 18 Dec 2026).
// One search, one page: the blog guide /2024/10/30/manpower-supply-in-the-uae-meeting-workforce-demands-with-efficiency-and-expertise/
//   explains the rules in general. This page is the service page: how a request is handled, what the client prepares, what the rate covers.
// Not confirmed on an official page in this run, so not stated: any market rate per hour or per worker, and a penalty amount for
//   employing a worker without a permit (official pages opened today give different figures). Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-21',
  lead: `A manpower supplier in the UAE provides workers to your company for a project or a period, while the workers stay employed by the supplier, which holds their work permits and pays their wages. Efficient Group of Companies supplies civil, mechanical, electrical and plumbing workers, helpers and cleaners to companies in Dubai and the other emirates. This page explains how a request works with us, what you need to prepare, what the rate covers and which labour rules apply on your site.`,
  sections: [
    {
      h: `Manpower supplier in UAE: the short answer`,
      p: `Manpower supply is called "temporary employment and outsourcing" in UAE law. The main facts, with their official sources, as of December 2026:`,
      list: [
        `What it is: an agency employs the worker and makes him available to a third party, called the beneficiary. The worker's employment relationship is with the agency (Cabinet Resolution No. 1 of 2022, Article 9).`,
        `Who regulates it: the Ministry of Human Resources and Emiratisation (MOHRE), which licenses the agencies. The licence is renewed every year.`,
        `Contract: the law requires a contract between the agency and the beneficiary. That is the supply agreement you sign with us.`,
        `Normal working time: 8 hours a day or 48 hours a week, with overtime of up to 2 hours a day (u.ae).`,
        `Wages: paid by the employer through MOHRE's Wage Protection System. Wages for a month are due on the first day of the next month.`,
        `Summer rule: no work under the sun or in open places from 12:30 pm to 3:00 pm between 15 June and 15 September.`,
        `Price: there is no official rate. The rate depends on the trade, the number of workers, the period, the shift and who provides transport and accommodation. We quote in writing before any worker is sent.`,
      ],
      note: `For the general rules, read our guide to <a href="/2024/10/30/manpower-supply-in-the-uae-meeting-workforce-demands-with-efficiency-and-expertise/">how manpower supply works in the UAE</a>. This page is about the service itself.`,
    },
    {
      h: `Who uses a manpower supplier, and when does it make sense?`,
      p: `Companies come to us when the work is real but the need is temporary, uncertain or urgent. Typical cases:`,
      list: [
        `A contractor wins a project and needs extra trades for one phase, such as block work, shuttering, plastering or MEP first fix.`,
        `A facilities or maintenance company needs cleaners, technicians or helpers for a new site or a seasonal peak.`,
        `A factory, warehouse or workshop has an order that needs more hands for a few weeks or months.`,
        `A company needs cover while its own staff are on annual leave.`,
        `A company wants to try a trade or a team size before it hires permanently.`,
      ],
      note: `If the role is permanent and central to your business, hiring your own employee is often the better choice. In that case our <a href="/recruitment-services/">recruitment services</a> fit better than supply, and we will say so.`,
    },
    {
      h: `Which workers do we supply?`,
      p: `The trades below are the ones this page has always listed. Tell us the exact job, because "electrician" on a villa fit-out and "electrician" on an industrial shutdown are different people.`,
      list: [
        `Civil: workers for construction and infrastructure projects, for example masons, carpenters, steel fixers, plasterers, tile fixers and painters.`,
        `Mechanical: workers for mechanical installation and maintenance, for example fitters, fabricators and welders.`,
        `Electrical: electricians and electrical technicians for installation and maintenance work.`,
        `Plumbing: plumbers and pipe fitters for water supply and drainage work.`,
        `Helpers: general helpers for loading, site support and assistance to skilled trades.`,
        `Cleaning: cleaners for offices, buildings, sites and handover cleaning.`,
      ],
      note: `We supply workers for jobs inside the UAE. We do not select workers by nationality: what matters is the trade, the experience and a valid work permit. For repair jobs where you want the work done rather than workers supplied, see our <a href="/technical-and-maintenance-services/">technical and maintenance services</a>.`,
    },
    {
      h: `Manpower supply or recruitment: which one do I need?`,
      p: `MOHRE licenses two different agency activities, and they suit different needs.`,
      list: [
        `Temporary employment and outsourcing (manpower supply): the agency stays the employer. You get the worker for a period and pay the agency under a supply contract.`,
        `Mediation (recruitment): the agency brings the employer and the candidate together "without the agency becoming a party" to the employment contract. You become the employer and you hold the work permit.`,
        `Choose supply for short or uncertain needs, peaks and projects. You do not use your own work permit quota for these workers.`,
        `Choose recruitment for long-term roles, where a monthly supply rate over several years would cost more than employing the person yourself.`,
      ],
    },
    {
      h: `How does a manpower request work with us, step by step?`,
      list: [
        `Step 1: you send the requirement: trades, number of workers, site location, start date, expected duration, shift and working days.`,
        `Step 2: we confirm what we can provide and by when, and tell you plainly if a trade or a number is not available on your dates.`,
        `Step 3: we send a written quotation with the rate for each trade, the overtime terms and what is included (transport, accommodation, supervision, tools, safety equipment).`,
        `Step 4: both companies sign the supply agreement. UAE regulations require a contract between the agency and the beneficiary, so nothing starts on a verbal promise.`,
        `Step 5: before mobilisation you can ask for each worker's work permit and Emirates ID details, and we ask you for the site rules and induction requirements.`,
        `Step 6: the workers report to your site. Your supervisor directs the daily work, because the law defines the beneficiary as the party under whose supervision the worker is assigned.`,
        `Step 7: timesheets are signed by your site representative, usually daily or weekly, and the invoice is prepared from the approved timesheets.`,
        `Step 8: when the work ends or changes, you give the agreed notice and we demobilise, replace or extend the team.`,
      ],
      note: `We cannot promise a mobilisation date before we know the trades, numbers and site conditions. Once these are clear, the date goes into the agreement.`,
    },
    {
      h: `What do I need to send to get a quotation?`,
      list: [
        `A copy of your company's trade licence`,
        `The name and contact details of the person who will sign timesheets on site`,
        `Trades and number of workers for each trade`,
        `Site address, and whether it is inside a free zone, port, airport or other area that needs gate passes`,
        `Start date and expected duration, even if approximate`,
        `Shift pattern: day or night, hours per day, working days per week`,
        `Whether you provide transport, accommodation or meals, or expect us to`,
        `Any trade test, safety induction, medical or card requirement of the main contractor or site owner`,
      ],
      note: `A purchase order or signed quotation is normally needed before workers are sent. If your site needs passes or inductions, tell us early, because these are arranged with the site owner and take their own time.`,
    },
    {
      h: `What does the manpower supply rate cover, and what do government fees have to do with it?`,
      p: `No UAE authority publishes a price for supplied labour, and we will not put an invented figure on this page. What we can show is what stands behind a rate. As the employer, the supplier carries the costs of employing each worker, and several of them are official figures:`,
      list: [
        `Work permit: according to u.ae, issuing or renewing a work permit costs from AED 250 to AED 3,450, depending on the company's MOHRE classification (as of December 2026).`,
        `Worker protection: a bank guarantee of at least AED 3,000 per worker, or an insurance policy instead. u.ae lists the insurance at AED 137.50 for a skilled worker and AED 180 for a low-skilled worker, with cover of up to AED 20,000 per worker.`,
        `Health insurance: employers in Dubai must provide health cover for their employees. In Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah, the employer must buy health insurance before a residence permit is issued or renewed, and MOHRE's basic package costs AED 320 a year.`,
        `Wages, leave and end-of-service benefits, which the employer owes under the labour law.`,
        `Residence visa, medical fitness test and Emirates ID for each worker.`,
        `Accommodation and transport, where the supplier provides them.`,
        `The agency's own MOHRE licence: AED 50,000 to issue a temporary employment and outsourcing licence and AED 25,000 to renew it, with a guarantee of at least AED 1 million (MOHRE service pages, December 2026).`,
      ],
      note: `These are costs of the worker's employer. As the client you do not pay government fees for supplied workers: you pay the agreed rate for the hours on the approved timesheets, plus VAT where it applies. Our quotation states the normal rate, the overtime rate and anything charged separately, such as transport to a remote site.`,
    },
    {
      h: `Which working hours and overtime rules apply to supplied workers?`,
      p: `Supplied workers are covered by the UAE Labour Law like any other private sector employee. Plan your shifts around these rules, published on u.ae and in Cabinet Resolution No. 1 of 2022:`,
      list: [
        `Normal working time is 8 hours a day or 48 hours a week.`,
        `After five consecutive hours a worker is entitled to breaks of at least one hour in total. Breaks are not counted as working time.`,
        `Overtime is limited to 2 hours a day, unless the work is needed to prevent a serious loss or accident, and total working hours must not exceed 144 hours every three weeks.`,
        `Overtime is paid at the normal hourly wage, based on basic salary, plus 25%. Between 10 pm and 4 am the increase is 50%. The night rule does not apply to shift workers.`,
        `Work on the weekly rest day is compensated with another rest day or with the normal wage plus 50%.`,
        `During Ramadan, working hours are reduced by two hours a day.`,
        `Travel from home to the workplace is normally not counted as working time.`,
      ],
      note: `These rules are why a timesheet matters. Overtime that your supervisor asks for is recorded on the timesheet and charged at the overtime rate in the agreement, so both sides should agree the rate before the first shift.`,
    },
    {
      h: `What is the midday break, and how does it affect my site?`,
      p: `From 15 June to 15 September every year, work under the sun and in open places is not allowed between 12:30 pm and 3:00 pm. MOHRE applies this under Ministerial Resolution No. 44 of 2022. If supplied workers are on your open site, the planning is shared between us:`,
      list: [
        `Shifts are arranged so that outdoor work stops for the break, for example with an early start or a split shift.`,
        `Workers need a shaded place to rest, cooling devices, enough drinking water and first-aid equipment at the site.`,
        `Some work is exempt, such as laying asphalt or pouring concrete that cannot be postponed and urgent repairs to basic services. The exemptions are narrow, so check before relying on one.`,
        `For the 2025 season MOHRE announced a fine of AED 5,000 for each worker found working during the break, up to AED 50,000 when several workers are involved.`,
      ],
    },
    {
      h: `Who provides accommodation, transport and safety equipment?`,
      p: `This is the part of a supply agreement that causes most disputes when it is left vague, so we write it down.`,
      list: [
        `Accommodation: according to u.ae, establishments with 50 or more workers whose wages are AED 1,500 a month or less must provide labour accommodation and register it in MOHRE's Labour Accommodation System. The standards include at least 3 square metres per person and no more than 8 to 10 people in a bedroom.`,
        `Transport: the agreement says who brings the workers to site and back, and from which pick-up point.`,
        `Personal protective equipment: the agreement says who issues helmets, safety shoes, gloves and any special equipment the job needs.`,
        `Site safety: your site rules, induction and supervision apply to supplied workers as they do to your own staff. Under the regulations, the agency must notify MOHRE if a beneficiary breaches workers' rights or health and safety.`,
        `Tools and materials: normally provided by the client, unless the quotation says otherwise.`,
      ],
    },
    {
      h: `How do I know the workers are legal and paid on time?`,
      p: `A client is entitled to ask, and a serious supplier answers. These are the checks we suggest, and you can make the same checks on us:`,
      list: [
        `Licence: ask for the trade licence and the MOHRE licence for temporary employment and outsourcing. Under the regulations the agency licence is renewed annually, so check the date.`,
        `Work permits: every worker must have a valid MOHRE work permit. u.ae states that working without a valid permit is illegal under Article 6 of the Labour Law.`,
        `Wages: all establishments registered with MOHRE must pay through the Wage Protection System (WPS). Wages are due on the first day of the following month, and at least 85% of the total wages due must be transferred on time, which allows for lawful deductions.`,
        `Late payment: u.ae lists the steps under Ministerial Resolution No. 340 of 2026. Its timeline shows new work permits suspended at day 5 of a delay, with stronger measures at days 11, 16 and 21.`,
        `No fees from workers: u.ae states that charging recruitment fees to prospective employees is illegal in the UAE. Recruitment, travel and residence costs are for the employer.`,
        `Passports: confiscating workers' passports is prohibited.`,
      ],
      note: `Two rules protect you as the client. An agency may not supply workers to a beneficiary that MOHRE has administratively suspended, and it may not pass workers to you through another temporary employment agency. If someone offers you workers "through another supplier", ask who the real employer is.`,
    },
    {
      h: `Can I borrow workers from another company instead?`,
      p: `Not informally. A worker's permit is tied to the establishment that employs him. u.ae lists a temporary work permit, which allows a worker who is already in the UAE to be assigned to another company for a limited period, and a part-time work permit for a second job, with MOHRE fees of AED 100 for the application and AED 500 for the approval. Using workers without the right permit puts both companies at risk. A licensed manpower supplier, or your own permits, are the two clean routes. Our <a href="/labour-services/">labour services</a> team handles the MOHRE applications if you choose your own permits.`,
    },
    {
      h: `Common mistakes when hiring a manpower supplier`,
      list: [
        `Asking only for the hourly rate and not for the licence, the permits and the WPS record.`,
        `Starting work before the supply agreement is signed.`,
        `Describing the trade loosely, then finding the workers do not match the job.`,
        `Leaving transport, accommodation, meals and safety equipment out of the agreement.`,
        `Planning summer shifts that ignore the midday break.`,
        `Asking for overtime beyond the legal limits, or not recording it on the timesheet.`,
        `Unsigned or late timesheets, which delay the invoice and lead to disputes about hours.`,
        `Keeping a supplied worker for years in a permanent role, when direct employment would cost less.`,
      ],
    },
    {
      h: `Manpower supply checklist for clients`,
      list: [
        `Trades, numbers, dates and shifts written down`,
        `Supplier's trade licence and MOHRE agency licence seen, with valid dates`,
        `Quotation shows normal rate, overtime rate, rest-day rate and what is included`,
        `Supply agreement signed by both companies`,
        `Work permit and Emirates ID details of each worker checked before the start`,
        `Site induction, gate passes and safety equipment arranged`,
        `Timesheet format and the person who signs it agreed`,
        `Notice period for reducing, replacing or extending the team agreed`,
        `Summer plan for the midday break in place`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010, and manpower recruitment and supply is our main business. We take your requirement, tell you honestly what we can provide, quote in writing, sign a supply agreement and send workers with valid permits to your site. The agreement covers how a worker who does not suit the job is replaced, and invoices follow the timesheets your site has approved. Ask us for our licence and the workers' documents before you sign, as you should with any supplier. If you would rather employ the workers yourself, our <a href="/company-pro-services/">company PRO services</a> team handles the work permits and <a href="/employment-visa/">employment visas</a>. We are not a government office, and we do not offer or sell jobs to workers.`,
    },
    {
      h: `Manpower supplier in UAE: frequently asked questions`,
      html: faq([
        [`What does a manpower supplier do in the UAE?`, `A manpower supplier employs workers and makes them available to client companies for a period or a project. The workers stay on the supplier's work permits and payroll, the client directs the daily work on site, and the two companies sign a supply contract, as UAE regulations require.`],
        [`Is manpower supply legal in the UAE?`, `Yes. UAE law calls it temporary employment and outsourcing, and the Ministry of Human Resources and Emiratisation licenses the agencies that do it. The licence is renewed every year, and each supplied worker must hold a valid work permit. Ask any supplier to show both before you sign.`],
        [`How much does manpower supply cost in the UAE?`, `There is no official rate. The price depends on the trade, the number of workers, the duration, the shift and who provides transport and accommodation. We send a written quotation with the normal and overtime rates, and you pay for the hours on timesheets your own site representative has approved.`],
        [`Who pays the salary of supplied workers?`, `The supplier pays them, because the supplier is their employer. Wages go through MOHRE's Wage Protection System and are due on the first day of the following month. The client pays the supplier's invoice under the supply agreement and does not pay the workers directly.`],
        [`What are the working hours and overtime rules for supplied workers?`, `Normal working time is 8 hours a day or 48 hours a week. Overtime is limited to 2 hours a day and is paid at the normal hourly wage plus 25%, or plus 50% between 10 pm and 4 am. Total hours must not exceed 144 in three weeks.`],
        [`Can supplied workers work outdoors in summer afternoons?`, `Not between 12:30 pm and 3:00 pm from 15 June to 15 September. Work under the sun and in open places stops during these hours each year. A few urgent or continuous jobs are exempt. For 2025, MOHRE announced fines of AED 5,000 per worker, up to AED 50,000.`],
        [`What is the difference between manpower supply and recruitment?`, `In manpower supply the agency stays the employer and you pay for the worker's time. In recruitment, which MOHRE calls mediation, the agency introduces a candidate and you employ that person yourself. Supply suits temporary needs. Recruitment suits permanent roles.`],
        [`Do you supply workers of a particular nationality?`, `No. We match workers to the trade, the experience and the site requirements you describe, and every worker we send must hold a valid UAE work permit. We do not select or refuse workers by nationality, and we do not charge workers any fee for a job.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://www.mohre.gov.ae/en/services/issuance-of-a-new-license-for-temporary-employment-and-mediation-agency-2022`, `MOHRE: New licence for a temporary employment and mediation agency`],
        [`https://www.mohre.gov.ae/en/services/renewal-of-recruitmenttemporary-employment-and-mediation-agency-license-2022`, `MOHRE: Renewal of an agency licence`],
        [`https://www.mohre.gov.ae/assets/download/46bdbfda/Cabinet%20Resolution%20_Executive%20Regulations%20Decree-Law%20No.%2033.pdf.aspx`, `MOHRE: Cabinet Resolution No. (1) of 2022 (unofficial translation)`],
        [`https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/working-hours`, `UAE Government portal: Working hours and overtime`],
        [`https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/labour-accommodation`, `UAE Government portal: Labour accommodation`],
        [`https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/work-permits`, `UAE Government portal: Work permits`],
        [`https://www.mohre.gov.ae/en/guidance-and-awareness-portal-new/the-midday-break`, `MOHRE: The midday break`],
      ]),
    },
  ],
};

export default page;
