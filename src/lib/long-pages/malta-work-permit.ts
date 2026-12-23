// Malta work permit service page (long service page, 2,500+ words). Written 23 Dec 2026 from official pages opened that day:
//   Identità (identita.gov.mt): "Working & Residing in Malta"; "Single Permit Application"; "Single Permit - Documents Required";
//     "Checklist for Still Abroad - Single Permit" (CEA Form C5) and "Checklist for New Application for Single Permit" (Form C2);
//     FAQ "Expatriates - Non-EU Employment"; Fact Sheet (July 2025, fees and vacancy rule from 1 Aug 2025); "Pre-Departure Course";
//     "Documentation required for employment visa (for visas of more than 90 days)", Version 3 dated 18.03.2025;
//     "Central Visa Unit - National Visa - Long-Stay Visa"; "FAQs SIGMA 2025/26 - Residence Permits ..." (PDF);
//     "Mandatory change to health screening process" (9 Apr 2026); "Supporting labour mobility through Malta's visa framework"
//     (9 Feb 2026); "Second phase of Malta's Labour Migration Policy" (1 Oct 2025); Key Employee Initiative and Specialist
//     Employee Initiative pages.
//   Malta Ministry for Home Affairs (homeaffairs.gov.mt): "Pre-Departure Course".
//   Jobsplus (jobsplus.gov.mt): "Malta Labour Migration Policy - Implementation" (July 2025) and "Employing Non-EU Nationals".
//   Health Promotion and Disease Prevention Directorate, IDCU (hpdp.gov.mt): "Health screening for first time applicants for
//     work permits in Malta" (updated 26 May 2026).
//   DIER (dier.gov.mt): "National Minimum Wage" (EUR 229.44 a week for 2026; the 2027 figure was not on the page).
//   VFS Global: "Malta extended services - UAE" (employment visa fees, UAE residence validity) and "Malta - UAE" (centres).
//   u.ae "Justice eServices and updates" (police clearance certificate channels; updated 1 Oct 2026).
// Not stated because no official page opened today gives it: the fee of the health screening in Malta, the validity of the
//   pre-departure certificate, a rule that a VFS appointment cannot be rescheduled, an AED amount for the VFS service fee on a
//   work visa (the VFS page gives it in euro), and the Specialist Employee Initiative fee (two Identità pages disagree).
// The Home Affairs course page describes the final interview both as "live online" and as held at an assessment centre;
//   the page says so instead of choosing one.
// The step-by-step country guide is the blog post /2026/12/22/malta-work-permit-from-dubai-single-permit-guide/ ;
//   this page is the service page and must not repeat it. Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-23',
  lead: `A Malta work permit is called a Single Permit, and only your employer in Malta can apply for it, online, while you are still outside the Schengen area. Efficient Group of Companies helps UAE residents with their own part: we check the job offer and contract against the published rules, prepare the papers the employer needs from you and build your employment visa file for the VFS appointment in the UAE. As of December 2026 a first permit costs EUR 600 and the compulsory pre-departure course EUR 250, and the Maltese authorities make every decision.`,
  sections: [
    {
      h: `Malta work permit from Dubai: the short answer`,
      p: `The key facts and their official sources, as of December 2026:`,
      list: [
        `What it is: the Single Permit, one document for residence and work. Jobsplus, Malta's public employment service, describes it as the residence permit and the employment licence combined.`,
        `Who applies: the employer. Identità, the Maltese government agency for residence permits, states that Single Permit applications may only be submitted by the employer, through the Single Permit Online Portal.`,
        `Where you must be: outside the Schengen area. Identità states that applicants outside Schengen must apply before entering Malta.`,
        `Government fee: EUR 600 for a first Single Permit, EUR 150 a year to renew and EUR 600 to change employer.`,
        `Before the application: a pre-departure course, EUR 250, compulsory for every first-time applicant since 2026.`,
        `Decision time: up to 4 months under Malta's Single Permit Regulations, according to Identità.`,
        `Visa: after the Approval in Principle letter you apply for an employment (D) visa through VFS Global in the UAE, within 60 days of the letter.`,
        `Our part: document checking, a visa file prepared against Identità's list, translation, attestation and your UAE paperwork. We do not sell job offers.`,
      ],
    },
    {
      h: `Who is our Malta work permit service for?`,
      list: [
        `UAE residents who have a job offer or a signed contract from an employer in Malta and want it checked before they pay for a course, resign or book anything.`,
        `Applicants whose employer has asked for "your documents" and who want them prepared in the form Identità asks for.`,
        `People who already hold an Approval in Principle letter and want the employment visa file ready before the VFS appointment.`,
        `Workers who were asked for a large payment for "the work permit" and want to compare it with the official fees.`,
        `Workers leaving the UAE for Malta who need their UAE residence closed properly and their certificates attested.`,
      ],
      note: `This service is for the worker. We are a private consultancy in Dubai. We are not a Maltese employer, not a recruiter for jobs overseas and not a government office. Without a real employer in Malta there is no Single Permit application, so we cannot start one for you, and neither can any other company in the UAE.`,
    },
    {
      h: `What can a consultant in Dubai do, and what can only the employer or Identità do?`,
      p: `It is worth knowing this before any money changes hands, because the Maltese system gives each party a fixed role.`,
      list: [
        `Only the employer can: register on the Single Permit Online Portal, advertise the vacancy, obtain the Jobsplus Declaration of Suitability, fill in the application and make the final submission. Identità's FAQ adds that only authorised employers, licensed agencies and fleet operators may submit applications.`,
        `Only you can: confirm your details through the link that Identità sends you, complete the pre-departure course in your own name, attend the VFS appointment and give your biometrics in Malta.`,
        `Only the authorities can: approve or refuse the permit and the visa. Identità says decisions are subject to public policy, security checks and labour market testing.`,
        `What we can do: check documents against the official checklists, explain each form, arrange translation and attestation, prepare the visa file and handle your UAE paperwork.`,
      ],
      note: `If someone in the UAE says they will "apply for your Malta work permit" themselves, ask which company in Malta is the employer and who will submit on the portal. The answer tells you a great deal.`,
    },
    {
      h: `Which Malta work route is your employer using?`,
      p: `The first thing we do is identify the route, because the checklist, the advert rule and the waiting time change with it. Identità describes these routes for non-EU workers:`,
      list: [
        `Single Permit (standard route): for most jobs. The employer advertises the job for at least three weeks, and the decision can take up to 4 months.`,
        `Key Employee Initiative (KEI): for managerial or highly technical roles with an annual gross salary of at least EUR 45,000. Identità states a processing time of five working days from a complete submission.`,
        `Specialist Employee Initiative (SEI): for roles paying at least EUR 30,000 a year, with a qualification at MQF Level 6 or higher related to the job, or a lower qualification plus at least three years of directly relevant experience. Identità states fifteen working days from a complete submission.`,
        `EU Blue Card: for highly qualified workers with a high-salary job offer.`,
      ],
      note: `The employer chooses the route, because the employer submits. If your salary and qualifications fit the KEI or the SEI, it is fair to ask the employer about it. Workers in health care and in the care of elderly or disabled people follow the same Single Permit system with a lower fee of EUR 150, according to Identità's fee fact sheet.`,
    },
    {
      h: `How do we check that the job offer and the contract are in order?`,
      p: `We cannot confirm a Maltese employer with the Maltese authorities for you. What we can do is compare your papers with the rules that Identità, Jobsplus and Malta's Department for Industrial and Employment Relations (DIER) publish. These are the points we go through with you:`,
      list: [
        `Who the employer is: the contract must be signed by you and by the employer who will submit the application. If an agency is involved, Identità's FAQ says recruitment, temping and outsourcing agencies must be licensed by DIER. With a recruitment agency the contract is between you and the final employer. With a temping agency you are employed by the agency itself.`,
        `What the contract says: Identità's checklist asks for the basic wage and the length of employment, in line with DIER regulations.`,
        `The wage: DIER gives the national minimum wage for full-time employees as EUR 229.44 a week for 2026, and notes that some sectors have their own minimum wage orders. The 2027 figure was not on DIER's page when we checked in December 2026, so check it again from January.`,
        `One job title everywhere: Identità's FAQ says the job title, salary and duties in the Jobsplus declaration must match the contract, and that an application with different salaries in different documents is returned.`,
        `The advert: for a worker who is still abroad, the vacancy must have been advertised with Jobsplus and on EURES, the European job portal, for at least three weeks within the two months before the application. A real employer can show you the advert.`,
        `How you will be paid: Jobsplus states that for jobs registered from 1 August 2025, wages must be paid through licensed financial institutions, and that cash payments are no longer recognised.`,
        `The money you were asked for: the official permit fee is EUR 600 and the course is EUR 250. Ask for a written breakdown of anything above the official fees.`,
      ],
      note: `Jobsplus also looks at the employer's own record, for example recent redundancies and the share of staff whose employment was terminated. You cannot check that from Dubai, but it explains why a correct file from you is not the only thing that counts.`,
    },
    {
      h: `Which documents does the employer need from you?`,
      p: `A worker in the UAE falls under Identità's checklist for applicants who are "still abroad". As of December 2026 it asks for these uploads at the application stage:`,
      list: [
        `Residence application form CEA Form C5 (Still Abroad application), fully completed and signed.`,
        `A full copy of your passport, including the blank pages, valid for more than eight months.`,
        `The work contract, signed by you and the employer.`,
        `A position description on the Jobsplus template, signed by both of you and matching the contract.`,
        `Proof of the job advert, showing the full date of publication.`,
        `The Jobsplus Declaration of Suitability, completed and signed by the employer.`,
        `Your pre-departure course certificate.`,
        `For tourism and hospitality jobs only: the Skills Pass Phase 1 certificate from the Institute of Tourism Studies. Phase 2 can begin once the Approval in Principle letter is issued.`,
        `Any other document that Identità asks for.`,
      ],
      note: `Identità's general documents page also lists a CV in Europass format signed by the applicant, recognition of qualifications by Malta's MQRIC where certificates are needed, and a privacy policy form signed by both sides. We prepare your side of this list, check that names, dates and the job title are the same on every page, and send you a clean set for the employer to upload.`,
    },
    {
      h: `Which documents are kept for your biometrics appointment in Malta?`,
      p: `Many applicants worry that they need a flat in Malta before the employer can even apply. For the "still abroad" route, Identità's checklist moves these items to the biometrics appointment after you arrive:`,
      list: [
        `A copy of your entry visa, where one applies, and of your passport data page.`,
        `The health screening approval email from Malta's Infectious Disease Prevention and Control Unit (IDCU).`,
        `A lease or purchase agreement in your name with start and end dates. A keeper's declaration is used for a hotel or guest house, and a Declaration of Accommodation where the housing is free.`,
        `The Housing Authority approval letter or email for the lease.`,
        `Health insurance with cover of at least EUR 100,000 for medical treatment, including hospital care, for the whole first year of the permit. Identità's FAQ says travel insurance is not accepted for this.`,
        `Job-specific papers issued in Malta, such as a food handler's certificate for catering, a security tag and police licence for security officers, an electrician's licence, or registration with the Council for Nurses and Midwives.`,
        `The originals of everything that was uploaded.`,
      ],
      note: `The health screening cannot be done in Dubai. The IDCU states that all the tests must be carried out in Malta through private healthcare providers, that the employer starts the request on the online health screening portal, and that processing takes up to 15 working days. It adds that urgent requests are not considered. The IDCU page does not publish a fee.`,
    },
    {
      h: `What is the pre-departure course, and when should you take it?`,
      p: `According to Malta's Ministry for Home Affairs, every non-EU worker applying for a Single Permit for the first time needs a valid Pre-Departure Course Certificate. The portal opened on 5 January 2026, and Identità began checking the certificates on 1 March 2026.`,
      list: [
        `Part 1 is compulsory for everyone. It has two online modules, one on living and working in Malta and one on rights and obligations at the workplace. Each takes about 10 to 12 hours and ends with an assessment.`,
        `You have up to 42 days to complete Part 1.`,
        `Part 1 ends with a 20-minute interview that checks your English and your understanding of the course. The ministry's page describes it as a live online interview and also mentions designated assessment centres, so follow the instructions you receive on the portal.`,
        `Part 2 applies only to some occupations, such as tourism and hospitality, which also need the Skills Pass.`,
        `The fee is EUR 250, and you register on the Skills Pass Portal.`,
      ],
      note: `Because the certificate is an upload for the application, the course comes before the employer can submit. We suggest starting it only after the contract and the employer have been checked, so that you do not pay EUR 250 for an offer that turns out not to be real. The official pages we opened do not say how long the certificate stays valid.`,
    },
    {
      h: `How does the process work with us, step by step?`,
      list: [
        `Step 1: first conversation. You tell us where you are: offer only, contract signed, application submitted, or Approval in Principle letter received.`,
        `Step 2: we read your offer and contract and tell you what matches the published rules and what does not.`,
        `Step 3: you receive a written list of documents for your route and a quotation that separates official fees from our service fee.`,
        `Step 4: you take the pre-departure course yourself. We explain the registration, and the course and the interview are yours to complete.`,
        `Step 5: we prepare your documents for the employer: form, passport copy, CV, certificates, translations and attestation where needed.`,
        `Step 6: the employer submits on the portal. You confirm your details through Identità's link, and the fee is paid online by the employer or by you.`,
        `Step 7: when the Approval in Principle letter arrives, we prepare the employment visa file and you book your own VFS appointment.`,
        `Step 8: you attend VFS in person. After the visa is issued, we help with your UAE paperwork if you ask us to.`,
      ],
      note: `We do not promise a decision, a date or a job. The permit belongs to Identità and the visa to its Central Visa Unit.`,
    },
    {
      h: `How do UAE residents apply for the Malta employment visa?`,
      p: `The Approval in Principle letter is not a visa. Identità's document list for an employment visa of more than 90 days (Version 3, dated 18 March 2025) asks for:`,
      list: [
        `The visa application form, fully filled in and signed.`,
        `A passport with at least eight months of validity, and a photo to ICAO standards.`,
        `The Approval in Principle letter. The visa must be applied for within the first 60 days after the letter is issued.`,
        `The VFS appointment letter.`,
        `A full flight itinerary showing your name, the date and every stop, preferably without a transit inside the Schengen area.`,
        `Medical and travel insurance valid for the Schengen area, with cover of at least EUR 30,000 for at least 180 consecutive days, starting no later than the day you apply.`,
        `Proof of where you will stay: a declaration from the host stamped by a lawyer or notary in Malta, a registered lease agreement, or a booking of at least 14 consecutive nights from your arrival.`,
        `For tourism and hospitality: the Skills Pass certificates.`,
      ],
      note: `Identità asks for every document in English, with translations made by a translator on its approved list. VFS Global's page for the UAE adds that applicants for employment need a UAE residence permit valid for at least six weeks from the date of application, that applications are accepted at its centres in Dubai and Abu Dhabi, and that incomplete, unclear or unsigned applications are not accepted. Notice that this visa insurance is a different policy from the EUR 100,000 health insurance for the permit.`,
    },
    {
      h: `How much does a Malta work permit cost?`,
      p: `The cost has three parts: Maltese government fees, visa centre fees and the cost of preparing your file. As of December 2026:`,
      list: [
        `Single Permit, first application: EUR 600. Jobsplus notes that the fee was EUR 300 before 1 August 2025, so older articles show the old amount.`,
        `Single Permit for health sector and elderly or disability care occupations: EUR 150.`,
        `Renewal: EUR 150 for each year. Change of employer: EUR 600. Change of designation (job title): EUR 300.`,
        `Pre-departure course: EUR 250.`,
        `Employment visa fee: EUR 150 for the standard service or EUR 250 for the extended service, according to Identità. An Identità FAQ document says the extended service gives an earlier VFS appointment while the processing time stays the same. It also says work visa applicants use the extended service, although VFS lists both, so check the booking page.`,
        `VFS service fee: EUR 100 with the standard service or EUR 150 with the extended service, according to VFS Global's UAE page. You pay the visa fee when you book online and the service fee at the centre, in local currency.`,
        `Health screening, insurance and rent in Malta: set by the provider, the insurer and the landlord. No official fee is published for the screening.`,
        `Translation and attestation: charged per document. We confirm the amount before we start.`,
        `Our service fee: quoted in writing before you pay, and shown separately from every official fee.`,
      ],
      note: `Two warnings from the official pages. Identità states that once the permit fee is paid, no refund, credit or transfer is allowed. VFS states that the visa fee is not refunded. So check the file before the payment, not after it.`,
    },
    {
      h: `How long does a Malta work permit take from the UAE?`,
      list: [
        `Pre-departure course: up to 42 days are allowed for Part 1.`,
        `Job advert: at least three weeks, within the two months before the application.`,
        `Single Permit decision: up to 4 months. An Identità FAQ document for 2025/26 gives an average of about 2 months, and Identità says an application only counts as submitted once every required document has been provided.`,
        `Visa: VFS states that long-stay applications for Malta need a minimum of 6 to 8 weeks. Identità's FAQ document counts up to about 8 weeks from the date of the VFS appointment.`,
        `In Malta: the health screening can take up to 15 working days, and the biometrics appointment follows it.`,
      ],
      note: `Nobody can shorten these stages for a fee. Plan your resignation and travel around the visa in your passport, not around a date somebody told you.`,
    },
    {
      h: `What happens after you land in Malta?`,
      list: [
        `You follow the instructions on the Approval in Principle letter to book the biometrics appointment. The IDCU says to book with Identità only after the health screening approval has arrived.`,
        `After biometrics you receive an Interim Receipt with a Temporary Authorisation to Work. Identità states that the Approval in Principle letter does not allow you to start work before that. Jobsplus adds that it is illegal to employ a worker before the permit or approval is issued.`,
        `The Interim Receipt is normally issued for three months. Identità's FAQ says it is not a travel document: you can leave Malta with it, but you cannot re-enter with it.`,
        `The letter telling you to collect the residence card comes by post and can take up to 15 days. If the card is not collected within six months, the permit is terminated.`,
        `Most permits are issued for one year, and renewal can be filed up to 90 days before expiry.`,
      ],
      note: `We do not handle applications inside Malta. We explain these steps so that you arrive knowing what to ask your employer for in the first week.`,
    },
    {
      h: `What if the application is refused, or the job ends?`,
      list: [
        `Permit refused: Identità states that an appeal can be lodged with the Immigration Appeals Board within 3 days. This is very short, so the employer must watch the portal and the email address on the application.`,
        `Visa refused: the appeal goes to the same board within 15 days of the refusal.`,
        `Job ends after you arrive: Identità's FAQ says a Single Permit holder whose employment is terminated has 30 days to find another employer, that another 30 days may be granted to a holder who shows financial stability, and that you must inform Identità. A change of employer application costs EUR 600.`,
        `Change of role with the same employer: this needs a change in designation application, and Identità warns that failing to report a change may lead to the permit being revoked.`,
      ],
      note: `If your visa is refused, we read the refusal with you and tell you honestly whether an appeal has something new to say. We do not file appeals in Malta.`,
    },
    {
      h: `Which UAE paperwork should I sort out before I leave?`,
      list: [
        `Keep your UAE residence valid. VFS asks for at least six weeks of validity when you apply, and the visa itself needs 6 to 8 weeks, so cancelling early can leave you without a place to apply from.`,
        `Police clearance certificate: it is not on the Identità checklists we opened in December 2026, but an employer may ask for one. According to the UAE Government portal u.ae, residents apply through the Ministry of Interior website or the MOI UAE app, or in Dubai through the Dubai Police website or app, and the fee is shown on the service card.`,
        `Certificates and translations: our <a href="/documents-clearing-services/">documents clearing</a> team arranges attestation and translation of your education and experience certificates.`,
        `Leaving your UAE job: when the visa is issued, our <a href="/uae-immigration-services/">UAE immigration services</a> team can handle the cancellation of your UAE residence visa with your sponsor.`,
      ],
    },
    {
      h: `Common mistakes that delay or sink a Malta work permit`,
      p: `In an article published by Identità in February 2026, its own officers name inconsistent and incomplete documents as one of the most common problems. These are the points where a file most easily goes wrong against the official lists:`,
      list: [
        `Paying for a course, a "file opening" or a "permit" before checking who the employer is.`,
        `A job title or salary that differs between the contract, the position description and the Jobsplus declaration.`,
        `A passport with eight months or less of validity, or a copy without the blank pages.`,
        `Entering Malta on a tourist visa to "convert" it. Jobsplus states that since 1 August 2025 applications from holders of non-work visas are rejected.`,
        `Letting the 60 days after the Approval in Principle letter pass without a visa application.`,
        `Using one insurance policy for both stages: the visa asks for EUR 30,000 of travel medical cover, and the permit for EUR 100,000 of health insurance.`,
        `Documents in another language without a translation from Identità's approved list.`,
        `A UAE residence permit with less than six weeks left on the day of the VFS appointment.`,
        `Resigning, or cancelling the UAE residence visa, before the Maltese visa is issued.`,
        `Starting work in Malta before the Interim Receipt is issued.`,
      ],
    },
    {
      h: `Checklist before your VFS appointment`,
      list: [
        `Approval in Principle letter, less than 60 days old`,
        `Visa application form, completed and signed`,
        `Passport with at least eight months of validity, and an ICAO photo`,
        `UAE residence permit with at least six weeks left`,
        `VFS appointment letter (the visa fee is paid when you book)`,
        `Flight itinerary with every stop shown`,
        `Travel medical insurance: EUR 30,000, 180 days, valid from the application date`,
        `Proof of accommodation in Malta in one of the three accepted forms`,
        `Skills Pass certificates, for tourism and hospitality jobs`,
        `English translations from an approved translator, where needed`,
        `The VFS service fee, payable at the centre`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is manpower recruitment and supply in the UAE, and we also handle work permits, visas, business setup and PRO services. For a Malta work permit we check your offer and contract against the published rules, prepare your documents for the employer, build your employment visa file and arrange translation and attestation. We are not an employer or a sponsor in Malta and we do not sell job offers. Every permit and visa is decided by the Maltese authorities, so we do not promise a result or a date. For the country's rules in full, read our <a href="/2026/12/22/malta-work-permit-from-dubai-single-permit-guide/">Malta work permit guide</a>. We also assist with the <a href="/crotia-work-permit/">Croatia work permit</a> and the <a href="/hungary-work-permit/">Hungary work permit</a>, and with a <a href="/schengen-visa/">Schengen visa</a> if you are only visiting.`,
    },
    {
      h: `Malta work permit: frequently asked questions`,
      html: faq([
        [`Can you get me a Malta work permit without a job offer?`, `No. A Malta Single Permit application can only be submitted by an employer in Malta, on Identità's online portal. We are not an employer or a recruiter for jobs abroad. We help once you have a real employer: we check the offer and prepare your documents and visa file.`],
        [`Can I apply for the Malta Single Permit myself from Dubai?`, `No. Identità states that applications may only be submitted by the employer. Your own steps are the pre-departure course, confirming your details through the link Identità sends, the employment visa application at VFS in the UAE and biometrics in Malta.`],
        [`How much does a Malta work permit cost in 2026?`, `A first Single Permit costs EUR 600 and the pre-departure course EUR 250, as of December 2026. The employment visa fee is EUR 150 or EUR 250 depending on the service, plus a VFS service fee of EUR 100 or EUR 150. Insurance, rent and health screening are extra.`],
        [`How long does a Malta work permit take from the UAE?`, `Identità can take up to 4 months to decide a Single Permit, and VFS states that the long-stay visa needs a minimum of 6 to 8 weeks. Add the course and the three-week job advert before the application. Nobody can promise a total.`],
        [`Do I need a flat and health insurance in Malta before my employer applies?`, `No, not for a worker who is still abroad. Identità's checklist for that route asks for the lease, the Housing Authority approval and the EUR 100,000 health insurance at the biometrics appointment in Malta. The visa file does need proof of where you will stay first.`],
        [`Is the Malta pre-departure course compulsory?`, `Yes. Malta's Ministry for Home Affairs states that every first-time Single Permit applicant needs a valid Pre-Departure Course Certificate. The course costs EUR 250. Part 1 has two online modules and an interview, and must be completed within 42 days. Identità has verified the certificates since 1 March 2026.`],
        [`Should I cancel my UAE visa before I apply for the Malta visa?`, `No. VFS Global asks applicants for employment to hold a UAE residence permit valid for at least six weeks from the application date. Keep your UAE residence and your job until the Maltese visa is in your passport, and cancel only when you are ready to travel.`],
        [`What does your Malta work permit service include?`, `Our service includes a check of your offer and contract, a document list for your route, preparation of your papers for the employer, the employment visa file, translation and attestation, and help with your UAE paperwork. Official fees are shown separately from our fee.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page, opened on 23 December 2026. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://identita.gov.mt/working-residing-in-malta/`, `Identità: Working and residing in Malta`],
        [`https://identita.gov.mt/wp-content/uploads/2026/03/Checklist-Still-Abroad-Single-Permit.pdf`, `Identità: Checklist for a Single Permit, applicant still abroad`],
        [`https://identita.gov.mt/frequently-asked-questions/expatriates/non-eu-employment/`, `Identità: Non-EU employment questions and answers`],
        [`https://identita.gov.mt/wp-content/uploads/2025/06/01.-List-of-Required-Documents-EMPLOYMENT-VISA.pdf`, `Identità: Documents required for an employment visa`],
        [`https://homeaffairs.gov.mt/predeparture-course/`, `Malta Ministry for Home Affairs: Pre-Departure Course`],
        [`https://jobsplus.gov.mt/media/0c3ppzjb/malta-labour-migration-policy-implementation-doc-jul-2025.pdf`, `Jobsplus: Malta Labour Migration Policy, implementation (July 2025)`],
        [`https://hpdp.gov.mt/idcu/work_permits_for_first_time_applicants`, `IDCU Malta: Health screening for first-time work permit applicants`],
        [`https://dier.gov.mt/en/services/employment-conditions/wages/national-minimum-wage/`, `DIER Malta: National minimum wage`],
        [`https://www.vfsglobal.com/one-pager/malta-extended-services/uae/english/`, `VFS Global: Malta long-stay visas from the UAE`],
      ]),
    },
  ],
};

export default page;
