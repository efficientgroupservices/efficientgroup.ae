// Romania work permit service page (long service page, 2,500+ words). Written 22 Dec 2026 from official pages opened that day:
//   Emergency Ordinance (OUG) no. 32 of 23 April 2026, text on igi.mai.gov.ro (Monitorul Oficial no. 335, 27 April 2026):
//     articles 1, 5, 6, 7, 11, 12, 13, 16, 23, 25, 28, 29, 40 and 41, read in Romanian.
//   Government Decision on the WorkinRomania platform (mai.gov.ro, August 2026).
//   IGI press releases: platform launched (7 Aug 2026) and "Platforma WorkinRomania este funcțională" (12 Nov 2026).
//   WorkinRomania.gov.ro / hub.mai.gov.ro: "Angajatori" (employers, with its questions and answers), "Agenții de plasare"
//     (placement agencies) and "Lista ocupațiilor deficitare" (Order no. 1714/2026, Monitorul Oficial no. 941, 11 Nov 2026).
//   Romanian Ministry of Foreign Affairs eViza portal (eviza.mae.ro): "Visa fees", "Supporting documents", "Type of visa".
//   Romanian Labour Inspectorate notice of 1 July 2026 (minimum wage 4,325 lei, Government Decision no. 146/2026).
//   u.ae "Justice eServices and updates" (police clearance certificate channels).
// The embassy in Abu Dhabi (abudhabi.mae.ro) and the consulate general in Dubai (dubai.mae.ro) were found in search results,
//   but their pages did not load today, so the page gives no appointment rules, hours or document list from them.
// Added 23 Dec 2026: quota of 90,000 for 2026, from the Government of Romania press information of 30 Dec 2025 (published by Agerpres).
// Not stated because no official page opened today gives it: how many quota places are left, a fee for the single
//   application, and the appointment rules and hours of the Romanian missions in the UAE (their pages did not load today).
// IGI's older English page (dated 27 Jan 2022) and parts of the eViza "Type of visa" page still describe the former work
//   permit model; they were not used for the current procedure.
// The step-by-step country guide is the blog post /2026/12/16/romania-work-permit-from-dubai-2026-new-rules/ ;
//   this page is the service page and must not repeat it. Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-23',
  lead: `A Romania work permit is no longer a separate paper: since 2026 your employer in Romania, or a licensed placement agency acting for it, files one single application on the government platform WorkinRomania.gov.ro, and you then collect a D/AM1 or D/AM2 work visa in person at a Romanian mission. Efficient Group of Companies helps UAE residents with their own side of the file: checking the employer and agency against the official registers, preparing the personal documents and explaining each step. The long-stay visa fee is EUR 300 as of December 2026.`,
  sections: [
    {
      h: `Romania work permit from Dubai: the short answer`,
      p: `The key facts and their official sources, as of December 2026:`,
      list: [
        `The law: Emergency Ordinance no. 32/2026, in force since 27 April 2026, governs how foreign workers enter the Romanian labour market.`,
        `The platform: WorkinRomania.gov.ro, run by the Romanian Ministry of Internal Affairs. According to the General Inspectorate for Immigration (IGI), it was launched on 7 August 2026.`,
        `Who files: the registered employer for a D/AM1 visa. For a D/AM2 visa, a licensed placement agency files in the employer's name, or an authorised employer files directly. The worker cannot file.`,
        `Visa fee: EUR 300 for a long-stay (D) visa applied for from 27 April 2026, according to the Romanian Ministry of Foreign Affairs eViza portal. It was EUR 120 before that date.`,
        `Agency fees: none for the worker. The ordinance says a placement agency may charge only the employer.`,
        `Minimum pay: the job offer must state at least the national gross minimum wage, which is 4,325 lei a month from 1 July 2026.`,
        `Our part: we check, prepare and explain. We are not a Romanian placement agency and we do not file the single application.`,
      ],
    },
    {
      h: `Who is our Romania work permit service for?`,
      list: [
        `UAE residents who have a job offer from Romania and want to know whether the employer and the agency are properly registered.`,
        `Workers whose single application is in progress and who need their personal documents ready: criminal record certificate, insurance, photos and translations.`,
        `People who were asked to pay an agent for a "Romania work permit" and want to compare that request with the law before they pay.`,
        `Applicants who have the approval and need help preparing for the visit to the Romanian mission.`,
        `Workers leaving the UAE who need their UAE paperwork closed correctly.`,
      ],
      note: `We work for the applicant, from Dubai. We are a private consultancy, not an employer or sponsor in Romania, not a recruiter for jobs overseas and not a government office. We do not sell job offers.`,
    },
    {
      h: `What can a consultant in Dubai do, and what must come from Romania?`,
      p: `The new system is strict about who may place foreign workers. The placement agencies page of WorkinRomania.gov.ro states that placement activity without authorisation is prohibited and that the platform is the route for it. So the roles are divided like this:`,
      list: [
        `Only from Romania: registering the employer, publishing the firm job offer, signing the placement and service contracts and filing the single application on the platform.`,
        `Only you: signing your contracts, appearing in person at the Romanian mission with your original passport, and applying for your residence permit after arrival.`,
        `What we do in Dubai: check the names you were given against the public registers, review the offer against the legal minimums, prepare your personal documents and explain what each step means.`,
      ],
      note: `If a company outside Romania says it will "issue" your Romanian work permit, ask which registered employer and which licensed agency are behind the application. Without them there is no application.`,
    },
    {
      h: `D/AM1 or D/AM2: which route is your job on?`,
      p: `Our <a href="/2026/12/16/romania-work-permit-from-dubai-2026-new-rules/">Romania work permit guide</a> compares the two visas in a table. For the service, what matters is which one your offer falls under, because it decides who files and what we check.`,
      list: [
        `D/AM1: according to the WorkinRomania employers page, this is for highly qualified workers, with higher education or advanced professional skills, on a placement of at least six months. It also covers teaching, scientific and artistic work and professional athletes. The registered employer files, and the job does not have to be on the shortage list.`,
        `D/AM2: for permanent, seasonal and cross-border workers, for example a cook, driver, carpenter or electrician. The occupation must be on the official list of shortage occupations.`,
        `The shortage list: approved by Order no. 1714/2026 of the Romanian labour minister, published on 11 November 2026, and updated every six months or when needed. Examples on its first page include farmer, kitchen assistant, bartender, asphalt layer, commercial agent and management assistant.`,
        `The yearly number: the ordinance says a Government Decision sets how many new foreign workers are admitted each year. The Government of Romania announced 90,000 for 2026 on 30 December 2025. We found no official count of the places left, so ask your employer or agency.`,
      ],
      note: `The published list is informative. It says that foreign workers cannot send a CV or an application through the platform themselves: the offer and the application come from the employer's side.`,
    },
    {
      h: `How do we check the employer, the agency and the job offer?`,
      p: `The ordinance creates three public registers on WorkinRomania.gov.ro, and the employers page confirms that anyone can check an agency's licence there. With you, we go through these points:`,
      list: [
        `The employer: is it in the register of employers of foreign workers (R.A.S.)? If it says it recruits directly for a D/AM2 job, is it in the register of authorised employers (R.A.A.)?`,
        `The agency: is it in the register of licensed placement agencies (R.A.P.S.)? A licence is valid for two years.`,
        `The pay: the firm job offer must state at least the national gross minimum wage. The Romanian Labour Inspectorate gives it as 4,325 lei a month from 1 July 2026, under Government Decision no. 146/2026.`,
        `The accommodation: the offer must say whether the employer provides it and on what conditions. If the employer charges rent, the ordinance caps it at 25% of the worker's net pay.`,
        `The contract language: contracts must be in Romanian and in the language of your home country or an international language you understand.`,
        `The money you were asked for: an agency may not charge a placed worker any commission, fee, tax or deposit, and an authorised employer may not either.`,
      ],
      note: `We read these points from the documents you show us. We cannot log in to the platform for you or see the employer's file.`,
    },
    {
      h: `What does Romania require from a placement agency or an authorised employer?`,
      p: `Knowing how much the law asks of these companies helps you judge who you are dealing with. Under Emergency Ordinance no. 32/2026:`,
      list: [
        `A placement agency must be authorised, and the decision on its application is due within 30 working days. The licence lasts two years and is renewed for two years at a time.`,
        `An agency lodges a financial deposit of EUR 75,000 for up to 250 placed workers, and EUR 50,000 more for each further 250.`,
        `An authorised employer, the kind that may recruit D/AM2 workers directly, needs 24 months of continuous activity and an average of at least 50 employees in the previous year, and it lodges EUR 1,000 for each foreign worker.`,
        `An ordinary employer registers on the platform first. Among the conditions are no tax arrears and at least one year of activity, and the decision is due within 30 working days.`,
        `An agency's authorisation can be suspended if more than 30% of the workers it placed have their visas refused within six months.`,
      ],
      note: `A company that meets these conditions has no reason to hide its name or licence. If you cannot get either, treat that as your answer.`,
    },
    {
      h: `How does the process work with us, step by step?`,
      list: [
        `Step 1: free first conversation. You tell us what you have: an offer, an agency contract or an approval.`,
        `Step 2: we check the employer and the agency names against the public registers with you, and read the offer against the points above.`,
        `Step 3: we give you a written list of your personal documents and a quotation that separates official fees from our service fee.`,
        `Step 4: we help you obtain the criminal record certificate and arrange its translation and legalisation.`,
        `Step 5: we arrange medical insurance at the level the visa rules require, and photos to the right size.`,
        `Step 6: you send the documents the employer or agency needs for the single application. They upload them; we do not.`,
        `Step 7: when the application is approved, we check your file again before you go to the Romanian mission in person.`,
        `Step 8: after the visa is issued, we help with your UAE paperwork if you ask us to.`,
      ],
      note: `We do not promise an approval, a visa or a date. Those decisions belong to the Romanian authorities and the mission.`,
    },
    {
      h: `Which documents do you need for the Romanian work visa?`,
      p: `The eViza portal of the Romanian Ministry of Foreign Affairs lists these supporting documents for the D/AM visas, as of December 2026:`,
      list: [
        `A valid passport, issued within the last ten years and valid for at least three months beyond the visa.`,
        `Two recent colour photos, 3 x 4 cm.`,
        `Travel medical insurance with cover of at least EUR 30,000.`,
        `A criminal record certificate from your country of origin or residence, translated into Romanian, English or French and legalised.`,
        `Proof of means of support at the level of the minimum gross wage for 90 days. Highly qualified workers are exempt.`,
        `The individual employment contract. For D/AM1 it is the contract registered in Romania's electronic register of employees, REGES-ONLINE.`,
        `For D/AM2 through an agency: also the placement contract and the service contract.`,
      ],
      note: `Some of these are uploaded by the employer or agency with the single application, and you carry the originals. Ask them early which originals the mission will want to see, so nothing is prepared twice.`,
    },
    {
      h: `How much does a Romania work visa cost?`,
      p: `As of December 2026, from the official pages we opened:`,
      list: [
        `Long-stay (D) visa fee: EUR 300 for applications made from 27 April 2026. The eViza portal says fees are charged in euros, or in US dollars or the currency of the country of residence at the previous month's average exchange rate.`,
        `Refunds: the visa fee is not refunded, except when it was paid at a mission that is not competent for the application or when the application is inadmissible.`,
        `Single application fee: none of the official pages we opened gives a fee for it. Ask the employer or agency, and ask for the official receipt.`,
        `Agency commission: none for the worker, by law.`,
        `Costs the worker normally bears: under the ordinance, the visa, transport from the home country, transport inside Romania and accommodation, unless the employer's offer says the employer pays.`,
        `Insurance, translation and legalisation: charged per policy and per document. We confirm the amounts before we start.`,
        `Our service fee: quoted in writing and shown separately from every official fee.`,
      ],
      note: `Older websites still show EUR 120. That was the fee before 27 April 2026.`,
    },
    {
      h: `How long does the Romania work visa take?`,
      list: [
        `Employer registration: decision within 30 working days of the documents being uploaded.`,
        `Employer authorisation for direct D/AM2 recruitment: within 15 working days.`,
        `Visa: the eViza portal's general rule for long-stay visas is a decision no later than 30 days from the day you present yourself at the mission.`,
        `Visa validity: long-stay visas are granted for 90 days, with one or more entries.`,
        `Residence permit: you apply in person at the IGI office for the place where you live in Romania, at least 30 days before your permitted stay ends.`,
      ],
      note: `There is no official figure for the whole process, so nobody can honestly promise one. IGI also reported that the platform's flows for employer registration and D/AM2 applications were suspended for a time and restarted on 12 November 2026, which shows how dates can move.`,
    },
    {
      h: `Where do UAE residents apply for the visa?`,
      p: `The eViza portal says a visa application is lodged at the Romanian mission that covers the applicant's place of residence, and that the applicant must appear in person with the original passport and the supporting documents. Romania's foreign ministry has two missions with visa pages for the UAE: the embassy in Abu Dhabi and the consulate general in Dubai. Appointment rules and opening hours are set by each mission, so confirm them on the mission's own page before you travel to it. We prepare you for that visit, but we cannot attend in your place.`,
    },
    {
      h: `What are your rights and duties after you arrive in Romania?`,
      p: `These rules come from Emergency Ordinance no. 32/2026. They are worth knowing before you sign, because they decide how free you are to move later.`,
      list: [
        `Changing employer: you cannot start a change of employer during the first six months after your contract is registered, unless the employer is in serious breach of its duties.`,
        `From six months to two years: a change is made only through the placement agency.`,
        `If the job ends early: the agency must present at least two job offers, from the shortage list, within the 90 days in which you still have legal stay.`,
        `If no new employer is found in those 90 days: the agency or the authorised employer pays the cost of your return.`,
        `Training: the employer must give safety training in a language you understand, and provide Romanian language and cultural courses for at least six months, at least six hours a week.`,
        `Reporting: the employer must tell the authorities within five working days if a worker is absent without reason for more than three working days or the contract ends.`,
      ],
      note: `The platform also lets a foreign worker file a complaint about abuse. Keep copies of every contract you sign.`,
    },
    {
      h: `Which UAE paperwork should I prepare before I leave?`,
      list: [
        `Criminal record certificate: if the UAE is your country of residence, this is the police clearance certificate. According to u.ae, you apply through the Ministry of Interior website or the MOI UAE app, or in Dubai through the Dubai Police website or app. The fee and time are shown on the service card.`,
        `Translation and legalisation: the certificate must be translated into Romanian, English or French and legalised. Our <a href="/documents-clearing-services/">documents clearing</a> team arranges this.`,
        `Keep your UAE residence valid until the visa is in your passport, because the mission that handles your case is the one for your place of residence.`,
        `Leaving your UAE job: when you are ready to travel, our <a href="/uae-immigration-services/">UAE immigration services</a> team can handle the cancellation of your UAE residence visa with your sponsor.`,
      ],
    },
    {
      h: `Common mistakes with Romania work visa applications`,
      list: [
        `Following a guide that describes the old work permit from the immigration inspectorate and the EUR 120 fee.`,
        `Paying a commission to an agency, which the law forbids the agency to take.`,
        `Accepting a D/AM2 offer for an occupation that is not on the shortage list.`,
        `Not checking the agency in the public register before signing.`,
        `A criminal record certificate that is not translated and legalised.`,
        `Insurance with cover below EUR 30,000.`,
        `A passport that is more than ten years old or expires too soon after the visa.`,
        `Signing a contract in a language you cannot read.`,
        `Resigning in the UAE before the visa is issued.`,
      ],
    },
    {
      h: `Checklist before you go to the Romanian mission`,
      list: [
        `Employer found in the register of employers, and agency found in the register of licensed agencies`,
        `Offer checked: pay at or above 4,325 lei gross a month, accommodation terms written`,
        `Contracts received in a language you understand`,
        `Passport valid for the whole period and less than ten years old`,
        `Two colour photos, 3 x 4 cm`,
        `Medical insurance with at least EUR 30,000 cover`,
        `Criminal record certificate, translated and legalised`,
        `Proof of means of support, unless you are exempt`,
        `EUR 300 for the visa fee, or its equivalent as the mission instructs`,
        `Copies of everything you hand over`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is manpower recruitment and supply in the UAE, and we also handle work permits, visas, business setup and PRO services. For Romania we check your offer and the companies behind it against the official registers, help you obtain and legalise your criminal record certificate, arrange insurance and translations, and explain every step in plain words. We are not a licensed placement agency in Romania, we do not file the single application and we do not sell job offers. Every application and visa is decided by the Romanian authorities. We also assist with the <a href="/poland-work-permit/">Poland work permit</a> and the <a href="/hungary-work-permit/">Hungary work permit</a>, and with a <a href="/romania-visa/">Romania visit visa</a> if you are only travelling.`,
    },
    {
      h: `Romania work permit: frequently asked questions`,
      html: faq([
        [`Can I apply for a Romania work permit myself?`, `No. Under the 2026 rules the single application is filed on WorkinRomania.gov.ro by the registered employer, by a licensed placement agency in the employer's name, or by an authorised employer. The worker prepares personal documents and then appears in person at the Romanian mission for the visa.`],
        [`How much is the Romania work visa fee in 2026?`, `EUR 300 for a long-stay (D) visa applied for from 27 April 2026, according to the Romanian Ministry of Foreign Affairs eViza portal. Before that date it was EUR 120. The fee is generally not refunded if the visa is refused.`],
        [`Do I have to pay the placement agency?`, `No. Emergency Ordinance no. 32/2026 says a placement agency may charge only the employer and may not take any commission, fee, tax or deposit from the worker. The worker normally pays the visa fee and travel, unless the employer's offer says otherwise.`],
        [`What is the minimum salary for a foreign worker in Romania?`, `The job offer must state at least the national gross minimum wage. The Romanian Labour Inspectorate gives it as 4,325 lei a month from 1 July 2026, under Government Decision no. 146/2026. If the employer charges rent, it cannot be more than 25% of your net pay.`],
        [`How do I check that a Romanian agency is real?`, `Look for it in the register of licensed placement agencies (R.A.P.S.) on WorkinRomania.gov.ro. The register is public. An agency licence is valid for two years, so check that it is current. We go through the register with you during the first check.`],
        [`Can I change employer after I arrive in Romania?`, `Not in the first six months after your contract is registered, unless the employer seriously breaches its duties. From six months until two years, a change is made only through the placement agency. Read this rule before you accept an offer.`],
        [`How long is the Romanian work visa valid?`, `Long-stay visas are granted for 90 days, with one or more entries. After you arrive, you apply in person for a residence permit at the immigration office for your area, at least 30 days before your permitted stay ends.`],
        [`What does your service include?`, `Our service includes a check of the employer, agency and offer against the official registers and legal minimums, a document list for your case, help with the criminal record certificate, translation and legalisation, insurance, and a final file check. Official fees are shown separately from our fee.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://igi.mai.gov.ro/wp-content/uploads/2026/05/ORDONANTA-DE-URGENTA-nr.-32-din-23-aprilie-2026.pdf`, `Emergency Ordinance no. 32/2026 (in Romanian)`],
        [`https://hub.mai.gov.ro/workinro/default/angajatori`, `WorkinRomania: Employers (in Romanian)`],
        [`https://workinromania.gov.ro/workinro/default/agentii-plasare`, `WorkinRomania: Placement agencies (in Romanian)`],
        [`https://hub.mai.gov.ro/workinro/default/lista-ocupatii-deficitare`, `WorkinRomania: Shortage occupations list (in Romanian)`],
        [`https://igi.mai.gov.ro/platforma-workinromania-este-functionala/`, `Romanian immigration inspectorate: platform update, 12 November 2026`],
        [`https://agerpres.ro/comunicate/2025/12/30/comunicat-de-presa---guvern--1515698`, `Government of Romania press release, 30 December 2025: quota for 2026`],
        [`https://eviza.mae.ro/VisaFees`, `Romanian Ministry of Foreign Affairs eViza: Visa fees`],
        [`https://eviza.mae.ro/SupportingDocuments`, `Romanian Ministry of Foreign Affairs eViza: Supporting documents`],
        [`https://u.ae/en/information-and-services/justice-safety-and-the-law/Services-and-resources/justice-eservices-and-updates`, `UAE Government portal: Police clearance certificate`],
      ]),
    },
  ],
};

export default page;
